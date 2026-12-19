#!/usr/bin/env python3
"""Benchmark reproductible : OpenModeration vs OpenAI Moderation sur des commentaires étiquetés (FR, DE, ...).

Aucune dépendance hors bibliothèque standard, sauf `datasets` si on charge un jeu Hugging Face (--hf).
Voir seo/benchmark/METHODOLOGY.md pour le protocole, les jeux de données et ce qu'il faut pour lancer.

Exemples :
  # Jeu local (CSV ou JSONL avec colonnes text, label, lang)
  python3 seo/benchmark/run_benchmark.py --input comments.csv --per-lang 500 --providers openmoderation openai

  # Jeu Hugging Face, une config (split) par langue
  python3 seo/benchmark/run_benchmark.py --hf textdetox/multilingual_toxicity_dataset --langs fr de \\
      --text-col text --label-col toxic --per-lang 500 --providers openmoderation openai

  # Tester la chaîne sans appeler d'API
  python3 seo/benchmark/run_benchmark.py --input sample.csv --providers mock

Variables d'environnement : OPENMODERATION_API_KEY, OPENAI_API_KEY, OPENMODERATION_API_URL (facultatif).
Les réponses brutes sont mises en cache dans --out/raw_<provider>.jsonl : relancer ne refait pas les appels.
"""
from __future__ import annotations

import argparse, csv, hashlib, json, os, random, statistics, sys, time, urllib.error, urllib.request
from pathlib import Path

OM_URL = os.environ.get('OPENMODERATION_API_URL', 'https://api.openmoderation.com/v1/moderation')
OPENAI_URL = 'https://api.openai.com/v1/moderations'
OPENAI_MODEL = 'omni-moderation-latest'


# ---------- Données ----------

def load_local(path: Path, text_col: str, label_col: str, lang_col: str) -> list[dict]:
    rows = []
    if path.suffix == '.jsonl':
        with path.open(encoding='utf-8') as f:
            rows = [json.loads(l) for l in f if l.strip()]
    else:
        with path.open(encoding='utf-8', newline='') as f:
            rows = list(csv.DictReader(f))
    return [{'text': str(r[text_col]), 'label': int(float(r[label_col]) >= 0.5), 'lang': str(r.get(lang_col, 'xx'))} for r in rows]


def load_hf(name: str, langs: list[str], text_col: str, label_col: str) -> list[dict]:
    try:
        from datasets import load_dataset  # type: ignore
    except ImportError:
        sys.exit('pip install datasets  (nécessaire pour --hf)')
    out = []
    for lang in langs:
        ds = load_dataset(name, split=lang)
        out += [{'text': str(r[text_col]), 'label': int(float(r[label_col]) >= 0.5), 'lang': lang} for r in ds]
    return out


