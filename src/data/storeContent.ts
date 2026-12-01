export interface ProductReview {
  id: string;
  productId: number;
  author: string;
  location: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
  verified: boolean;
}

export interface ProductQuestion {
  id: string;
  productId?: number;
  category: "Spedizioni & Vetro" | "Prodotti & Conservazione" | "Botteghe & Ritiro" | "Ordini & Resi";
  author: string;
  question: string;
  answer: string;
  answeredBy: string;
  date: string;
}

export const ASSETS = {
  heroLimonaia: "/src/assets/images/hero_limone_garda_limonaia_1795788781105.jpg",
  editorialLab: "/src/assets/images/editorial_fraluca_lab_1795788781428.jpg",
  catLimoncello: "/src/assets/images/category_limoncello_liquori_1795788781998.jpg",
  catGastronomia: "/src/assets/images/category_gastronomia_dolci_1795788782632.jpg",
  catProfumeria: "/src/assets/images/category_profumeria_tessile_1795788782007.jpg",
};

export function getCategoryFallbackImage(categorySlug: string): string {
  switch (categorySlug) {
    case "limoncello-e-liquori":
      return ASSETS.catLimoncello;
    case "la-nostra-profumeria":
    case "tessile":
      return ASSETS.catProfumeria;
    default:
      return ASSETS.catGastronomia;
  }
}

export const BRAND_STORIES = {
  bottega2008: {
    year: "2008",
    title: "Benvenuto a El Botegher",
    lead: "“El Botegher” apre la sua prima bottega a Limone sul Garda nel 2008 con lo scopo di regalare un’esperienza unica nella tradizione gastronomica locale.",
    body: "La nostra passione ci sprona ad essere sempre alla ricerca di maestri artigiani, che producono per noi grandi prodotti dai sapori autentici che raccontano l’Italia. Scopri il meglio della nostra selezione online o nelle nostre botteghe sul Lago di Garda.",
  },
  lab2021: {
    year: "2021",
    title: "Il Laboratorio “Fra Luca”",
    lead: "Nel 2021 un nuovo capitolo ha avuto inizio quando abbiamo aperto il nostro laboratorio “Fra Luca” dove nascono Limoncino, Limonata, Marmellate e tante golosità.",
    body: "Il gusto inconfondibile dei nostri prodotti è il risultato di materie prime locali selezionate con cura che seguono le antiche ricette per portare avanti la tradizione.",
  },
};

export interface PhysicalStore {
  name: string;
  address: string;
  town: string;
  specialty: string;
}

export const PHYSICAL_STORES: PhysicalStore[] = [
  { name: "El Botegher", address: "Piazza Garibaldi, 1", town: "Limone sul Garda (BS)", specialty: "Bottega storica dal 2008 · Selezione completa" },
  { name: "Fra’ Luca", address: "Via IV Novembre, 32", town: "Limone sul Garda (BS)", specialty: "Specialità tipiche, dolci e liquori" },
  { name: "Fra’ Luca Lab", address: "Via Caldogno, 18", town: "Limone sul Garda (BS)", specialty: "Laboratorio artigianale di produzione" },
  { name: "La Banca Delizia al Limone", address: "Via Comboni, 24", town: "Limone sul Garda (BS)", specialty: "Dolci e prelibatezze agli agrumi del Garda" },
  { name: "Vapur", address: "Via Porto, 21", town: "Limone sul Garda (BS)", specialty: "Profumeria botanica e skincare al limone" },
  { name: "Oleoteca", address: "Via Porto, 19", town: "Limone sul Garda (BS)", specialty: "Oli extravergine del Garda e aceti balsamici" },
  { name: "Orto in Casa", address: "Via Porto, 31", town: "Limone sul Garda (BS)", specialty: "Salse, conserve contadine e pasta artigianale" },
  { name: "El Botegher Riva", address: "Via Gazzoletti, 20", town: "Riva del Garda (TN)", specialty: "Enogastronomia e idee regalo sul Trentino" },
  { name: "El Botegher Torbole", address: "Via Giacomo Matteotti, 21", town: "Torbole sul Garda (TN)", specialty: "Limoncino, prodotti tipici e tessile casa" },
];

