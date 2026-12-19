// Quitter Utopia Analytics ou Netino : migration, coûts, comparatif à trois et objections (8 langues).
// Sources concurrents relues le 19/12/2026 (ne rien ajouter sans source) :
// - Utopia : utopiaanalytics.com/utopia-ai-moderator (pas de prix, « Book a demo » ; IA + revue humaine des cas
//   incertains ; « language-independent » ; API citée sans documentation publique) et utopiaanalytics.com/dsa-gdpr
//   (guide DSA et RGPD ; l'outil seul ne certifie pas la conformité). Hébergement : non trouvé.
// - Netino : netino.com/fr/content-moderation/ (IA propriétaire + supervision humaine, équipes multilingues 24/7,
//   contact pour devis et appels d'offres), netino.com/fr/ (« Marketing Process Outsourcer », « Intégrations API »),
//   netino.com/fr/a-propos-de/ (séparé de Concentrix en janvier 2026). Prix, hébergement, DSA : non trouvés.
// - OpenModeration : pricing.astro (Free 0 €, 1 000 commentaires/mois ; Pro 99 €/mois ou 990 €/an, 10 000 ;
//   Enterprise sur mesure) ; API : open-moderation, POST /v1/contents (asynchrone, 201 {uid}), POST /v1/webhooks
//   (events moderation.accepted / moderation.rejected, secret HMAC-SHA256), charge utile {event, data}.

export type VendorKey = 'utopia' | 'netino';
export const CHECKED = '2026-12-19';
export const SOURCES: Record<VendorKey, { label: string; url: string }[]> = {
  utopia: [
    { label: 'utopiaanalytics.com/utopia-ai-moderator', url: 'https://www.utopiaanalytics.com/utopia-ai-moderator' },
    { label: 'utopiaanalytics.com/dsa-gdpr', url: 'https://www.utopiaanalytics.com/dsa-gdpr' },
  ],
  netino: [
    { label: 'netino.com/fr/content-moderation', url: 'https://netino.com/fr/content-moderation/' },
    { label: 'netino.com/fr', url: 'https://netino.com/fr/' },
    { label: 'netino.com/fr/a-propos-de', url: 'https://netino.com/fr/a-propos-de/' },
  ],
};

export const sendCode = `# 1. Send each new comment (asynchronous)
curl -X POST https://api.openmoderation.com/v1/contents \\
  -H "Authorization: Bearer om_key_..." \\
  -H "Content-Type: application/json" \\
  -d '{
    "input": "Comment text",
    "content": { "uid": "comment_123", "url": "https://example.com/article", "language": "fr" },
    "author": { "id": "user_456" }
  }'
# -> 201 { "uid": "comment_123" }`;

export const webhookCode = `# 2. Receive each decision on your server (once)
curl -X POST https://api.openmoderation.com/v1/webhooks \\
  -H "Authorization: Bearer om_key_..." \\
  -H "Content-Type: application/json" \\
  -d '{ "url": "https://example.com/hooks/moderation",
        "events": ["moderation.accepted", "moderation.rejected"] }'

# What your endpoint receives (signed with HMAC-SHA256)
{
  "event": "moderation.rejected",
  "data": {
    "uid": "comment_123",
    "results": [{ "category": "harassment", "score": 0.91 }],
    "decision": { "status": "rejected", "reason": "..." },
    "moderatedAt": "..."
  }
}`;

interface Row { label: string; om: string; utopia: string; netino: string }
interface Copy {
  migH2: Record<VendorKey, string>; migLede: Record<VendorKey, string>;
  socialH3: string; socialText: string; siteH3: string; siteText: string;
  stepsH3: string; steps: string[]; key: string; team: string;
  costH2: string; costLede: string; plan: string; volume: string; price: string;
  free: [string, string, string]; pro: [string, string, string]; ent: [string, string, string];
  quote: Record<VendorKey, string>; source: string; checked: string;
  vsH2: string; vsLede: string; criterion: string; notFound: string; rows: Row[];
  faqH2: string; faq: { q: string; a: string }[];
}

