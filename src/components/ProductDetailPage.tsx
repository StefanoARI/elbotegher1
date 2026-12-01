import { useEffect, useMemo, useState, type FormEvent } from "react";
import {
  ArrowLeft,
  Heart,
  ShoppingBag,
  Star,
  Minus,
  Plus,
  ShieldCheck,
  Truck,
  Scale,
  Bell,
  Check,
  Eye,
} from "lucide-react";
import type { Product } from "../data/catalog";
import { PRODUCTS } from "../data/catalog";
import type { ProductQuestion, ProductReview } from "../data/storeContent";
import {
  SHIPPING_TIERS,
  calculateWeightBasedShipping,
  estimateProductWeightKg,
  getUpsellAndCrossSell,
} from "../utils/shipping";
import { TRANSLATIONS, localizeCategoryName, type Locale } from "../i18n/translations";
import { GdprConsentBlock } from "./GdprCompliance";
import { ProductImage } from "./ProductImage";
import { ProductVideoSection } from "./ProductVideoSection";
import { formatEuro } from "./ProductCard";

interface ProductDetailPageProps {
  product: Product;
  locale: Locale;
  isWishlisted: boolean;
  reviews: ProductReview[];
  questions: ProductQuestion[];
  onBack: () => void;
  onSelectCategory: (slug: string) => void;
  onSelectProduct: (product: Product) => void;
  onQuickView: (product: Product) => void;
  onToggleWishlist: (productId: number) => void;
  onAddToCart: (product: Product, qty: number) => void;
  onAddReview: (review: Omit<ProductReview, "id" | "date" | "verified">) => void;
  onAddQuestion: (q: Omit<ProductQuestion, "id" | "date" | "answeredBy" | "answer">) => void;
  onOpenWaitlist: (product: Product) => void;
  onOpenPolicy: () => void;
}

