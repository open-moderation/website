#!/usr/bin/env python3
"""Machine SEO/GEO d'OpenModeration : transforme un export Search Console en plan d'action.

Usage : python3 scripts/seo/gsc-report.py ~/Downloads/openmoderation.com-Performance-on-Search-AAAA-MM-JJ.zip

Produit seo/reports/<date>.md et ajoute un instantané des requêtes cibles à seo/history.csv.
Uniquement la bibliothèque standard.
"""
import csv, io, json, re, sys, zipfile, datetime, unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
SEO = ROOT / 'seo'
HIST = SEO / 'history.csv'


def norm(s):
    s = unicodedata.normalize('NFKD', s.lower())
    return ''.join(c for c in s if not unicodedata.combining(c)).strip()


def read_zip(path):
    tables = {}
    with zipfile.ZipFile(path) as z:
        for name in z.namelist():
            key = norm(Path(name).stem)
            rows = list(csv.reader(io.TextIOWrapper(z.open(name), encoding='utf-8-sig')))
            tables[key] = rows
    def pick(*names):
        for n in names:
            if n in tables:
                return tables[n]
        return []
    return pick('requetes', 'queries'), pick('pages'), pick('graphique', 'chart')


def parse(rows):
    out = []
    for r in rows[1:]:
        if len(r) < 5:
            continue
        try:
            out.append({'key': r[0].replace('\n', ' '), 'clicks': int(r[1]), 'impr': int(r[2]), 'pos': float(r[4])})
        except ValueError:
            pass
    return out


def date_from(path, chart):
    m = re.search(r'(\d{4}-\d{2}-\d{2})', Path(path).name)
    if m:
        return m.group(1)
    return chart[-1][0] if len(chart) > 1 else datetime.date.today().isoformat()


def is_ai_question(q):
    words = q.split()
    return 'about me:' in q or 'question:' in q or (len(words) >= 7 and re.match(r'(how|what|which|why|can|is|are|does|do|should|comment|quel|quelle|pourquoi|como|cómo|qué|wie|welche)\b', q))


STOP = set('what which best ways good does should with your that this from into their have they when were there about tools tool platform platforms option choice how comment comments moderation moderate quel quelle pour avec dans les des une comment'.split())
SPECIAL = set('comment comments moderation moderate'.split())


def words(t):
    return set(w for w in re.findall(r'[a-zà-ÿ]{4,}', norm(t)) if w not in STOP)


def existing_page(q):
    """Page déjà existante qui répond à la question : réponse GEO, comparatif ou guide."""
    qn = norm(q)
    for f in sorted((ROOT / 'src' / 'pages' / 'alternatives').glob('*.astro')):
        name = f.stem.replace('-', ' ')
        first = name.split()[0]
        generic = {'moderation', 'comments', 'content', 'community', 'smart', 'open', 'hive', 'stream'}
        if f.stem != 'index' and (name in qn or (first not in generic and first in re.findall(r'[a-z0-9]+', qn))):
            return f'/alternatives/{f.stem}'
    data = []
    for loc in ('en', 'fr'):
        fp = ROOT / 'src' / 'data' / 'answers' / f'{loc}.json'
        if fp.exists():
            data += [(loc, a) for a in json.loads(fp.read_text())]
    qw = words(q)
    best, page = 0, None
    for loc, a in data:
        shared = qw & words(a['question'] + ' ' + a['title'])
        score = len(shared) / (len(qw) or 1)
        if len(shared) >= 2 and score > best:
            best, page = score, ('/answers/' if loc == 'en' else '/fr/reponses/') + a['slug']
    return page if best >= 0.4 else None


