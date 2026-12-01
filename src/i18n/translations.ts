export type Locale = "it" | "en" | "de";

export const LOCALE_OPTIONS: Array<{ code: Locale; label: string; native: string; ogLocale: string }> = [
  { code: "it", label: "IT", native: "Italiano", ogLocale: "it_IT" },
  { code: "en", label: "EN", native: "English", ogLocale: "en_US" },
  { code: "de", label: "DE", native: "Deutsch", ogLocale: "de_DE" },
];

const CATEGORY_TRANSLATIONS: Record<string, Record<Locale, string>> = {
  "dolci-miele-e-marmellate": {
    it: "Dolci, miele e marmellate",
    en: "Sweets, Honey & Jams",
    de: "Süßwaren, Honig & Marmeladen",
  },
  "limoncello-e-liquori": {
    it: "Limoncello e liquori",
    en: "Limoncello & Liqueurs",
    de: "Limoncello & Liköre",
  },
  "olio-e-aceto": {
    it: "Olio e Aceto",
    en: "Olive Oil & Vinegar",
    de: "Olivenöl & Essig",
  },
  pasta: {
    it: "Pasta",
    en: "Artisan Pasta",
    de: "Handgemachte Pasta",
  },
  "la-nostra-profumeria": {
    it: "Profumeria, Skincare",
    en: "Perfumery & Skincare",
    de: "Parfümerie & Hautpflege",
  },
  "salse-e-conserve": {
    it: "Salse e Conserve",
    en: "Sauces & Preserves",
    de: "Saucen & Konserven",
  },
  tessile: {
    it: "Tessile",
    en: "Home Textiles",
    de: "Heimtextilien",
  },
  "gift-card": {
    it: "Gift Card Digitale",
    en: "Digital Gift Card",
    de: "Digitaler Geschenkgutschein",
  },
};

export function localizeCategoryName(slug: string, locale: Locale, fallback: string): string {
  return CATEGORY_TRANSLATIONS[slug]?.[locale] ?? fallback;
}

export interface TranslationBundle {
  seo: {
    homeTitle: string;
    homeDescription: string;
    groupTitle: string;
    groupDescription: string;
    giftCardTitle: string;
    giftCardDescription: string;
    productTitleSuffix: string;
  };
  promoBar: string;
  nav: {
    catalog: string;
    reviews: string;
    lab: string;
    group: string;
    giftCard: string;
    stores: string;
    qa: string;
    searchTitle: string;
    accountTitle: string;
    wishlistTitle: string;
    cartLabel: string;
    menuTitle: string;
    closeMenu: string;
    allCategories: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    lead: string;
    body: string;
    ctaCatalog: string;
    ctaReviews: string;
    ctaPassport: string;
    spotlightEyebrow: string;
    spotlightSub: string;
    spotlightMobileSub: string;
    catCards: Array<{ title: string; subtitle: string; slug: string }>;
  };
  catalog: {
    eyebrow: string;
    title: string;
    shippingSummary: string;
    searchPlaceholder: string;
    sortFeatured: string;
    sortPriceAsc: string;
    sortPriceDesc: string;
    sortRating: string;
    sortNameAsc: string;
    filters: string;
    all: string;
    priceRange: string;
    priceAll: string;
    priceUnder10: string;
    price10to20: string;
    priceOver20: string;
    line: string;
    lineAll: string;
    minRating: string;
    ratingAll: string;
    rating4: string;
    rating5: string;
    quickPrefs: string;
    onlyInStock: string;
    onlyLemon: string;
    showing: string;
    of: string;
    products: string;
    resetFilters: string;
    emptyTitle: string;
    emptyBody: string;
    showAllCatalog: string;
    loadMore: string;
    remaining: string;
    showAll: string;
  };
  card: {
    quickView: string;
    inStock: string;
    outOfStock: string;
    reviewsCount: string;
    addToCart: string;
    notifyMe: string;
    saveWishlist: string;
    removeWishlist: string;
  };
  pdp: {
    backToCatalog: string;
    inStockLabel: string;
    outOfStockLabel: string;
    writeFirstReview: string;
    reviewSingular: string;
    reviewPlural: string;
    addToCart: string;
    saveWishlist: string;
    savedWishlist: string;
    shippingWeight: string;
    glassGuarantee: string;
    shippingTitle: string;
    free: string;
    piece: string;
    pieces: string;
    baseRateIs: string;
    tierTipPrefix: string;
    descriptionTitle: string;
    descriptionFallback: string;
    videoEyebrow: string;
    videoTitle: string;
    videoSubtitle: string;
    videoPlay: string;
    videoPause: string;
    videoChaptersLabel: string;
    upsellEyebrow: string;
    upsellTitle: string;
    upsellNote: string;
    crossSellEyebrow: string;
    crossSellTitle: string;
    addShort: string;
    pairShort: string;
    reviewsTitle: string;
    noReviews: string;
    writeReview: string;
    ratingLabel: string;
    yourName: string;
    city: string;
    shortTitle: string;
    yourExperience: string;
    publishReview: string;
    reviewPublished: string;
    qaTitle: string;
    noQa: string;
    askAbout: string;
    writeQuestion: string;
    sendQuestion: string;
    questionSent: string;
    stickyAdd: string;
    quickPreviewNote: string;
    viewFullPageBtn: string;
    quickRelatedTitle: string;
  };
  reviews: {
    eyebrow: string;
    title: string;
    avgText: string;
    writeBtn: string;
    closeBtn: string;
    purchasedProduct: string;
    allCats: string;
    verified: string;
  };
  lab: {
    eyebrow: string;
    title: string;
    lead: string;
    body: string;
    cta: string;
    storesEyebrow: string;
    storesTitle: string;
  };
  qa: {
    eyebrow: string;
    title: string;
    subtitle: string;
    askHeading: string;
    topic: string;
    sendBtn: string;
    sentMsg: string;
    searchPlaceholder: string;
    empty: string;
    verifiedAnswer: string;
    askedBy: string;
    all: string;
  };
  cart: {
    titleBag: string;
    titleCheckout: string;
    titleConfirmed: string;
    itemsLabel: string;
    estWeight: string;
    emptyTitle: string;
    emptyBody: string;
    continueShopping: string;
    recommendedTitle: string;
    couponPlaceholder: string;
    apply: string;
    couponApplied: string;
    subtotal: string;
    shipping: string;
    tierLabel: string;
    estTotal: string;
    proceedCheckout: string;
    deliveryDetails: string;
    paymentMethod: string;
    back: string;
    confirmOrder: string;
    thankYou: string;
    orderNumber: string;
    confirmedDesc: string;
    backToShop: string;
  };
  wishlist: {
    title: string;
    savedSingular: string;
    savedPlural: string;
    emptyTitle: string;
    emptyBody: string;
    exploreCatalog: string;
    moveToCart: string;
    addAll: string;
  };
  account: {
    myAccount: string;
    customerArea: string;
    signIn: string;
    register: string;
    reset: string;
    forgotPwd: string;
    backToLogin: string;
    createAccount: string;
    sendReset: string;
    resetSent: string;
    logout: string;
    wishlistCard: string;
    couponCardDesc: string;
  };
  gdpr: {
    requiredPrivacyLabel: string;
    optionalMarketingLabel: string;
    readPolicyLink: string;
    art13Note: string;
    modalTitle: string;
    modalSubtitle: string;
    close: string;
    bannerText: string;
    acceptAll: string;
    essentialOnly: string;
    policyBtn: string;
    footerLink: string;
  };
  group: {
    backToShop: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    introQuote: string;
    openPdfBtn: string;
    allActivities: string;
    mapTitle: string;
    mapHint: string;
    directionsBtn: string;
    shopBadge: string;
    restaurantBadge: string;
    hotelBadge: string;
    visitOnlineShop: string;
  };
  giftCard: {
    backToShop: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    badgeZeroShipping: string;
    badgeValidity: string;
    badgeStores: string;
    previewLabel: string;
    previewFor: string;
    previewFrom: string;
    previewDefaultMsg: string;
    stepAmount: string;
    customAmountLabel: string;
    customAmountHint: string;
    stepDesign: string;
    designLimonaia: string;
    designBottega: string;
    designTerracotta: string;
    stepDelivery: string;
    deliverToFriend: string;
    deliverToSelf: string;
    recipientName: string;
    recipientEmail: string;
    senderName: string;
    deliveryDate: string;
    immediateNote: string;
    messageLabel: string;
    messagePlaceholder: string;
    addToCartBtn: string;
    addedHint: string;
    howItWorksTitle: string;
    steps: Array<{ title: string; desc: string }>;
    shippingNoteTitle: string;
    shippingNoteBody: string;
  };
  footer: {
    newsletterTitle: string;
    newsletterSub: string;
    emailPlaceholder: string;
    newsletterCta: string;
    newsletterDone: string;
    contactsHeading: string;
    legalHeading: string;
    returnsBtn: string;
    faqBtn: string;
    privacyBtn: string;
    groupBtn: string;
    giftCardBtn: string;
  };
}

