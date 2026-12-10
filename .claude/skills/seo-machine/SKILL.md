---
name: seo-machine
description: Faire tourner la machine SEO/GEO d'OpenModeration à partir d'un export Search Console (zip) — analyser, choisir les actions, écrire ou corriger les pages, vérifier et mettre en ligne. Utiliser quand on reçoit un nouvel export « openmoderation.com-Performance-on-Search-*.zip » ou qu'on demande d'améliorer le référencement du site.
---

# Machine SEO/GEO OpenModeration

Objectif : être premier, sur Google et dans les réponses des assistants IA, quand quelqu'un cherche comment modérer ses commentaires, dans toutes les langues du site.

## 1. Analyser

```bash
python3 scripts/seo/gsc-report.py ~/Downloads/openmoderation.com-Performance-on-Search-AAAA-MM-JJ.zip
```

Le script écrit `seo/reports/<date>.md` et ajoute un instantané des requêtes cibles (`seo/targets.json`) à `seo/history.csv`. Lire le rapport en entier avant d'agir.

## 2. Choisir les actions (dans cet ordre)

1. **Requêtes cibles en recul** (section 1) : regarder quelle page se classe, renforcer sa réponse courte et ses liens internes.
2. **Pages en première page peu cliquées** (section 3) : réécrire `title` et `description` (promesse claire, chiffre public, année). Garder le mot-clé au début du titre.
3. **Questions d'assistants IA sans page** (section 4, « à créer ») : ajouter une entrée dans `src/data/answers/en.json` ET `fr.json` (même `id`), au format existant : `question`, `title`, `description`, `short` (réponse complète en 40 à 70 mots, qui se suffit à elle-même), `steps`, `om`, `faq`, `related`. Les routes, le sitemap, les hreflang et le schéma (Article + FAQPage + HowTo) se font tout seuls. Ajouter la question à la liste « Answers » de `public/llms.txt` et `public/llms-full.txt`.
4. **À portée de la première page** (section 2) : lien interne depuis le guide `/blog/comment-moderation-guide` (page pilier) et depuis les pages de réponse proches.
5. Ajouter à `seo/targets.json` toute nouvelle requête stratégique.

## 3. Règles de contenu (non négociables)

- Ne jamais citer SPIEGEL ni Bild comme clients. Aucun chiffre L'Équipe (citer L'Équipe sans chiffre est autorisé).
- Ne promettre que ce que le site affirme déjà (voir `public/llms.txt`, « Key facts ») : plateformes natives Facebook, Instagram, YouTube, WordPress, site par API ; TikTok, X, LinkedIn sur demande ; offre gratuite jusqu'à 1 000 requêtes par mois ; Pro 99 €/mois ; hébergement UE ; équipe qui traite la zone grise ; motif écrit pour chaque décision. Pas de délai de mise en place chiffré.
- Réponse d'abord, en une phrase complète, puis les étapes. Les assistants IA citent les pages qui répondent directement.
- Ton factuel, pas de superlatifs non prouvés.

## 4. Vérifier et mettre en ligne

```bash
pnpm build && node scripts/check-i18n.mjs dist
```

Corriger toute erreur, regarder les pages modifiées dans le navigateur, puis committer et pousser sur `main` (le workflow « Deployment » met en ligne). Vérifier les URL en direct avec `curl -sL -o /dev/null -w '%{http_code}'`.

## 5. Mesurer

- Search Console : nouvel export toutes les deux à quatre semaines, puis relancer cette machine.
- PostHog (projet Logora, filtre `site = openmoderation`) : pages d'entrée, clics sur « Prendre rendez-vous » et la démo, cartes de chaleur des pages de réponse.