def load_history():
    if not HIST.exists():
        return {}
    last = {}
    for r in csv.DictReader(HIST.open()):
        last.setdefault(r['date'], {})[r['query']] = r
    return last


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    zpath = sys.argv[1]
    qrows, prows, chart = read_zip(zpath)
    queries, pages = parse(qrows), parse(prows)
    day = date_from(zpath, chart)
    targets = json.loads((SEO / 'targets.json').read_text())['targets']
    byq = {norm(q['key']): q for q in queries}

    hist = load_history()
    prev_dates = sorted(d for d in hist if d < day)
    prev = hist[prev_dates[-1]] if prev_dates else {}

    # Instantané des cibles
    new_file = not HIST.exists()
    with HIST.open('a', newline='') as f:
        w = csv.writer(f)
        if new_file:
            w.writerow(['date', 'query', 'impressions', 'clicks', 'position'])
        if day not in hist:
            for t in targets:
                q = byq.get(norm(t))
                w.writerow([day, t, q['impr'] if q else 0, q['clicks'] if q else 0, q['pos'] if q else ''])

    tot_c = sum(int(r[1]) for r in chart[1:]) if len(chart) > 1 else sum(q['clicks'] for q in queries)
    tot_i = sum(int(r[2]) for r in chart[1:]) if len(chart) > 1 else sum(q['impr'] for q in queries)

    L = [f'# Rapport SEO/GEO OpenModeration — {day}', '',
         f'Période de l’export : {chart[1][0]} → {chart[-1][0]}' if len(chart) > 2 else '',
         f'**{tot_c} clics, {tot_i} impressions.** Objectif : être premier sur « modérer ses commentaires » dans toutes les langues.', '']

    L += ['## 1. Requêtes cibles', '', '| Requête | Position | Évolution | Impressions | Clics |', '|---|---|---|---|---|']
    for t in targets:
        q = byq.get(norm(t))
        p = prev.get(t, {}).get('position')
        if q:
            delta = ''
            if p:
                d = float(p) - q['pos']
                delta = ('▲ ' if d > 0 else '▼ ' if d < 0 else '= ') + f'{abs(d):.1f}'
            L.append(f"| {t} | {q['pos']:.1f} | {delta} | {q['impr']} | {q['clicks']} |")
        else:
            L.append(f'| {t} | absent | | 0 | 0 |')
    L.append('')

    strike = sorted([q for q in queries if 4 <= q['pos'] <= 20 and q['impr'] >= 30], key=lambda q: -q['impr'])[:25]
    L += ['## 2. À portée de la première page (positions 4 à 20)', '', 'Action : renforcer la page qui se classe (titre, réponse courte en tête, liens internes depuis le guide).', '',
          '| Requête | Position | Impressions | Clics |', '|---|---|---|---|']
    L += [f"| {q['key']} | {q['pos']:.1f} | {q['impr']} | {q['clicks']} |" for q in strike] + ['']

    zero = sorted([p for p in pages if p['pos'] <= 10 and p['impr'] >= 100 and p['clicks'] / p['impr'] < 0.01], key=lambda p: -p['impr'])[:15]
    L += ['## 3. Pages en première page mais peu cliquées (CTR < 1 %)', '', 'Action : réécrire le titre et la description (promesse claire, chiffre public, année).', '',
          '| Page | Position | Impressions | Clics |', '|---|---|---|---|']
    L += [f"| {p['key'].replace('https://www.openmoderation.com', '') or '/'} | {p['pos']:.1f} | {p['impr']} | {p['clicks']} |" for p in zero] + ['']

    ai = sorted([q for q in queries if is_ai_question(q['key'])], key=lambda q: -q['impr'])
    L += ['## 4. Questions posées par des assistants IA (GEO)', '',
          'Ces requêtes longues viennent souvent de ChatGPT, Perplexity ou Gemini qui cherchent des sources. Une page de réponse dédiée (src/data/answers) augmente les chances d’être cité.', '',
          '| Question | Position | Impressions | Page de réponse |', '|---|---|---|---|']
    todo = 0
    for q in ai[:40]:
        page = existing_page(q['key'])
        cell = page or '**à créer**'
        todo += 0 if page else 1
        L.append(f"| {q['key'][:140]} | {q['pos']:.1f} | {q['impr']} | {cell} |")
    L += ['', f'{todo} questions sans page de réponse dans le top 40.', '']

    if prev:
        L.insert(4, f'Évolutions comparées à l’export du {prev_dates[-1]}.')

    out = SEO / 'reports' / f'{day}.md'
    out.write_text('\n'.join(l for l in L if l is not None))
    print(out)


if __name__ == '__main__':
    main()