export function ProductDetailPage({
  product,
  locale,
  isWishlisted,
  reviews,
  questions,
  onBack,
  onSelectCategory,
  onSelectProduct,
  onQuickView,
  onToggleWishlist,
  onAddToCart,
  onAddReview,
  onAddQuestion,
  onOpenWaitlist,
  onOpenPolicy,
}: ProductDetailPageProps) {
  const t = TRANSLATIONS[locale].pdp;
  const catLabel = localizeCategoryName(product.categorySlug, locale, product.categoryName);
  const [qty, setQty] = useState(1);
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  // Review form
  const [revAuthor, setRevAuthor] = useState("");
  const [revLocation, setRevLocation] = useState("");
  const [revRating, setRevRating] = useState(5);
  const [revTitle, setRevTitle] = useState("");
  const [revComment, setRevComment] = useState("");
  const [revGdpr, setRevGdpr] = useState(false);
  const [revSent, setRevSent] = useState(false);

  // Question form
  const [qAuthor, setQAuthor] = useState("");
  const [qText, setQText] = useState("");
  const [qGdpr, setQGdpr] = useState(false);
  const [qSent, setQSent] = useState(false);

  useEffect(() => {
    setQty(1);
    setActiveImageIdx(0);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [product.id]);

  const galleryImages = product.images.length > 0 ? product.images : [product.image];
  const currentImg = galleryImages[activeImageIdx] ?? product.image;

  const productReviews = reviews.filter((r) => r.productId === product.id);
  const productQuestions = questions.filter((q) => q.productId === product.id);
  const avgRating =
    productReviews.length > 0
      ? productReviews.reduce((acc, r) => acc + r.rating, 0) / productReviews.length
      : 0;

  const unitWeightKg = estimateProductWeightKg(product);
  const sampleQuote = calculateWeightBasedShipping(unitWeightKg * qty, product.price * qty);

  const { upsells, crossSells } = useMemo(
    () => getUpsellAndCrossSell(product, PRODUCTS),
    [product]
  );

  function handleReviewSubmit(e: FormEvent) {
    e.preventDefault();
    if (!revAuthor.trim() || !revComment.trim() || !revGdpr) return;
    onAddReview({
      productId: product.id,
      author: revAuthor.trim(),
      location: revLocation.trim() || "Italia",
      rating: revRating,
      title: revTitle.trim() || "Recensione verificata",
      comment: revComment.trim(),
    });
    setRevAuthor("");
    setRevLocation("");
    setRevTitle("");
    setRevComment("");
    setRevRating(5);
    setRevGdpr(false);
    setRevSent(true);
    setTimeout(() => setRevSent(false), 3500);
  }

  function handleQuestionSubmit(e: FormEvent) {
    e.preventDefault();
    if (!qAuthor.trim() || !qText.trim() || !qGdpr) return;
    onAddQuestion({
      productId: product.id,
      category: "Prodotti & Conservazione",
      author: qAuthor.trim(),
      question: qText.trim(),
    });
    setQAuthor("");
    setQText("");
    setQGdpr(false);
    setQSent(true);
    setTimeout(() => setQSent(false), 3500);
  }

  return (
    <div className="max-w-[1240px] mx-auto px-4 sm:px-6 pt-6 pb-24 lg:py-12 space-y-12 sm:space-y-16">
      {/* Breadcrumb Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#e5e0d5]">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-[#615d52]">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 font-medium text-[#17201a] hover:text-[#7b5c06]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{t.backToCatalog}</span>
          </button>
          <span aria-hidden="true">/</span>
          <button
            type="button"
            onClick={() => onSelectCategory(product.categorySlug)}
            className="hover:text-[#17201a] hover:underline"
          >
            {catLabel}
          </button>
          <span aria-hidden="true">/</span>
          <span className="text-[#17201a] font-medium truncate max-w-[260px]">{product.name}</span>
        </nav>

        <span className="font-mono text-xs text-[#736e63]">SKU EB-{product.id}</span>
      </div>

      {/* Main PDP Split: Sticky Gallery Left + Contiguous Purchase Module Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Gallery */}
        <div className="lg:col-span-6 lg:sticky lg:top-24 space-y-4">
          <div className="aspect-square bg-[radial-gradient(circle_at_50%_45%,#ffffff_0%,#f5f1e7_80%,#ede7d8_100%)] border border-[#e5e0d5] rounded-2xl overflow-hidden">
            <ProductImage
              src={currentImg}
              alt={product.name}
              categorySlug={product.categorySlug}
              paddingClass="p-6 sm:p-10"
            />
          </div>

          {galleryImages.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto no-scrollbar pb-1">
              {galleryImages.map((imgUrl, idx) => (
                <button
                  key={`${imgUrl}-${idx}`}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  className={`w-16 h-16 sm:w-20 sm:h-20 rounded-xl border overflow-hidden bg-white shrink-0 transition-colors ${
                    idx === activeImageIdx
                      ? "border-[#17201a] ring-2 ring-[#17201a]/20"
                      : "border-[#e5e0d5] hover:border-[#cfc7b6]"
                  }`}
                >
                  <ProductImage
                    src={imgUrl}
                    alt={`${product.name} vista ${idx + 1}`}
                    categorySlug={product.categorySlug}
                    paddingClass="p-2"
                  />
                </button>
              ))}
            </div>
          )}

          {/* Description & Ingredients Card on Desktop (hidden on mobile, shown below Purchase Module on mobile) */}
          <div className="hidden lg:block p-6 bg-white border border-[#e5e0d5] rounded-2xl space-y-3">
            <h2 className="font-editorial text-2xl font-semibold text-[#17201a]">
              {t.descriptionTitle}
            </h2>
            <div className="text-sm leading-relaxed text-[#423f37] whitespace-pre-line space-y-3">
              {product.description || product.shortDescription ? (
                <p>{product.description || product.shortDescription}</p>
              ) : (
                <p>{t.descriptionFallback}</p>
              )}
            </div>
          </div>
        </div>

        {/* Purchase Module */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#615d52] mb-2">
              <span>{catLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{product.brandLine}</span>
              <span aria-hidden="true">·</span>
              <span className={product.inStock ? "text-[#1b5e3a] font-medium" : "text-[#8a3b2c] font-medium"}>
                {product.inStock ? t.inStockLabel : t.outOfStockLabel}
              </span>
            </div>

            <h1 className="font-editorial text-3xl sm:text-5xl font-semibold text-[#17201a] leading-[1.08] text-balance">
              {product.name}
            </h1>

            <div className="mt-4 sm:mt-5 flex flex-wrap items-center gap-4 sm:gap-5">
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono text-2xl sm:text-3xl font-semibold tabular-nums text-[#17201a]">
                  {formatEuro(product.price)}
                </span>
                {product.onSale && product.regularPrice > product.price && (
                  <span className="font-mono text-base tabular-nums text-[#837e72] line-through">
                    {formatEuro(product.regularPrice)}
                  </span>
                )}
              </div>

              <a
                href="#pdp-recensioni"
                className="inline-flex items-center gap-1.5 text-xs text-[#5c594f] hover:text-[#17201a] tabular-nums"
              >
                <Star className="w-4 h-4 text-[#9a7408]" fill={avgRating > 0 ? "currentColor" : "none"} />
                {productReviews.length > 0 ? (
                  <span>
                    <strong className="text-[#17201a]">{avgRating.toFixed(1)}</strong> · {productReviews.length}{" "}
                    {productReviews.length === 1 ? t.reviewSingular : t.reviewPlural}
                  </span>
                ) : (
                  <span>{t.writeFirstReview}</span>
                )}
              </a>
            </div>

            {product.shortDescription && (
              <p className="mt-3 sm:mt-4 text-[15px] leading-relaxed text-[#423f37]">
                {product.shortDescription}
              </p>
            )}
          </div>

          {/* Contiguous Purchase Module */}
          <div className="p-4 sm:p-6 bg-white border border-[#e5e0d5] rounded-2xl space-y-4">
            {product.inStock ? (
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="inline-flex items-center justify-between border border-[#dcd5c7] rounded-xl bg-[#faf8f4] px-2.5 h-12 sm:w-32 shrink-0">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    aria-label="Riduci quantità"
                    className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-[#eae5da]"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="font-mono text-sm font-semibold tabular-nums">{qty}</span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => q + 1)}
                    aria-label="Aumenta quantità"
                    className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-[#eae5da]"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => onAddToCart(product, qty)}
                  className="flex-1 min-h-[48px] px-6 rounded-xl bg-[#17201a] text-[#faf8f4] text-sm font-medium hover:bg-[#2a382f] transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>{t.addToCart} · {formatEuro(product.price * qty)}</span>
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => onOpenWaitlist(product)}
                className="w-full min-h-[48px] px-6 rounded-xl bg-[#17201a] text-[#faf8f4] text-sm font-medium hover:bg-[#2a382f] flex items-center justify-center gap-2"
              >
                <Bell className="w-4 h-4" />
                <span>{TRANSLATIONS[locale].card.notifyMe}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => onToggleWishlist(product.id)}
              className={`w-full min-h-[44px] px-4 rounded-xl border text-xs font-medium transition-colors flex items-center justify-center gap-2 ${
                isWishlisted
                  ? "bg-[#f2efe8] border-[#17201a] text-[#17201a]"
                  : "bg-white border-[#dcd5c7] text-[#423f37] hover:bg-[#faf8f4]"
              }`}
            >
              <Heart className="w-4 h-4" fill={isWishlisted ? "currentColor" : "none"} />
              <span>{isWishlisted ? t.savedWishlist : t.saveWishlist}</span>
            </button>

            <div className="pt-3 border-t border-[#efece4] grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#5c594f]">
              <div className="flex items-start gap-2">
                <Scale className="w-4 h-4 text-[#7b5c06] shrink-0 mt-0.5" />
                <span>
                  {t.shippingWeight} ({qty}x): <strong className="font-mono text-[#17201a] tabular-nums">{sampleQuote.totalWeightKg.toFixed(2).replace(".", ",")} kg</strong>
                </span>
              </div>
              <div className="flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-[#7b5c06] shrink-0 mt-0.5" />
                <span>{t.glassGuarantee}</span>
              </div>
            </div>
          </div>

          {/* Transparent Weight-Based Shipping Calculator Card */}
          <div className="p-4 sm:p-6 bg-[#f2efe8] border border-[#e5e0d5] rounded-2xl space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#17201a]">
                <Truck className="w-4 h-4 text-[#7b5c06] shrink-0" />
                <span>{t.shippingTitle}</span>
              </div>
              <span className="font-mono text-xs font-semibold text-[#17201a] tabular-nums shrink-0">
                {sampleQuote.finalShippingCost === 0
                  ? t.free
                  : formatEuro(sampleQuote.finalShippingCost)}
              </span>
            </div>

            <div className="text-xs text-[#423f37] space-y-1">
              <p>
                {qty} {qty === 1 ? t.piece : t.pieces} ({sampleQuote.totalWeightKg.toFixed(2).replace(".", ",")} kg · {sampleQuote.weightTierLabel}) · {t.baseRateIs}{" "}
                <strong className="font-mono tabular-nums">{formatEuro(sampleQuote.baseRate)}</strong>.
              </p>
              {sampleQuote.discountReason ? (
                <p className="text-[#1b5e3a] font-medium">{sampleQuote.discountReason}</p>
              ) : (
                <p>{t.tierTipPrefix}</p>
              )}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-1">
              {SHIPPING_TIERS.map((tier, idx) => {
                const isActive = sampleQuote.weightTierLabel === tier.label;
                return (
                  <div
                    key={tier.label}
                    className={`p-2 rounded-lg border text-center ${
                      idx === SHIPPING_TIERS.length - 1 ? "col-span-2 sm:col-span-1" : ""
                    } ${
                      isActive
                        ? "bg-white border-[#17201a] text-[#17201a]"
                        : "bg-[#faf8f4] border-[#e0d9ca] text-[#615d52]"
                    }`}
                  >
                    <div className="text-[11px] font-medium">{tier.label}</div>
                    <div className="font-mono text-xs font-semibold tabular-nums mt-0.5">
                      {formatEuro(tier.rate)}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Description & Ingredients Card on Mobile */}
          <div className="lg:hidden p-5 bg-white border border-[#e5e0d5] rounded-2xl space-y-2.5">
            <h2 className="font-editorial text-2xl font-semibold text-[#17201a]">
              {t.descriptionTitle}
            </h2>
            <div className="text-sm leading-relaxed text-[#423f37] whitespace-pre-line space-y-2.5">
              {product.description || product.shortDescription ? (
                <p>{product.description || product.shortDescription}</p>
              ) : (
                <p>{t.descriptionFallback}</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* PRODUCT VIDEO STORY SECTION */}
      <ProductVideoSection product={product} locale={locale} />

      {/* UPSELL & CROSS-SELL CONNECTED SECTIONS */}
      {(upsells.length > 0 || crossSells.length > 0) && (
        <section className="pt-12 border-t border-[#e5e0d5] space-y-12">
          {upsells.length > 0 && (
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <div>
                  <p className="text-xs font-medium text-[#7b5c06]">{t.upsellEyebrow}</p>
                  <h2 className="font-editorial text-3xl font-semibold text-[#17201a]">
                    {t.upsellTitle}
                  </h2>
                </div>
                <span className="text-xs text-[#615d52]">{t.upsellNote}</span>
              </div>

              <div className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar gap-4 -mx-4 px-4 pb-2 md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible">
                {upsells.map((item) => (
                  <div
                    key={item.id}
                    className="w-[78vw] max-w-[290px] shrink-0 snap-start md:w-auto md:max-w-none flex flex-col bg-white border border-[#e5e0d5] rounded-2xl overflow-hidden hover:border-[#cfc7b6] transition-colors"
                  >
                    <div className="relative aspect-[4/3] bg-[radial-gradient(circle_at_50%_45%,#ffffff_0%,#f5f1e7_80%,#ede7d8_100%)] border-b border-[#efece4]">
                      <button
                        type="button"
                        onClick={() => onSelectProduct(item)}
                        className="w-full h-full block"
                      >
                        <ProductImage
                          src={item.image}
                          alt={item.name}
                          categorySlug={item.categorySlug}
                          paddingClass="p-5"
                        />
                      </button>
                      <button
                        type="button"
                        onClick={() => onQuickView(item)}
                        aria-label={`${TRANSLATIONS[locale].card.quickView} ${item.name}`}
                        className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/95 border border-[#e5e0d5] flex items-center justify-center text-[#17201a] hover:bg-white"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                      <div>
                        <div className="text-[11px] text-[#615d52]">
                          {localizeCategoryName(item.categorySlug, locale, item.categoryName)} ·{" "}
                          {estimateProductWeightKg(item).toFixed(2).replace(".", ",")} kg
                        </div>
                        <button
                          type="button"
                          onClick={() => onSelectProduct(item)}
                          className="text-left text-sm font-semibold text-[#17201a] hover:text-[#7b5c06] mt-1 line-clamp-2"
                        >
                          {item.name}
                        </button>
                      </div>
                      <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#efece4]">
                        <span className="font-mono text-sm font-semibold tabular-nums text-[#17201a]">
                          {formatEuro(item.price)}
                        </span>
                        <button
                          type="button"
                          onClick={() => onAddToCart(item, 1)}
                          className="min-h-[36px] px-3.5 py-1.5 rounded-lg bg-[#17201a] text-white text-xs font-medium hover:bg-[#2a382f]"
                        >
                          {t.addShort}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {crossSells.length > 0 && (
            <div className="space-y-5">
              <div>
                <p className="text-xs font-medium text-[#7b5c06]">{t.crossSellEyebrow}</p>
                <h2 className="font-editorial text-3xl font-semibold text-[#17201a]">
                  {t.crossSellTitle}
                </h2>
              </div>

              <div className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar gap-4 -mx-4 px-4 pb-2 md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible">
                {crossSells.map((item) => (
                  <div
                    key={item.id}
                    className="w-[78vw] max-w-[290px] shrink-0 snap-start md:w-auto md:max-w-none flex flex-col bg-white border border-[#e5e0d5] rounded-2xl overflow-hidden hover:border-[#cfc7b6] transition-colors"
                  >
                    <div className="relative aspect-[4/3] bg-[radial-gradient(circle_at_50%_45%,#ffffff_0%,#f5f1e7_80%,#ede7d8_100%)] border-b border-[#efece4]">
                      <button
                        type="button"
                        onClick={() => onSelectProduct(item)}
                        className="w-full h-full block"
                      >
                        <ProductImage
                          src={item.image}
                          alt={item.name}
                          categorySlug={item.categorySlug}
                          paddingClass="p-5"
                        />
                      </button>
                      <button
                        type="button"
                        onClick={() => onQuickView(item)}
                        aria-label={`${TRANSLATIONS[locale].card.quickView} ${item.name}`}
                        className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/95 border border-[#e5e0d5] flex items-center justify-center text-[#17201a] hover:bg-white"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                      <div>
                        <div className="text-[11px] text-[#615d52]">
                          {localizeCategoryName(item.categorySlug, locale, item.categoryName)} ·{" "}
                          {estimateProductWeightKg(item).toFixed(2).replace(".", ",")} kg
                        </div>
                        <button
                          type="button"
                          onClick={() => onSelectProduct(item)}
                          className="text-left text-sm font-semibold text-[#17201a] hover:text-[#7b5c06] mt-1 line-clamp-2"
                        >
                          {item.name}
                        </button>
                      </div>
                      <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#efece4]">
                        <span className="font-mono text-sm font-semibold tabular-nums text-[#17201a]">
                          {formatEuro(item.price)}
                        </span>
                        <button
                          type="button"
                          onClick={() => onAddToCart(item, 1)}
                          className="min-h-[36px] px-3.5 py-1.5 rounded-lg border border-[#17201a] text-[#17201a] text-xs font-medium hover:bg-[#17201a] hover:text-white transition-colors"
                        >
                          {t.pairShort}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* Dedicated Reviews & Product Q&A Grid with GDPR forms */}
      <section id="pdp-recensioni" className="pt-12 border-t border-[#e5e0d5] grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-6 space-y-5">
          <h2 className="font-editorial text-3xl font-semibold text-[#17201a]">
            {t.reviewsTitle} ({productReviews.length})
          </h2>

          {productReviews.length > 0 ? (
            <div className="space-y-3">
              {productReviews.map((rev) => (
                <div
                  key={rev.id}
                  className="p-4 bg-white border border-[#e5e0d5] rounded-xl space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-0.5 text-[#9a7408]">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className="w-3.5 h-3.5"
                          fill={i < rev.rating ? "currentColor" : "none"}
                        />
                      ))}
                    </div>
                    <span className="text-xs text-[#736e63]">{rev.date}</span>
                  </div>
                  <h3 className="font-sans text-sm font-semibold text-[#17201a]">{rev.title}</h3>
                  <p className="text-sm text-[#423f37] leading-relaxed">{rev.comment}</p>
                  <p className="text-xs text-[#615d52]">
                    {rev.author} · {rev.location} · {TRANSLATIONS[locale].reviews.verified}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-5 bg-white border border-[#e5e0d5] rounded-xl text-sm text-[#5c594f]">
              {t.noReviews}
            </div>
          )}

          <form
            onSubmit={handleReviewSubmit}
            className="p-5 bg-white border border-[#e5e0d5] rounded-xl space-y-3"
          >
            <h3 className="font-sans text-sm font-semibold text-[#17201a]">{t.writeReview}</h3>
            <div className="flex items-center gap-2">
              <span className="text-xs text-[#5c594f]">{t.ratingLabel}</span>
              {[1, 2, 3, 4, 5].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setRevRating(s)}
                  className="p-1 text-[#9a7408]"
                  aria-label={`${s} / 5`}
                >
                  <Star className="w-4 h-4" fill={s <= revRating ? "currentColor" : "none"} />
                </button>
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                required
                value={revAuthor}
                onChange={(e) => setRevAuthor(e.target.value)}
                placeholder={t.yourName}
                className="min-h-[40px] px-3 py-2 text-sm bg-[#faf8f4] border border-[#dcd5c7] rounded-lg"
              />
              <input
                type="text"
                value={revLocation}
                onChange={(e) => setRevLocation(e.target.value)}
                placeholder={t.city}
                className="min-h-[40px] px-3 py-2 text-sm bg-[#faf8f4] border border-[#dcd5c7] rounded-lg"
              />
            </div>
            <input
              type="text"
              value={revTitle}
              onChange={(e) => setRevTitle(e.target.value)}
              placeholder={t.shortTitle}
              className="w-full min-h-[40px] px-3 py-2 text-sm bg-[#faf8f4] border border-[#dcd5c7] rounded-lg"
            />
            <textarea
              required
              rows={2}
              value={revComment}
              onChange={(e) => setRevComment(e.target.value)}
              placeholder={t.yourExperience}
              className="w-full px-3 py-2 text-sm bg-[#faf8f4] border border-[#dcd5c7] rounded-lg"
            />
            <GdprConsentBlock
              idPrefix={`pdp-rev-${product.id}`}
              locale={locale}
              privacyAccepted={revGdpr}
              onPrivacyChange={setRevGdpr}
              onOpenPolicy={onOpenPolicy}
            />
            <button
              type="submit"
              className="min-h-[40px] px-5 py-2 rounded-lg bg-[#17201a] text-white text-xs font-medium hover:bg-[#2a382f]"
            >
              {t.publishReview}
            </button>
            {revSent && (
              <p className="text-xs text-[#1b5e3a] flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5" />
                <span>{t.reviewPublished}</span>
              </p>
            )}
          </form>
        </div>

        <div className="lg:col-span-6 space-y-5">
          <h2 className="font-editorial text-3xl font-semibold text-[#17201a]">
            {t.qaTitle} ({productQuestions.length})
          </h2>

          {productQuestions.length > 0 ? (
            <div className="space-y-3">
              {productQuestions.map((q) => (
                <div
                  key={q.id}
                  className="p-4 bg-white border border-[#e5e0d5] rounded-xl space-y-2"
                >
                  <p className="text-xs text-[#736e63]">
                    {TRANSLATIONS[locale].qa.askedBy} {q.author} · {q.date}
                  </p>
                  <p className="text-sm font-semibold text-[#17201a]">{q.question}</p>
                  <p className="text-sm text-[#423f37]">{q.answer}</p>
                  <p className="text-xs text-[#7b5c06] font-medium">{q.answeredBy}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-5 bg-white border border-[#e5e0d5] rounded-xl text-sm text-[#5c594f]">
              {t.noQa}
            </div>
          )}

          <form
            onSubmit={handleQuestionSubmit}
            className="p-5 bg-white border border-[#e5e0d5] rounded-xl space-y-3"
          >
            <h3 className="font-sans text-sm font-semibold text-[#17201a]">
              {t.askAbout} {product.name}
            </h3>
            <input
              type="text"
              required
              value={qAuthor}
              onChange={(e) => setQAuthor(e.target.value)}
              placeholder={t.yourName}
              className="w-full min-h-[40px] px-3 py-2 text-sm bg-[#faf8f4] border border-[#dcd5c7] rounded-lg"
            />
            <textarea
              required
              rows={2}
              value={qText}
              onChange={(e) => setQText(e.target.value)}
              placeholder={t.writeQuestion}
              className="w-full px-3 py-2 text-sm bg-[#faf8f4] border border-[#dcd5c7] rounded-lg"
            />
            <GdprConsentBlock
              idPrefix={`pdp-qa-${product.id}`}
              locale={locale}
              privacyAccepted={qGdpr}
              onPrivacyChange={setQGdpr}
              onOpenPolicy={onOpenPolicy}
            />
            <button
              type="submit"
              className="min-h-[40px] px-5 py-2 rounded-lg bg-[#17201a] text-white text-xs font-medium hover:bg-[#2a382f]"
            >
              {t.sendQuestion}
            </button>
            {qSent && (
              <p className="text-xs text-[#1b5e3a] flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5" />
                <span>{t.questionSent}</span>
              </p>
            )}
          </form>
        </div>
      </section>

      {/* Mobile Sticky Bottom Purchase Bar (compact <= 64px) */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 h-16 px-4 bg-[#faf8f4]/96 backdrop-blur border-t border-[#dcd5c7] flex items-center justify-between gap-3 shadow-[0_-8px_24px_-12px_rgba(23,32,26,0.18)]">
        <div className="min-w-0">
          <div className="text-xs font-semibold text-[#17201a] truncate">{product.name}</div>
          <div className="font-mono text-sm font-semibold tabular-nums text-[#7b5c06]">
            {formatEuro(product.price * qty)}
          </div>
        </div>
        {product.inStock ? (
          <button
            type="button"
            onClick={() => onAddToCart(product, qty)}
            className="min-h-[44px] px-5 py-2 rounded-xl bg-[#17201a] text-[#faf8f4] text-xs font-medium hover:bg-[#2a382f] flex items-center gap-2 whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>{t.stickyAdd} ({qty})</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onOpenWaitlist(product)}
            className="min-h-[44px] px-4 py-2 rounded-xl border border-[#17201a] bg-white text-[#17201a] text-xs font-medium whitespace-nowrap shrink-0"
          >
            {TRANSLATIONS[locale].card.notifyMe}
          </button>
        )}
      </div>
    </div>
  );
}
