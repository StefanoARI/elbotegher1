import { useState, type FormEvent } from "react";
import { Star, ArrowUpRight, Check, MessageSquareQuote } from "lucide-react";
import type { Product } from "../data/catalog";
import type { ProductReview } from "../data/storeContent";
import { TRANSLATIONS, localizeCategoryName, type Locale } from "../i18n/translations";
import { GdprConsentBlock } from "./GdprCompliance";
import { ProductImage } from "./ProductImage";
import { formatEuro } from "./ProductCard";

interface HomeReviewsSectionProps {
  reviews: ProductReview[];
  products: Product[];
  locale: Locale;
  onOpenProduct: (product: Product) => void;
  onAddReview: (review: Omit<ProductReview, "id" | "date" | "verified">) => void;
  onOpenPolicy: () => void;
}

export function HomeReviewsSection({
  reviews,
  products,
  locale,
  onOpenProduct,
  onAddReview,
  onOpenPolicy,
}: HomeReviewsSectionProps) {
  const t = TRANSLATIONS[locale].reviews;
  const tPdp = TRANSLATIONS[locale].pdp;
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [showForm, setShowForm] = useState(false);

  const [selectedProdId, setSelectedProdId] = useState<number>(2766);
  const [author, setAuthor] = useState("");
  const [location, setLocation] = useState("");
  const [rating, setRating] = useState(5);
  const [title, setTitle] = useState("");
  const [comment, setComment] = useState("");
  const [gdprAccepted, setGdprAccepted] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const productMap = new Map(products.map((p) => [p.id, p]));

  const avgRating =
    reviews.length > 0
      ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
      : 5;

  const filteredReviews = reviews.filter((r) => {
    if (selectedCategory === "all") return true;
    const prod = productMap.get(r.productId);
    return prod?.categorySlug === selectedCategory;
  });

  const featuredProductsForSelect = products.filter((p) => p.inStock).slice(0, 30);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!author.trim() || !comment.trim() || !gdprAccepted) return;
    onAddReview({
      productId: selectedProdId,
      author: author.trim(),
      location: location.trim() || "Italia",
      rating,
      title: title.trim() || "Eccellenza del Lago di Garda",
      comment: comment.trim(),
    });
    setAuthor("");
    setLocation("");
    setTitle("");
    setComment("");
    setRating(5);
    setGdprAccepted(false);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setShowForm(false);
    }, 2200);
  }

  return (
    <section id="recensioni" className="py-20 bg-[#17201a] text-[#faf8f4] border-t border-[#28332c]">
      <div className="max-w-[1240px] mx-auto px-6">
        {/* Header Row: Claim-to-Proof Adjacency */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 border-b border-[#2b3830]">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium text-[#e9cb6b] tracking-wide mb-2">
              {t.eyebrow}
            </p>
            <h2 className="font-editorial text-3xl sm:text-5xl font-semibold text-white text-balance leading-[1.06]">
              {t.title}
            </h2>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row sm:items-center lg:justify-end gap-5">
            <div className="flex items-center gap-4">
              <div className="font-editorial text-5xl font-semibold text-[#e9cb6b] tabular-nums leading-none">
                {avgRating.toFixed(1)}
              </div>
              <div>
                <div className="flex items-center gap-1 text-[#e9cb6b]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4" fill="currentColor" />
                  ))}
                </div>
                <p className="text-xs text-[#c6c0b3] mt-1 tabular-nums">
                  {reviews.length} {t.avgText}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowForm((v) => !v)}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#e9cb6b] text-[#17201a] text-xs font-semibold hover:bg-[#f2da8a] transition-colors whitespace-nowrap shrink-0"
            >
              <MessageSquareQuote className="w-4 h-4" />
              <span>{showForm ? t.closeBtn : t.writeBtn}</span>
            </button>
          </div>
        </div>

        {/* Optional Inline Review Form (GDPR compliant) */}
        {showForm && (
          <form
            onSubmit={handleSubmit}
            className="mt-8 p-5 sm:p-6 bg-[#212c25] border border-[#34443a] rounded-2xl grid grid-cols-1 md:grid-cols-12 gap-4"
          >
            <div className="md:col-span-4 space-y-3">
              <label className="block text-xs font-medium text-[#d5d0c5]">
                {t.purchasedProduct}
              </label>
              <select
                value={selectedProdId}
                onChange={(e) => setSelectedProdId(Number(e.target.value))}
                className="w-full min-h-[42px] px-3 py-2 text-sm bg-[#17201a] border border-[#3c4d42] rounded-lg text-white"
              >
                {featuredProductsForSelect.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>

              <div className="flex items-center gap-2 pt-1">
                <span className="text-xs text-[#d5d0c5]">Voto:</span>
                {[1, 2, 3, 4, 5].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setRating(s)}
                    className="p-1 text-[#e9cb6b]"
                    aria-label={`Valuta ${s} stelle`}
                  >
                    <Star className="w-4 h-4" fill={s <= rating ? "currentColor" : "none"} />
                  </button>
                ))}
              </div>
            </div>

            <div className="md:col-span-8 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  type="text"
                  required
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder={tPdp.yourName}
                  className="min-h-[42px] px-3.5 py-2 text-sm bg-[#17201a] border border-[#3c4d42] rounded-lg text-white placeholder:text-[#8c887d]"
                />
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder={tPdp.city}
                  className="min-h-[42px] px-3.5 py-2 text-sm bg-[#17201a] border border-[#3c4d42] rounded-lg text-white placeholder:text-[#8c887d]"
                />
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder={tPdp.shortTitle}
                  className="min-h-[42px] px-3.5 py-2 text-sm bg-[#17201a] border border-[#3c4d42] rounded-lg text-white placeholder:text-[#8c887d]"
                />
              </div>

              <textarea
                required
                rows={2}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder={tPdp.yourExperience}
                className="w-full px-3.5 py-2 text-sm bg-[#17201a] border border-[#3c4d42] rounded-lg text-white placeholder:text-[#8c887d]"
              />

              <GdprConsentBlock
                idPrefix="home-rev"
                locale={locale}
                variant="dark"
                privacyAccepted={gdprAccepted}
                onPrivacyChange={setGdprAccepted}
                onOpenPolicy={onOpenPolicy}
              />

              <div className="flex items-center justify-between gap-3">
                {submitted ? (
                  <p className="text-xs text-[#a5e0bc] flex items-center gap-1.5">
                    <Check className="w-4 h-4" />
                    <span>{tPdp.reviewPublished}</span>
                  </p>
                ) : (
                  <span />
                )}
                <button
                  type="submit"
                  className="min-h-[44px] px-6 py-2.5 rounded-lg bg-[#e9cb6b] text-[#17201a] text-sm font-semibold hover:bg-[#f2da8a] transition-colors whitespace-nowrap"
                >
                  {tPdp.publishReview}
                </button>
              </div>
            </div>
          </form>
        )}

        {/* Category Filter Tabs */}
        <div className="mt-7 flex items-center gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap">
          {[
            ["all", t.allCats],
            ["limoncello-e-liquori", localizeCategoryName("limoncello-e-liquori", locale, "Limoncello e liquori")],
            ["olio-e-aceto", localizeCategoryName("olio-e-aceto", locale, "Olio e Aceto")],
            ["pasta", localizeCategoryName("pasta", locale, "Pasta")],
            ["dolci-miele-e-marmellate", localizeCategoryName("dolci-miele-e-marmellate", locale, "Dolci, miele e marmellate")],
            ["la-nostra-profumeria", localizeCategoryName("la-nostra-profumeria", locale, "Profumeria, Skincare")],
          ].map(([slug, label]) => (
            <button
              key={slug}
              type="button"
              onClick={() => setSelectedCategory(slug)}
              className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                selectedCategory === slug
                  ? "bg-[#faf8f4] text-[#17201a]"
                  : "bg-[#222d26] text-[#c6c0b3] hover:text-white border border-[#314036]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Review Cards: Swipeable snap row on mobile, grid on tablet/desktop */}
        <div className="mt-7 flex overflow-x-auto snap-x snap-mandatory no-scrollbar gap-4 -mx-4 px-4 pb-2 md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-2 lg:grid-cols-4 md:gap-5 md:overflow-visible">
          {filteredReviews.slice(0, 8).map((rev) => {
            const product = productMap.get(rev.productId);
            return (
              <article
                key={rev.id}
                className="w-[82vw] max-w-[320px] shrink-0 snap-start md:w-auto md:max-w-none flex flex-col justify-between p-5 bg-[#202b24] border border-[#2f3e34] rounded-2xl hover:border-[#4b6052] transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-0.5 text-[#e9cb6b]">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className="w-3.5 h-3.5"
                          fill={i < rev.rating ? "currentColor" : "none"}
                        />
                      ))}
                    </div>
                    <span className="text-[11px] text-[#9b9689]">{rev.date}</span>
                  </div>

                  <h3 className="font-sans text-[15px] font-semibold text-white leading-snug">
                    {rev.title}
                  </h3>
                  <p className="text-[13px] leading-relaxed text-[#cfc9bc] mt-2 line-clamp-4">
                    “{rev.comment}”
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#2e3d33] space-y-3">
                  <div className="text-xs text-[#b5afa2]">
                    <span className="font-medium text-white">{rev.author}</span> · {rev.location}
                  </div>

                  {product && (
                    <button
                      type="button"
                      onClick={() => onOpenProduct(product)}
                      className="w-full flex items-center gap-3 p-2 rounded-xl bg-[#faf8f4] text-[#17201a] hover:bg-white transition-colors text-left group"
                    >
                      <div className="w-10 h-10 rounded-lg bg-white overflow-hidden shrink-0">
                        <ProductImage
                          src={product.image}
                          alt={product.name}
                          categorySlug={product.categorySlug}
                          paddingClass="p-1"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-semibold truncate">{product.name}</div>
                        <div className="font-mono text-[11px] text-[#5c594f] tabular-nums">
                          {formatEuro(product.price)}
                        </div>
                      </div>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#7b5c06] shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