const EN: Copy = {
  migH2: { utopia: 'Migrate from Utopia', netino: 'Migrate from Netino' },
  migLede: {
    utopia: 'Utopia does not publish its API documentation, so we do not show its code. Replace your current call with the two calls below, or plug in a connector.',
    netino: 'Netino works on your accounts with its own teams. With OpenModeration, the same job runs through a connector or two API calls, and our team handles the doubtful cases.',
  },
  socialH3: 'Facebook, Instagram, YouTube, WordPress', socialText: 'No code. Connect the page in the app: comments are moderated as they arrive, with a written reason for each decision.',
  siteH3: 'Your own site or app', siteText: 'Send each comment, then receive the decision on your server.',
  stepsH3: 'Switch without a gap', steps: ['Create a free account and connect a source, or get an API key.', 'Let OpenModeration analyse your real comments in sandbox mode, while your current provider keeps moderating.', 'Compare decision by decision, then switch when it suits you.'],
  key: 'Get an API key', team: 'Talk to the team',
  costH2: 'What it costs, from public prices', costLede: 'OpenModeration prices come from our pricing page. Competitor prices come only from their own websites.',
  plan: 'Offer', volume: 'Volume', price: 'Price',
  free: ['OpenModeration Free', 'Up to 1,000 comments a month', '€0'], pro: ['OpenModeration Pro', '10,000 comments a month', '€99 a month, or €990 a year'], ent: ['OpenModeration Enterprise', 'Your volumes', 'Custom'],
  quote: { utopia: 'On quote: no price on its website, demo on request', netino: 'On quote: no price on its website, contact for quotes and tenders' },
  source: 'Source', checked: 'checked on December 19, 2026',
  vsH2: 'Utopia vs Netino vs OpenModeration', vsLede: 'Facts from each vendor’s website. “Not found” means we did not find it on the pages read, not that it does not exist.',
  criterion: 'Criterion', notFound: 'Not found',
  rows: [
    { label: 'Offer', om: 'Automated moderation, doubtful cases handled by our team', utopia: 'AI moderation, uncertain cases sent to human review', netino: 'Outsourcing: proprietary AI plus human supervision by its teams, 24/7' },
    { label: 'Public pricing', om: 'Yes: free, €99 a month, Enterprise custom', utopia: 'No, demo on request', netino: 'No, contact on request' },
    { label: 'Languages', om: 'Each comment analysed in its own language; reasons written in the language you choose', utopia: '“Language-independent”, any language or dialect according to the vendor', netino: 'Multilingual teams, no list published' },
    { label: 'EU hosting', om: 'Built and hosted in the EU, GDPR', utopia: '', netino: '' },
    { label: 'DSA', om: 'Written reason for each decision, activity log, user reports, exportable figures', utopia: 'DSA and GDPR guide; states the tool alone does not certify compliance', netino: '' },
    { label: 'Public API documentation', om: 'Yes, api.openmoderation.com/docs', utopia: 'API mentioned, no public documentation found', netino: '“API integrations” listed, no public documentation found' },
  ],
  faqH2: 'Questions before switching',
  faq: [
    { q: 'Is it as accurate in my languages?', a: 'We do not publish a global accuracy rate: it depends on the language, your rules and your comments. Sandbox mode answers the question on your own comments, language by language, before you switch anything.' },
    { q: 'How long does the switch take?', a: 'Facebook, Instagram, YouTube and WordPress connect in a few clicks. For your own site, it is the two API calls above. The side-by-side test starts as soon as a source is connected, and you choose the switch date.' },
    { q: 'Does our data stay in the EU?', a: 'Yes. OpenModeration is built and hosted in the European Union, under the GDPR.' },
    { q: 'What about the DSA?', a: 'Every decision has a written reason, the activity log shows whether it was automatic or made by a named moderator, user reports are handled in one queue, and the figures for your transparency report can be exported.' },
  ],
};

const FR: Copy = {
  migH2: { utopia: 'Migrer depuis Utopia', netino: 'Migrer depuis Netino' },
  migLede: {
    utopia: 'Utopia ne publie pas la documentation de son API, nous ne montrons donc pas son code. Remplacez votre appel actuel par les deux appels ci-dessous, ou branchez un connecteur.',
    netino: 'Netino travaille sur vos comptes avec ses propres équipes. Avec OpenModeration, le même travail passe par un connecteur ou deux appels API, et notre équipe traite les cas douteux.',
  },
  socialH3: 'Facebook, Instagram, YouTube, WordPress', socialText: 'Sans code. Connectez la page dans l’appli : les commentaires sont modérés dès leur arrivée, avec un motif écrit pour chaque décision.',
  siteH3: 'Votre site ou votre appli', siteText: 'Envoyez chaque commentaire, puis recevez la décision sur votre serveur.',
  stepsH3: 'Changer sans interruption', steps: ['Créez un compte gratuit et connectez une source, ou obtenez une clé API.', 'Laissez OpenModeration analyser vos vrais commentaires en bac à sable, pendant que votre prestataire actuel continue de modérer.', 'Comparez décision par décision, puis basculez quand cela vous convient.'],
  key: 'Obtenir une clé API', team: 'Parler à l’équipe',
  costH2: 'Ce que ça coûte, d’après les prix publics', costLede: 'Les prix d’OpenModeration viennent de notre page tarifs. Ceux des concurrents viennent uniquement de leurs propres sites.',
  plan: 'Offre', volume: 'Volume', price: 'Prix',
  free: ['OpenModeration Gratuit', 'Jusqu’à 1 000 commentaires par mois', '0 €'], pro: ['OpenModeration Pro', '10 000 commentaires par mois', '99 € par mois, ou 990 € par an'], ent: ['OpenModeration Entreprise', 'Vos volumes', 'Sur mesure'],
  quote: { utopia: 'Sur devis : aucun prix sur son site, démo sur demande', netino: 'Sur devis : aucun prix sur son site, contact pour devis et appels d’offres' },
  source: 'Source', checked: 'consulté le 19 décembre 2026',
  vsH2: 'Utopia vs Netino vs OpenModeration', vsLede: 'Faits tirés du site de chaque éditeur. « Non trouvé » veut dire absent des pages lues, pas inexistant.',
  criterion: 'Critère', notFound: 'Non trouvé',
  rows: [
    { label: 'Offre', om: 'Modération automatique, cas douteux traités par notre équipe', utopia: 'Modération par IA, cas incertains envoyés en revue humaine', netino: 'Externalisation : IA propriétaire et supervision humaine par ses équipes, 24 h/24' },
    { label: 'Prix publics', om: 'Oui : gratuit, 99 € par mois, Entreprise sur mesure', utopia: 'Non, démo sur demande', netino: 'Non, contact sur demande' },
    { label: 'Langues', om: 'Chaque commentaire analysé dans sa langue ; motifs rédigés dans la langue de votre choix', utopia: '« Indépendant de la langue », toute langue ou dialecte selon l’éditeur', netino: 'Équipes multilingues, sans liste publiée' },
    { label: 'Hébergement UE', om: 'Conçu et hébergé dans l’UE, RGPD', utopia: '', netino: '' },
    { label: 'DSA', om: 'Motif écrit pour chaque décision, journal d’activité, signalements, chiffres exportables', utopia: 'Guide DSA et RGPD ; précise que l’outil seul ne certifie pas la conformité', netino: '' },
    { label: 'Documentation API publique', om: 'Oui, api.openmoderation.com/docs', utopia: 'API citée, pas de documentation publique trouvée', netino: '« Intégrations API » citées, pas de documentation publique trouvée' },
  ],
  faqH2: 'Les questions avant de changer',
  faq: [
    { q: 'La précision est-elle la même dans mes langues ?', a: 'Nous ne publions pas de taux de précision global : il dépend de la langue, de vos règles et de vos commentaires. Le bac à sable répond à la question sur vos propres commentaires, langue par langue, avant toute bascule.' },
    { q: 'Combien de temps prend le changement ?', a: 'Facebook, Instagram, YouTube et WordPress se connectent en quelques clics. Pour votre site, ce sont les deux appels API ci-dessus. Le test en parallèle démarre dès qu’une source est branchée, et vous choisissez la date de bascule.' },
    { q: 'Nos données restent-elles dans l’UE ?', a: 'Oui. OpenModeration est conçu et hébergé dans l’Union européenne, sous le RGPD.' },
    { q: 'Et le DSA ?', a: 'Chaque décision a un motif écrit, le journal d’activité indique si elle est automatique ou prise par un modérateur nommé, les signalements sont traités dans une même file et les chiffres de votre rapport de transparence s’exportent.' },
  ],
};

