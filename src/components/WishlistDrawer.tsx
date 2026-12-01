import { X, Heart, ShoppingBag, Trash2, ArrowRight } from "lucide-react";
import type { Product } from "../data/catalog";
import { TRANSLATIONS, localizeCategoryName, type Locale } from "../i18n/translations";
import { ProductImage } from "./ProductImage";
import { formatEuro } from "./ProductCard";

interface WishlistDrawerProps {
  isOpen: boolean;
  locale: Locale;
  items: Product[];
  onClose: () => void;
  onRemove: (productId: number) => void;
  onMoveToCart: (product: Product) => void;
  onAddAllAvailable: () => void;
  onOpenDetail: (product: Product) => void;
}

export function WishlistDrawer({
  isOpen,
  locale,
  items,
  onClose,
  onRemove,
  onMoveToCart,
  onAddAllAvailable,
  onOpenDetail,
}: WishlistDrawerProps) {
  if (!isOpen) return null;
  const t = TRANSLATIONS[locale].wishlist;
  const tCard = TRANSLATIONS[locale].card;

  const availableItems = items.filter((p) => p.inStock);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Lista dei desideri"
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
      <aside className="relative z-10 w-full max-w-md bg-[#faf8f4] h-full flex flex-col border-l border-[#e5e0d5] shadow-2xl">
        <div className="flex items-center justify-between px-4 sm:px-6 py-4 sm:py-5 border-b border-[#e5e0d5] bg-white">
          <div>
            <h2 className="font-editorial text-2xl font-semibold text-[#17201a]">
              {t.title}
            </h2>
            <p className="text-xs text-[#615d52] tabular-nums mt-0.5">
              {items.length} {items.length === 1 ? t.savedSingular : t.savedPlural}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.title}
            className="w-10 h-10 rounded-lg border border-[#e5e0d5] flex items-center justify-center text-[#17201a] hover:bg-[#f2efe8] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 px-4">
              <div className="w-14 h-14 rounded-full bg-[#f2efe8] flex items-center justify-center text-[#7b5c06] mb-4">
                <Heart className="w-6 h-6" strokeWidth={1.6} />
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
                className="mt-6 inline-flex items-center gap-2 min-h-[42px] px-5 py-2.5 rounded-lg bg-[#17201a] text-[#faf8f4] text-xs font-medium hover:bg-[#2a382f] transition-colors"
              >
                <span>{t.exploreCatalog}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            items.map((product) => (
              <div
                key={product.id}
                className="flex gap-4 p-3.5 bg-white border border-[#e5e0d5] rounded-xl"
              >
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenDetail(product);
                  }}
                  className="w-20 h-20 rounded-lg overflow-hidden bg-[#f4f1ea] shrink-0"
                >
                  <ProductImage
                    src={product.image}
                    alt={product.name}
                    categorySlug={product.categorySlug}
                    paddingClass="p-1.5"
                  />
                </button>
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onOpenDetail(product);
                        }}
                        className="text-left text-sm font-semibold text-[#17201a] hover:underline line-clamp-2"
                      >
                        {product.name}
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemove(product.id)}
                        aria-label={`Rimuovi ${product.name}`}
                        className="text-[#837e72] hover:text-[#8a3b2c] p-1 shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs text-[#615d52] mt-0.5">
                      {localizeCategoryName(product.categorySlug, locale, product.categoryName)} ·{" "}
                      {product.inStock ? tCard.inStock : tCard.outOfStock}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-2 mt-3">
                    <span className="font-mono text-sm font-medium tabular-nums text-[#17201a]">
                      {formatEuro(product.price)}
                    </span>
                    {product.inStock && (
                      <button
                        type="button"
                        onClick={() => onMoveToCart(product)}
                        className="inline-flex items-center gap-1.5 min-h-[34px] px-3 py-1.5 rounded-lg bg-[#17201a] text-[#faf8f4] text-xs font-medium hover:bg-[#2a382f] transition-colors whitespace-nowrap"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>{t.moveToCart}</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {availableItems.length > 0 && (
          <div className="p-4 sm:p-6 border-t border-[#e5e0d5] bg-white">
            <button
              type="button"
              onClick={onAddAllAvailable}
              className="w-full min-h-[46px] px-5 py-3 rounded-lg bg-[#17201a] text-[#faf8f4] text-sm font-medium hover:bg-[#2a382f] transition-colors flex items-center justify-center gap-2"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>{t.addAll} ({availableItems.length})</span>
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
