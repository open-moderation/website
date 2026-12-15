// Page produit MCP (interroger ses commentaires depuis une IA) : textes par langue.
// Italien, portugais, polonais et néerlandais : mcpMore.ts. Démonstration animée : mcpDemo.ts.
// Ne promettre que ce que le serveur expose : lecture seule, outils get_stats, list_contents, get_content, list_reports, list_events.
export interface McpCopy {
  navTitle: string; navDesc: string; home: string; product: string;
  title: string; description: string;
  eyebrow: string; h1: string; intro: string; book: string; seePrompts: string;
  shortTitle: string; short: string;
  useTitle: string; useIntro: string; ask: string;
  uses: Array<{ who: string; title: string; text: string; prompt: string }>;
  outTitle: string; outputs: Array<{ title: string; text: string }>;
  setupTitle: string; setup: string[]; urlLabel: string; cliLabel: string; copy: string; copied: string;
  safeTitle: string; safe: Array<{ title: string; text: string }>;
  limitsTitle: string; limits: string;
  faqTitle: string; faq: Array<{ question: string; answer: string }>;
  ctaTitle: string; ctaText: string;
  teaser: { title: string; text: string; link: string };
}

import { it, nl, pl, pt } from './mcpMore';

export const mcpServerUrl = 'https://api.openmoderation.com/mcp';