const DE: Copy = {
  migH2: { utopia: 'Von Utopia wechseln', netino: 'Von Netino wechseln' },
  migLede: {
    utopia: 'Utopia veröffentlicht keine API-Dokumentation, deshalb zeigen wir seinen Code nicht. Ersetzen Sie Ihren bisherigen Aufruf durch die zwei Aufrufe unten oder nutzen Sie einen Connector.',
    netino: 'Netino arbeitet mit eigenen Teams in Ihren Konten. Mit OpenModeration läuft dieselbe Arbeit über einen Connector oder zwei API-Aufrufe, und unser Team übernimmt die Zweifelsfälle.',
  },
  socialH3: 'Facebook, Instagram, YouTube, WordPress', socialText: 'Ohne Code. Verbinden Sie die Seite in der App: Kommentare werden beim Eintreffen moderiert, mit schriftlicher Begründung für jede Entscheidung.',
  siteH3: 'Ihre eigene Website oder App', siteText: 'Senden Sie jeden Kommentar und erhalten Sie die Entscheidung auf Ihrem Server.',
  stepsH3: 'Wechseln ohne Lücke', steps: ['Kostenloses Konto anlegen und eine Quelle verbinden oder einen API-Schlüssel holen.', 'OpenModeration analysiert Ihre echten Kommentare im Sandbox-Modus, während Ihr bisheriger Anbieter weiter moderiert.', 'Entscheidung für Entscheidung vergleichen und wechseln, wann es Ihnen passt.'],
  key: 'API-Schlüssel holen', team: 'Mit dem Team sprechen',
  costH2: 'Was es kostet, laut öffentlichen Preisen', costLede: 'Die Preise von OpenModeration stammen von unserer Preisseite. Die der Wettbewerber nur von deren eigenen Websites.',
  plan: 'Angebot', volume: 'Volumen', price: 'Preis',
  free: ['OpenModeration Free', 'Bis zu 1.000 Kommentare im Monat', '0 €'], pro: ['OpenModeration Pro', '10.000 Kommentare im Monat', '99 € im Monat oder 990 € im Jahr'], ent: ['OpenModeration Enterprise', 'Ihre Volumen', 'Individuell'],
  quote: { utopia: 'Auf Anfrage: kein Preis auf der Website, Demo auf Anfrage', netino: 'Auf Anfrage: kein Preis auf der Website, Kontakt für Angebote und Ausschreibungen' },
  source: 'Quelle', checked: 'abgerufen am 19. Dezember 2026',
  vsH2: 'Utopia vs Netino vs OpenModeration', vsLede: 'Fakten von den Websites der Anbieter. „Nicht gefunden“ heißt: auf den gelesenen Seiten nicht gefunden, nicht: gibt es nicht.',
  criterion: 'Kriterium', notFound: 'Nicht gefunden',
  rows: [
    { label: 'Angebot', om: 'Automatische Moderation, Zweifelsfälle bearbeitet unser Team', utopia: 'KI-Moderation, unsichere Fälle gehen an menschliche Prüfung', netino: 'Outsourcing: eigene KI plus menschliche Aufsicht durch seine Teams, rund um die Uhr' },
    { label: 'Öffentliche Preise', om: 'Ja: kostenlos, 99 € im Monat, Enterprise individuell', utopia: 'Nein, Demo auf Anfrage', netino: 'Nein, Kontakt auf Anfrage' },
    { label: 'Sprachen', om: 'Jeder Kommentar in seiner Sprache analysiert; Begründungen in der Sprache Ihrer Wahl', utopia: '„Sprachunabhängig“, jede Sprache oder jeder Dialekt laut Anbieter', netino: 'Mehrsprachige Teams, keine Liste veröffentlicht' },
    { label: 'Hosting in der EU', om: 'In der EU entwickelt und gehostet, DSGVO', utopia: '', netino: '' },
    { label: 'DSA', om: 'Schriftliche Begründung je Entscheidung, Aktivitätsprotokoll, Meldungen, exportierbare Zahlen', utopia: 'DSA- und DSGVO-Leitfaden; das Tool allein bescheinigt laut Anbieter keine Konformität', netino: '' },
    { label: 'Öffentliche API-Dokumentation', om: 'Ja, api.openmoderation.com/docs', utopia: 'API erwähnt, keine öffentliche Dokumentation gefunden', netino: '„API-Integrationen“ genannt, keine öffentliche Dokumentation gefunden' },
  ],
  faqH2: 'Fragen vor dem Wechsel',
  faq: [
    { q: 'Ist die Genauigkeit in meinen Sprachen gleich?', a: 'Wir veröffentlichen keine globale Genauigkeitsrate: Sie hängt von Sprache, Regeln und Kommentaren ab. Der Sandbox-Modus beantwortet die Frage mit Ihren eigenen Kommentaren, Sprache für Sprache, bevor Sie etwas umstellen.' },
    { q: 'Wie lange dauert der Wechsel?', a: 'Facebook, Instagram, YouTube und WordPress verbinden Sie mit wenigen Klicks. Für Ihre eigene Website sind es die zwei API-Aufrufe oben. Der Parallel-Test startet, sobald eine Quelle verbunden ist, und Sie wählen den Wechseltermin.' },
    { q: 'Bleiben unsere Daten in der EU?', a: 'Ja. OpenModeration wird in der Europäischen Union entwickelt und gehostet, nach DSGVO.' },
    { q: 'Und der DSA?', a: 'Jede Entscheidung hat eine schriftliche Begründung, das Aktivitätsprotokoll zeigt, ob sie automatisch oder von einem namentlich genannten Moderator getroffen wurde, Meldungen landen in einer Warteschlange und die Zahlen für Ihren Transparenzbericht lassen sich exportieren.' },
  ],
};

