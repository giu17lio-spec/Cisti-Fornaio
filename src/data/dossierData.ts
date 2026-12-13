import type {
  BuiltInGalleryItem,
  CharacterProfile,
  DesignSheetSpec,
  ScriptScene,
  StagePropSpec,
  TeamCredit,
} from '../types/theater';

export const PAMPINEA_PROLOGUE = {
  quote:
    '«Carissime donne, spesso la Fortuna nasconde tesori di cortesia e d’animo gentile sotto le umili vesti d’un artigiano, là dove i grandi signori non oserebbero cercare.»',
  citation: 'Pampinea · Decameron, Giornata VI, Novella 2',
  introNote:
    'Dietro il telo retroilluminato rivive la Firenze dell’estate del 1300 tra il profumo del forno presso Santa Maria Ughi, un vino bianco che incanta gli ambasciatori papali e le cronache di un’ispettrice fin troppo zelante.',
};

export const CHARACTERS: CharacterProfile[] = [
  {
    id: 'cisti',
    name: 'Cisti il Fornaio',
    roleTitle: 'Il fornaio astuto e signorile',
    eraTag: 'Bottega di Santa Maria Ughi · 1300',
    shortQuote:
      '«Messeri, l’acqua del pozzo è fresca, ma il mio vino bianco è ancora meglio.»',
    summary:
      'Umile di mestiere ma nobile d’animo. Non osa importunare i signori fiorentini, così apparecchia con garbo davanti al forno per offrir loro refrigerio nella calura estiva — e risponde con arguzia impeccabile alla smisurata golosità del servo.',
    symbolicObject: 'Grembiule da fornaio, cuffia morbida e calice di vino bianco',
    puppetMechanism:
      'Sagoma fissa in cartoncino nero montata su asticella rigida di legno: grembiule, cuffia morbida da fornaio e postura dritta e accogliente rivolta verso gli ospiti.',
    puppetJointsSummary: 'Sagoma fissa · Profilo con cuffia e calice',
    theme: {
      glowRgba: 'rgba(245, 158, 11, 0.36)',
      accentHex: '#B45309',
      cardBgHex: '#FFFBEB',
      badgeText: 'Oro del Forno',
    },
  },
  {
    id: 'geri',
    name: 'Messer Geri Spina',
    roleTitle: 'Nobile fiorentino',
    eraTag: 'Casato degli Spina · Consigliere cittadino',
    shortQuote: '«Perbacco, Cisti! Questo non è vino, è nettare!»',
    summary:
      'Uomo di corte raffinato e ospite degli inviati pontifici. Riconosce immediatamente che la vera nobiltà non dipende dal blasone ma dal tratto, e difende l’onore del fornaio punendo l’ingordigia del proprio famiglio.',
    symbolicObject: 'Copricapo mazzocchio, mantello lungo e bastone',
    puppetMechanism:
      'Sagoma fissa intera in cartoncino nero: profilo fiero, mantello lungo, copricapo fiorentino d’epoca (mazzocchio) e bastone da passeggio.',
    puppetJointsSummary: 'Sagoma fissa · Mantello e mazzocchio',
    theme: {
      glowRgba: 'rgba(225, 29, 72, 0.24)',
      accentHex: '#9F1239',
      cardBgHex: '#FFF1F2',
      badgeText: 'Cremisi Fiorentino',
    },
  },
  {
    id: 'rachele',
    name: 'Rachele Vespignani',
    roleTitle: 'Ispettrice storica e cronista (Personaggio inedito)',
    eraTag: 'Inviata agli Affari Papali · Anno 1300',
    shortQuote:
      '«Altro che cronache papali, questo entra diretto negli annali della storia!»',
    summary:
      'Personaggio originale ideato dal gruppo: ispettrice pignola e ironica con occhiali tondi e penna d’oca gigante, inviata a verificare l’esattezza storica del 1300 ma subito conquistata dal vino bianco di Cisti.',
    symbolicObject: 'Occhiali tondi intagliati, pergamena e penna d’oca gigante',
    puppetMechanism:
      'Sagoma fissa ritagliata dal vivo: profilo con occhiali tondi intagliati col cutter per far passare la luce della lanterna, pergamena stretta in una mano e penna d’oca gigante nell’altra.',
    puppetJointsSummary: 'Sagoma fissa · Occhiali intagliati e penna d’oca',
    theme: {
      glowRgba: 'rgba(13, 148, 136, 0.28)',
      accentHex: '#0F766E',
      cardBgHex: '#F0FDFA',
      badgeText: 'Ottanio d’Archivio',
    },
  },
  {
    id: 'servo',
    name: 'Il Servo (Famiglio)',
    roleTitle: 'Pasticcione e goloso',
    eraTag: 'Casa di Messer Geri · Addetto alle commissioni',
    shortQuote:
      '«Padrone, Cisti dice che non mi avete mandato da lui, ma ad Arno!»',
    summary:
      'Più basso e leggermente curvo, spera di approfittare della generosità del fornaio portandosi un fiascone smisurato per tenersi gli avanzi. Rimedia solo una figuraccia memorabile e una corsa avanti e indietro per Firenze.',
    symbolicObject: 'Fiascone gigante sproporzionato e fiaschetto minuscolo',
    puppetMechanism:
      'Sagoma fissa più bassa e leggermente curva con capelli arruffati; i recipienti (fiascone gigante e fiaschetto piccolo) vengono accostati separatamente sul telo con le loro asticelle.',
    puppetJointsSummary: 'Sagoma fissa · Fiaschi intercambiabili',
    theme: {
      glowRgba: 'rgba(234, 88, 12, 0.28)',
      accentHex: '#C2410C',
      cardBgHex: '#FFF7ED',
      badgeText: 'Terracotta Viva',
    },
  },
  {
    id: 'ambasciatori',
    name: 'Ambasciatori del Papa',
    roleTitle: 'Comparse nobili di Bonifacio VIII',
    eraTag: 'Legazione Pontificia · Roma / Firenze 1300',
    shortQuote:
      '«In nome della Curia romana, mai ristoro fu più gradito di questo!»',
    summary:
      'Figure solenni e assetate giunte a Firenze per trattare affari diplomatici con la Signoria e ospiti di Messer Geri. Rimangono conquistati dall’ospitalità discreta e squisita di un semplice fornaio fiorentino.',
    symbolicObject: 'Vesti lunghe solenni e cappelli prelatizi',
    puppetMechanism:
      'Due sagome fisse con vesti lunghe e ampie e cappelli prelatizi ben riconoscibili, da far sfilare insieme sul telo accanto a Messer Geri.',
    puppetJointsSummary: '2 sagome fisse · Corteo prelatizio',
    theme: {
      glowRgba: 'rgba(126, 34, 206, 0.22)',
      accentHex: '#6D28D9',
      cardBgHex: '#F5F3FF',
      badgeText: 'Porpora Papale',
    },
  },
  {
    id: 'pampinea',
    name: 'Pampinea',
    roleTitle: 'Voce narrante esterna',
    eraTag: 'Regina della Brigata · Decameron',
    shortQuote:
      '«Un semplice fornaio dall’animo però più nobile di molti signori.»',
    summary:
      'Guida saggia ed elegante della brigata del Decameron nella Sesta Giornata dedicata ai motti pronti. Apre la cornice sul telo, cuce i passaggi della vicenda e suggella il trionfo della cortesia.',
    symbolicObject: 'Velo medievale fluente e profilo di luce',
    puppetMechanism:
      'Sagoma fissa a mezzo busto con velo medievale (oppure voce fuori campo): resta sul bordo dello schermo per introdurre e chiudere la storia.',
    puppetJointsSummary: 'Sagoma fissa da bordo schermo',
    theme: {
      glowRgba: 'rgba(37, 99, 235, 0.24)',
      accentHex: '#1D4ED8',
      cardBgHex: '#EFF6FF',
      badgeText: 'Lapislazzuli',
    },
  },
];