const fr: McpCopy = {
  navTitle: 'Vos données dans votre IA (MCP)', navDesc: 'Interrogez vos commentaires depuis ChatGPT ou Claude',
  home: 'Accueil', product: 'Produit',
  title: 'Connecteur MCP : vos commentaires dans ChatGPT et Claude',
  description: "Reliez les commentaires de Facebook, Instagram, YouTube et de votre site à ChatGPT, Claude ou une autre IA compatible MCP. Lecture seule, sans code ni export.",
  eyebrow: 'Nouveau · Connecteur MCP',
  h1: 'Posez vos questions à vos commentaires, depuis votre IA',
  intro: "Votre audience vous dit chaque jour ce qu'elle aime, ce qu'elle ne comprend pas et ce qu'elle attend. Connectez OpenModeration à ChatGPT, Claude ou une autre IA compatible, et demandez-le-lui en langage courant.",
  book: 'Voir une démonstration', seePrompts: 'Voir les questions à poser',
  shortTitle: 'En bref',
  short: "Le connecteur MCP d'OpenModeration permet à une IA comme ChatGPT ou Claude de lire, en lecture seule, les commentaires, les signalements, les décisions et les statistiques de votre espace. Vous posez une question en français, l'IA va chercher les données et vous répond par une synthèse, un tableau, un graphique ou un document.",
  useTitle: 'Ce que vous pouvez lui demander', useIntro: 'Des questions à copier telles quelles, par métier.', ask: 'À demander',
  uses: [
    { who: 'Rédactions', title: "Trouver des idées d'articles", text: "Les questions restées sans réponse sous un article font souvent le sujet suivant.", prompt: "Lis les commentaires des 7 derniers jours. Liste les questions de lecteurs restées sans réponse, regroupe-les par thème et propose 5 angles d'articles." },
    { who: 'Journalistes', title: 'Savoir ce que pense le lectorat', text: "Les arguments pour, les arguments contre et les points de désaccord, sans lire des centaines de messages.", prompt: "Résume les réactions sous cet article : les principaux arguments de chaque camp, ce qui fait consensus, et trois commentaires représentatifs de chaque position." },
    { who: 'Journalistes', title: 'Repérer erreurs et témoignages', text: 'Un lecteur qui signale une erreur ou raconte son expérience se perd vite dans le flot.', prompt: "Dans les commentaires d'hier, repère ceux qui signalent une erreur factuelle et ceux qui apportent un témoignage direct. Donne le lien de chacun." },
    { who: 'Réseaux sociaux', title: "Comprendre ce qui enthousiasme l'audience", text: 'Comparez les publications selon le ton et le contenu des réactions, pas seulement leur nombre.', prompt: "Compare nos publications du mois : lesquelles suscitent de l'enthousiasme, lesquelles de l'agacement, et pourquoi ? Tire trois recommandations pour le mois prochain." },
    { who: 'Communication', title: 'Voir monter une polémique', text: "Un angle de critique qui revient sur plusieurs publications mérite d'être vu tôt.", prompt: "Compare les commentaires des dernières 24 heures à ceux de la semaine passée. Quels sujets de critique sont nouveaux ou en hausse ? Rédige une note de cinq lignes pour la direction." },
    { who: 'Marques', title: 'Écouter les clients', text: 'Livraison, taille, prix, service : les irritants sont déjà écrits sous vos publications.', prompt: "Classe les commentaires du mois par irritant client (livraison, qualité, prix, service), du plus au moins fréquent, avec un exemple pour chacun." },
    { who: 'Community managers', title: 'Enrichir la FAQ', text: 'Les mêmes questions reviennent ? Autant y répondre une fois pour toutes.', prompt: "Quelles sont les 10 questions les plus fréquentes de nos abonnés ce mois-ci ? Rédige une réponse type pour chacune, à faire valider." },
    { who: 'Juridique et conformité', title: 'Préparer le rapport DSA', text: 'Volumes, décisions automatiques et humaines, signalements : la matière du rapport de transparence est déjà là.', prompt: "Prépare un brouillon de rapport de transparence DSA pour l'année : contenus modérés, refus par plateforme, signalements et suites données, décisions corrigées à la main." },
    { who: 'Modération', title: 'Affiner la charte', text: 'Les décisions corrigées par un humain montrent où la règle est floue.', prompt: "Regarde les décisions corrigées à la main ce mois-ci. Quels types de cas reviennent ? Propose une précision de notre charte pour chacun." },
  ],
  outTitle: 'Et le résultat, au format qui vous sert',
  outputs: [
    { title: 'Une présentation', text: "Le bilan du mois en quelques diapositives, si votre assistant sait créer des fichiers PowerPoint." },
    { title: 'Des graphiques', text: "L'évolution des volumes et des refus, par jour, par semaine, par mois ou par plateforme." },
    { title: 'Un rapport', text: 'Une note pour la direction, un brouillon de rapport DSA, un compte rendu hebdomadaire.' },
    { title: 'Un tableau', text: 'Les commentaires retenus, avec leur lien, leur décision et la raison écrite.' },
  ],
  setupTitle: 'Se connecter en quatre étapes',
  setup: ["Dans votre IA, ajoutez un connecteur MCP distant avec l'adresse ci-dessous.", 'Une page s’ouvre : connectez-vous à OpenModeration. Aucune clé API à copier.', "Choisissez l'espace de travail que l'IA pourra lire.", 'Validez l’accès, puis posez votre première question.'],
  urlLabel: 'Adresse du serveur', cliLabel: 'Dans Claude Code', copy: 'Copier', copied: 'Copié',
  safeTitle: 'Vous gardez la main',
  safe: [
    { title: 'Lecture seule', text: "L'IA consulte. Elle ne peut ni masquer, ni publier, ni modifier quoi que ce soit." },
    { title: 'Un seul espace', text: "Chaque connexion est liée à l'espace de travail que vous avez choisi, et à vos droits." },
    { title: 'Accès révocable', text: 'La liste des connexions est dans vos réglages : vous en retirez une quand vous voulez.' },
  ],
  limitsTitle: 'Bon à savoir',
  limits: "Les données que l'IA consulte sont transmises à son fournisseur. Choisissez un assistant conforme à la politique de votre organisation. Les commentaires reflètent ceux qui s'expriment, pas toute votre audience : relisez les synthèses avant de décider ou de publier.",
  faqTitle: 'Questions fréquentes',
  faq: [
    { question: 'Le MCP, c’est quoi ?', answer: "Le Model Context Protocol (MCP) est un standard ouvert qui permet à une IA de consulter les données d'un autre outil. Avec le connecteur d'OpenModeration, votre assistant lit vos commentaires et vos statistiques au moment où vous posez la question, sans export ni copier-coller." },
    { question: 'Quelles IA sont compatibles ?', answer: "Claude, ChatGPT et les autres assistants qui acceptent un serveur MCP distant avec connexion OAuth. Selon l'assistant, cette option peut dépendre de votre abonnement ou d'un réglage de votre administrateur." },
    { question: "Peut-on analyser les commentaires Facebook, Instagram et YouTube avec ChatGPT ?", answer: "Oui, dès lors que ces comptes sont connectés à OpenModeration. L'IA lit les commentaires reçus, avec la publication à laquelle ils répondent, et peut comparer vos plateformes entre elles ainsi que votre site." },
    { question: "Comment l'IA sait-elle ce qui plaît à l'audience ?", answer: "Elle lit le texte des commentaires et en déduit le ton et les sujets. C'est une interprétation, pas une mesure : les mentions « j'aime », les vues et les partages ne font pas partie des données transmises." },
    { question: "L'IA peut-elle produire un rapport DSA ?", answer: "Elle peut en préparer un brouillon à partir de vos décisions, de vos signalements et de vos statistiques. Votre équipe juridique doit le relire et le valider avant publication." },
    { question: 'Faut-il un développeur ?', answer: "Non. Il suffit de coller l'adresse du serveur dans les réglages de votre assistant, puis de vous connecter. Notre équipe peut le faire avec vous." },
  ],
  ctaTitle: 'Voyez ce que disent vraiment vos commentaires', ctaText: 'On branche votre IA avec vous, sur vos propres commentaires.',
  teaser: { title: 'Vos commentaires répondent à vos questions', text: "Connectez OpenModeration à ChatGPT, Claude ou une autre IA. Demandez des idées d'articles, ce qui enthousiasme votre audience, un brouillon de rapport DSA ou la présentation du mois.", link: 'Découvrir le connecteur MCP' },
};