const ES: Copy = {
  migH2: { utopia: 'Migrar desde Utopia', netino: 'Migrar desde Netino' },
  migLede: {
    utopia: 'Utopia no publica la documentación de su API, así que no mostramos su código. Sustituye tu llamada actual por las dos llamadas de abajo o conecta un conector.',
    netino: 'Netino trabaja en tus cuentas con sus propios equipos. Con OpenModeration, el mismo trabajo pasa por un conector o dos llamadas API, y nuestro equipo trata los casos dudosos.',
  },
  socialH3: 'Facebook, Instagram, YouTube, WordPress', socialText: 'Sin código. Conecta la página en la app: los comentarios se moderan al llegar, con un motivo escrito para cada decisión.',
  siteH3: 'Tu propio sitio o app', siteText: 'Envía cada comentario y recibe la decisión en tu servidor.',
  stepsH3: 'Cambiar sin cortes', steps: ['Crea una cuenta gratuita y conecta una fuente, u obtén una clave API.', 'Deja que OpenModeration analice tus comentarios reales en modo sandbox mientras tu proveedor actual sigue moderando.', 'Compara decisión por decisión y cambia cuando te convenga.'],
  key: 'Obtener una clave API', team: 'Hablar con el equipo',
  costH2: 'Lo que cuesta, según los precios públicos', costLede: 'Los precios de OpenModeration salen de nuestra página de precios. Los de la competencia, solo de sus propios sitios.',
  plan: 'Oferta', volume: 'Volumen', price: 'Precio',
  free: ['OpenModeration Gratis', 'Hasta 1000 comentarios al mes', '0 €'], pro: ['OpenModeration Pro', '10 000 comentarios al mes', '99 € al mes o 990 € al año'], ent: ['OpenModeration Enterprise', 'Tus volúmenes', 'A medida'],
  quote: { utopia: 'Bajo presupuesto: ningún precio en su sitio, demo bajo petición', netino: 'Bajo presupuesto: ningún precio en su sitio, contacto para presupuestos y licitaciones' },
  source: 'Fuente', checked: 'consultado el 19 de diciembre de 2026',
  vsH2: 'Utopia vs Netino vs OpenModeration', vsLede: 'Hechos tomados del sitio de cada proveedor. «No encontrado» significa que no aparece en las páginas leídas, no que no exista.',
  criterion: 'Criterio', notFound: 'No encontrado',
  rows: [
    { label: 'Oferta', om: 'Moderación automática, casos dudosos tratados por nuestro equipo', utopia: 'Moderación por IA, casos inciertos enviados a revisión humana', netino: 'Externalización: IA propia y supervisión humana de sus equipos, 24/7' },
    { label: 'Precios públicos', om: 'Sí: gratis, 99 € al mes, Enterprise a medida', utopia: 'No, demo bajo petición', netino: 'No, contacto bajo petición' },
    { label: 'Idiomas', om: 'Cada comentario se analiza en su idioma; motivos en el idioma que elijas', utopia: '«Independiente del idioma», cualquier idioma o dialecto según el proveedor', netino: 'Equipos multilingües, sin lista publicada' },
    { label: 'Alojamiento en la UE', om: 'Diseñado y alojado en la UE, RGPD', utopia: '', netino: '' },
    { label: 'DSA', om: 'Motivo escrito por decisión, registro de actividad, denuncias, cifras exportables', utopia: 'Guía DSA y RGPD; indica que la herramienta sola no certifica el cumplimiento', netino: '' },
    { label: 'Documentación API pública', om: 'Sí, api.openmoderation.com/docs', utopia: 'API mencionada, sin documentación pública encontrada', netino: '«Integraciones API» citadas, sin documentación pública encontrada' },
  ],
  faqH2: 'Preguntas antes de cambiar',
  faq: [
    { q: '¿La precisión es la misma en mis idiomas?', a: 'No publicamos una tasa de precisión global: depende del idioma, de tus reglas y de tus comentarios. El modo sandbox responde con tus propios comentarios, idioma por idioma, antes de cambiar nada.' },
    { q: '¿Cuánto tarda el cambio?', a: 'Facebook, Instagram, YouTube y WordPress se conectan en pocos clics. Para tu sitio, son las dos llamadas API de arriba. La prueba en paralelo empieza en cuanto hay una fuente conectada, y tú eliges la fecha del cambio.' },
    { q: '¿Los datos se quedan en la UE?', a: 'Sí. OpenModeration está diseñado y alojado en la Unión Europea, bajo el RGPD.' },
    { q: '¿Y la DSA?', a: 'Cada decisión tiene un motivo escrito, el registro de actividad indica si fue automática o de un moderador identificado, las denuncias se tratan en una sola cola y las cifras del informe de transparencia se exportan.' },
  ],
};