export const COMPANY_INFO = {
  legalName: "OSCAR S.BENI SRL",
  address: "Via IV Novembre, 29/D · 25010 Limone sul Garda (BS)",
  shopAddress: "Piazza Garibaldi, 1 · 25010 Limone sul Garda (BS)",
  piva: "00601590987",
  cf: "01094940176",
  sdi: "T9K4ZHO",
  phone1: "0365 954304",
  phone2: "+39 0365 954291",
  whatsapp: "+39 389 1190151",
  email: "elbotegherweb@gmail.com",
  freeShippingThreshold: 69,
  shippingCost: 7.9,
  newsletterCoupon: "GARDA5",
  returnsPolicy:
    "Il cliente ha diritto di esercitare il reso nei termini previsti dalla normativa vigente. Le spese di spedizione per la restituzione del prodotto sono interamente a carico del cliente. Una volta ricevuto e verificato il prodotto restituito, verrà effettuato esclusivamente il rimborso dell’importo pagato per l’articolo reso, secondo le modalità comunicate dal venditore. Non è previsto il cambio della merce: eventuali nuove richieste di acquisto dovranno essere effettuate tramite un nuovo ordine.",
};

export const INITIAL_REVIEWS: ProductReview[] = [
  {
    id: "rev-1",
    productId: 2766,
    author: "Matteo Cattaneo",
    location: "Milano",
    rating: 5,
    title: "Profumo autentico delle limonaie del Garda",
    comment: "Acquistato dopo una vacanza a Limone sul Garda: lo stesso sapore intenso e naturale assaggiato in bottega. Imballo per il vetro impeccabile, arrivato in 48 ore.",
    date: "14 Ott 2026",
    verified: true,
  },
  {
    id: "rev-2",
    productId: 2762,
    author: "Chiara Bellini",
    location: "Verona",
    rating: 5,
    title: "Bottiglia costolata splendida anche da regalare",
    comment: "Fresco, mai stucchevole, si sente che è ottenuto da vera infusione di scorze di limone. Tenuto in freezer prima del servizio è perfetto.",
    date: "02 Nov 2026",
    verified: true,
  },
  {
    id: "rev-3",
    productId: 4816,
    author: "Federica Galli",
    location: "Bologna",
    rating: 5,
    title: "Crema di Limoncino vellutata",
    comment: "Consistenza setosa e aroma delicato. Piaciuta tantissimo anche a chi non ama i liquori troppo forti. Riordinata già due volte.",
    date: "28 Ott 2026",
    verified: true,
  },
  {
    id: "rev-4",
    productId: 2579,
    author: "Lorenzo Pellegrini",
    location: "Torino",
    rating: 5,
    title: "Olio Casa Campaldo di livello superiore",
    comment: "Delicato ma dal profumo erbaceo persistente. Sul pesce di lago e sulle bruschette fa davvero la differenza.",
    date: "19 Ott 2026",
    verified: true,
  },
  {
    id: "rev-5",
    productId: 2686,
    author: "Elena Marchetti",
    location: "Padova",
    rating: 5,
    title: "Tagliolini al Limone Fra' Luca eccezionali",
    comment: "Trafilati al bronzo, tengono perfettamente la cottura. Con una noce di burro e scorza fresca di limone sono un primo da ristorante.",
    date: "08 Nov 2026",
    verified: true,
  },
  {
    id: "rev-6",
    productId: 2824,
    author: "Giulia Ferri",
    location: "Brescia",
    rating: 4,
    title: "Gemme al Limone irresistibili",
    comment: "Contrasto delizioso tra nocciola, cioccolato al latte e copertura al limone. La confezione da 150g finisce in un attimo.",
    date: "22 Ott 2026",
    verified: true,
  },
  {
    id: "rev-7",
    productId: 4940,
    author: "Silvia Conti",
    location: "Firenze",
    rating: 5,
    title: "Olio corpo spray freschissimo",
    comment: "Si assorbe subito senza ungere e lascia sulla pelle una fragranza agrumata pulita che dura ore.",
    date: "05 Nov 2026",
    verified: true,
  },
  {
    id: "rev-8",
    productId: 2778,
    author: "Marco Zanetti",
    location: "Trento",
    rating: 5,
    title: "Miele Km0 dal Monte Baldo squisito",
    comment: "Ottimo nelle tisane serali e sui formaggi stagionati. Si percepisce subito la qualità della materia prima locale.",
    date: "11 Nov 2026",
    verified: true,
  },
];

