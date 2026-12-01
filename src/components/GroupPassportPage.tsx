import { useState } from "react";
import {
  ArrowLeft,
  MapPin,
  FileText,
  ExternalLink,
  ShoppingBag,
  Utensils,
  BedDouble,
} from "lucide-react";
import { COMPANY_INFO } from "../data/storeContent";
import { TRANSLATIONS, type Locale } from "../i18n/translations";

export type PassportCategory = "shop" | "restaurant" | "hotel";

export interface PassportVenue {
  num: number;
  name: string;
  address: string;
  category: PassportCategory;
  /** Map pin coordinates (%) calibrated on /assets/passaporto_mappa_limone.jpg */
  xPct: number;
  yPct: number;
  highlightNote: Record<Locale, string>;
  hasOnlineStore?: boolean;
}

export const PASSPORT_VENUES: PassportVenue[] = [
  // SHOP (1–8 · Yellow / Gold)
  {
    num: 1,
    name: "FRA LUCA",
    address: "Via Caldogno, 1",
    category: "shop",
    xPct: 60.5,
    yPct: 48.0,
    highlightNote: {
      it: "Produzione propria dal 2021: Limoncino, liquori, marmellate e specialità tipiche.",
      en: "In-house production since 2021: Limoncino, liqueurs, jams & local specialties.",
      de: "Eigene Produktion seit 2021: Limoncino, Liköre, Marmeladen & Spezialitäten.",
    },
    hasOnlineStore: true,
  },
  {
    num: 2,
    name: "EL BORG",
    address: "Via Rovina, 6/A",
    category: "shop",
    xPct: 81.8,
    yPct: 49.8,
    highlightNote: {
      it: "Bottega nel cuore storico di Limone con selezioni enogastronomiche gardesane.",
      en: "Historic alley boutique offering Lake Garda gourmet selections.",
      de: "Feinkost-Boutique in den historischen Gassen von Limone.",
    },
  },
  {
    num: 3,
    name: "NEGOZIO CALZATURE",
    address: "Via Comboni, 12/14",
    category: "shop",
    xPct: 83.2,
    yPct: 46.5,
    highlightNote: {
      it: "Calzature italiane selezionate, pelletteria e stile mediterraneo estivo.",
      en: "Selected Italian footwear, leather goods & Mediterranean style.",
      de: "Ausgewählte italienische Schuhe, Lederwaren & sommerlicher Stil.",
    },
  },
  {
    num: 4,
    name: "LA BOUTIQUE",
    address: "Via Porto, 7/9",
    category: "shop",
    xPct: 90.6,
    yPct: 37.6,
    highlightNote: {
      it: "Abbigliamento, accessori e sede direzionale Oscar S. Beni sul Porto Vecchio.",
      en: "Apparel, accessories & Oscar S. Beni headquarters by the Old Harbor.",
      de: "Mode, Accessoires & Sitz der Gruppe Oscar S. Beni am Alten Hafen.",
    },
  },
  {
    num: 5,
    name: "EL BOTTEGHER",
    address: "Piazza Garibaldi, 1",
    category: "shop",
    xPct: 86.4,
    yPct: 44.5,
    highlightNote: {
      it: "La bottega storica aperta nel 2008 · Flagship dell'e-commerce ufficiale.",
      en: "Our historic flagship opened in 2008 · Heart of this online store.",
      de: "Unser Stammgeschäft seit 2008 · Flaggschiff dieses Online-Shops.",
    },
    hasOnlineStore: true,
  },
  {
    num: 6,
    name: "AL VAPOUR",
    address: "Via Porto, 21",
    category: "shop",
    xPct: 93.8,
    yPct: 37.6,
    highlightNote: {
      it: "Profumeria botanica, cosmetica agli agrumi del Garda ed essenze per la casa.",
      en: "Botanical perfumery, Garda citrus skincare & home fragrances.",
      de: "Botanische Parfümerie, Zitronen-Kosmetik & Raumdüfte.",
    },
    hasOnlineStore: true,
  },
  {
    num: 7,
    name: "ORTO MIO",
    address: "Via Porto, 31",
    category: "shop",
    xPct: 96.6,
    yPct: 41.5,
    highlightNote: {
      it: "Conserve contadine, olio extravergine del Garda, pasta al limone e salse.",
      en: "Farmhouse preserves, Garda extra virgin oil, lemon pasta & sauces.",
      de: "Bauern-Konserven, Gardasee-Olivenöl, Zitronenpasta & Saucen.",
    },
    hasOnlineStore: true,
  },
  {
    num: 8,
    name: "LA BANCA",
    address: "Via Comboni, 24",
    category: "shop",
    xPct: 79.9,
    yPct: 46.5,
    highlightNote: {
      it: "Pasticceria tipica, delizie al limone e dolci artigianali gardesani.",
      en: "Signature lemon delicacies, pastries & artisanal confections.",
      de: "Zitronen-Spezialitäten, Feingebäck & süße Manufakturprodukte.",
    },
    hasOnlineStore: true,
  },

  // RESTAURANT (10–16 · Ink Charcoal)
  {
    num: 10,
    name: "LA DOLCE VITA",
    address: "Via Nanzello, 12",
    category: "restaurant",
    xPct: 14.5,
    yPct: 84.8,
    highlightNote: {
      it: "Ristorante panoramico immerso nel verde con cucina italiana e vista lago.",
      en: "Panoramic restaurant surrounded by olive groves with Italian dining.",
      de: "Panoramarestaurant im Grünen mit italienischer Küche und Seeblick.",
    },
  },
  {
    num: 11,
    name: "DALCO",
    address: "Via Prealzo, 4",
    category: "restaurant",
    xPct: 34.1,
    yPct: 4.5,
    highlightNote: {
      it: "Cucina tradizionale e accoglienza familiare sulla collina di Limone sul Garda.",
      en: "Traditional Lake Garda cuisine on the sunny hillside above Limone.",
      de: "Traditionelle Küche und Gastfreundschaft auf den Hügeln von Limone.",
    },
  },
  {
    num: 12,
    name: "DAL BIGAROLA",
    address: "Via IV Novembre, 42/44",
    category: "restaurant",
    xPct: 53.2,
    yPct: 65.2,
    highlightNote: {
      it: "Storica osteria e cucina di lago lungo la passeggiata principale.",
      en: "Historic lakeside kitchen serving fresh fish and regional pastas.",
      de: "Traditionsreiche Küche mit Seefisch und regionaler Pasta.",
    },
  },
  {
    num: 13,
    name: "GARDEN L’ANDRUNÈL",
    address: "Via Concordia, 8",
    category: "restaurant",
    xPct: 84.8,
    yPct: 45.5,
    highlightNote: {
      it: "Giardino segreto nel centro storico per pranzi all'aperto e aperitivi agrumati.",
      en: "Secret garden dining in the old town for lunches & citrus aperitifs.",
      de: "Versteckter Garten in der Altstadt für Mittagessen & Aperitivo.",
    },
  },
  {
    num: 14,
    name: "SCALONI 20",
    address: "Via Castello, 20",
    category: "restaurant",
    xPct: 92.6,
    yPct: 26.5,
    highlightNote: {
      it: "Terrazza suggestiva tra le scale fiorite del borgo antico sopra il porto.",
      en: "Scenic terrace tucked among flowered steps above the old harbor.",
      de: "Malerische Terrasse zwischen den Blumenstufen über dem Hafen.",
    },
  },
  {
    num: 15,
    name: "DELIZIA AL LIMONE",
    address: "Via Porto, 19",
    category: "restaurant",
    xPct: 92.4,
    yPct: 34.2,
    highlightNote: {
      it: "Gastronomia, dessert iconici al limone e vista diretta sul Porto Vecchio.",
      en: "Signature lemon desserts & dining directly overlooking the Old Harbor.",
      de: "Berühmte Zitronen-Desserts direkt am Alten Hafen von Limone.",
    },
  },
  {
    num: 16,
    name: "DAL PIASAROT",
    address: "Via Porto, 32",
    category: "restaurant",
    xPct: 97.6,
    yPct: 45.8,
    highlightNote: {
      it: "Piatti di lago e specialità alla brace sul lungolago di Limone.",
      en: "Lake specialties & Mediterranean grill along the waterfront.",
      de: "Seespezialitäten und Grillgerichte direkt an der Uferpromenade.",
    },
  },

  // HOTEL (17–19 · Terracotta Red)
  {
    num: 17,
    name: "HOTEL MERCEDES",
    address: "Via Nanzello, 12",
    category: "hotel",
    xPct: 12.6,
    yPct: 87.0,
    highlightNote: {
      it: "Ospitalità 3 stelle tra ulivi secolari, piscina panoramica e vista sul Garda.",
      en: "3-star hospitality surrounded by olive trees with panoramic lake views.",
      de: "3-Sterne-Haus zwischen alten Olivenbäumen mit Pool & Seeblick.",
    },
  },
  {
    num: 18,
    name: "RESIDENCE DALCO",
    address: "Via Prealzo, 4",
    category: "hotel",
    xPct: 37.8,
    yPct: 6.2,
    highlightNote: {
      it: "Appartamenti luminosi e quiete collinare a pochi minuti dal centro.",
      en: "Bright holiday apartments in a peaceful hillside setting.",
      de: "Helle Ferienapartments in ruhiger Hanglage nahe dem Zentrum.",
    },
  },
  {
    num: 19,
    name: "CASA L’ANDRUNEL",
    address: "Via Concordia, 8",
    category: "hotel",
    xPct: 84.0,
    yPct: 41.8,
    highlightNote: {
      it: "Camere di charme nel borgo storico a due passi dal lungolago e dai negozi.",
      en: "Charming rooms nestled in the historic old town near the lakefront.",
      de: "Charmante Zimmer mitten in der Altstadt, wenige Schritte vom See.",
    },
  },
];