const IT: Copy = {
  migH2: { utopia: 'Migrare da Utopia', netino: 'Migrare da Netino' },
  migLede: {
    utopia: 'Utopia non pubblica la documentazione della sua API, quindi non mostriamo il suo codice. Sostituisci la chiamata attuale con le due chiamate qui sotto, oppure usa un connettore.',
    netino: 'Netino lavora sui tuoi account con i propri team. Con OpenModeration lo stesso lavoro passa da un connettore o da due chiamate API, e il nostro team gestisce i casi dubbi.',
  },
  socialH3: 'Facebook, Instagram, YouTube, WordPress', socialText: 'Senza codice. Collega la pagina nell’app: i commenti vengono moderati all’arrivo, con una motivazione scritta per ogni decisione.',
  siteH3: 'Il tuo sito o la tua app', siteText: 'Invia ogni commento e ricevi la decisione sul tuo server.',
  stepsH3: 'Cambiare senza interruzioni', steps: ['Crea un account gratuito e collega una fonte, oppure ottieni una chiave API.', 'Lascia che OpenModeration analizzi i tuoi commenti reali in modalità sandbox mentre il fornitore attuale continua a moderare.', 'Confronta decisione per decisione e passa quando ti conviene.'],
  key: 'Ottieni una chiave API', team: 'Parla con il team',
  costH2: 'Quanto costa, secondo i prezzi pubblici', costLede: 'I prezzi di OpenModeration vengono dalla nostra pagina prezzi. Quelli dei concorrenti solo dai loro siti.',
  plan: 'Offerta', volume: 'Volume', price: 'Prezzo',
  free: ['OpenModeration Free', 'Fino a 1.000 commenti al mese', '0 €'], pro: ['OpenModeration Pro', '10.000 commenti al mese', '99 € al mese o 990 € all’anno'], ent: ['OpenModeration Enterprise', 'I tuoi volumi', 'Su misura'],
  quote: { utopia: 'Su preventivo: nessun prezzo sul sito, demo su richiesta', netino: 'Su preventivo: nessun prezzo sul sito, contatto per preventivi e gare' },
  source: 'Fonte', checked: 'consultato il 19 dicembre 2026',
  vsH2: 'Utopia vs Netino vs OpenModeration', vsLede: 'Fatti presi dal sito di ogni fornitore. «Non trovato» significa assente dalle pagine lette, non inesistente.',
  criterion: 'Criterio', notFound: 'Non trovato',
  rows: [
    { label: 'Offerta', om: 'Moderazione automatica, casi dubbi gestiti dal nostro team', utopia: 'Moderazione con IA, casi incerti inviati a revisione umana', netino: 'Outsourcing: IA proprietaria e supervisione umana dei suoi team, 24/7' },
    { label: 'Prezzi pubblici', om: 'Sì: gratis, 99 € al mese, Enterprise su misura', utopia: 'No, demo su richiesta', netino: 'No, contatto su richiesta' },
    { label: 'Lingue', om: 'Ogni commento analizzato nella sua lingua; motivazioni nella lingua che scegli', utopia: '«Indipendente dalla lingua», qualsiasi lingua o dialetto secondo il fornitore', netino: 'Team multilingue, nessun elenco pubblicato' },
    { label: 'Hosting nell’UE', om: 'Progettato e ospitato nell’UE, GDPR', utopia: '', netino: '' },
    { label: 'DSA', om: 'Motivazione scritta per ogni decisione, registro attività, segnalazioni, dati esportabili', utopia: 'Guida DSA e GDPR; precisa che lo strumento da solo non certifica la conformità', netino: '' },
    { label: 'Documentazione API pubblica', om: 'Sì, api.openmoderation.com/docs', utopia: 'API citata, nessuna documentazione pubblica trovata', netino: '«Integrazioni API» citate, nessuna documentazione pubblica trovata' },
  ],
  faqH2: 'Domande prima di cambiare',
  faq: [
    { q: 'La precisione è la stessa nelle mie lingue?', a: 'Non pubblichiamo un tasso di precisione globale: dipende dalla lingua, dalle tue regole e dai tuoi commenti. La sandbox risponde sui tuoi commenti, lingua per lingua, prima di cambiare qualsiasi cosa.' },
    { q: 'Quanto tempo richiede il passaggio?', a: 'Facebook, Instagram, YouTube e WordPress si collegano in pochi clic. Per il tuo sito bastano le due chiamate API qui sopra. Il test in parallelo parte appena una fonte è collegata, e scegli tu la data del passaggio.' },
    { q: 'I dati restano nell’UE?', a: 'Sì. OpenModeration è progettato e ospitato nell’Unione europea, nel rispetto del GDPR.' },
    { q: 'E il DSA?', a: 'Ogni decisione ha una motivazione scritta, il registro attività indica se è automatica o presa da un moderatore identificato, le segnalazioni sono in un’unica coda e i dati per il rapporto di trasparenza si esportano.' },
  ],
};

