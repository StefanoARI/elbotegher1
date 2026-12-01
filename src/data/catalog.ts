export interface Category {
  id: number;
  name: string;
  slug: string;
  count: number;
}

export interface Product {
  id: number;
  name: string;
  slug: string;
  price: number;
  regularPrice: number;
  onSale: boolean;
  inStock: boolean;
  categorySlug: string;
  categoryName: string;
  image: string;
  images: string[];
  shortDescription: string;
  description: string;
  brandLine: "Laboratorio Fra' Luca" | "El Botegher";
  hasGardaLemon: boolean;
  featuredRank: number;
}

export const CATEGORIES: Category[] = [
  {
    "id": 100,
    "name": "Dolci, miele e marmellate",
    "slug": "dolci-miele-e-marmellate",
    "count": 53
  },
  {
    "id": 96,
    "name": "Limoncello e liquori",
    "slug": "limoncello-e-liquori",
    "count": 25
  },
  {
    "id": 103,
    "name": "Olio e Aceto",
    "slug": "olio-e-aceto",
    "count": 18
  },
  {
    "id": 99,
    "name": "Pasta",
    "slug": "pasta",
    "count": 9
  },
  {
    "id": 101,
    "name": "Profumeria, Skincare",
    "slug": "la-nostra-profumeria",
    "count": 49
  },
  {
    "id": 102,
    "name": "Salse e Conserve",
    "slug": "salse-e-conserve",
    "count": 27
  },
  {
    "id": 214,
    "name": "Tessile",
    "slug": "tessile",
    "count": 14
  }
];

