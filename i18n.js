/* ============================================
   I18N — lightweight EN/IT switcher
   English lives in the HTML (source of truth).
   This file provides the Italian overrides keyed
   by data-i18n / data-i18n-ph, plus dynamic strings
   (DYN) used by quote.js and script.js.
   ============================================ */
(function () {
  const STORAGE_KEY = 'siteLang';
  const SUPPORTED   = ['en', 'it'];

  // ── Italian overrides for static markup ──────────────────────────────────
  const IT = {
    // meta titles
    'meta.title':  'Filippo Gerbino — Compositore per Videogiochi e Orchestratore',
    'meta.title2': 'Inizia un Progetto — Filippo Gerbino',

    // nav (shared)
    'nav.about':     'Chi sono',
    'nav.work':      'Lavori',
    'nav.projects':  'Progetti',
    'nav.services':  'Servizi',
    'nav.faq':       'FAQ',
    'nav.shop':      'Shop',
    'nav.cta':       'Inizia un progetto',
    'nav.available': 'Disponibile',
    'nav.fullsite':  'Sito completo',

    // card.html — landing page for the business-card QR code
    'meta.titleCard': 'Piacere di conoscerti — Filippo Gerbino',
    'card.eyebrow':   '// Piacere di conoscerti',
    'card.title':     'Grazie per aver preso<br/><em>il mio biglietto.</em>',
    'card.sub':       'Sono Filippo, compositore orchestrale per videogiochi. Premi play: bastano trenta secondi per capire se la mia musica fa per il tuo mondo.',
    'card.listen':    'Ascolta il reel',
    'card.ctaTitle':  'Stai facendo un gioco?<br/><em>Parliamone.</em>',
    'card.ctaSub':    'Raccontami cosa stai costruendo — rispondo entro 48 ore.',
    'card.fullsite':  'Sito completo →',

    // hero
    'hero.eyebrow': 'Compositore Orchestrale · Game Audio',
    'hero.title':   "Un solo compositore.<br/><em>Un'orchestra intera.</em>",
    'hero.sub':     'Composizione. Orchestrazione. Produzione. Mix. Master.<br/>Tutto quello che serve al tuo gioco — da una sola mano.',
    'hero.tracks':  'Tutti i brani ↓',
    'hero.start':   'Inizia un progetto',
    'hero.trust':   'Risposta entro 48h &nbsp;·&nbsp; Pipeline completa in-house &nbsp;·&nbsp; Pronto per FMOD',
    'hero.scroll':  'scorri',

    // marquee
    'mq.scoring':  'Scoring Orchestrale',
    'mq.live':     'Registrazioni dal Vivo',
    'mq.pipeline': 'Pipeline Completa',
    'mq.written':  'Orchestrazioni Scritte',
    'mq.gfs':      'Giochi · Film · Serie',

    // work / portfolio
    'work.eyebrow': '// Lavori',
    'work.title':   'Premi play.',
    'work.sub':     'Nove tracce, nove mondi diversi. Il player ti segue mentre esplori il sito.',
    'work.ctaText': 'Stai immaginando questo suono nel tuo gioco?',
    'work.ctaBtn':  'Richiedi un preventivo',
    'reel.badge': 'Reel',
    'reel.title': 'Audio Reel',
    'reel.genre': 'Nove mondi in due minuti',
    'reel.hint':  '↳ salta a qualsiasi momento del reel — oppure premi play su un brano qui sotto',
    'g1': 'Dark Fantasy · Regno Caduto',
    'g2': 'Orchestra Completa e Coro · Trionfo',
    'g3': 'Tema Principale · Avventura',
    'g4': 'The Sting (in sviluppo) · Boss Fight',
    'g5': 'Mare Profondo · Tema di Esplorazione',
    'g6': 'Colonna Sonora su Commissione · Title Track',
    'g7': 'Cozy · Livello Spiaggia',
    'g8': 'Ambient · Calmo · Open World',
    'g9': "Gnome's Hero (in produzione) · Boss Fight",

    // implementation / adaptive audio
    'impl.eyebrow': '// Implementazione',
    'impl.title':   'Musica che<br/><em>reagisce.</em>',
    'impl.sub':     'Non consegno solo le tracce — le costruisco in sistemi adattivi in FMOD, così la musica segue il giocatore in tempo reale. In <em>The Sting</em> mi sono occupato di tutto il comparto audio, dalla musica agli effetti sonori, implementando tutto in FMOD. Ecco come funziona.',
    'impl.hTag':    '// Horizontal re-sequencing',
    'impl.hDesc':   'La musica passa tra sezioni musicali complete — esplorazione, combattimento, morte — con transizioni a tempo quando cambia lo stato del gioco.',
    'impl.c1': 'Esplorazione',
    'impl.c2': 'Combattimento',
    'impl.c3': 'Morte',

    // rescore
    'rescore.label': '// Scoring Cinematico',
    'rescore.title': 'Stessa immagine.<br/><em>Anima diversa.</em>',
    'rescore.sub1':  'Un rescore integrale di <em>Book of the Dead</em> di Unity (2018) — atonale e inquietante, scritto e prodotto per seguire ogni stacco, respiro e ombra sullo schermo.',
    'rescore.sub2':  "Un rescore orchestrale integrale del film open di Blender <em>Spring</em> (2019) — lussureggiante ed emotivo, scritto per seguire la storia del corto battuta per battuta.",
    'rescore.watch': 'Guarda su YouTube',

    // projects
    'projects.eyebrow': '// Progetti',
    'projects.title':   'Giochi pubblicati.<br/><em>Colonne sonore consegnate.</em>',
    'projects.hint':    '↳ clicca il nome di una traccia per ascoltarla subito',
    'proj1.type': 'In arrivo · Roguelike di Boxe',
    'proj1.desc': 'Un roguelike di boxe nello spirito di Punch-Out!!, in arrivo. Ne ho composto la colonna sonora — qui sotto puoi ascoltare uno dei temi dei boss.',
    'proj2.type': 'Game Jam · Avventura Nautica',
    'proj2.desc': 'Avventura piratesca — quanto a lungo riuscirai a far durare la tua leggenda? Realizzata per la Godot Wild Game Jam 2026 con Nemo, Afonso Silva e BluNotes. Colonna sonora interamente composta, prodotta e masterizzata.',
    'proj3.type': 'In produzione · Metroidvania',
    'proj3.desc': 'Un metroidvania attualmente in produzione. Ho scritto la musica del primo boss — ascoltala qui sotto.',

    // testimonials
    'testi.eyebrow': '// Testimonianze',
    'testi.title':   'Con le<br/><em>loro parole.</em>',
    'testi.q4': 'Grazie davvero per questo lavoro straordinario! È stato fantastico lavorare con te — ci siamo sicuramente per i progetti futuri.',
    'testi.r4': 'Cortometraggio · Colonna sonora originale',
    'testi.q1': 'La musica era incredibile — talento vero. Non lasciare che ti dicano il contrario.',
    'testi.r1': 'Sviluppatore · Astra in Ruina',
    'testi.q2': 'Grazie per la musica straordinaria. Ha fatto la differenza.',
    'testi.r2': 'Content Creator · YouTube',
    'testi.q3': 'Senza dubbio la miglior jam che abbia mai consegnato in tempo. Tutti hanno dato il massimo — e la colonna sonora ha superato ogni aspettativa.',
    'testi.r3': 'Sviluppatore · Plundered',

    // about
    'about.eyebrow': '// Chi',
    'about.title':   'Formazione classica.<br/><em>Disinvoltura digitale.</em>',
    'about.bio1':    'Mi sono formato al Conservatorio Giuseppe Verdi di Torino: ho perfezionato la tecnica pianistica con Caterina Vivarelli, ho imparato a comporre con il maestro Giulio Castagnoli e ho studiato film scoring con Ian Honeyman.',
    'about.bio2':    'Le colonne sonore sono la mia ossessione da sempre. Nei videogiochi i miei preferiti in assoluto sono <em>Undertale</em> e <em>Hogwarts Legacy</em>; al cinema, qualsiasi cosa di John Williams, Ludwig Göransson o Hans Zimmer. Scelte scontate, lo so — ma se piacciono a tutti un motivo c\'è.',
    // about.single / tags / train.* are still used by card.html
    'about.single': 'Scrivo, orchestro, registro, mixo e masterizzo — da solo. Quando il progetto chiede musicisti veri, li porto in studio.',
    'about.tagSession': 'Turnisti',
    'about.tagStems':   'Consegna stems',
    'train.eyebrow': '// Formazione',
    'train.l1': 'Scoring per Film',
    'train.l2': 'Composizione Classica',
    'train.l3': 'Pianoforte Classico',

    // services
    'services.eyebrow': '// Servizi',
    'services.title':   'Cosa consegno.',
    'svc1.title': 'OST Completa',
    'svc1.desc':  'Temi, biomi, musica dei boss, sting di UI, titoli di coda. Pronta per FMOD.',
    'svc2.title': 'Registrazioni in Studio',
    'svc2.desc':  'Musicisti veri, la mia rete. Archi, ottoni, legni, voci — turnisti registrati e prodotti uno per uno.',
    'svc3.title': 'Partitura e Parti',
    'svc3.desc':  "Partitura per direttore + parti staccate. Dallo schizzo alla notazione pronta per l'orchestra.",
    'svc4.desc':  'Stereo o stems. Game engine, trailer o streaming — scegli tu.',

    // process
    'process.title':   'Dal brief <em>alla consegna.</em>',
    'process.s1t': 'Brief',
    'process.s1d': 'Raccontami il tuo mondo con il form di progetto (2 minuti). Ti rispondo entro 48 ore con una proposta su misura — non un template.',
    'process.s2t': 'Partitura',
    'process.s2d': 'Compongo, orchestro e produco. Ascolti la direzione fin da subito e la modelliamo insieme, finché non calza a pennello sul tuo gioco.',
    'process.s3t': 'Consegna',
    'process.s3d': 'Mixato e masterizzato — stereo, stems o un setup FMOD completo. Tutto arriva pronto da inserire nel tuo engine.',
    'process.cta': 'Inizia dal passo 01 →',

    // faq
    'faq.eyebrow': '// FAQ',
    'faq.title':   'Prima che tu lo chieda.',
    'faq.q4': 'Come funzionano i prezzi?',
    'faq.a4': 'Ogni progetto viene quotato singolarmente in base ai minuti di musica, alla strumentazione e alle esigenze di implementazione. Compila il form di progetto e ricevi una proposta vera entro 48 ore — non un listino copia-incolla.',
    'faq.q5': 'Componi solo per videogiochi?',
    'faq.a5': 'I giochi sono casa mia, ma scrivo anche per film, serie e trailer — i rescore qui sopra (Spring, Book of the Dead) sono musica scritta sulle immagini, che segue ogni stacco e respiro sullo schermo.',
    'faq.q6': 'Cosa ti serve da me per iniziare?',
    'faq.a6': "Raccontami del tuo gioco: l'atmosfera che cerchi, brani di riferimento se li hai e le tue tempistiche. Una build o del gameplay aiutano, ma anche solo un concept doc basta per cominciare.",

    // contact / cta
    'contact.eyebrow': '// Contatti',
    'cta.title':  'Hai un mondo<br/><em>da musicare?</em>',
    'cta.sub':    'Raccontami cosa stai costruendo.',
    'cta.badge':  'consigliato · 2 min',
    'cta.path1':  'Costruisci il preventivo →',
    'cta.path1d': 'Form guidato — scope, atmosfera, budget. Proposta su misura entro 48h.',
    'cta.or':     'oppure',
    'cta.path2':  'Solo un saluto',
    'cta.path2d': "Una domanda veloce o un'idea appena nata? Usa il form qui sotto.",
    'form.success': 'Messaggio inviato. Ti rispondo presto.',
    'form.name':    '// Nome',
    'form.proj':    '// Progetto',
    'form.send':    'Invia',
    'form.alt':     'oppure scrivimi direttamente — <a href="mailto:contact@filippogerbino.com">contact@filippogerbino.com</a>',

    // player bar
    'player.cta': 'Ti piace? → Inizia un progetto',

    // footer
    'footer.copy': '© <span id="footerYear">2026</span> Filippo Gerbino — Compositore e Orchestratore',

    // ── quote page ──────────────────────────────────────────────────────────
    'quote.eyebrow':  '// Inizia un Progetto',
    'quote.title':    'Costruiamo<br/><em>la tua colonna sonora.</em>',
    'quote.subtitle': 'Qualche domanda veloce — ti rispondo con un preventivo vero, non un copia-incolla.',

    's1.title': 'Cosa ti serve?',
    's1.hint':  'Seleziona tutto quello che ti serve.',
    'n1.t': 'Tema Principale',      'n1.d': "Il cuore dell'identità del tuo gioco",
    'n2.t': 'Loop In-Game',         'n2.d': 'Bioma, esplorazione, atmosfere',
    'n3.t': 'Combattimento / Boss', 'n3.d': 'Tracce di battaglia e scontri coi boss',
    'n4.t': 'Cinematiche / Cutscene','n4.d': 'Musica sincronizzata alle immagini, momenti narrativi',
    'n5.t': 'Musica per Trailer',   'n5.d': 'Annuncio, lancio o teaser',
    'n6.t': 'UI / Sting',           'n6.d': 'Musica dei menu, sound branding, jingle',
    'n7.t': 'OST Completa',         'n7.d': "Tutto, dalla prima all'ultima nota",
    'n8.t': "Qualcos'altro",        'n8.d': 'Me lo dici alla fine',

    's2.title': 'Quanti minuti di musica?',
    's2.hint':  'Una stima va benissimo — la mettiamo a fuoco insieme.',
    's2.unit':  'minuti',

    's3.title': 'Che atmosfera cerchi?',
    's3.hint':  'Scegli quella più vicina — o combinale e raccontami di più dopo.',
    'v1.t': 'Orchestra Completa',   'v1.d': "Archi, ottoni, legni, coro — c'è tutto",
    'v2.t': 'Intimo e Acustico',    'v2.d': 'Piccolo ensemble, strumenti solisti, elementi folk',
    'v3.t': 'Orchestrale Ibrido',   'v3.d': "L'orchestra incontra i synth, texture elettroniche",
    'v4.t': 'Oscuro e Atmosferico', 'v4.d': 'Ottoni potenti, coro inquietante, texture desolate',
    'v5.t': 'Epico e Cinematico',   'v5.d': 'Grande, drammatico, fatto apposta per trailer e boss fight',
    'v6.t': 'Non so ancora',        'v6.d': 'Lo scopriamo insieme',

    's4.title': "Ti serve l'implementazione?",
    's4.hint':  "Come vuoi ricevere l'audio?",
    'i1.t': 'Solo le tracce',       'i1.d': 'Master stereo — al resto penso io',
    'i2.t': 'Solo stems',           'i2.d': 'Livelli separati per il tuo audio engine',
    'i3.t': 'Implementazione FMOD', 'i3.d': 'Musica adattiva, trigger, integrazione completa',
    'i4.t': 'Non so ancora',        'i4.d': 'Possiamo deciderlo insieme',

    's5.title': 'Qual è il tuo budget?',
    's5.hint':  'Mi aiuta a calibrare la proposta.',
    'b1.t': 'Sotto i 500$',         'b1.d': 'Game jam, promo brevi',
    'b2.d': 'Titoli indie, vertical slice',
    'b3.d': 'Release indie complete',
    'b4.d': 'Produzioni più grandi, OST completa + dal vivo',
    'b5.t': 'Parliamone',           'b5.d': 'Preferisco parlarne con calma',
    'b.warn': 'Questo budget non copre la mole di lavoro.',

    'q.recap':    '// Il tuo brief finora',
    'q.details':  '// I tuoi dati',
    'q.lblName':  '// Nome',
    'q.lblExtra': '// Altro?',
    'q.back':   '← Indietro',
    'q.next':   'Avanti →',
    'q.submit': 'Ricevi il preventivo',

    'q.successTitle': 'Richiesta inviata.',
    'q.successBody':  'Leggo il tuo brief e ti rispondo entro 48 ore con una proposta su misura.',
    'q.backPortfolio': '← Torna al portfolio',

    // privacy page
    'meta.title3':     'Privacy — Filippo Gerbino',
    'privacy.eyebrow': '// Privacy',
    'privacy.title':   'Privacy',
    'privacy.updated': 'Ultimo aggiornamento — ottobre 2026',
    'privacy.intro':   'Questo sito è gestito da Filippo Gerbino. Ecco esattamente cosa succede ai tuoi dati — in breve e in modo onesto.',
    'privacy.h1':      'Form di contatto e preventivo',
    'privacy.p1':      'Quando usi il form di contatto o il configuratore di preventivo, i dati che inserisci (nome, email, messaggio) mi arrivano tramite Formspree solo per poterti rispondere. Non vengono mai venduti, condivisi o usati per marketing.',
    'privacy.h2':      'Video incorporati',
    'privacy.p2':      'Le pagine con video di YouTube caricano contenuti da YouTube, che può impostare cookie quando premi play. Dove possibile i video usano la modalità privacy di YouTube (senza cookie).',
    'privacy.h3':      'Statistiche',
    'privacy.p3':      'Uso uno strumento di statistiche rispettoso della privacy che conta le visite in forma anonima, senza cookie e senza tracciarti su altri siti. Non viene raccolto alcun dato personale.',
    'privacy.h4':      'I tuoi diritti',
    'privacy.p4':      'Puoi chiedermi in qualsiasi momento di vedere o cancellare i dati che mi hai inviato — scrivi a <a href="mailto:contact@filippogerbino.com">contact@filippogerbino.com</a>.',
    'privacy.h5':      'Download gratuiti e lista email',
    'privacy.p5':      "Quando richiedi un download gratuito dalla pagina shop, il tuo indirizzo email viene inviato a Kit (kit.com), il servizio di email che uso. Lo uso per mandarti il file e, con il tuo consenso, qualche email occasionale sulle nuove risorse. Kit ha sede negli Stati Uniti e tratta i dati secondo la propria informativa sulla privacy. Puoi disiscriverti con un click da qualsiasi email e cancello i tuoi dati su richiesta.",
    'footer.privacy':  'Privacy',

    // shop page
    'meta.title4':     'Shop — Filippo Gerbino',
    'shop.eyebrow':    '// Shop',
    'shop.title':      'Risorse<br/><em>dalla mia scrivania.</em>',
    'shop.subtitle':   'Guide, strumenti e musica dal mio modo di comporre. Tutto gratis.',
    'shop.free':       'Gratis',
    'shop.p1.format':  'PDF · 2 pagine · in inglese',
    'shop.p1.title':   'Game Music Cheat Sheet',
    'shop.p1.desc':    'Una roadmap in 4 passi per la tua prima traccia da videogioco — melodia, accordi, basso, ritmo — senza teoria musicale. In più la mappa scale-emozioni e gli strumenti gratuiti per iniziare.',
    'shop.consent':    'Inviami anche, ogni tanto, email sulle nuove risorse (facoltativo). Puoi disiscriverti quando vuoi. <a href="privacy.html">Privacy</a>',
    'shop.cta':        'Inviami il PDF',
    'shop.success':    "Ci siamo quasi — controlla la casella e clicca il link di conferma: è lì che ricevi il PDF. Non lo vedi? Controlla lo spam.",
    'shop.note':       'I PDF arrivano via email · Niente spam · Disiscrizione con un click',
    'shop.p2.format':  'ZIP · Java 1.21+',
    'shop.p2.title':   'Resource pack orchestrale per Minecraft',
    'shop.p2.desc':    'Wet Hands, Mice on Venus e Sweden riarrangiati per orchestra. Si aggiungono alla musica del gioco senza sostituire gli originali. Metti lo zip nella cartella resourcepacks e attivalo da Opzioni → Pacchetti di risorse.',
    'shop.p2.cta':     'Scarica il pack',

    // 404
    'nf.title': 'Questa pagina non esiste.',
    'nf.sub':   'Forse è stata spostata — o forse non è mai stata scritta.',
    'nf.back':  '← Torna alla home',
  };

  // ── Placeholder overrides ────────────────────────────────────────────────
  const IT_PH = {
    'ph.name':    'Il tuo nome',
    'ph.message': "Parlami del tuo gioco, dell'atmosfera che cerchi, delle tempistiche...",
    'ph.extra':   'Concept del gioco, brani di riferimento, scadenza, qualunque cosa possa aiutare...',
  };

  // ── Dynamic strings used by quote.js / script.js (both languages) ────────
  const DYN = {
    en: {
      'q.step':      'Step {n} of {total}',
      'q.slider.1':  'A jingle or short sting — perfect.',
      'q.slider.2':  'A handful of tracks — ideal for a game jam.',
      'q.slider.3':  'A solid indie vertical slice.',
      'q.slider.4':  'Full small-to-mid indie game OST.',
      'q.slider.5':  'Substantial OST — a real release.',
      'q.slider.6':  "Full-scale production. Let's talk details.",
      'q.budgetWarn':"For ~{mins} min of music my rate starts at ${cost}. This range isn't a fit right now — but feel free to reach out directly if you'd like to discuss.",
      'q.sending':   'Sending…',
      'q.submit':    'Get My Custom Quote',
      'q.error':     'Something went wrong — please email contact@filippogerbino.com directly.',
      'q.recapMin':  '{n} min of music',
      'form.sending':'Sending…',
      'form.error':  'Something went wrong — please email contact@filippogerbino.com directly.',
      'shop.error':  'Something went wrong — please email contact@filippogerbino.com and I’ll send you the PDF.',
    },
    it: {
      'q.step':      'Passo {n} di {total}',
      'q.slider.1':  'Un jingle o un breve sting — perfetto.',
      'q.slider.2':  'Qualche traccia — perfetto per una game jam.',
      'q.slider.3':  'Una solida vertical slice indie.',
      'q.slider.4':  'OST completa per un indie piccolo o medio.',
      'q.slider.5':  'Una OST corposa — una vera release.',
      'q.slider.6':  'Produzione su larga scala. Parliamone nel dettaglio.',
      'q.budgetWarn':'Per ~{mins} min di musica la mia tariffa parte da {cost}$. Per ora questa fascia non è in linea — ma scrivimi pure direttamente se vuoi parlarne.',
      'q.sending':   'Invio…',
      'q.submit':    'Ricevi il preventivo',
      'q.error':     'Qualcosa è andato storto — scrivimi direttamente a contact@filippogerbino.com.',
      'q.recapMin':  '{n} min di musica',
      'form.sending':'Invio…',
      'form.error':  'Qualcosa è andato storto — scrivimi direttamente a contact@filippogerbino.com.',
      'shop.error':  'Qualcosa è andato storto — scrivimi a contact@filippogerbino.com e ti mando io il PDF.',
    },
  };

  // ── Engine ───────────────────────────────────────────────────────────────
  const origHTML = new Map();
  const origPH   = new Map();
  let current;

  // The home page exists as one static file per language (index.html and it/index.html,
  // the second generated by tools/build-it.js) so search engines can index both.
  // Such pages declare their language with <html data-lang-fixed> and the other
  // edition with data-alt-en / data-alt-it; there the switcher navigates instead of swapping.
  const root  = document.documentElement;
  const FIXED = SUPPORTED.includes(root.getAttribute('data-lang-fixed')) ? root.getAttribute('data-lang-fixed') : null;

  function detect() {
    if (FIXED) return FIXED;
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && SUPPORTED.includes(saved)) return saved;
    // pages marked data-lang-auto (card.html) follow the browser language on a first visit
    if (document.documentElement.hasAttribute('data-lang-auto') &&
        /^it\b/i.test(navigator.language || '')) return 'it';
    return 'en'; // default English
  }

  function capture() {
    document.querySelectorAll('[data-i18n]').forEach(el => origHTML.set(el, el.innerHTML));
    document.querySelectorAll('[data-i18n-ph]').forEach(el => origPH.set(el, el.getAttribute('placeholder') || ''));
  }

  function apply(lang) {
    current = lang;
    document.documentElement.lang = lang;

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (lang === 'it' && IT[key] != null) el.innerHTML = IT[key];
      else if (origHTML.has(el))            el.innerHTML = origHTML.get(el);
    });

    document.querySelectorAll('[data-i18n-ph]').forEach(el => {
      const key = el.getAttribute('data-i18n-ph');
      if (lang === 'it' && IT_PH[key] != null) el.setAttribute('placeholder', IT_PH[key]);
      else if (origPH.has(el))                 el.setAttribute('placeholder', origPH.get(el));
    });

    // keep copyright year dynamic even after innerHTML swaps
    const fy = document.getElementById('footerYear');
    if (fy) fy.textContent = new Date().getFullYear();

    document.querySelectorAll('.lang-opt').forEach(b => {
      const on = b.dataset.lang === lang;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });

    // on the other pages, links back to the home follow the language (index.html → it/)
    if (!FIXED) {
      document.querySelectorAll('a[href^="index.html"], a[data-home-href]').forEach(a => {
        if (!a.dataset.homeHref) a.dataset.homeHref = a.getAttribute('href');
        a.setAttribute('href', lang === 'it'
          ? a.dataset.homeHref.replace(/^index.html/, 'it/') : a.dataset.homeHref);
      });
    }

    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
    window.dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));
  }

  // public API (used by quote.js / script.js)
  window.i18n = {
    get lang() { return current; },
    dict: { it: IT, itPlaceholders: IT_PH },   // read by tools/build-it.js
    set(lang) { if (SUPPORTED.includes(lang)) apply(lang); },
    t(key, vars) {
      const table = DYN[current] || DYN.en;
      let s = (table[key] != null) ? table[key] : (DYN.en[key] != null ? DYN.en[key] : key);
      if (vars) Object.keys(vars).forEach(k => { s = s.split('{' + k + '}').join(vars[k]); });
      return s;
    },
  };

  function init() {
    capture();
    document.querySelectorAll('.lang-opt').forEach(b => {
      b.addEventListener('click', () => {
        const lang = b.dataset.lang;
        const alt  = root.getAttribute('data-alt-' + lang);
        if (FIXED && alt && lang !== current) {
          try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
          location.href = alt + location.hash;   // same section, other language
          return;
        }
        apply(lang);
      });
    });
    apply(detect());
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