const PT: Copy = {
  migH2: { utopia: 'Migrar do Utopia', netino: 'Migrar da Netino' },
  migLede: {
    utopia: 'O Utopia não publica a documentação da sua API, por isso não mostramos o código dele. Substitua a chamada atual pelas duas chamadas abaixo, ou ligue um conector.',
    netino: 'A Netino trabalha nas suas contas com equipes próprias. Com o OpenModeration, o mesmo trabalho passa por um conector ou duas chamadas de API, e nossa equipe trata os casos duvidosos.',
  },
  socialH3: 'Facebook, Instagram, YouTube, WordPress', socialText: 'Sem código. Conecte a página no app: os comentários são moderados ao chegar, com um motivo escrito para cada decisão.',
  siteH3: 'Seu próprio site ou app', siteText: 'Envie cada comentário e receba a decisão no seu servidor.',
  stepsH3: 'Trocar sem interrupção', steps: ['Crie uma conta gratuita e conecte uma fonte, ou obtenha uma chave de API.', 'Deixe o OpenModeration analisar seus comentários reais em modo sandbox enquanto o fornecedor atual continua moderando.', 'Compare decisão por decisão e troque quando for melhor para você.'],
  key: 'Obter uma chave de API', team: 'Falar com a equipe',
  costH2: 'Quanto custa, pelos preços públicos', costLede: 'Os preços do OpenModeration vêm da nossa página de preços. Os dos concorrentes, apenas dos próprios sites.',
  plan: 'Oferta', volume: 'Volume', price: 'Preço',
  free: ['OpenModeration Grátis', 'Até 1.000 comentários por mês', '0 €'], pro: ['OpenModeration Pro', '10.000 comentários por mês', '99 € por mês ou 990 € por ano'], ent: ['OpenModeration Enterprise', 'Seus volumes', 'Sob medida'],
  quote: { utopia: 'Sob orçamento: nenhum preço no site, demo sob pedido', netino: 'Sob orçamento: nenhum preço no site, contato para orçamentos e licitações' },
  source: 'Fonte', checked: 'consultado em 19 de dezembro de 2026',
  vsH2: 'Utopia vs Netino vs OpenModeration', vsLede: 'Fatos tirados do site de cada fornecedor. «Não encontrado» quer dizer ausente das páginas lidas, não inexistente.',
  criterion: 'Critério', notFound: 'Não encontrado',
  rows: [
    { label: 'Oferta', om: 'Moderação automática, casos duvidosos tratados pela nossa equipe', utopia: 'Moderação por IA, casos incertos enviados para revisão humana', netino: 'Terceirização: IA própria e supervisão humana das suas equipes, 24/7' },
    { label: 'Preços públicos', om: 'Sim: grátis, 99 € por mês, Enterprise sob medida', utopia: 'Não, demo sob pedido', netino: 'Não, contato sob pedido' },
    { label: 'Idiomas', om: 'Cada comentário analisado no seu idioma; motivos no idioma que você escolher', utopia: '«Independente de idioma», qualquer idioma ou dialeto segundo o fornecedor', netino: 'Equipes multilíngues, sem lista publicada' },
    { label: 'Hospedagem na UE', om: 'Criado e hospedado na UE, RGPD', utopia: '', netino: '' },
    { label: 'DSA', om: 'Motivo escrito por decisão, registro de atividade, denúncias, números exportáveis', utopia: 'Guia DSA e RGPD; diz que a ferramenta sozinha não certifica a conformidade', netino: '' },
    { label: 'Documentação de API pública', om: 'Sim, api.openmoderation.com/docs', utopia: 'API citada, nenhuma documentação pública encontrada', netino: '«Integrações de API» citadas, nenhuma documentação pública encontrada' },
  ],
  faqH2: 'Perguntas antes de trocar',
  faq: [
    { q: 'A precisão é a mesma nos meus idiomas?', a: 'Não publicamos uma taxa de precisão global: ela depende do idioma, das suas regras e dos seus comentários. O sandbox responde com os seus próprios comentários, idioma por idioma, antes de qualquer troca.' },
    { q: 'Quanto tempo leva a troca?', a: 'Facebook, Instagram, YouTube e WordPress se conectam em poucos cliques. Para o seu site, são as duas chamadas de API acima. O teste em paralelo começa assim que uma fonte é conectada, e você escolhe a data da troca.' },
    { q: 'Os dados ficam na UE?', a: 'Sim. O OpenModeration é criado e hospedado na União Europeia, sob o RGPD.' },
    { q: 'E o DSA?', a: 'Cada decisão tem um motivo escrito, o registro de atividade mostra se foi automática ou de um moderador identificado, as denúncias ficam numa só fila e os números do relatório de transparência podem ser exportados.' },
  ],
};