const en: McpCopy = {
  navTitle: 'Your data in your AI (MCP)', navDesc: 'Ask ChatGPT or Claude about your comments',
  home: 'Home', product: 'Product',
  title: 'MCP Connector: Your Comments in ChatGPT and Claude',
  description: "Connect comments from Facebook, Instagram, YouTube and your website to ChatGPT, Claude or any MCP-compatible AI. Read-only, OAuth sign-in, no code needed.",
  eyebrow: 'New · MCP connector',
  h1: 'Ask your comments anything, from your own AI',
  intro: 'Every day your audience tells you what it likes, what it does not understand and what it wants next. Connect OpenModeration to ChatGPT, Claude or another compatible AI, and ask in plain language.',
  book: 'See a demo', seePrompts: 'See what to ask',
  shortTitle: 'Short answer',
  short: 'The OpenModeration MCP connector lets an AI such as ChatGPT or Claude read the comments, user reports, moderation decisions and statistics in your workspace, read-only. You ask a question in plain language; the AI fetches the data and answers with a summary, a table, a chart or a document.',
  useTitle: 'What you can ask', useIntro: 'Questions to copy as they are, by role.', ask: 'Ask this',
  uses: [
    { who: 'Newsrooms', title: 'Find story ideas', text: 'The questions left unanswered under one article are often the next article.', prompt: 'Read the comments from the last 7 days. List reader questions that were left unanswered, group them by theme and suggest 5 story angles.' },
    { who: 'Journalists', title: 'Know what readers think', text: 'Arguments for, arguments against and points of disagreement, without reading hundreds of messages.', prompt: 'Summarise the reactions to this article: the main arguments on each side, what people agree on, and three representative comments for each position.' },
    { who: 'Journalists', title: 'Spot errors and first-hand accounts', text: 'A reader who flags a mistake or shares an experience is easily lost in the flow.', prompt: "In yesterday's comments, find those that report a factual error and those that offer a first-hand account. Give me the link to each." },
    { who: 'Social media', title: 'See what excites your audience', text: 'Compare posts by the tone and content of the replies, not just how many there are.', prompt: "Compare this month's posts: which ones sparked enthusiasm, which ones annoyance, and why? Give me three recommendations for next month." },
    { who: 'Communications', title: 'Catch a controversy early', text: 'A criticism that returns across several posts deserves to be seen early.', prompt: 'Compare the comments from the last 24 hours with last week. Which criticisms are new or growing? Write a five-line note for management.' },
    { who: 'Brands', title: 'Listen to customers', text: 'Delivery, sizing, price, service: the pain points are already written under your posts.', prompt: "Sort this month's comments by customer pain point (delivery, quality, price, service), most frequent first, with one example each." },
    { who: 'Community managers', title: 'Improve the FAQ', text: 'The same questions keep coming back? Answer them once and for all.', prompt: 'What are the 10 most frequent questions from our followers this month? Draft a standard answer for each, for approval.' },
    { who: 'Legal and compliance', title: 'Prepare the DSA report', text: 'Volumes, automated and human decisions, notices: the raw material of a transparency report is already there.', prompt: 'Draft a DSA transparency report for the year: moderated content, rejections by platform, user reports and outcomes, decisions corrected by hand.' },
    { who: 'Moderation', title: 'Sharpen your rules', text: 'Decisions corrected by a human show where a rule is unclear.', prompt: 'Look at the decisions corrected by hand this month. Which types of case recur? Suggest a clarification to our guidelines for each.' },
  ],
  outTitle: 'And the result, in the format you need',
  outputs: [
    { title: 'A slide deck', text: 'The monthly review in a few slides, if your assistant can create PowerPoint files.' },
    { title: 'Charts', text: 'Volumes and rejections over time, by day, week, month or platform.' },
    { title: 'A report', text: 'A management note, a draft DSA report, a weekly summary.' },
    { title: 'A table', text: 'The comments that matter, with their link, decision and written reason.' },
  ],
  setupTitle: 'Connect in four steps',
  setup: ['In your AI, add a remote MCP connector with the address below.', 'A page opens: sign in to OpenModeration. No API key to copy.', 'Choose the workspace the AI may read.', 'Approve access, then ask your first question.'],
  urlLabel: 'Server address', cliLabel: 'In Claude Code', copy: 'Copy', copied: 'Copied',
  safeTitle: 'You stay in control',
  safe: [
    { title: 'Read-only', text: 'The AI can look. It cannot hide, publish or change anything.' },
    { title: 'One workspace', text: 'Each connection is tied to the workspace you chose, and to your own access rights.' },
    { title: 'Revocable', text: 'Your connections are listed in your settings. Remove one whenever you like.' },
  ],
  limitsTitle: 'Good to know',
  limits: 'The data the AI reads is sent to its provider, so choose an assistant that fits your organisation’s policy. Comments reflect the people who speak up, not your whole audience: review summaries before you decide or publish.',
  faqTitle: 'Frequently asked questions',
  faq: [
    { question: 'What is MCP?', answer: 'The Model Context Protocol (MCP) is an open standard that lets an AI look up data in another tool. With the OpenModeration connector, your assistant reads your comments and statistics when you ask, with no export and no copy-paste.' },
    { question: 'Which AI assistants are compatible?', answer: 'Claude, ChatGPT and other assistants that accept a remote MCP server with OAuth sign-in. Depending on the assistant, this option may require a certain plan or a setting enabled by your administrator.' },
    { question: 'Can I analyse Facebook, Instagram and YouTube comments with ChatGPT?', answer: 'Yes, once those accounts are connected to OpenModeration. The AI reads the comments you receive, along with the post they reply to, and can compare your platforms with each other and with your website.' },
    { question: 'How does the AI know what the audience likes?', answer: 'It reads the text of the comments and infers tone and topics. That is an interpretation, not a measurement: likes, views and shares are not part of the data provided.' },
    { question: 'Can the AI produce a DSA report?', answer: 'It can prepare a draft from your decisions, user reports and statistics. Your legal team should review and approve it before publication.' },
    { question: 'Do we need a developer?', answer: 'No. Paste the server address into your assistant’s settings and sign in. Our team can do it with you.' },
  ],
  ctaTitle: 'Find out what your comments are really saying', ctaText: 'We connect your AI with you, on your own comments.',
  teaser: { title: 'Your comments, answering your questions', text: 'Connect OpenModeration to ChatGPT, Claude or another AI. Ask for story ideas, what excites your audience, a draft DSA report or the monthly slide deck.', link: 'Discover the MCP connector' },
};