export const STAGE_PROPS: StagePropSpec[] = [
  {
    id: 'forno',
    title: 'Forno di Cisti',
    category: 'Sagoma fissa a sinistra',
    description:
      'Arco in mattoni, panca davanti alla bottega e tovaglia bianca per servire il vino.',
    lightingTip:
      'Intaglia alcune fessure tra i mattoni per far filtrare la luce e incolla carta velina bianca sulla tovaglia per ottenere un effetto semitrasparente diverso dal nero pieno.',
  },
  {
    id: 'tavola',
    title: 'Tavola del banchetto',
    category: 'Sagoma fissa (Scena 3)',
    description:
      'Profilo di un tavolo imbandito con calici e brocche per l’ingresso degli ospiti al palazzo di Messer Geri.',
    lightingTip:
      'Prepara il cambio rapido facendo uscire il forno a sinistra mentre la tavola entra dal lato opposto.',
  },
  {
    id: 'recipienti',
    title: 'I due recipienti',
    category: 'Oggetti su asticelle separate',
    description:
      '1) Fiasco gigante sproporzionato, grande quasi quanto il servo; 2) Fiasco piccolo minuscolo per il ritorno in bottega.',
    lightingTip:
      'Le asticelle separate permettono di sostituire rapidamente il fiasco gigante con il fiaschetto umile tra la Scena 6 e la Scena 7.',
  },
];

