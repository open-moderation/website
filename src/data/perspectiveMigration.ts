// Fin de Perspective API : le code avant/après et le parcours « obtenir une clé » (8 langues).
// Sources, relues le 19/12/2026 :
// - Perspective : requête documentée sur developers.perspectiveapi.com (comments:analyze, ?key=, comment.text,
//   languages, requestedAttributes ; réponse attributeScores.X.summaryScore.value).
// - OpenModeration : dépôt open-moderation, apps/api/src/api/v1/router.ts (POST /v1/moderation, clé en Bearer)
//   et schemas.ts (input, content.language, moderation.categories ; réponse results[{category, score}] et
//   decision.status = accepted | rejected | pending, calculé avec les seuils et règles de l'espace).
// - Clé API : appli web, Réglages > Clés API (/settings/api-keys), après inscription sur app.openmoderation.com/signup.

export const SIGNUP_URL = 'https://app.openmoderation.com/signup';
export const API_DOCS_URL = 'https://api.openmoderation.com/docs';

export const perspectiveBefore = (lang: string) => `// Perspective API
const res = await fetch(
  \`https://commentanalyzer.googleapis.com/v1alpha1/comments:analyze?key=\${PERSPECTIVE_KEY}\`,
  {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      comment: { text },
      languages: ['${lang}'],
      requestedAttributes: { TOXICITY: {}, INSULT: {}, IDENTITY_ATTACK: {} },
    }),
  },
);
const data = await res.json();
const toxicity = data.attributeScores.TOXICITY.summaryScore.value;
if (toxicity > 0.8) holdForReview(comment);`;

export const perspectiveAfter = (lang: string) => `// OpenModeration
const res = await fetch('https://api.openmoderation.com/v1/moderation', {
  method: 'POST',
  headers: {
    Authorization: \`Bearer \${OPENMODERATION_KEY}\`,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    input: text,
    content: { language: '${lang}' },
    moderation: { categories: ['toxicity', 'harassment', 'hate'] },
  }),
});
const { decision, results } = await res.json();
const toxicity = results.find((r) => r.category === 'toxicity')?.score;
if (decision.status !== 'accepted') holdForReview(comment);`;

/** Champ Perspective → champ OpenModeration. Le libellé de la 2e colonne est traduit (index dans `fieldNotes`). */
export const FIELDS: [string, string][] = [
  ['?key=PERSPECTIVE_KEY', 'Authorization: Bearer om_key_…'],
  ['comment.text', 'input'],
  ['languages', 'content.language'],
  ['requestedAttributes', 'moderation.categories'],
  ['attributeScores.TOXICITY.summaryScore.value', 'results[].score'],
  ['if (score > 0.8)', 'decision.status'],
];

interface M {
  h2: string; lede: string; before: string; after: string;
  fieldsH3: string; from: string; to: string; fieldNotes: string[];
  stepsH3: string; steps: string[];
  key: string; docs: string; linksH3: string;
  pricing: string; contentApi: string; textApi: string; guide: string; alternative: string;
}

