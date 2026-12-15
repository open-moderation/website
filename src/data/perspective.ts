// Fin de Perspective API : blocs partagés par /alternatives/perspective-api et le guide de migration (8 langues).
// Sources relues le 15/12/2026 : perspectiveapi.com ; code et ticket #4902 de coralproject/talk (délai de 800 ms par
// défaut, l'erreur est notée et le commentaire continue) ; meta.discourse.org/t/98733 (extension « deprecated »).
// Correspondances : TOXICITY, IDENTITY_ATTACK et INSULT viennent de notre code (category_mapping.ts) ; les autres
// sont la catégorie la plus proche, à présenter comme telle.
export const SOURCES = { coral: 'https://github.com/coralproject/talk/issues/4902', discourse: 'https://meta.discourse.org/t/discourse-google-perspective-api/98733' };
export const ATTRIBUTES: [string, string][] = [['TOXICITY', 'toxicity'], ['SEVERE_TOXICITY', 'toxicity'], ['INSULT', 'harassment'], ['IDENTITY_ATTACK', 'hate'], ['THREAT', 'violence'], ['SEXUALLY_EXPLICIT', 'sexual'], ['PROFANITY', '']];
interface P { badge: string; casesH2: string; cases: [string, string, string?][]; source: string; mapH2: string; mapLede: string; from: string; to: string; severe: string; words: string; ctaT: string; ctaS: string }
export const perspective: Record<string, P> = {
  en: {
    badge: 'Last day of service: December 31, 2026', casesH2: 'What happens on January 1, 2027', source: 'Source',
    cases: [['Coral', 'The toxic comment filter calls Perspective. By default, if no answer comes within 800 milliseconds, Coral logs an error and the comment continues without a toxicity check. The site looks normal.', 'coral'], ['Discourse', 'The Perspective plugin is marked as deprecated. Discourse recommends its AI and Workflows features instead.', 'discourse'], ['Your own integration', 'Calls fail. Check what your code does next: publish the comment, hold it for review or return an error.']],
    mapH2: 'Find the matching category', mapLede: 'Use this table to move your settings. Scores are not comparable from one model to another, so set your thresholds again on your own comments.', from: 'Perspective attribute', to: 'Closest OpenModeration category', severe: 'with a higher threshold', words: 'your own list of forbidden words',
    ctaT: 'Replace Perspective API', ctaS: 'Test OpenModeration on your own comments. The free plan covers 1,000 comments a month.',
  },
  fr: {
    badge: 'Dernier jour de service : 31 décembre 2026', casesH2: 'Ce qui se passe le 1er janvier 2027', source: 'Source',
    cases: [['Coral', 'Le filtre de commentaires toxiques interroge Perspective. Par défaut, sans réponse en 800 millisecondes, Coral note une erreur et le commentaire continue sans contrôle de toxicité. Le site a l’air normal.', 'coral'], ['Discourse', 'L’extension Perspective est marquée comme obsolète. Discourse conseille ses fonctions AI et Workflows à la place.', 'discourse'], ['Votre propre intégration', 'Les appels échouent. Vérifiez ce que fait ensuite votre code : publier le commentaire, le mettre en attente ou renvoyer une erreur.']],
    mapH2: 'Trouvez la catégorie équivalente', mapLede: 'Ce tableau vous aide à reprendre vos réglages. Les scores ne se comparent pas d’un modèle à l’autre : réglez de nouveau vos seuils sur vos propres commentaires.', from: 'Attribut Perspective', to: 'Catégorie OpenModeration la plus proche', severe: 'avec un seuil plus élevé', words: 'votre liste de mots interdits',
    ctaT: 'Remplacez Perspective API', ctaS: 'Testez OpenModeration sur vos propres commentaires. L’offre gratuite couvre 1 000 commentaires par mois.',
  },
  es: {
    badge: 'Último día de servicio: 31 de diciembre de 2026', casesH2: 'Qué pasa el 1 de enero de 2027', source: 'Fuente',
    cases: [['Coral', 'El filtro de comentarios tóxicos consulta a Perspective. Por defecto, si no hay respuesta en 800 milisegundos, Coral registra un error y el comentario sigue sin control de toxicidad. El sitio parece normal.', 'coral'], ['Discourse', 'La extensión de Perspective está marcada como obsoleta. Discourse recomienda sus funciones AI y Workflows.', 'discourse'], ['Tu propia integración', 'Las llamadas fallan. Comprueba qué hace después tu código: publicar el comentario, retenerlo o devolver un error.']],
    mapH2: 'Encuentra la categoría equivalente', mapLede: 'Usa esta tabla para trasladar tus ajustes. Las puntuaciones no son comparables entre modelos: ajusta de nuevo los umbrales con tus propios comentarios.', from: 'Atributo de Perspective', to: 'Categoría más cercana en OpenModeration', severe: 'con un umbral más alto', words: 'tu lista de palabras prohibidas',
    ctaT: 'Sustituye Perspective API', ctaS: 'Prueba OpenModeration con tus propios comentarios. El plan gratuito cubre 1000 comentarios al mes.',
  },
  de: {
    badge: 'Letzter Tag: 31. Dezember 2026', casesH2: 'Was am 1. Januar 2027 passiert', source: 'Quelle',
    cases: [['Coral', 'Der Filter für toxische Kommentare fragt Perspective ab. Kommt standardmäßig innerhalb von 800 Millisekunden keine Antwort, protokolliert Coral einen Fehler und der Kommentar läuft ohne Toxizitätsprüfung weiter. Die Seite wirkt normal.', 'coral'], ['Discourse', 'Das Perspective-Plugin ist als veraltet markiert. Discourse empfiehlt stattdessen seine Funktionen AI und Workflows.', 'discourse'], ['Ihre eigene Integration', 'Die Aufrufe schlagen fehl. Prüfen Sie, was Ihr Code danach tut: den Kommentar veröffentlichen, zurückhalten oder einen Fehler melden.']],
    mapH2: 'Die passende Kategorie finden', mapLede: 'Mit dieser Tabelle übertragen Sie Ihre Einstellungen. Werte verschiedener Modelle sind nicht vergleichbar: Stellen Sie die Schwellen mit Ihren eigenen Kommentaren neu ein.', from: 'Perspective-Attribut', to: 'Nächste Kategorie in OpenModeration', severe: 'mit höherer Schwelle', words: 'Ihre eigene Liste gesperrter Wörter',
    ctaT: 'Perspective API ersetzen', ctaS: 'Testen Sie OpenModeration mit Ihren eigenen Kommentaren. Der kostenlose Tarif umfasst 1.000 Kommentare im Monat.',
  },
  it: {
    badge: 'Ultimo giorno di servizio: 31 dicembre 2026', casesH2: 'Cosa succede il 1° gennaio 2027', source: 'Fonte',
    cases: [['Coral', 'Il filtro dei commenti tossici interroga Perspective. Per impostazione predefinita, se non arriva una risposta entro 800 millisecondi, Coral registra un errore e il commento prosegue senza controllo di tossicità. Il sito sembra normale.', 'coral'], ['Discourse', 'Il plugin Perspective è indicato come obsoleto. Discourse consiglia le sue funzioni AI e Workflows.', 'discourse'], ['La tua integrazione', 'Le chiamate falliscono. Controlla cosa fa poi il tuo codice: pubblicare il commento, trattenerlo o restituire un errore.']],
    mapH2: 'Trova la categoria equivalente', mapLede: 'Usa questa tabella per riportare le tue impostazioni. I punteggi non sono confrontabili tra modelli diversi: imposta di nuovo le soglie sui tuoi commenti.', from: 'Attributo Perspective', to: 'Categoria OpenModeration più vicina', severe: 'con una soglia più alta', words: 'la tua lista di parole vietate',
    ctaT: 'Sostituisci Perspective API', ctaS: 'Prova OpenModeration sui tuoi commenti. Il piano gratuito copre 1.000 commenti al mese.',
  },
  pt: {
    badge: 'Último dia de serviço: 31 de dezembro de 2026', casesH2: 'O que acontece em 1º de janeiro de 2027', source: 'Fonte',
    cases: [['Coral', 'O filtro de comentários tóxicos consulta a Perspective. Por padrão, sem resposta em 800 milissegundos, o Coral registra um erro e o comentário segue sem controle de toxicidade. O site parece normal.', 'coral'], ['Discourse', 'O plugin da Perspective está marcado como obsoleto. O Discourse recomenda os recursos AI e Workflows.', 'discourse'], ['Sua própria integração', 'As chamadas falham. Verifique o que o seu código faz depois: publicar o comentário, segurá-lo ou retornar um erro.']],
    mapH2: 'Encontre a categoria equivalente', mapLede: 'Use esta tabela para levar suas configurações. As notas não são comparáveis entre modelos: ajuste os limites de novo com os seus próprios comentários.', from: 'Atributo da Perspective', to: 'Categoria mais próxima no OpenModeration', severe: 'com um limite mais alto', words: 'a sua lista de palavras proibidas',
    ctaT: 'Substitua a Perspective API', ctaS: 'Teste o OpenModeration com os seus próprios comentários. O plano gratuito cobre 1.000 comentários por mês.',
  },
  pl: {
    badge: 'Ostatni dzień działania: 31 grudnia 2026', casesH2: 'Co stanie się 1 stycznia 2027', source: 'Źródło',
    cases: [['Coral', 'Filtr toksycznych komentarzy pyta Perspective. Domyślnie, gdy odpowiedź nie nadejdzie w ciągu 800 milisekund, Coral zapisuje błąd, a komentarz idzie dalej bez kontroli toksyczności. Strona wygląda normalnie.', 'coral'], ['Discourse', 'Wtyczka Perspective jest oznaczona jako przestarzała. Discourse zaleca zamiast niej funkcje AI i Workflows.', 'discourse'], ['Twoja własna integracja', 'Zapytania kończą się błędem. Sprawdź, co potem robi Twój kod: publikuje komentarz, wstrzymuje go czy zwraca błąd.']],
    mapH2: 'Znajdź odpowiednią kategorię', mapLede: 'Ta tabela pomoże przenieść ustawienia. Wyniki różnych modeli nie są porównywalne: ustaw progi od nowa na własnych komentarzach.', from: 'Atrybut Perspective', to: 'Najbliższa kategoria OpenModeration', severe: 'z wyższym progiem', words: 'Twoja lista zakazanych słów',
    ctaT: 'Zastąp Perspective API', ctaS: 'Przetestuj OpenModeration na własnych komentarzach. Plan darmowy obejmuje 1000 komentarzy miesięcznie.',
  },
  nl: {
    badge: 'Laatste dag: 31 december 2026', casesH2: 'Wat er op 1 januari 2027 gebeurt', source: 'Bron',
    cases: [['Coral', 'Het filter voor toxische reacties raadpleegt Perspective. Komt er standaard binnen 800 milliseconden geen antwoord, dan noteert Coral een fout en gaat de reactie door zonder controle op toxiciteit. De site lijkt normaal.', 'coral'], ['Discourse', 'De Perspective-plugin is gemarkeerd als verouderd. Discourse raadt zijn functies AI en Workflows aan.', 'discourse'], ['Je eigen integratie', 'De aanroepen mislukken. Controleer wat je code daarna doet: de reactie plaatsen, vasthouden of een fout teruggeven.']],
    mapH2: 'Vind de passende categorie', mapLede: 'Met deze tabel zet je je instellingen over. Scores van verschillende modellen zijn niet vergelijkbaar: stel je drempels opnieuw in op je eigen reacties.', from: 'Perspective-attribuut', to: 'Dichtstbijzijnde categorie in OpenModeration', severe: 'met een hogere drempel', words: 'je eigen lijst met verboden woorden',
    ctaT: 'Vervang de Perspective API', ctaS: 'Test OpenModeration op je eigen reacties. Het gratis plan dekt 1.000 reacties per maand.',
  },
};