export const DEFAULT_SCRIPT_SCENES: ScriptScene[] = [
  {
    sceneNumber: 1,
    title: 'La passeggiata mattutina',
    mood: 'oven-amber',
    setting:
      'Forno di Cisti a sinistra. Cisti lavora. Da destra entrano Messer Geri, gli Ambasciatori e Rachele con la penna d’oca e la pergamena.',
    blocks: [
      {
        type: 'dialogue',
        speaker: 'PAMPINEA (VOCE)',
        text: 'Nella Firenze del Trecento, tra affari papali e caldo estivo, il nobile Messer Geri Spina passeggia ogni mattina davanti alla bottega di Cisti, un semplice fornaio dall’animo però più nobile di molti signori.',
      },
      {
        type: 'dialogue',
        speaker: 'RACHELE',
        direction: '(controlla la pergamena)',
        text: 'Alt! Fermi tutti! Siamo nel 1300 esatto, Papa Bonifacio VIII è sul soglio, gli ambasciatori hanno il passo solenne... perfetto, storicità approvata! Però che caldo, si muore!',
      },
      {
        type: 'dialogue',
        speaker: 'CISTI',
        direction: '(tra sé, guardandoli passare)',
        text: 'Poveri signori, con questo caldo e quelle vesti pesanti avranno una sete terribile. Ma sono troppo altolocati per chiedere acqua a un fornaio... dovrò invitarli io con garbo.',
      },
    ],
  },
  {
    sceneNumber: 2,
    title: 'L’assaggio del vino',
    mood: 'oven-amber',
    setting:
      'Cisti sistema la panca con la tovaglia bianca e due bicchieri. Passano di nuovo Geri, gli Ambasciatori e Rachele.',
    blocks: [
      {
        type: 'dialogue',
        speaker: 'CISTI',
        direction: '(in segno d’invito davanti al forno)',
        text: 'Messeri, l’acqua del pozzo è fresca, ma il mio vino bianco è ancora meglio. Volete favorire?',
      },
      {
        type: 'dialogue',
        speaker: 'RACHELE',
        direction: '(prendendo appunti)',
        text: 'Attenzione: un popolano offre da bere a dei nobili... tecnicamente è una violazione dell’etichetta medievale, devo assolutamente segnalarlo... (annusa l’aria) ...però che profumo! Facciamo un’eccezione per motivi di ricerca storica!',
      },
      {
        type: 'dialogue',
        speaker: 'MESSER GERI',
        direction: '(beve con meraviglia)',
        text: 'Perbacco, Cisti! Questo non è vino, è nettare!',
      },
      {
        type: 'dialogue',
        speaker: 'RACHELE',
        direction: '(beve tutto d’un fiato)',
        text: 'Altro che cronache papali, questo entra diretto negli annali della storia!',
      },
    ],
  },
  {
    sceneNumber: 3,
    title: 'Il banchetto e la richiesta',
    mood: 'banquet-indigo',
    setting:
      'Cambio rapido: via il forno, entra la sagoma della tavola imbandita. Geri, Ambasciatori e Rachele sono a banchetto. Entra il Servo.',
    blocks: [
      {
        type: 'dialogue',
        speaker: 'PAMPINEA (VOCE)',
        text: 'Conclusi gli affari, Messer Geri organizza un grande banchetto e decide di offrire a tutti il celebre vino di Cisti.',
      },
      {
        type: 'dialogue',
        speaker: 'RACHELE',
        direction: '(già un po’ su di giri)',
        text: 'Tutto regolare, Messer Geri! Il banchetto rispetta le norme del Trecento, ma manca il protagonista: quel vino bianco!',
      },
      {
        type: 'dialogue',
        speaker: 'MESSER GERI',
        text: 'Hai ragione, Rachele. (si volta verso il Servo) Ehi tu! Corri da Cisti il fornaio e chiedigli un po’ del suo vino migliore!',
      },
    ],
  },
  {
    sceneNumber: 4,
    title: 'Il botta e risposta (il malinteso)',
    mood: 'arno-teal',
    setting:
      'Torna il Forno di Cisti. Il Servo arriva trascinando a fatica un fiascone gigantesco.',
    blocks: [
      {
        type: 'dialogue',
        speaker: 'CISTI',
        direction: '(guardando il fiascone sbalordito)',
        text: 'Buon uomo, Messer Geri non ti manda certo da me!',
      },
      {
        type: 'dialogue',
        speaker: 'SERVO',
        text: 'Come no? Mi ha mandato proprio da voi!',
      },
      {
        type: 'dialogue',
        speaker: 'CISTI',
        text: 'No, amico mio. Torna da lui e digli che ti ha mandato ad Arno!',
      },
      {
        type: 'stage-direction',
        text: 'Il Servo corre sul lato opposto dello schermo dove appare Messer Geri.',
      },
      {
        type: 'dialogue',
        speaker: 'SERVO',
        text: 'Padrone, Cisti dice che non mi avete mandato da lui, ma ad Arno!',
      },
      {
        type: 'dialogue',
        speaker: 'MESSER GERI',
        direction: '(perplesso)',
        text: 'Ad Arno? Che sciocchezze! Torna subito da lui e digli che ti mando proprio da lui, Cisti! E se non te lo dà, chiedigli dove dovrei mandarti!',
      },
      {
        type: 'stage-direction',
        text: 'Il Servo torna di corsa da Cisti, sempre trascinando l’enorme fiascone.',
      },
      {
        type: 'dialogue',
        speaker: 'SERVO',
        text: 'Messer Geri dice che mi manda proprio da voi! E se non me lo date, vuole sapere dove deve mandarvi... ehm, mandarmi!',
      },
      {
        type: 'dialogue',
        speaker: 'CISTI',
        direction: '(indicando lontano verso il fiume)',
        text: 'Digli che ti mandi pur sempre ad Arno, perché con un recipiente così grande non si riempie mica di vino, ma d’acqua del fiume!',
      },
    ],
  },
  {
    sceneNumber: 5,
    title: 'La scoperta del fiascone',
    mood: 'banquet-indigo',
    setting:
      'Il Servo torna da Messer Geri e Rachele, sempre con il fiascone gigante al fianco.',
    blocks: [
      {
        type: 'dialogue',
        speaker: 'SERVO',
        text: 'Padrone, Cisti insiste: dice che dovete mandarmi ad Arno!',
      },
      {
        type: 'dialogue',
        speaker: 'RACHELE',
        direction: '(osservando da vicino)',
        text: 'Hmm, qui c’è un errore di trasmissione delle fonti. Fammi vedere un po’ cosa hai portato con te, ragazzo...',
      },
      {
        type: 'dialogue',
        speaker: 'MESSER GERI',
        direction: '(guarda in basso e vede il fiascone)',
        text: 'Ma che diavolo hai in mano?! È grande quanto te!',
      },
    ],
  },
  {
    sceneNumber: 6,
    title: 'La rabbia di Geri',
    mood: 'banquet-indigo',
    setting:
      'Geri sgrida il Servo. Via il fiascone gigante, entra l’asticella del fiasco piccolo.',
    blocks: [
      {
        type: 'dialogue',
        speaker: 'MESSER GERI',
        text: 'Furfante goloso! Volevi fare scorta per te alle mie spalle! Cisti ha ragione da vendere: con quello si va a prendere l’acqua del fiume, non il vino! Prendi questo fiasco piccolo e torna subito a chiedere scusa!',
      },
      {
        type: 'dialogue',
        speaker: 'RACHELE',
        direction: '(annotando in fretta sulla pergamena)',
        text: 'Nota a margine: «Il servo tentò una truffa alimentare, sventata dall’arguzia del fornaio». Questa la devo sottolineare due volte!',
      },
    ],
  },
  {
    sceneNumber: 7,
    title: 'Il recipiente giusto',
    mood: 'arno-teal',
    setting:
      'Di nuovo davanti al Forno. Il Servo arriva tutto umile reggendo il fiasco piccolo.',
    blocks: [
      {
        type: 'dialogue',
        speaker: 'SERVO',
        text: 'Messer Cisti, il padrone vi chiede scusa e mi manda finalmente con il recipiente giusto.',
      },
      {
        type: 'dialogue',
        speaker: 'CISTI',
        direction: '(soddisfatto)',
        text: 'Ora sì che riconosco che ti manda Messer Geri! Aspetta qui, che te lo riempio subito del migliore.',
      },
    ],
  },
  {
    sceneNumber: 8,
    title: 'Il gran finale',
    mood: 'finale-crimson',
    setting:
      'Davanti al palazzo di Messer Geri. Cisti raggiunge Geri, gli Ambasciatori e Rachele per suggellare il banchetto con il suo vino migliore.',
    blocks: [
      {
        type: 'dialogue',
        speaker: 'PAMPINEA (VOCE)',
        text: 'Ma Cisti non si limitò a riempire quel piccolo fiasco: volle donare con generosità tutto il meglio della sua cantina a Messer Geri.',
      },
      {
        type: 'dialogue',
        speaker: 'CISTI',
        text: 'Messer Geri, non credo che abbiate bevuto meno di me in questi giorni, ma il mio vino non merita di essere tenuto in bottega: da oggi è tutto vostro!',
      },
      {
        type: 'dialogue',
        speaker: 'MESSER GERI',
        text: 'Cisti, la tua cortesia vale più di tutto l’oro di Firenze!',
      },
      {
        type: 'dialogue',
        speaker: 'RACHELE',
        direction: '(alzando il bicchiere)',
        text: 'Bene, cronaca chiusa: voto 10 e lode alla storia, 10 e lode all’ironia e... un brindisi finale a Cisti!',
      },
    ],
  },
];