export const migration: Record<string, M> = {
  en: {
    h2: 'Swap the API call', lede: 'Same text in, scores out. OpenModeration also returns a decision: accepted, rejected or pending, computed from the thresholds and rules you set in your workspace.',
    before: 'Before', after: 'After',
    fieldsH3: 'Field by field', from: 'Perspective API', to: 'OpenModeration',
    fieldNotes: ['The key moves from the URL to a header', 'The text to check', 'ISO 639-1 code, optional', 'Optional filter on the categories returned', 'One score from 0 to 1 per category', 'The threshold leaves your code: set it in the app'],
    stepsH3: 'Your first call in three steps', steps: ['Create a free account.', 'In the app, open Settings, then API keys, and create a key.', 'Replace the Perspective call with the code above and run it on a few of your own comments.'],
    key: 'Get an API key', docs: 'API reference', linksH3: 'Go further',
    pricing: 'Plans and free tier', contentApi: 'Content moderation API', textApi: 'Text moderation API', guide: 'Perspective API migration guide', alternative: 'Perspective API alternative',
  },
  fr: {
    h2: 'Remplacez l’appel API', lede: 'Le même texte en entrée, des scores en sortie. OpenModeration renvoie en plus une décision : accepté, rejeté ou en attente, calculée avec les seuils et les règles de votre espace.',
    before: 'Avant', after: 'Après',
    fieldsH3: 'Champ par champ', from: 'Perspective API', to: 'OpenModeration',
    fieldNotes: ['La clé passe de l’URL à un en-tête', 'Le texte à vérifier', 'Code ISO 639-1, facultatif', 'Filtre facultatif sur les catégories renvoyées', 'Un score de 0 à 1 par catégorie', 'Le seuil sort de votre code : réglez-le dans l’appli'],
    stepsH3: 'Votre premier appel en trois étapes', steps: ['Créez un compte gratuit.', 'Dans l’appli, ouvrez Réglages, puis Clés API, et créez une clé.', 'Remplacez l’appel Perspective par le code ci-dessus et testez-le sur quelques-uns de vos commentaires.'],
    key: 'Obtenir une clé API', docs: 'Référence de l’API', linksH3: 'Pour aller plus loin',
    pricing: 'Tarifs et offre gratuite', contentApi: 'API de modération de contenu', textApi: 'API de modération de texte', guide: 'Guide de migration Perspective API', alternative: 'Alternative à Perspective API',
  },
  es: {
    h2: 'Cambia la llamada a la API', lede: 'El mismo texto de entrada, puntuaciones de salida. OpenModeration también devuelve una decisión: aceptado, rechazado o pendiente, calculada con los umbrales y reglas de tu espacio.',
    before: 'Antes', after: 'Después',
    fieldsH3: 'Campo por campo', from: 'Perspective API', to: 'OpenModeration',
    fieldNotes: ['La clave pasa de la URL a una cabecera', 'El texto que se revisa', 'Código ISO 639-1, opcional', 'Filtro opcional de las categorías devueltas', 'Una puntuación de 0 a 1 por categoría', 'El umbral sale de tu código: ajústalo en la app'],
    stepsH3: 'Tu primera llamada en tres pasos', steps: ['Crea una cuenta gratuita.', 'En la app, abre Ajustes y luego Claves API, y crea una clave.', 'Sustituye la llamada a Perspective por el código de arriba y pruébalo con algunos de tus comentarios.'],
    key: 'Obtener una clave API', docs: 'Referencia de la API', linksH3: 'Para ir más lejos',
    pricing: 'Precios y plan gratuito', contentApi: 'API de moderación de contenido', textApi: 'API de moderación de texto', guide: 'Guía de migración de Perspective API', alternative: 'Alternativa a Perspective API',
  },
  de: {
    h2: 'Den API-Aufruf austauschen', lede: 'Gleicher Text rein, Werte raus. OpenModeration liefert zusätzlich eine Entscheidung: angenommen, abgelehnt oder ausstehend, berechnet mit den Schwellen und Regeln Ihres Arbeitsbereichs.',
    before: 'Vorher', after: 'Nachher',
    fieldsH3: 'Feld für Feld', from: 'Perspective API', to: 'OpenModeration',
    fieldNotes: ['Der Schlüssel wandert von der URL in einen Header', 'Der zu prüfende Text', 'ISO-639-1-Code, optional', 'Optionaler Filter auf die zurückgegebenen Kategorien', 'Ein Wert von 0 bis 1 pro Kategorie', 'Die Schwelle verlässt Ihren Code: Sie stellen sie in der App ein'],
    stepsH3: 'Ihr erster Aufruf in drei Schritten', steps: ['Kostenloses Konto anlegen.', 'In der App Einstellungen, dann API-Schlüssel öffnen und einen Schlüssel erstellen.', 'Den Perspective-Aufruf durch den Code oben ersetzen und mit einigen Ihrer Kommentare testen.'],
    key: 'API-Schlüssel holen', docs: 'API-Referenz', linksH3: 'Weiterlesen',
    pricing: 'Preise und kostenloser Tarif', contentApi: 'Content-Moderation-API', textApi: 'Text-Moderation-API', guide: 'Leitfaden zur Perspective-API-Migration', alternative: 'Alternative zur Perspective API',
  },
  it: {
    h2: 'Sostituisci la chiamata API', lede: 'Stesso testo in ingresso, punteggi in uscita. OpenModeration restituisce anche una decisione: accettato, rifiutato o in attesa, calcolata con le soglie e le regole del tuo spazio.',
    before: 'Prima', after: 'Dopo',
    fieldsH3: 'Campo per campo', from: 'Perspective API', to: 'OpenModeration',
    fieldNotes: ['La chiave passa dall’URL a un header', 'Il testo da controllare', 'Codice ISO 639-1, facoltativo', 'Filtro facoltativo sulle categorie restituite', 'Un punteggio da 0 a 1 per categoria', 'La soglia esce dal tuo codice: la imposti nell’app'],
    stepsH3: 'La prima chiamata in tre passi', steps: ['Crea un account gratuito.', 'Nell’app apri Impostazioni, poi Chiavi API, e crea una chiave.', 'Sostituisci la chiamata a Perspective con il codice qui sopra e provalo su alcuni dei tuoi commenti.'],
    key: 'Ottieni una chiave API', docs: 'Riferimento API', linksH3: 'Per approfondire',
    pricing: 'Prezzi e piano gratuito', contentApi: 'API di moderazione dei contenuti', textApi: 'API di moderazione del testo', guide: 'Guida alla migrazione da Perspective API', alternative: 'Alternativa a Perspective API',
  },
  pt: {
    h2: 'Troque a chamada da API', lede: 'O mesmo texto na entrada, notas na saída. O OpenModeration também devolve uma decisão: aceito, rejeitado ou pendente, calculada com os limites e regras do seu espaço.',
    before: 'Antes', after: 'Depois',
    fieldsH3: 'Campo a campo', from: 'Perspective API', to: 'OpenModeration',
    fieldNotes: ['A chave sai da URL e vai para um cabeçalho', 'O texto a verificar', 'Código ISO 639-1, opcional', 'Filtro opcional das categorias devolvidas', 'Uma nota de 0 a 1 por categoria', 'O limite sai do seu código: ajuste-o no app'],
    stepsH3: 'Sua primeira chamada em três passos', steps: ['Crie uma conta gratuita.', 'No app, abra Configurações e depois Chaves de API, e crie uma chave.', 'Substitua a chamada à Perspective pelo código acima e teste com alguns dos seus comentários.'],
    key: 'Obter uma chave de API', docs: 'Referência da API', linksH3: 'Para ir além',
    pricing: 'Preços e plano gratuito', contentApi: 'API de moderação de conteúdo', textApi: 'API de moderação de texto', guide: 'Guia de migração da Perspective API', alternative: 'Alternativa à Perspective API',
  },
  pl: {
    h2: 'Podmień wywołanie API', lede: 'Ten sam tekst na wejściu, wyniki na wyjściu. OpenModeration zwraca też decyzję: zaakceptowany, odrzucony lub oczekujący, wyliczoną z progów i reguł Twojej przestrzeni.',
    before: 'Przed', after: 'Po',
    fieldsH3: 'Pole po polu', from: 'Perspective API', to: 'OpenModeration',
    fieldNotes: ['Klucz przechodzi z adresu URL do nagłówka', 'Tekst do sprawdzenia', 'Kod ISO 639-1, opcjonalny', 'Opcjonalny filtr zwracanych kategorii', 'Jeden wynik od 0 do 1 na kategorię', 'Próg znika z kodu: ustawiasz go w aplikacji'],
    stepsH3: 'Pierwsze wywołanie w trzech krokach', steps: ['Załóż darmowe konto.', 'W aplikacji otwórz Ustawienia, potem Klucze API, i utwórz klucz.', 'Zastąp wywołanie Perspective powyższym kodem i sprawdź go na kilku własnych komentarzach.'],
    key: 'Pobierz klucz API', docs: 'Dokumentacja API', linksH3: 'Dowiedz się więcej',
    pricing: 'Cennik i plan darmowy', contentApi: 'API do moderacji treści', textApi: 'API do moderacji tekstu', guide: 'Przewodnik migracji z Perspective API', alternative: 'Alternatywa dla Perspective API',
  },
  nl: {
    h2: 'Vervang de API-aanroep', lede: 'Dezelfde tekst erin, scores eruit. OpenModeration geeft ook een besluit terug: geaccepteerd, afgewezen of in afwachting, berekend met de drempels en regels van je werkruimte.',
    before: 'Voor', after: 'Na',
    fieldsH3: 'Veld voor veld', from: 'Perspective API', to: 'OpenModeration',
    fieldNotes: ['De sleutel verhuist van de URL naar een header', 'De te controleren tekst', 'ISO 639-1-code, optioneel', 'Optioneel filter op de teruggegeven categorieën', 'Eén score van 0 tot 1 per categorie', 'De drempel verdwijnt uit je code: je stelt hem in de app in'],
    stepsH3: 'Je eerste aanroep in drie stappen', steps: ['Maak een gratis account aan.', 'Open in de app Instellingen, dan API-sleutels, en maak een sleutel aan.', 'Vervang de Perspective-aanroep door de code hierboven en test hem op een paar van je eigen reacties.'],
    key: 'API-sleutel aanvragen', docs: 'API-referentie', linksH3: 'Verder lezen',
    pricing: 'Prijzen en gratis plan', contentApi: 'Content-moderatie-API', textApi: 'Tekstmoderatie-API', guide: 'Migratiegids voor de Perspective API', alternative: 'Alternatief voor de Perspective API',
  },
};
