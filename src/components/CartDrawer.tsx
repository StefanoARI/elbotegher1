import { useMemo, useState, type FormEvent } from "react";
import {
  X,
  ShoppingBag,
  Minus,
  Plus,
  Trash2,
  Truck,
  CheckCircle2,
  ArrowRight,
  Tag,
  Scale,
} from "lucide-react";
import { PRODUCTS, type Product } from "../data/catalog";
import { COMPANY_INFO } from "../data/storeContent";
import {
  calculateWeightBasedShipping,
  estimateProductWeightKg,
  getUpsellAndCrossSell,
} from "../utils/shipping";
import { TRANSLATIONS, type Locale } from "../i18n/translations";
import { GdprConsentBlock } from "./GdprCompliance";
import { ProductImage } from "./ProductImage";
import { formatEuro } from "./ProductCard";

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  locale: Locale;
  items: CartItem[];
  recommendedProducts: Product[];
  onClose: () => void;
  onUpdateQty: (productId: number, qty: number) => void;
  onRemove: (productId: number) => void;
  onAddRecommended: (product: Product) => void;
  onClearCart: () => void;
  onOpenPolicy: () => void;
}

export function CartDrawer({
  isOpen,
  locale,
  items,
  recommendedProducts,
  onClose,
  onUpdateQty,
  onRemove,
  onAddRecommended,
  onClearCart,
  onOpenPolicy,
}: CartDrawerProps) {
  const t = TRANSLATIONS[locale].cart;
  const [couponInput, setCouponInput] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);
  const [couponError, setCouponError] = useState("");
  const [step, setStep] = useState<"bag" | "checkout" | "confirmed">("bag");

  // Checkout fields
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [cap, setCap] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"card" | "paypal" | "cod">("card");
  const [checkoutGdpr, setCheckoutGdpr] = useState(false);
  const [checkoutMarketing, setCheckoutMarketing] = useState(false);
  const [orderNumber, setOrderNumber] = useState("");
  const [orderTotalSnapshot, setOrderTotalSnapshot] = useState(0);

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const discount = couponApplied ? subtotal * 0.05 : 0;
  const discountedSubtotal = subtotal - discount;

  const totalWeightKg = items.reduce(
    (sum, item) => sum + estimateProductWeightKg(item.product) * item.quantity,
    0
  );
  const shippingQuote = calculateWeightBasedShipping(totalWeightKg, discountedSubtotal);
  const total = discountedSubtotal + shippingQuote.finalShippingCost;
  const progressPct200 = Math.min(100, (discountedSubtotal / 200) * 100);

  // Dynamic cross-sell & upsell based on items currently in cart
  const dynamicSuggestions = useMemo(() => {
    const cartIds = new Set(items.map((i) => i.product.id));
    if (items.length > 0) {
      const firstItem = items[0].product;
      const { upsells, crossSells } = getUpsellAndCrossSell(firstItem, PRODUCTS);
      const combined = [...crossSells, ...upsells].filter((p) => !cartIds.has(p.id) && p.inStock);
      if (combined.length > 0) return combined.slice(0, 3);
    }
    return recommendedProducts.filter((p) => !cartIds.has(p.id) && p.inStock).slice(0, 3);
  }, [items, recommendedProducts]);

  if (!isOpen) return null;

  function handleApplyCoupon(e: FormEvent) {
    e.preventDefault();
    if (couponInput.trim().toUpperCase() === COMPANY_INFO.newsletterCoupon) {
      setCouponApplied(true);
      setCouponError("");
    } else {
      setCouponError(`Usa il codice ${COMPANY_INFO.newsletterCoupon} per il 5% di sconto.`);
    }
  }

  function handlePlaceOrder(e: FormEvent) {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !address.trim() || !cap.trim() || !checkoutGdpr) return;
    const id = `EB-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderNumber(id);
    setOrderTotalSnapshot(total);
    onClearCart();
    setStep("confirmed");
  }

  function handleCloseReset() {
    if (step === "confirmed") {
      setStep("bag");
    }
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={t.titleBag}
    >
      <div className="fixed inset-0" onClick={handleCloseReset} aria-hidden="true" />
      <aside className="relative z-10 w-full max-w-md bg-[#faf8f4] h-full flex flex-col border-l border-[#e5e0d5] shadow-2xl">
        <div className="flex items-center justify-between px-4 sm:px-6 py-4 sm:py-5 border-b border-[#e5e0d5] bg-white">
          <div>
            <h2 className="font-editorial text-2xl font-semibold text-[#17201a]">
              {step === "bag" && t.titleBag}
              {step === "checkout" && t.titleCheckout}
              {step === "confirmed" && t.titleConfirmed}
            </h2>
            {step === "bag" && (
              <p className="text-xs text-[#615d52] tabular-nums mt-0.5">
                {items.reduce((s, i) => s + i.quantity, 0)} {t.itemsLabel}{" "}
                <strong className="font-mono text-[#17201a]">
                  {shippingQuote.totalWeightKg.toFixed(2).replace(".", ",")} kg
                </strong>
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={handleCloseReset}
            aria-label="Chiudi carrello"
            className="w-10 h-10 rounded-lg border border-[#e5e0d5] flex items-center justify-center text-[#17201a] hover:bg-[#f2efe8] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {step === "confirmed" ? (
          <div className="flex-1 overflow-y-auto p-6 flex flex-col justify-center text-center">
            <div className="w-14 h-14 rounded-full bg-[#e9f2ec] text-[#1b5e3a] flex items-center justify-center mx-auto mb-5">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <p className="text-xs font-mono text-[#7b5c06] uppercase tracking-wider">
              {t.orderNumber} {orderNumber}
            </p>
            <h3 className="font-editorial text-3xl font-semibold text-[#17201a] mt-2">
              {t.thankYou}, {fullName}!
            </h3>
            <p className="text-sm text-[#5c594f] mt-3 leading-relaxed">
              {t.confirmedDesc}
            </p>
            <div className="mt-6 p-4 bg-white border border-[#e5e0d5] rounded-xl text-left text-xs space-y-2 text-[#423f37]">
              <div className="flex justify-between">
                <span>Destinatario</span>
                <span className="font-medium text-[#17201a]">{fullName}</span>
              </div>
              <div className="flex justify-between">
                <span>Indirizzo</span>
                <span className="font-medium text-[#17201a]">
                  {address}, {cap} {city}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Metodo</span>
                <span className="font-medium text-[#17201a]">
                  {paymentMethod === "card"
                    ? "Carta di Credito / Apple Pay"
                    : paymentMethod === "paypal"
                      ? "PayPal"
                      : "Contrassegno alla consegna"}
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-[#efece4] text-sm">
                <span className="font-semibold text-[#17201a]">{t.estTotal}</span>
                <span className="font-mono font-semibold tabular-nums text-[#17201a]">
                  {formatEuro(orderTotalSnapshot)}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={handleCloseReset}
              className="mt-8 w-full min-h-[46px] px-5 py-3 rounded-lg bg-[#17201a] text-[#faf8f4] text-sm font-medium hover:bg-[#2a382f] transition-colors"
            >
              {t.backToShop}
            </button>
          </div>
        ) : step === "checkout" ? (
          <form onSubmit={handlePlaceOrder} className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
            <div className="p-4 bg-white border border-[#e5e0d5] rounded-xl space-y-2 text-xs">
              <div className="flex justify-between text-[#5c594f]">
                <span>{t.subtotal}</span>
                <span className="font-mono tabular-nums">{formatEuro(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-[#1b5e3a]">
                  <span>Sconto codice {COMPANY_INFO.newsletterCoupon} (-5%)</span>
                  <span className="font-mono tabular-nums">-{formatEuro(discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#5c594f]">
                <span>
                  Spedizione ({shippingQuote.totalWeightKg.toFixed(2).replace(".", ",")} kg · {shippingQuote.weightTierLabel})
                </span>
                <span className="font-mono tabular-nums">
                  {shippingQuote.finalShippingCost === 0
                    ? "Gratuita"
                    : formatEuro(shippingQuote.finalShippingCost)}
                </span>
              </div>
              {shippingQuote.discountReason && (
                <div className="text-[11px] text-[#1b5e3a] font-medium">
                  {shippingQuote.discountReason}
                </div>
              )}
              <div className="flex justify-between pt-2 border-t border-[#efece4] text-sm font-semibold text-[#17201a]">
                <span>Totale</span>
                <span className="font-mono tabular-nums">{formatEuro(total)}</span>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#615d52]">
                {t.deliveryDetails}
              </h3>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Nome e Cognome *"
                className="w-full min-h-[42px] px-3.5 py-2 text-sm bg-white border border-[#dcd5c7] rounded-lg"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email *"
                  className="min-h-[42px] px-3.5 py-2 text-sm bg-white border border-[#dcd5c7] rounded-lg"
                />
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Telefono / WhatsApp *"
                  className="min-h-[42px] px-3.5 py-2 text-sm bg-white border border-[#dcd5c7] rounded-lg"
                />
              </div>
              <input
                type="text"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Indirizzo e numero civico *"
                className="w-full min-h-[42px] px-3.5 py-2 text-sm bg-white border border-[#dcd5c7] rounded-lg"
              />
              <div className="grid grid-cols-3 gap-3">
                <input
                  type="text"
                  required
                  value={cap}
                  onChange={(e) => setCap(e.target.value)}
                  placeholder="CAP *"
                  className="col-span-1 min-h-[42px] px-3.5 py-2 text-sm bg-white border border-[#dcd5c7] rounded-lg font-mono"
                />
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Città *"
                  className="col-span-2 min-h-[42px] px-3.5 py-2 text-sm bg-white border border-[#dcd5c7] rounded-lg"
                />
              </div>
            </div>

            <div className="space-y-2.5 pt-2">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#615d52]">
                {t.paymentMethod}
              </h3>
              <label className="flex items-center gap-3 p-3.5 bg-white border border-[#dcd5c7] rounded-lg cursor-pointer">
                <input
                  type="radio"
                  name="pay"
                  checked={paymentMethod === "card"}
                  onChange={() => setPaymentMethod("card")}
                  className="accent-[#17201a]"
                />
                <span className="text-sm font-medium text-[#17201a]">
                  Carta di Credito / Apple Pay / Google Pay
                </span>
              </label>
              <label className="flex items-center gap-3 p-3.5 bg-white border border-[#dcd5c7] rounded-lg cursor-pointer">
                <input
                  type="radio"
                  name="pay"
                  checked={paymentMethod === "paypal"}
                  onChange={() => setPaymentMethod("paypal")}
                  className="accent-[#17201a]"
                />
                <span className="text-sm font-medium text-[#17201a]">
                  PayPal (anche in 3 rate)
                </span>
              </label>
              <label className="flex items-center gap-3 p-3.5 bg-white border border-[#dcd5c7] rounded-lg cursor-pointer">
                <input
                  type="radio"
                  name="pay"
                  checked={paymentMethod === "cod"}
                  onChange={() => setPaymentMethod("cod")}
                  className="accent-[#17201a]"
                />
                <span className="text-sm font-medium text-[#17201a]">
                  Contrassegno
                </span>
              </label>
            </div>

            <GdprConsentBlock
              idPrefix="cart-checkout"
              locale={locale}
              privacyAccepted={checkoutGdpr}
              onPrivacyChange={setCheckoutGdpr}
              showMarketing
              marketingAccepted={checkoutMarketing}
              onMarketingChange={setCheckoutMarketing}
              onOpenPolicy={onOpenPolicy}
            />

            <div className="pt-2 flex gap-3">
              <button
                type="button"
                onClick={() => setStep("bag")}
                className="min-h-[46px] px-4 py-3 rounded-lg border border-[#dcd5c7] bg-white text-sm font-medium text-[#17201a] hover:bg-[#f2efe8]"
              >
                {t.back}
              </button>
              <button
                type="submit"
                className="flex-1 min-h-[46px] px-5 py-3 rounded-lg bg-[#17201a] text-[#faf8f4] text-sm font-medium hover:bg-[#2a382f] transition-colors"
              >
                {t.confirmOrder} · {formatEuro(total)}
              </button>
            </div>
          </form>
        ) : (
          <>
            {/* Dynamic Weight + €100 / €200 Shipping Tier Progress */}
            <div className="px-4 sm:px-6 py-3 bg-[#f2efe8] border-b border-[#e5e0d5] space-y-2">
              <div className="flex items-start gap-2 text-xs text-[#17201a]">
                <Truck className="w-4 h-4 text-[#7b5c06] shrink-0 mt-0.5" />
                <div className="flex-1">
                  {items.length === 0 ? (
                    <span>
                      Spedizione su peso reale · <strong className="font-mono">-30% da €100</strong> ·{" "}
                      <strong className="font-mono">Gratis fino a 10 kg (o -70%) da €200</strong>
                    </span>
                  ) : discountedSubtotal >= 200 ? (
                    <span className="font-medium text-[#1b5e3a]">
                      {shippingQuote.discountReason}
                    </span>
                  ) : discountedSubtotal >= 100 ? (
                    <span>
                      <strong>-30% spedizione attivo!</strong> Aggiungi{" "}
                      <strong className="font-mono tabular-nums">{formatEuro(shippingQuote.amountToTier200)}</strong>{" "}
                      per sbloccare la spedizione a <strong>€0 fino a 10 kg</strong> (-70% oltre).
                    </span>
                  ) : (
                    <span>
                      Aggiungi{" "}
                      <strong className="font-mono tabular-nums">{formatEuro(shippingQuote.amountToTier100)}</strong>{" "}
                      per <strong>-30% spedizione</strong> (€200 per spedizione azzerata).
                    </span>
                  )}
                </div>
              </div>
              <div className="relative h-2 w-full bg-[#dfd9cc] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#17201a] transition-all duration-300"
                  style={{ width: `${progressPct200}%` }}
                />
                {/* €100 halfway marker */}
                <span
                  className="absolute top-0 bottom-0 left-1/2 w-0.5 bg-white/80"
                  title="Soglia €100 (-30%)"
                />
              </div>
              <div className="flex justify-between gap-2 text-[10px] font-mono text-[#615d52]">
                <span>€0</span>
                <span>€100 (-30%)</span>
                <span>€200 (Gratis ≤10kg)</span>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12 px-4">
                  <div className="w-14 h-14 rounded-full bg-[#f2efe8] flex items-center justify-center text-[#7b5c06] mb-4">
                    <ShoppingBag className="w-6 h-6" strokeWidth={1.6} />
                  </div>
                  <h3 className="font-editorial text-2xl font-semibold text-[#17201a]">
                    {t.emptyTitle}
                  </h3>
                  <p className="text-sm text-[#5c594f] mt-2 max-w-xs leading-relaxed">
                    {t.emptyBody}
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-6 inline-flex items-center gap-2 min-h-[42px] px-5 py-2.5 rounded-lg bg-[#17201a] text-[#faf8f4] text-xs font-medium hover:bg-[#2a382f]"
                  >
                    <span>{t.continueShopping}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <>
                  {items.map(({ product, quantity }) => {
                    const unitKg = estimateProductWeightKg(product);
                    return (
                      <div
                        key={product.id}
                        className="flex gap-4 p-3.5 bg-white border border-[#e5e0d5] rounded-xl"
                      >
                        <div className="w-20 h-20 rounded-lg overflow-hidden bg-[#f4f1ea] shrink-0">
                          <ProductImage
                            src={product.image}
                            alt={product.name}
                            categorySlug={product.categorySlug}
                            paddingClass="p-1.5"
                          />
                        </div>
                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h4 className="text-sm font-semibold text-[#17201a] line-clamp-2">
                                {product.name}
                              </h4>
                              <p className="text-xs text-[#615d52] mt-0.5 tabular-nums">
                                {formatEuro(product.price)} cad. · {(unitKg * quantity).toFixed(2).replace(".", ",")} kg
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => onRemove(product.id)}
                              aria-label={`Rimuovi ${product.name}`}
                              className="text-[#837e72] hover:text-[#8a3b2c] p-1 shrink-0"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>

                          <div className="flex items-center justify-between gap-2 mt-3">
                            <div className="inline-flex items-center border border-[#dcd5c7] rounded-lg bg-[#faf8f4] h-8 px-1">
                              <button
                                type="button"
                                onClick={() => onUpdateQty(product.id, quantity - 1)}
                                aria-label="Riduci quantità"
                                className="w-7 h-7 flex items-center justify-center text-[#17201a]"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="px-2 font-mono text-xs tabular-nums font-medium">
                                {quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQty(product.id, quantity + 1)}
                                aria-label="Aumenta quantità"
                                className="w-7 h-7 flex items-center justify-center text-[#17201a]"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>

                            <span className="font-mono text-sm font-medium tabular-nums text-[#17201a]">
                              {formatEuro(product.price * quantity)}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}

                  {/* Dynamic Cross-sell & Upsell boost */}
                  {dynamicSuggestions.length > 0 && (
                    <div className="pt-3 border-t border-[#e5e0d5]">
                      <p className="text-xs font-medium text-[#615d52] mb-2.5">
                        {t.recommendedTitle}
                      </p>
                      <div className="space-y-2.5">
                        {dynamicSuggestions.map((p) => (
                          <div
                            key={p.id}
                            className="flex items-center gap-3 p-2.5 bg-white border border-[#e5e0d5] rounded-lg"
                          >
                            <div className="w-12 h-12 rounded-md overflow-hidden bg-[#f4f1ea] shrink-0">
                              <ProductImage
                                src={p.image}
                                alt={p.name}
                                categorySlug={p.categorySlug}
                                paddingClass="p-1"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-semibold text-[#17201a] truncate">
                                {p.name}
                              </p>
                              <p className="font-mono text-xs tabular-nums text-[#5c594f]">
                                {formatEuro(p.price)} · {estimateProductWeightKg(p).toFixed(2).replace(".", ",")} kg
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => onAddRecommended(p)}
                              className="min-h-[32px] px-3 py-1 rounded-md border border-[#17201a] text-xs font-medium text-[#17201a] hover:bg-[#17201a] hover:text-white transition-colors whitespace-nowrap"
                            >
                              {TRANSLATIONS[locale].pdp.addShort}
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>

            {items.length > 0 && (
              <div className="p-4 sm:p-6 border-t border-[#e5e0d5] bg-white space-y-3.5 sm:space-y-4">
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="w-3.5 h-3.5 text-[#736e63] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      placeholder={t.couponPlaceholder}
                      aria-label={t.couponPlaceholder}
                      className="w-full min-h-[38px] pl-9 pr-3 py-1.5 text-xs bg-[#faf8f4] border border-[#dcd5c7] rounded-lg font-mono uppercase"
                    />
                  </div>
                  <button
                    type="submit"
                    className="min-h-[38px] px-4 py-1.5 rounded-lg border border-[#dcd5c7] text-xs font-medium text-[#17201a] hover:bg-[#f2efe8] whitespace-nowrap"
                  >
                    {t.apply}
                  </button>
                </form>
                {couponError && <p className="text-xs text-[#8a3b2c]">{couponError}</p>}
                {couponApplied && (
                  <p className="text-xs text-[#1b5e3a] font-medium">
                    {t.couponApplied} (-{formatEuro(discount)})
                  </p>
                )}

                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between text-[#5c594f]">
                    <span>{t.subtotal}</span>
                    <span className="font-mono tabular-nums">{formatEuro(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-[#5c594f]">
                    <span className="inline-flex items-center gap-1">
                      <Scale className="w-3 h-3 text-[#7b5c06]" />
                      <span>
                        {t.shipping} ({shippingQuote.totalWeightKg.toFixed(2).replace(".", ",")} kg · {t.tierLabel} {shippingQuote.weightTierLabel})
                      </span>
                    </span>
                    <span className="font-mono tabular-nums">
                      {shippingQuote.orderDiscountRate > 0 && (
                        <span className="line-through text-[#999387] mr-1.5">
                          {formatEuro(shippingQuote.baseRate)}
                        </span>
                      )}
                      {shippingQuote.finalShippingCost === 0
                        ? TRANSLATIONS[locale].pdp.free
                        : formatEuro(shippingQuote.finalShippingCost)}
                    </span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-[#efece4] text-base font-semibold text-[#17201a]">
                    <span>{t.estTotal}</span>
                    <span className="font-mono tabular-nums">{formatEuro(total)}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setStep("checkout")}
                  className="w-full min-h-[48px] px-5 py-3 rounded-lg bg-[#17201a] text-[#faf8f4] text-sm font-medium hover:bg-[#2a382f] transition-colors flex items-center justify-center gap-2"
                >
                  <span>{t.proceedCheckout}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </>
        )}
      </aside>
    </div>
  );
}