const es: McpCopy = {
  navTitle: 'Tus datos en tu IA (MCP)', navDesc: 'Pregunta a ChatGPT o Claude por tus comentarios',
  home: 'Inicio', product: 'Producto',
  title: 'Conector MCP: tus comentarios en ChatGPT y Claude',
  description: "Conecta los comentarios de Facebook, Instagram, YouTube y tu web a ChatGPT, Claude u otra IA compatible con MCP. Solo lectura, acceso OAuth y sin código.",
  eyebrow: 'Nuevo · Conector MCP',
  h1: 'Pregunta lo que quieras a tus comentarios, desde tu IA',
  intro: 'Tu audiencia te cuenta cada día qué le gusta, qué no entiende y qué espera. Conecta OpenModeration a ChatGPT, Claude u otra IA compatible y pregúntaselo con tus palabras.',
  book: 'Ver una demostración', seePrompts: 'Ver qué preguntar',
  shortTitle: 'En resumen',
  short: 'El conector MCP de OpenModeration permite que una IA como ChatGPT o Claude lea, en modo de solo lectura, los comentarios, las denuncias, las decisiones y las estadísticas de tu espacio. Haces una pregunta en español; la IA busca los datos y responde con un resumen, una tabla, un gráfico o un documento.',
  useTitle: 'Qué puedes preguntarle', useIntro: 'Preguntas listas para copiar, por perfil.', ask: 'Pregunta',
  uses: [
    { who: 'Redacciones', title: 'Encontrar ideas de artículos', text: 'Las preguntas sin respuesta bajo un artículo suelen ser el siguiente artículo.', prompt: 'Lee los comentarios de los últimos 7 días. Enumera las preguntas de lectores sin respuesta, agrúpalas por tema y propón 5 enfoques de artículos.' },
    { who: 'Periodistas', title: 'Saber qué piensan los lectores', text: 'Argumentos a favor, en contra y puntos de desacuerdo, sin leer cientos de mensajes.', prompt: 'Resume las reacciones a este artículo: los principales argumentos de cada postura, en qué hay consenso y tres comentarios representativos de cada una.' },
    { who: 'Periodistas', title: 'Detectar errores y testimonios', text: 'Un lector que avisa de un error o cuenta su experiencia se pierde fácilmente.', prompt: 'En los comentarios de ayer, localiza los que señalan un error factual y los que aportan un testimonio directo. Dame el enlace de cada uno.' },
    { who: 'Redes sociales', title: 'Entender qué entusiasma a la audiencia', text: 'Compara publicaciones por el tono y el contenido de las reacciones, no solo por su número.', prompt: 'Compara nuestras publicaciones del mes: ¿cuáles generan entusiasmo, cuáles molestia y por qué? Dame tres recomendaciones para el mes que viene.' },
    { who: 'Comunicación', title: 'Ver venir una polémica', text: 'Una crítica que se repite en varias publicaciones merece verse pronto.', prompt: 'Compara los comentarios de las últimas 24 horas con los de la semana pasada. ¿Qué críticas son nuevas o van en aumento? Redacta una nota de cinco líneas para la dirección.' },
    { who: 'Marcas', title: 'Escuchar a los clientes', text: 'Entrega, tallas, precio, servicio: los problemas ya están escritos en tus publicaciones.', prompt: 'Clasifica los comentarios del mes por problema del cliente (entrega, calidad, precio, servicio), del más al menos frecuente, con un ejemplo de cada uno.' },
    { who: 'Community managers', title: 'Mejorar las preguntas frecuentes', text: '¿Se repiten las mismas preguntas? Respóndelas de una vez por todas.', prompt: '¿Cuáles son las 10 preguntas más frecuentes de nuestros seguidores este mes? Redacta una respuesta tipo para cada una, pendiente de validación.' },
    { who: 'Legal y cumplimiento', title: 'Preparar el informe DSA', text: 'Volúmenes, decisiones automáticas y humanas, denuncias: la base del informe de transparencia ya está ahí.', prompt: 'Prepara un borrador de informe de transparencia DSA del año: contenidos moderados, rechazos por plataforma, denuncias y su resultado, decisiones corregidas a mano.' },
    { who: 'Moderación', title: 'Afinar las normas', text: 'Las decisiones corregidas por una persona muestran dónde la norma es ambigua.', prompt: 'Revisa las decisiones corregidas a mano este mes. ¿Qué tipos de caso se repiten? Propón una aclaración de nuestras normas para cada uno.' },
  ],
  outTitle: 'Y el resultado, en el formato que necesitas',
  outputs: [
    { title: 'Una presentación', text: 'El balance del mes en unas diapositivas, si tu asistente puede crear archivos de PowerPoint.' },
    { title: 'Gráficos', text: 'La evolución de volúmenes y rechazos por día, semana, mes o plataforma.' },
    { title: 'Un informe', text: 'Una nota para la dirección, un borrador de informe DSA, un resumen semanal.' },
    { title: 'Una tabla', text: 'Los comentarios relevantes, con su enlace, su decisión y el motivo por escrito.' },
  ],
  setupTitle: 'Conéctate en cuatro pasos',
  setup: ['En tu IA, añade un conector MCP remoto con la dirección de abajo.', 'Se abre una página: inicia sesión en OpenModeration. No hay que copiar ninguna clave API.', 'Elige el espacio de trabajo que la IA podrá leer.', 'Autoriza el acceso y haz tu primera pregunta.'],
  urlLabel: 'Dirección del servidor', cliLabel: 'En Claude Code', copy: 'Copiar', copied: 'Copiado',
  safeTitle: 'Tú mantienes el control',
  safe: [
    { title: 'Solo lectura', text: 'La IA consulta. No puede ocultar, publicar ni modificar nada.' },
    { title: 'Un único espacio', text: 'Cada conexión está vinculada al espacio que elegiste y a tus permisos.' },
    { title: 'Acceso revocable', text: 'Las conexiones aparecen en tus ajustes: retira una cuando quieras.' },
  ],
  limitsTitle: 'Conviene saberlo',
  limits: 'Los datos que consulta la IA se transmiten a su proveedor: elige un asistente acorde con la política de tu organización. Los comentarios reflejan a quienes se expresan, no a toda tu audiencia: revisa los resúmenes antes de decidir o publicar.',
  faqTitle: 'Preguntas frecuentes',
  faq: [
    { question: '¿Qué es MCP?', answer: 'El Model Context Protocol (MCP) es un estándar abierto que permite a una IA consultar los datos de otra herramienta. Con el conector de OpenModeration, tu asistente lee tus comentarios y estadísticas cuando preguntas, sin exportar ni copiar y pegar.' },
    { question: '¿Qué asistentes de IA son compatibles?', answer: 'Claude, ChatGPT y otros asistentes que acepten un servidor MCP remoto con acceso OAuth. Según el asistente, la opción puede depender de tu plan o de un ajuste de tu administrador.' },
    { question: '¿Se pueden analizar comentarios de Facebook, Instagram y YouTube con ChatGPT?', answer: 'Sí, si esas cuentas están conectadas a OpenModeration. La IA lee los comentarios recibidos junto con la publicación a la que responden, y puede comparar tus plataformas entre sí y con tu sitio web.' },
    { question: '¿Cómo sabe la IA qué gusta a la audiencia?', answer: 'Lee el texto de los comentarios y deduce el tono y los temas. Es una interpretación, no una medición: los «me gusta», las visualizaciones y los compartidos no forman parte de los datos.' },
    { question: '¿Puede la IA elaborar un informe DSA?', answer: 'Puede preparar un borrador a partir de tus decisiones, denuncias y estadísticas. Tu equipo legal debe revisarlo y aprobarlo antes de publicarlo.' },
    { question: '¿Hace falta un desarrollador?', answer: 'No. Pega la dirección del servidor en los ajustes de tu asistente e inicia sesión. Nuestro equipo puede hacerlo contigo.' },
  ],
  ctaTitle: 'Descubre lo que dicen de verdad tus comentarios', ctaText: 'Conectamos tu IA contigo, con tus propios comentarios.',
  teaser: { title: 'Tus comentarios responden a tus preguntas', text: 'Conecta OpenModeration a ChatGPT, Claude u otra IA. Pide ideas de artículos, qué entusiasma a tu audiencia, un borrador de informe DSA o la presentación del mes.', link: 'Descubrir el conector MCP' },
};

