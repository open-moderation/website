// Démonstration animée : les mêmes neuf commentaires (fictifs) se rangent autrement selon la question posée.
// Ordre des commentaires : 0-2 bus, 3-5 cantine, 6-8 piscine. Le classement par scénario est dans McpDemo.astro.
export interface DemoCopy {
  comments: string[]; // 9
  scenarios: Array<{ tab: string; q: string; cols: string[]; out: string }>; // 3 : thèmes, ton, plateformes
  label: string; note: string; pause: string; play: string; openIn: string;
  compareTitle: string; compareHead: string[]; compare: string[][];
}

export const demoCopy: Record<string, DemoCopy> = {
  fr: {
    comments: ['À partir de quand le nouveau tarif du bus ?', 'Enfin un bus le dimanche, merci !', 'Bus encore en retard ce matin…', 'La cantine est moins chère à côté', 'Ma fille adore les nouveaux menus', 'Qui fixe les prix de la cantine ?', 'Elle rouvre quand, la piscine ?', 'Hâte de replonger avec les enfants !', 'Deux ans de travaux, c’est long'],
    scenarios: [
      { tab: 'Idées d’articles', q: 'De quoi parlent nos lecteurs ? Propose trois sujets.', cols: ['Bus', 'Cantine', 'Piscine'], out: 'Trois sujets à traiter : la date du nouveau tarif, qui fixe les prix de la cantine, et la réouverture de la piscine.' },
      { tab: 'Ce qui plaît', q: 'Qu’est-ce qui enthousiasme notre audience, et qu’est-ce qui l’agace ?', cols: ['Enthousiasme', 'Agacement', 'Questions'], out: 'Le bus du dimanche et les nouveaux menus plaisent. Les retards, les prix et la durée des travaux agacent.' },
      { tab: 'Par plateforme', q: 'Nos plateformes réagissent-elles de la même façon ?', cols: ['Facebook', 'Instagram', 'Site'], out: 'Sur Facebook, on pose surtout des questions. Instagram est le plus critique. Sur le site, les avis sont partagés.' },
    ],
    label: 'Mêmes commentaires, trois questions', note: 'Commentaires fictifs, pour illustrer.', pause: 'Mettre en pause', play: 'Relancer', openIn: 'Ouvrir dans',
    compareTitle: 'Copier-coller, export ou connecteur MCP ?', compareHead: ['', 'Copier-coller', 'Export de fichier', 'Connecteur MCP'],
    compare: [['Fraîcheur des données', 'Au moment de la copie', 'À la date de l’export', 'À jour à chaque question'], ['Plusieurs plateformes', 'Une par une', 'Un fichier par outil', 'Toutes celles connectées'], ['Décision et motif', 'Absents', 'Selon l’outil', 'Inclus'], ['Effort à chaque analyse', 'Tout refaire', 'Réexporter, réimporter', 'Poser la question']],
  },
  en: {
    comments: ['When does the new bus fare start?', 'Finally a Sunday bus, thank you!', 'Bus late again this morning…', 'School meals cost less next door', 'My daughter loves the new menus', 'Who sets the school meal prices?', 'When does the pool reopen?', 'Can’t wait to swim with the kids!', 'Two years of works is too long'],
    scenarios: [
      { tab: 'Story ideas', q: 'What are our readers talking about? Suggest three stories.', cols: ['Bus', 'School meals', 'Pool'], out: 'Three stories to write: when the new fare starts, who sets school meal prices, and when the pool reopens.' },
      { tab: 'What they like', q: 'What excites our audience, and what annoys it?', cols: ['Enthusiasm', 'Annoyance', 'Questions'], out: 'The Sunday bus and the new menus go down well. Delays, prices and the length of the works annoy people.' },
      { tab: 'By platform', q: 'Do our platforms react in the same way?', cols: ['Facebook', 'Instagram', 'Website'], out: 'Facebook mostly asks questions. Instagram is the most critical. On the website, opinions are mixed.' },
    ],
    label: 'Same comments, three questions', note: 'Fictional comments, for illustration.', pause: 'Pause', play: 'Play', openIn: 'Open in',
    compareTitle: 'Copy-paste, export or MCP connector?', compareHead: ['', 'Copy-paste', 'File export', 'MCP connector'],
    compare: [['Data freshness', 'When you copied it', 'Date of the export', 'Up to date with each question'], ['Several platforms', 'One at a time', 'One file per tool', 'Every connected platform'], ['Decision and reason', 'Missing', 'Depends on the tool', 'Included'], ['Effort per analysis', 'Start over', 'Export and upload again', 'Ask the question']],
  },
  es: {
    comments: ['¿Desde cuándo sube el autobús?', '¡Por fin autobús los domingos, gracias!', 'El autobús, tarde otra vez…', 'El comedor es más barato al lado', 'A mi hija le encantan los menús', '¿Quién fija los precios del comedor?', '¿Cuándo reabre la piscina?', '¡Qué ganas de nadar con los niños!', 'Dos años de obras es mucho'],
    scenarios: [
      { tab: 'Ideas de artículos', q: '¿De qué hablan nuestros lectores? Propón tres temas.', cols: ['Autobús', 'Comedor', 'Piscina'], out: 'Tres temas: cuándo sube la tarifa, quién fija los precios del comedor y cuándo reabre la piscina.' },
      { tab: 'Qué gusta', q: '¿Qué entusiasma a nuestra audiencia y qué le molesta?', cols: ['Entusiasmo', 'Molestia', 'Preguntas'], out: 'Gustan el autobús del domingo y los nuevos menús. Molestan los retrasos, los precios y la duración de las obras.' },
      { tab: 'Por plataforma', q: '¿Reaccionan igual todas nuestras plataformas?', cols: ['Facebook', 'Instagram', 'Web'], out: 'En Facebook predominan las preguntas. Instagram es la más crítica. En la web, las opiniones están divididas.' },
    ],
    label: 'Los mismos comentarios, tres preguntas', note: 'Comentarios ficticios, con fines ilustrativos.', pause: 'Pausar', play: 'Reanudar', openIn: 'Abrir en',
    compareTitle: '¿Copiar y pegar, exportar o conector MCP?', compareHead: ['', 'Copiar y pegar', 'Exportar un archivo', 'Conector MCP'],
    compare: [['Actualidad de los datos', 'Cuando los copiaste', 'Fecha de la exportación', 'Al día en cada pregunta'], ['Varias plataformas', 'Una por una', 'Un archivo por herramienta', 'Todas las conectadas'], ['Decisión y motivo', 'No aparecen', 'Según la herramienta', 'Incluidos'], ['Esfuerzo por análisis', 'Empezar de cero', 'Exportar y subir otra vez', 'Hacer la pregunta']],
  },
  de: {
    comments: ['Ab wann gilt der neue Bustarif?', 'Endlich ein Bus am Sonntag, danke!', 'Heute früh kam der Bus wieder zu spät…', 'Nebenan ist das Schulessen billiger', 'Meine Tochter liebt die neuen Menüs', 'Wer legt die Essenspreise fest?', 'Wann öffnet das Schwimmbad wieder?', 'Wir freuen uns aufs Schwimmen!', 'Zwei Jahre Bauzeit sind zu lang'],
    scenarios: [
      { tab: 'Themenideen', q: 'Worüber sprechen unsere Leser? Schlage drei Themen vor.', cols: ['Bus', 'Schulessen', 'Schwimmbad'], out: 'Drei Themen: ab wann der neue Tarif gilt, wer die Essenspreise festlegt und wann das Schwimmbad öffnet.' },
      { tab: 'Was gefällt', q: 'Was begeistert unser Publikum, und was ärgert es?', cols: ['Begeisterung', 'Ärger', 'Fragen'], out: 'Der Sonntagsbus und die neuen Menüs kommen gut an. Verspätungen, Preise und die Bauzeit sorgen für Ärger.' },
      { tab: 'Nach Plattform', q: 'Reagieren unsere Plattformen gleich?', cols: ['Facebook', 'Instagram', 'Website'], out: 'Auf Facebook überwiegen Fragen. Instagram ist am kritischsten. Auf der Website sind die Meinungen geteilt.' },
    ],
    label: 'Gleiche Kommentare, drei Fragen', note: 'Fiktive Kommentare zur Veranschaulichung.', pause: 'Anhalten', play: 'Fortsetzen', openIn: 'Öffnen in',
    compareTitle: 'Kopieren, exportieren oder MCP-Connector?', compareHead: ['', 'Kopieren und Einfügen', 'Dateiexport', 'MCP-Connector'],
    compare: [['Aktualität der Daten', 'Zeitpunkt des Kopierens', 'Datum des Exports', 'Aktuell bei jeder Frage'], ['Mehrere Plattformen', 'Eine nach der anderen', 'Eine Datei je Tool', 'Alle verbundenen'], ['Entscheidung und Begründung', 'Fehlen', 'Je nach Tool', 'Enthalten'], ['Aufwand je Analyse', 'Von vorn beginnen', 'Erneut exportieren und hochladen', 'Frage stellen']],
  },
  it: {
    comments: ['Da quando vale la nuova tariffa del bus?', 'Finalmente il bus la domenica, grazie!', 'Bus di nuovo in ritardo stamattina…', 'Qui vicino la mensa costa meno', 'Mia figlia adora i nuovi menù', 'Chi decide i prezzi della mensa?', 'Quando riapre la piscina?', 'Non vedo l’ora di nuotare coi bimbi!', 'Due anni di lavori sono troppi'],
    scenarios: [
      { tab: 'Idee per articoli', q: 'Di cosa parlano i nostri lettori? Proponi tre temi.', cols: ['Bus', 'Mensa', 'Piscina'], out: 'Tre temi: da quando vale la nuova tariffa, chi decide i prezzi della mensa e quando riapre la piscina.' },
      { tab: 'Cosa piace', q: 'Cosa entusiasma il nostro pubblico e cosa lo infastidisce?', cols: ['Entusiasmo', 'Fastidio', 'Domande'], out: 'Piacciono il bus della domenica e i nuovi menù. Danno fastidio i ritardi, i prezzi e la durata dei lavori.' },
      { tab: 'Per piattaforma', q: 'Le nostre piattaforme reagiscono allo stesso modo?', cols: ['Facebook', 'Instagram', 'Sito'], out: 'Su Facebook prevalgono le domande. Instagram è la più critica. Sul sito le opinioni sono divise.' },
    ],
    label: 'Stessi commenti, tre domande', note: 'Commenti di fantasia, a scopo illustrativo.', pause: 'Metti in pausa', play: 'Riprendi', openIn: 'Apri in',
    compareTitle: 'Copia e incolla, esportazione o connettore MCP?', compareHead: ['', 'Copia e incolla', 'Esportazione di file', 'Connettore MCP'],
    compare: [['Aggiornamento dei dati', 'Al momento della copia', 'Alla data di esportazione', 'Aggiornati a ogni domanda'], ['Più piattaforme', 'Una alla volta', 'Un file per strumento', 'Tutte quelle collegate'], ['Decisione e motivazione', 'Assenti', 'Dipende dallo strumento', 'Incluse'], ['Lavoro per ogni analisi', 'Ricominciare da capo', 'Esportare e ricaricare', 'Fare la domanda']],
  },
  pt: {
    comments: ['Quando começa a nova tarifa de ônibus?', 'Enfim ônibus aos domingos, obrigada!', 'Ônibus atrasado de novo hoje cedo…', 'A merenda é mais barata aqui ao lado', 'Minha filha adora os novos cardápios', 'Quem define os preços da merenda?', 'Quando a piscina reabre?', 'Ansioso para nadar com as crianças!', 'Dois anos de obras é demais'],
    scenarios: [
      { tab: 'Ideias de pauta', q: 'Do que nossos leitores estão falando? Sugira três pautas.', cols: ['Ônibus', 'Merenda', 'Piscina'], out: 'Três pautas: quando começa a nova tarifa, quem define os preços da merenda e quando a piscina reabre.' },
      { tab: 'O que agrada', q: 'O que empolga nosso público e o que incomoda?', cols: ['Empolgação', 'Incômodo', 'Perguntas'], out: 'O ônibus de domingo e os novos cardápios agradam. Atrasos, preços e a duração das obras incomodam.' },
      { tab: 'Por plataforma', q: 'Nossas plataformas reagem da mesma forma?', cols: ['Facebook', 'Instagram', 'Site'], out: 'No Facebook predominam as perguntas. O Instagram é o mais crítico. No site, as opiniões se dividem.' },
    ],
    label: 'Mesmos comentários, três perguntas', note: 'Comentários fictícios, para ilustração.', pause: 'Pausar', play: 'Retomar', openIn: 'Abrir no',
    compareTitle: 'Copiar e colar, exportar ou conector MCP?', compareHead: ['', 'Copiar e colar', 'Exportar arquivo', 'Conector MCP'],
    compare: [['Atualização dos dados', 'No momento da cópia', 'Na data da exportação', 'Em dia a cada pergunta'], ['Várias plataformas', 'Uma por vez', 'Um arquivo por ferramenta', 'Todas as conectadas'], ['Decisão e motivo', 'Ausentes', 'Depende da ferramenta', 'Incluídos'], ['Esforço por análise', 'Começar do zero', 'Exportar e enviar de novo', 'Fazer a pergunta']],
  },
  pl: {
    comments: ['Od kiedy nowa taryfa autobusowa?', 'Wreszcie autobus w niedzielę, dzięki!', 'Autobus znów się dziś spóźnił…', 'Obiady obok są tańsze', 'Córka uwielbia nowe menu', 'Kto ustala ceny obiadów?', 'Kiedy otworzą basen?', 'Nie mogę się doczekać pływania!', 'Dwa lata remontu to za długo'],
    scenarios: [
      { tab: 'Pomysły na artykuły', q: 'O czym mówią nasi czytelnicy? Zaproponuj trzy tematy.', cols: ['Autobus', 'Obiady', 'Basen'], out: 'Trzy tematy: od kiedy nowa taryfa, kto ustala ceny obiadów i kiedy otworzą basen.' },
      { tab: 'Co się podoba', q: 'Co cieszy naszych odbiorców, a co ich denerwuje?', cols: ['Entuzjazm', 'Irytacja', 'Pytania'], out: 'Podobają się niedzielny autobus i nowe menu. Irytują spóźnienia, ceny i długość remontu.' },
      { tab: 'Według platformy', q: 'Czy nasze platformy reagują tak samo?', cols: ['Facebook', 'Instagram', 'Strona'], out: 'Na Facebooku przeważają pytania. Instagram jest najbardziej krytyczny. Na stronie opinie są podzielone.' },
    ],
    label: 'Te same komentarze, trzy pytania', note: 'Komentarze fikcyjne, dla ilustracji.', pause: 'Wstrzymaj', play: 'Wznów', openIn: 'Otwórz w',
    compareTitle: 'Kopiowanie, eksport czy konektor MCP?', compareHead: ['', 'Kopiuj i wklej', 'Eksport pliku', 'Konektor MCP'],
    compare: [['Aktualność danych', 'Z chwili kopiowania', 'Z dnia eksportu', 'Aktualne przy każdym pytaniu'], ['Kilka platform', 'Po jednej', 'Osobny plik z każdego narzędzia', 'Wszystkie podłączone'], ['Decyzja i uzasadnienie', 'Brak', 'Zależnie od narzędzia', 'W zestawie'], ['Praca przy każdej analizie', 'Od początku', 'Ponowny eksport i import', 'Zadanie pytania']],
  },
  nl: {
    comments: ['Vanaf wanneer geldt het nieuwe bustarief?', 'Eindelijk een bus op zondag, bedankt!', 'Bus vanochtend weer te laat…', 'Schoollunch is hiernaast goedkoper', 'Mijn dochter is dol op de nieuwe menu’s', 'Wie bepaalt de prijs van de lunch?', 'Wanneer gaat het zwembad open?', 'Zin om te zwemmen met de kinderen!', 'Twee jaar verbouwen is te lang'],
    scenarios: [
      { tab: 'Artikelideeën', q: 'Waar hebben onze lezers het over? Stel drie onderwerpen voor.', cols: ['Bus', 'Schoollunch', 'Zwembad'], out: 'Drie onderwerpen: wanneer het nieuwe tarief ingaat, wie de lunchprijs bepaalt en wanneer het zwembad opengaat.' },
      { tab: 'Wat aanslaat', q: 'Waar wordt ons publiek enthousiast van, en wat ergert het?', cols: ['Enthousiasme', 'Ergernis', 'Vragen'], out: 'De zondagsbus en de nieuwe menu’s slaan aan. Vertragingen, prijzen en de duur van de verbouwing ergeren.' },
      { tab: 'Per platform', q: 'Reageren onze platforms op dezelfde manier?', cols: ['Facebook', 'Instagram', 'Website'], out: 'Op Facebook overheersen vragen. Instagram is het kritischst. Op de website zijn de meningen verdeeld.' },
    ],
    label: 'Dezelfde reacties, drie vragen', note: 'Fictieve reacties, ter illustratie.', pause: 'Pauzeren', play: 'Hervatten', openIn: 'Openen in',
    compareTitle: 'Kopiëren, exporteren of MCP-connector?', compareHead: ['', 'Kopiëren en plakken', 'Bestand exporteren', 'MCP-connector'],
    compare: [['Actualiteit van de data', 'Moment van kopiëren', 'Datum van de export', 'Actueel bij elke vraag'], ['Meerdere platforms', 'Een voor een', 'Een bestand per tool', 'Alle gekoppelde'], ['Beslissing en reden', 'Ontbreken', 'Hangt af van de tool', 'Inbegrepen'], ['Werk per analyse', 'Opnieuw beginnen', 'Opnieuw exporteren en uploaden', 'De vraag stellen']],
  },
};