export const TRANSLATIONS: Record<Locale, TranslationBundle> = {
  it: {
    seo: {
      homeTitle: "El Botegher — Limoncello del Garda e Prodotti Tipici dal 2008",
      homeDescription:
        "Bottega online di Limoncello del Garda, specialità artigianali del Laboratorio Fra' Luca, olio extravergine, pasta, conserve e profumeria al limone.",
      groupTitle: "Il Passaporto di Limone — Le Attività del Gruppo Oscar S. Beni",
      groupDescription:
        "Scopri in formato digitale il circuito del Passaporto di Limone: Shop, Ristoranti e Hotel del gruppo Oscar S. Beni a Limone sul Garda.",
      giftCardTitle: "Gift Card Digitale El Botegher — Regala i Sapori del Garda",
      giftCardDescription:
        "Acquista una Gift Card El Botegher da €25 a €500: consegna digitale immediata, zero spese di spedizione e validità 24 mesi online e in bottega.",
      productTitleSuffix: "El Botegher Limone sul Garda",
    },
    promoBar:
      "Spedizione calcolata sul peso · -30% da €100 · Gratis fino a 10 kg (o -70%) da €200 · Codice GARDA5 (-5%)",
    nav: {
      catalog: "Catalogo",
      reviews: "Recensioni",
      lab: "Fra’ Luca",
      group: "Il Gruppo",
      giftCard: "Gift Card",
      stores: "Botteghe",
      qa: "Domande",
      searchTitle: "Cerca prodotti e categorie (⌘K)",
      accountTitle: "Account clienti",
      wishlistTitle: "Lista dei desideri",
      cartLabel: "Carrello",
      menuTitle: "Bottega & Storia",
      closeMenu: "Chiudi menu",
      allCategories: "Tutte le categorie",
    },
    hero: {
      eyebrow: "Limone sul Garda · Dal 2008",
      headline: "L’anima autentica dei limoni e dei sapori del Garda",
      lead: "“El Botegher” apre la sua prima bottega a Limone sul Garda nel 2008 con lo scopo di regalare un’esperienza unica nella tradizione gastronomica locale.",
      body: "La nostra passione ci sprona ad essere sempre alla ricerca di maestri artigiani, che producono per noi grandi prodotti dai sapori autentici che raccontano l’Italia.",
      ctaCatalog: "Esplora il catalogo",
      ctaReviews: "Recensioni verificate",
      ctaPassport: "Passaporto del Gruppo",
      spotlightEyebrow: "Icone dalla Bottega",
      spotlightSub: "Scelte più apprezzate",
      spotlightMobileSub: "Più richieste",
      catCards: [
        {
          title: "Limoncello e Liquori",
          subtitle: "25 specialità · Infusione di scorze del Garda",
          slug: "limoncello-e-liquori",
        },
        {
          title: "Gastronomia, Olio & Dolci",
          subtitle: "107 specialità · Olio Campaldo, Pasta, Miele e Conserve",
          slug: "olio-e-aceto",
        },
        {
          title: "Profumeria & Tessile",
          subtitle: "63 specialità · Skincare al limone e Lini casa",
          slug: "la-nostra-profumeria",
        },
      ],
    },
    catalog: {
      eyebrow: "Bottega Online · Catalogo Ufficiale",
      title: "Le nostre specialità artigianali",
      shippingSummary: "Tariffa su peso reale · -30% da €100 · Gratis ≤10 kg (o -70%) da €200",
      searchPlaceholder: "Cerca Limoncino, Olio Campaldo, Pasta…",
      sortFeatured: "In evidenza",
      sortPriceAsc: "Prezzo: crescente",
      sortPriceDesc: "Prezzo: decrescente",
      sortRating: "Più votati",
      sortNameAsc: "Nome: A – Z",
      filters: "Filtri",
      all: "Tutte",
      priceRange: "Fascia di prezzo",
      priceAll: "Tutti",
      priceUnder10: "Sotto €10",
      price10to20: "€10 – €20",
      priceOver20: "Oltre €20",
      line: "Linea artigianale",
      lineAll: "Tutte",
      minRating: "Valutazione minima",
      ratingAll: "Tutte",
      rating4: "4+ stelle",
      rating5: "Solo 5 stelle",
      quickPrefs: "Preferenze rapide",
      onlyInStock: "Solo disponibili subito",
      onlyLemon: "Con Limoni & Agrumi del Garda",
      showing: "Mostrando",
      of: "di",
      products: "prodotti",
      resetFilters: "Reimposta tutti i filtri",
      emptyTitle: "Nessun prodotto corrisponde ai filtri selezionati",
      emptyBody: "Prova a rimuovere qualche filtro o esplora tutte le specialità di El Botegher.",
      showAllCatalog: "Mostra tutto il catalogo",
      loadMore: "Carica altri 12 prodotti",
      remaining: "rimanenti",
      showAll: "Mostra tutti",
    },
    card: {
      quickView: "Anteprima",
      inStock: "Disponibile",
      outOfStock: "Esaurito",
      reviewsCount: "rec.",
      addToCart: "Aggiungi",
      notifyMe: "Avvisami",
      saveWishlist: "Salva nei preferiti",
      removeWishlist: "Rimuovi dai preferiti",
    },
    pdp: {
      backToCatalog: "Torna al catalogo",
      inStockLabel: "Disponibile in bottega",
      outOfStockLabel: "Momentaneamente esaurito",
      writeFirstReview: "Scrivi la prima recensione",
      reviewSingular: "recensione",
      reviewPlural: "recensioni",
      addToCart: "Aggiungi al carrello",
      saveWishlist: "Salva nella lista dei desideri",
      savedWishlist: "Salvato nella lista dei desideri",
      shippingWeight: "Peso spedizione",
      glassGuarantee: "Imballo anti-urto certificato per vetro · Codice GARDA5 -5%",
      shippingTitle: "Calcolo spedizione in base al peso",
      free: "Gratuita",
      piece: "pezzo",
      pieces: "pezzi",
      baseRateIs: "la tariffa base è",
      tierTipPrefix:
        "Raggiungi €100 per avere il -30% sulla spedizione, oppure €200 per averla gratuita fino a 10 kg (e -70% oltre 10 kg).",
      descriptionTitle: "Descrizione, Ingredienti & Conservazione",
      descriptionFallback:
        "Specialità artigianale selezionata da El Botegher · Limone sul Garda, preparata secondo la tradizione locale con materie prime curate.",
      videoEyebrow: "Racconto Visivo & Degustazione",
      videoTitle: "Video presentazione del prodotto",
      videoSubtitle: "Scopri origine, lavorazione artigianale nel nostro laboratorio e consigli d'uso.",
      videoPlay: "Riproduci",
      videoPause: "Pausa",
      videoChaptersLabel: "Capitoli del racconto",
      upsellEyebrow: "Scelte superiori della stessa categoria",
      upsellTitle: "Formati alternativi & Selezioni Premium",
      upsellNote: "Perfetti per raggiungere la soglia spedizione ridotta",
      crossSellEyebrow: "Cross-sell · Completa l’esperienza del Garda",
      crossSellTitle: "Abbinamenti consigliati dalla bottega",
      addShort: "+ Aggiungi",
      pairShort: "+ Abbina",
      reviewsTitle: "Recensioni su questo prodotto",
      noReviews: "Nessuna recensione ancora per questo prodotto. Lascia la tua valutazione qui sotto!",
      writeReview: "Scrivi una recensione",
      ratingLabel: "Voto:",
      yourName: "Il tuo nome *",
      city: "Città",
      shortTitle: "Titolo breve",
      yourExperience: "La tua esperienza con questo prodotto *",
      publishReview: "Pubblica recensione",
      reviewPublished: "Recensione pubblicata!",
      qaTitle: "Domande & Risposte sul prodotto",
      noQa: "Nessuna domanda specifica su questo prodotto. Scrivici per consigli su abbinamenti, allergeni o confezioni regalo.",
      askAbout: "Fai una domanda su",
      writeQuestion: "Scrivi la tua domanda *",
      sendQuestion: "Invia domanda",
      questionSent: "Domanda inviata alla bottega!",
      stickyAdd: "Aggiungi",
      quickPreviewNote:
        "Spedizione calcolata su peso reale. Ordini ≥ €100: -30% · Ordini ≥ €200: gratis fino a 10 kg.",
      viewFullPageBtn: "Vedi pagina prodotto completa, video, ingredienti e Q&A",
      quickRelatedTitle: "Abbinamenti e formati consigliati",
    },
    reviews: {
      eyebrow: "Recensioni Verificate · Lago di Garda & Online",
      title: "Cosa raccontano i clienti delle nostre specialità",
      avgText: "recensioni verificate",
      writeBtn: "Scrivi recensione",
      closeBtn: "Chiudi modulo",
      purchasedProduct: "Prodotto acquistato",
      allCats: "Tutte le categorie",
      verified: "Acquisto verificato",
    },
    lab: {
      eyebrow: "Produzione Artigianale · Dal 2021",
      title: "Il Laboratorio “Fra Luca”",
      lead: "Nel 2021 un nuovo capitolo ha avuto inizio quando abbiamo aperto il nostro laboratorio “Fra Luca” dove nascono Limoncino, Limonata, Marmellate e tante golosità.",
      body: "Il gusto inconfondibile dei nostri prodotti è il risultato di materie prime locali selezionate con cura che seguono le antiche ricette per portare avanti la tradizione.",
      cta: "Scopri i prodotti Fra’ Luca",
      storesEyebrow: "Sul territorio dal 2008",
      storesTitle: "Le nostre botteghe sul Lago di Garda",
    },
    qa: {
      eyebrow: "Assistenza & Domande frequenti",
      title: "Domande e risposte dalla bottega",
      subtitle:
        "Tutto quello che serve sapere su spedizioni protette per le bottiglie in vetro, conservazione dei liquori Fra’ Luca, ritiro a Limone sul Garda e resi.",
      askHeading: "Fai una domanda ai nostri maestri",
      topic: "Argomento",
      sendBtn: "Invia domanda alla bottega",
      sentMsg: "Domanda pubblicata! La bottega ti risponderà a breve anche via WhatsApp se necessario.",
      searchPlaceholder: "Cerca nelle domande e risposte...",
      empty: "Nessuna domanda trovata per questa ricerca. Usa il modulo qui accanto per chiederci direttamente.",
      verifiedAnswer: "Risposta verificata",
      askedBy: "Chiesto da",
      all: "Tutte",
    },
    cart: {
      titleBag: "Il tuo carrello",
      titleCheckout: "Spedizione & Pagamento",
      titleConfirmed: "Ordine confermato",
      itemsLabel: "articoli · Peso stimato",
      estWeight: "Peso stimato",
      emptyTitle: "Il carrello è vuoto",
      emptyBody: "Scopri il Limoncino Frà Luca, gli oli extravergine del Garda e le specialità di Limone sul Garda.",
      continueShopping: "Continua gli acquisti",
      recommendedTitle: "Abbinamenti & Upsell consigliati per il tuo ordine",
      couponPlaceholder: "Codice sconto (es. GARDA5)",
      apply: "Applica",
      couponApplied: "Sconto Newsletter 5% applicato",
      subtotal: "Subtotale",
      shipping: "Spedizione",
      tierLabel: "fascia",
      estTotal: "Totale stimato",
      proceedCheckout: "Procedi al Checkout",
      deliveryDetails: "Dati di consegna",
      paymentMethod: "Metodo di pagamento",
      back: "Indietro",
      confirmOrder: "Conferma ordine",
      thankYou: "Grazie",
      orderNumber: "Ordine confermato",
      confirmedDesc:
        "Stiamo preparando il tuo ordine nella bottega di Limone sul Garda con imballaggio protetto. Riceverai il tracking entro 24 ore lavorative.",
      backToShop: "Torna alla bottega",
    },
    wishlist: {
      title: "Lista dei desideri",
      savedSingular: "articolo salvato",
      savedPlural: "articoli salvati",
      emptyTitle: "Nessun preferito salvato",
      emptyBody: "Tocca il cuore su qualsiasi specialità di Limone sul Garda per salvarla qui e ritrovarla subito.",
      exploreCatalog: "Esplora il catalogo",
      moveToCart: "Nel carrello",
      addAll: "Aggiungi tutti al carrello",
    },
    account: {
      myAccount: "Il tuo Account",
      customerArea: "Area Clienti",
      signIn: "Accedi",
      register: "Registrati",
      reset: "Recupera password",
      forgotPwd: "Password dimenticata?",
      backToLogin: "← Torna al login",
      createAccount: "Crea account",
      sendReset: "Ottieni una nuova password",
      resetSent: "Un collegamento per impostare una nuova password è stato inviato al tuo indirizzo email.",
      logout: "Esci dall’account",
      wishlistCard: "Lista dei desideri",
      couponCardDesc: "-5% attivo nel carrello",
    },
    gdpr: {
      requiredPrivacyLabel: "Dichiaro di aver letto l’Informativa sulla Privacy (Art. 13 Reg. UE 2016/679 – GDPR) e acconsento al trattamento dei dati per evadere la richiesta.*",
      optionalMarketingLabel: "Acconsento facoltativamente a ricevere aggiornamenti, offerte stagionali e novità da El Botegher (consenso revocabile in ogni momento).",
      readPolicyLink: "Leggi Informativa Privacy & GDPR",
      art13Note: "Titolare: OSCAR S.BENI SRL (P.IVA 00601590987). Dati trattati nel rispetto del Reg. UE 2016/679.",
      modalTitle: "Informativa Privacy, Cookie & GDPR",
      modalSubtitle: "Ai sensi dell'art. 13 del Regolamento (UE) 2016/679 (GDPR)",
      close: "Chiudi informativa",
      bannerText: "Utilizziamo cookie tecnici necessari e, previo consenso, preferenze locali per carrello e lingua (GDPR UE 2016/679).",
      acceptAll: "Accetta tutto",
      essentialOnly: "Solo necessari",
      policyBtn: "Informativa GDPR",
      footerLink: "Privacy & GDPR",
    },
    group: {
      backToShop: "Torna allo shop El Botegher",
      eyebrow: "Progetto · Il Passaporto di Limone",
      title: "Le attività del Gruppo Oscar S. Beni",
      subtitle: "Versione digitale interattiva del circuito ufficiale a Limone sul Garda",
      introQuote:
        "Il circuito riunisce le attività in tre categorie per offrire al visitatore un percorso semplice, intuitivo e coinvolgente. Ogni categoria è identificata da un colore dedicato, ripreso sia nella grafica del passaporto che nelle pagine delle singole attività, permettendo al turista di orientarsi facilmente durante il viaggio.",
      openPdfBtn: "Apri PDF originale",
      allActivities: "Tutte le attività (18)",
      mapTitle: "Mappa interattiva del circuito · Limone sul Garda",
      mapHint: "Tocca un numero sulla mappa o un’attività nell’elenco per esplorare l’indirizzo e raggiungere la sede.",
      directionsBtn: "Apri su Google Maps",
      shopBadge: "Shop · Botteghe & Shopping",
      restaurantBadge: "Restaurant · Cucina & Sapori",
      hotelBadge: "Hotel · Ospitalità sul Garda",
      visitOnlineShop: "Acquista i prodotti El Botegher online",
    },
    giftCard: {
      backToShop: "Torna allo shop El Botegher",
      eyebrow: "Idea Regalo · Limone sul Garda dal 2008",
      title: "Regala una Gift Card El Botegher",
      subtitle:
        "Dona l’autentico profumo dei limoni del Garda: valida su Limoncino Fra’ Luca, Olio Campaldo, Pasta, Profumeria e in tutte le nostre botteghe.",
      badgeZeroShipping: "Invio digitale immediato · 0 kg",
      badgeValidity: "Valida 24 mesi su tutto",
      badgeStores: "Online e nelle nostre botteghe",
      previewLabel: "Buono Regalo Ufficiale",
      previewFor: "Per",
      previewFrom: "Da",
      previewDefaultMsg: "Un sorso e un profumo autentico da Limone sul Garda.",
      stepAmount: "1. Scegli l’importo",
      customAmountLabel: "Importo personalizzato (€15 – €500)",
      customAmountHint: "Inserisci un valore intero tra €15 e €500",
      stepDesign: "2. Scegli lo stile della carta",
      designLimonaia: "Limonaia Oro",
      designBottega: "Bottega Notte",
      designTerracotta: "Terracotta del Garda",
      stepDelivery: "3. Personalizzazione e consegna",
      deliverToFriend: "Invia al destinatario via email",
      deliverToSelf: "Invia a me (da stampare o inoltrare)",
      recipientName: "Nome del destinatario *",
      recipientEmail: "Email del destinatario *",
      senderName: "Il tuo nome *",
      deliveryDate: "Data di invio",
      immediateNote: "Lascia la data odierna per invio immediato dopo l’ordine.",
      messageLabel: "Dedica personale (facoltativa)",
      messagePlaceholder: "Scrivi un pensiero per accompagnare la Gift Card...",
      addToCartBtn: "Aggiungi Gift Card al carrello",
      addedHint: "Gift Card aggiunta! Contribuisce alle soglie di sconto spedizione €100 / €200.",
      howItWorksTitle: "Come funziona la Gift Card El Botegher",
      steps: [
        {
          title: "Scegli importo e grafica",
          desc: "Seleziona un taglio da €25 a €200 oppure imposta un importo personalizzato con dedica.",
        },
        {
          title: "Consegna digitale immediata",
          desc: "Nessun costo di spedizione: il codice univoco GARDA-GIFT arriva via email nella data scelta.",
        },
        {
          title: "Spendibile ovunque",
          desc: "Utilizzabile su oltre 195 prodotti online o direttamente alle casse delle nostre botteghe a Limone sul Garda.",
        },
      ],
      shippingNoteTitle: "Vantaggio sul carrello misto",
      shippingNoteBody:
        "La Gift Card pesa 0 kg e non aumenta la fascia di spedizione, ma il suo valore si somma al subtotale per sbloccare il -30% da €100 o la spedizione gratuita fino a 10 kg da €200 sugli altri prodotti.",
    },
    footer: {
      newsletterTitle: "Newsletter Bottega",
      newsletterSub:
        "Iscriviti alla newsletter per ricevere subito il 5% di sconto sul tuo ordine e restare aggiornato su novità e raccolti stagionali.",
      emailPlaceholder: "Inserisci la tua email",
      newsletterCta: "Ottieni -5%",
      newsletterDone: "Iscrizione confermata! Inserisci il codice GARDA5 nel carrello per il 5% di sconto.",
      contactsHeading: "Contatti Bottega",
      legalHeading: "Informazioni Legali & GDPR",
      returnsBtn: "Termini, Resi e Rimborsi",
      faqBtn: "Domande frequenti",
      privacyBtn: "Privacy Policy & Cookie (GDPR)",
      groupBtn: "Il Passaporto di Limone (Gruppo)",
      giftCardBtn: "Acquista Gift Card",
    },
  },

  en: {
    seo: {
      homeTitle: "El Botegher — Lake Garda Limoncello & Artisan Food Since 2008",
      homeDescription:
        "Official Lake Garda shop for authentic Limoncello, Laboratorio Fra' Luca specialties, extra virgin olive oil, artisan pasta and citrus skincare.",
      groupTitle: "The Passport of Limone — Oscar S. Beni Group Venues",
      groupDescription:
        "Interactive digital guide to the Oscar S. Beni circuit in Limone sul Garda: Shops, Restaurants, and Hotels across Lake Garda.",
      giftCardTitle: "El Botegher Digital Gift Card — Gift Lake Garda Flavors",
      giftCardDescription:
        "Buy an El Botegher digital Gift Card from €25 to €500: instant email delivery, zero shipping weight, valid for 24 months online and in-store.",
      productTitleSuffix: "El Botegher Lake Garda",
    },
    promoBar:
      "Weight-based shipping · -30% from €100 · Free up to 10 kg (or -70%) from €200 · Code GARDA5 (-5%)",
    nav: {
      catalog: "Shop",
      reviews: "Reviews",
      lab: "Fra’ Luca",
      group: "Our Group",
      giftCard: "Gift Card",
      stores: "Boutiques",
      qa: "Q&A",
      searchTitle: "Search products & categories (⌘K)",
      accountTitle: "Customer account",
      wishlistTitle: "Wishlist",
      cartLabel: "Cart",
      menuTitle: "Boutique & Heritage",
      closeMenu: "Close menu",
      allCategories: "All categories",
    },
    hero: {
      eyebrow: "Limone sul Garda · Since 2008",
      headline: "The authentic soul of Lake Garda lemons and flavors",
      lead: "“El Botegher” opened its first boutique in Limone sul Garda in 2008 to offer a genuine experience of local culinary heritage.",
      body: "Our passion drives us to partner with master artisans crafting authentic Italian flavors that celebrate the Lake Garda territory.",
      ctaCatalog: "Explore the catalog",
      ctaReviews: "Verified reviews",
      ctaPassport: "Group Passport",
      spotlightEyebrow: "Boutique Icons",
      spotlightSub: "Customer favorites",
      spotlightMobileSub: "Most loved",
      catCards: [
        {
          title: "Limoncello & Liqueurs",
          subtitle: "25 specialties · Garda lemon peel infusion",
          slug: "limoncello-e-liquori",
        },
        {
          title: "Gastronomy, Oil & Sweets",
          subtitle: "107 specialties · Campaldo Olive Oil, Pasta & Honey",
          slug: "olio-e-aceto",
        },
        {
          title: "Perfumery & Textiles",
          subtitle: "63 specialties · Citrus skincare & Italian linens",
          slug: "la-nostra-profumeria",
        },
      ],
    },
    catalog: {
      eyebrow: "Online Boutique · Official Catalog",
      title: "Our handcrafted specialties",
      shippingSummary: "Real weight tariff · -30% from €100 · Free ≤10 kg (or -70%) from €200",
      searchPlaceholder: "Search Limoncino, Campaldo Oil, Pasta…",
      sortFeatured: "Featured",
      sortPriceAsc: "Price: low to high",
      sortPriceDesc: "Price: high to low",
      sortRating: "Top rated",
      sortNameAsc: "Name: A – Z",
      filters: "Filters",
      all: "All",
      priceRange: "Price range",
      priceAll: "All",
      priceUnder10: "Under €10",
      price10to20: "€10 – €20",
      priceOver20: "Over €20",
      line: "Artisan line",
      lineAll: "All",
      minRating: "Minimum rating",
      ratingAll: "All",
      rating4: "4+ stars",
      rating5: "5 stars only",
      quickPrefs: "Quick filters",
      onlyInStock: "In stock now",
      onlyLemon: "With Lake Garda Lemons",
      showing: "Showing",
      of: "of",
      products: "products",
      resetFilters: "Reset all filters",
      emptyTitle: "No products match your selected filters",
      emptyBody: "Try clearing some filters or explore all El Botegher specialties.",
      showAllCatalog: "Show full catalog",
      loadMore: "Load 12 more products",
      remaining: "remaining",
      showAll: "Show all",
    },
    card: {
      quickView: "Quick View",
      inStock: "In Stock",
      outOfStock: "Sold Out",
      reviewsCount: "rev.",
      addToCart: "Add to cart",
      notifyMe: "Notify me",
      saveWishlist: "Save to wishlist",
      removeWishlist: "Remove from wishlist",
    },
    pdp: {
      backToCatalog: "Back to catalog",
      inStockLabel: "Available in boutique",
      outOfStockLabel: "Currently out of stock",
      writeFirstReview: "Write the first review",
      reviewSingular: "review",
      reviewPlural: "reviews",
      addToCart: "Add to cart",
      saveWishlist: "Save to wishlist",
      savedWishlist: "Saved in wishlist",
      shippingWeight: "Shipping weight",
      glassGuarantee: "Certified shock-proof glass packaging · Code GARDA5 -5%",
      shippingTitle: "Weight-based shipping calculator",
      free: "Free",
      piece: "item",
      pieces: "items",
      baseRateIs: "the base shipping rate is",
      tierTipPrefix:
        "Reach €100 for -30% off shipping, or €200 for free shipping up to 10 kg (-70% above 10 kg).",
      descriptionTitle: "Description, Ingredients & Storage",
      descriptionFallback:
        "Artisan specialty selected by El Botegher · Limone sul Garda, crafted according to local tradition.",
      videoEyebrow: "Visual Story & Tasting",
      videoTitle: "Product Video Showcase",
      videoSubtitle: "Explore origin, craftsmanship in our workshop, and serving or pairing tips.",
      videoPlay: "Play",
      videoPause: "Pause",
      videoChaptersLabel: "Video chapters",
      upsellEyebrow: "Premium picks in this category",
      upsellTitle: "Alternative Sizes & Reserve Selections",
      upsellNote: "Ideal to unlock discounted shipping tiers",
      crossSellEyebrow: "Cross-sell · Complete the Lake Garda experience",
      crossSellTitle: "Recommended pairings from our boutique",
      addShort: "+ Add",
      pairShort: "+ Pair",
      reviewsTitle: "Customer reviews for this item",
      noReviews: "No reviews yet for this item. Be the first to share your experience below!",
      writeReview: "Write a review",
      ratingLabel: "Rating:",
      yourName: "Your name *",
      city: "City",
      shortTitle: "Short headline",
      yourExperience: "Your experience with this product *",
      publishReview: "Publish review",
      reviewPublished: "Review published!",
      qaTitle: "Product Q&A",
      noQa: "No questions yet for this product. Ask about pairings, allergens, or gift boxes.",
      askAbout: "Ask a question about",
      writeQuestion: "Write your question *",
      sendQuestion: "Submit question",
      questionSent: "Question sent to our team!",
      stickyAdd: "Add",
      quickPreviewNote:
        "Calculated on real weight. Orders ≥ €100: -30% · Orders ≥ €200: free up to 10 kg.",
      viewFullPageBtn: "Open full product page with video, ingredients & Q&A",
      quickRelatedTitle: "Recommended pairings & formats",
    },
    reviews: {
      eyebrow: "Verified Reviews · Lake Garda & Online",
      title: "What our guests say about our specialties",
      avgText: "verified reviews",
      writeBtn: "Write a review",
      closeBtn: "Close form",
      purchasedProduct: "Purchased item",
      allCats: "All categories",
      verified: "Verified purchase",
    },
    lab: {
      eyebrow: "Artisan Production · Since 2021",
      title: "The “Fra Luca” Workshop",
      lead: "In 2021 a new chapter began when we opened our “Fra Luca” workshop, crafting Limoncino, Lemonade, jams, and gourmet treats.",
      body: "Our unmistakable taste comes from carefully selected local ingredients and traditional recipes passed down across Lake Garda.",
      cta: "Explore Fra’ Luca products",
      storesEyebrow: "On Lake Garda since 2008",
      storesTitle: "Our boutiques on Lake Garda",
    },
    qa: {
      eyebrow: "Customer Care & FAQ",
      title: "Questions & answers from our boutique",
      subtitle:
        "Everything you need to know about protective glass packaging, Fra’ Luca liqueur storage, pickup in Limone sul Garda, and returns.",
      askHeading: "Ask our artisans a question",
      topic: "Topic",
      sendBtn: "Send question",
      sentMsg: "Question published! Our team will reply shortly via store or WhatsApp.",
      searchPlaceholder: "Search questions & answers...",
      empty: "No matching questions found. Use the form on the left to ask us directly.",
      verifiedAnswer: "Verified reply",
      askedBy: "Asked by",
      all: "All",
    },
    cart: {
      titleBag: "Your shopping bag",
      titleCheckout: "Shipping & Payment",
      titleConfirmed: "Order confirmed",
      itemsLabel: "items · Est. weight",
      estWeight: "Est. weight",
      emptyTitle: "Your cart is empty",
      emptyBody: "Discover Limoncino Frà Luca, Lake Garda olive oils, and culinary treasures from Limone sul Garda.",
      continueShopping: "Continue shopping",
      recommendedTitle: "Recommended pairings & upsells for your order",
      couponPlaceholder: "Promo code (e.g. GARDA5)",
      apply: "Apply",
      couponApplied: "5% Newsletter discount applied",
      subtotal: "Subtotal",
      shipping: "Shipping",
      tierLabel: "tier",
      estTotal: "Estimated total",
      proceedCheckout: "Proceed to Checkout",
      deliveryDetails: "Delivery details",
      paymentMethod: "Payment method",
      back: "Back",
      confirmOrder: "Place order",
      thankYou: "Thank you",
      orderNumber: "Order confirmed",
      confirmedDesc:
        "We are packing your order in Limone sul Garda with shock-proof glass protection. Tracking arrives within 24 business hours.",
      backToShop: "Return to boutique",
    },
    wishlist: {
      title: "Wishlist",
      savedSingular: "saved item",
      savedPlural: "saved items",
      emptyTitle: "No saved favorites yet",
      emptyBody: "Tap the heart icon on any Lake Garda specialty to save it here for quick access.",
      exploreCatalog: "Explore catalog",
      moveToCart: "Add to bag",
      addAll: "Add all available to bag",
    },
    account: {
      myAccount: "Your Account",
      customerArea: "Customer Area",
      signIn: "Sign in",
      register: "Register",
      reset: "Reset password",
      forgotPwd: "Forgot password?",
      backToLogin: "← Back to sign in",
      createAccount: "Create account",
      sendReset: "Send password reset",
      resetSent: "A password reset link has been sent to your email address.",
      logout: "Sign out",
      wishlistCard: "Wishlist",
      couponCardDesc: "5% off active in cart",
    },
    gdpr: {
      requiredPrivacyLabel: "I confirm I have read the Privacy Policy (Art. 13 EU Reg. 2016/679 – GDPR) and consent to data processing to fulfill my request.*",
      optionalMarketingLabel: "I optionally consent to receive seasonal news, harvest alerts, and offers from El Botegher (withdrawable at any time).",
      readPolicyLink: "Read Privacy & GDPR Policy",
      art13Note: "Data Controller: OSCAR S.BENI SRL (VAT 00601590987). Processed under EU Reg. 2016/679.",
      modalTitle: "Privacy Policy, Cookies & GDPR",
      modalSubtitle: "Pursuant to Art. 13 of Regulation (EU) 2016/679 (GDPR)",
      close: "Close notice",
      bannerText: "We use essential technical cookies and local storage preferences for your cart and language under GDPR (EU 2016/679).",
      acceptAll: "Accept all",
      essentialOnly: "Essential only",
      policyBtn: "GDPR Notice",
      footerLink: "Privacy & GDPR",
    },
    group: {
      backToShop: "Back to El Botegher shop",
      eyebrow: "Project · Il Passaporto di Limone",
      title: "Oscar S. Beni Group Venues",
      subtitle: "Interactive digital edition of the official Limone sul Garda circuit",
      introQuote:
        "The circuit brings together venues across three categories to offer visitors a clear, intuitive, and engaging route. Each category is identified by a dedicated color reflected both in the passport design and individual venue pages, helping guests navigate effortlessly throughout their stay.",
      openPdfBtn: "Open original PDF",
      allActivities: "All venues (18)",
      mapTitle: "Interactive circuit map · Limone sul Garda",
      mapHint: "Tap any numbered marker on the map or select a venue below to view its street address and directions.",
      directionsBtn: "Open in Google Maps",
      shopBadge: "Shop · Boutiques & Gourmet",
      restaurantBadge: "Restaurant · Lake Garda Dining",
      hotelBadge: "Hotel · Hospitality & Stays",
      visitOnlineShop: "Shop El Botegher products online",
    },
    giftCard: {
      backToShop: "Back to El Botegher shop",
      eyebrow: "Gift Idea · Limone sul Garda since 2008",
      title: "Give an El Botegher Gift Card",
      subtitle:
        "Share the authentic taste of Lake Garda lemons: redeemable on Limoncino Fra’ Luca, Campaldo Olive Oil, Pasta, Skincare, and across all our boutiques.",
      badgeZeroShipping: "Instant digital delivery · 0 kg",
      badgeValidity: "Valid for 24 months",
      badgeStores: "Online & in our boutiques",
      previewLabel: "Official Gift Voucher",
      previewFor: "To",
      previewFrom: "From",
      previewDefaultMsg: "An authentic taste and scent of Limone sul Garda.",
      stepAmount: "1. Choose amount",
      customAmountLabel: "Custom amount (€15 – €500)",
      customAmountHint: "Enter any whole amount between €15 and €500",
      stepDesign: "2. Select card style",
      designLimonaia: "Limonaia Gold",
      designBottega: "Bottega Night",
      designTerracotta: "Garda Terracotta",
      stepDelivery: "3. Personalize & deliver",
      deliverToFriend: "Email directly to recipient",
      deliverToSelf: "Email to myself to print or forward",
      recipientName: "Recipient name *",
      recipientEmail: "Recipient email *",
      senderName: "Your name *",
      deliveryDate: "Delivery date",
      immediateNote: "Keep today’s date for instant delivery right after checkout.",
      messageLabel: "Personal message (optional)",
      messagePlaceholder: "Write a note to accompany your Gift Card...",
      addToCartBtn: "Add Gift Card to cart",
      addedHint: "Gift Card added! It counts toward your €100 / €200 shipping discount tiers.",
      howItWorksTitle: "How the El Botegher Gift Card works",
      steps: [
        {
          title: "Pick amount & design",
          desc: "Select from €25 to €200 or set a custom amount with your personal dedication.",
        },
        {
          title: "Instant zero-weight delivery",
          desc: "Zero shipping fees: a unique GARDA-GIFT voucher code is emailed on your chosen date.",
        },
        {
          title: "Redeem online or in Limone",
          desc: "Valid on all 195+ catalog items online or directly at our boutiques on Lake Garda.",
        },
      ],
      shippingNoteTitle: "Mixed cart shipping perk",
      shippingNoteBody:
        "Gift Cards add 0 kg to parcel weight, while still boosting your cart subtotal toward the €100 (-30% shipping) and €200 (Free shipping ≤10 kg) thresholds.",
    },
    footer: {
      newsletterTitle: "Boutique Newsletter",
      newsletterSub:
        "Subscribe to our newsletter for an instant 5% discount on your order and updates on harvests and seasonal releases.",
      emailPlaceholder: "Enter your email",
      newsletterCta: "Get -5%",
      newsletterDone: "Confirmed! Enter code GARDA5 in your cart for 5% off.",
      contactsHeading: "Boutique Contacts",
      legalHeading: "Legal & GDPR Info",
      returnsBtn: "Terms, Returns & Refunds",
      faqBtn: "FAQ",
      privacyBtn: "Privacy & Cookie Policy (GDPR)",
      groupBtn: "The Passport of Limone (Group)",
      giftCardBtn: "Buy Gift Card",
    },
  },

  de: {
    seo: {
      homeTitle: "El Botegher — Gardasee Limoncello & Spezialitäten seit 2008",
      homeDescription:
        "Offizieller Online-Shop aus Limone sul Garda: Limoncello, Spezialitäten des Laboratorio Fra' Luca, Olivenöl, Pasta, Feinkost und Zitronenpflege.",
      groupTitle: "Der Pass von Limone — Betriebe der Gruppe Oscar S. Beni",
      groupDescription:
        "Entdecken Sie die digitale Karte des Passes von Limone sul Garda: Shops, Restaurants und Hotels der Gruppe Oscar S. Beni.",
      giftCardTitle: "El Botegher Geschenkgutschein — Gardasee-Genuss schenken",
      giftCardDescription:
        "Digitaler Geschenkgutschein von El Botegher (€25 bis €500): Sofortversand per E-Mail, 0 kg Versandgewicht, 24 Monate online und vor Ort gültig.",
      productTitleSuffix: "El Botegher Gardasee",
    },
    promoBar:
      "Versand nach Gewicht · -30% ab €100 · Gratis bis 10 kg (oder -70%) ab €200 · Code GARDA5 (-5%)",
    nav: {
      catalog: "Shop",
      reviews: "Bewertungen",
      lab: "Fra’ Luca",
      group: "Die Gruppe",
      giftCard: "Geschenkgutschein",
      stores: "Geschäfte",
      qa: "Fragen",
      searchTitle: "Produkte & Kategorien suchen (⌘K)",
      accountTitle: "Kundenkonto",
      wishlistTitle: "Wunschliste",
      cartLabel: "Warenkorb",
      menuTitle: "Manufaktur & Geschichte",
      closeMenu: "Menü schließen",
      allCategories: "Alle Kategorien",
    },
    hero: {
      eyebrow: "Limone sul Garda · Seit 2008",
      headline: "Die authentische Seele der Zitronen und Aromen des Gardasees",
      lead: "„El Botegher“ eröffnete 2008 sein erstes Geschäft in Limone sul Garda, um Gästen die echte kulinarische Tradition des Sees näherzubringen.",
      body: "Unsere Leidenschaft führt uns zu kleinen Meisterbetrieben, die authentische italienische Spezialitäten nach alten Rezepten herstellen.",
      ctaCatalog: "Katalog entdecken",
      ctaReviews: "Verifizierte Bewertungen",
      ctaPassport: "Gruppen-Pass",
      spotlightEyebrow: "Ikonen der Bottega",
      spotlightSub: "Beliebteste Auswahl",
      spotlightMobileSub: "Meistgewählt",
      catCards: [
        {
          title: "Limoncello & Liköre",
          subtitle: "25 Spezialitäten · Zitronenschalen-Aufguss",
          slug: "limoncello-e-liquori",
        },
        {
          title: "Feinkost, Öl & Süßes",
          subtitle: "107 Spezialitäten · Olivenöl Campaldo, Pasta & Honig",
          slug: "olio-e-aceto",
        },
        {
          title: "Parfümerie & Textil",
          subtitle: "63 Spezialitäten · Zitronenpflege & Leinen",
          slug: "la-nostra-profumeria",
        },
      ],
    },
    catalog: {
      eyebrow: "Online-Bottega · Offizieller Katalog",
      title: "Unsere handwerklichen Spezialitäten",
      shippingSummary: "Versand nach Gewicht · -30% ab €100 · Gratis ≤10 kg (oder -70%) ab €200",
      searchPlaceholder: "Suche Limoncino, Olivenöl Campaldo, Pasta…",
      sortFeatured: "Empfohlen",
      sortPriceAsc: "Preis: aufsteigend",
      sortPriceDesc: "Preis: absteigend",
      sortRating: "Beste Bewertung",
      sortNameAsc: "Name: A – Z",
      filters: "Filter",
      all: "Alle",
      priceRange: "Preisspanne",
      priceAll: "Alle",
      priceUnder10: "Unter €10",
      price10to20: "€10 – €20",
      priceOver20: "Über €20",
      line: "Produktlinie",
      lineAll: "Alle",
      minRating: "Mindestbewertung",
      ratingAll: "Alle",
      rating4: "4+ Sterne",
      rating5: "Nur 5 Sterne",
      quickPrefs: "Schnellwahl",
      onlyInStock: "Sofort lieferbar",
      onlyLemon: "Mit Gardasee-Zitronen",
      showing: "Zeige",
      of: "von",
      products: "Produkten",
      resetFilters: "Alle Filter zurücksetzen",
      emptyTitle: "Keine Produkte für diese Filter gefunden",
      emptyBody: "Entfernen Sie einige Filter oder entdecken Sie alle Spezialitäten von El Botegher.",
      showAllCatalog: "Gesamten Katalog zeigen",
      loadMore: "12 weitere Produkte laden",
      remaining: "verbleibend",
      showAll: "Alle zeigen",
    },
    card: {
      quickView: "Kurzansicht",
      inStock: "Verfügbar",
      outOfStock: "Ausverkauft",
      reviewsCount: "Bew.",
      addToCart: "In den Korb",
      notifyMe: "Benachrichtigen",
      saveWishlist: "Auf die Wunschliste",
      removeWishlist: "Von Wunschliste entfernen",
    },
    pdp: {
      backToCatalog: "Zurück zum Katalog",
      inStockLabel: "Auf Lager",
      outOfStockLabel: "Derzeit vergriffen",
      writeFirstReview: "Erste Bewertung schreiben",
      reviewSingular: "Bewertung",
      reviewPlural: "Bewertungen",
      addToCart: "In den Warenkorb",
      saveWishlist: "Auf die Wunschliste",
      savedWishlist: "Auf der Wunschliste",
      shippingWeight: "Versandgewicht",
      glassGuarantee: "Bruchsichere Glasverpackung · Code GARDA5 -5%",
      shippingTitle: "Gewichtsbasierte Versandberechnung",
      free: "Kostenlos",
      piece: "Stück",
      pieces: "Stück",
      baseRateIs: "beträgt der Grundtarif",
      tierTipPrefix:
        "Ab €100 erhalten Sie -30% Versandrabatt, ab €200 kostenlosen Versand bis 10 kg (-70% darüber).",
      descriptionTitle: "Beschreibung, Zutaten & Lagerung",
      descriptionFallback:
        "Handwerkliche Spezialität von El Botegher · Limone sul Garda, nach traditioneller Rezeptur hergestellt.",
      videoEyebrow: "Video-Einblick & Genuss",
      videoTitle: "Produktvideo & Geschichte",
      videoSubtitle: "Herkunft, Handwerk in unserem Labor und Serviertipps entdecken.",
      videoPlay: "Abspielen",
      videoPause: "Pause",
      videoChaptersLabel: "Kapitel",
      upsellEyebrow: "Höherwertige Auswahl dieser Kategorie",
      upsellTitle: "Alternative Größen & Reserve-Auswahl",
      upsellNote: "Ideal zum Erreichen der reduzierten Versandstufe",
      crossSellEyebrow: "Cross-Sell · Gardasee-Erlebnis abrunden",
      crossSellTitle: "Passende Empfehlungen aus der Bottega",
      addShort: "+ Korb",
      pairShort: "+ Kombinieren",
      reviewsTitle: "Kundenbewertungen zu diesem Produkt",
      noReviews: "Noch keine Bewertung vorhanden. Schreiben Sie gerne die erste Bewertung!",
      writeReview: "Bewertung schreiben",
      ratingLabel: "Sterne:",
      yourName: "Ihr Name *",
      city: "Stadt",
      shortTitle: "Kurztitel",
      yourExperience: "Ihre Erfahrung mit diesem Produkt *",
      publishReview: "Bewertung senden",
      reviewPublished: "Bewertung veröffentlicht!",
      qaTitle: "Fragen & Antworten zum Produkt",
      noQa: "Noch keine Fragen vorhanden. Schreiben Sie uns bei Fragen zu Zutaten oder Versand.",
      askAbout: "Frage stellen zu",
      writeQuestion: "Ihre Frage *",
      sendQuestion: "Frage senden",
      questionSent: "Frage an die Bottega gesendet!",
      stickyAdd: "In den Korb",
      quickPreviewNote:
        "Versand nach realem Gewicht. Ab €100: -30% · Ab €200: gratis bis 10 kg.",
      viewFullPageBtn: "Komplette Produktseite mit Video, Zutaten & Q&A öffnen",
      quickRelatedTitle: "Empfohlene Kombinationen",
    },
    reviews: {
      eyebrow: "Verifizierte Bewertungen · Gardasee & Online",
      title: "Was unsere Kunden über unsere Spezialitäten sagen",
      avgText: "verifizierte Bewertungen",
      writeBtn: "Bewertung schreiben",
      closeBtn: "Formular schließen",
      purchasedProduct: "Gekauftes Produkt",
      allCats: "Alle Kategorien",
      verified: "Verifizierter Kauf",
    },
    lab: {
      eyebrow: "Handwerkliche Produktion · Seit 2021",
      title: "Das Labor „Fra Luca“",
      lead: "2021 begann ein neues Kapitel mit der Eröffnung unseres Labors „Fra Luca“, in dem Limoncino, Limonade und Marmeladen entstehen.",
      body: "Der unverwechselbare Geschmack beruht auf sorgfältig ausgewählten Zutaten vom Gardasee nach überlieferten Rezepten.",
      cta: "Fra’ Luca Produkte entdecken",
      storesEyebrow: "Am Gardasee seit 2008",
      storesTitle: "Unsere Geschäfte am Gardasee",
    },
    qa: {
      eyebrow: "Kundenservice & FAQ",
      title: "Fragen und Antworten aus der Bottega",
      subtitle:
        "Alles über bruchsicheren Glasversand, Lagerung der Fra’ Luca Liköre, Abholung in Limone sul Garda und Rückgaben.",
      askHeading: "Stellen Sie unseren Experten eine Frage",
      topic: "Thema",
      sendBtn: "Frage senden",
      sentMsg: "Frage veröffentlicht! Unser Team antwortet in Kürze.",
      searchPlaceholder: "In Fragen & Antworten suchen...",
      empty: "Keine passenden Fragen gefunden. Nutzen Sie das Formular links für Ihre Frage.",
      verifiedAnswer: "Geprüfte Antwort",
      askedBy: "Gefragt von",
      all: "Alle",
    },
    cart: {
      titleBag: "Ihr Warenkorb",
      titleCheckout: "Versand & Zahlung",
      titleConfirmed: "Bestellung bestätigt",
      itemsLabel: "Artikel · Geschätztes Gewicht",
      estWeight: "Geschätztes Gewicht",
      emptyTitle: "Der Warenkorb ist leer",
      emptyBody: "Entdecken Sie Limoncino Frà Luca, Gardasee-Olivenöl und Spezialitäten aus Limone sul Garda.",
      continueShopping: "Weiter einkaufen",
      recommendedTitle: "Passende Empfehlungen & Upsells",
      couponPlaceholder: "Gutscheincode (z.B. GARDA5)",
      apply: "Einlösen",
      couponApplied: "5% Newsletter-Rabatt angewendet",
      subtotal: "Zwischensumme",
      shipping: "Versand",
      tierLabel: "Stufe",
      estTotal: "Geschätzte Summe",
      proceedCheckout: "Zur Kasse",
      deliveryDetails: "Lieferadresse",
      paymentMethod: "Zahlungsart",
      back: "Zurück",
      confirmOrder: "Kostenpflichtig bestellen",
      thankYou: "Vielen Dank",
      orderNumber: "Bestellung bestätigt",
      confirmedDesc:
        "Wir verpacken Ihre Bestellung in Limone sul Garda bruchsicher. Die Sendungsverfolgung erhalten Sie innerhalb von 24 Werktagsstunden.",
      backToShop: "Zurück zur Bottega",
    },
    wishlist: {
      title: "Wunschliste",
      savedSingular: "gespeicherter Artikel",
      savedPlural: "gespeicherte Artikel",
      emptyTitle: "Noch keine Favoriten gespeichert",
      emptyBody: "Tippen Sie auf das Herz-Symbol bei einem Produkt, um es hier für später zu merken.",
      exploreCatalog: "Katalog ansehen",
      moveToCart: "In den Korb",
      addAll: "Alle verfügbaren in den Korb",
    },
    account: {
      myAccount: "Ihr Konto",
      customerArea: "Kundenbereich",
      signIn: "Anmelden",
      register: "Registrieren",
      reset: "Passwort vergessen",
      forgotPwd: "Passwort vergessen?",
      backToLogin: "← Zurück zur Anmeldung",
      createAccount: "Konto erstellen",
      sendReset: "Neues Passwort anfordern",
      resetSent: "Ein Link zum Zurücksetzen des Passworts wurde an Ihre E-Mail-Adresse gesendet.",
      logout: "Abmelden",
      wishlistCard: "Wunschliste",
      couponCardDesc: "5% Rabatt im Warenkorb aktiv",
    },
    gdpr: {
      requiredPrivacyLabel: "Ich bestätige, die Datenschutzerklärung (Art. 13 DSGVO / EU-VO 2016/679) gelesen zu haben und stimme der Verarbeitung meiner Daten zur Bearbeitung meiner Anfrage zu.*",
      optionalMarketingLabel: "Ich willige freiwillig ein, saisonale Neuigkeiten und Angebote von El Botegher per E-Mail zu erhalten (jederzeit widerrufbar).",
      readPolicyLink: "Datenschutzerklärung & DSGVO lesen",
      art13Note: "Verantwortlicher: OSCAR S.BENI SRL (USt-IdNr. 00601590987). Verarbeitung gemäß DSGVO (EU) 2016/679.",
      modalTitle: "Datenschutz, Cookies & DSGVO",
      modalSubtitle: "Informationen gemäß Art. 13 der Datenschutz-Grundverordnung (EU 2016/679)",
      close: "Schließen",
      bannerText: "Wir verwenden notwendige technische Cookies sowie lokale Speicherpräferenzen für Warenkorb und Sprache gemäß DSGVO (EU 2016/679).",
      acceptAll: "Alle akzeptieren",
      essentialOnly: "Nur notwendige",
      policyBtn: "DSGVO-Hinweise",
      footerLink: "Datenschutz & DSGVO",
    },
    group: {
      backToShop: "Zurück zum El Botegher Shop",
      eyebrow: "Projekt · Der Pass von Limone",
      title: "Die Betriebe der Gruppe Oscar S. Beni",
      subtitle: "Interaktive digitale Ausgabe des offiziellen Rundgangs in Limone sul Garda",
      introQuote:
        "Das Netzwerk vereint die Betriebe in drei farblich gekennzeichneten Kategorien und bietet Besuchern einen einfachen, intuitiven Rundgang. Jede Kategorie trägt eine eigene Leitfarbe, die sich sowohl im Pass als auch bei jedem Betrieb wiederfindet.",
      openPdfBtn: "Original-PDF öffnen",
      allActivities: "Alle Betriebe (18)",
      mapTitle: "Interaktive Karte · Limone sul Garda",
      mapHint: "Tippen Sie auf eine Nummer auf der Karte oder wählen Sie einen Betrieb unten für Adresse und Route.",
      directionsBtn: "In Google Maps öffnen",
      shopBadge: "Shop · Boutiquen & Feinkost",
      restaurantBadge: "Restaurant · Kulinarik",
      hotelBadge: "Hotel · Gastfreundschaft",
      visitOnlineShop: "El Botegher Produkte online kaufen",
    },
    giftCard: {
      backToShop: "Zurück zum El Botegher Shop",
      eyebrow: "Geschenkidee · Limone sul Garda seit 2008",
      title: "El Botegher Geschenkgutschein",
      subtitle:
        "Verschenken Sie echte Gardasee-Aromen: einlösbar für Limoncino Fra’ Luca, Campaldo Olivenöl, Pasta, Zitronenpflege und in all unseren Geschäften.",
      badgeZeroShipping: "Sofortiger E-Mail-Versand · 0 kg",
      badgeValidity: "24 Monate gültig",
      badgeStores: "Online & in unseren Geschäften",
      previewLabel: "Offizieller Geschenkgutschein",
      previewFor: "Für",
      previewFrom: "Von",
      previewDefaultMsg: "Ein authentischer Gruß voller Aromen aus Limone sul Garda.",
      stepAmount: "1. Betrag wählen",
      customAmountLabel: "Wunschbetrag (€15 – €500)",
      customAmountHint: "Ganzen Betrag zwischen €15 und €500 eingeben",
      stepDesign: "2. Kartendesign wählen",
      designLimonaia: "Limonaia Gold",
      designBottega: "Bottega Nacht",
      designTerracotta: "Gardasee-Terrakotta",
      stepDelivery: "3. Personalisierung & Versand",
      deliverToFriend: "Direkt per E-Mail an Empfänger",
      deliverToSelf: "An mich selbst (zum Ausdrucken)",
      recipientName: "Name des Empfängers *",
      recipientEmail: "E-Mail des Empfängers *",
      senderName: "Ihr Name *",
      deliveryDate: "Versanddatum",
      immediateNote: "Heutiges Datum für sofortigen Versand nach Bestellabschluss lassen.",
      messageLabel: "Persönliche Nachricht (optional)",
      messagePlaceholder: "Schreiben Sie eine persönliche Widmung für den Gutschein...",
      addToCartBtn: "Gutschein in den Warenkorb",
      addedHint: "Gutschein hinzugefügt! Zählt für die €100 / €200 Versandrabatt-Stufen mit.",
      howItWorksTitle: "So funktioniert der El Botegher Gutschein",
      steps: [
        {
          title: "Betrag & Design wählen",
          desc: "Wählen Sie €25 bis €200 oder einen individuellen Wunschbetrag mit persönlicher Widmung.",
        },
        {
          title: "Kostenloser Sofortversand",
          desc: "Ohne Versandgewicht: Der persönliche Code GARDA-GIFT erreicht das Postfach pünktlich.",
        },
        {
          title: "Online & vor Ort einlösbar",
          desc: "Gültig für über 195 Spezialitäten im Online-Shop sowie in unseren Geschäften am Gardasee.",
        },
      ],
      shippingNoteTitle: "Vorteil bei gemischtem Warenkorb",
      shippingNoteBody:
        "Der Gutschein wiegt 0 kg und erhöht die Versandklasse nicht, zählt aber voll zum Bestellwert für -30% ab €100 bzw. Gratisversand bis 10 kg ab €200.",
    },
    footer: {
      newsletterTitle: "Bottega-Newsletter",
      newsletterSub:
        "Abonnieren Sie unseren Newsletter und erhalten Sie sofort 5% Rabatt sowie saisonale Ernte-Neuigkeiten.",
      emailPlaceholder: "Ihre E-Mail-Adresse",
      newsletterCta: "-5% sichern",
      newsletterDone: "Bestätigt! Code GARDA5 im Warenkorb eingeben für 5% Rabatt.",
      contactsHeading: "Kontakt Bottega",
      legalHeading: "Rechtliches & DSGVO",
      returnsBtn: "AGB, Widerruf & Rückgabe",
      faqBtn: "Häufige Fragen",
      privacyBtn: "Datenschutz & Cookies (DSGVO)",
      groupBtn: "Pass von Limone (Gruppe)",
      giftCardBtn: "Geschenkgutschein kaufen",
    },
  },
};
