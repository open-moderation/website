# Benchmark OpenModeration vs OpenAI Moderation : méthodologie

Statut au 19/12/2026 : **aucune mesure réelle n'existe**. Recherche faite dans ce dépôt, dans `~/code/open-moderation`
(API, tests, scripts) et dans les démos (`lemonde-`, `corriere-`, `radionova-moderation-demo`) : pas de jeu étiqueté,
pas de script d'évaluation, pas de résultat. Les seules occurrences de « precision » sont des colonnes SQL.

Donc : **pas de page benchmark publiée**. Ce dossier contient le protocole et le script pour produire des chiffres
sourcés. Une page ne sera écrite qu'à partir de `results/report.json` d'une vraie exécution.

## Question posée

Sur des commentaires publics en français et en allemand, étiquetés par des humains comme toxiques ou non,
OpenModeration sépare-t-il mieux les deux classes qu'OpenAI Moderation (`omni-moderation-latest`) ?

## Jeux de données candidats (à valider avant de lancer)

| Jeu | Langues utiles | Étiquette | Points à vérifier |
|---|---|---|---|
| `textdetox/multilingual_toxicity_dataset` (Hugging Face, TextDetox / CLEF) | de, fr (+ es, it, en…) | binaire `toxic` | licence de chaque sous-corpus, présence réelle des splits `fr` et `de`, origine des textes |
| GermEval 2018 (tâche 1, « offense ») | de | OFFENSE / OTHER | licence de redistribution ; tweets, pas des commentaires de presse |
| MLMA hate speech (Ousidhoum et al., 2019) | fr | hostilité multi-étiquettes | uniquement des textes hostiles : pas de classe négative, à compléter |
| Jigsaw Multilingual Toxic Comment (Kaggle 2020) | fr (pas de de) | binaire `toxic` | conditions d'utilisation Kaggle ; annotations issues de Jigsaw (éditeur de Perspective) |

Recommandation : TextDetox pour FR et DE (un seul format, binaire, deux langues), GermEval 2018 en contrôle pour DE.
Toute page publique devra citer le jeu, sa version, sa licence et la date d'exécution.

## Protocole

1. **Échantillon** : 500 textes par langue, moitié toxique, moitié non toxique, tirés avec une graine fixe (`--seed 42`).
   Le fichier `results/sample.jsonl` est conservé pour que n'importe qui refasse le calcul.
2. **Appels** : chaque texte est envoyé une fois à chaque service, dans les mêmes conditions.
   - OpenModeration : `POST /v1/moderation` avec `input`, `content.language` et `persist: false` (rien n'est
     enregistré dans l'espace). Réglages de l'espace par défaut, notés dans le rapport (fournisseur et modèle
     renvoyés par l'API, mode, seuils).
   - OpenAI : `POST /v1/moderations`, modèle `omni-moderation-latest`.
3. **Score retenu** : le score maximal toutes catégories confondues, pour chaque service. La décision propre au
   service (`decision.status` pour OpenModeration, `flagged` pour OpenAI) est mesurée à part.
4. **Mesures par langue** : ROC-AUC (indépendante du seuil, c'est la mesure principale), précision, rappel et F1 au
   seuil 0,5, F1 avec la décision du service, meilleur F1 sur un balayage de seuils (indicatif, optimiste),
   taux de faux positifs, latence médiane et p95, nombre d'erreurs.
5. **Robustesse** : relancer avec deux autres graines ; publier seulement si l'écart entre services dépasse
   nettement la variation entre graines. Intervalle de confiance par bootstrap à ajouter avant publication.
6. **Honnêteté** : publier tous les résultats, y compris les langues ou métriques où OpenModeration perd.
   Indiquer que le modèle derrière OpenModeration peut changer (c'est la promesse produit) et dater le résultat.

## Biais connus à écrire sur la page

- Les jeux publics viennent surtout de Twitter, pas de commentaires de presse ou de forums.
- Les définitions de « toxique » varient selon les annotateurs ; aucun service n'est entraîné sur la même définition.
- Si le modèle utilisé par OpenModeration est lui-même un modèle OpenAI, la comparaison le dira (champ `model`).
- Latence mesurée depuis le poste qui lance le script : dépend du réseau.

## Ce qu'il faut pour lancer (décisions de Pierre)

1. **Clé API OpenModeration** d'un espace de test, avec un quota suffisant : 2 langues × 500 textes = 1 000 appels,
   soit tout le quota mensuel de l'offre gratuite. Prévoir un espace Pro ou un quota relevé (et 3 000 appels si on
   refait avec trois graines).
2. **Clé API OpenAI** (l'endpoint de modération est gratuit à la date de rédaction, à revérifier).
3. **Choix et validation des jeux** (licences ci-dessus) : qui valide, et accepte-t-on de publier sur des tweets ?
4. **Réglages OpenModeration** à figer : réglages par défaut d'un espace neuf (recommandé) ou réglages « presse ».
5. **Accord pour publier** quel que soit le résultat (sinon ne pas lancer : un benchmark choisi après coup ne vaut rien).

## Commandes

```bash
pip install datasets   # seulement pour --hf
export OPENMODERATION_API_KEY=om_key_...
export OPENAI_API_KEY=sk-...
python3 seo/benchmark/run_benchmark.py --hf textdetox/multilingual_toxicity_dataset --langs fr de \
  --text-col text --label-col toxic --per-lang 500 --seed 42 --sleep 0.2
```

Tester la chaîne sans aucun appel externe :

```bash
python3 seo/benchmark/run_benchmark.py --input mon_fichier.csv --providers mock --per-lang 20
```

Sorties dans `seo/benchmark/results/` (ignoré par git) : `sample.jsonl`, `raw_<service>.jsonl` (réponses brutes,
servent de cache), `report.json` (mesures par service et par langue). Relancer reprend là où le script s'est arrêté.

## Si les résultats sont publiables

Page `/benchmarks/toxicity-fr-de` (et équivalents FR/DE) : tableau par langue, méthode résumée, lien vers ce script,
date, jeu et licence, limites. Pas de chiffre arrondi à notre avantage, pas de « meilleur que » sans intervalle.