export const INITIAL_QUESTIONS: ProductQuestion[] = [
  {
    id: "qa-1",
    productId: 2766,
    category: "Spedizioni & Vetro",
    author: "Andrea R.",
    question: "Come vengono imballate le bottiglie di vetro per la spedizione?",
    answer: "Utilizziamo alveoli protettivi anti-urto certificati per ogni singola bottiglia di Limoncino, Olio e Conserve. In caso di rarissimo danneggiamento durante il trasporto, effettuiamo la sostituzione immediata senza costi.",
    answeredBy: "Team El Botegher · Limone sul Garda",
    date: "10 Nov 2026",
  },
  {
    id: "qa-2",
    productId: 2766,
    category: "Prodotti & Conservazione",
    author: "Laura M.",
    question: "Qual è la gradazione del Limoncino Frà Luca e come va conservato?",
    answer: "Il Limoncino tradizionale Frà Luca ha una gradazione alcolica di 28% Vol. Va conservato al riparo dai raggi solari e da fonti di calore; consigliamo di servirlo ghiacciato tenendo la bottiglia in freezer qualche ora prima.",
    answeredBy: "Laboratorio Fra' Luca",
    date: "04 Nov 2026",
  },
  {
    id: "qa-3",
    productId: 4942,
    category: "Prodotti & Conservazione",
    author: "Paola S.",
    question: "Il Limoncino Alcool Free ha lo stesso aroma del classico?",
    answer: "Sì, nasce dalla stessa selezione di agrumi gardesani lavorati nel nostro laboratorio per offrire tutta la freschezza aromatica del limoncino con 0% di alcool, ideale anche per cocktail analcolici.",
    answeredBy: "Laboratorio Fra' Luca",
    date: "29 Ott 2026",
  },
  {
    id: "qa-4",
    category: "Spedizioni & Vetro",
    author: "Davide G.",
    question: "A quanto ammonta la soglia per la spedizione gratuita e quali sono i tempi?",
    answer: "La spedizione in tutta Italia è gratuita per ordini a partire da €69,00 (altrimenti €7,90). Spediamo dal lunedì al venerdì entro 24 ore lavorative con consegna stimata in 24/48 ore.",
    answeredBy: "Logistica El Botegher",
    date: "18 Nov 2026",
  },
  {
    id: "qa-5",
    category: "Botteghe & Ritiro",
    author: "Francesca T.",
    question: "Posso ritirare l'ordine o trovare i prodotti nelle botteghe sul Lago di Garda?",
    answer: "Certamente! Oltre allo shop online siamo presenti con le nostre botteghe e il Laboratorio Fra' Luca a Limone sul Garda (tra Piazza Garibaldi, Via IV Novembre, Via Caldogno e Via Porto), oltre alle sedi di Riva del Garda e Torbole sul Garda.",
    answeredBy: "Team El Botegher",
    date: "12 Nov 2026",
  },
  {
    id: "qa-6",
    category: "Ordini & Resi",
    author: "Simone B.",
    question: "Come funziona il diritto di reso e il codice sconto benvenuto?",
    answer: "Iscrivendoti alla newsletter ricevi il 5% di sconto applicabile subito nel carrello (codice GARDA5). Per i resi, seguiamo la normativa vigente: una volta ricevuto e verificato l'articolo integro, procediamo direttamente al rimborso dell'importo pagato.",
    answeredBy: "Assistenza Clienti · OSCAR S.BENI SRL",
    date: "01 Nov 2026",
  },
];
