import { Heart, ShoppingBag, Star, Bell, Eye } from "lucide-react";
import type { Product } from "../data/catalog";
import { estimateProductWeightKg } from "../utils/shipping";
import { TRANSLATIONS, localizeCategoryName, type Locale } from "../i18n/translations";
import { ProductImage } from "./ProductImage";

interface ProductCardProps {
  product: Product;
  locale: Locale;
  isWishlisted: boolean;
  rating: { avg: number; count: number };
  onToggleWishlist: (productId: number) => void;
  onAddToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
  onOpenFullPage: (product: Product) => void;
  onOpenWaitlist: (product: Product) => void;
}

export function formatEuro(amount: number): string {
  return `€${amount.toFixed(2).replace(".", ",")}`;
}

export function ProductCard({
  product,
  locale,
  isWishlisted,
  rating,
  onToggleWishlist,
  onAddToCart,
  onQuickView,
  onOpenFullPage,
  onOpenWaitlist,
}: ProductCardProps) {
  const t = TRANSLATIONS[locale].card;
  const catLabel = localizeCategoryName(product.categorySlug, locale, product.categoryName);
  const weightKg = estimateProductWeightKg(product);

  return (
    <article className="group flex flex-col bg-white border border-[#e5e0d5] rounded-2xl overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:border-[#cfc7b6] hover:shadow-[0_18px_40px_-16px_rgba(23,32,26,0.16)]">
      <div className="relative aspect-[4/3] sm:aspect-square bg-[radial-gradient(circle_at_50%_45%,#ffffff_0%,#f5f1e7_78%,#ede7d8_100%)] overflow-hidden border-b border-[#efece4]">
        <button
          type="button"
          onClick={() => onOpenFullPage(product)}
          className="w-full h-full block text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#17201a]"
          aria-label={`Apri pagina prodotto ${product.name}`}
        >
          <ProductImage
            src={product.image}
            alt={product.name}
            categorySlug={product.categorySlug}
            paddingClass="p-4 sm:p-6"
            className="transition-transform duration-300 group-hover:scale-[1.06]"
          />
        </button>

        <button
          type="button"
          onClick={() => onToggleWishlist(product.id)}
          aria-label={
            isWishlisted
              ? `Rimuovi ${product.name} dalla lista dei desideri`
              : `Aggiungi ${product.name} alla lista dei desideri`
          }
          aria-pressed={isWishlisted}
          className={`absolute top-3 right-3 w-10 h-10 rounded-full flex items-center justify-center border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17201a] ${
            isWishlisted
              ? "bg-[#17201a] text-[#faf8f4] border-[#17201a]"
              : "bg-white/95 text-[#17201a] border-[#e5e0d5] hover:bg-white shadow-sm"
          }`}
        >
          <Heart
            className="w-4 h-4"
            strokeWidth={1.8}
            fill={isWishlisted ? "currentColor" : "none"}
          />
        </button>

        <button
          type="button"
          onClick={() => onQuickView(product)}
          className="absolute bottom-2.5 left-3 inline-flex items-center gap-1.5 min-h-[34px] px-3 py-1.5 rounded-lg bg-white/95 backdrop-blur border border-[#e5e0d5] text-[11px] font-medium text-[#17201a] sm:opacity-0 sm:translate-y-1 sm:group-hover:opacity-100 sm:group-hover:translate-y-0 transition-all duration-200 shadow-sm hover:bg-white"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>{t.quickView}</span>
        </button>
      </div>

      <div className="flex-1 flex flex-col p-4 sm:p-5 gap-2.5 sm:gap-3">
        <div className="flex items-center justify-between gap-2 text-xs text-[#615d52]">
          <span className="truncate">
            {catLabel} · {weightKg.toFixed(2).replace(".", ",")} kg
          </span>
          {!product.inStock && (
            <span className="text-[#8a3b2c] font-medium shrink-0">{t.outOfStock}</span>
          )}
          {product.inStock && product.onSale && (
            <span className="text-[#7b5c06] font-semibold shrink-0">Sale</span>
          )}
        </div>

        <button
          type="button"
          onClick={() => onOpenFullPage(product)}
          className="text-left focus-visible:outline-none focus-visible:underline"
        >
          <h3 className="font-sans text-[15px] sm:text-[16px] font-semibold leading-snug text-[#17201a] line-clamp-2 group-hover:text-[#7b5c06] transition-colors">
            {product.name}
          </h3>
        </button>

        {product.shortDescription && (
          <p className="text-[13px] leading-relaxed text-[#5c594f] line-clamp-2">
            {product.shortDescription}
          </p>
        )}

        <div className="mt-auto pt-3 border-t border-[#efece4] flex items-center justify-between gap-3">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="font-mono text-[16px] font-semibold tabular-nums text-[#17201a]">
                {formatEuro(product.price)}
              </span>
              {product.onSale && product.regularPrice > product.price && (
                <span className="font-mono text-xs tabular-nums text-[#837e72] line-through">
                  {formatEuro(product.regularPrice)}
                </span>
              )}
            </div>
            {rating.count > 0 ? (
              <button
                type="button"
                onClick={() => onOpenFullPage(product)}
                className="mt-1 inline-flex items-center gap-1 text-xs text-[#5c594f] hover:text-[#17201a] tabular-nums"
              >
                <Star className="w-3.5 h-3.5 text-[#9a7408]" fill="currentColor" strokeWidth={1.5} />
                <span className="font-medium text-[#17201a]">{rating.avg.toFixed(1)}</span>
                <span>({rating.count})</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onOpenFullPage(product)}
                className="mt-1 inline-flex items-center gap-1 text-xs text-[#736e63] hover:text-[#17201a]"
              >
                <Star className="w-3.5 h-3.5 text-[#cbc4b5]" strokeWidth={1.5} />
                <span>Video & Q&A</span>
              </button>
            )}
          </div>

          {product.inStock ? (
            <button
              type="button"
              onClick={() => onAddToCart(product)}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] sm:min-h-[40px] px-4 py-2 rounded-lg bg-[#17201a] text-[#faf8f4] text-xs font-medium hover:bg-[#2a382f] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#17201a]"
            >
              <ShoppingBag className="w-3.5 h-3.5" strokeWidth={1.8} />
              <span>{t.addToCart}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onOpenWaitlist(product)}
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-[40px] px-3.5 py-2 rounded-lg border border-[#d6cfc0] bg-[#faf8f4] text-[#17201a] text-xs font-medium hover:bg-[#efece4] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17201a]"
            >
              <Bell className="w-3.5 h-3.5" strokeWidth={1.8} />
              <span>{t.notifyMe}</span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
