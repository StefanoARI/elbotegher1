import { useState, type FormEvent } from "react";
import {
  ArrowLeft,
  Calendar,
  Check,
  Gift,
  Mail,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Store,
  Truck,
} from "lucide-react";
import type { Product } from "../data/catalog";
import { ASSETS, COMPANY_INFO } from "../data/storeContent";
import { TRANSLATIONS, type Locale } from "../i18n/translations";
import { GdprConsentBlock } from "./GdprCompliance";
import { formatEuro } from "./ProductCard";

export const GIFT_CARD_PRESET_AMOUNTS = [25, 50, 100, 150, 200] as const;

export type GiftCardTheme = "limonaia" | "bottega" | "terracotta";

export function buildGiftCardProduct(
  amount: number,
  theme: GiftCardTheme,
  recipientName?: string
): Product {
  const safeAmount = Math.max(15, Math.min(500, Math.round(amount)));
  const themeLabel =
    theme === "limonaia"
      ? "Limonaia Oro"
      : theme === "bottega"
        ? "Bottega Notte"
        : "Terracotta del Garda";
  const recipientSuffix = recipientName?.trim() ? ` · Per ${recipientName.trim()}` : "";

  return {
    id: 9000 + safeAmount,
    name: `Gift Card El Botegher ${formatEuro(safeAmount)} (${themeLabel})${recipientSuffix}`,
    slug: `gift-card-${safeAmount}-${theme}`,
    price: safeAmount,
    regularPrice: safeAmount,
    onSale: false,
    inStock: true,
    categorySlug: "gift-card",
    categoryName: "Gift Card Digitale",
    image: ASSETS.heroLimonaia,
    images: [ASSETS.heroLimonaia],
    shortDescription:
      "Buono regalo digitale ufficiale El Botegher valido 24 mesi online e in tutte le nostre botteghe di Limone sul Garda.",
    description:
      "Consegna digitale immediata via email senza costi di spedizione (0 kg). Utilizzabile su tutto il catalogo online e nelle botteghe del Lago di Garda.",
    brandLine: "El Botegher",
    hasGardaLemon: true,
    featuredRank: 1,
  };
}

interface GiftCardPageProps {
  locale: Locale;
  onBackToShop: () => void;
  onAddGiftCardToCart: (product: Product) => void;
  onOpenPolicy: () => void;
}