const PL: Copy = {
  migH2: { utopia: 'Przejście z Utopia', netino: 'Przejście z Netino' },
  migLede: {
    utopia: 'Utopia nie publikuje dokumentacji swojego API, więc nie pokazujemy jego kodu. Zastąp obecne wywołanie dwoma wywołaniami poniżej albo podłącz konektor.',
    netino: 'Netino pracuje na Twoich kontach z własnymi zespołami. W OpenModeration to samo zadanie wykonuje konektor lub dwa wywołania API, a wątpliwe przypadki obsługuje nasz zespół.',
  },
  socialH3: 'Facebook, Instagram, YouTube, WordPress', socialText: 'Bez kodu. Podłącz stronę w aplikacji: komentarze są moderowane od razu, z pisemnym uzasadnieniem każdej decyzji.',
  siteH3: 'Twoja strona lub aplikacja', siteText: 'Wysyłaj każdy komentarz i odbieraj decyzję na swoim serwerze.',
  stepsH3: 'Zmiana bez przerwy', steps: ['Załóż darmowe konto i podłącz źródło albo pobierz klucz API.', 'Pozwól OpenModeration analizować prawdziwe komentarze w trybie sandbox, gdy obecny dostawca dalej moderuje.', 'Porównaj decyzja po decyzji i przełącz się, kiedy Ci pasuje.'],
  key: 'Pobierz klucz API', team: 'Porozmawiaj z zespołem',
  costH2: 'Ile to kosztuje według publicznych cen', costLede: 'Ceny OpenModeration pochodzą z naszego cennika. Ceny konkurencji wyłącznie z ich własnych stron.',
  plan: 'Oferta', volume: 'Wolumen', price: 'Cena',
  free: ['OpenModeration Free', 'Do 1000 komentarzy miesięcznie', '0 €'], pro: ['OpenModeration Pro', '10 000 komentarzy miesięcznie', '99 € miesięcznie lub 990 € rocznie'], ent: ['OpenModeration Enterprise', 'Twoje wolumeny', 'Indywidualnie'],
  quote: { utopia: 'Na zapytanie: brak cen na stronie, demo na życzenie', netino: 'Na zapytanie: brak cen na stronie, kontakt w sprawie ofert i przetargów' },
  source: 'Źródło', checked: 'sprawdzono 19 grudnia 2026',
  vsH2: 'Utopia vs Netino vs OpenModeration', vsLede: 'Fakty ze stron każdego dostawcy. „Nie znaleziono” oznacza brak na przeczytanych stronach, a nie brak w ogóle.',
  criterion: 'Kryterium', notFound: 'Nie znaleziono',
  rows: [
    { label: 'Oferta', om: 'Automatyczna moderacja, wątpliwe przypadki obsługuje nasz zespół', utopia: 'Moderacja AI, niepewne przypadki trafiają do weryfikacji przez ludzi', netino: 'Outsourcing: własna AI i nadzór ludzi z jego zespołów, 24/7' },
    { label: 'Publiczne ceny', om: 'Tak: za darmo, 99 € miesięcznie, Enterprise indywidualnie', utopia: 'Nie, demo na życzenie', netino: 'Nie, kontakt na życzenie' },
    { label: 'Języki', om: 'Każdy komentarz analizowany w swoim języku; uzasadnienia w wybranym języku', utopia: '„Niezależny od języka”, dowolny język lub dialekt według dostawcy', netino: 'Wielojęzyczne zespoły, brak opublikowanej listy' },
    { label: 'Hosting w UE', om: 'Tworzony i hostowany w UE, RODO', utopia: '', netino: '' },
    { label: 'DSA', om: 'Pisemne uzasadnienie każdej decyzji, dziennik aktywności, zgłoszenia, dane do eksportu', utopia: 'Przewodnik DSA i RODO; zaznacza, że samo narzędzie nie zaświadcza zgodności', netino: '' },
    { label: 'Publiczna dokumentacja API', om: 'Tak, api.openmoderation.com/docs', utopia: 'API wspomniane, nie znaleziono publicznej dokumentacji', netino: '„Integracje API” wymienione, nie znaleziono publicznej dokumentacji' },
  ],
  faqH2: 'Pytania przed zmianą',
  faq: [
    { q: 'Czy skuteczność jest taka sama w moich językach?', a: 'Nie publikujemy ogólnego wskaźnika skuteczności: zależy od języka, Twoich reguł i komentarzy. Tryb sandbox odpowiada na to na Twoich własnych komentarzach, język po języku, zanim cokolwiek zmienisz.' },
    { q: 'Ile trwa zmiana?', a: 'Facebook, Instagram, YouTube i WordPress podłączysz kilkoma kliknięciami. Dla własnej strony wystarczą dwa wywołania API powyżej. Test równoległy rusza, gdy tylko źródło jest podłączone, a datę przełączenia wybierasz Ty.' },
    { q: 'Czy dane zostają w UE?', a: 'Tak. OpenModeration jest tworzony i hostowany w Unii Europejskiej, zgodnie z RODO.' },
    { q: 'A DSA?', a: 'Każda decyzja ma pisemne uzasadnienie, dziennik aktywności pokazuje, czy była automatyczna, czy podjął ją wskazany moderator, zgłoszenia trafiają do jednej kolejki, a dane do raportu przejrzystości można wyeksportować.' },
  ],
};