interface GroupPassportPageProps {
  locale: Locale;
  onBackToShop: () => void;
}

export function GroupPassportPage({
  locale,
  onBackToShop,
}: GroupPassportPageProps) {
  const t = TRANSLATIONS[locale].group;
  const [filter, setFilter] = useState<"all" | PassportCategory>("all");
  const [selectedNum, setSelectedNum] = useState<number>(5);

  const selectedVenue =
    PASSPORT_VENUES.find((v) => v.num === selectedNum) ?? PASSPORT_VENUES[4];

  const shops = PASSPORT_VENUES.filter((v) => v.category === "shop");
  const restaurants = PASSPORT_VENUES.filter((v) => v.category === "restaurant");
  const hotels = PASSPORT_VENUES.filter((v) => v.category === "hotel");

  const visibleOnMap = PASSPORT_VENUES.filter(
    (v) => filter === "all" || v.category === filter
  );

  function getCategoryColors(cat: PassportCategory) {
    switch (cat) {
      case "shop":
        return {
          pinBg: "bg-[#f2c12e]",
          pinText: "text-[#17201a]",
          border: "border-[#eab308]",
          pillBg: "bg-[#fef7db] text-[#7b5c06]",
          label: "Shop",
        };
      case "restaurant":
        return {
          pinBg: "bg-[#17201a]",
          pinText: "text-white",
          border: "border-[#17201a]",
          pillBg: "bg-[#eae5da] text-[#17201a]",
          label: "Restaurant",
        };
      case "hotel":
        return {
          pinBg: "bg-[#c84b3c]",
          pinText: "text-white",
          border: "border-[#c84b3c]",
          pillBg: "bg-[#fdeae8] text-[#9e3326]",
          label: "Hotel",
        };
    }
  }

  return (
    <div className="bg-[#f6f1e9] min-h-screen py-6 sm:py-10">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 space-y-8">
        {/* Top Bar & PDF Action */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#dfd7c8]">
          <button
            type="button"
            onClick={onBackToShop}
            className="inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 rounded-lg bg-white border border-[#dcd5c7] text-xs font-medium text-[#17201a] hover:bg-[#faf8f4] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t.backToShop}</span>
          </button>

          <a
            href="/assets/aistudio/Pura_Srl_-_Presentazione_Passaporto_fbf94138.pdf"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-lg bg-[#17201a] text-[#faf8f4] text-xs font-medium hover:bg-[#2a382f] transition-colors"
          >
            <FileText className="w-3.5 h-3.5 text-[#e9cb6b]" />
            <span>{t.openPdfBtn}</span>
          </a>
        </div>

        {/* Hero Heading mirroring the PDF layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
          <div className="lg:col-span-6 space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#b54539]">
              {t.eyebrow}
            </p>
            <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#17201a] leading-[1.05]">
              {t.title}
            </h1>
            <p className="text-sm text-[#615d52]">
              {t.subtitle} · <span className="font-semibold text-[#17201a]">{COMPANY_INFO.legalName}</span>
            </p>
          </div>

          <div className="lg:col-span-6 p-4 sm:p-5 bg-white/80 border border-[#e2dacb] rounded-2xl">
            <p className="text-xs sm:text-sm leading-relaxed text-[#423f37]">
              {t.introQuote}
            </p>
          </div>
        </div>

        {/* Color-coded Category Tabs matching PDF (Yellow Shop · Charcoal Restaurant · Terracotta Hotel) */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
          <button
            type="button"
            onClick={() => setFilter("all")}
            className={`min-h-[40px] px-4 py-2 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
              filter === "all"
                ? "bg-[#17201a] text-white border-[#17201a]"
                : "bg-white text-[#423f37] border-[#dcd5c7] hover:bg-[#faf8f4]"
            }`}
          >
            {t.allActivities}
          </button>

          <button
            type="button"
            onClick={() => setFilter("shop")}
            className={`min-h-[40px] px-4 py-2 rounded-xl text-xs font-semibold border-2 transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-2 ${
              filter === "shop"
                ? "bg-[#f2c12e] text-[#17201a] border-[#d9a614]"
                : "bg-white text-[#17201a] border-[#eab308] hover:bg-[#fef7db]"
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Shop (1–8)</span>
          </button>

          <button
            type="button"
            onClick={() => setFilter("restaurant")}
            className={`min-h-[40px] px-4 py-2 rounded-xl text-xs font-semibold border-2 transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-2 ${
              filter === "restaurant"
                ? "bg-[#17201a] text-white border-[#17201a]"
                : "bg-white text-[#17201a] border-[#17201a] hover:bg-[#eae5da]"
            }`}
          >
            <Utensils className="w-3.5 h-3.5" />
            <span>Restaurant (10–16)</span>
          </button>

          <button
            type="button"
            onClick={() => setFilter("hotel")}
            className={`min-h-[40px] px-4 py-2 rounded-xl text-xs font-semibold border-2 transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-2 ${
              filter === "hotel"
                ? "bg-[#c84b3c] text-white border-[#c84b3c]"
                : "bg-white text-[#9e3326] border-[#c84b3c] hover:bg-[#fdeae8]"
            }`}
          >
            <BedDouble className="w-3.5 h-3.5" />
            <span>Hotel (17–19)</span>
          </button>
        </div>

        {/* Main 2-Column PDF Digital Replication: Map Left + Active Spotlight, Color-coded Lists Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Interactive Illustrated Map + Selected Venue Card */}
          <div className="lg:col-span-7 space-y-4">
            <div className="bg-white border border-[#dcd5c7] rounded-2xl p-3 sm:p-4 shadow-sm space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 px-1">
                <h2 className="font-sans text-xs font-semibold text-[#17201a]">
                  {t.mapTitle}
                </h2>
                <span className="text-[11px] text-[#615d52]">Via Porto, 7/9 · Tel. 0365.954291</span>
              </div>

              {/* Exact Illustrated Map from PDF with Interactive Pin Overlay */}
              <div className="relative rounded-xl overflow-hidden border border-[#e5e0d5] bg-[#f4efe4]">
                <img
                  src="/assets/passaporto_mappa_limone.jpg"
                  alt="Mappa illustrata di Limone sul Garda - Circuito Il Passaporto di Limone"
                  className="w-full h-auto block select-none"
                />

                {visibleOnMap.map((venue) => {
                  const colors = getCategoryColors(venue.category);
                  const isSelected = selectedVenue.num === venue.num;
                  return (
                    <button
                      key={venue.num}
                      type="button"
                      onClick={() => setSelectedNum(venue.num)}
                      style={{ left: `${venue.xPct}%`, top: `${venue.yPct}%` }}
                      aria-label={`${venue.num} ${venue.name} - ${venue.address}`}
                      title={`${venue.num}. ${venue.name} (${venue.address})`}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 w-6 h-6 sm:w-7 sm:h-7 rounded-full font-mono text-[11px] sm:text-xs font-bold flex items-center justify-center shadow-md transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                        colors.pinBg
                      } ${colors.pinText} ${
                        isSelected
                          ? "scale-125 ring-4 ring-white z-20"
                          : "hover:scale-110 z-10 opacity-95"
                      }`}
                    >
                      {venue.num}
                    </button>
                  );
                })}
              </div>

              <p className="text-xs text-[#615d52] px-1">{t.mapHint}</p>
            </div>

            {/* Active Venue Passport Detail Card */}
            {(() => {
              const colors = getCategoryColors(selectedVenue.category);
              const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                `${selectedVenue.name} ${selectedVenue.address} Limone sul Garda`
              )}`;

              return (
                <div className={`p-5 bg-white rounded-2xl border-2 ${colors.border} shadow-sm space-y-4`}>
                  <div className="flex items-start gap-3">
                    <span
                      className={`w-10 h-10 rounded-full font-mono text-base font-bold flex items-center justify-center shrink-0 ${colors.pinBg} ${colors.pinText}`}
                    >
                      {selectedVenue.num}
                    </span>
                    <div>
                      <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider ${colors.pillBg}`}>
                        {colors.label}
                      </span>
                      <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#17201a] mt-1">
                        {selectedVenue.name}
                      </h3>
                      <p className="text-xs text-[#5c594f] flex items-center gap-1.5 mt-0.5">
                        <MapPin className="w-3.5 h-3.5 text-[#7b5c06]" />
                        <span>{selectedVenue.address} · 25010 Limone sul Garda (BS)</span>
                      </p>
                    </div>
                  </div>

                  <p className="text-sm text-[#423f37] leading-relaxed">
                    {selectedVenue.highlightNote[locale]}
                  </p>

                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    <a
                      href={mapsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 min-h-[38px] px-4 py-1.5 rounded-lg border border-[#dcd5c7] bg-[#faf8f4] text-xs font-medium text-[#17201a] hover:bg-[#efece4] transition-colors"
                    >
                      <span>{t.directionsBtn}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>

                    {selectedVenue.hasOnlineStore && (
                      <button
                        type="button"
                        onClick={onBackToShop}
                        className="inline-flex items-center gap-1.5 min-h-[38px] px-4 py-1.5 rounded-lg bg-[#17201a] text-white text-xs font-medium hover:bg-[#2a382f] transition-colors"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>{t.visitOnlineShop}</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })()}
          </div>

          {/* Color-coded Directory Columns mirroring the PDF */}
          <div className="lg:col-span-5 space-y-5">
            {/* SHOP CARD (Yellow border & badges 1–8) */}
            {(filter === "all" || filter === "shop") && (
              <div className="bg-white border-2 border-[#eab308] rounded-2xl p-4 sm:p-5 space-y-3">
                <div className="flex items-center justify-between border-b border-[#f5e7b2] pb-2.5">
                  <h3 className="font-editorial text-2xl font-semibold text-[#17201a]">Shop</h3>
                  <span className="text-[11px] font-medium text-[#7b5c06]">{t.shopBadge}</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
                  {shops.map((v) => {
                    const isSelected = selectedVenue.num === v.num;
                    return (
                      <button
                        key={v.num}
                        type="button"
                        onClick={() => setSelectedNum(v.num)}
                        className={`flex items-center gap-3 p-2.5 rounded-xl text-left transition-colors ${
                          isSelected
                            ? "bg-[#fef7db] ring-1 ring-[#eab308]"
                            : "hover:bg-[#faf8f4]"
                        }`}
                      >
                        <span className="w-7 h-7 rounded-full bg-[#f2c12e] text-[#17201a] font-mono text-xs font-bold flex items-center justify-center shrink-0">
                          {v.num}
                        </span>
                        <div className="flex-1 min-w-0">
                          <div className="text-xs font-bold text-[#17201a] truncate">{v.name}</div>
                          <div className="text-[11px] text-[#5c594f] truncate">{v.address}</div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* RESTAURANT CARD (Ink charcoal border & badges 10–16) */}
            {(filter === "all" || filter === "restaurant") && (
              <div className="bg-white border-2 border-[#17201a] rounded-2xl p-4 sm:p-5 space-y-3">
                <div className="flex items-center justify-between border-b border-[#e5e0d5] pb-2.5">
                  <h3 className="font-editorial text-2xl font-semibold text-[#17201a]">Restaurant</h3>
                  <span className="text-[11px] font-medium text-[#5c594f]">{t.restaurantBadge}</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
                  {restaurants.map((v) => {
                    const isSelected = selectedVenue.num === v.num;
                    return (
                      <button
                        key={v.num}
                        type="button"
                        onClick={() => setSelectedNum(v.num)}
                        className={`flex items-center gap-3 p-2.5 rounded-xl text-left transition-colors ${
                          isSelected
                            ? "bg-[#eae5da] ring-1 ring-[#17201a]"
                            : "hover:bg-[#faf8f4]"
                        }`}
                      >
                        <span className="w-7 h-7 rounded-full bg-[#17201a] text-white font-mono text-xs font-bold flex items-center justify-center shrink-0">
                          {v.num}
                        </span>
                        <div className="flex-1 min-w-0">
                          <div className="text-xs font-bold text-[#17201a] truncate">{v.name}</div>
                          <div className="text-[11px] text-[#5c594f] truncate">{v.address}</div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* HOTEL CARD (Terracotta border & badges 17–19) */}
            {(filter === "all" || filter === "hotel") && (
              <div className="bg-white border-2 border-[#c84b3c] rounded-2xl p-4 sm:p-5 space-y-3">
                <div className="flex items-center justify-between border-b border-[#f7dad6] pb-2.5">
                  <h3 className="font-editorial text-2xl font-semibold text-[#17201a]">Hotel</h3>
                  <span className="text-[11px] font-medium text-[#9e3326]">{t.hotelBadge}</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
                  {hotels.map((v) => {
                    const isSelected = selectedVenue.num === v.num;
                    return (
                      <button
                        key={v.num}
                        type="button"
                        onClick={() => setSelectedNum(v.num)}
                        className={`flex items-center gap-3 p-2.5 rounded-xl text-left transition-colors ${
                          isSelected
                            ? "bg-[#fdeae8] ring-1 ring-[#c84b3c]"
                            : "hover:bg-[#faf8f4]"
                        }`}
                      >
                        <span className="w-7 h-7 rounded-full bg-[#c84b3c] text-white font-mono text-xs font-bold flex items-center justify-center shrink-0">
                          {v.num}
                        </span>
                        <div className="flex-1 min-w-0">
                          <div className="text-xs font-bold text-[#17201a] truncate">{v.name}</div>
                          <div className="text-[11px] text-[#5c594f] truncate">{v.address}</div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
