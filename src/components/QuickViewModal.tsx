import { useMemo, useState } from "react";
import {
  X,
  Heart,
  ShoppingBag,
  Star,
  Minus,
  Plus,
  ArrowRight,
  Bell,
  Scale,
  Truck,
} from "lucide-react";
import type { Product } from "../data/catalog";
import { PRODUCTS } from "../data/catalog";
import type { ProductReview } from "../data/storeContent";
import { estimateProductWeightKg, getUpsellAndCrossSell } from "../utils/shipping";
import { TRANSLATIONS, localizeCategoryName, type Locale } from "../i18n/translations";
import { ProductImage } from "./ProductImage";
import { formatEuro } from "./ProductCard";

interface QuickViewModalProps {
  product: Product | null;
  locale: Locale;
  isWishlisted: boolean;
  reviews: ProductReview[];
  onClose: () => void;
  onOpenFullPage: (product: Product) => void;
  onToggleWishlist: (productId: number) => void;
  onAddToCart: (product: Product, qty: number) => void;
  onOpenWaitlist: (product: Product) => void;
}

export function QuickViewModal({
  product,
  locale,
  isWishlisted,
  reviews,
  onClose,
  onOpenFullPage,
  onToggleWishlist,
  onAddToCart,
  onOpenWaitlist,
}: QuickViewModalProps) {
  const [qty, setQty] = useState(1);
  const tCard = TRANSLATIONS[locale].card;
  const tPdp = TRANSLATIONS[locale].pdp;

  const { upsells, crossSells } = useMemo(() => {
    if (!product) return { upsells: [], crossSells: [] };
    return getUpsellAndCrossSell(product, PRODUCTS);
  }, [product]);

  if (!product) return null;

  const productReviews = reviews.filter((r) => r.productId === product.id);
  const avgRating =
    productReviews.length > 0
      ? productReviews.reduce((acc, r) => acc + r.rating, 0) / productReviews.length
      : 0;
  const weightKg = estimateProductWeightKg(product);
  const related = [...upsells.slice(0, 1), ...crossSells.slice(0, 2)];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={`Visualizzazione rapida ${product.name}`}
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
      <div className="relative z-10 w-full max-w-4xl max-h-[92vh] bg-[#faf8f4] rounded-2xl border border-[#e5e0d5] shadow-2xl overflow-y-auto">
        <div className="sticky top-0 z-20 flex items-center justify-between gap-2 px-4 sm:px-6 py-3.5 bg-[#faf8f4]/95 backdrop-blur border-b border-[#e5e0d5]">
          <span className="text-xs font-medium text-[#615d52] truncate min-w-0">
            {tCard.quickView} · {localizeCategoryName(product.categorySlug, locale, product.categoryName)}
          </span>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onOpenFullPage(product)}
              className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-lg border border-[#d6cfc0] bg-white text-xs font-medium text-[#17201a] hover:bg-[#f2efe8] transition-colors whitespace-nowrap"
            >
              <span>{tCard.quickView === "Anteprima" ? "Scheda & Video" : "Full Page & Video"}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Chiudi visualizzazione rapida"
              className="w-9 h-9 rounded-lg border border-[#e5e0d5] bg-white flex items-center justify-center text-[#17201a] hover:bg-[#f2efe8]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-6 grid grid-cols-1 md:grid-cols-12 gap-7 items-start">
          <div className="md:col-span-5 aspect-square bg-[radial-gradient(circle_at_50%_45%,#ffffff_0%,#f5f1e7_80%,#ede7d8_100%)] border border-[#e5e0d5] rounded-2xl overflow-hidden">
            <ProductImage
              src={product.image}
              alt={product.name}
              categorySlug={product.categorySlug}
              paddingClass="p-6"
            />
          </div>

          <div className="md:col-span-7 space-y-4">
            <div className="text-xs text-[#615d52]">
              {product.brandLine} ·{" "}
              <span className={product.inStock ? "text-[#1b5e3a] font-medium" : "text-[#8a3b2c] font-medium"}>
                {product.inStock ? tCard.inStock : tCard.outOfStock}
              </span>
            </div>

            <h2 className="font-editorial text-3xl font-semibold text-[#17201a] leading-tight">
              {product.name}
            </h2>

            <div className="flex flex-wrap items-center gap-4">
              <span className="font-mono text-2xl font-semibold tabular-nums text-[#17201a]">
                {formatEuro(product.price)}
              </span>
              {productReviews.length > 0 && (
                <span className="inline-flex items-center gap-1 text-xs text-[#5c594f] tabular-nums">
                  <Star className="w-3.5 h-3.5 text-[#9a7408]" fill="currentColor" />
                  <strong className="text-[#17201a]">{avgRating.toFixed(1)}</strong> ({productReviews.length})
                </span>
              )}
              <span className="inline-flex items-center gap-1 text-xs text-[#615d52] font-mono tabular-nums">
                <Scale className="w-3.5 h-3.5 text-[#7b5c06]" />
                {weightKg.toFixed(2).replace(".", ",")} kg
              </span>
            </div>

            {product.shortDescription && (
              <p className="text-sm leading-relaxed text-[#423f37]">
                {product.shortDescription}
              </p>
            )}

            <div className="pt-2 space-y-2.5">
              {product.inStock ? (
                <div className="flex flex-wrap gap-2.5">
                  <div className="inline-flex items-center justify-between border border-[#dcd5c7] rounded-lg bg-white px-2 h-11 w-28">
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      aria-label="Riduci quantità"
                      className="w-7 h-7 flex items-center justify-center rounded hover:bg-[#f2efe8]"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="font-mono text-sm font-medium tabular-nums">{qty}</span>
                    <button
                      type="button"
                      onClick={() => setQty((q) => q + 1)}
                      aria-label="Aumenta quantità"
                      className="w-7 h-7 flex items-center justify-center rounded hover:bg-[#f2efe8]"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      onAddToCart(product, qty);
                      onClose();
                    }}
                    className="flex-1 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#17201a] text-[#faf8f4] text-sm font-medium hover:bg-[#2a382f] transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>{tCard.addToCart} · {formatEuro(product.price * qty)}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleWishlist(product.id)}
                    aria-label={tCard.saveWishlist}
                    className={`w-11 h-11 rounded-lg border flex items-center justify-center transition-colors ${
                      isWishlisted
                        ? "bg-[#17201a] text-white border-[#17201a]"
                        : "bg-white text-[#17201a] border-[#dcd5c7] hover:bg-[#f2efe8]"
                    }`}
                  >
                    <Heart className="w-4 h-4" fill={isWishlisted ? "currentColor" : "none"} />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => onOpenWaitlist(product)}
                  className="w-full min-h-[44px] px-5 py-2.5 rounded-lg bg-[#17201a] text-white text-sm font-medium hover:bg-[#2a382f] flex items-center justify-center gap-2"
                >
                  <Bell className="w-4 h-4" />
                  <span>{tCard.notifyMe}</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => onOpenFullPage(product)}
                className="w-full min-h-[40px] px-4 py-2 rounded-lg border border-[#dcd5c7] bg-white text-xs font-medium text-[#17201a] hover:bg-[#f2efe8] transition-colors flex items-center justify-center gap-1.5"
              >
                <span>{tPdp.viewFullPageBtn}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="p-3 bg-[#f2efe8] rounded-xl flex items-center gap-2.5 text-xs text-[#423f37]">
              <Truck className="w-4 h-4 text-[#7b5c06] shrink-0" />
              <span>
                {tPdp.quickPreviewNote} ({weightKg.toFixed(2).replace(".", ",")} kg)
              </span>
            </div>
          </div>
        </div>

        {/* Connected Upsell / Cross-sell inside Quick View */}
        {related.length > 0 && (
          <div className="px-6 pb-6 pt-4 border-t border-[#e5e0d5] bg-white">
            <p className="text-xs font-semibold text-[#615d52] mb-3">
              {tPdp.quickRelatedTitle}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {related.map((rel) => (
                <div
                  key={rel.id}
                  className="flex items-center gap-3 p-2.5 bg-[#faf8f4] border border-[#e5e0d5] rounded-xl"
                >
                  <button
                    type="button"
                    onClick={() => onOpenFullPage(rel)}
                    className="w-12 h-12 rounded-lg bg-white overflow-hidden shrink-0"
                  >
                    <ProductImage
                      src={rel.image}
                      alt={rel.name}
                      categorySlug={rel.categorySlug}
                      paddingClass="p-1"
                    />
                  </button>
                  <div className="flex-1 min-w-0">
                    <button
                      type="button"
                      onClick={() => onOpenFullPage(rel)}
                      className="text-xs font-semibold text-[#17201a] truncate block w-full text-left hover:underline"
                    >
                      {rel.name}
                    </button>
                    <span className="font-mono text-xs text-[#5c594f] tabular-nums">
                      {formatEuro(rel.price)}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onAddToCart(rel, 1)}
                    aria-label={`Aggiungi ${rel.name}`}
                    className="w-8 h-8 rounded-lg bg-[#17201a] text-white flex items-center justify-center shrink-0 hover:bg-[#2a382f]"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