const NL: Copy = {
  migH2: { utopia: 'Overstappen van Utopia', netino: 'Overstappen van Netino' },
  migLede: {
    utopia: 'Utopia publiceert geen API-documentatie, dus we tonen zijn code niet. Vervang je huidige aanroep door de twee aanroepen hieronder, of koppel een connector.',
    netino: 'Netino werkt met eigen teams in je accounts. Bij OpenModeration loopt hetzelfde werk via een connector of twee API-aanroepen, en ons team behandelt de twijfelgevallen.',
  },
  socialH3: 'Facebook, Instagram, YouTube, WordPress', socialText: 'Zonder code. Koppel de pagina in de app: reacties worden gemodereerd zodra ze binnenkomen, met een geschreven reden per besluit.',
  siteH3: 'Je eigen site of app', siteText: 'Stuur elke reactie door en ontvang het besluit op je server.',
  stepsH3: 'Overstappen zonder onderbreking', steps: ['Maak een gratis account en koppel een bron, of vraag een API-sleutel aan.', 'Laat OpenModeration je echte reacties in sandboxmodus analyseren terwijl je huidige leverancier blijft modereren.', 'Vergelijk besluit voor besluit en stap over wanneer het jou uitkomt.'],
  key: 'API-sleutel aanvragen', team: 'Praat met het team',
  costH2: 'Wat het kost, volgens publieke prijzen', costLede: 'De prijzen van OpenModeration komen van onze prijspagina. Die van concurrenten alleen van hun eigen websites.',
  plan: 'Aanbod', volume: 'Volume', price: 'Prijs',
  free: ['OpenModeration Gratis', 'Tot 1.000 reacties per maand', '€ 0'], pro: ['OpenModeration Pro', '10.000 reacties per maand', '€ 99 per maand of € 990 per jaar'], ent: ['OpenModeration Enterprise', 'Jouw volumes', 'Op maat'],
  quote: { utopia: 'Op offerte: geen prijs op de website, demo op aanvraag', netino: 'Op offerte: geen prijs op de website, contact voor offertes en aanbestedingen' },
  source: 'Bron', checked: 'geraadpleegd op 19 december 2026',
  vsH2: 'Utopia vs Netino vs OpenModeration', vsLede: 'Feiten van de website van elke leverancier. „Niet gevonden” betekent: niet op de gelezen pagina’s, niet: bestaat niet.',
  criterion: 'Criterium', notFound: 'Niet gevonden',
  rows: [
    { label: 'Aanbod', om: 'Automatische moderatie, twijfelgevallen behandeld door ons team', utopia: 'AI-moderatie, onzekere gevallen naar menselijke beoordeling', netino: 'Uitbesteding: eigen AI plus menselijk toezicht door zijn teams, 24/7' },
    { label: 'Publieke prijzen', om: 'Ja: gratis, € 99 per maand, Enterprise op maat', utopia: 'Nee, demo op aanvraag', netino: 'Nee, contact op aanvraag' },
    { label: 'Talen', om: 'Elke reactie geanalyseerd in haar eigen taal; redenen in de taal van je keuze', utopia: '„Taalonafhankelijk”, elke taal of elk dialect volgens de leverancier', netino: 'Meertalige teams, geen lijst gepubliceerd' },
    { label: 'Hosting in de EU', om: 'Gebouwd en gehost in de EU, AVG', utopia: '', netino: '' },
    { label: 'DSA', om: 'Geschreven reden per besluit, activiteitenlog, meldingen, exporteerbare cijfers', utopia: 'DSA- en AVG-gids; vermeldt dat de tool alleen geen naleving garandeert', netino: '' },
    { label: 'Publieke API-documentatie', om: 'Ja, api.openmoderation.com/docs', utopia: 'API genoemd, geen publieke documentatie gevonden', netino: '„API-integraties” genoemd, geen publieke documentatie gevonden' },
  ],
  faqH2: 'Vragen voor je overstapt',
  faq: [
    { q: 'Is de nauwkeurigheid gelijk in mijn talen?', a: 'We publiceren geen algemeen nauwkeurigheidscijfer: het hangt af van de taal, je regels en je reacties. De sandbox beantwoordt de vraag op je eigen reacties, taal voor taal, voordat je iets omzet.' },
    { q: 'Hoe lang duurt de overstap?', a: 'Facebook, Instagram, YouTube en WordPress koppel je in een paar klikken. Voor je eigen site zijn het de twee API-aanroepen hierboven. De parallelle test start zodra een bron gekoppeld is, en jij kiest de overstapdatum.' },
    { q: 'Blijven onze gegevens in de EU?', a: 'Ja. OpenModeration wordt gebouwd en gehost in de Europese Unie, onder de AVG.' },
    { q: 'En de DSA?', a: 'Elk besluit heeft een geschreven reden, het activiteitenlog toont of het automatisch was of door een genoemde moderator genomen, meldingen staan in één wachtrij en de cijfers voor je transparantierapport zijn te exporteren.' },
  ],
};

export const vendorSwitch: Record<string, Copy> = { en: EN, fr: FR, de: DE, es: ES, it: IT, pt: PT, pl: PL, nl: NL };