export const DEFAULT_TEAM_CREDITS: TeamCredit[] = [
  { id: 'regia', role: 'Regia & Adattamento', names: 'Gruppo Classe — Teatro delle Ombre' },
  { id: 'voci', role: 'Voci Recitanti', names: 'Pampinea · Cisti · Messer Geri · Rachele · Servo' },
  { id: 'sagome', role: 'Sagome & Scenografia', names: 'Laboratorio di Cartoncino Ritagliato e Oggetti di Scena' },
  { id: 'luci', role: 'Luci, Suoni & LIM', names: 'Regia Lanterna e Colonna Sonora Medievale' },
];

export const DESIGN_SHEET_ASSETS: DesignSheetSpec[] = [
  {
    id: 'tavola-cast',
    src: '/assets/aistudio/IMG_2343_0adb7ecb.jpeg',
    title: 'Tavola Bozzetto · Cast, Forno e Fiaschi',
    subtitle: 'Studio preparatorio dei personaggi principali',
    note: 'Tavola grafica iniziale con Cisti, Messer Geri Spina, Rachele Vespignani, Il Servo, gli Ambasciatori, il Forno e i due fiaschi. Nella realizzazione finale in cartoncino la classe ha scelto di montare tutte le sagome fisse su stecchini rigidi.',
  },
  {
    id: 'tavola-pampinea',
    src: '/assets/aistudio/IMG_2344_8d28fb8b.jpeg',
    title: 'Tavola Bozzetto · Pampinea (La Narratrice)',
    subtitle: 'Studio preparatorio della cornice narrativa',
    note: 'Bozzetto con leggio, rotolo di pergamena e velo medievale della narratrice. Realizzata poi come sagoma fissa per accompagnare il prologo e il finale sul bordo del telo.',
  },
];