const de: McpCopy = {
  navTitle: 'Ihre Daten in Ihrer KI (MCP)', navDesc: 'Kommentare mit ChatGPT oder Claude auswerten',
  home: 'Startseite', product: 'Produkt',
  title: 'MCP-Connector: Ihre Kommentare in ChatGPT und Claude',
  description: "Verbinden Sie Kommentare von Facebook, Instagram, YouTube und Ihrer Website mit ChatGPT, Claude oder anderer MCP-fähiger KI. Nur Lesezugriff, ohne Code.",
  eyebrow: 'Neu · MCP-Connector',
  h1: 'Fragen Sie Ihre Kommentare, direkt aus Ihrer KI',
  intro: 'Ihr Publikum sagt Ihnen jeden Tag, was ihm gefällt, was es nicht versteht und was es erwartet. Verbinden Sie OpenModeration mit ChatGPT, Claude oder einer anderen kompatiblen KI und fragen Sie einfach nach.',
  book: 'Demo ansehen', seePrompts: 'Beispielfragen ansehen',
  shortTitle: 'Kurz gesagt',
  short: 'Mit dem MCP-Connector von OpenModeration kann eine KI wie ChatGPT oder Claude die Kommentare, Meldungen, Entscheidungen und Statistiken Ihres Arbeitsbereichs lesen, ohne etwas zu ändern. Sie stellen eine Frage auf Deutsch, die KI holt die Daten und antwortet mit einer Zusammenfassung, einer Tabelle, einem Diagramm oder einem Dokument.',
  useTitle: 'Was Sie fragen können', useIntro: 'Fragen zum direkten Kopieren, nach Aufgabe.', ask: 'Beispielfrage',
  uses: [
    { who: 'Redaktionen', title: 'Themenideen finden', text: 'Unbeantwortete Fragen unter einem Artikel sind oft der nächste Artikel.', prompt: 'Lies die Kommentare der letzten 7 Tage. Liste unbeantwortete Leserfragen auf, gruppiere sie nach Themen und schlage 5 Artikelideen vor.' },
    { who: 'Journalisten', title: 'Wissen, was Leser denken', text: 'Argumente dafür, Argumente dagegen und Streitpunkte, ohne Hunderte Beiträge zu lesen.', prompt: 'Fasse die Reaktionen auf diesen Artikel zusammen: die wichtigsten Argumente jeder Seite, worüber Einigkeit besteht und je drei typische Kommentare.' },
    { who: 'Journalisten', title: 'Fehler und Erfahrungsberichte entdecken', text: 'Wer auf einen Fehler hinweist oder eigene Erfahrungen schildert, geht schnell unter.', prompt: 'Finde in den Kommentaren von gestern Hinweise auf sachliche Fehler und persönliche Erfahrungsberichte. Gib mir jeweils den Link.' },
    { who: 'Social Media', title: 'Sehen, was das Publikum begeistert', text: 'Vergleichen Sie Beiträge nach Ton und Inhalt der Reaktionen, nicht nur nach ihrer Zahl.', prompt: 'Vergleiche unsere Beiträge dieses Monats: Welche lösen Begeisterung aus, welche Ärger, und warum? Gib mir drei Empfehlungen für nächsten Monat.' },
    { who: 'Kommunikation', title: 'Kontroversen früh erkennen', text: 'Kritik, die unter mehreren Beiträgen auftaucht, sollten Sie früh sehen.', prompt: 'Vergleiche die Kommentare der letzten 24 Stunden mit der Vorwoche. Welche Kritikpunkte sind neu oder nehmen zu? Schreibe eine fünfzeilige Notiz für die Leitung.' },
    { who: 'Marken', title: 'Kunden zuhören', text: 'Lieferung, Größe, Preis, Service: Die Ärgernisse stehen längst unter Ihren Beiträgen.', prompt: 'Sortiere die Kommentare des Monats nach Kundenproblem (Lieferung, Qualität, Preis, Service), das häufigste zuerst, mit je einem Beispiel.' },
    { who: 'Community Management', title: 'FAQ verbessern', text: 'Immer dieselben Fragen? Beantworten Sie sie ein für alle Mal.', prompt: 'Was sind die 10 häufigsten Fragen unserer Follower in diesem Monat? Entwirf für jede eine Standardantwort zur Freigabe.' },
    { who: 'Recht und Compliance', title: 'DSA-Bericht vorbereiten', text: 'Mengen, automatische und menschliche Entscheidungen, Meldungen: Das Material für den Transparenzbericht ist schon da.', prompt: 'Entwirf einen DSA-Transparenzbericht für das Jahr: moderierte Inhalte, Ablehnungen je Plattform, Meldungen und ihr Ausgang, manuell korrigierte Entscheidungen.' },
    { who: 'Moderation', title: 'Regeln schärfen', text: 'Von Menschen korrigierte Entscheidungen zeigen, wo eine Regel unklar ist.', prompt: 'Sieh dir die manuell korrigierten Entscheidungen dieses Monats an. Welche Fälle wiederholen sich? Schlage für jeden eine Präzisierung unserer Richtlinien vor.' },
  ],
  outTitle: 'Und das Ergebnis im passenden Format',
  outputs: [
    { title: 'Eine Präsentation', text: 'Der Monatsrückblick auf wenigen Folien, sofern Ihr Assistent PowerPoint-Dateien erstellen kann.' },
    { title: 'Diagramme', text: 'Mengen und Ablehnungen im Zeitverlauf, nach Tag, Woche, Monat oder Plattform.' },
    { title: 'Ein Bericht', text: 'Eine Notiz für die Leitung, ein Entwurf des DSA-Berichts, ein Wochenüberblick.' },
    { title: 'Eine Tabelle', text: 'Die relevanten Kommentare mit Link, Entscheidung und schriftlicher Begründung.' },
  ],
  setupTitle: 'In vier Schritten verbunden',
  setup: ['Fügen Sie in Ihrer KI einen entfernten MCP-Connector mit der untenstehenden Adresse hinzu.', 'Eine Seite öffnet sich: Melden Sie sich bei OpenModeration an. Kein API-Schlüssel nötig.', 'Wählen Sie den Arbeitsbereich, den die KI lesen darf.', 'Bestätigen Sie den Zugriff und stellen Sie Ihre erste Frage.'],
  urlLabel: 'Serveradresse', cliLabel: 'In Claude Code', copy: 'Kopieren', copied: 'Kopiert',
  safeTitle: 'Sie behalten die Kontrolle',
  safe: [
    { title: 'Nur Lesezugriff', text: 'Die KI liest mit. Sie kann nichts ausblenden, veröffentlichen oder ändern.' },
    { title: 'Ein Arbeitsbereich', text: 'Jede Verbindung gilt für den gewählten Arbeitsbereich und im Rahmen Ihrer Rechte.' },
    { title: 'Jederzeit widerrufbar', text: 'Alle Verbindungen stehen in Ihren Einstellungen und lassen sich dort entfernen.' },
  ],
  limitsTitle: 'Gut zu wissen',
  limits: 'Die von der KI gelesenen Daten werden an deren Anbieter übermittelt. Wählen Sie einen Assistenten, der zu den Vorgaben Ihrer Organisation passt. Kommentare zeigen, was die Schreibenden denken, nicht das gesamte Publikum: Prüfen Sie Zusammenfassungen, bevor Sie entscheiden oder veröffentlichen.',
  faqTitle: 'Häufige Fragen',
  faq: [
    { question: 'Was ist MCP?', answer: 'Das Model Context Protocol (MCP) ist ein offener Standard, mit dem eine KI Daten aus einem anderen Tool abrufen kann. Mit dem Connector von OpenModeration liest Ihr Assistent Kommentare und Statistiken, wenn Sie fragen, ohne Export und ohne Kopieren.' },
    { question: 'Welche KI-Assistenten sind kompatibel?', answer: 'Claude, ChatGPT und andere Assistenten, die einen entfernten MCP-Server mit OAuth-Anmeldung unterstützen. Je nach Assistent kann dafür ein bestimmter Tarif oder eine Freigabe durch Ihre Administration nötig sein.' },
    { question: 'Kann man Kommentare von Facebook, Instagram und YouTube mit ChatGPT auswerten?', answer: 'Ja, sobald diese Konten mit OpenModeration verbunden sind. Die KI liest die eingegangenen Kommentare samt zugehörigem Beitrag und kann Ihre Plattformen untereinander und mit Ihrer Website vergleichen.' },
    { question: 'Woher weiß die KI, was dem Publikum gefällt?', answer: 'Sie liest den Text der Kommentare und leitet daraus Ton und Themen ab. Das ist eine Interpretation, keine Messung: Likes, Aufrufe und geteilte Beiträge gehören nicht zu den Daten.' },
    { question: 'Kann die KI einen DSA-Bericht erstellen?', answer: 'Sie kann aus Ihren Entscheidungen, Meldungen und Statistiken einen Entwurf vorbereiten. Ihre Rechtsabteilung sollte ihn vor der Veröffentlichung prüfen und freigeben.' },
    { question: 'Brauchen wir Entwickler?', answer: 'Nein. Fügen Sie die Serveradresse in den Einstellungen Ihres Assistenten ein und melden Sie sich an. Unser Team macht das gern mit Ihnen zusammen.' },
  ],
  ctaTitle: 'Erfahren Sie, was Ihre Kommentare wirklich sagen', ctaText: 'Wir verbinden Ihre KI gemeinsam mit Ihnen, mit Ihren eigenen Kommentaren.',
  teaser: { title: 'Ihre Kommentare beantworten Ihre Fragen', text: 'Verbinden Sie OpenModeration mit ChatGPT, Claude oder einer anderen KI. Fragen Sie nach Themenideen, nach dem, was Ihr Publikum begeistert, nach einem Entwurf des DSA-Berichts oder der Monatspräsentation.', link: 'MCP-Connector entdecken' },
};

const data: Record<string, McpCopy> = { en, fr, es, de, it, pt, pl, nl };
export const mcpCopy = (locale: string): McpCopy => data[locale] ?? en;