export function GiftCardPage({
  locale,
  onBackToShop,
  onAddGiftCardToCart,
  onOpenPolicy,
}: GiftCardPageProps) {
  const t = TRANSLATIONS[locale].giftCard;
  const todayStr = new Date().toISOString().split("T")[0];

  const [selectedPreset, setSelectedPreset] = useState<number | "custom">(100);
  const [customAmount, setCustomAmount] = useState("75");
  const [theme, setTheme] = useState<GiftCardTheme>("limonaia");
  const [deliveryMode, setDeliveryMode] = useState<"friend" | "self">("friend");
  const [recipientName, setRecipientName] = useState("");
  const [recipientEmail, setRecipientEmail] = useState("");
  const [senderName, setSenderName] = useState("");
  const [deliveryDate, setDeliveryDate] = useState(todayStr);
  const [message, setMessage] = useState("");
  const [gdprAccepted, setGdprAccepted] = useState(false);
  const [addedSuccess, setAddedSuccess] = useState(false);

  const parsedCustom = parseInt(customAmount, 10);
  const effectiveAmount =
    selectedPreset === "custom"
      ? Number.isNaN(parsedCustom)
        ? 50
        : Math.max(15, Math.min(500, parsedCustom))
      : selectedPreset;

  const themeConfig: Record<
    GiftCardTheme,
    {
      cardBg: string;
      border: string;
      accent: string;
      textPrimary: string;
      textMuted: string;
      chipBg: string;
      label: string;
    }
  > = {
    limonaia: {
      cardBg: "bg-gradient-to-br from-[#faf6eb] via-[#f5ebd2] to-[#ead8a8]",
      border: "border-[#d8bc6d]",
      accent: "text-[#7b5c06]",
      textPrimary: "text-[#17201a]",
      textMuted: "text-[#544c3a]",
      chipBg: "bg-[#17201a] text-[#e9cb6b]",
      label: t.designLimonaia,
    },
    bottega: {
      cardBg: "bg-gradient-to-br from-[#17201a] via-[#1f2c24] to-[#0f1611]",
      border: "border-[#394b3f]",
      accent: "text-[#e9cb6b]",
      textPrimary: "text-white",
      textMuted: "text-[#cfc9bc]",
      chipBg: "bg-[#e9cb6b] text-[#17201a]",
      label: t.designBottega,
    },
    terracotta: {
      cardBg: "bg-gradient-to-br from-[#8c3227] via-[#a33e32] to-[#69221a]",
      border: "border-[#c86a5e]",
      accent: "text-[#fce39c]",
      textPrimary: "text-white",
      textMuted: "text-[#f2d6d2]",
      chipBg: "bg-white/15 text-white border border-white/25",
      label: t.designTerracotta,
    },
  };

  const activeTheme = themeConfig[theme];

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!gdprAccepted) return;
    if (deliveryMode === "friend" && (!recipientName.trim() || !recipientEmail.trim())) return;
    if (!senderName.trim()) return;

    const giftProduct = buildGiftCardProduct(
      effectiveAmount,
      theme,
      deliveryMode === "friend" ? recipientName : senderName
    );
    onAddGiftCardToCart(giftProduct);
    setAddedSuccess(true);
    setTimeout(() => setAddedSuccess(false), 3500);
  }

  return (
    <div className="bg-[#faf8f4] min-h-screen py-6 sm:py-10">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 space-y-10">
        {/* Top Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#e5e0d5]">
          <button
            type="button"
            onClick={onBackToShop}
            className="inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 rounded-lg bg-white border border-[#dcd5c7] text-xs font-medium text-[#17201a] hover:bg-[#f2efe8] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t.backToShop}</span>
          </button>

          <div className="flex flex-wrap items-center gap-2 text-xs text-[#615d52]">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#e5e0d5]">
              <Mail className="w-3.5 h-3.5 text-[#7b5c06]" />
              <span>{t.badgeZeroShipping}</span>
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#e5e0d5]">
              <Store className="w-3.5 h-3.5 text-[#7b5c06]" />
              <span>{t.badgeStores}</span>
            </span>
          </div>
        </div>

        {/* Hero Heading */}
        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#7b5c06]">
            {t.eyebrow}
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#17201a] leading-[1.06]">
            {t.title}
          </h1>
          <p className="text-sm sm:text-base text-[#423f37] leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* Main Split Layout: Live Interactive Card Preview Left + Configurator Form Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Live Digital Gift Card Preview + Perks */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
            <div
              className={`relative rounded-2xl border-2 p-6 sm:p-7 shadow-xl overflow-hidden transition-colors duration-300 aspect-[1.58/1] flex flex-col justify-between ${activeTheme.cardBg} ${activeTheme.border}`}
            >
              {/* Subtle Decorative Crest Backdrop */}
              <div
                className="absolute -right-10 -top-10 w-44 h-44 rounded-full bg-white/10 blur-xl pointer-events-none"
                aria-hidden="true"
              />

              <div className="relative z-10 flex items-start justify-between gap-3">
                <div>
                  <span className={`text-[10px] font-semibold uppercase tracking-[0.18em] ${activeTheme.accent}`}>
                    {t.previewLabel}
                  </span>
                  <div className={`font-editorial text-2xl sm:text-3xl font-semibold mt-0.5 ${activeTheme.textPrimary}`}>
                    El Botegher
                  </div>
                  <p className={`text-[11px] ${activeTheme.textMuted}`}>
                    Limone sul Garda · Lago di Garda
                  </p>
                </div>

                <div className={`px-3 py-1.5 rounded-lg font-mono text-lg sm:text-xl font-bold tabular-nums shadow-sm ${activeTheme.chipBg}`}>
                  {formatEuro(effectiveAmount)}
                </div>
              </div>

              <div className="relative z-10 space-y-2.5">
                <p className={`font-editorial italic text-sm sm:text-base line-clamp-2 ${activeTheme.textPrimary}`}>
                  “{message.trim() || t.previewDefaultMsg}”
                </p>

                <div className={`pt-3 border-t border-current/15 flex flex-wrap items-center justify-between gap-2 text-xs ${activeTheme.textMuted}`}>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                    <span>
                      {t.previewFor}:{" "}
                      <strong className={activeTheme.textPrimary}>
                        {deliveryMode === "friend"
                          ? recipientName.trim() || "—"
                          : senderName.trim() || "—"}
                      </strong>
                    </span>
                    <span>
                      {t.previewFrom}:{" "}
                      <strong className={activeTheme.textPrimary}>
                        {senderName.trim() || "—"}
                      </strong>
                    </span>
                  </div>
                  <span className={`font-mono text-[10px] tracking-wider uppercase ${activeTheme.accent}`}>
                    GARDA-GIFT-2026
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Guarantees */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
              <div className="p-4 bg-white border border-[#e5e0d5] rounded-xl flex items-start gap-3">
                <Truck className="w-4 h-4 text-[#1b5e3a] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-sans text-xs font-semibold text-[#17201a]">
                    {t.shippingNoteTitle}
                  </h3>
                  <p className="text-xs text-[#5c594f] mt-0.5 leading-relaxed">
                    {t.shippingNoteBody}
                  </p>
                </div>
              </div>

              <div className="p-4 bg-white border border-[#e5e0d5] rounded-xl flex items-center justify-between gap-3 text-xs text-[#423f37]">
                <span className="inline-flex items-center gap-2 font-medium text-[#17201a]">
                  <ShieldCheck className="w-4 h-4 text-[#7b5c06]" />
                  <span>{t.badgeValidity}</span>
                </span>
                <span className="font-mono text-[11px] text-[#615d52]">{COMPANY_INFO.email}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Configurator & GDPR Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 bg-white border border-[#e5e0d5] rounded-2xl p-5 sm:p-7 space-y-6 shadow-sm"
          >
            {/* Step 1: Denomination */}
            <div className="space-y-3">
              <h2 className="font-sans text-sm font-semibold text-[#17201a]">
                {t.stepAmount}
              </h2>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {GIFT_CARD_PRESET_AMOUNTS.map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => setSelectedPreset(amt)}
                    className={`min-h-[44px] px-3 py-2 rounded-xl border font-mono text-sm font-semibold tabular-nums transition-colors ${
                      selectedPreset === amt
                        ? "bg-[#17201a] text-[#e9cb6b] border-[#17201a]"
                        : "bg-[#faf8f4] text-[#17201a] border-[#dcd5c7] hover:bg-[#efece4]"
                    }`}
                  >
                    €{amt}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setSelectedPreset("custom")}
                  className={`min-h-[44px] px-2.5 py-2 rounded-xl border text-xs font-semibold transition-colors ${
                    selectedPreset === "custom"
                      ? "bg-[#17201a] text-[#e9cb6b] border-[#17201a]"
                      : "bg-[#faf8f4] text-[#17201a] border-[#dcd5c7] hover:bg-[#efece4]"
                  }`}
                >
                  € ...
                </button>
              </div>

              {selectedPreset === "custom" && (
                <div className="p-3.5 bg-[#faf8f4] border border-[#e5e0d5] rounded-xl space-y-1.5">
                  <label
                    htmlFor="gift-custom-amount"
                    className="block text-xs font-medium text-[#17201a]"
                  >
                    {t.customAmountLabel}
                  </label>
                  <input
                    id="gift-custom-amount"
                    type="number"
                    min={15}
                    max={500}
                    step={1}
                    value={customAmount}
                    onChange={(e) => setCustomAmount(e.target.value)}
                    className="w-full sm:w-48 min-h-[42px] px-3.5 py-2 text-sm font-mono bg-white border border-[#dcd5c7] rounded-lg"
                  />
                  <p className="text-[11px] text-[#615d52]">{t.customAmountHint}</p>
                </div>
              )}
            </div>

            {/* Step 2: Card Theme */}
            <div className="space-y-3 pt-4 border-t border-[#efece4]">
              <h2 className="font-sans text-sm font-semibold text-[#17201a]">
                {t.stepDesign}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {(["limonaia", "bottega", "terracotta"] as const).map((themeKey) => {
                  const cfg = themeConfig[themeKey];
                  const active = theme === themeKey;
                  return (
                    <button
                      key={themeKey}
                      type="button"
                      onClick={() => setTheme(themeKey)}
                      className={`p-3 rounded-xl border-2 text-left flex items-center gap-3 transition-colors ${
                        active
                          ? "border-[#17201a] bg-[#faf8f4]"
                          : "border-[#e5e0d5] bg-white hover:border-[#cfc7b6]"
                      }`}
                    >
                      <span
                        className={`w-7 h-7 rounded-lg border shrink-0 ${cfg.cardBg} ${cfg.border}`}
                      />
                      <span className="text-xs font-semibold text-[#17201a]">{cfg.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Delivery & Personalization */}
            <div className="space-y-4 pt-4 border-t border-[#efece4]">
              <h2 className="font-sans text-sm font-semibold text-[#17201a]">
                {t.stepDelivery}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setDeliveryMode("friend")}
                  className={`min-h-[42px] px-3.5 py-2 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 transition-colors ${
                    deliveryMode === "friend"
                      ? "bg-[#17201a] text-white border-[#17201a]"
                      : "bg-[#faf8f4] text-[#423f37] border-[#dcd5c7]"
                  }`}
                >
                  <Gift className="w-4 h-4" />
                  <span>{t.deliverToFriend}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDeliveryMode("self")}
                  className={`min-h-[42px] px-3.5 py-2 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 transition-colors ${
                    deliveryMode === "self"
                      ? "bg-[#17201a] text-white border-[#17201a]"
                      : "bg-[#faf8f4] text-[#423f37] border-[#dcd5c7]"
                  }`}
                >
                  <Mail className="w-4 h-4" />
                  <span>{t.deliverToSelf}</span>
                </button>
              </div>

              {deliveryMode === "friend" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    value={recipientName}
                    onChange={(e) => setRecipientName(e.target.value)}
                    placeholder={t.recipientName}
                    className="min-h-[42px] px-3.5 py-2 text-sm bg-[#faf8f4] border border-[#dcd5c7] rounded-lg"
                  />
                  <input
                    type="email"
                    required
                    value={recipientEmail}
                    onChange={(e) => setRecipientEmail(e.target.value)}
                    placeholder={t.recipientEmail}
                    className="min-h-[42px] px-3.5 py-2 text-sm bg-[#faf8f4] border border-[#dcd5c7] rounded-lg"
                  />
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder={t.senderName}
                  className="min-h-[42px] px-3.5 py-2 text-sm bg-[#faf8f4] border border-[#dcd5c7] rounded-lg"
                />
                <div className="relative">
                  <Calendar className="w-4 h-4 text-[#7b5c06] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="date"
                    min={todayStr}
                    value={deliveryDate}
                    onChange={(e) => setDeliveryDate(e.target.value)}
                    aria-label={t.deliveryDate}
                    className="w-full min-h-[42px] pl-10 pr-3.5 py-2 text-sm bg-[#faf8f4] border border-[#dcd5c7] rounded-lg"
                  />
                </div>
              </div>
              <p className="text-[11px] text-[#615d52] -mt-2">{t.immediateNote}</p>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs text-[#615d52]">
                  <label htmlFor="gift-message" className="font-medium text-[#17201a]">
                    {t.messageLabel}
                  </label>
                  <span className="font-mono tabular-nums">{message.length}/200</span>
                </div>
                <textarea
                  id="gift-message"
                  rows={3}
                  maxLength={200}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.messagePlaceholder}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#faf8f4] border border-[#dcd5c7] rounded-lg"
                />
              </div>

              <GdprConsentBlock
                idPrefix="giftcard-form"
                locale={locale}
                privacyAccepted={gdprAccepted}
                onPrivacyChange={setGdprAccepted}
                onOpenPolicy={onOpenPolicy}
              />

              <button
                type="submit"
                className="w-full min-h-[50px] px-6 py-3 rounded-xl bg-[#17201a] text-[#faf8f4] text-sm font-semibold hover:bg-[#2a382f] transition-colors flex items-center justify-center gap-2 tabular-nums"
              >
                <ShoppingBag className="w-4 h-4 text-[#e9cb6b]" />
                <span>
                  {t.addToCartBtn} · {formatEuro(effectiveAmount)}
                </span>
              </button>

              {addedSuccess && (
                <div className="p-3.5 rounded-xl bg-[#e9f2ec] border border-[#b9d8c4] text-xs font-medium text-[#1b5e3a] flex items-center gap-2">
                  <Check className="w-4 h-4 shrink-0" />
                  <span>{t.addedHint}</span>
                </div>
              )}
            </div>
          </form>
        </div>

        {/* How It Works 3-Column Editorial Band */}
        <section className="pt-8 border-t border-[#e5e0d5] space-y-5">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#7b5c06]">
            <Sparkles className="w-4 h-4" />
            <span>{t.howItWorksTitle}</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {t.steps.map((step, index) => (
              <div
                key={step.title}
                className="p-5 bg-white border border-[#e5e0d5] rounded-2xl space-y-2"
              >
                <span className="inline-flex w-7 h-7 rounded-full bg-[#fef7db] border border-[#eab308] text-[#7b5c06] font-mono text-xs font-bold items-center justify-center">
                  {index + 1}
                </span>
                <h3 className="font-editorial text-xl font-semibold text-[#17201a]">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#423f37] leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