export const PRODUCTS: Product[] = [
  {
    "id": 6756,
    "name": "Borsa Stampa Grande",
    "slug": "borsa-fantasia-12",
    "price": 9.0,
    "regularPrice": 9.0,
    "onSale": false,
    "inStock": true,
    "categorySlug": "tessile",
    "categoryName": "Tessile",
    "image": "https://www.elbotegher.com/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-17-at-12.23.14.jpeg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-17-at-12.23.14.jpeg"
    ],
    "shortDescription": "Borsa fantasia 100% cotone.\n\n Dimensioni: 40 X 37.5 cm.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 0
  },
  {
    "id": 6755,
    "name": "Borsa Stampa Grande",
    "slug": "borsa-fantasia-11",
    "price": 9.0,
    "regularPrice": 9.0,
    "onSale": false,
    "inStock": true,
    "categorySlug": "tessile",
    "categoryName": "Tessile",
    "image": "https://www.elbotegher.com/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-17-at-12.23.44.jpeg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-17-at-12.23.44.jpeg"
    ],
    "shortDescription": "Borsa fantasia 100% cotone.\n\n Dimensioni: 40 X 37.5 cm.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 1
  },
  {
    "id": 6754,
    "name": "Borsa Stampa Grande",
    "slug": "borsa-fantasia-10",
    "price": 9.0,
    "regularPrice": 9.0,
    "onSale": false,
    "inStock": true,
    "categorySlug": "tessile",
    "categoryName": "Tessile",
    "image": "https://www.elbotegher.com/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-17-at-12.24.00.jpeg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-17-at-12.24.00.jpeg"
    ],
    "shortDescription": "Borsa fantasia 100% cotone.\n\n Dimensioni: 40 X 37.5 cm.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 2
  },
  {
    "id": 6753,
    "name": "Borsa Stampa Grande",
    "slug": "borsa-fantasia-9",
    "price": 9.0,
    "regularPrice": 9.0,
    "onSale": false,
    "inStock": true,
    "categorySlug": "tessile",
    "categoryName": "Tessile",
    "image": "https://www.elbotegher.com/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-17-at-12.24.18.jpeg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-17-at-12.24.18.jpeg"
    ],
    "shortDescription": "Borsa fantasia 100% cotone.\n\n Dimensioni: 40 X 37.5 cm.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 3
  },
  {
    "id": 6752,
    "name": "Borsa Stampa Grande",
    "slug": "borsa-fantasia-8",
    "price": 9.0,
    "regularPrice": 9.0,
    "onSale": false,
    "inStock": true,
    "categorySlug": "tessile",
    "categoryName": "Tessile",
    "image": "https://www.elbotegher.com/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-17-at-12.25.29.jpeg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-17-at-12.25.29.jpeg"
    ],
    "shortDescription": "Borsa fantasia 100% cotone.\n\n Dimensioni: 40 X 37.5 cm.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 4
  },
  {
    "id": 6751,
    "name": "Borsa Stampa Grande",
    "slug": "borsa-fantasia-7",
    "price": 9.0,
    "regularPrice": 9.0,
    "onSale": false,
    "inStock": true,
    "categorySlug": "tessile",
    "categoryName": "Tessile",
    "image": "https://www.elbotegher.com/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-17-at-12.25.57.jpeg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-17-at-12.25.57.jpeg"
    ],
    "shortDescription": "Borsa fantasia 100% cotone.\n\n Dimensioni: 40 X 37.5 cm.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 5
  },
  {
    "id": 6750,
    "name": "Borsa Stampa Grande",
    "slug": "borsa-fantasia-6",
    "price": 9.0,
    "regularPrice": 9.0,
    "onSale": false,
    "inStock": true,
    "categorySlug": "tessile",
    "categoryName": "Tessile",
    "image": "https://www.elbotegher.com/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-17-at-12.26.14.jpeg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-17-at-12.26.14.jpeg"
    ],
    "shortDescription": "Borsa fantasia 100% cotone.\n\n Dimensioni: 40 X 37.5 cm.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 6
  },
  {
    "id": 6749,
    "name": "Borsa Stampa Grande",
    "slug": "borsa-fantasia-copia-2",
    "price": 9.0,
    "regularPrice": 9.0,
    "onSale": false,
    "inStock": true,
    "categorySlug": "tessile",
    "categoryName": "Tessile",
    "image": "https://www.elbotegher.com/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-17-at-12.26.34.jpeg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-17-at-12.26.34.jpeg"
    ],
    "shortDescription": "Borsa fantasia 100% cotone.\n\n Dimensioni: 40 X 37.5 cm.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 7
  },
  {
    "id": 6748,
    "name": "Borsa Stampa Grande",
    "slug": "borsa-fantasia-5",
    "price": 9.0,
    "regularPrice": 9.0,
    "onSale": false,
    "inStock": true,
    "categorySlug": "tessile",
    "categoryName": "Tessile",
    "image": "https://www.elbotegher.com/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-17-at-12.27.06.jpeg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-17-at-12.27.06.jpeg"
    ],
    "shortDescription": "Borsa fantasia 100% cotone.\n\n Dimensioni: 40 X 37.5 cm.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 8
  },
  {
    "id": 6747,
    "name": "Borsa Stampa Grande",
    "slug": "borsa-fantasia-4",
    "price": 9.0,
    "regularPrice": 9.0,
    "onSale": false,
    "inStock": true,
    "categorySlug": "tessile",
    "categoryName": "Tessile",
    "image": "https://www.elbotegher.com/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-17-at-12.27.19.jpeg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-17-at-12.27.19.jpeg"
    ],
    "shortDescription": "Borsa fantasia 100% cotone.\n\n Dimensioni: 40 X 37.5 cm.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 9
  },
  {
    "id": 6746,
    "name": "Borsa Stampa Grande",
    "slug": "borsa-fantasia-3",
    "price": 9.0,
    "regularPrice": 9.0,
    "onSale": false,
    "inStock": true,
    "categorySlug": "tessile",
    "categoryName": "Tessile",
    "image": "https://www.elbotegher.com/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-17-at-12.27.30.jpeg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-17-at-12.27.30.jpeg"
    ],
    "shortDescription": "Borsa fantasia 100% cotone.\n\n Dimensioni: 40 X 37.5 cm.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 10
  },
  {
    "id": 6745,
    "name": "Borsa Stampa Grande",
    "slug": "borsa-fantasia-copia",
    "price": 9.0,
    "regularPrice": 9.0,
    "onSale": false,
    "inStock": true,
    "categorySlug": "tessile",
    "categoryName": "Tessile",
    "image": "https://www.elbotegher.com/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-17-at-12.27.37.jpeg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-17-at-12.27.37.jpeg"
    ],
    "shortDescription": "Borsa fantasia 100% cotone.\n\n Dimensioni: 40 X 37.5 cm.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 11
  },
  {
    "id": 6744,
    "name": "Borsa Stampa Grande",
    "slug": "borsa-fantasia-2",
    "price": 9.0,
    "regularPrice": 9.0,
    "onSale": false,
    "inStock": true,
    "categorySlug": "tessile",
    "categoryName": "Tessile",
    "image": "https://www.elbotegher.com/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-17-at-12.27.46.jpeg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-17-at-12.27.46.jpeg"
    ],
    "shortDescription": "Borsa fantasia 100% cotone.\n\n Dimensioni: 40 X 37.5 cm.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 12
  },
  {
    "id": 6743,
    "name": "Borsa Stampa Grande",
    "slug": "borsa-fantasia",
    "price": 9.0,
    "regularPrice": 9.0,
    "onSale": false,
    "inStock": true,
    "categorySlug": "tessile",
    "categoryName": "Tessile",
    "image": "https://www.elbotegher.com/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-17-at-12.27.54.jpeg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-17-at-12.27.54.jpeg"
    ],
    "shortDescription": "Borsa fantasia 100% cotone.\n\n Dimensioni: 40 X 37.5 cm.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 13
  },
  {
    "id": 5638,
    "name": "Succo di Limone 1l",
    "slug": "succo-di-limone-1l-2",
    "price": 7.5,
    "regularPrice": 7.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "dolci-miele-e-marmellate",
    "categoryName": "Dolci, miele e marmellate",
    "image": "https://www.elbotegher.com/wp-content/uploads/2026/09/5.png",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2026/09/5.png"
    ],
    "shortDescription": "",
    "description": "Ingredienti:  Succo di limone, acido ascorbico, sorbato di potassio.\n\n Conservare in un luogo al riparo dalla luce solare e, una volta aperto, in frigorifero.",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 14
  },
  {
    "id": 5633,
    "name": "Succo di Limone 250ml",
    "slug": "succo-di-limone-250ml",
    "price": 4.9,
    "regularPrice": 4.9,
    "onSale": false,
    "inStock": true,
    "categorySlug": "dolci-miele-e-marmellate",
    "categoryName": "Dolci, miele e marmellate",
    "image": "https://www.elbotegher.com/wp-content/uploads/2026/09/6.png",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2026/09/6.png"
    ],
    "shortDescription": "",
    "description": "Ingredienti:  Succo di limone, acido ascorbico, sorbato di potassio.\n\n Conservare in un luogo al riparo dalla luce solare e, una volta aperto, in frigorifero.",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 15
  },
  {
    "id": 5612,
    "name": "5 x Maschera Viso al Limone",
    "slug": "5-x-maschera-viso-al-limone",
    "price": 15.0,
    "regularPrice": 15.0,
    "onSale": false,
    "inStock": true,
    "categorySlug": "la-nostra-profumeria",
    "categoryName": "Profumeria, Skincare",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/09/IMG_8327.png",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/09/IMG_8327.png"
    ],
    "shortDescription": "5pz\n\n Maschera Viso al limone, dalle proprietà nutrienti ed idratanti.\n\n Dona al viso una piacevole sensazione di freschezza.\n\n Applicare sul viso per circa 20 minuti.\n\n Una volta rimossa, massaggiare i residui sul viso.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 16
  },
  {
    "id": 5597,
    "name": "Condimento al Limone El Botegher 500ml",
    "slug": "condimento-al-limone-el-botegher-500ml",
    "price": 16.9,
    "regularPrice": 16.9,
    "onSale": false,
    "inStock": true,
    "categorySlug": "olio-e-aceto",
    "categoryName": "Olio e Aceto",
    "image": "https://www.elbotegher.com/wp-content/uploads/2026/08/bottiglia-El-botegher-essenzolio-limone.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2026/08/bottiglia-El-botegher-essenzolio-limone.jpg"
    ],
    "shortDescription": "Condimento prodotto mediante la lavorazione contemporanea di olive e limoni. La molitura congiunta consente di ottenere naturalmente il caratteristico profumo e gusto del limone, senza aggiunta di aromi.\n\n Ideale per carpacci di carne o pesce, insalate verdi, carni bianche alla griglia e condimento finale delle preparazioni.",
    "description": "Ingredienti : Olive italiane (70%), limoni italiani (30%).\n\n Non contiene allergeni soggetti a dichiarazione.\n\n Mantenere in luogo fresco e al riparo dalla luce diretta e da fonti di calore, preferibilmente a una temperatura non superiore a 18 °C. Il prodotto ha una conservazione di 18 mesi dalla data di confezionamento, se conservato nelle condizioni indicate.\n\n Valori nutrizionali medi per 100 ml:\n\n Energia: 3762 kJ / 899 kcal\n\n Grassi: 99,9 g\n\ndi cui acidi grassi saturi: 14,5 g\n\n Carboidrati: 0 g\n\ndi cui zuccheri: 0 g\n\n Proteine: 0 g\n\n Sale: 0 g",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 17
  },
  {
    "id": 4952,
    "name": "Crema di Pistacchio El Botegher 190gr",
    "slug": "crema-al-pistacchio-el-botegher-190gr",
    "price": 9.5,
    "regularPrice": 9.5,
    "onSale": false,
    "inStock": false,
    "categorySlug": "dolci-miele-e-marmellate",
    "categoryName": "Dolci, miele e marmellate",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/09/CREMA-PIST-BOTEGHER-scaled.webp",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/09/CREMA-PIST-BOTEGHER-scaled.webp"
    ],
    "shortDescription": "",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 18
  },
  {
    "id": 4950,
    "name": "Orlatina Ceramica Quattro Saponi",
    "slug": "orlatina-4-saponi",
    "price": 13.5,
    "regularPrice": 13.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "la-nostra-profumeria",
    "categoryName": "Profumeria, Skincare",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/09/ORLATINA-1-scaled.webp",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/09/ORLATINA-1-scaled.webp"
    ],
    "shortDescription": "",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 19
  },
  {
    "id": 4948,
    "name": "Caramelle Cuore di Limone 150gr",
    "slug": "caramelle-cuore-di-limone-150gr",
    "price": 6.0,
    "regularPrice": 6.0,
    "onSale": false,
    "inStock": true,
    "categorySlug": "dolci-miele-e-marmellate",
    "categoryName": "Dolci, miele e marmellate",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/09/CARAM-LIM-CUORI-scaled.webp",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/09/CARAM-LIM-CUORI-scaled.webp"
    ],
    "shortDescription": "",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 20
  },
  {
    "id": 4946,
    "name": "Biscotti al Limone 150gr",
    "slug": "biscotti-al-limone-150gr",
    "price": 5.5,
    "regularPrice": 5.5,
    "onSale": false,
    "inStock": false,
    "categorySlug": "dolci-miele-e-marmellate",
    "categoryName": "Dolci, miele e marmellate",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/09/CUORI-DEL-GARDA-LIM-scaled.webp",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/09/CUORI-DEL-GARDA-LIM-scaled.webp"
    ],
    "shortDescription": "",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 21
  },
  {
    "id": 4944,
    "name": "Crema di Pistacchio 190gr",
    "slug": "crema-di-pistacchio-190gr",
    "price": 10.5,
    "regularPrice": 10.5,
    "onSale": false,
    "inStock": false,
    "categorySlug": "dolci-miele-e-marmellate",
    "categoryName": "Dolci, miele e marmellate",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/09/CREMA-PIST-scaled.webp",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/09/CREMA-PIST-scaled.webp"
    ],
    "shortDescription": "",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 22
  },
  {
    "id": 4942,
    "name": "Limoncino Alcool Free 500ml",
    "slug": "limoncino-alcool-free-500ml",
    "price": 14.9,
    "regularPrice": 14.9,
    "onSale": false,
    "inStock": false,
    "categorySlug": "limoncello-e-liquori",
    "categoryName": "Limoncello e liquori",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/09/ALCOOL-FREE-scaled.webp",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/09/ALCOOL-FREE-scaled.webp"
    ],
    "shortDescription": "",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 23
  },
  {
    "id": 4940,
    "name": "Olio Corpo Spray al Limone 250ml",
    "slug": "olio-spray-al-limone-250ml",
    "price": 14.5,
    "regularPrice": 14.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "la-nostra-profumeria",
    "categoryName": "Profumeria, Skincare",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/09/OLIO-CORPO-LIM-scaled.webp",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/09/OLIO-CORPO-LIM-scaled.webp"
    ],
    "shortDescription": "Olio corpo assorbimento rapido al limone.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 24
  },
  {
    "id": 4935,
    "name": "Pomodori Secchi 250gr",
    "slug": "pomodori-secchi-250gr",
    "price": 6.5,
    "regularPrice": 6.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "salse-e-conserve",
    "categoryName": "Salse e Conserve",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/09/POMODORI-SECCHI-scaled.webp",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/09/POMODORI-SECCHI-scaled.webp"
    ],
    "shortDescription": "",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 25
  },
  {
    "id": 4932,
    "name": "Lecca Lecca Limone e Arancia 100gr",
    "slug": "lecca-lecca-limone-e-arancia-100gr",
    "price": 5.5,
    "regularPrice": 5.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "dolci-miele-e-marmellate",
    "categoryName": "Dolci, miele e marmellate",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/09/LECCA-LECCA-scaled.webp",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/09/LECCA-LECCA-scaled.webp"
    ],
    "shortDescription": "",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 26
  },
  {
    "id": 4929,
    "name": "Miele Frà Luca Italiano al Limone 400gr",
    "slug": "miele-fra-luca-italiano-al-limone-400gr",
    "price": 11.5,
    "regularPrice": 11.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "dolci-miele-e-marmellate",
    "categoryName": "Dolci, miele e marmellate",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/09/MIELE-FRA-scaled.webp",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/09/MIELE-FRA-scaled.webp"
    ],
    "shortDescription": "",
    "description": "",
    "brandLine": "Laboratorio Fra' Luca",
    "hasGardaLemon": true,
    "featuredRank": 27
  },
  {
    "id": 4927,
    "name": "Caramelle Cuore di Limone 250gr",
    "slug": "caramelle-cuore-di-limone-250gr",
    "price": 6.0,
    "regularPrice": 6.0,
    "onSale": false,
    "inStock": false,
    "categorySlug": "dolci-miele-e-marmellate",
    "categoryName": "Dolci, miele e marmellate",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/09/CARAM-LIM-SUL-GARDA-scaled.webp",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/09/CARAM-LIM-SUL-GARDA-scaled.webp"
    ],
    "shortDescription": "",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 28
  },
  {
    "id": 4925,
    "name": "Caramelle Gelee al Limone 150gr",
    "slug": "caramelle-gelee-al-limone-150gr",
    "price": 6.0,
    "regularPrice": 6.0,
    "onSale": false,
    "inStock": false,
    "categorySlug": "dolci-miele-e-marmellate",
    "categoryName": "Dolci, miele e marmellate",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/09/GELEE-LIM-SUL-GARDA-scaled.webp",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/09/GELEE-LIM-SUL-GARDA-scaled.webp"
    ],
    "shortDescription": "",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 29
  },
  {
    "id": 4923,
    "name": "Caramelle al Limoncello 220gr",
    "slug": "caramelle-al-limoncello-220gr",
    "price": 6.0,
    "regularPrice": 6.0,
    "onSale": false,
    "inStock": true,
    "categorySlug": "dolci-miele-e-marmellate",
    "categoryName": "Dolci, miele e marmellate",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/09/CARAM-LIMONCELLO-scaled.webp",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/09/CARAM-LIMONCELLO-scaled.webp"
    ],
    "shortDescription": "Caramelle dure al gusto di limone e limoncello.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 30
  },
  {
    "id": 4921,
    "name": "Caramelle al Limone e Arancia 300gr",
    "slug": "caramelle-limone-e-arancia-300gr",
    "price": 8.5,
    "regularPrice": 8.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "dolci-miele-e-marmellate",
    "categoryName": "Dolci, miele e marmellate",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/09/CARAM-LIM-ARANC-scaled.webp",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/09/CARAM-LIM-ARANC-scaled.webp"
    ],
    "shortDescription": "Caramelle dure gusto di limone e arancia.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 31
  },
  {
    "id": 4919,
    "name": "Caramelle al Limone 220gr",
    "slug": "caramelle-al-limone-220gr",
    "price": 6.0,
    "regularPrice": 6.0,
    "onSale": false,
    "inStock": true,
    "categorySlug": "dolci-miele-e-marmellate",
    "categoryName": "Dolci, miele e marmellate",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/09/CARAM-LIM-scaled.webp",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/09/CARAM-LIM-scaled.webp"
    ],
    "shortDescription": "Caramelle dure al gusto di limone.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 32
  },
  {
    "id": 4917,
    "name": "Choco al Pistacchio 140gr",
    "slug": "choco-al-pistacchio-140gr",
    "price": 6.5,
    "regularPrice": 6.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "dolci-miele-e-marmellate",
    "categoryName": "Dolci, miele e marmellate",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/09/CONF-PIST-scaled.webp",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/09/CONF-PIST-scaled.webp"
    ],
    "shortDescription": "Choco al gusto di pistacchio con mandorla e cioccolato bianco.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 33
  },
  {
    "id": 4915,
    "name": "Confetti al Limone e Arancia 230gr",
    "slug": "confetti-al-limone-e-arancia-230gr",
    "price": 6.5,
    "regularPrice": 6.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "dolci-miele-e-marmellate",
    "categoryName": "Dolci, miele e marmellate",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/09/CON-ARANC-LIM-scaled.webp",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/09/CON-ARANC-LIM-scaled.webp"
    ],
    "shortDescription": "Confetti con mandorle, al gusto di limone o arancia e cioccolato al latte.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 34
  },
  {
    "id": 4913,
    "name": "Cioccolatini al Limone 60gr",
    "slug": "cioccolatini-al-limone-60gr",
    "price": 10.5,
    "regularPrice": 10.5,
    "onSale": false,
    "inStock": false,
    "categorySlug": "dolci-miele-e-marmellate",
    "categoryName": "Dolci, miele e marmellate",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/09/CIOCCOLATINI-PICC-1-scaled.webp",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/09/CIOCCOLATINI-PICC-1-scaled.webp"
    ],
    "shortDescription": "Cioccolatini con crema al limone.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 35
  },
  {
    "id": 4911,
    "name": "Cioccolatini al Limone 120gr",
    "slug": "cioccolatini-al-limone-120gr",
    "price": 12.5,
    "regularPrice": 12.5,
    "onSale": false,
    "inStock": false,
    "categorySlug": "dolci-miele-e-marmellate",
    "categoryName": "Dolci, miele e marmellate",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/09/CIOCCOLATINI-GR-scaled.webp",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/09/CIOCCOLATINI-GR-scaled.webp"
    ],
    "shortDescription": "Cioccolatini con crema al limone.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 36
  },
  {
    "id": 4909,
    "name": "Cioccolato al Limone, Pistacchio e Arancia 90gr",
    "slug": "cioccolato-al-limone-pistacchio-e-arancia-90gr",
    "price": 6.5,
    "regularPrice": 6.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "dolci-miele-e-marmellate",
    "categoryName": "Dolci, miele e marmellate",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/09/CIOCC-LIM-PIST-ARANCIA-scaled.webp",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/09/CIOCC-LIM-PIST-ARANCIA-scaled.webp"
    ],
    "shortDescription": "Tavoletta di cioccolato al gusto di limone, pistacchio e arancia.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 37
  },
  {
    "id": 4907,
    "name": "Cioccolata al Limone e Arancia 90gr",
    "slug": "cioccolata-al-limone-e-arancia-90gr",
    "price": 6.5,
    "regularPrice": 6.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "dolci-miele-e-marmellate",
    "categoryName": "Dolci, miele e marmellate",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/09/CIOCC-LIM-ARANCIA-scaled.webp",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/09/CIOCC-LIM-ARANCIA-scaled.webp"
    ],
    "shortDescription": "Tavoletta di cioccolato al gusto di limone e arancia.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 38
  },
  {
    "id": 4905,
    "name": "Cioccolato al Limone e Pistacchio 90gr",
    "slug": "cioccolato-al-limone-e-pistacchio-90gr",
    "price": 6.5,
    "regularPrice": 6.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "dolci-miele-e-marmellate",
    "categoryName": "Dolci, miele e marmellate",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/09/CIOCC-LIM-PIST-scaled.webp",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/09/CIOCC-LIM-PIST-scaled.webp"
    ],
    "shortDescription": "Tavoletta di cioccolato al gusto di limone e pistacchio.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 39
  },
  {
    "id": 4903,
    "name": "Cioccolato al Limone 90gr",
    "slug": "cioccolato-al-limone-90gr",
    "price": 6.5,
    "regularPrice": 6.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "dolci-miele-e-marmellate",
    "categoryName": "Dolci, miele e marmellate",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/09/CIOCC-LIM-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/09/CIOCC-LIM-scaled.jpg"
    ],
    "shortDescription": "Tavoletta di cioccolato bianco al limone.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 40
  },
  {
    "id": 4901,
    "name": "Macarons al Limone 90gr",
    "slug": "macarons-al-limone-90g",
    "price": 9.5,
    "regularPrice": 9.5,
    "onSale": false,
    "inStock": false,
    "categorySlug": "dolci-miele-e-marmellate",
    "categoryName": "Dolci, miele e marmellate",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/09/MACARONS-LIM-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/09/MACARONS-LIM-scaled.jpg"
    ],
    "shortDescription": "",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 41
  },
  {
    "id": 4899,
    "name": "Macarons al Pistacchio 90gr",
    "slug": "macarons-al-pistacchio-90g",
    "price": 9.5,
    "regularPrice": 9.5,
    "onSale": false,
    "inStock": false,
    "categorySlug": "dolci-miele-e-marmellate",
    "categoryName": "Dolci, miele e marmellate",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/09/MACARONS-PIST-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/09/MACARONS-PIST-scaled.jpg"
    ],
    "shortDescription": "",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 42
  },
  {
    "id": 4896,
    "name": "Raggi di Limone 180gr",
    "slug": "raggi-di-limone-180gr",
    "price": 7.5,
    "regularPrice": 7.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "dolci-miele-e-marmellate",
    "categoryName": "Dolci, miele e marmellate",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/09/RAGGI-DI-LIMONE-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/09/RAGGI-DI-LIMONE-scaled.jpg"
    ],
    "shortDescription": "",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 43
  },
  {
    "id": 4881,
    "name": "Cantucci al Limone 200gr",
    "slug": "cantucci-al-limone-200gr",
    "price": 7.0,
    "regularPrice": 7.0,
    "onSale": false,
    "inStock": true,
    "categorySlug": "dolci-miele-e-marmellate",
    "categoryName": "Dolci, miele e marmellate",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/09/CANTUCCI-LIM-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/09/CANTUCCI-LIM-scaled.jpg"
    ],
    "shortDescription": "I cantucci al limone sono una variante dei tradizionali cantucci, biscotti secchi, che vengono arricchiti con la scorza e gli aromi del limone, conferendo loro una nota fresca e agrumata.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 44
  },
  {
    "id": 4879,
    "name": "Limoncini 300gr",
    "slug": "limoncini-300gr",
    "price": 7.5,
    "regularPrice": 7.5,
    "onSale": false,
    "inStock": false,
    "categorySlug": "dolci-miele-e-marmellate",
    "categoryName": "Dolci, miele e marmellate",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/09/LIMONCINI-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/09/LIMONCINI-scaled.jpg"
    ],
    "shortDescription": "",
    "description": "Ingredienti:  Farina di Grano Tenero “0”, Zucchero, Uova Pastorizzate, Margarina Vegetale (Olio di Girasole), Grassi Vegetali (Cocco), Glassa (Zucchero, Acqua, Aroma Naturale di Limone).\n\n Può contenere tracce di frutta a guscio e arachidi.",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 45
  },
  {
    "id": 4876,
    "name": "Frollini al Limone 250gr",
    "slug": "frollini-al-limone-250gr",
    "price": 7.0,
    "regularPrice": 7.0,
    "onSale": false,
    "inStock": true,
    "categorySlug": "dolci-miele-e-marmellate",
    "categoryName": "Dolci, miele e marmellate",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/09/FROLLINI-LIM-1-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/09/FROLLINI-LIM-1-scaled.jpg"
    ],
    "shortDescription": "Biscotti friabili e profumati a base di pasta frolla, realizzati l’aggiunta di limone per donare un sapore agrumato.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 46
  },
  {
    "id": 4872,
    "name": "Amaretti Morbidi ai Frutti Misti 250gr",
    "slug": "amaretti-morbidi-ai-frutti-misti-250gr",
    "price": 7.5,
    "regularPrice": 7.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "dolci-miele-e-marmellate",
    "categoryName": "Dolci, miele e marmellate",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/09/AMAR-FRUTTI-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/09/AMAR-FRUTTI-scaled.jpg"
    ],
    "shortDescription": "Amaretti morbidi realizzati con vera polpa di frutta per un’esperienza di gusto autentica e sorprendente. Disponibili in otto varianti: albicocca, pesca, mela, cocco, mirtillo, lampone, fragola e banana.",
    "description": "Ingredienti: Mandorle di Albicocche, Zucchero, Albume d’Uovo, Polpa di Frutta (Albicocca / Banana / Pesca / Mela / Cocco / Mirtillo / Lampone / Fragola), Mandorle, Sciroppo di Glucosio-Fruttosio, Aromi.\n\n Può contenere altra frutta a guscio, latte, soia.",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 47
  },
  {
    "id": 4870,
    "name": "Amaretto Morbido al Pistacchio 250gr",
    "slug": "amaretto-morbido-al-pistacchio-250gr",
    "price": 8.5,
    "regularPrice": 8.5,
    "onSale": false,
    "inStock": false,
    "categorySlug": "dolci-miele-e-marmellate",
    "categoryName": "Dolci, miele e marmellate",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/09/AMAR-PIST-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/09/AMAR-PIST-scaled.jpg"
    ],
    "shortDescription": "Biscotto secco e friabile, preparato con pasta di mandorle, zucchero e albume d’uovo. Una raffinata variante dei classici amaretti, arricchita dal gusto inconfondibile del pistacchio.",
    "description": "Ingredienti: Mandorle di Albicocca, Zucchero, Albume d’Uovo, Mandorle, Pistacchi, Sciroppo di Glucosio-Fruttosio, Pasta di Pistacchio, Aromi.\n\n Può contenere altra frutta a guscio, latte.",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 48
  },
  {
    "id": 4860,
    "name": "Pomodori Secchi alla Contadina 290gr",
    "slug": "pomodori-secchi-alla-contadina-290gr",
    "price": 6.5,
    "regularPrice": 6.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "salse-e-conserve",
    "categoryName": "Salse e Conserve",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/09/prodotti-044-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/09/prodotti-044-scaled.jpg"
    ],
    "shortDescription": "",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 49
  },
  {
    "id": 4857,
    "name": "Peperoncino Guardacielo 290gr",
    "slug": "peperoncino-guardacielo-290gr",
    "price": 6.5,
    "regularPrice": 6.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "salse-e-conserve",
    "categoryName": "Salse e Conserve",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/09/prodotti-046-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/09/prodotti-046-scaled.jpg"
    ],
    "shortDescription": "",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 50
  },
  {
    "id": 4855,
    "name": "Aglio alle Erbe 290gr",
    "slug": "aglio-alle-erbe-290gr",
    "price": 6.5,
    "regularPrice": 6.5,
    "onSale": false,
    "inStock": false,
    "categorySlug": "salse-e-conserve",
    "categoryName": "Salse e Conserve",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/09/prodotti-045-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/09/prodotti-045-scaled.jpg"
    ],
    "shortDescription": "",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 51
  },
  {
    "id": 4844,
    "name": "Oliva Bella di Cerignola Gigante alla Contadina 350gr",
    "slug": "oliva-bella-di-cerignola-gigante-350gr",
    "price": 6.0,
    "regularPrice": 6.0,
    "onSale": false,
    "inStock": false,
    "categorySlug": "salse-e-conserve",
    "categoryName": "Salse e Conserve",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/08/OLIVE-BELLA-DI-CERIGNOLA-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/08/OLIVE-BELLA-DI-CERIGNOLA-scaled.jpg"
    ],
    "shortDescription": "",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 52
  },
  {
    "id": 4842,
    "name": "Fantasia di Olive 350gr",
    "slug": "fantasia-di-olive-350gr",
    "price": 6.0,
    "regularPrice": 6.0,
    "onSale": false,
    "inStock": false,
    "categorySlug": "salse-e-conserve",
    "categoryName": "Salse e Conserve",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/08/FANTASIE-DI-OLIVA-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/08/FANTASIE-DI-OLIVA-scaled.jpg"
    ],
    "shortDescription": "",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 53
  },
  {
    "id": 4825,
    "name": "Crema di Olive Taggiasche 180gr",
    "slug": "crema-di-olive-taggiasche-180gr",
    "price": 7.5,
    "regularPrice": 7.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "salse-e-conserve",
    "categoryName": "Salse e Conserve",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/08/CREMA-OLIVE-TAGGIASCHE-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/08/CREMA-OLIVE-TAGGIASCHE-scaled.jpg"
    ],
    "shortDescription": "Gustosa crema spalmabile preparata con olive Taggiasche, olio extra vergine di oliva ed erbe aromatiche.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 54
  },
  {
    "id": 4816,
    "name": "Crema di Limoncino 500ml",
    "slug": "crema-di-limoncino-500ml",
    "price": 18.9,
    "regularPrice": 18.9,
    "onSale": false,
    "inStock": false,
    "categorySlug": "limoncello-e-liquori",
    "categoryName": "Limoncello e liquori",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/08/prodotti-003-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/08/prodotti-003-scaled.jpg"
    ],
    "shortDescription": "Crema di limoncino prodotta artigianalmente e imbottigliata a Limone sul Garda.\n\n Liquore dolce e cremoso, una variante del classico limoncello a cui vengono aggiunti latte e panna, che le conferiscono una consistenza più densa e un gusto più delicato e avvolgente.\n\n Gradazione alcolica: 17% Vol.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 55
  },
  {
    "id": 4814,
    "name": "Limoncino con Scorza 500ml",
    "slug": "limoncino-con-scorza-500ml",
    "price": 21.9,
    "regularPrice": 21.9,
    "onSale": false,
    "inStock": true,
    "categorySlug": "limoncello-e-liquori",
    "categoryName": "Limoncello e liquori",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/08/prodotti-002-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/08/prodotti-002-scaled.jpg"
    ],
    "shortDescription": "Limoncino tradizionale prodotto artigianalmente e imbottigliato a Limone sul Garda.\n\n Liquore ottenuto dall’infusione in alcool di scorze di limone. Ha un gusto intenso e armonioso; al palato offre una piacevole sensazione di freschezza aromatica. Confezionato con scorze di limone all’interno.\n\n Gradazione alcolica: 28% Vol.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 56
  },
  {
    "id": 4812,
    "name": "Limoncello 500ml",
    "slug": "limoncello-500ml",
    "price": 23.5,
    "regularPrice": 23.5,
    "onSale": false,
    "inStock": false,
    "categorySlug": "limoncello-e-liquori",
    "categoryName": "Limoncello e liquori",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/08/DIPINTA-1-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/08/DIPINTA-1-scaled.jpg"
    ],
    "shortDescription": "Limoncello confezionato in bottiglia di vetro dipinta a mano.\n\n Gradazione alcolica: 28% Vol.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 57
  },
  {
    "id": 4810,
    "name": "Liquore al Melone 500ml",
    "slug": "liquore-al-melone-500ml",
    "price": 20.9,
    "regularPrice": 20.9,
    "onSale": false,
    "inStock": true,
    "categorySlug": "limoncello-e-liquori",
    "categoryName": "Limoncello e liquori",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/08/IL-FARO-MELONE-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/08/IL-FARO-MELONE-scaled.jpg"
    ],
    "shortDescription": "Liquore composto dall’unione del gusto fresco del melone e una cremosa panna di latte.\n\n Gradazione alcolica: 17% Vol.",
    "description": "Ingredienti: Acqua, Zucchero, Sciroppo di Glucosio, Panna, Proteine del Latte, Alcol, Alcolato di Melone, Aromi.",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 58
  },
  {
    "id": 4808,
    "name": "Liquore alla Mandorla 500ml",
    "slug": "liquore-alla-mandorla-500ml",
    "price": 20.9,
    "regularPrice": 20.9,
    "onSale": false,
    "inStock": true,
    "categorySlug": "limoncello-e-liquori",
    "categoryName": "Limoncello e liquori",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/08/IL-FARO-MANDORLA-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/08/IL-FARO-MANDORLA-scaled.jpg"
    ],
    "shortDescription": "Crema di liquore alle mandorle. Può essere gustata da sola o valorizzare cocktail e dessert.\n\n Gradazione alcolica: 17% Vol.",
    "description": "Ingredienti:  Acqua, Zucchero, Sciroppo di Glucosio, Panna, Proteine del Latte, Alcol, Alcolato di Mandorla Dolce, Aromi.",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 59
  },
  {
    "id": 4806,
    "name": "Liquore alla Fragola 500ml",
    "slug": "liquore-alla-fragola-500ml",
    "price": 20.9,
    "regularPrice": 20.9,
    "onSale": false,
    "inStock": false,
    "categorySlug": "limoncello-e-liquori",
    "categoryName": "Limoncello e liquori",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/08/IL-FARO-FRAGOL.A-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/08/IL-FARO-FRAGOL.A-scaled.jpg"
    ],
    "shortDescription": "Liquore composto dall’unione del gusto dolce delle fragole e una cremosa panna di latte. Può essere gustata da sola o valorizzare cocktail e dessert.\n\n Gradazione alcolica: 17% Vol.",
    "description": "Ingredienti: Acqua, Zucchero, Sciroppo di Glucosio, Panna, Proteine di Latte, Alcol, Alcolato di Fragola e Aromi.",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 60
  },
  {
    "id": 4803,
    "name": "Crema di Limoncino Frà Luca Paesaggio 500ml",
    "slug": "crema-di-limoncino-paesaggio-500ml",
    "price": 18.9,
    "regularPrice": 18.9,
    "onSale": false,
    "inStock": true,
    "categorySlug": "limoncello-e-liquori",
    "categoryName": "Limoncello e liquori",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/08/CREMA-PAES-0.50-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/08/CREMA-PAES-0.50-scaled.jpg"
    ],
    "shortDescription": "Crema di limoncino prodotta artigianalmente e imbottigliata a Limone sul Garda.\n\n Liquore dolce e cremoso, una variante del classico limoncello a cui vengono aggiunti latte e panna, che le conferiscono una consistenza più densa e un gusto più delicato e avvolgente.\n\n Gradazione alcolica: 17% Vol.",
    "description": "",
    "brandLine": "Laboratorio Fra' Luca",
    "hasGardaLemon": true,
    "featuredRank": 61
  },
  {
    "id": 4801,
    "name": "Crema di Limoncino Costolata Paesaggio 500ml",
    "slug": "crema-di-limoncino-costolata-paesaggio-500ml",
    "price": 19.9,
    "regularPrice": 19.9,
    "onSale": false,
    "inStock": true,
    "categorySlug": "limoncello-e-liquori",
    "categoryName": "Limoncello e liquori",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/08/CREMA-COST-PAES-1-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/08/CREMA-COST-PAES-1-scaled.jpg"
    ],
    "shortDescription": "Crema di limoncino prodotta artigianalmente e imbottigliata a Limone sul Garda.\n\n Liquore dolce e cremoso, una variante del classico limoncello a cui vengono aggiunti latte e panna, che le conferiscono una consistenza più densa e un gusto più delicato e avvolgente.\n\n Gradazione alcolica: 17% Vol.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 62
  },
  {
    "id": 4798,
    "name": "Crema di Limoncino Frà Luca 200ml",
    "slug": "crema-di-limoncino-fra-luca-200ml",
    "price": 14.9,
    "regularPrice": 14.9,
    "onSale": false,
    "inStock": true,
    "categorySlug": "limoncello-e-liquori",
    "categoryName": "Limoncello e liquori",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/08/CREMA-LIM-FRA-0.20-2-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/08/CREMA-LIM-FRA-0.20-2-scaled.jpg"
    ],
    "shortDescription": "Crema di limoncino prodotta artigianalmente e imbottigliata a Limone sul Garda.\n\n Liquore dolce e cremoso, una variante del classico limoncello a cui vengono aggiunti latte e panna, che le conferiscono una consistenza più densa e un gusto più delicato e avvolgente.\n\n Gradazione alcolica: 17% Vol.",
    "description": "",
    "brandLine": "Laboratorio Fra' Luca",
    "hasGardaLemon": true,
    "featuredRank": 63
  },
  {
    "id": 4792,
    "name": "Limoncino Costolata Frà Luca Paesaggio 1L",
    "slug": "limoncino-costolata-fra-luca-paesaggio-1l",
    "price": 24.9,
    "regularPrice": 24.9,
    "onSale": false,
    "inStock": true,
    "categorySlug": "limoncello-e-liquori",
    "categoryName": "Limoncello e liquori",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/08/LIM-COST-PAES-1L-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/08/LIM-COST-PAES-1L-scaled.jpg"
    ],
    "shortDescription": "Limoncino tradizionale prodotto artigianalmente e imbottigliato a Limone sul Garda.\n\n Liquore ottenuto dall’infusione in alcool di scorze di limone. Ha un gusto intenso e armonioso; al palato offre una piacevole sensazione di freschezza aromatica. Confezionato in bottiglia costolata di vetro.\n\n Gradazione alcolica: 28% Vol.",
    "description": "Ingredienti : Acqua, Alcool, Zucchero, Infuso di Bucce di Limone.\n\n Il prodotto deve essere conservato in un luogo fresco e non deve essere esposto ai raggi solari o nelle vicinanze di fonti di calore.",
    "brandLine": "Laboratorio Fra' Luca",
    "hasGardaLemon": true,
    "featuredRank": 64
  },
  {
    "id": 4790,
    "name": "Limoncino Costolata Frà Luca 500ml",
    "slug": "limoncino-costolata-fra-luca-500ml",
    "price": 19.9,
    "regularPrice": 19.9,
    "onSale": false,
    "inStock": true,
    "categorySlug": "limoncello-e-liquori",
    "categoryName": "Limoncello e liquori",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/08/LIM-COST-FRA-0.50-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/08/LIM-COST-FRA-0.50-scaled.jpg"
    ],
    "shortDescription": "Limoncino tradizionale prodotto artigianalmente e imbottigliato a Limone sul Garda.\n\n Liquore ottenuto dall’infusione in alcool di scorze di limone. Ha un gusto intenso e armonioso; al palato offre una piacevole sensazione di freschezza aromatica. Confezionato in bottiglia costolata di vetro.\n\n Gradazione alcolica: 28% Vol.",
    "description": "Ingredienti : Acqua, Alcool, Zucchero, Infuso di Bucce di Limone.\n\n Il prodotto deve essere conservato in un luogo fresco e non deve essere esposto ai raggi solari o nelle vicinanze di fonti di calore.",
    "brandLine": "Laboratorio Fra' Luca",
    "hasGardaLemon": true,
    "featuredRank": 65
  },
  {
    "id": 4788,
    "name": "Limoncino Frà Luca 200ml",
    "slug": "limoncino-fra-luca-200ml",
    "price": 13.9,
    "regularPrice": 13.9,
    "onSale": false,
    "inStock": true,
    "categorySlug": "limoncello-e-liquori",
    "categoryName": "Limoncello e liquori",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/08/LIM-FRA-0.20-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/08/LIM-FRA-0.20-scaled.jpg"
    ],
    "shortDescription": "Limoncino tradizionale prodotto artigianalmente e imbottigliato a Limone sul Garda.\n\n Liquore ottenuto dall’infusione in alcool di scorze di limone. Ha un gusto intenso e armonioso; al palato offre una piacevole sensazione di freschezza aromatica. Confezionato in bottiglie classiche di vetro.\n\n Gradazione alcolica: 28% Vol.",
    "description": "Ingredienti : Acqua, Alcool, Zucchero, Infuso di Bucce di Limone.\n\n Il prodotto deve essere conservato in un luogo fresco e non deve essere esposto ai raggi solari o nelle vicinanze di fonti di calore.",
    "brandLine": "Laboratorio Fra' Luca",
    "hasGardaLemon": true,
    "featuredRank": 66
  },
  {
    "id": 4781,
    "name": "Foglio d’Ulivo Frà Luca 500gr",
    "slug": "foglio-dulivo-fra-luca-500gr",
    "price": 5.5,
    "regularPrice": 5.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "pasta",
    "categoryName": "Pasta",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/08/FOLGLIE-DULIVO-FRA-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/08/FOLGLIE-DULIVO-FRA-scaled.jpg"
    ],
    "shortDescription": "Specialità italiana riconoscibile per la sua forma unica che ricorda le foglie di olivo. Perfetta con sughi semplici o elaborati, come quelli di pomodoro fresco o frutti di mare, la foglia d’ulivo offre una versatilità culinaria che rende ogni piatto speciale.\n\n Il marchio Fra’ Luca produce o seleziona il meglio delle produzioni artigianali locali e italiane, rendendosi promotore di tutte le eccellenze territoriale.",
    "description": "Ingredienti:  Semola di Grano Duro, Acqua, Spinaci.",
    "brandLine": "Laboratorio Fra' Luca",
    "hasGardaLemon": false,
    "featuredRank": 67
  },
  {
    "id": 4779,
    "name": "Tagliolini Tricolore Frà Luca 250gr",
    "slug": "tagliolini-tricolore-fra-luca-250gr",
    "price": 5.5,
    "regularPrice": 5.5,
    "onSale": false,
    "inStock": false,
    "categorySlug": "pasta",
    "categoryName": "Pasta",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/08/TAGLIAT-TRICOLORE-FRA-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/08/TAGLIAT-TRICOLORE-FRA-scaled.jpg"
    ],
    "shortDescription": "Una variante sfiziosa dei classici tagliolini all’uovo, preparati con pasta di semola di grano duro, pomodori e spinaci.\n\n Il marchio Fra’ Luca produce o seleziona il meglio delle produzioni artigianali locali e italiane, rendendosi promotore di tutte le eccellenze territoriali.",
    "description": "",
    "brandLine": "Laboratorio Fra' Luca",
    "hasGardaLemon": false,
    "featuredRank": 68
  },
  {
    "id": 4777,
    "name": "Linguine al Limone Frà Luca 250gr",
    "slug": "linguine-al-limone-fra-luca-250gr",
    "price": 5.5,
    "regularPrice": 5.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "pasta",
    "categoryName": "Pasta",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/08/LINGUINE-LIM-FRA-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/08/LINGUINE-LIM-FRA-scaled.jpg"
    ],
    "shortDescription": "Linguine dal gusto unico all’essenza di limone, trafilate in bronzo, 250 g di pasta. La nota delicata di limone rende questa pasta ottima da cucinare con pesce o verdure, ma anche semplicemente in bianco, secondo la più antica tradizione italiana, con olio e Parmigiano.\n\n Il marchio Frà Luca produce o seleziona il meglio delle produzioni artigianali locali e italiane, rendendosi promotore di tutte le eccellenze territoriali.",
    "description": "Ingredienti:  Semola di Grano Duro, Acqua, Limone, Aroma.",
    "brandLine": "Laboratorio Fra' Luca",
    "hasGardaLemon": true,
    "featuredRank": 69
  },
  {
    "id": 4775,
    "name": "Pianta di Limone",
    "slug": "pianta-di-limone",
    "price": 10.5,
    "regularPrice": 10.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "la-nostra-profumeria",
    "categoryName": "Profumeria, Skincare",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/08/PIANTA-LIM-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/08/PIANTA-LIM-scaled.jpg"
    ],
    "shortDescription": "Piantina di Limone in latta coltivazione indoors.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 70
  },
  {
    "id": 4773,
    "name": "Profumatore d’Ambiente al Limone 250ml",
    "slug": "profumatore-dambiente-al-limone-250ml-2",
    "price": 21.5,
    "regularPrice": 21.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "la-nostra-profumeria",
    "categoryName": "Profumeria, Skincare",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/08/PROFUMATORE-2-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/08/PROFUMATORE-2-scaled.jpg"
    ],
    "shortDescription": "",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 71
  },
  {
    "id": 4771,
    "name": "Doccia Schiuma al Limone 200ml",
    "slug": "doccia-schiuma-al-limone-200ml",
    "price": 12.5,
    "regularPrice": 12.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "la-nostra-profumeria",
    "categoryName": "Profumeria, Skincare",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/08/DOCCIASCHIUMA-LIMONE-SUL-GARDA-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/08/DOCCIASCHIUMA-LIMONE-SUL-GARDA-scaled.jpg"
    ],
    "shortDescription": "Doccia schiuma dalle note agrumate. Formulato con Estratto di Limone  Olio di Oliva per pulire delicatamente la pelle lasciandola fresa e profumata. Ideale per l’igiene quotidiana e dopo l’attività sportiva.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 72
  },
  {
    "id": 4769,
    "name": "Crema Corpo al Limone 200ml",
    "slug": "crema-corpo-al-limone-200ml",
    "price": 20.5,
    "regularPrice": 20.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "la-nostra-profumeria",
    "categoryName": "Profumeria, Skincare",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/08/CREMA-CORPO-LIMONE-SUL-GARDA-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/08/CREMA-CORPO-LIMONE-SUL-GARDA-scaled.jpg"
    ],
    "shortDescription": "Crema corpo dalle piacevoli note agrumate formulata con Estratto di Limone, Olio di Oliva, Olio di Argan e Burro di Karité, per una pelle morbida e idratata.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 73
  },
  {
    "id": 4767,
    "name": "Crema Mani al Limone 30ml",
    "slug": "crema-mani-al-limone-30ml",
    "price": 3.9,
    "regularPrice": 3.9,
    "onSale": false,
    "inStock": true,
    "categorySlug": "la-nostra-profumeria",
    "categoryName": "Profumeria, Skincare",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/08/IMG_8326.png",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/08/IMG_8326.png"
    ],
    "shortDescription": "Crema ricca di sostanze idratanti ed emollienti per proteggere le mani da ogni tipo di stress. Aiuta a prevenire la disidratazione e mantenere la naturale elasticità della pelle.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 74
  },
  {
    "id": 4765,
    "name": "Sapone all’Olio di Oliva 200gr",
    "slug": "sapone-allolio-di-oliva-200gr",
    "price": 6.5,
    "regularPrice": 6.5,
    "onSale": false,
    "inStock": false,
    "categorySlug": "la-nostra-profumeria",
    "categoryName": "Profumeria, Skincare",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/08/ALCHIMIA-SAP-OLIVO-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/08/ALCHIMIA-SAP-OLIVO-scaled.jpg"
    ],
    "shortDescription": "Sapone solido a base vegetale per una perfetta detersione quotidiana.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 75
  },
  {
    "id": 4763,
    "name": "Sapone Liquido all’Olio di Oliva 500ml",
    "slug": "sapone-liquido-allolio-di-oliva-500ml",
    "price": 10.5,
    "regularPrice": 10.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "la-nostra-profumeria",
    "categoryName": "Profumeria, Skincare",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/08/ALCHIMIA-SAP-LIQUIDO-OLIVO-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/08/ALCHIMIA-SAP-LIQUIDO-OLIVO-scaled.jpg"
    ],
    "shortDescription": "Detergente con tensioattivi di origine vegetale e ingredienti che lo rendono delicato sulla pelle. Adatto a tutti i tipi di pelle.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 76
  },
  {
    "id": 4761,
    "name": "Latte Corpo all’Olio di Oliva 300ml",
    "slug": "latte-corpo-allolio-di-oliva-300ml",
    "price": 12.5,
    "regularPrice": 12.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "la-nostra-profumeria",
    "categoryName": "Profumeria, Skincare",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/08/ALCHIMIA-CREMA-OLIVO-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/08/ALCHIMIA-CREMA-OLIVO-scaled.jpg"
    ],
    "shortDescription": "Leggero latte corpo che lascia la pelle delicatamente profumata ed idratata.\n\n La sua formulazione con olio di mandorle dolci ed estratto di fiori di Calendula nutre e rende la pelle setosa e morbida.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 77
  },
  {
    "id": 4759,
    "name": "Sapone al Limone 200gr",
    "slug": "sapone-al-limone-200gr",
    "price": 6.5,
    "regularPrice": 6.5,
    "onSale": false,
    "inStock": false,
    "categorySlug": "la-nostra-profumeria",
    "categoryName": "Profumeria, Skincare",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/08/ALCHIMIA-SAP-LIM-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/08/ALCHIMIA-SAP-LIM-scaled.jpg"
    ],
    "shortDescription": "Sapone Solido a base vegetale per una perfetta detersione quotidiana.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 78
  },
  {
    "id": 4757,
    "name": "Sapone Liquido al Limone 500ml",
    "slug": "sapone-liquido-al-limone-500ml-2",
    "price": 10.5,
    "regularPrice": 10.5,
    "onSale": false,
    "inStock": false,
    "categorySlug": "la-nostra-profumeria",
    "categoryName": "Profumeria, Skincare",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/08/ALCHIMIA-SAP-LIQUIDO-LIM-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/08/ALCHIMIA-SAP-LIQUIDO-LIM-scaled.jpg"
    ],
    "shortDescription": "Detergente con tensioattivi di origine vegetale e ingredienti che lo rendono delicato sulla pelle. Adatto a tutti i tipi di pelle.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 79
  },
  {
    "id": 4755,
    "name": "Latte Corpo al Limone 300ml",
    "slug": "latte-corpo-al-limone-300gr",
    "price": 12.5,
    "regularPrice": 12.5,
    "onSale": false,
    "inStock": false,
    "categorySlug": "la-nostra-profumeria",
    "categoryName": "Profumeria, Skincare",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/08/ALCHIMIA-CREMA-LIM-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/08/ALCHIMIA-CREMA-LIM-scaled.jpg"
    ],
    "shortDescription": "Leggero latte corpo che lascia la pelle delicatamente profumata ed idratata.\n\n La sua formulazione con olio di mandorle dolci ed estratto di fiori di Calendula nutre e rende la pelle setosa e morbida.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 80
  },
  {
    "id": 4753,
    "name": "Bagnodoccia al Limone 500ml",
    "slug": "bagnodoccia-al-limone-500ml",
    "price": 10.5,
    "regularPrice": 10.5,
    "onSale": false,
    "inStock": false,
    "categorySlug": "la-nostra-profumeria",
    "categoryName": "Profumeria, Skincare",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/08/ALCHIMIA-DOCCIA-LIM-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/08/ALCHIMIA-DOCCIA-LIM-scaled.jpg"
    ],
    "shortDescription": "Detergente profumato per la cura quotidiana di tutto il corpo.\n\n Questo bagnodoccia, arricchito con estratti naturali di aloe e lavanda, lascia la pelle nutrita e profumata grazie alla sua fragranza intensa e piacevole.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 81
  },
  {
    "id": 4751,
    "name": "Scrub Corpo al Limone 200ml",
    "slug": "scrub-corpo-al-limone-200ml",
    "price": 13.5,
    "regularPrice": 13.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "la-nostra-profumeria",
    "categoryName": "Profumeria, Skincare",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/08/SCRUB-LIM-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/08/SCRUB-LIM-scaled.jpg"
    ],
    "shortDescription": "Scrub Corpo Levigante al Limone. \n\n Un vero trattamento di bellezza per prendersi cura della pelle di tutto il corpo. Questo scrub levigante sfrutta i semi naturali di olivo e di noce per pulire a fondo la pelle lasciarla morbida e pronta per l’applicazione della crema corpo.\n\n Per ottenere il miglior beneficio, se ne consiglia l’uso due volte a settimana.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 82
  },
  {
    "id": 4744,
    "name": "Crema Viso Antiage all’Olio Extravergine di Oliva 50ml",
    "slug": "crema-viso-antiage-allolio-extravergine-di-oliva-50ml",
    "price": 17.5,
    "regularPrice": 17.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "la-nostra-profumeria",
    "categoryName": "Profumeria, Skincare",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/08/CREMA-VISO-ANTIAGE-OLIVO-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/08/CREMA-VISO-ANTIAGE-OLIVO-scaled.jpg"
    ],
    "shortDescription": "Coadiuvante nel prevenire l’insorgenza delle rughe e rassodare i rilassamenti cutanei.\n\n Efficace combinazione di Olio Extravergine di Oliva e di Ginseng, Lipovitamine (A ed E) e Burro di Karité, che permettono di ottenere i tratti del volto più distesi ed una pelle più elastica.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 83
  },
  {
    "id": 4742,
    "name": "Crema Viso Idratante all’Olio Extravergine di Oliva 50ml",
    "slug": "crema-viso-idratante-allolio-extravergine-di-oliva-50ml",
    "price": 17.5,
    "regularPrice": 17.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "la-nostra-profumeria",
    "categoryName": "Profumeria, Skincare",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/08/CREMA-VISO-IDRAT-OLIVO-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/08/CREMA-VISO-IDRAT-OLIVO-scaled.jpg"
    ],
    "shortDescription": "Idrata in profondità, lasciando la pelle elastica e vellutata.\n\n Con estratto di Foglie di Ulivo, Fattore Idratante Cutaneo e Olio Extravergine di Oliva, è adatta per tutti i tipi di pelle ed ottima per base trucco.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 84
  },
  {
    "id": 4739,
    "name": "Sapone Liquido all’Olio Extravergine di Oliva 250ml",
    "slug": "sapone-liquido-allolio-extravergine-di-oliva-250ml",
    "price": 7.5,
    "regularPrice": 7.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "la-nostra-profumeria",
    "categoryName": "Profumeria, Skincare",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/08/SAP-LIQUIDO-OLIVO-1-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/08/SAP-LIQUIDO-OLIVO-1-scaled.jpg"
    ],
    "shortDescription": "",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 85
  },
  {
    "id": 4737,
    "name": "Crema Fluida Corpo all’Olio Extravergine di Oliva",
    "slug": "crema-fluida-corpo-allolio-extravergine-di-oliva",
    "price": 9.5,
    "regularPrice": 9.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "la-nostra-profumeria",
    "categoryName": "Profumeria, Skincare",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/08/CREMA-CORPO-OLIVO-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/08/CREMA-CORPO-OLIVO-scaled.jpg"
    ],
    "shortDescription": "Piacevolissima emulsione da usare dopo il bagno e ogni volta che si vuole idratare a fondo la pelle. Emolliente ma non untuosa, ammorbidisce adeguatamente l’epidermide affinando la texture.\n\n Contiene Olio Extravergine di Oliva, Olio di Mandorle Dolci e Miele.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 86
  },
  {
    "id": 4734,
    "name": "Shampoo Delicato all’Olio Extravergine di Oliva 250ml",
    "slug": "shampoo-delicato-allolio-extravergine-di-oliva-250ml",
    "price": 7.5,
    "regularPrice": 7.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "la-nostra-profumeria",
    "categoryName": "Profumeria, Skincare",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/08/SHAMPO-OLIVO-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/08/SHAMPO-OLIVO-scaled.jpg"
    ],
    "shortDescription": "Deterge delicatamente, tonificando la pelle grazie alla presenza dell’Olio Extravergine di Oliva. Formulato inoltre per rispettare la struttura del capello; contiene Estratto di Aloe che dona volume e morbidezza.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 87
  },
  {
    "id": 4731,
    "name": "Crema Mani all’Olio Extravergine di Oliva 75ml",
    "slug": "crema-mani-allolio-extravergine-di-oliva",
    "price": 6.5,
    "regularPrice": 6.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "la-nostra-profumeria",
    "categoryName": "Profumeria, Skincare",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/08/CREMA-MANI-OLIVO-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/08/CREMA-MANI-OLIVO-scaled.jpg"
    ],
    "shortDescription": "Un prodotto specifico che risulta protettivo per la presenza di Allantoina ed al tempo spesso emolliente grazie all’Olio Extravergine di Oliva.\n\n Dopo l’applicazione quotidiana del prodotto, le mani risulteranno subito più morbide e lisce.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 88
  },
  {
    "id": 4486,
    "name": "Liquore al Caffè 500ml",
    "slug": "liquore-al-caffe-500ml",
    "price": 20.9,
    "regularPrice": 20.9,
    "onSale": false,
    "inStock": true,
    "categorySlug": "limoncello-e-liquori",
    "categoryName": "Limoncello e liquori",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/07/IL-FARO-CAFFE-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/07/IL-FARO-CAFFE-scaled.jpg"
    ],
    "shortDescription": "Liquore composto dall’unione di intenso caffè tostato e una cremosa panna di latte. Può essere gustata da sola o valorizzare cocktail e dessert.\n\n Gradazione alcolica: 17% Vol.",
    "description": "Ingredienti: Acqua, Zucchero, Sciroppo di Glucosio, Panna, Proteine del Latte, Alcol, Alcolato di Caffè, Aromi.",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 89
  },
  {
    "id": 4483,
    "name": "Peperoncino Piccante Tritato 180gr",
    "slug": "peperoncino-piccante-tritato-180g",
    "price": 7.5,
    "regularPrice": 7.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "salse-e-conserve",
    "categoryName": "Salse e Conserve",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/07/PEPRONC-TRITATO-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/07/PEPRONC-TRITATO-scaled.jpg"
    ],
    "shortDescription": "Peperoncino piccante tritato sott’olio.\n\n Condimento ottenuto da peperoncini freschi o secchi sminuzzati. Aggiunge un tocco di calore intenso ai piatti, ideale per insaporire pasta, salse, carni e pizze.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 90
  },
  {
    "id": 4481,
    "name": "Aceto Balsamico Bianco 500ml",
    "slug": "aceto-balsamico-bianco-500ml",
    "price": 11.9,
    "regularPrice": 11.9,
    "onSale": false,
    "inStock": true,
    "categorySlug": "olio-e-aceto",
    "categoryName": "Olio e Aceto",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/07/BALSAMICO-BIANCO-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/07/BALSAMICO-BIANCO-scaled.jpg"
    ],
    "shortDescription": "",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 91
  },
  {
    "id": 4478,
    "name": "Condimento Balsamico al “Limoncello” 250ml",
    "slug": "condimento-balsamico-al-limoncello-250g",
    "price": 13.9,
    "regularPrice": 13.9,
    "onSale": false,
    "inStock": true,
    "categorySlug": "olio-e-aceto",
    "categoryName": "Olio e Aceto",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/07/BALSAMICO-LIM-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/07/BALSAMICO-LIM-scaled.jpg"
    ],
    "shortDescription": "Condimento Balsamico Analcolico al Limoncello.\n\n Perfetto per creare freschi cocktail e piatti delicati e gustosi. Anche consigliato come condimento per grigliate di pesce, tartare, ostriche, insalate estive e frutta.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 92
  },
  {
    "id": 4452,
    "name": "Condimento al Tartufo Nero 150ml",
    "slug": "latta-olio-tartufo-nero-150g",
    "price": 8.5,
    "regularPrice": 8.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "olio-e-aceto",
    "categoryName": "Olio e Aceto",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/07/LATTA-TARTUFO-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/07/LATTA-TARTUFO-scaled.jpg"
    ],
    "shortDescription": "",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 93
  },
  {
    "id": 4447,
    "name": "Confetti al Limone e Arancia 200gr",
    "slug": "confetti-al-limone-e-arancia-250g",
    "price": 6.0,
    "regularPrice": 6.0,
    "onSale": false,
    "inStock": true,
    "categorySlug": "dolci-miele-e-marmellate",
    "categoryName": "Dolci, miele e marmellate",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/07/GOCCE-CONF-LIM-ARANC-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/07/GOCCE-CONF-LIM-ARANC-scaled.jpg"
    ],
    "shortDescription": "",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 94
  },
  {
    "id": 4445,
    "name": "Confetti al Pistacchio 200gr",
    "slug": "confetti-al-pistacchio-250g",
    "price": 6.0,
    "regularPrice": 6.0,
    "onSale": false,
    "inStock": true,
    "categorySlug": "dolci-miele-e-marmellate",
    "categoryName": "Dolci, miele e marmellate",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/07/GOCCE-CONF-PIST-3-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/07/GOCCE-CONF-PIST-3-scaled.jpg"
    ],
    "shortDescription": "",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 95
  },
  {
    "id": 4430,
    "name": "Marmellata di Arance Amare Frà Luca 210gr",
    "slug": "marmellata-di-arance-amare-fra-luca-210g",
    "price": 7.5,
    "regularPrice": 7.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "dolci-miele-e-marmellate",
    "categoryName": "Dolci, miele e marmellate",
    "image": "https://www.elbotegher.com/wp-content/uploads/2025/07/MARM-ARANCE-AMARE-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2025/07/MARM-ARANCE-AMARE-scaled.jpg"
    ],
    "shortDescription": "Prodotto e confezionato a Limone sul Garda, nel laboratorio Frà Luca, utilizzando materie prime di altissima qualità. Ideale a colazione o in abbinamento ai formaggi.\n\n Il marchio Frà Luca nasce per valorizzare le eccellenze artigianali locali e italiane, producendo o selezionando con cura il meglio delle tradizioni gastronomiche del territorio.",
    "description": "Ingredienti: Arance Amare, Zucchero, Pectina, Succo di Limone.\n\n Il barattolo aperto deve essere conservato in frigorifero e consumato entro 7 giorni.",
    "brandLine": "Laboratorio Fra' Luca",
    "hasGardaLemon": true,
    "featuredRank": 96
  },
  {
    "id": 3853,
    "name": "Stick Labbra al Limone e Olio Extravergine di oliva 6,5ml",
    "slug": "stick-labbra-al-limone-57ml",
    "price": 6.0,
    "regularPrice": 6.0,
    "onSale": false,
    "inStock": true,
    "categorySlug": "la-nostra-profumeria",
    "categoryName": "Profumeria, Skincare",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/11/STICK-LABBRA.jpeg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/11/STICK-LABBRA.jpeg"
    ],
    "shortDescription": "Stick Labbra al Limone Bio.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 97
  },
  {
    "id": 3852,
    "name": "Sugo con Tartufo Nero 180gr",
    "slug": "sugo-con-tartufo-nero-180g",
    "price": 7.0,
    "regularPrice": 7.0,
    "onSale": false,
    "inStock": true,
    "categorySlug": "salse-e-conserve",
    "categoryName": "Salse e Conserve",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/11/SUGO-TARTUFO-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/11/SUGO-TARTUFO-scaled.jpg"
    ],
    "shortDescription": "Condimento al tartufo nero, che può essere utilizzato per arricchire piatti di pasta o risotti.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 98
  },
  {
    "id": 3850,
    "name": "Sugo Tartufo e Porcini 180gr",
    "slug": "sugo-tartufo-e-porcini-180g",
    "price": 7.0,
    "regularPrice": 7.0,
    "onSale": false,
    "inStock": true,
    "categorySlug": "salse-e-conserve",
    "categoryName": "Salse e Conserve",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/11/SUGO-TARTUFO-E-PORCINI-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/11/SUGO-TARTUFO-E-PORCINI-scaled.jpg"
    ],
    "shortDescription": "Condimento al tartufo e funghi, che può essere utilizzato per arricchire piatti di pasta o risotti.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 99
  },
  {
    "id": 3849,
    "name": "Pesto alla Genovese con Tartufo e Parmigiano 180gr",
    "slug": "sugo-tartufo-e-parmigiano-reggiano-180g",
    "price": 7.0,
    "regularPrice": 7.0,
    "onSale": false,
    "inStock": true,
    "categorySlug": "salse-e-conserve",
    "categoryName": "Salse e Conserve",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/11/SUGO-TARTUFO-E-PESTO-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/11/SUGO-TARTUFO-E-PESTO-scaled.jpg"
    ],
    "shortDescription": "Pesto alla genovese con Tartufo e Parmigiano Reggiano, ottimo condimento per paste.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 100
  },
  {
    "id": 3687,
    "name": "Pianta di Arancia",
    "slug": "pianta-di-arancia",
    "price": 10.5,
    "regularPrice": 10.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "la-nostra-profumeria",
    "categoryName": "Profumeria, Skincare",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/11/PIANTA-ARANC-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/11/PIANTA-ARANC-scaled.jpg"
    ],
    "shortDescription": "Piantina di Arancia in latta coltivazione indoors.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 101
  },
  {
    "id": 3636,
    "name": "Condimento al Limone 150ml",
    "slug": "latta-olio-al-limone-150ml",
    "price": 7.5,
    "regularPrice": 7.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "olio-e-aceto",
    "categoryName": "Olio e Aceto",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/10/LATTA-LIM-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/10/LATTA-LIM-scaled.jpg"
    ],
    "shortDescription": "",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 102
  },
  {
    "id": 3634,
    "name": "Condimento al Peperoncino 150ml",
    "slug": "latta-olio-bruschetta-150ml",
    "price": 7.5,
    "regularPrice": 7.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "olio-e-aceto",
    "categoryName": "Olio e Aceto",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/10/LATTA-PEPERONCINO-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/10/LATTA-PEPERONCINO-scaled.jpg"
    ],
    "shortDescription": "",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 103
  },
  {
    "id": 3632,
    "name": "Aceto Balsamico Dolce Rosè 500ml",
    "slug": "aceto-balsamico-dolce-rose-500ml",
    "price": 11.9,
    "regularPrice": 11.9,
    "onSale": false,
    "inStock": true,
    "categorySlug": "olio-e-aceto",
    "categoryName": "Olio e Aceto",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/10/ACETO-ROSE-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/10/ACETO-ROSE-scaled.jpg"
    ],
    "shortDescription": "",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 104
  },
  {
    "id": 3628,
    "name": "Caramelle Gelee al Limone 150gr",
    "slug": "caramelle-gele-al-limone-150g",
    "price": 6.0,
    "regularPrice": 6.0,
    "onSale": false,
    "inStock": true,
    "categorySlug": "dolci-miele-e-marmellate",
    "categoryName": "Dolci, miele e marmellate",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/10/GELEE-LIM-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/10/GELEE-LIM-scaled.jpg"
    ],
    "shortDescription": "Caramelle morbide al limone ricoperte di zucchero.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 105
  },
  {
    "id": 3577,
    "name": "Marmellata di Limoni 330gr",
    "slug": "marmellata-di-limoni-330g",
    "price": 8.5,
    "regularPrice": 8.5,
    "onSale": false,
    "inStock": false,
    "categorySlug": "dolci-miele-e-marmellate",
    "categoryName": "Dolci, miele e marmellate",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/10/COPPOLETTA-MARM-LIM-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/10/COPPOLETTA-MARM-LIM-scaled.jpg"
    ],
    "shortDescription": "",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 106
  },
  {
    "id": 3575,
    "name": "Crema di Limoncello Spalmabile 220gr",
    "slug": "crema-di-limoncello-spalmabile-220g",
    "price": 10.5,
    "regularPrice": 10.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "dolci-miele-e-marmellate",
    "categoryName": "Dolci, miele e marmellate",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/10/CREMA-LIMONCELLO-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/10/CREMA-LIMONCELLO-scaled.jpg"
    ],
    "shortDescription": "Crema al limoncello, buona da spalmare su pane, fette biscottate, crepes e pancakes per una colazione o una merenda golosa.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 107
  },
  {
    "id": 3528,
    "name": "Miele Multiflora Italiano 500gr",
    "slug": "miele-multiflora-italiano-500g",
    "price": 14.5,
    "regularPrice": 14.5,
    "onSale": false,
    "inStock": false,
    "categorySlug": "dolci-miele-e-marmellate",
    "categoryName": "Dolci, miele e marmellate",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/10/MIELE-MULTIFLORA-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/10/MIELE-MULTIFLORA-scaled.jpg"
    ],
    "shortDescription": "Miele multiflora italiano. Prodotto Km0 dal Monte Baldo con proprietà naturali.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 108
  },
  {
    "id": 3493,
    "name": "Caramelle Bon Bon al Limone e Arancia 200gr",
    "slug": "caramelle-arancia-limone-bon-bon",
    "price": 6.0,
    "regularPrice": 6.0,
    "onSale": false,
    "inStock": true,
    "categorySlug": "dolci-miele-e-marmellate",
    "categoryName": "Dolci, miele e marmellate",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/10/BON-BON-ARANCIA-LIM-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/10/BON-BON-ARANCIA-LIM-scaled.jpg"
    ],
    "shortDescription": "Caramelle al Limone e Arancia Frizzanti dall’iconica forma sferica, si sciolgono lentamente in bocca esaltando al massimo il sapore intenso degli agrumi.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 109
  },
  {
    "id": 3444,
    "name": "Succo di Limone 1l",
    "slug": "succo-di-limone-1l",
    "price": 6.5,
    "regularPrice": 6.5,
    "onSale": false,
    "inStock": false,
    "categorySlug": "dolci-miele-e-marmellate",
    "categoryName": "Dolci, miele e marmellate",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/10/NATURERA-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/10/NATURERA-scaled.jpg"
    ],
    "shortDescription": "Il succo di limone Naturera è un prodotto fresco e genuino, ottenuto da limoni selezionati con cura e coltivati biologicamente. Offre una ricca presenza di vitamina C, rendendolo una scelta salutare per il tuo benessere.\n\n Può essere utilizzato per condire insalate, marinare carne o pesce, preparare bevande rinfrescanti o semplicemente per aromatizzare i tuoi piatti preferiti.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 110
  },
  {
    "id": 3430,
    "name": "Battuto di Olive Taggiasche 180gr",
    "slug": "battuto-di-olive-taggiasche-180g",
    "price": 8.5,
    "regularPrice": 8.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "salse-e-conserve",
    "categoryName": "Salse e Conserve",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/10/BATTUTO-OLIVE-TAGGIASCHE-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/10/BATTUTO-OLIVE-TAGGIASCHE-scaled.jpg"
    ],
    "shortDescription": "Realizzato con olive macinate grossolanamente, con l’aggiunta di pomodori secchi e capperi. Perfetto per golose bruschette, ma anche per condire gustosi piatti di pasta.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 111
  },
  {
    "id": 3428,
    "name": "Crema di Olive Verdi 180gr",
    "slug": "crema-di-olive-verdi-180g",
    "price": 7.5,
    "regularPrice": 7.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "salse-e-conserve",
    "categoryName": "Salse e Conserve",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/10/CREMA-OLIVE-VERDI-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/10/CREMA-OLIVE-VERDI-scaled.jpg"
    ],
    "shortDescription": "Gustosa crema spalmabile preparata con olive verdi e olio extra vergine di oliva.",
    "description": "Ingredienti:  Olive Verdi Denocciolate, Olio Extra Vergine d’Oliva, Sale, Acido Citrico.",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 112
  },
  {
    "id": 3418,
    "name": "Olio Evo Bruschetta al Pomodoro Costolata 250ml",
    "slug": "olio-extra-vergine-doliva-bruschetta-al-pomodoro-250ml",
    "price": 12.9,
    "regularPrice": 12.9,
    "onSale": false,
    "inStock": true,
    "categorySlug": "olio-e-aceto",
    "categoryName": "Olio e Aceto",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/10/COST-BRUSCHETTA-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/10/COST-BRUSCHETTA-scaled.jpg"
    ],
    "shortDescription": "",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 113
  },
  {
    "id": 3416,
    "name": "Olio Evo con Aglio Olio e Peperoncino Costolata 250ml",
    "slug": "olio-extra-vergine-doliva-con-aglio-olio-e-peperoncino-250ml",
    "price": 12.9,
    "regularPrice": 12.9,
    "onSale": false,
    "inStock": true,
    "categorySlug": "olio-e-aceto",
    "categoryName": "Olio e Aceto",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/10/COST-AOP-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/10/COST-AOP-scaled.jpg"
    ],
    "shortDescription": "",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 114
  },
  {
    "id": 3414,
    "name": "Olio Evo con Limone Costolata 500ml",
    "slug": "olio-extra-vergine-doliva-con-limone-500ml",
    "price": 17.9,
    "regularPrice": 17.9,
    "onSale": false,
    "inStock": true,
    "categorySlug": "olio-e-aceto",
    "categoryName": "Olio e Aceto",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/10/COST-LIM-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/10/COST-LIM-scaled.jpg"
    ],
    "shortDescription": "",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 115
  },
  {
    "id": 3412,
    "name": "Olio Evo con Tartufo Nero Costolata 250ml",
    "slug": "olio-extra-vergine-doliva-con-tartufo-nero-250ml",
    "price": 13.9,
    "regularPrice": 13.9,
    "onSale": false,
    "inStock": true,
    "categorySlug": "olio-e-aceto",
    "categoryName": "Olio e Aceto",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/10/COST-TARTUFO-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/10/COST-TARTUFO-scaled.jpg"
    ],
    "shortDescription": "",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 116
  },
  {
    "id": 3166,
    "name": "Limoncino con Scorza Frà Luca 500ml",
    "slug": "limoncino-con-scorza-fra-luca-0-5cl",
    "price": 21.9,
    "regularPrice": 21.9,
    "onSale": false,
    "inStock": true,
    "categorySlug": "limoncello-e-liquori",
    "categoryName": "Limoncello e liquori",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/09/SCORZ-LIM-FRA-0.5-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/09/SCORZ-LIM-FRA-0.5-scaled.jpg"
    ],
    "shortDescription": "Limoncino tradizionale prodotto artigianalmente e imbottigliato a Limone sul Garda.\n\n Liquore ottenuto dall’infusione in alcool di scorze di limone. Ha un gusto intenso e armonioso; al palato offre una piacevole sensazione di freschezza aromatica. Confezionato con scorze di limone all’interno.\n\n Gradazione alcolica: 28% Vol.",
    "description": "",
    "brandLine": "Laboratorio Fra' Luca",
    "hasGardaLemon": true,
    "featuredRank": 117
  },
  {
    "id": 3160,
    "name": "12x Limonata Artigianale Fra Luca 275ml",
    "slug": "limonata-artigianale-fra-luca-275ml",
    "price": 48.0,
    "regularPrice": 48.0,
    "onSale": false,
    "inStock": true,
    "categorySlug": "dolci-miele-e-marmellate",
    "categoryName": "Dolci, miele e marmellate",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/09/LIMONATA-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/09/LIMONATA-scaled.jpg"
    ],
    "shortDescription": "Venduto in confezioni da 12 bottiglie.\n\n Dissetante limonata ottenuta mediante spremitura a mano di limoni. Prodotta nel nostro Laboratorio Frà Luca secondo la ricetta tradizionale.",
    "description": "Ingredienti: Succo di Limone (18%), Zucchero, Acido Citrico\n\n La bottiglia aperta deve essere conservata in frigorifero e consumato entro 7 giorni.",
    "brandLine": "Laboratorio Fra' Luca",
    "hasGardaLemon": true,
    "featuredRank": 118
  },
  {
    "id": 3158,
    "name": "Limoncino Frà Luca Paesaggio 500ml",
    "slug": "limoncino-fra-luca-paesaggio-05cl",
    "price": 18.9,
    "regularPrice": 18.9,
    "onSale": false,
    "inStock": true,
    "categorySlug": "limoncello-e-liquori",
    "categoryName": "Limoncello e liquori",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/09/LIM-PAES-0.50-1-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/09/LIM-PAES-0.50-1-scaled.jpg"
    ],
    "shortDescription": "Limoncino tradizionale prodotto artigianalmente e imbottigliato a Limone sul Garda.\n\n Liquore ottenuto dall’infusione in alcool di scorze di limone. Ha un gusto intenso e armonioso; al palato offre una piacevole sensazione di freschezza aromatica. Confezionato in bottiglie classiche di vetro.\n\n Gradazione alcolica: 28% Vol.",
    "description": "Ingredienti : Acqua, Alcool, Zucchero, Infuso di Bucce di Limone.\n\n Il prodotto deve essere conservato in un luogo fresco e non deve essere esposto ai raggi solari o nelle vicinanze di fonti di calore.",
    "brandLine": "Laboratorio Fra' Luca",
    "hasGardaLemon": true,
    "featuredRank": 119
  },
  {
    "id": 3156,
    "name": "Limoncino Frà Luca Paesaggio 200ml",
    "slug": "limoncino-fra-luca-paesaggio-02cl",
    "price": 13.9,
    "regularPrice": 13.9,
    "onSale": false,
    "inStock": true,
    "categorySlug": "limoncello-e-liquori",
    "categoryName": "Limoncello e liquori",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/09/LIM-PAES-0.20-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/09/LIM-PAES-0.20-scaled.jpg"
    ],
    "shortDescription": "Limoncino tradizionale prodotto artigianalmente e imbottigliato a Limone sul Garda.\n\n Liquore ottenuto dall’infusione in alcool di scorze di limone. Ha un gusto intenso e armonioso; al palato offre una piacevole sensazione di freschezza aromatica. Confezionato in bottiglie classiche di vetro.\n\n Gradazione alcolica: 28% Vol.",
    "description": "Ingredienti : Acqua, Alcool, Zucchero, Infuso di Bucce di Limone.\n\n Il prodotto deve essere conservato in un luogo fresco e non deve essere esposto ai raggi solari o nelle vicinanze di fonti di calore.",
    "brandLine": "Laboratorio Fra' Luca",
    "hasGardaLemon": true,
    "featuredRank": 120
  },
  {
    "id": 3154,
    "name": "Limoncino al Peperoncino Frà Luca Paesaggio 500ml",
    "slug": "limoncino-al-peperoncino-fra-luca-05cl",
    "price": 22.9,
    "regularPrice": 22.9,
    "onSale": false,
    "inStock": false,
    "categorySlug": "limoncello-e-liquori",
    "categoryName": "Limoncello e liquori",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/09/PEPERONCINO-2-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/09/PEPERONCINO-2-scaled.jpg"
    ],
    "shortDescription": "Limoncino tradizionale prodotto artigianalmente e imbottigliato a Limone sul Garda.\n\n Liquore ottenuto dall’infusione in alcool di scorze di limone e di peperoncini freschi. Ha un gusto intenso e armonioso; al palato offre una piacevole sensazione di freschezza aromatica. Una variante piccante e agrumata del limoncello tradizionale. Confezionato in bottiglie classiche di vetro.\n\n Gradazione alcolica: 28% Vol.",
    "description": "",
    "brandLine": "Laboratorio Fra' Luca",
    "hasGardaLemon": true,
    "featuredRank": 121
  },
  {
    "id": 3152,
    "name": "Crema di Liquore al Pistacchio Fra Luca Paesaggio 500ml",
    "slug": "crema-di-liquore-al-pistacchio-fra-luca-05cl",
    "price": 20.9,
    "regularPrice": 20.9,
    "onSale": false,
    "inStock": true,
    "categorySlug": "limoncello-e-liquori",
    "categoryName": "Limoncello e liquori",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/09/PISTACCHIO-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/09/PISTACCHIO-scaled.jpg"
    ],
    "shortDescription": "Liquore dolce e cremoso aromatizzato al pistacchio.\n\n Gradazione alcolica: 17% Vol.",
    "description": "",
    "brandLine": "Laboratorio Fra' Luca",
    "hasGardaLemon": false,
    "featuredRank": 122
  },
  {
    "id": 3086,
    "name": "Crema di Limoncino Costolata Frà Luca 500ml",
    "slug": "crema-limone-el-botegher-020cl",
    "price": 19.9,
    "regularPrice": 19.9,
    "onSale": false,
    "inStock": true,
    "categorySlug": "limoncello-e-liquori",
    "categoryName": "Limoncello e liquori",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/09/CREMA-COST-FRA-2-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/09/CREMA-COST-FRA-2-scaled.jpg"
    ],
    "shortDescription": "Crema di limoncino prodotta artigianalmente e imbottigliata a Limone sul Garda.\n\n Liquore dolce e cremoso, una variante del classico limoncello a cui vengono aggiunti latte e panna, che le conferiscono una consistenza più densa e un gusto più delicato e avvolgente.\n\n Gradazione alcolica: 17% Vol.",
    "description": "",
    "brandLine": "Laboratorio Fra' Luca",
    "hasGardaLemon": true,
    "featuredRank": 123
  },
  {
    "id": 3063,
    "name": "Crema di Limoncino Frà Luca 500ml",
    "slug": "crema-di-limoncino-05l",
    "price": 18.9,
    "regularPrice": 18.9,
    "onSale": false,
    "inStock": true,
    "categorySlug": "limoncello-e-liquori",
    "categoryName": "Limoncello e liquori",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/09/CREMA-FRA-1L-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/09/CREMA-FRA-1L-scaled.jpg"
    ],
    "shortDescription": "Crema di limoncino prodotta artigianalmente e imbottigliata a Limone sul Garda.\n\n Liquore dolce e cremoso, una variante del classico limoncello a cui vengono aggiunti latte e panna, che le conferiscono una consistenza più densa e un gusto più delicato e avvolgente.\n\n Gradazione alcolica: 17% Vol.",
    "description": "",
    "brandLine": "Laboratorio Fra' Luca",
    "hasGardaLemon": true,
    "featuredRank": 124
  },
  {
    "id": 3060,
    "name": "Crema di Limoncino Frà Luca 1L",
    "slug": "crema-di-limoncino-1l",
    "price": 23.9,
    "regularPrice": 23.9,
    "onSale": false,
    "inStock": true,
    "categorySlug": "limoncello-e-liquori",
    "categoryName": "Limoncello e liquori",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/09/CREMA-LIM-FRA-1L-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/09/CREMA-LIM-FRA-1L-scaled.jpg"
    ],
    "shortDescription": "Crema di limoncino prodotta artigianalmente e imbottigliata a Limone sul Garda.\n\n Liquore dolce e cremoso, una variante del classico limoncello a cui vengono aggiunti latte e panna, che le conferiscono una consistenza più densa e un gusto più delicato e avvolgente.\n\n Gradazione alcolica: 17% Vol.",
    "description": "",
    "brandLine": "Laboratorio Fra' Luca",
    "hasGardaLemon": true,
    "featuredRank": 125
  },
  {
    "id": 3031,
    "name": "Sapone Naturale al Limone 100gr",
    "slug": "sapone-naturale-al-limone-100gr",
    "price": 4.5,
    "regularPrice": 4.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "la-nostra-profumeria",
    "categoryName": "Profumeria, Skincare",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/09/SAP-RA-LUCA-GR-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/09/SAP-RA-LUCA-GR-scaled.jpg"
    ],
    "shortDescription": "Saponetta vegetale da 100gr prodotta con materiale naturale all’essenza di limone.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 126
  },
  {
    "id": 3026,
    "name": "Sapone Vegetale al Limone 200gr",
    "slug": "sapone-vegetale-al-limone-200g",
    "price": 5.5,
    "regularPrice": 5.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "la-nostra-profumeria",
    "categoryName": "Profumeria, Skincare",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/09/SAP-VEGERTALE-LIM-SUL-GARDA-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/09/SAP-VEGERTALE-LIM-SUL-GARDA-scaled.jpg"
    ],
    "shortDescription": "Sapone vegetale al limone.\n\n Ideale per tutti i tipi di pelle.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 127
  },
  {
    "id": 3024,
    "name": "Sapone Liquido al Limone 500ml",
    "slug": "sapone-liquido-al-limone-500ml",
    "price": 11.5,
    "regularPrice": 11.5,
    "onSale": false,
    "inStock": false,
    "categorySlug": "la-nostra-profumeria",
    "categoryName": "Profumeria, Skincare",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/09/FLORINDA-SAP-LIQUIDO-LIM-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/09/FLORINDA-SAP-LIQUIDO-LIM-scaled.jpg"
    ],
    "shortDescription": "Dalla vellutata fragranza con un piacevole profumo, il sapone liquido ideale per mani viso e corpo vi donerà un piacevole profumo.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 128
  },
  {
    "id": 3013,
    "name": "Spray Ambiente al Limone 125ml",
    "slug": "spray-ambiente-al-limone-125ml",
    "price": 13.5,
    "regularPrice": 13.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "la-nostra-profumeria",
    "categoryName": "Profumeria, Skincare",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/09/SPRAY-AMBINTE-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/09/SPRAY-AMBINTE-scaled.jpg"
    ],
    "shortDescription": "",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 129
  },
  {
    "id": 3011,
    "name": "Essenza al Limone 20ml",
    "slug": "essenza-al-limone-20ml",
    "price": 5.5,
    "regularPrice": 5.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "la-nostra-profumeria",
    "categoryName": "Profumeria, Skincare",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/09/ESSENZA-LIM-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/09/ESSENZA-LIM-scaled.jpg"
    ],
    "shortDescription": "",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 130
  },
  {
    "id": 3009,
    "name": "Ricarica Diffusore al Limone 1L",
    "slug": "ricarica-diffusore-al-limone-1l",
    "price": 34.5,
    "regularPrice": 34.5,
    "onSale": false,
    "inStock": false,
    "categorySlug": "la-nostra-profumeria",
    "categoryName": "Profumeria, Skincare",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/09/RICARICA-1L-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/09/RICARICA-1L-scaled.jpg"
    ],
    "shortDescription": "Ricarica diffusore per ambienti alla fragranza di Limone",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 131
  },
  {
    "id": 3008,
    "name": "Ricarica Diffusore al Limone 500ml",
    "slug": "ricarica-diffusore-al-limone-500ml",
    "price": 23.5,
    "regularPrice": 23.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "la-nostra-profumeria",
    "categoryName": "Profumeria, Skincare",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/09/RICARICA-0.50-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/09/RICARICA-0.50-scaled.jpg"
    ],
    "shortDescription": "Ricarica diffusore per ambienti al Limone 500ml",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 132
  },
  {
    "id": 2999,
    "name": "Diffusore Ambienti al Limone 100ml",
    "slug": "diffusore-ambienti-al-limone-100ml",
    "price": 15.5,
    "regularPrice": 15.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "la-nostra-profumeria",
    "categoryName": "Profumeria, Skincare",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/09/DIFFUS-LIM-100-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/09/DIFFUS-LIM-100-scaled.jpg"
    ],
    "shortDescription": "",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 133
  },
  {
    "id": 2997,
    "name": "Diffusore Ambienti al Limone 500ml",
    "slug": "diffusore-ambienti-al-limone-500ml",
    "price": 25.5,
    "regularPrice": 25.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "la-nostra-profumeria",
    "categoryName": "Profumeria, Skincare",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/09/DIFFUS-LIM-500-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/09/DIFFUS-LIM-500-scaled.jpg"
    ],
    "shortDescription": "",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 134
  },
  {
    "id": 2994,
    "name": "Profumatore d’Ambiente al Limone 250ml",
    "slug": "profumatore-dambiente-al-limone-250ml",
    "price": 21.5,
    "regularPrice": 21.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "la-nostra-profumeria",
    "categoryName": "Profumeria, Skincare",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/09/PROFUMATORE-1-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/09/PROFUMATORE-1-scaled.jpg"
    ],
    "shortDescription": "",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 135
  },
  {
    "id": 2988,
    "name": "Acqua Profumata al Limone 50ml",
    "slug": "acqua-profumata-al-limone-50ml",
    "price": 20.5,
    "regularPrice": 20.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "la-nostra-profumeria",
    "categoryName": "Profumeria, Skincare",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/09/ACQUA-PROFUMATA-LIM-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/09/ACQUA-PROFUMATA-LIM-scaled.jpg"
    ],
    "shortDescription": "Acqua profumata con fragranza di Limone del Garda e note persistenti di erbacee e di vaniglia.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 136
  },
  {
    "id": 2986,
    "name": "Profumo al Limone 50ml",
    "slug": "profumo-al-limone-50ml",
    "price": 20.5,
    "regularPrice": 20.5,
    "onSale": false,
    "inStock": false,
    "categorySlug": "la-nostra-profumeria",
    "categoryName": "Profumeria, Skincare",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/09/PROFUMO-LIM-1-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/09/PROFUMO-LIM-1-scaled.jpg"
    ],
    "shortDescription": "Profumo con fragranza di Limone del Garda e note persistenti di erbacee e di vaniglia.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 137
  },
  {
    "id": 2984,
    "name": "Travel Set 30ml: Shampoo, Bagno Doccia, Crema Corpo Limone",
    "slug": "travel-set-30ml-shampoo-bagno-doccia-crema-corpo-limone",
    "price": 7.5,
    "regularPrice": 7.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "la-nostra-profumeria",
    "categoryName": "Profumeria, Skincare",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/09/TRAVEL-SET-1-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/09/TRAVEL-SET-1-scaled.jpg"
    ],
    "shortDescription": "Set completo composto da:\n\n Shampoo Delicato 30ml\n\n Bagno Doccia 30ml\n\n Crema Corpo 30ml",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 138
  },
  {
    "id": 2981,
    "name": "Sapone Liquido al Limone 250ml",
    "slug": "sapone-liquido-al-limone-250ml",
    "price": 7.5,
    "regularPrice": 7.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "la-nostra-profumeria",
    "categoryName": "Profumeria, Skincare",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/09/SAP-LIQUIDO-LIM-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/09/SAP-LIQUIDO-LIM-scaled.jpg"
    ],
    "shortDescription": "",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 139
  },
  {
    "id": 2977,
    "name": "Crema Fluida Corpo al Limone 250ml",
    "slug": "crema-fluida-corpo-al-limone-250ml",
    "price": 9.5,
    "regularPrice": 9.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "la-nostra-profumeria",
    "categoryName": "Profumeria, Skincare",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/09/CREMA-CORPO-LIM-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/09/CREMA-CORPO-LIM-scaled.jpg"
    ],
    "shortDescription": "La particolare formulazione e la ricchezza di sostanze funzionali la rendono ideale per un vero e proprio trattamento nutriente ed emoliente. Contiene olio di mandorle dolci dalle proprietà emolienti e Limone dall’azione antiossidante.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 140
  },
  {
    "id": 2975,
    "name": "Bagnodoccia al Limone 250ml",
    "slug": "bagnodoccia-al-limone-250ml",
    "price": 7.5,
    "regularPrice": 7.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "la-nostra-profumeria",
    "categoryName": "Profumeria, Skincare",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/09/BAGNODOCCIA-LIM-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/09/BAGNODOCCIA-LIM-scaled.jpg"
    ],
    "shortDescription": "Deterge il corpo con naturale delicatezza. Le vitamine unite all’esclusive proprietà del limone, rendono il prodotto particolarmente nutritivo ed energizzante.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 141
  },
  {
    "id": 2973,
    "name": "Balsamo Capelli al Limone 250ml",
    "slug": "balsamo-capelli-al-limone-250ml",
    "price": 9.5,
    "regularPrice": 9.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "la-nostra-profumeria",
    "categoryName": "Profumeria, Skincare",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/09/BALSAMO-LIM-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/09/BALSAMO-LIM-scaled.jpg"
    ],
    "shortDescription": "Rende i capelli lucenti e pettinabili, protegge il cuoio capelluto.\n\n Indicato nel trattamento di capelli deboli, sfibrati o colorati. Si applica dopo lo shampoo sui capelli bagnati, lasciandolo agire per pochi minuti e poi si risciacqua.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 142
  },
  {
    "id": 2971,
    "name": "Shampoo Delicato al Limone 250ml",
    "slug": "shampoo-delicato-al-limone-250ml",
    "price": 7.5,
    "regularPrice": 7.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "la-nostra-profumeria",
    "categoryName": "Profumeria, Skincare",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/09/SHAMPO-LIM-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/09/SHAMPO-LIM-scaled.jpg"
    ],
    "shortDescription": "Deterge delicatamente la cute, rispetta la struttura del capello. Contiene limone rivitalizzante che dona lucentezza e morbidezza.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 143
  },
  {
    "id": 2969,
    "name": "Maschera Viso al Limone",
    "slug": "maschera-viso-al-limone",
    "price": 3.9,
    "regularPrice": 3.9,
    "onSale": false,
    "inStock": true,
    "categorySlug": "la-nostra-profumeria",
    "categoryName": "Profumeria, Skincare",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/09/IMG_8327.png",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/09/IMG_8327.png"
    ],
    "shortDescription": "Maschera Viso al limone, dalle proprietà nutrienti ed idratanti.\n\n Dona al viso una piacevole sensazione di freschezza.\n\n Applicare sul viso per circa 20 minuti.\n\n Una volta rimossa,massaggiare i residui sul viso.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 144
  },
  {
    "id": 2967,
    "name": "Crema Mani al Limone 75ml",
    "slug": "crema-mani-al-limone-75ml",
    "price": 6.5,
    "regularPrice": 6.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "la-nostra-profumeria",
    "categoryName": "Profumeria, Skincare",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/09/CREMA-MANI-LIM-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/09/CREMA-MANI-LIM-scaled.jpg"
    ],
    "shortDescription": "",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 145
  },
  {
    "id": 2965,
    "name": "Crema Viso Antiage al Limone 50ml",
    "slug": "crema-viso-antiage-al-limone-50ml",
    "price": 17.5,
    "regularPrice": 17.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "la-nostra-profumeria",
    "categoryName": "Profumeria, Skincare",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/09/CREMA-VISO-ANTIAGE-LIM-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/09/CREMA-VISO-ANTIAGE-LIM-scaled.jpg"
    ],
    "shortDescription": "Una formula innovativa con azione preventiva nella formazione delle rughe arricchita di sostanze attive tonificanti ed elesticizzant, come l’olio essenziale di limone, Già dalle prime applicazioni la pelle del viso appare più distesa e fresca.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 146
  },
  {
    "id": 2963,
    "name": "Crema Viso Idratante al Limone 50ml",
    "slug": "crema-viso-idratante-al-limone-50ml",
    "price": 17.5,
    "regularPrice": 17.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "la-nostra-profumeria",
    "categoryName": "Profumeria, Skincare",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/09/CREMA-VISO-IDRAT-LIM-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/09/CREMA-VISO-IDRAT-LIM-scaled.jpg"
    ],
    "shortDescription": "Crema viso ultra leggera, delicata ed idratante. La presenza dell’olio essenziale di Limone è ideale per trattare la pelle impura, grazie alla sua preziosa azione antisettica.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 147
  },
  {
    "id": 2961,
    "name": "Deodorante Roll-On 50ml",
    "slug": "deodorante-roll-on-50ml",
    "price": 7.5,
    "regularPrice": 7.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "la-nostra-profumeria",
    "categoryName": "Profumeria, Skincare",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/09/DEODORANTE-2-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/09/DEODORANTE-2-scaled.jpg"
    ],
    "shortDescription": "Ad azione prolungata, evita la formazione di cattivi odori sostituendoli con le fresche note di Limone del Garda . Efficace per la presenza di estratti di Lichene islandico e Propoli. Non contiene alcool ne sali di alluminio.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 148
  },
  {
    "id": 2959,
    "name": "Profumo Acqua di Limone Ninfea di Lago 50ml",
    "slug": "profumo-acqua-di-limone-brezza-di-lago-50ml-2",
    "price": 30.5,
    "regularPrice": 30.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "la-nostra-profumeria",
    "categoryName": "Profumeria, Skincare",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/09/PROF-NINFEA-DI-LAGO-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/09/PROF-NINFEA-DI-LAGO-scaled.jpg"
    ],
    "shortDescription": "Profumo Acqua di Limone Ninfea di Lago al limone",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 149
  },
  {
    "id": 2957,
    "name": "Profumo “Acqua di Limone” Brezza di Lago 50ml",
    "slug": "profumo-acqua-di-limone-brezza-di-lago-50ml",
    "price": 30.5,
    "regularPrice": 30.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "la-nostra-profumeria",
    "categoryName": "Profumeria, Skincare",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/09/PROF-BREZZA-DI-LAGO-2-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/09/PROF-BREZZA-DI-LAGO-2-scaled.jpg"
    ],
    "shortDescription": "Profumo Acqua di Limone Brezza di Lago",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 150
  },
  {
    "id": 2928,
    "name": "Olive Bella di Cerignola 350gr",
    "slug": "olive-bella-di-cerignola-350gr",
    "price": 6.0,
    "regularPrice": 6.0,
    "onSale": false,
    "inStock": false,
    "categorySlug": "salse-e-conserve",
    "categoryName": "Salse e Conserve",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/09/OLIVE-VERDI-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/09/OLIVE-VERDI-scaled.jpg"
    ],
    "shortDescription": "",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 151
  },
  {
    "id": 2920,
    "name": "Salsa del Lago 300gr",
    "slug": "salsa-del-lago-300g",
    "price": 10.5,
    "regularPrice": 10.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "salse-e-conserve",
    "categoryName": "Salse e Conserve",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/09/SALSA-DL-LAGO-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/09/SALSA-DL-LAGO-scaled.jpg"
    ],
    "shortDescription": "Salsa del lago a base di radicchio dell’orso, limoni e pomodori secchi.",
    "description": "Ingredienti:  Pomodori Secchi, Olio di Semi di Girasole, Limoni, Radicchio dell’Orso, Olio Extravergine di Oliva, Asparagi, Aglio, Peperoncino Piccante, Timo, Mentuccia Selvatica, Aromi Naturali.",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 152
  },
  {
    "id": 2917,
    "name": "Salsa Imperatore 300gr",
    "slug": "salsa-imperatore-300g",
    "price": 10.5,
    "regularPrice": 10.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "salse-e-conserve",
    "categoryName": "Salse e Conserve",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/09/IMPERATORE-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/09/IMPERATORE-scaled.jpg"
    ],
    "shortDescription": "Salsa a base di pomodori secchi, radicchio dell’orso e speck.",
    "description": "Ingredienti:  Pomodori Secchi, Speck, Olio di Semi di Girasole, Radicchio dell’Orso, Olio Extravergine di Oliva, Asparagi, Aglio, Peperoncino Piccante, Origano, Maggiorana, Timo, Aromi Naturali.",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 153
  },
  {
    "id": 2914,
    "name": "La Salsa che Cercavi 300gr",
    "slug": "la-salsa-che-cercavi-300g",
    "price": 10.5,
    "regularPrice": 10.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "salse-e-conserve",
    "categoryName": "Salse e Conserve",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/09/SALSA-CHE-CERCAVI-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/09/SALSA-CHE-CERCAVI-scaled.jpg"
    ],
    "shortDescription": "Salsa a base di pomodori secchi, carciofi e limoni.",
    "description": "Ingredienti:  Carciofi, Pomodori Secchi, Olio di Semi di Girasole, Limoni, Radicchio dell’Orso, Olio Extravergine di Oliva, Asparagi Selvatici, Zucchero di Canna, Aglio, Peperoncino Piccante, Timo, Mentuccia Selvatica, Aromi Naturali.",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 154
  },
  {
    "id": 2912,
    "name": "Salsa Tartufata 300gr",
    "slug": "salsa-tartufata-300g",
    "price": 11.5,
    "regularPrice": 11.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "salse-e-conserve",
    "categoryName": "Salse e Conserve",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/09/TARTUFATA-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/09/TARTUFATA-scaled.jpg"
    ],
    "shortDescription": "Salsa trentina tartufata, a base di pomodori secchi, radicchio dell’orso e tartufo.",
    "description": "Ingredienti: Pomodori Secchi, Olio di Semi di Girasole, Radicchio dell’Orso, Olio Extravergine di Oliva, Aroma di Tartufo, Asparagi, Aglio, Peperoncino Piccante, Timo, Mentuccia, Aromi Naturali.",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 155
  },
  {
    "id": 2908,
    "name": "Salsa Diavola 300gr",
    "slug": "salsa-diavola-300g",
    "price": 10.5,
    "regularPrice": 10.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "salse-e-conserve",
    "categoryName": "Salse e Conserve",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/09/DIAVOLA-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/09/DIAVOLA-scaled.jpg"
    ],
    "shortDescription": "Salsa trentina diavola, a base di radicchi dell’orso, peperoncino piccante e pomodori secchi.",
    "description": "Ingredienti:  Pomodori Secchi, Olio di Semi di Girasole, Radicchio dell’Orso, Olio Extra Vergine di Oliva, Peperoncino Piccante, Asparagi, Aglio, Timo, Mentuccia Selvatica, Aromi Naturali.",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 156
  },
  {
    "id": 2878,
    "name": "Sugo Tartufo e Gorgonzola 180gr",
    "slug": "sugo-tartufo-e-gorgonzola-180g",
    "price": 7.0,
    "regularPrice": 7.0,
    "onSale": false,
    "inStock": true,
    "categorySlug": "salse-e-conserve",
    "categoryName": "Salse e Conserve",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/09/SUGO-TARTUFO-E-GORGONZOLA-1-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/09/SUGO-TARTUFO-E-GORGONZOLA-1-scaled.jpg"
    ],
    "shortDescription": "Sugo al tartufo e gorgonzola. Ottimo per condimento di pasta o per farcire tartine e bruschette per aperitivo, nonché da utilizzare come salsa da accompagnamento di carne.",
    "description": "Ingredienti:  Panna Fresca, Gorgonzola, Latte, Burro, Tartufo Estivo, Amido di Mais, Lecitina di Girasole, Lecitina di Soia, Sale, Aromi Naturali.",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 157
  },
  {
    "id": 2874,
    "name": "Pesto Ligure Genovese Senz’Aglio 180gr",
    "slug": "pesto-ligure-genovese-senzaglio-180g",
    "price": 7.5,
    "regularPrice": 7.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "salse-e-conserve",
    "categoryName": "Salse e Conserve",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/09/PESTO-SENZAGLIO-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/09/PESTO-SENZAGLIO-scaled.jpg"
    ],
    "shortDescription": "Salsa a base di basilico genovese DOP, nella variante più delicata, senza aglio.",
    "description": "Ingredienti: Basilico Genovese DOP, Olio Extravergine di Oliva, Anacardi, Formaggio in Polvere Grana Padano DOP, Pecorino Romano DOP, Siero di Latte, Pinoli, Sale.",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 158
  },
  {
    "id": 2871,
    "name": "Bruschetta Italiana 180gr",
    "slug": "bruschetta-italiana-180g",
    "price": 7.5,
    "regularPrice": 7.5,
    "onSale": false,
    "inStock": false,
    "categorySlug": "salse-e-conserve",
    "categoryName": "Salse e Conserve",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/09/BRUSCHETTA-ITALIANA-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/09/BRUSCHETTA-ITALIANA-scaled.jpg"
    ],
    "shortDescription": "Salsa Bruschetta Italiana a base di pomodori secchi, olio extravergine d’oliva, sale, aglio, origano e peperoncino. Ottima per guarnire bruschette e tartine.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 159
  },
  {
    "id": 2869,
    "name": "Pesto Ligure Genovese 180gr",
    "slug": "pesto-ligure-genovese-180g",
    "price": 7.5,
    "regularPrice": 7.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "salse-e-conserve",
    "categoryName": "Salse e Conserve",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/09/PESTO-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/09/PESTO-scaled.jpg"
    ],
    "shortDescription": "Salsa a base di basilico genovese DOP. Ottima, da usare a freddo, per condire pasta o guarnire bruschette all’aperitivo.",
    "description": "Ingredienti: Basilico Genovese DOP, Olio Extravergine di Oliva, Anacardi, Formaggio in Polvere Grana Padano DOP, Pecorino Romano DOP, Siero di Latte, Pinoli, Aglio, Sale.",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 160
  },
  {
    "id": 2867,
    "name": "Paté di Olive Verdi El Botegher 180gr",
    "slug": "pate-di-olive-verdi-el-botegher-180g",
    "price": 6.5,
    "regularPrice": 6.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "salse-e-conserve",
    "categoryName": "Salse e Conserve",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/09/PATE-OLIVE-VERDI-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/09/PATE-OLIVE-VERDI-scaled.jpg"
    ],
    "shortDescription": "Salsa a base di olive verdi. Ottima per farcire crostini e bruschette per aperitivi o da accompagnare carni e fromaggi.\n\n Il marchio El Botegher seleziona il meglio delle produzioni artigianali locali e italiane rendendosi promotore di tutte le eccellenze territoriali.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 161
  },
  {
    "id": 2865,
    "name": "Paté di Olive Nere El Botegher 180gr",
    "slug": "pate-di-olive-nere-el-botegher-180g",
    "price": 6.5,
    "regularPrice": 6.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "salse-e-conserve",
    "categoryName": "Salse e Conserve",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/09/PATE-OLIVE-NERE-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/09/PATE-OLIVE-NERE-scaled.jpg"
    ],
    "shortDescription": "Salsa a base di olive nere. Ottima per farcire crostini e bruschette per aperitivi o da accompagnare carni e formaggi.\n\n Il marchio El Botegher seleziona il meglio delle produzioni artigianali locali e italiane rendendosi promotore di tutte le eccellenze territoriali.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 162
  },
  {
    "id": 2863,
    "name": "Salsa Tartufata Frà Luca 170gr",
    "slug": "salsa-tartufata-fra-luca-170g",
    "price": 9.5,
    "regularPrice": 9.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "salse-e-conserve",
    "categoryName": "Salse e Conserve",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/09/TARTUFATA-2-PURA-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/09/TARTUFATA-2-PURA-scaled.jpg"
    ],
    "shortDescription": "Salsa a base di pomodori secchi e tartufo, realizzata nel nostro laboratorio Frà Luca a Limone sul Garda. Ideale per farcire crostini e bruschette durante l’aperitivo, oppure come accompagnamento a carni e formaggi.\n\n Il marchio Frà Luca produce e seleziona le migliori eccellenze artigianali, locali e italiane, valorizzando il territorio e promuovendo la qualità delle sue tradizioni gastronomiche.",
    "description": "Ingredienti:  Pomodori Secchi, Olio Extravergine, Olio di semi di girasole, Mandorle, Parmigiano, Estratto di Tartufo, Aglio in Polvere, Basilico.\n\n Conservare al riparo da fonti di calore. Dopo l’apertura conservare in frigorifero.",
    "brandLine": "Laboratorio Fra' Luca",
    "hasGardaLemon": true,
    "featuredRank": 163
  },
  {
    "id": 2860,
    "name": "Salsa Diavola Frà Luca 170gr",
    "slug": "salsa-diavola-fra-luca-170g",
    "price": 8.5,
    "regularPrice": 8.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "salse-e-conserve",
    "categoryName": "Salse e Conserve",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/09/DIAVOLA-PURA-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/09/DIAVOLA-PURA-scaled.jpg"
    ],
    "shortDescription": "Salsa piccante a base di pomodori secchi e peperoncino. Prodotta nel nostro laboratorio Frà Luca a Limone sul Garda. Ottima per farcire crostini e bruschette per aperitivi o da accompagnare a carni e formaggi.\n\n Il marchio Frà Luca produce e seleziona le migliori eccellenze artigianali, locali e italiane, valorizzando il territorio e promuovendo la qualità delle sue tradizioni gastronomiche.",
    "description": "Ingredienti:  Pomodori secchi, Olio Extravergine, Olio di Semi di Girasole, Mandorle, Parmigiano, Peperoncino, Aglio in Polvere, Basilico.\n\n Dopo l’apertura conservare in frigorifero.",
    "brandLine": "Laboratorio Fra' Luca",
    "hasGardaLemon": true,
    "featuredRank": 164
  },
  {
    "id": 2858,
    "name": "Biscotti al Limone 150gr",
    "slug": "biscotti-ripieni-crema-al-limone-150g",
    "price": 6.5,
    "regularPrice": 6.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "dolci-miele-e-marmellate",
    "categoryName": "Dolci, miele e marmellate",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/08/BISC-RIPIENI-LM-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/08/BISC-RIPIENI-LM-scaled.jpg"
    ],
    "shortDescription": "Biscotti ripieni di crema al limone.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 165
  },
  {
    "id": 2850,
    "name": "Caramelle Limone e Arancia Pallina 300gr",
    "slug": "caramella-limone-e-arancia-pallina-300g",
    "price": 5.5,
    "regularPrice": 5.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "dolci-miele-e-marmellate",
    "categoryName": "Dolci, miele e marmellate",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/08/CARAM-LAGOL-LIM-ARANC-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/08/CARAM-LAGOL-LIM-ARANC-scaled.jpg"
    ],
    "shortDescription": "Gustose Caramelline al gusto di Limone e Arancia.\n\n Ingredienti: Zucchero, sciroppo di glucosio, succo di frutta al limone e arancio.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 166
  },
  {
    "id": 2848,
    "name": "Caramelle Limone Pallina 300gr",
    "slug": "caramella-limone-pallina-300g",
    "price": 5.5,
    "regularPrice": 5.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "dolci-miele-e-marmellate",
    "categoryName": "Dolci, miele e marmellate",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/08/CARAM-LAGO-LIM-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/08/CARAM-LAGO-LIM-scaled.jpg"
    ],
    "shortDescription": "Gustose Caramelline al gusto di Limone.\n\n Ingredienti: Zucchero, sciroppo di glucosio, succo di frutta al limone.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 167
  },
  {
    "id": 2846,
    "name": "Amaretto Morbido al Limone 250gr",
    "slug": "l-amaretto-morbido-al-limone-fra-luca-250g",
    "price": 7.5,
    "regularPrice": 7.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "dolci-miele-e-marmellate",
    "categoryName": "Dolci, miele e marmellate",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/08/AMAR-LIM-GR-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/08/AMAR-LIM-GR-scaled.jpg"
    ],
    "shortDescription": "Biscotto secco e friabile a base di pasta di mandorle, zucchero e albume d’uovo. Una variante dei classici amaretti, arricchita da un intenso aroma agrumato che li rende perfetti da gustare in inverno con tè o infusi, oppure in estate accompagnati da una bevanda fresca.",
    "description": "Ingredienti: Mandorle di albicocca, Zucchero, Albume d’Uovo, Mandorle, Sciroppo con Succo e Scorza di Limone non trattato, Sciroppo di Glucosio-Fruttosio, Aromi.\n\n Può contenere altra frutta a guscio, latte.",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 168
  },
  {
    "id": 2844,
    "name": "Amaretto Morbido al Limone Frà Luca 150gr",
    "slug": "lamaretto-morbido-al-limone-fra-luca-150g",
    "price": 6.0,
    "regularPrice": 6.0,
    "onSale": false,
    "inStock": true,
    "categorySlug": "dolci-miele-e-marmellate",
    "categoryName": "Dolci, miele e marmellate",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/08/AMAR-LIM-PICC-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/08/AMAR-LIM-PICC-scaled.jpg"
    ],
    "shortDescription": "Biscotto secco e friabile a base di pasta di mandorle, zucchero e albume d’uovo. Una variante dei classici amaretti, arricchita da un intenso aroma agrumato che li rende perfetti da gustare in inverno con tè o infusi, oppure in estate accompagnati da una bevanda fresca.",
    "description": "Ingredienti: Mandorle di albicocca, Zucchero, Albume d’Uovo, Mandorle, Sciroppo con Succo e Scorza di Limone non trattato, Sciroppo di Glucosio-Fruttosio, Aromi.\n\n Può contenere altra frutta a guscio, latte.",
    "brandLine": "Laboratorio Fra' Luca",
    "hasGardaLemon": true,
    "featuredRank": 169
  },
  {
    "id": 2839,
    "name": "Crema di Pistacchio 190gr",
    "slug": "crema-di-pistacchio-190g",
    "price": 11.5,
    "regularPrice": 11.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "dolci-miele-e-marmellate",
    "categoryName": "Dolci, miele e marmellate",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/08/SCIARA-190G-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/08/SCIARA-190G-scaled.jpg"
    ],
    "shortDescription": "Crema di pistacchio classica realizzata senza l’utilizzo di conservanti né coloranti, con una base di cremoso cioccolato bianco e il gusto unico del pistacchio. Ottima sul pane e perfetta per farcire torte o biscotti.",
    "description": "Ingredienti:  Crema Bianca (Zucchero, Oli e Grassi Vegetali), Latte Scremato in Polvere, Siero di Latte in Polvere, Lectina, Vanillina, Pistacchio.\n\n Può contenere frammenti di guscio.",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 170
  },
  {
    "id": 2834,
    "name": "Marmellata di Arance Frà Luca 210gr",
    "slug": "marmellata-di-arance-fra-luca-210g",
    "price": 7.5,
    "regularPrice": 7.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "dolci-miele-e-marmellate",
    "categoryName": "Dolci, miele e marmellate",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/08/MARM-ARANCE-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/08/MARM-ARANCE-scaled.jpg"
    ],
    "shortDescription": "Prodotto e confezionato a Limone sul Garda, nel laboratorio Frà Luca, utilizzando materie prime di altissima qualità. Ideale a colazione o in abbinamento ai formaggi.\n\n Il marchio Frà Luca nasce per valorizzare le eccellenze artigianali locali e italiane, producendo o selezionando con cura il meglio delle tradizioni gastronomiche del territorio.",
    "description": "Ingredienti: Arance, Zucchero, Pectina, Succo di Limone.\n\n Il barattolo aperto deve essere conservato in frigorifero e consumato entro 7 giorni.",
    "brandLine": "Laboratorio Fra' Luca",
    "hasGardaLemon": true,
    "featuredRank": 171
  },
  {
    "id": 2832,
    "name": "Marmellata di Limoni Frà Luca 210gr",
    "slug": "marmellata-di-limoni-fra-luca-210",
    "price": 7.5,
    "regularPrice": 7.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "dolci-miele-e-marmellate",
    "categoryName": "Dolci, miele e marmellate",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/08/MARM-LIM-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/08/MARM-LIM-scaled.jpg"
    ],
    "shortDescription": "Prodotto e confezionato a Limone sul Garda, nel laboratorio Fra’ Luca, utilizzando materie prime di altissima qualità. Ideale a colazione o in abbinamento ai formaggi.\n\n Il marchio Frà Luca nasce per valorizzare le eccellenze artigianali locali e italiane, producendo o selezionando con cura il meglio delle tradizioni gastronomiche del territorio.",
    "description": "Ingredienti: Limoni, Zucchero, Pectina.\n\n Il barattolo deve essere conservato in frigorifero e consumato entro 7 giorni.",
    "brandLine": "Laboratorio Fra' Luca",
    "hasGardaLemon": true,
    "featuredRank": 172
  },
  {
    "id": 2830,
    "name": "Crema al Limone spalmabile Fra Luca 210gr",
    "slug": "crema-al-limone-spalmabile-fra-luca-210g",
    "price": 9.5,
    "regularPrice": 9.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "dolci-miele-e-marmellate",
    "categoryName": "Dolci, miele e marmellate",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/08/CREMA-LIM-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/08/CREMA-LIM-scaled.jpg"
    ],
    "shortDescription": "Crema soffice e spalmabile al limone, dal gusto dolce e delicato, prodotta a Limone sul Garda nel nostro laboratorio Frà Luca. Perfetta da spalmare sul pane per colazione o merenda, ma anche ideale per farcire dolci e dessert.\n\n Il marchio Frà Luca nasce per valorizzare le eccellenze artigianali locali e italiane, producendo o selezionando con cura il meglio delle specialità tradizionali del territorio.",
    "description": "Ingredienti:  Zucchero, Latte Scremato in Polvere, Acqua, Succo di Limone, Olio Extravergine, Olio di Semi di Girasole, Burro di Cacao, Olio Essenziale di Limone, Lectina di Soia.\n\n Tenere in un luogo fresco e asciutto ad una temperatura di max 10°C e lontano da fonti di calore.",
    "brandLine": "Laboratorio Fra' Luca",
    "hasGardaLemon": true,
    "featuredRank": 173
  },
  {
    "id": 2824,
    "name": "Gemme al Limone El Botegher 150gr",
    "slug": "gemme-al-limone-el-botegher-100g",
    "price": 6.0,
    "regularPrice": 6.0,
    "onSale": false,
    "inStock": true,
    "categorySlug": "dolci-miele-e-marmellate",
    "categoryName": "Dolci, miele e marmellate",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/08/GEMME-LM-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/08/GEMME-LM-scaled.jpg"
    ],
    "shortDescription": "Cioccolatini di cioccolato al latte e nocciola, ricoperti da uno strato di cioccolato bianco aromatizzato al Limone.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 174
  },
  {
    "id": 2822,
    "name": "Cioccolato al Limone 95gr",
    "slug": "cioccolato-al-limone-95g",
    "price": 6.5,
    "regularPrice": 6.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "dolci-miele-e-marmellate",
    "categoryName": "Dolci, miele e marmellate",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/08/CIOCC-LIM-SUL-GARDA-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/08/CIOCC-LIM-SUL-GARDA-scaled.jpg"
    ],
    "shortDescription": "Tavoletta di cioccolato bianco al limone.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 175
  },
  {
    "id": 2794,
    "name": "Caramelle Bon Bon al Limone 200gr",
    "slug": "caramelle-al-gusto-di-limone-200g",
    "price": 6.0,
    "regularPrice": 6.0,
    "onSale": false,
    "inStock": true,
    "categorySlug": "dolci-miele-e-marmellate",
    "categoryName": "Dolci, miele e marmellate",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/08/BON-BON-LM-2-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/08/BON-BON-LM-2-scaled.jpg"
    ],
    "shortDescription": "Caramelle al Limone Frizzanti dall’iconica forma sferica, si sciolgono lentamente in bocca esaltando al massimo il sapore intenso dei limoni.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 176
  },
  {
    "id": 2788,
    "name": "Confetti Doppio Cioccolato al Limone 200g",
    "slug": "confetti-doppio-cioccolato-al-limone-250g",
    "price": 6.0,
    "regularPrice": 6.0,
    "onSale": false,
    "inStock": true,
    "categorySlug": "dolci-miele-e-marmellate",
    "categoryName": "Dolci, miele e marmellate",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/08/GOCCE-CONF-LIM-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/08/GOCCE-CONF-LIM-scaled.jpg"
    ],
    "shortDescription": "",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 177
  },
  {
    "id": 2778,
    "name": "Miele Multiflora Italiano al Limone 500gr",
    "slug": "miele-lemonmel-500g",
    "price": 15.5,
    "regularPrice": 15.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "dolci-miele-e-marmellate",
    "categoryName": "Dolci, miele e marmellate",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/08/MIELE-MONTEBALDO-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/08/MIELE-MONTEBALDO-scaled.jpg"
    ],
    "shortDescription": "Miele multiflora italiano al limone. Prodotto Km0 dal Monte Baldo. Con proprietà naturali e aggiunta di limone. Ottimo anche per curare il mal di gola.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 178
  },
  {
    "id": 2766,
    "name": "Limoncino Frà Luca 1L",
    "slug": "limoncino-1l",
    "price": 22.9,
    "regularPrice": 22.9,
    "onSale": false,
    "inStock": true,
    "categorySlug": "limoncello-e-liquori",
    "categoryName": "Limoncello e liquori",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/08/LIM-FRA-1L-2-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/08/LIM-FRA-1L-2-scaled.jpg"
    ],
    "shortDescription": "Limoncino tradizionale prodotto artigianalmente e imbottigliato a Limone sul Garda.\n\n Liquore ottenuto dall’infusione in alcool di scorze di limone. Ha un gusto intenso e armonioso; al palato offre una piacevole sensazione di freschezza aromatica. Confezionato in bottiglie classiche di vetro.\n\n Gradazione alcolica: 28% Vol.",
    "description": "Ingredienti : Acqua, Alcool, Zucchero, Infuso di Bucce di Limone.\n\n Il prodotto deve essere conservato in un luogo fresco e non deve essere esposto ai raggi solari o nelle vicinanze di fonti di calore.",
    "brandLine": "Laboratorio Fra' Luca",
    "hasGardaLemon": true,
    "featuredRank": 179
  },
  {
    "id": 2762,
    "name": "Limoncino Costolata Frà Luca 1L",
    "slug": "limoncino-costolata-1l",
    "price": 24.9,
    "regularPrice": 24.9,
    "onSale": false,
    "inStock": true,
    "categorySlug": "limoncello-e-liquori",
    "categoryName": "Limoncello e liquori",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/08/LIM-COST-FRA-1L-2-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/08/LIM-COST-FRA-1L-2-scaled.jpg"
    ],
    "shortDescription": "Limoncino tradizionale prodotto artigianalmente e imbottigliato a Limone sul Garda.\n\n Liquore ottenuto dall’infusione in alcool di scorze di limone. Ha un gusto intenso e armonioso; al palato offre una piacevole sensazione di freschezza aromatica. Confezionato in bottiglia costolata di vetro.\n\n Gradazione alcolica: 28% Vol.",
    "description": "Ingredienti : Acqua, Alcool, Zucchero, Infuso di Bucce di Limone.\n\n Il prodotto deve essere conservato in un luogo fresco e non deve essere esposto ai raggi solari o nelle vicinanze di fonti di calore.",
    "brandLine": "Laboratorio Fra' Luca",
    "hasGardaLemon": true,
    "featuredRank": 180
  },
  {
    "id": 2760,
    "name": "Limoncino Frà Luca 500ml",
    "slug": "limoncino-05l",
    "price": 17.9,
    "regularPrice": 17.9,
    "onSale": false,
    "inStock": true,
    "categorySlug": "limoncello-e-liquori",
    "categoryName": "Limoncello e liquori",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/08/LIM-FRA-0.50-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/08/LIM-FRA-0.50-scaled.jpg"
    ],
    "shortDescription": "Limoncino tradizionale prodotto artigianalmente e imbottigliato a Limone sul Garda.\n\n Liquore ottenuto dall’infusione in alcool di scorze di limone. Ha un gusto intenso e armonioso; al palato offre una piacevole sensazione di freschezza aromatica. Confezionato in bottiglie classiche di vetro.\n\n Gradazione alcolica: 28% Vol.",
    "description": "Ingredienti : Acqua, Alcool, Zucchero, Infuso di Bucce di Limone.\n\n Il prodotto deve essere conservato in un luogo fresco e non deve essere esposto ai raggi solari o nelle vicinanze di fonti di calore.",
    "brandLine": "Laboratorio Fra' Luca",
    "hasGardaLemon": true,
    "featuredRank": 181
  },
  {
    "id": 2707,
    "name": "Pasta Cazzetti 470gr",
    "slug": "pasta-cazzetti-470g",
    "price": 6.0,
    "regularPrice": 6.0,
    "onSale": false,
    "inStock": true,
    "categorySlug": "pasta",
    "categoryName": "Pasta",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/08/CAZZETTI-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/08/CAZZETTI-scaled.jpg"
    ],
    "shortDescription": "Pasta speciale di semola di grano duro colorata naturalmente da barbabietola, spinaci, curcuma, paprika, e nero di seppia.\n\n Ottima per piatti simpatici e scenici da presentare in tavola.",
    "description": "Ingredienti: Semola di Grano Duro, Barbabietola, Spinaci, Curcuma, Aroma Naturale di Paprika, Carota Nera.\n\n Può contenere tracce di senape, molluschi, uova, soia.",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 182
  },
  {
    "id": 2704,
    "name": "Pasta Doppio Cuore 470gr",
    "slug": "pasta-doppio-cuore-470g",
    "price": 6.0,
    "regularPrice": 6.0,
    "onSale": false,
    "inStock": true,
    "categorySlug": "pasta",
    "categoryName": "Pasta",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/08/DOPPIO-CUORE-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/08/DOPPIO-CUORE-scaled.jpg"
    ],
    "shortDescription": "Pasta speciale di semola di grano duro colorata naturalmente da barbabietola, spinaci, curcuma, paprika, e nero di seppia.\n\n Ottima per piatti simpatici e scenici da presentare in tavola.",
    "description": "Ingredienti: Semola di Grano Duro, Barbabietola, Spinaci, Curcuma, Aroma Naturale di Paprika, Carota Nera.\n\n Può contenere tracce di senape, molluschi, uova, soia.",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 183
  },
  {
    "id": 2691,
    "name": "Tagliatelle al Tartufo 400g",
    "slug": "tagliatelle-al-tartufo-400gr",
    "price": 6.5,
    "regularPrice": 6.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "pasta",
    "categoryName": "Pasta",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/08/TAGLIOLINI-TARTUFO-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/08/TAGLIOLINI-TARTUFO-scaled.jpg"
    ],
    "shortDescription": "Pasta all’uovo con tartufo.",
    "description": "Ingredienti:  Semola di Grano Duro, Uova, Acqua, Aroma di Tartufo, Tartufo in Polvere.\n\n Può contenere tracce di senape e soia.",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 184
  },
  {
    "id": 2686,
    "name": "Tagliolini al Limone Frà Luca 250gr",
    "slug": "tagliolini-al-limone-fra-luca-250gr",
    "price": 5.5,
    "regularPrice": 5.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "pasta",
    "categoryName": "Pasta",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/08/TAGLIAT-LIM-FRA-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/08/TAGLIAT-LIM-FRA-scaled.jpg"
    ],
    "shortDescription": "Tagliolini dal gusto unico all’essenza di limone, trafilati in bronzo, 250 g di pasta. La nota delicata di limone rende questa pasta ottima da cucinare con pesce o verdure, ma anche semplicemente in bianco, secondo la più antica tradizione italiana, con olio e Parmigiano.\n\n Il marchio Fra’ Luca produce o seleziona il meglio delle produzioni artigianali locali e italiane, rendendosi promotore di tutte le eccellenze territoriali.",
    "description": "Ingredienti:  Semola di Grano Duro, Acqua, Limone, Aroma.",
    "brandLine": "Laboratorio Fra' Luca",
    "hasGardaLemon": true,
    "featuredRank": 185
  },
  {
    "id": 2684,
    "name": "Tagliatelle al Limone 400gr",
    "slug": "tagliatelle-al-limone-400g",
    "price": 6.5,
    "regularPrice": 6.5,
    "onSale": false,
    "inStock": false,
    "categorySlug": "pasta",
    "categoryName": "Pasta",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/08/TAGLIOLINI-LIM-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/08/TAGLIOLINI-LIM-scaled.jpg"
    ],
    "shortDescription": "Pasta di semola di grano duro con limone e curcuma.",
    "description": "Ingredienti: Semola di Grano Duro, Acqua, Limone Disidratato, Aroma di Limone, Curcuma in Polvere.\n\n Può contenere tracce di uova, soia e senape.",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 186
  },
  {
    "id": 2679,
    "name": "Fusilli al Limone Frà Luca 500gr",
    "slug": "fusilli-al-limone-fra-luca-500gr",
    "price": 5.5,
    "regularPrice": 5.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "pasta",
    "categoryName": "Pasta",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/08/FUSILLI-LIM-FRA-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/08/FUSILLI-LIM-FRA-scaled.jpg"
    ],
    "shortDescription": "Trofiette all’essenza di limone, trafilate in bronzo, contenenti 500 g di pasta dal gusto unico. La nota delicata di limone rende questa pasta ottima da cucinare con pesce o verdure, ma anche semplicemente in bianco, secondo la più antica tradizione italiana, con olio e Parmigiano.\n\n Il marchio Frà Luca produce o seleziona il meglio delle produzioni artigianali locali e italiane, rendendosi promotore di tutte le eccellenze territoriali.",
    "description": "Ingredienti:  Semola di Grano Duro, Acqua, Limone, Aroma.",
    "brandLine": "Laboratorio Fra' Luca",
    "hasGardaLemon": true,
    "featuredRank": 187
  },
  {
    "id": 2677,
    "name": "Aceto Balsamico di Modena 500ml",
    "slug": "aceto-balsamico-di-modena-500ml",
    "price": 11.5,
    "regularPrice": 11.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "olio-e-aceto",
    "categoryName": "Olio e Aceto",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/08/ACETO-BERTONI-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/08/ACETO-BERTONI-scaled.jpg"
    ],
    "shortDescription": "",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 188
  },
  {
    "id": 2625,
    "name": "Essenzolio El Botegher 250ml",
    "slug": "essenzolio-el-botegher-250ml",
    "price": 11.9,
    "regularPrice": 11.9,
    "onSale": false,
    "inStock": true,
    "categorySlug": "olio-e-aceto",
    "categoryName": "Olio e Aceto",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/08/ESSENZOLIO-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/08/ESSENZOLIO-scaled.jpg"
    ],
    "shortDescription": "Condimento “Essenzolio” a base di olio d’oliva e limone.\n\n Olio ottenuto attraverso la frangitura contemporanea di oliva e limonea freddo.\n\n 100% MADE IN ITALY",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 189
  },
  {
    "id": 2605,
    "name": "Latta Extra Vergine di Oliva El Botegher 500ml",
    "slug": "olio-extra-vergine-di-oliva-latta-0-5cl",
    "price": 16.5,
    "regularPrice": 16.5,
    "onSale": false,
    "inStock": true,
    "categorySlug": "olio-e-aceto",
    "categoryName": "Olio e Aceto",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/08/LATTA-OLIO-EXTRAVEG-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/08/LATTA-OLIO-EXTRAVEG-scaled.jpg"
    ],
    "shortDescription": "Latta Olio Extravergine di Oliva.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 190
  },
  {
    "id": 2588,
    "name": "Olio  Piccante Jalapeno El Botegher Incartato 500ml",
    "slug": "olio-piccante-jalapeno-el-botegher-incartato-500ml",
    "price": 16.9,
    "regularPrice": 16.9,
    "onSale": false,
    "inStock": true,
    "categorySlug": "olio-e-aceto",
    "categoryName": "Olio e Aceto",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/08/INCARTATO-PEPERONC-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/08/INCARTATO-PEPERONC-scaled.jpg"
    ],
    "shortDescription": "",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 191
  },
  {
    "id": 2586,
    "name": "Olio Extravergine d’ Oliva El Botegher Incartato 500ml",
    "slug": "olio-el-botegher-500ml-incartato",
    "price": 16.9,
    "regularPrice": 16.9,
    "onSale": false,
    "inStock": true,
    "categorySlug": "olio-e-aceto",
    "categoryName": "Olio e Aceto",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/08/INCARTATO-EXTRAVERGINE-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/08/INCARTATO-EXTRAVERGINE-scaled.jpg"
    ],
    "shortDescription": "Condimento Olio Extravergine d’Oliva 500ml ottenuto attraverso la frangitura contemporanea di oliva.\n\n Il marchio El Botegher seleziona il meglio delle produzioni artigianali locali e italiane rendendosi promotore di tutte le eccellenze territoriali.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": false,
    "featuredRank": 192
  },
  {
    "id": 2579,
    "name": "Olio Casa Campaldo 500ml",
    "slug": "olio-campaldo-500ml",
    "price": 23.9,
    "regularPrice": 23.9,
    "onSale": false,
    "inStock": true,
    "categorySlug": "olio-e-aceto",
    "categoryName": "Olio e Aceto",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/08/CAMPALDO-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/08/CAMPALDO-scaled.jpg"
    ],
    "shortDescription": "Olio extravergine di Oliva Campaldo prende il nome dall’omonima località a nord di Limone sul Garda, paesino della sponda bresciana del Lago di Garda.\n\n Spremuto a freddo, ha un colore verde, un profumo intenso e un gusto delicato. Ottimo per condire pesce e carne grigliata, zuppe e verdure, sia cotte che crude. Inoltre è ideale da utilizzare per guarnire bruschette da aperitivo e per completare piatti.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 193
  },
  {
    "id": 2565,
    "name": "Olio Casa Campaldo Integrale 500ml",
    "slug": "olio-campaldo-integrale-500ml",
    "price": 23.9,
    "regularPrice": 23.9,
    "onSale": false,
    "inStock": true,
    "categorySlug": "olio-e-aceto",
    "categoryName": "Olio e Aceto",
    "image": "https://www.elbotegher.com/wp-content/uploads/2024/08/CAMPALDO-INTEGR-scaled.jpg",
    "images": [
      "https://www.elbotegher.com/wp-content/uploads/2024/08/CAMPALDO-INTEGR-scaled.jpg"
    ],
    "shortDescription": "Olio Extravergine di Oliva Campaldo prende il nome dall’omonima località a nord di Limone sul Garda, paesino della sponda bresciana del Lago di Garda.\n\n La categoria Integrale ha un profumo e un gusto più intensi e carichi. Ottimo per condire pesce e carne grigliata, zuppe e verdure sia cotte che crude. Inoltre è ideale da utilizzare per guarnire bruschette da aperitivo e per completare piatti.",
    "description": "",
    "brandLine": "El Botegher",
    "hasGardaLemon": true,
    "featuredRank": 194
  }
];
