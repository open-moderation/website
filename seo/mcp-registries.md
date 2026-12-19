# Connecteur MCP OpenModeration : fiches pour les annuaires

Préparé le 19/12/2026. **Rien n'a été soumis.** Chaque soumission est une décision de Pierre (voir « À décider »).

## Ce que le serveur fait vraiment (à ne pas dépasser dans les fiches)

Source : `open-moderation`, branche `main` (release 1.31.2), `apps/api/src/mcp/server.ts` et `http.ts`.

- Adresse : `https://api.openmoderation.com/mcp` (HTTP « streamable »), connexion **OAuth** (pas de clé à copier).
- Nom technique déclaré par le serveur : `open-moderation`, version `1.0.0`.
- **Lecture seule** : les 5 outils portent l'annotation `readOnlyHint: true`. Aucun outil ne modère, ne masque,
  ne publie ni ne modifie.
- Une connexion = un espace de travail, avec les droits de la personne connectée. Révocable dans les réglages.
- Outils :
  | Outil | Ce qu'il renvoie |
  |---|---|
  | `get_stats` | statistiques agrégées (totaux, taux, rejets, corrections manuelles, file d'attente) ou séries par jour/semaine/mois |
  | `list_contents` | contenus modérés, filtres par statut, plateforme, auteur, publication, dates |
  | `get_content` | un contenu et son historique de modération |
  | `list_reports` | signalements des utilisateurs, statut (en attente, rejeté, action prise) et contenu signalé |
  | `list_events` | décisions automatiques et manuelles, filtres par fournisseur, source, statut, utilisateur, dates |
- Données : commentaires Facebook, Instagram, YouTube et site (via l'API) déjà connectés à OpenModeration.

### Attention à l'angle « modération pour agents IA »

Le serveur **ne permet pas** à un agent de faire modérer un texte (pas d'outil `moderate_text`). Les fiches ne
doivent donc pas dire « votre agent vérifie ses messages avant de les publier ». Ce que le connecteur offre aux
agents IA, c'est **la supervision de la modération** : lire les décisions, les signalements et les statistiques
pour produire des synthèses, des alertes et des brouillons de rapports. Les exemples ci-dessous suivent cette ligne.
Si l'angle « garde-fou pour agents » est voulu, il faut d'abord ajouter un outil de modération au serveur (voir
« À décider »).

## Fiche commune (EN, à coller)

- **Name** : OpenModeration
- **Identifier (registre officiel)** : `com.openmoderation/mcp` (espace de noms par domaine, à valider)
- **Tagline (≤ 80 car.)** : Read-only access to your moderated comments, user reports and moderation stats.
- **Short description (≤ 160 car.)** : Let your AI assistant or agent read the comments, moderation decisions, user reports and statistics of your OpenModeration workspace. Read-only, OAuth.
- **Long description** :
  > OpenModeration moderates comments from Facebook, Instagram, YouTube and your own site. Its MCP server gives
  > Claude, ChatGPT and other MCP clients read-only access to one workspace: moderated contents and their history,
  > user reports, automatic and manual decisions, and aggregated statistics.
  >
  > Use it to oversee moderation with an AI agent: summarise what was removed and why, review decisions corrected
  > by humans, triage pending user reports, spot a controversy early, or draft a DSA transparency report from real
  > numbers. The server cannot hide, publish or change anything. Each connection is tied to one workspace and to the
  > signed-in user's rights, and can be revoked at any time.
- **Categories / tags** : Trust & Safety, Content moderation, Analytics, Social media, Compliance (DSA), Customer feedback
- **Transport** : Streamable HTTP, remote. **Auth** : OAuth 2.1 (sign-in to OpenModeration). **Tools** : 5, all read-only.
- **URLs** :
  - Server : `https://api.openmoderation.com/mcp`
  - Page produit : `https://www.openmoderation.com/product/mcp` (FR : `/fr/produit/mcp`, 8 langues)
  - Inscription : `https://app.openmoderation.com/signup`
  - Confidentialité : `https://www.openmoderation.com/privacy` ; Conditions : `https://www.openmoderation.com/terms`
  - Logo : `https://www.openmoderation.com/logo.svg`
  - Support : adresse à choisir (voir « À décider »)
- **Prerequisite** : an OpenModeration account with at least one connected source (free plan available).

### Exemples d'usage (prompts réels, cohérents avec les outils)

1. *Moderation oversight agent* : « Summarise what was rejected this week, by platform and by reason, and list the 5 decisions a moderator reversed. » (`get_stats`, `list_events`)
2. *Report triage* : « List pending user reports older than 48 hours, with the reported comment and the classification, oldest first. » (`list_reports`)
3. *Controversy watch* : « Compare the last 24 hours with the previous week: which posts get unusually many rejected comments? » (`get_stats` timeseries, `list_contents`)
4. *Rule tuning* : « Look at decisions corrected by hand this month. Which kinds of comment does the automatic moderation get wrong? Suggest a clearer rule for each. » (`list_events`, `get_content`)
5. *DSA reporting* : « Draft the moderation section of our DSA transparency report for 2026: volumes, automated vs human decisions, user reports and outcomes. » (`get_stats`, `list_reports`). Brouillon à faire valider par le juridique.
6. *Audience insight* : « From this month's comments, list unanswered reader questions grouped by theme. » (`list_contents`)

### Version FR (annuaires francophones, page produit)

- **Accroche** : Vos commentaires modérés, signalements et statistiques, lus par votre IA.
- **Description courte** : Donnez à votre assistant ou à votre agent IA un accès en lecture seule aux commentaires, décisions de modération, signalements et statistiques de votre espace OpenModeration.
- **Usages** : superviser la modération, trier les signalements en attente, repérer une polémique, affiner les règles à partir des corrections humaines, préparer un brouillon de rapport DSA.

## Annuaires et procédure

Procédures relevées de mémoire au 19/12/2026 : **les revérifier le jour de la soumission** (elles changent vite).

| # | Annuaire | Pourquoi | Procédure | Prérequis bloquant ? |
|---|---|---|---|---|
| 1 | Registre MCP officiel (`registry.modelcontextprotocol.io`) | Source reprise par d'autres catalogues (dont celui de GitHub) | Fichier `server.json` (nom, description, `remotes` en streamable-http) publié avec l'outil `mcp-publisher`, après preuve de propriété du domaine (enregistrement DNS TXT ou fichier HTTP) | Accès DNS de openmoderation.com |
| 2 | Annuaire des connecteurs de Claude (Anthropic) | Visibilité directe dans Claude | Formulaire de soumission des serveurs MCP distants ; vérifie OAuth, annotations d'outils (OK : `readOnlyHint`), politique de confidentialité, documentation, compte de test | Compte de démo avec données ; contact support |
| 3 | ChatGPT (OpenAI, apps et connecteurs) | Visibilité dans ChatGPT | Soumission via la plateforme développeurs OpenAI, revue par OpenAI | Compte vérifié de l'organisation ; à confirmer que les serveurs en lecture seule sans interface sont acceptés |
| 4 | Smithery (`smithery.ai`) | Catalogue très consulté par les développeurs | Ajout d'un serveur distant par son URL, depuis un compte | Aucun |
| 5 | PulseMCP (`pulsemcp.com`) | Annuaire éditorialisé, newsletter | Formulaire de soumission | Aucun |
| 6 | mcp.so | Gros volume de fiches | Formulaire ou ticket GitHub | Aucun |
| 7 | MCP Market (`mcpmarket.com`) | Catalogue grand public | Formulaire | Aucun |
| 8 | Glama (`glama.ai/mcp/servers`) | Catalogue avec évaluation | Soumission, souvent à partir d'un dépôt GitHub public | **Dépôt `open-moderation/open-moderation` privé** |
| 9 | awesome-mcp-servers (GitHub) | Liste de référence, lien entrant | Pull request d'une ligne dans la bonne catégorie | Souvent un dépôt public demandé |
| 10 | Cursor Directory (`cursor.directory`) | Développeurs | Formulaire | Aucun |

Ordre conseillé : 1 (registre officiel), puis 2 et 3 (là où sont les utilisateurs), puis 4 à 7 (rapides),
8 et 9 seulement si le dépôt devient public ou si l'annuaire accepte un serveur fermé.

### Brouillon de `server.json` (registre officiel, à vérifier contre le schéma du jour)

```json
{
  "name": "com.openmoderation/mcp",
  "description": "Read-only access to your moderated comments, user reports and moderation stats.",
  "version": "1.0.0",
  "websiteUrl": "https://www.openmoderation.com/product/mcp",
  "remotes": [
    { "type": "streamable-http", "url": "https://api.openmoderation.com/mcp" }
  ]
}
```

### Contrôles avant chaque soumission

- [ ] Ouvrir `https://api.openmoderation.com/mcp` depuis Claude et ChatGPT avec un compte neuf : OAuth, choix de l'espace, 5 outils visibles.
- [ ] Compte de démonstration avec des données fictives non personnelles (les relecteurs des annuaires s'y connectent).
- [ ] Captures d'écran à jour (connexion, réponse type).
- [ ] La page `/product/mcp` et la politique de confidentialité mentionnent bien le connecteur et le transfert des données au fournisseur de l'IA.
- [ ] Relire chaque fiche : aucune promesse d'écriture, de modération par MCP ou de chiffre non mesuré.

## À décider (Pierre)

1. **Soumettre ou non**, et dans quels annuaires (tableau ci-dessus). Qui crée les comptes (Smithery, PulseMCP…) ?
2. **Identifiant** du registre officiel (`com.openmoderation/mcp` proposé) et accès DNS pour la preuve de domaine.
3. **Adresse de support** à publier sur les fiches.
4. **Compte de démo** pour les relecteurs d'Anthropic et d'OpenAI.
5. **Dépôt public ?** `open-moderation/open-moderation` est privé (licence AGPL-3.0 déclarée) : ça bloque Glama et
   probablement awesome-mcp-servers.
6. **Angle « agents IA »** : garder « supervision de la modération » (vrai aujourd'hui) ou ajouter un outil
   `moderate_text` au serveur pour qu'un agent fasse vérifier ses propres textes (chantier produit, pas SEO).