export const BUILTIN_STAGE_PHOTOS: BuiltInGalleryItem[] = [
  {
    id: 'photo-sagome-stecche',
    src: '/assets/aistudio/IMG_4787_291b6031.jpeg',
    phase: 'Le Sagome Finite',
    caption: 'Le sagome fisse ultimate in cartoncino nero montate sugli stecchini di legno davanti al telo bianco e al copione.',
  },
  {
    id: 'photo-telo-prove',
    src: '/assets/aistudio/IMG_4781_c6e65cb2.jpeg',
    phase: 'Prove al Teatrino',
    caption: 'Allestimento del telo bianco tra le sedie della prova generale, con copione aperto sul pavimento per seguire le battute.',
  },
  {
    id: 'photo-telo-frontale',
    src: '/assets/aistudio/IMG_4786_0f7e275f.jpeg',
    phase: 'Lo Schermo Bianco',
    caption: 'Veduta frontale del telo teso pronto per ricevere la luce della lanterna e proiettare le ombre.',
  },
  {
    id: 'photo-taglierino',
    src: '/assets/aistudio/IMG_4743_7b3ecf3d.jpeg',
    phase: 'Taglio di Precisione',
    caption: 'Ritaglio dei dettagli e dei profili sul cartoncino nero con il taglierino sull’asse da laboratorio.',
  },
  {
    id: 'photo-squadretta',
    src: '/assets/aistudio/IMG_4735_92c5db14.jpeg',
    phase: 'Rifinitura Bordi',
    caption: 'Taglio dei contorni con squadretta mentre il resto del gruppo rilegge le battute in classe.',
  },
  {
    id: 'photo-disegno-matita',
    src: '/assets/aistudio/IMG_4737_03a53c23.jpeg',
    phase: 'Disegno su Cartoncino',
    caption: 'Tracciatura a matita delle figure e degli abiti medievali direttamente sul cartoncino nero.',
  },
  {
    id: 'photo-studio-profili',
    src: '/assets/aistudio/IMG_4733_1b2a56c6.jpeg',
    phase: 'Preparazione Sagome',
    caption: 'Studio dei volumi e delle proporzioni tra personaggi e fiaschi prima del ritaglio.',
  },
  {
    id: 'photo-lista-personaggi',
    src: '/assets/aistudio/IMG_4744_d203ec4b.jpeg',
    phase: 'Scaletta & Personaggi',
    caption: 'Elenco scritto a mano sul quaderno con tutti i personaggi e i materiali necessari per le otto scene.',
  },
  {
    id: 'photo-ideazione-gruppo',
    src: '/assets/aistudio/IMG_4742_35a4a83b.jpeg',
    phase: 'Ideazione in Classe',
    caption: 'Lavoro di squadra tra appunti sul quaderno e stesura del copione digitale davanti ai fogli di cartoncino.',
  },
];

export const STAGE_VIDEO_CONFIG = {
  driveFileId: '1ja-406aPhfyaeqPhVO6fuRG3kaghiOPe',
  streamUrl: '/api/stage-video',
  posterSrc: '/assets/aistudio/IMG_4787_291b6031.jpeg',
  embedUrl:
    'https://drive.google.com/file/d/1ja-406aPhfyaeqPhVO6fuRG3kaghiOPe/preview',
  viewUrl:
    'https://drive.google.com/file/d/1ja-406aPhfyaeqPhVO6fuRG3kaghiOPe/view?usp=sharing',
};