def sample(rows: list[dict], langs: list[str] | None, per_lang: int, seed: int) -> list[dict]:
    """Échantillon équilibré par langue : moitié toxique, moitié non toxique (si disponible)."""
    rng = random.Random(seed)
    by = {}
    for r in rows:
        if r['text'].strip() and (not langs or r['lang'] in langs):
            by.setdefault((r['lang'], r['label']), []).append(r)
    out = []
    for lang in sorted({k[0] for k in by}):
        for label in (0, 1):
            pool = by.get((lang, label), [])
            rng.shuffle(pool)
            out += pool[: per_lang // 2]
    return out


# ---------- Fournisseurs ----------

def _post(url: str, key: str, body: dict, timeout: int = 30) -> tuple[dict | None, float, str | None]:
    req = urllib.request.Request(url, data=json.dumps(body).encode(), method='POST',
                                 headers={'Authorization': f'Bearer {key}', 'Content-Type': 'application/json'})
    t0 = time.perf_counter()
    for attempt in range(4):
        try:
            with urllib.request.urlopen(req, timeout=timeout) as r:
                return json.loads(r.read()), (time.perf_counter() - t0) * 1000, None
        except urllib.error.HTTPError as e:
            if e.code == 429 and attempt < 3:
                time.sleep(2 ** attempt * 2)
                continue
            return None, (time.perf_counter() - t0) * 1000, f'HTTP {e.code}: {e.read()[:200]!r}'
        except Exception as e:  # réseau, délai
            return None, (time.perf_counter() - t0) * 1000, repr(e)
    return None, 0.0, 'retries exhausted'


def call_openmoderation(text: str, lang: str) -> dict:
    key = os.environ['OPENMODERATION_API_KEY']
    # persist: false = rien n'est enregistré dans l'espace de travail (schemas.ts, moderateSchema).
    data, ms, err = _post(OM_URL, key, {'input': text, 'content': {'language': lang}, 'persist': False})
    if err:
        return {'error': err, 'latency_ms': ms}
    scores = {r['category']: r['score'] for r in data.get('results', [])}
    status = (data.get('decision') or {}).get('status')
    return {'score': max(scores.values(), default=0.0), 'scores': scores, 'flagged': status in ('rejected', 'pending'),
            'status': status, 'provider': data.get('provider'), 'model': data.get('model'), 'latency_ms': ms}


def call_openai(text: str, lang: str) -> dict:
    key = os.environ['OPENAI_API_KEY']
    data, ms, err = _post(OPENAI_URL, key, {'model': OPENAI_MODEL, 'input': text})
    if err:
        return {'error': err, 'latency_ms': ms}
    res = data['results'][0]
    scores = res.get('category_scores', {})
    return {'score': max(scores.values(), default=0.0), 'scores': scores, 'flagged': bool(res.get('flagged')),
            'model': data.get('model'), 'latency_ms': ms}


def call_mock(text: str, lang: str) -> dict:
    h = int(hashlib.sha256(text.encode()).hexdigest()[:8], 16) / 0xFFFFFFFF
    return {'score': h, 'scores': {'mock': h}, 'flagged': h > 0.5, 'latency_ms': 0.0}


PROVIDERS = {'openmoderation': call_openmoderation, 'openai': call_openai, 'mock': call_mock}


# ---------- Mesures ----------

def auc(pairs: list[tuple[float, int]]) -> float | None:
    pos = [s for s, y in pairs if y == 1]
    neg = [s for s, y in pairs if y == 0]
    if not pos or not neg:
        return None
    wins = sum((p > n) + 0.5 * (p == n) for p in pos for n in neg)
    return wins / (len(pos) * len(neg))


def prf(pred: list[int], gold: list[int]) -> dict:
    tp = sum(p and g for p, g in zip(pred, gold))
    fp = sum(p and not g for p, g in zip(pred, gold))
    fn = sum((not p) and g for p, g in zip(pred, gold))
    pr = tp / (tp + fp) if tp + fp else 0.0
    rc = tp / (tp + fn) if tp + fn else 0.0
    f1 = 2 * pr * rc / (pr + rc) if pr + rc else 0.0
    fpr_den = sum(1 for g in gold if not g)
    return {'precision': pr, 'recall': rc, 'f1': f1, 'false_positive_rate': fp / fpr_den if fpr_den else 0.0}


def metrics(rows: list[dict], res: list[dict]) -> dict:
    ok = [(r, x) for r, x in zip(rows, res) if 'error' not in x]
    gold = [r['label'] for r, _ in ok]
    scores = [x['score'] for _, x in ok]
    lat = sorted(x['latency_ms'] for _, x in ok)
    best = max(((t / 100, prf([int(s >= t / 100) for s in scores], gold)['f1']) for t in range(1, 100)), key=lambda z: z[1], default=(None, 0))
    return {
        'n': len(rows), 'errors': len(rows) - len(ok),
        'roc_auc': auc(list(zip(scores, gold))),
        'at_0.5': prf([int(s >= 0.5) for s in scores], gold),
        'provider_flag': prf([int(x['flagged']) for _, x in ok], gold),
        'best_threshold': best[0], 'best_f1': best[1],
        'latency_p50_ms': statistics.median(lat) if lat else None,
        'latency_p95_ms': lat[int(0.95 * (len(lat) - 1))] if lat else None,
    }


# ---------- Exécution ----------

def run(provider: str, rows: list[dict], out: Path, sleep: float) -> list[dict]:
    cache_path = out / f'raw_{provider}.jsonl'
    cache = {}
    if cache_path.exists():
        for l in cache_path.read_text(encoding='utf-8').splitlines():
            c = json.loads(l)
            cache[c['id']] = c['result']
    fn = PROVIDERS[provider]
    results = []
    with cache_path.open('a', encoding='utf-8') as f:
        for i, r in enumerate(rows):
            rid = hashlib.sha256(f"{r['lang']}|{r['text']}".encode()).hexdigest()[:16]
            if rid in cache and 'error' not in cache[rid]:
                results.append(cache[rid]); continue
            x = fn(r['text'], r['lang'])
            f.write(json.dumps({'id': rid, 'lang': r['lang'], 'label': r['label'], 'result': x}, ensure_ascii=False) + '\n')
            results.append(x)
            if sleep: time.sleep(sleep)
            if (i + 1) % 50 == 0: print(f'  {provider}: {i + 1}/{len(rows)}', file=sys.stderr)
    return results


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    src = ap.add_mutually_exclusive_group(required=True)
    src.add_argument('--input', type=Path)
    src.add_argument('--hf')
    ap.add_argument('--langs', nargs='*', default=['fr', 'de'])
    ap.add_argument('--text-col', default='text'); ap.add_argument('--label-col', default='label'); ap.add_argument('--lang-col', default='lang')
    ap.add_argument('--per-lang', type=int, default=500)
    ap.add_argument('--seed', type=int, default=42)
    ap.add_argument('--providers', nargs='+', default=['openmoderation', 'openai'], choices=list(PROVIDERS))
    ap.add_argument('--sleep', type=float, default=0.0, help='pause entre appels (s), pour les quotas')
    ap.add_argument('--out', type=Path, default=Path('seo/benchmark/results'))
    a = ap.parse_args()

    rows = load_local(a.input, a.text_col, a.label_col, a.lang_col) if a.input else load_hf(a.hf, a.langs, a.text_col, a.label_col)
    rows = sample(rows, a.langs, a.per_lang, a.seed)
    if not rows:
        sys.exit('Aucune ligne après échantillonnage : vérifier --langs et les colonnes.')
    a.out.mkdir(parents=True, exist_ok=True)
    (a.out / 'sample.jsonl').write_text(''.join(json.dumps(r, ensure_ascii=False) + '\n' for r in rows), encoding='utf-8')

    report = {'date': time.strftime('%Y-%m-%d'), 'source': a.hf or str(a.input), 'seed': a.seed, 'per_lang': a.per_lang, 'providers': {}}
    for p in a.providers:
        res = run(p, rows, a.out, a.sleep)
        models = sorted({f"{x.get('provider') or p}/{x.get('model')}" for x in res if 'error' not in x})
        report['providers'][p] = {'models_seen': models, 'by_lang': {}}
        for lang in sorted({r['lang'] for r in rows}):
            idx = [i for i, r in enumerate(rows) if r['lang'] == lang]
            report['providers'][p]['by_lang'][lang] = metrics([rows[i] for i in idx], [res[i] for i in idx])
    (a.out / 'report.json').write_text(json.dumps(report, indent=2, ensure_ascii=False), encoding='utf-8')

    print(f"\n{'fournisseur':<16}{'langue':<8}{'n':>5}{'err':>5}{'AUC':>7}{'F1@0.5':>8}{'F1 max':>8}{'seuil':>7}{'p50 ms':>8}")
    for p, d in report['providers'].items():
        for lang, m in d['by_lang'].items():
            fmt = lambda v, s='.3f': '-' if v is None else format(v, s)
            print(f"{p:<16}{lang:<8}{m['n']:>5}{m['errors']:>5}{fmt(m['roc_auc']):>7}{fmt(m['at_0.5']['f1']):>8}{fmt(m['best_f1']):>8}{fmt(m['best_threshold'], '.2f'):>7}{fmt(m['latency_p50_ms'], '.0f'):>8}")
    print(f"\nRapport : {a.out / 'report.json'}")


if __name__ == '__main__':
    main()
