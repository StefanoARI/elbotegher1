import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { motion } from "motion/react";
import {
  Search,
  ShoppingBag,
  Heart,
  SlidersHorizontal,
  X,
  ArrowRight,
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  Check,
  Bell,
  Star,
  User,
  Plus,
  Eye,
  Menu,
  Compass,
  Globe,
  Gift,
} from "lucide-react";
import { CATEGORIES, PRODUCTS, type Product } from "./data/catalog";
import {
  ASSETS,
  COMPANY_INFO,
  INITIAL_QUESTIONS,
  INITIAL_REVIEWS,
  PHYSICAL_STORES,
  type ProductQuestion,
  type ProductReview,
} from "./data/storeContent";
import {
  LOCALE_OPTIONS,
  TRANSLATIONS,
  localizeCategoryName,
  type Locale,
} from "./i18n/translations";
import { syncMultilingualSeo } from "./utils/seo";
import { ProductCard, formatEuro } from "./components/ProductCard";
import { ProductImage } from "./components/ProductImage";
import { QuickViewModal } from "./components/QuickViewModal";
import { ProductDetailPage } from "./components/ProductDetailPage";
import { CartDrawer, type CartItem } from "./components/CartDrawer";
import { WishlistDrawer } from "./components/WishlistDrawer";
import { StoreQA } from "./components/StoreQA";
import { AccountModal, type CustomerAccount } from "./components/AccountModal";
import { HomeReviewsSection } from "./components/HomeReviewsSection";
import { GroupPassportPage } from "./components/GroupPassportPage";
import { GiftCardPage, buildGiftCardProduct } from "./components/GiftCardPage";
import {
  CookieBanner,
  GdprConsentBlock,
  GdprPolicyModal,
} from "./components/GdprCompliance";

type SortOption = "featured" | "price-asc" | "price-desc" | "rating" | "name-asc";
type PriceFilter = "all" | "under10" | "10to20" | "over20";
type LineFilter = "all" | "Laboratorio Fra' Luca" | "El Botegher";

const STORAGE_KEYS = {
  cart: "elbotegher_cart_v1",
  wishlist: "elbotegher_wishlist_v1",
  reviews: "elbotegher_reviews_v1",
  questions: "elbotegher_questions_v1",
  account: "elbotegher_account_v1",
  locale: "elbotegher_locale_v1",
  cookieConsent: "elbotegher_cookie_consent_v1",
};

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function getInitialLocale(): Locale {
  if (typeof window !== "undefined") {
    const urlLang = new URLSearchParams(window.location.search).get("lang");
    if (urlLang === "it" || urlLang === "en" || urlLang === "de") return urlLang;
  }
  const stored = loadFromStorage<string>(STORAGE_KEYS.locale, "");
  if (stored === "it" || stored === "en" || stored === "de") return stored;
  return "it";
}

export default function App() {
  // Persistent state
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = loadFromStorage<
      Array<{ id: number; qty: number; price?: number; name?: string }>
    >(STORAGE_KEYS.cart, []);
    const map = new Map(PRODUCTS.map((p) => [p.id, p]));
    return saved
      .map((entry) => {
        const prod = map.get(entry.id);
        if (prod) return { product: prod, quantity: Math.max(1, entry.qty) };
        if (entry.id >= 9000) {
          const giftProd = buildGiftCardProduct(entry.price ?? Math.max(15, entry.id - 9000), "limonaia");
          return {
            product: entry.name ? { ...giftProd, name: entry.name } : giftProd,
            quantity: Math.max(1, entry.qty),
          };
        }
        return null;
      })
      .filter((x): x is CartItem => x !== null);
  });

  const [wishlistIds, setWishlistIds] = useState<number[]>(() =>
    loadFromStorage<number[]>(STORAGE_KEYS.wishlist, [2766, 2579])
  );
  const [reviews, setReviews] = useState<ProductReview[]>(() =>
    loadFromStorage<ProductReview[]>(STORAGE_KEYS.reviews, INITIAL_REVIEWS)
  );
  const [questions, setQuestions] = useState<ProductQuestion[]>(() =>
    loadFromStorage<ProductQuestion[]>(STORAGE_KEYS.questions, INITIAL_QUESTIONS)
  );
  const [account, setAccount] = useState<CustomerAccount | null>(() =>
    loadFromStorage<CustomerAccount | null>(STORAGE_KEYS.account, null)
  );

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEYS.cart,
        JSON.stringify(
          cart.map((c) =>
            c.product.categorySlug === "gift-card"
              ? {
                  id: c.product.id,
                  qty: c.quantity,
                  price: c.product.price,
                  name: c.product.name,
                }
              : { id: c.product.id, qty: c.quantity }
          )
        )
      );
    } catch {
      // ignore
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlistIds));
    } catch {
      // ignore
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.reviews, JSON.stringify(reviews));
    } catch {
      // ignore
    }
  }, [reviews]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.questions, JSON.stringify(questions));
    } catch {
      // ignore
    }
  }, [questions]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.account, JSON.stringify(account));
    } catch {
      // ignore
    }
  }, [account]);

  // Language & SEO state
  const [locale, setLocale] = useState<Locale>(getInitialLocale);
  const t = TRANSLATIONS[locale];

  // UI & Navigation state (supports Home, Dedicated Product Page, and Digital Group Passport Page)
  const [bannerVisible, setBannerVisible] = useState(true);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [isSearchOverlayOpen, setIsSearchOverlayOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const [cookieBannerVisible, setCookieBannerVisible] = useState<boolean>(
    () => !loadFromStorage<string>(STORAGE_KEYS.cookieConsent, "")
  );
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [activeProductPage, setActiveProductPage] = useState<Product | null>(() => {
    if (typeof window !== "undefined" && window.location.hash.startsWith("#prodotto/")) {
      const slug = window.location.hash.replace("#prodotto/", "");
      return PRODUCTS.find((p) => p.slug === slug) ?? null;
    }
    return null;
  });
  const [isGroupPage, setIsGroupPage] = useState<boolean>(() => {
    if (typeof window !== "undefined") {
      return window.location.hash === "#gruppo" || window.location.hash === "#passaporto";
    }
    return false;
  });
  const [isGiftCardPage, setIsGiftCardPage] = useState<boolean>(() => {
    if (typeof window !== "undefined") {
      return window.location.hash === "#gift-card";
    }
    return false;
  });
  const [waitlistProduct, setWaitlistProduct] = useState<Product | null>(null);
  const [waitlistEmail, setWaitlistEmail] = useState("");
  const [waitlistGdpr, setWaitlistGdpr] = useState(false);
  const [waitlistSent, setWaitlistSent] = useState(false);
  const [returnsModalOpen, setReturnsModalOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.locale, JSON.stringify(locale));
      const url = new URL(window.location.href);
      url.searchParams.set("lang", locale);
      window.history.replaceState(null, "", url.toString());
    } catch {
      // ignore
    }
  }, [locale]);

  useEffect(() => {
    syncMultilingualSeo({
      locale,
      activeProduct: activeProductPage,
      isGroupPage,
      isGiftCardPage,
      reviews,
      questions,
    });
  }, [locale, activeProductPage, isGroupPage, isGiftCardPage, reviews, questions]);

  // Sync browser back/forward with dedicated product page, group passport page, and gift card page
  useEffect(() => {
    function onHashChange() {
      if (window.location.hash.startsWith("#prodotto/")) {
        const slug = window.location.hash.replace("#prodotto/", "");
        setIsGroupPage(false);
        setIsGiftCardPage(false);
        setActiveProductPage(PRODUCTS.find((p) => p.slug === slug) ?? null);
      } else if (window.location.hash === "#gruppo" || window.location.hash === "#passaporto") {
        setActiveProductPage(null);
        setIsGiftCardPage(false);
        setIsGroupPage(true);
      } else if (window.location.hash === "#gift-card") {
        setActiveProductPage(null);
        setIsGroupPage(false);
        setIsGiftCardPage(true);
      } else {
        setActiveProductPage(null);
        setIsGroupPage(false);
        setIsGiftCardPage(false);
      }
    }
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  function openFullProductPage(product: Product) {
    setQuickViewProduct(null);
    setIsSearchOverlayOpen(false);
    setIsGroupPage(false);
    setIsGiftCardPage(false);
    setActiveProductPage(product);
    try {
      window.history.pushState(null, "", `?lang=${locale}#prodotto/${product.slug}`);
    } catch {
      // ignore
    }
  }

  function openGroupPassportPage() {
    setQuickViewProduct(null);
    setIsSearchOverlayOpen(false);
    setIsMobileMenuOpen(false);
    setActiveProductPage(null);
    setIsGiftCardPage(false);
    setIsGroupPage(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
    try {
      window.history.pushState(null, "", `?lang=${locale}#gruppo`);
    } catch {
      // ignore
    }
  }

  function openGiftCardPage() {
    setQuickViewProduct(null);
    setIsSearchOverlayOpen(false);
    setIsMobileMenuOpen(false);
    setActiveProductPage(null);
    setIsGroupPage(false);
    setIsGiftCardPage(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
    try {
      window.history.pushState(null, "", `?lang=${locale}#gift-card`);
    } catch {
      // ignore
    }
  }

  function closeSpecialPage(scrollToSection?: string) {
    setActiveProductPage(null);
    setIsGroupPage(false);
    setIsGiftCardPage(false);
    try {
      window.history.pushState(
        null,
        "",
        `?lang=${locale}${scrollToSection ? `#${scrollToSection}` : "#catalogo"}`
      );
    } catch {
      // ignore
    }
    if (scrollToSection) {
      setTimeout(() => {
        document.getElementById(scrollToSection)?.scrollIntoView({ behavior: "smooth" });
      }, 60);
    }
  }

  function handleCookieDecision(choice: "all" | "essential") {
    try {
      localStorage.setItem(STORAGE_KEYS.cookieConsent, JSON.stringify(choice));
    } catch {
      // ignore
    }
    setCookieBannerVisible(false);
  }

  // Filter & Quick-Search state
  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [priceFilter, setPriceFilter] = useState<PriceFilter>("all");
  const [lineFilter, setLineFilter] = useState<LineFilter>("all");
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [onlyLemon, setOnlyLemon] = useState(false);
  const [minRating, setMinRating] = useState<number>(0);
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [showFiltersPanel, setShowFiltersPanel] = useState(false);
  const [visibleCount, setVisibleCount] = useState(12);

  // Newsletter state (GDPR compliant)
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterPrivacy, setNewsletterPrivacy] = useState(false);
  const [newsletterMarketing, setNewsletterMarketing] = useState(false);
  const [newsletterDone, setNewsletterDone] = useState(false);

  // Toast feedback
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const overlaySearchRef = useRef<HTMLInputElement>(null);

  function showToast(msg: string) {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2600);
  }

  // Cmd+K shortcut opens header search overlay
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsSearchOverlayOpen(true);
      } else if (e.key === "Escape") {
        setIsSearchOverlayOpen(false);
        setIsMobileMenuOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (isSearchOverlayOpen) {
      setTimeout(() => overlaySearchRef.current?.focus(), 60);
    }
  }, [isSearchOverlayOpen]);

  // Rating map per product
  const ratingMap = useMemo(() => {
    const map = new Map<number, { avg: number; count: number }>();
    const grouped = new Map<number, number[]>();
    for (const r of reviews) {
      const arr = grouped.get(r.productId) ?? [];
      arr.push(r.rating);
      grouped.set(r.productId, arr);
    }
    for (const [pid, scores] of grouped.entries()) {
      const avg = scores.reduce((a, b) => a + b, 0) / scores.length;
      map.set(pid, { avg, count: scores.length });
    }
    return map;
  }, [reviews]);

  // Quick-search instant matches
  const quickSearchSuggestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) {
      return {
        cats: CATEGORIES,
        prods: PRODUCTS.filter((p) => [2766, 2762, 2579, 2686, 4816, 4940].includes(p.id)),
      };
    }
    const cats = CATEGORIES.filter((c) => c.name.toLowerCase().includes(q));
    const prods = PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q)
    ).slice(0, 6);
    return { cats, prods };
  }, [searchQuery]);

  // Flagship hero spotlight products
  const heroSpotlight = useMemo(
    () => PRODUCTS.filter((p) => [2766, 2579, 2686].includes(p.id)),
    []
  );

  // Filtered & sorted products
  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (selectedCategory !== "all" && p.categorySlug !== selectedCategory) return false;
      if (lineFilter !== "all" && p.brandLine !== lineFilter) return false;
      if (onlyInStock && !p.inStock) return false;
      if (onlyLemon && !p.hasGardaLemon) return false;
      if (priceFilter === "under10" && p.price >= 10) return false;
      if (priceFilter === "10to20" && (p.price < 10 || p.price > 20)) return false;
      if (priceFilter === "over20" && p.price <= 20) return false;
      if (minRating > 0) {
        const r = ratingMap.get(p.id);
        if (!r || r.avg < minRating) return false;
      }
      if (q) {
        const hay = `${p.name} ${p.categoryName} ${p.shortDescription} ${p.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    switch (sortBy) {
      case "price-asc":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        sorted.sort((a, b) => {
          const ra = ratingMap.get(a.id)?.avg ?? 0;
          const rb = ratingMap.get(b.id)?.avg ?? 0;
          return rb - ra || (ratingMap.get(b.id)?.count ?? 0) - (ratingMap.get(a.id)?.count ?? 0);
        });
        break;
      case "name-asc":
        sorted.sort((a, b) => a.name.localeCompare(b.name, "it"));
        break;
      default:
        sorted.sort((a, b) => {
          const ra = ratingMap.get(a.id)?.count ?? 0;
          const rb = ratingMap.get(b.id)?.count ?? 0;
          if (ra !== rb) return rb - ra;
          return a.featuredRank - b.featuredRank;
        });
    }
    return sorted;
  }, [
    searchQuery,
    selectedCategory,
    lineFilter,
    onlyInStock,
    onlyLemon,
    priceFilter,
    minRating,
    sortBy,
    ratingMap,
  ]);

  const visibleProducts = filteredProducts.slice(0, visibleCount);

  const wishlistProducts = useMemo(() => {
    const idSet = new Set(wishlistIds);
    return PRODUCTS.filter((p) => idSet.has(p.id));
  }, [wishlistIds]);

  const cartCount = cart.reduce((s, item) => s + item.quantity, 0);
  const cartSubtotal = cart.reduce((s, item) => s + item.product.price * item.quantity, 0);

  const activeFiltersCount =
    (selectedCategory !== "all" ? 1 : 0) +
    (priceFilter !== "all" ? 1 : 0) +
    (lineFilter !== "all" ? 1 : 0) +
    (onlyInStock ? 1 : 0) +
    (onlyLemon ? 1 : 0) +
    (minRating > 0 ? 1 : 0) +
    (searchQuery.trim() ? 1 : 0);

  function resetAllFilters() {
    setSearchQuery("");
    setSelectedCategory("all");
    setPriceFilter("all");
    setLineFilter("all");
    setOnlyInStock(false);
    setOnlyLemon(false);
    setMinRating(0);
    setSortBy("featured");
    setVisibleCount(12);
  }

  function handleSelectCategory(slug: string, scrollToCatalog = false) {
    setSelectedCategory(slug);
    setVisibleCount(12);
    if (activeProductPage || isGroupPage || isGiftCardPage) {
      closeSpecialPage("catalogo");
      return;
    }
    if (scrollToCatalog) {
      document.getElementById("catalogo")?.scrollIntoView({ behavior: "smooth" });
    }
  }

  function handleAddToCart(product: Product, qty = 1) {
    setCart((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + qty } : i
        );
      }
      return [...prev, { product, quantity: qty }];
    });
    showToast(`Aggiunto al carrello: ${product.name}`);
    setIsCartOpen(true);
  }

  function handleUpdateCartQty(productId: number, qty: number) {
    if (qty <= 0) {
      setCart((prev) => prev.filter((i) => i.product.id !== productId));
      return;
    }
    setCart((prev) =>
      prev.map((i) => (i.product.id === productId ? { ...i, quantity: qty } : i))
    );
  }

  function handleToggleWishlist(productId: number) {
    setWishlistIds((prev) => {
      const exists = prev.includes(productId);
      const next = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      showToast(exists ? "Rimosso dalla lista dei desideri" : "Salvato nella lista dei desideri");
      return next;
    });
  }

  function handleAddAllWishlistToCart() {
    const avail = wishlistProducts.filter((p) => p.inStock);
    if (avail.length === 0) return;
    setCart((prev) => {
      const next = [...prev];
      for (const p of avail) {
        const idx = next.findIndex((i) => i.product.id === p.id);
        if (idx >= 0) {
          next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 };
        } else {
          next.push({ product: p, quantity: 1 });
        }
      }
      return next;
    });
    setIsWishlistOpen(false);
    setIsCartOpen(true);
    showToast(`${avail.length} articoli spostati nel carrello`);
  }

  function handleAddReview(newRev: Omit<ProductReview, "id" | "date" | "verified">) {
    const rev: ProductReview = {
      ...newRev,
      id: `rev-${Date.now()}`,
      date: "Oggi",
      verified: true,
    };
    setReviews((prev) => [rev, ...prev]);
    showToast("Grazie! La tua recensione è stata pubblicata.");
  }

  function handleAddQuestion(newQ: Omit<ProductQuestion, "id" | "date" | "answeredBy" | "answer">) {
    const q: ProductQuestion = {
      ...newQ,
      id: `qa-${Date.now()}`,
      date: "Oggi",
      answer:
        "Grazie per la tua domanda! Il nostro team di Limone sul Garda ha ricevuto la richiesta e ti risponderà in dettaglio a breve (puoi anche scriverci su WhatsApp al +39 389 1190151 per risposta immediata).",
      answeredBy: "Presa in carico · Bottega El Botegher",
    };
    setQuestions((prev) => [q, ...prev]);
    showToast("Domanda inviata alla bottega!");
  }

  function handleWaitlistSubmit(e: FormEvent) {
    e.preventDefault();
    if (!waitlistEmail.trim() || !waitlistGdpr) return;
    setWaitlistSent(true);
    setTimeout(() => {
      setWaitlistSent(false);
      setWaitlistProduct(null);
      setWaitlistEmail("");
      setWaitlistGdpr(false);
      showToast("OK");
    }, 1500);
  }

  function handleNewsletterSubmit(e: FormEvent) {
    e.preventDefault();
    if (!newsletterEmail.trim() || !newsletterPrivacy) return;
    setNewsletterDone(true);
  }

  const recommendedForCart = useMemo(
    () => PRODUCTS.filter((p) => [2824, 2686, 2766, 2579].includes(p.id)),
    []
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#faf8f4] text-[#17201a]">
      {/* Slim Dismissible Top Bar <= 40px */}
      {bannerVisible && (
        <div className="bg-[#17201a] text-[#faf8f4] text-xs h-9 px-4 flex items-center justify-center relative">
          <p className="truncate pr-8 text-center">{t.promoBar}</p>
          <button
            type="button"
            onClick={() => setBannerVisible(false)}
            aria-label="Close promotional bar"
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#d5d0c5] hover:text-white"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Top Navigation Bar with Mobile Menu, Multilingual Selector, Group Passport, Search, Account, Wishlist & Cart */}
      <header className="sticky top-0 z-30 bg-[#faf8f4]/95 backdrop-blur border-b border-[#e5e0d5]">
        <div className="max-w-[1240px] mx-auto px-3.5 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Menu"
              className="lg:hidden w-10 h-10 rounded-lg border border-[#e5e0d5] bg-white text-[#17201a] hover:bg-[#f2efe8] flex items-center justify-center shrink-0"
            >
              <Menu className="w-4 h-4" strokeWidth={1.8} />
            </button>
            <a
              href="#"
              onClick={(e) => {
                if (activeProductPage || isGroupPage || isGiftCardPage) {
                  e.preventDefault();
                  closeSpecialPage();
                }
              }}
              className="font-editorial text-xl sm:text-[26px] font-semibold tracking-tight text-[#17201a] whitespace-nowrap shrink-0"
            >
              El Botegher
            </a>
          </div>

          <nav className="hidden lg:flex items-center gap-4 text-[13px] font-medium text-[#4a473e]">
            <a
              href="#catalogo"
              onClick={(e) => {
                if (activeProductPage || isGroupPage || isGiftCardPage) {
                  e.preventDefault();
                  closeSpecialPage("catalogo");
                }
              }}
              className="hover:text-[#17201a] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.catalog}
            </a>
            <a
              href="#recensioni"
              onClick={(e) => {
                if (activeProductPage || isGroupPage || isGiftCardPage) {
                  e.preventDefault();
                  closeSpecialPage("recensioni");
                }
              }}
              className="hover:text-[#17201a] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.reviews}
            </a>
            <a
              href="#laboratorio"
              onClick={(e) => {
                if (activeProductPage || isGroupPage || isGiftCardPage) {
                  e.preventDefault();
                  closeSpecialPage("laboratorio");
                }
              }}
              className="hover:text-[#17201a] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.lab}
            </a>
            <button
              type="button"
              onClick={openGiftCardPage}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                isGiftCardPage
                  ? "bg-[#17201a] text-[#e9cb6b]"
                  : "text-[#17201a] hover:bg-[#efeae0] font-semibold"
              }`}
            >
              <Gift className="w-3.5 h-3.5 text-[#7b5c06]" />
              <span>{t.nav.giftCard}</span>
            </button>
            <button
              type="button"
              onClick={openGroupPassportPage}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                isGroupPage
                  ? "bg-[#17201a] text-[#e9cb6b]"
                  : "text-[#7b5c06] hover:bg-[#efeae0] font-semibold"
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              <span>{t.nav.group}</span>
            </button>
            <a
              href="#botteghe"
              onClick={(e) => {
                if (activeProductPage || isGroupPage || isGiftCardPage) {
                  e.preventDefault();
                  closeSpecialPage("botteghe");
                }
              }}
              className="hover:text-[#17201a] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.stores}
            </a>
            <a
              href="#domande"
              onClick={(e) => {
                if (activeProductPage || isGroupPage || isGiftCardPage) {
                  e.preventDefault();
                  closeSpecialPage("domande");
                }
              }}
              className="hover:text-[#17201a] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.qa}
            </a>
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">

            <button
              type="button"
              onClick={() => setIsSearchOverlayOpen(true)}
              aria-label={t.nav.searchTitle}
              title={t.nav.searchTitle}
              className="w-10 h-10 rounded-lg border border-[#e5e0d5] bg-white text-[#17201a] hover:bg-[#f2efe8] transition-colors flex items-center justify-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17201a]"
            >
              <Search className="w-4 h-4" strokeWidth={1.8} />
            </button>

            <button
              type="button"
              onClick={() => setIsAccountOpen(true)}
              aria-label={account ? account.name : t.nav.accountTitle}
              title={account ? account.name : t.nav.accountTitle}
              className={`h-10 rounded-lg border transition-colors flex items-center justify-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17201a] ${
                account
                  ? "w-10 sm:w-auto sm:px-2.5 gap-1.5 bg-[#f2efe8] border-[#17201a] text-[#17201a]"
                  : "w-10 bg-white border-[#e5e0d5] text-[#17201a] hover:bg-[#f2efe8]"
              }`}
            >
              <User className="w-4 h-4" strokeWidth={1.8} />
              {account && (
                <span className="hidden sm:inline text-xs font-semibold max-w-[80px] truncate">
                  {account.name.split(" ")[0]}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsWishlistOpen(true)}
              aria-label={`${t.nav.wishlistTitle} (${wishlistIds.length})`}
              title={t.nav.wishlistTitle}
              className="relative w-10 h-10 rounded-lg border border-[#e5e0d5] bg-white text-[#17201a] hover:bg-[#f2efe8] transition-colors flex items-center justify-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17201a]"
            >
              <Heart className="w-4 h-4" strokeWidth={1.8} />
              {wishlistIds.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#7b5c06] text-white font-mono text-[10px] font-semibold flex items-center justify-center tabular-nums">
                  {wishlistIds.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="inline-flex items-center gap-1.5 sm:gap-2 min-h-[40px] px-3 sm:px-4 py-2 rounded-lg bg-[#17201a] text-[#faf8f4] text-xs font-medium hover:bg-[#2a382f] transition-colors whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#17201a]"
            >
              <ShoppingBag className="w-3.5 h-3.5" strokeWidth={1.8} />
              <span className="hidden md:inline">
                {t.nav.cartLabel} ({cartCount}) · {formatEuro(cartSubtotal)}
              </span>
              <span className="md:hidden">{cartCount}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {isGiftCardPage ? (
          <GiftCardPage
            locale={locale}
            onBackToShop={() => closeSpecialPage("catalogo")}
            onAddGiftCardToCart={(giftProd) => handleAddToCart(giftProd, 1)}
            onOpenPolicy={() => setIsPrivacyOpen(true)}
          />
        ) : isGroupPage ? (
          <GroupPassportPage
            locale={locale}
            onBackToShop={() => closeSpecialPage("catalogo")}
          />
        ) : activeProductPage ? (
          <ProductDetailPage
            product={activeProductPage}
            locale={locale}
            isWishlisted={wishlistIds.includes(activeProductPage.id)}
            reviews={reviews}
            questions={questions}
            onBack={() => closeSpecialPage("catalogo")}
            onSelectCategory={(slug) => handleSelectCategory(slug, true)}
            onSelectProduct={openFullProductPage}
            onQuickView={setQuickViewProduct}
            onToggleWishlist={handleToggleWishlist}
            onAddToCart={handleAddToCart}
            onAddReview={handleAddReview}
            onAddQuestion={handleAddQuestion}
            onOpenWaitlist={setWaitlistProduct}
            onOpenPolicy={() => setIsPrivacyOpen(true)}
          />
        ) : (
          <>
            {/* Cinematic Full-Bleed Editorial Hero + Mobile-Clean Flagship Trio */}
            <section className="max-w-[1240px] mx-auto px-4 sm:px-6 pt-4 sm:pt-6 pb-8 sm:pb-12">
              <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden border border-[#dcd5c7] min-h-[390px] sm:min-h-[520px] lg:min-h-[600px] flex flex-col justify-end">
                <img
                  src={ASSETS.heroLimonaia}
                  alt="Limonaia storica a Limone sul Garda con bottiglia di Limoncello del Garda"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-r from-[#0e1510]/92 via-[#121b15]/74 to-[#121b15]/30"
                  aria-hidden="true"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#0e1510]/90 via-[#0e1510]/30 to-transparent"
                  aria-hidden="true"
                />

                <div className="relative z-10 p-5 sm:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="lg:col-span-7 space-y-4 sm:space-y-5"
                  >
                    <p className="text-xs font-medium text-[#e9cb6b] tracking-wide">
                      {t.hero.eyebrow}
                    </p>
                    <h1 className="font-editorial text-[clamp(2rem,7.2vw,4.25rem)] font-semibold text-white leading-[1.06] text-balance">
                      {t.hero.headline}
                    </h1>
                    <p className="text-sm sm:text-base leading-relaxed text-[#e5e0d5] max-w-xl">
                      {t.hero.lead} <span className="hidden sm:inline">{t.hero.body}</span>
                    </p>

                    <div className="pt-1 sm:pt-2 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3">
                      <a
                        href="#catalogo"
                        className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-xl bg-[#e9cb6b] text-[#17201a] text-sm font-semibold hover:bg-[#f2da8a] transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>
                          {t.hero.ctaCatalog} ({PRODUCTS.length})
                        </span>
                        <ArrowRight className="w-4 h-4" />
                      </a>
                      <a
                        href="#recensioni"
                        className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-white/14 backdrop-blur-md border border-white/25 text-white text-sm font-medium hover:bg-white/20 transition-colors whitespace-nowrap shrink-0"
                      >
                        <Star className="w-4 h-4 text-[#e9cb6b]" fill="currentColor" />
                        <span>{t.hero.ctaReviews}</span>
                      </a>
                      <button
                        type="button"
                        onClick={openGroupPassportPage}
                        className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-[#e9cb6b] text-sm font-medium hover:bg-white/20 transition-colors whitespace-nowrap shrink-0"
                      >
                        <Compass className="w-4 h-4" />
                        <span>{t.hero.ctaPassport}</span>
                      </button>
                    </div>
                  </motion.div>

                  {/* Desktop Floating Spotlight */}
                  <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                    className="hidden lg:block lg:col-span-5 bg-[#faf8f4]/96 backdrop-blur-md border border-[#e5e0d5] rounded-2xl p-5 shadow-2xl"
                  >
                    <div className="flex items-center justify-between mb-3.5">
                      <span className="text-xs font-semibold text-[#7b5c06] tracking-wide">
                        {t.hero.spotlightEyebrow}
                      </span>
                      <span className="text-xs text-[#615d52] tabular-nums">
                        {t.hero.spotlightSub}
                      </span>
                    </div>
                    <div className="space-y-2.5">
                      {heroSpotlight.map((prod) => (
                        <div
                          key={prod.id}
                          className="flex items-center gap-3 p-2.5 rounded-xl bg-white border border-[#e8e2d6] hover:border-[#cfc7b6] transition-colors"
                        >
                          <button
                            type="button"
                            onClick={() => openFullProductPage(prod)}
                            className="w-14 h-14 rounded-lg bg-[#f6f3ec] overflow-hidden shrink-0"
                          >
                            <ProductImage
                              src={prod.image}
                              alt={prod.name}
                              categorySlug={prod.categorySlug}
                              paddingClass="p-1.5"
                            />
                          </button>
                          <button
                            type="button"
                            onClick={() => openFullProductPage(prod)}
                            className="flex-1 min-w-0 text-left"
                          >
                            <div className="text-sm font-semibold text-[#17201a] truncate hover:text-[#7b5c06]">
                              {prod.name}
                            </div>
                            <div className="flex items-center gap-2 text-xs text-[#615d52] mt-0.5 tabular-nums">
                              <span className="font-mono font-semibold text-[#17201a]">
                                {formatEuro(prod.price)}
                              </span>
                              <span>·</span>
                              <span className="truncate">{prod.categoryName}</span>
                            </div>
                          </button>
                          <button
                            type="button"
                            onClick={() => setQuickViewProduct(prod)}
                            aria-label={`Anteprima rapida ${prod.name}`}
                            className="w-9 h-9 rounded-lg border border-[#e5e0d5] bg-[#faf8f4] text-[#17201a] hover:bg-[#efece4] flex items-center justify-center shrink-0 transition-colors"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleAddToCart(prod, 1)}
                            aria-label={`Aggiungi ${prod.name} al carrello`}
                            className="w-9 h-9 rounded-lg bg-[#17201a] text-white hover:bg-[#2a382f] flex items-center justify-center shrink-0 transition-colors"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </div>

              {/* Mobile Spotlight Card placed cleanly below hero banner */}
              <div className="lg:hidden mt-4 bg-white border border-[#e5e0d5] rounded-2xl p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-[#7b5c06] tracking-wide">
                    {t.hero.spotlightEyebrow}
                  </span>
                  <span className="text-[11px] text-[#615d52]">{t.hero.spotlightMobileSub}</span>
                </div>
                <div className="space-y-2.5">
                  {heroSpotlight.map((prod) => (
                    <div
                      key={prod.id}
                      className="flex items-center gap-3 p-2 rounded-xl bg-[#faf8f4] border border-[#e8e2d6]"
                    >
                      <button
                        type="button"
                        onClick={() => openFullProductPage(prod)}
                        className="w-12 h-12 rounded-lg bg-white overflow-hidden shrink-0"
                      >
                        <ProductImage
                          src={prod.image}
                          alt={prod.name}
                          categorySlug={prod.categorySlug}
                          paddingClass="p-1"
                        />
                      </button>
                      <button
                        type="button"
                        onClick={() => openFullProductPage(prod)}
                        className="flex-1 min-w-0 text-left"
                      >
                        <div className="text-sm font-semibold text-[#17201a] truncate">
                          {prod.name}
                        </div>
                        <div className="font-mono text-xs font-semibold text-[#7b5c06] tabular-nums">
                          {formatEuro(prod.price)}
                        </div>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleAddToCart(prod, 1)}
                        aria-label={`${t.card.addToCart} ${prod.name}`}
                        className="w-10 h-10 rounded-lg bg-[#17201a] text-white flex items-center justify-center shrink-0"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* 3-Card Visual Editorial Categories Showcase (Horizontal Snap on Mobile) */}
              <div className="mt-5 sm:mt-8 flex overflow-x-auto snap-x snap-mandatory no-scrollbar gap-3.5 -mx-4 px-4 pb-1 md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible">
                {t.hero.catCards.map((card, idx) => {
                  const catImg =
                    idx === 0
                      ? ASSETS.catLimoncello
                      : idx === 1
                        ? ASSETS.catGastronomia
                        : ASSETS.catProfumeria;
                  return (
                    <button
                      key={card.slug}
                      type="button"
                      onClick={() => handleSelectCategory(card.slug, true)}
                      className="group relative w-[78vw] max-w-[300px] shrink-0 snap-start md:w-auto md:max-w-none aspect-[16/10] rounded-2xl overflow-hidden border border-[#dcd5c7] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17201a]"
                    >
                      <img
                        src={catImg}
                        alt={card.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-[#0e1510]/88 via-[#0e1510]/35 to-transparent"
                        aria-hidden="true"
                      />
                      <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex items-end justify-between gap-3">
                        <div>
                          <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-white">
                            {card.title}
                          </h2>
                          <p className="text-[11px] sm:text-xs text-[#dfd9cc] mt-0.5 line-clamp-1">
                            {card.subtitle}
                          </p>
                        </div>
                        <span className="w-9 h-9 rounded-full bg-white/15 backdrop-blur border border-white/25 text-white flex items-center justify-center shrink-0 group-hover:bg-[#e9cb6b] group-hover:text-[#17201a] group-hover:border-[#e9cb6b] transition-colors">
                          <ArrowRight className="w-4 h-4" />
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Catalog, Quick Search, Category Strip & Advanced Filters */}
            <section id="catalogo" className="py-12 border-t border-[#e5e0d5]">
              <div className="max-w-[1240px] mx-auto px-4 sm:px-6 space-y-6">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-[#7b5c06] tracking-wide mb-1.5">
                      {t.catalog.eyebrow}
                    </p>
                    <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#17201a]">
                      {t.catalog.title}
                    </h2>
                  </div>
                  <p className="text-xs text-[#615d52] tabular-nums">
                    {t.catalog.shippingSummary}
                  </p>
                </div>

                {/* Instant Quick-Search Bar + Sort + Filter Toggle */}
                <div className="grid grid-cols-2 lg:grid-cols-12 gap-2.5 sm:gap-3 items-stretch">
                  <div className="col-span-2 lg:col-span-6 relative">
                    <Search className="w-4 h-4 text-[#736e63] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      ref={searchInputRef}
                      type="search"
                      value={searchQuery}
                      onFocus={() => setSearchFocused(true)}
                      onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
                      onChange={(e) => {
                        setSearchQuery(e.target.value);
                        setVisibleCount(12);
                      }}
                      placeholder={t.catalog.searchPlaceholder}
                      aria-label={t.catalog.searchPlaceholder}
                      className="w-full min-h-[46px] pl-11 pr-10 sm:pr-20 py-2.5 text-sm bg-white border border-[#d6cfc0] rounded-xl text-[#17201a] placeholder:text-[#837e72] focus:outline-none focus:ring-2 focus:ring-[#17201a]"
                    />
                    {searchQuery ? (
                      <button
                        type="button"
                        onClick={() => setSearchQuery("")}
                        aria-label="Cancella ricerca"
                        className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-[#615d52] hover:text-[#17201a]"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    ) : (
                      <span className="hidden sm:inline-block absolute right-3.5 top-1/2 -translate-y-1/2 font-mono text-[11px] text-[#837e72] border border-[#e5e0d5] rounded px-1.5 py-0.5">
                        ⌘K
                      </span>
                    )}

                    {searchFocused &&
                      searchQuery.trim().length > 0 &&
                      (quickSearchSuggestions.cats.length > 0 ||
                        quickSearchSuggestions.prods.length > 0) && (
                        <div className="absolute left-0 right-0 top-[calc(100%+6px)] z-30 bg-white border border-[#d6cfc0] rounded-xl shadow-xl overflow-hidden divide-y divide-[#efece4]">
                          {quickSearchSuggestions.cats.length > 0 && (
                            <div className="p-3 bg-[#faf8f4]">
                              <p className="text-[11px] font-medium text-[#736e63] mb-2">
                                Categorie corrispondenti
                              </p>
                              <div className="flex flex-wrap gap-2">
                                {quickSearchSuggestions.cats.map((c) => (
                                  <button
                                    key={c.slug}
                                    type="button"
                                    onMouseDown={() => {
                                      handleSelectCategory(c.slug);
                                      setSearchQuery("");
                                    }}
                                    className="px-3 py-1.5 rounded-lg bg-white border border-[#dcd5c7] text-xs font-medium text-[#17201a] hover:bg-[#17201a] hover:text-white transition-colors"
                                  >
                                    {c.name} ({c.count})
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}
                          {quickSearchSuggestions.prods.length > 0 && (
                            <div className="p-2">
                              {quickSearchSuggestions.prods.map((p) => (
                                <button
                                  key={p.id}
                                  type="button"
                                  onMouseDown={() => openFullProductPage(p)}
                                  className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-[#f2efe8] text-left transition-colors"
                                >
                                  <div className="w-11 h-11 rounded-md overflow-hidden bg-[#f4f1ea] shrink-0">
                                    <ProductImage
                                      src={p.image}
                                      alt={p.name}
                                      categorySlug={p.categorySlug}
                                      paddingClass="p-1"
                                    />
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <div className="text-sm font-medium text-[#17201a] truncate">
                                      {p.name}
                                    </div>
                                    <div className="text-xs text-[#615d52] truncate">
                                      {p.categoryName} · {p.inStock ? "Disponibile" : "Esaurito"}
                                    </div>
                                  </div>
                                  <span className="font-mono text-sm font-medium tabular-nums text-[#17201a] shrink-0">
                                    {formatEuro(p.price)}
                                  </span>
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                  </div>

                  <div className="col-span-1 lg:col-span-3">
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as SortOption)}
                      aria-label="Sort products"
                      className="w-full min-h-[46px] px-3 sm:px-4 py-2.5 text-xs sm:text-sm bg-white border border-[#d6cfc0] rounded-xl text-[#17201a] focus:outline-none focus:ring-2 focus:ring-[#17201a]"
                    >
                      <option value="featured">{t.catalog.sortFeatured}</option>
                      <option value="price-asc">{t.catalog.sortPriceAsc}</option>
                      <option value="price-desc">{t.catalog.sortPriceDesc}</option>
                      <option value="rating">{t.catalog.sortRating}</option>
                      <option value="name-asc">{t.catalog.sortNameAsc}</option>
                    </select>
                  </div>

                  <div className="col-span-1 lg:col-span-3 flex">
                    <button
                      type="button"
                      onClick={() => setShowFiltersPanel((v) => !v)}
                      aria-expanded={showFiltersPanel}
                      className={`w-full inline-flex items-center justify-center gap-2 min-h-[46px] px-3 sm:px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                        showFiltersPanel || activeFiltersCount > 0
                          ? "bg-[#17201a] text-[#faf8f4] border-[#17201a]"
                          : "bg-white text-[#17201a] border-[#d6cfc0] hover:bg-[#f2efe8]"
                      }`}
                    >
                      <SlidersHorizontal className="w-4 h-4" />
                      <span>
                        {t.catalog.filters} {activeFiltersCount > 0 ? `(${activeFiltersCount})` : ""}
                      </span>
                    </button>
                  </div>
                </div>

                {/* Fast Category Switcher Strip */}
                <div className="flex items-center gap-1.5 p-1.5 bg-[#eae5da] rounded-xl overflow-x-auto no-scrollbar">
                  <button
                    type="button"
                    onClick={() => handleSelectCategory("all")}
                    className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                      selectedCategory === "all"
                        ? "bg-white text-[#17201a] shadow-sm"
                        : "text-[#4a473e] hover:text-[#17201a]"
                    }`}
                  >
                    {t.catalog.all} ({PRODUCTS.length})
                  </button>
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.slug}
                      type="button"
                      onClick={() => handleSelectCategory(cat.slug)}
                      className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                        selectedCategory === cat.slug
                          ? "bg-white text-[#17201a] shadow-sm"
                          : "text-[#4a473e] hover:text-[#17201a]"
                      }`}
                    >
                      {localizeCategoryName(cat.slug, locale, cat.name)} ({cat.count})
                    </button>
                  ))}
                </div>

                {/* Expandable Advanced Filters Panel */}
                {showFiltersPanel && (
                  <div className="p-5 bg-white border border-[#e5e0d5] rounded-xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    <div>
                      <label className="block text-xs font-medium text-[#615d52] mb-2">
                        {t.catalog.priceRange}
                      </label>
                      <div className="flex flex-wrap gap-1.5">
                        {(
                          [
                            ["all", t.catalog.priceAll],
                            ["under10", t.catalog.priceUnder10],
                            ["10to20", t.catalog.price10to20],
                            ["over20", t.catalog.priceOver20],
                          ] as const
                        ).map(([val, label]) => (
                          <button
                            key={val}
                            type="button"
                            onClick={() => setPriceFilter(val)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                              priceFilter === val
                                ? "bg-[#17201a] text-white border-[#17201a]"
                                : "bg-[#faf8f4] text-[#423f37] border-[#dcd5c7] hover:bg-[#efece4]"
                            }`}
                          >
                            {label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#615d52] mb-2">
                        {t.catalog.line}
                      </label>
                      <div className="flex flex-wrap gap-1.5">
                        {(
                          [
                            ["all", t.catalog.lineAll],
                            ["Laboratorio Fra' Luca", "Fra’ Luca"],
                            ["El Botegher", "El Botegher"],
                          ] as const
                        ).map(([val, label]) => (
                          <button
                            key={val}
                            type="button"
                            onClick={() => setLineFilter(val)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                              lineFilter === val
                                ? "bg-[#17201a] text-white border-[#17201a]"
                                : "bg-[#faf8f4] text-[#423f37] border-[#dcd5c7] hover:bg-[#efece4]"
                            }`}
                          >
                            {label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#615d52] mb-2">
                        {t.catalog.minRating}
                      </label>
                      <div className="flex flex-wrap gap-1.5">
                        {[
                          [0, t.catalog.ratingAll],
                          [4, t.catalog.rating4],
                          [5, t.catalog.rating5],
                        ].map(([val, label]) => (
                          <button
                            key={String(val)}
                            type="button"
                            onClick={() => setMinRating(Number(val))}
                            className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                              minRating === val
                                ? "bg-[#17201a] text-white border-[#17201a]"
                                : "bg-[#faf8f4] text-[#423f37] border-[#dcd5c7] hover:bg-[#efece4]"
                            }`}
                          >
                            {Number(val) > 0 && <Star className="w-3 h-3" fill="currentColor" />}
                            <span>{label}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      <span className="block text-xs font-medium text-[#615d52]">
                        {t.catalog.quickPrefs}
                      </span>
                      <label className="flex items-center gap-2.5 text-xs text-[#17201a] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={onlyInStock}
                          onChange={(e) => setOnlyInStock(e.target.checked)}
                          className="accent-[#17201a] w-4 h-4"
                        />
                        <span>{t.catalog.onlyInStock}</span>
                      </label>
                      <label className="flex items-center gap-2.5 text-xs text-[#17201a] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={onlyLemon}
                          onChange={(e) => setOnlyLemon(e.target.checked)}
                          className="accent-[#17201a] w-4 h-4"
                        />
                        <span>{t.catalog.onlyLemon}</span>
                      </label>
                    </div>
                  </div>
                )}

                {/* Results Counter & Clear */}
                <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#5c594f]">
                  <span className="tabular-nums">
                    {t.catalog.showing}{" "}
                    <strong className="text-[#17201a]">{visibleProducts.length}</strong>{" "}
                    {t.catalog.of}{" "}
                    <strong className="text-[#17201a]">{filteredProducts.length}</strong>{" "}
                    {t.catalog.products}
                  </span>
                  {activeFiltersCount > 0 && (
                    <button
                      type="button"
                      onClick={resetAllFilters}
                      className="text-xs font-medium text-[#17201a] underline underline-offset-4 hover:text-[#7b5c06]"
                    >
                      {t.catalog.resetFilters}
                    </button>
                  )}
                </div>

                {/* 3-Column Uniform Product Grid */}
                {filteredProducts.length === 0 ? (
                  <div className="p-12 bg-white border border-[#e5e0d5] rounded-2xl text-center">
                    <h3 className="font-editorial text-2xl font-semibold text-[#17201a]">
                      {t.catalog.emptyTitle}
                    </h3>
                    <p className="text-sm text-[#5c594f] mt-2">{t.catalog.emptyBody}</p>
                    <button
                      type="button"
                      onClick={resetAllFilters}
                      className="mt-5 min-h-[42px] px-5 py-2.5 rounded-lg bg-[#17201a] text-[#faf8f4] text-xs font-medium hover:bg-[#2a382f]"
                    >
                      {t.catalog.showAllCatalog}
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                      {visibleProducts.map((product) => (
                        <ProductCard
                          key={product.id}
                          product={product}
                          locale={locale}
                          isWishlisted={wishlistIds.includes(product.id)}
                          rating={ratingMap.get(product.id) ?? { avg: 0, count: 0 }}
                          onToggleWishlist={handleToggleWishlist}
                          onAddToCart={(p) => handleAddToCart(p, 1)}
                          onQuickView={setQuickViewProduct}
                          onOpenFullPage={openFullProductPage}
                          onOpenWaitlist={(p) => setWaitlistProduct(p)}
                        />
                      ))}
                    </div>

                    {visibleCount < filteredProducts.length && (
                      <div className="pt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
                        <button
                          type="button"
                          onClick={() => setVisibleCount((c) => c + 12)}
                          className="min-h-[46px] px-7 py-3 rounded-lg bg-[#17201a] text-[#faf8f4] text-sm font-medium hover:bg-[#2a382f] transition-colors"
                        >
                          {t.catalog.loadMore} ({filteredProducts.length - visibleCount} {t.catalog.remaining})
                        </button>
                        <button
                          type="button"
                          onClick={() => setVisibleCount(filteredProducts.length)}
                          className="min-h-[46px] px-6 py-3 rounded-lg border border-[#cfc7b6] bg-white text-[#17201a] text-sm font-medium hover:bg-[#f2efe8] transition-colors"
                        >
                          {t.catalog.showAll} ({filteredProducts.length})
                        </button>
                      </div>
                    )}
                  </>
                )}
              </div>
            </section>

            {/* Home Verified Reviews Section (Dark Garda Olive Contrast Canvas) */}
            <HomeReviewsSection
              reviews={reviews}
              products={PRODUCTS}
              locale={locale}
              onOpenProduct={openFullProductPage}
              onAddReview={handleAddReview}
              onOpenPolicy={() => setIsPrivacyOpen(true)}
            />

            {/* Story & Craftsmanship: Laboratorio Fra' Luca 2021 + 9 Physical Stores + Link to Group Passport */}
            <section id="laboratorio" className="py-20 border-t border-[#e5e0d5] bg-white">
              <div className="max-w-[1240px] mx-auto px-4 sm:px-6 space-y-16">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
                  <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-[#e5e0d5] bg-[#f2efe8] min-h-[300px]">
                    <img
                      src={ASSETS.editorialLab}
                      alt="Laboratorio artigianale Fra' Luca a Limone sul Garda con infusioni di scorze di limone"
                      className="w-full h-full lg:h-full object-cover"
                    />
                  </div>

                  <div className="lg:col-span-6 flex flex-col justify-center space-y-5 lg:pl-4">
                    <p className="text-xs font-medium text-[#7b5c06] tracking-wide">
                      {t.lab.eyebrow}
                    </p>
                    <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#17201a] text-balance leading-[1.1]">
                      {t.lab.title}
                    </h2>
                    <p className="text-[15px] leading-relaxed text-[#423f37]">
                      {t.lab.lead}
                    </p>
                    <p className="text-[15px] leading-relaxed text-[#423f37]">
                      {t.lab.body}
                    </p>

                    <div className="pt-2 flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          setLineFilter("Laboratorio Fra' Luca");
                          setShowFiltersPanel(true);
                          document.getElementById("catalogo")?.scrollIntoView({ behavior: "smooth" });
                        }}
                        className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#17201a] text-[#faf8f4] text-sm font-medium hover:bg-[#2a382f] transition-colors"
                      >
                        <span>{t.lab.cta}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={openGroupPassportPage}
                        className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg border border-[#17201a] bg-[#faf8f4] text-[#17201a] text-sm font-medium hover:bg-[#efece4] transition-colors"
                      >
                        <Compass className="w-4 h-4 text-[#7b5c06]" />
                        <span>{t.hero.ctaPassport}</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* 9 Physical Stores */}
                <div id="botteghe" className="pt-12 border-t border-[#e5e0d5]">
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                    <div className="max-w-2xl">
                      <p className="text-xs font-medium text-[#7b5c06] tracking-wide mb-1.5">
                        {t.lab.storesEyebrow}
                      </p>
                      <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#17201a]">
                        {t.lab.storesTitle}
                      </h2>
                    </div>

                    <button
                      type="button"
                      onClick={openGroupPassportPage}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7b5c06] hover:text-[#17201a] underline underline-offset-4 shrink-0"
                    >
                      <Compass className="w-4 h-4" />
                      <span>{t.footer.groupBtn} →</span>
                    </button>
                  </div>

                  <div className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar gap-3.5 -mx-4 px-4 pb-2 sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-4 sm:overflow-visible">
                    {PHYSICAL_STORES.map((store) => (
                      <div
                        key={store.name}
                        className="w-[76vw] max-w-[290px] shrink-0 snap-start sm:w-auto sm:max-w-none p-5 bg-[#faf8f4] border border-[#e5e0d5] rounded-xl flex flex-col justify-between gap-2"
                      >
                        <div>
                          <h3 className="font-sans text-[15px] font-semibold text-[#17201a]">
                            {store.name}
                          </h3>
                          <p className="text-xs text-[#615d52] mt-1">{store.specialty}</p>
                        </div>
                        <div className="pt-3 border-t border-[#e8e2d6] flex items-start gap-2 text-xs text-[#423f37]">
                          <MapPin className="w-3.5 h-3.5 text-[#7b5c06] shrink-0 mt-0.5" />
                          <span>
                            {store.address}, {store.town}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Interactive Store Q&A Section */}
            <StoreQA
              questions={questions}
              locale={locale}
              onAddQuestion={handleAddQuestion}
              onOpenPolicy={() => setIsPrivacyOpen(true)}
            />
          </>
        )}
      </main>

      {/* Footer with GDPR Newsletter & Legal Links */}
      <footer className="bg-[#17201a] text-[#e6e1d6] border-t border-[#28332c]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-5 space-y-4">
            <div className="font-editorial text-3xl font-semibold text-white">
              El Botegher
            </div>
            <p className="text-sm leading-relaxed text-[#c6c0b3] max-w-md">
              {t.footer.newsletterSub}
            </p>

            {newsletterDone ? (
              <div className="p-4 bg-[#222d26] border border-[#36463c] rounded-xl text-sm text-white flex items-center gap-3">
                <Check className="w-5 h-5 text-[#e9cb6b] shrink-0" />
                <span>{t.footer.newsletterDone}</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="space-y-3 max-w-md">
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder={t.footer.emailPlaceholder}
                    aria-label={t.footer.emailPlaceholder}
                    className="flex-1 min-h-[44px] px-4 py-2 text-sm bg-[#222d26] border border-[#39483e] rounded-lg text-white placeholder:text-[#9c968a] focus:outline-none focus:ring-2 focus:ring-[#e9cb6b]"
                  />
                  <button
                    type="submit"
                    className="min-h-[44px] px-5 py-2 rounded-lg bg-[#e9cb6b] text-[#17201a] text-sm font-semibold hover:bg-[#f2da8a] transition-colors whitespace-nowrap"
                  >
                    {t.footer.newsletterCta}
                  </button>
                </div>
                <GdprConsentBlock
                  idPrefix="footer-news"
                  locale={locale}
                  variant="dark"
                  privacyAccepted={newsletterPrivacy}
                  onPrivacyChange={setNewsletterPrivacy}
                  showMarketing
                  marketingAccepted={newsletterMarketing}
                  onMarketingChange={setNewsletterMarketing}
                  onOpenPolicy={() => setIsPrivacyOpen(true)}
                />
              </form>
            )}
          </div>

          <div className="lg:col-span-3 space-y-3 text-sm">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#a7a195]">
              {t.footer.contactsHeading}
            </h3>
            <p className="text-[#dcd6c8]">{COMPANY_INFO.shopAddress}</p>
            <div className="space-y-2 pt-1 text-xs text-[#c6c0b3]">
              <a
                href={`tel:${COMPANY_INFO.phone1.replace(/\s+/g, "")}`}
                className="flex items-center gap-2 hover:text-white"
              >
                <Phone className="w-3.5 h-3.5 text-[#e9cb6b]" />
                <span>Tel. {COMPANY_INFO.phone1} / {COMPANY_INFO.phone2}</span>
              </a>
              <a
                href="https://wa.me/393891190151"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 hover:text-white"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#e9cb6b]" />
                <span>WhatsApp {COMPANY_INFO.whatsapp}</span>
              </a>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="flex items-center gap-2 hover:text-white"
              >
                <Mail className="w-3.5 h-3.5 text-[#e9cb6b]" />
                <span>{COMPANY_INFO.email}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-3 text-xs text-[#b5afa2]">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#a7a195]">
              {t.footer.legalHeading}
            </h3>
            <p className="text-[#dcd6c8] font-medium">{COMPANY_INFO.legalName}</p>
            <p>{COMPANY_INFO.address}</p>
            <p className="font-mono">
              P.IVA {COMPANY_INFO.piva} · C.F. {COMPANY_INFO.cf} · SDI: {COMPANY_INFO.sdi}
            </p>
            <div className="pt-2 flex flex-wrap gap-x-4 gap-y-2">
              <button
                type="button"
                onClick={() => setReturnsModalOpen(true)}
                className="text-white underline underline-offset-4 hover:text-[#e9cb6b]"
              >
                {t.footer.returnsBtn}
              </button>
              <button
                type="button"
                onClick={() => setIsPrivacyOpen(true)}
                className="text-white underline underline-offset-4 hover:text-[#e9cb6b]"
              >
                {t.footer.privacyBtn}
              </button>
              <button
                type="button"
                onClick={openGiftCardPage}
                className="text-[#e9cb6b] underline underline-offset-4 hover:text-white"
              >
                {t.footer.giftCardBtn}
              </button>
              <button
                type="button"
                onClick={openGroupPassportPage}
                className="text-[#e9cb6b] underline underline-offset-4 hover:text-white"
              >
                {t.footer.groupBtn}
              </button>
              <a
                href="#domande"
                onClick={(e) => {
                  if (activeProductPage || isGroupPage || isGiftCardPage) {
                    e.preventDefault();
                    closeSpecialPage("domande");
                  }
                }}
                className="text-white underline underline-offset-4 hover:text-[#e9cb6b]"
              >
                {t.footer.faqBtn}
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Header Quick Search Command Overlay */}
      {isSearchOverlayOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center p-4 sm:pt-20 bg-black/55 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label={t.nav.searchTitle}
        >
          <div
            className="fixed inset-0"
            onClick={() => setIsSearchOverlayOpen(false)}
            aria-hidden="true"
          />
          <div className="relative z-10 w-full max-w-2xl bg-[#faf8f4] border border-[#d6cfc0] rounded-2xl shadow-2xl overflow-hidden">
            <div className="flex items-center gap-3 px-4 py-3.5 bg-white border-b border-[#e5e0d5]">
              <Search className="w-5 h-5 text-[#7b5c06] shrink-0" />
              <input
                ref={overlaySearchRef}
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.catalog.searchPlaceholder}
                className="flex-1 text-base bg-transparent text-[#17201a] placeholder:text-[#837e72] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setIsSearchOverlayOpen(false)}
                aria-label={t.gdpr.close}
                className="w-9 h-9 rounded-lg border border-[#e5e0d5] flex items-center justify-center text-[#17201a] hover:bg-[#f2efe8]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-[65vh] overflow-y-auto p-4 space-y-4">
              <div>
                <p className="text-xs font-medium text-[#615d52] mb-2">{t.nav.allCategories}</p>
                <div className="flex flex-wrap gap-1.5">
                  {quickSearchSuggestions.cats.map((c) => (
                    <button
                      key={c.slug}
                      type="button"
                      onClick={() => {
                        setIsSearchOverlayOpen(false);
                        setSearchQuery("");
                        handleSelectCategory(c.slug, true);
                      }}
                      className="px-3 py-1.5 rounded-lg bg-white border border-[#dcd5c7] text-xs font-medium text-[#17201a] hover:bg-[#17201a] hover:text-white transition-colors"
                    >
                      {localizeCategoryName(c.slug, locale, c.name)} ({c.count})
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-medium text-[#615d52] mb-2">
                  {t.catalog.products}
                </p>
                <div className="space-y-2">
                  {quickSearchSuggestions.prods.length === 0 ? (
                    <p className="text-sm text-[#5c594f] py-4 text-center">
                      {t.catalog.emptyTitle} (“{searchQuery}”)
                    </p>
                  ) : (
                    quickSearchSuggestions.prods.map((p) => (
                      <div
                        key={p.id}
                        className="flex items-center gap-3 p-2.5 bg-white border border-[#e5e0d5] rounded-xl hover:border-[#17201a] transition-colors"
                      >
                        <button
                          type="button"
                          onClick={() => openFullProductPage(p)}
                          className="w-14 h-14 rounded-lg bg-[#f6f3ec] overflow-hidden shrink-0"
                        >
                          <ProductImage
                            src={p.image}
                            alt={p.name}
                            categorySlug={p.categorySlug}
                            paddingClass="p-1.5"
                          />
                        </button>
                        <button
                          type="button"
                          onClick={() => openFullProductPage(p)}
                          className="flex-1 min-w-0 text-left"
                        >
                          <div className="text-sm font-semibold text-[#17201a] truncate">
                            {p.name}
                          </div>
                          <div className="text-xs text-[#615d52] truncate">
                            {localizeCategoryName(p.categorySlug, locale, p.categoryName)} ·{" "}
                            {p.inStock ? t.card.inStock : t.card.outOfStock}
                          </div>
                        </button>
                        <span className="font-mono text-sm font-semibold tabular-nums text-[#17201a] shrink-0">
                          {formatEuro(p.price)}
                        </span>
                        {p.inStock && (
                          <button
                            type="button"
                            onClick={() => {
                              setIsSearchOverlayOpen(false);
                              handleAddToCart(p, 1);
                            }}
                            className="min-h-[36px] px-3 py-1.5 rounded-lg bg-[#17201a] text-white text-xs font-medium hover:bg-[#2a382f] shrink-0"
                          >
                            {t.card.addToCart}
                          </button>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Account Modal */}
      <AccountModal
        isOpen={isAccountOpen}
        locale={locale}
        account={account}
        wishlistCount={wishlistIds.length}
        onClose={() => setIsAccountOpen(false)}
        onLogin={(acc) => {
          setAccount(acc);
          setIsAccountOpen(false);
          showToast(acc.name);
        }}
        onLogout={() => {
          setAccount(null);
          showToast(t.account.logout);
        }}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onOpenPolicy={() => setIsPrivacyOpen(true)}
      />

      {/* Quick View Modal */}
      <QuickViewModal
        product={quickViewProduct}
        locale={locale}
        isWishlisted={quickViewProduct ? wishlistIds.includes(quickViewProduct.id) : false}
        reviews={reviews}
        onClose={() => setQuickViewProduct(null)}
        onOpenFullPage={openFullProductPage}
        onToggleWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
        onOpenWaitlist={(p) => {
          setQuickViewProduct(null);
          setWaitlistProduct(p);
        }}
      />

      {/* Cart & Checkout Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        locale={locale}
        items={cart}
        recommendedProducts={recommendedForCart}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleUpdateCartQty}
        onRemove={(id) => setCart((prev) => prev.filter((i) => i.product.id !== id))}
        onAddRecommended={(p) => handleAddToCart(p, 1)}
        onClearCart={() => setCart([])}
        onOpenPolicy={() => setIsPrivacyOpen(true)}
      />

      {/* Wishlist Drawer */}
      <WishlistDrawer
        isOpen={isWishlistOpen}
        locale={locale}
        items={wishlistProducts}
        onClose={() => setIsWishlistOpen(false)}
        onRemove={(id) => handleToggleWishlist(id)}
        onMoveToCart={(p) => {
          handleAddToCart(p, 1);
          setIsWishlistOpen(false);
        }}
        onAddAllAvailable={handleAddAllWishlistToCart}
        onOpenDetail={openFullProductPage}
      />

      {/* Out-of-stock Waitlist Modal (GDPR compliant) */}
      {waitlistProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label={t.card.notifyMe}
        >
          <div className="fixed inset-0" onClick={() => setWaitlistProduct(null)} aria-hidden="true" />
          <div className="relative z-10 w-full max-w-md bg-[#faf8f4] border border-[#e5e0d5] rounded-2xl p-6 shadow-2xl space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#7b5c06]">El Botegher</p>
                <h3 className="font-editorial text-2xl font-semibold text-[#17201a] mt-1">
                  {waitlistProduct.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setWaitlistProduct(null)}
                aria-label="Close"
                className="w-9 h-9 rounded-lg border border-[#e5e0d5] bg-white flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleWaitlistSubmit} className="space-y-3">
              <input
                type="email"
                required
                value={waitlistEmail}
                onChange={(e) => setWaitlistEmail(e.target.value)}
                placeholder={t.footer.emailPlaceholder}
                className="w-full min-h-[42px] px-3.5 py-2 text-sm bg-white border border-[#dcd5c7] rounded-lg"
              />
              <GdprConsentBlock
                idPrefix="waitlist-modal"
                locale={locale}
                privacyAccepted={waitlistGdpr}
                onPrivacyChange={setWaitlistGdpr}
                onOpenPolicy={() => setIsPrivacyOpen(true)}
              />
              <button
                type="submit"
                className="w-full min-h-[44px] px-5 py-2.5 rounded-lg bg-[#17201a] text-[#faf8f4] text-sm font-medium hover:bg-[#2a382f] flex items-center justify-center gap-2"
              >
                <Bell className="w-4 h-4" />
                <span>{waitlistSent ? "OK!" : t.card.notifyMe}</span>
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Returns Policy Modal */}
      {returnsModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label={t.footer.returnsBtn}
        >
          <div className="fixed inset-0" onClick={() => setReturnsModalOpen(false)} aria-hidden="true" />
          <div className="relative z-10 w-full max-w-lg bg-[#faf8f4] border border-[#e5e0d5] rounded-2xl p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-editorial text-2xl font-semibold text-[#17201a]">
                {t.footer.returnsBtn}
              </h3>
              <button
                type="button"
                onClick={() => setReturnsModalOpen(false)}
                aria-label="Close"
                className="w-9 h-9 rounded-lg border border-[#e5e0d5] bg-white flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm leading-relaxed text-[#423f37]">
              {COMPANY_INFO.returnsPolicy}
            </p>
            <p className="text-xs text-[#615d52]">
              {COMPANY_INFO.email} · WhatsApp {COMPANY_INFO.whatsapp}
            </p>
          </div>
        </div>
      )}

      {/* Full GDPR & Cookie Policy Modal */}
      <GdprPolicyModal
        isOpen={isPrivacyOpen}
        locale={locale}
        onClose={() => setIsPrivacyOpen(false)}
      />

      {/* Mobile Navigation Drawer with Language Switcher & Group Passport Link */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-start bg-black/50 backdrop-blur-[2px] lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label={t.nav.menuTitle}
        >
          <div
            className="fixed inset-0"
            onClick={() => setIsMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-[86vw] max-w-xs bg-[#faf8f4] h-full flex flex-col border-r border-[#e5e0d5] shadow-2xl">
            <div className="flex items-center justify-between px-4 py-4 border-b border-[#e5e0d5] bg-white">
              <div>
                <div className="font-editorial text-xl font-semibold text-[#17201a]">
                  El Botegher
                </div>
                <p className="text-[11px] text-[#7b5c06]">{t.hero.eyebrow}</p>
              </div>
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(false)}
                aria-label={t.nav.closeMenu}
                className="w-10 h-10 rounded-lg border border-[#e5e0d5] bg-[#faf8f4] flex items-center justify-center text-[#17201a]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-5">

              <div className="space-y-1">
                <p className="px-2 text-[11px] font-semibold uppercase tracking-wider text-[#615d52] mb-1.5">
                  {t.nav.menuTitle}
                </p>
                <button
                  type="button"
                  onClick={openGiftCardPage}
                  className="w-full flex items-center justify-between min-h-[44px] px-3 py-2 rounded-lg bg-[#17201a] text-sm font-semibold text-[#e9cb6b]"
                >
                  <span className="inline-flex items-center gap-2">
                    <Gift className="w-4 h-4 text-[#e9cb6b]" />
                    <span>{t.nav.giftCard}</span>
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#e9cb6b]" />
                </button>
                <button
                  type="button"
                  onClick={openGroupPassportPage}
                  className="w-full flex items-center justify-between min-h-[44px] px-3 py-2 rounded-lg bg-[#fef7db] border border-[#eab308] text-sm font-semibold text-[#17201a]"
                >
                  <span className="inline-flex items-center gap-2">
                    <Compass className="w-4 h-4 text-[#7b5c06]" />
                    <span>{t.hero.ctaPassport}</span>
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#7b5c06]" />
                </button>
                {[
                  { id: "catalogo", label: t.nav.catalog },
                  { id: "recensioni", label: t.nav.reviews },
                  { id: "laboratorio", label: t.nav.lab },
                  { id: "botteghe", label: t.nav.stores },
                  { id: "domande", label: t.nav.qa },
                ].map((link) => (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      setIsMobileMenuOpen(false);
                      if (activeProductPage || isGroupPage || isGiftCardPage) {
                        closeSpecialPage(link.id);
                      } else {
                        setTimeout(() => {
                          document.getElementById(link.id)?.scrollIntoView({ behavior: "smooth" });
                        }, 60);
                      }
                    }}
                    className="flex items-center justify-between min-h-[44px] px-3 py-2 rounded-lg text-sm font-medium text-[#17201a] hover:bg-white transition-colors"
                  >
                    <span>{link.label}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#7b5c06]" />
                  </a>
                ))}
              </div>

              <div className="pt-4 border-t border-[#e5e0d5]">
                <p className="px-2 text-[11px] font-semibold uppercase tracking-wider text-[#615d52] mb-2">
                  {t.nav.allCategories} ({PRODUCTS.length})
                </p>
                <div className="space-y-1">
                  <button
                    type="button"
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      handleSelectCategory("all", true);
                    }}
                    className={`w-full flex items-center justify-between min-h-[40px] px-3 py-2 rounded-lg text-xs font-medium text-left transition-colors ${
                      selectedCategory === "all"
                        ? "bg-[#17201a] text-[#faf8f4]"
                        : "text-[#423f37] hover:bg-white"
                    }`}
                  >
                    <span>{t.nav.allCategories}</span>
                    <span className="font-mono tabular-nums opacity-80">{PRODUCTS.length}</span>
                  </button>
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.slug}
                      type="button"
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        handleSelectCategory(cat.slug, true);
                      }}
                      className={`w-full flex items-center justify-between min-h-[40px] px-3 py-2 rounded-lg text-xs font-medium text-left transition-colors ${
                        selectedCategory === cat.slug
                          ? "bg-[#17201a] text-[#faf8f4]"
                          : "text-[#423f37] hover:bg-white"
                      }`}
                    >
                      <span className="truncate pr-2">
                        {localizeCategoryName(cat.slug, locale, cat.name)}
                      </span>
                      <span className="font-mono tabular-nums opacity-80 shrink-0">{cat.count}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-4 border-t border-[#e5e0d5] bg-white grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setIsAccountOpen(true);
                }}
                className="min-h-[42px] px-3 py-2 rounded-lg border border-[#dcd5c7] bg-[#faf8f4] text-xs font-medium text-[#17201a] flex items-center justify-center gap-1.5"
              >
                <User className="w-3.5 h-3.5 text-[#7b5c06]" />
                <span>{account ? account.name.split(" ")[0] : "Account"}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setIsWishlistOpen(true);
                }}
                className="min-h-[42px] px-3 py-2 rounded-lg border border-[#dcd5c7] bg-[#faf8f4] text-xs font-medium text-[#17201a] flex items-center justify-center gap-1.5 tabular-nums"
              >
                <Heart className="w-3.5 h-3.5 text-[#7b5c06]" />
                <span>
                  {t.wishlist.title} ({wishlistIds.length})
                </span>
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Floating WhatsApp Contact Button (Bottom-Left) */}
      <a
        href={`https://wa.me/393891190151?text=${encodeURIComponent(
          locale === "en"
            ? "Hello El Botegher! I would like information about your products."
            : locale === "de"
              ? "Hallo El Botegher! Ich hätte eine Frage zu Ihren Produkten."
              : "Ciao El Botegher! Vorrei informazioni sui vostri prodotti."
        )}`}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp El Botegher"
        className={`fixed left-3 sm:left-6 z-40 inline-flex items-center gap-2 min-h-[42px] px-3.5 py-2 rounded-xl bg-[#187742] text-white border border-[#125d33] shadow-xl hover:bg-[#136135] transition-all text-xs font-semibold ${
          cookieBannerVisible
            ? "bottom-40 sm:bottom-36"
            : activeProductPage
              ? "bottom-20 sm:bottom-6"
              : "bottom-4 sm:bottom-6"
        }`}
      >
        <MessageCircle className="w-4 h-4 shrink-0" />
        <span className="hidden sm:inline">
          {locale === "en"
            ? "WhatsApp · Contact us"
            : locale === "de"
              ? "WhatsApp · Kontakt"
              : "WhatsApp · Contattaci"}
        </span>
        <span className="sm:hidden">WhatsApp</span>
      </a>

      {/* Floating Multilingual Switcher (Bottom-Right) */}
      <div
        role="group"
        aria-label="Language switcher"
        className={`fixed right-3 sm:right-6 z-40 flex items-center gap-1 p-1 rounded-xl bg-white/95 backdrop-blur-md border border-[#d6cfc0] shadow-xl transition-all ${
          cookieBannerVisible
            ? "bottom-40 sm:bottom-6"
            : activeProductPage
              ? "bottom-20 sm:bottom-6"
              : "bottom-4 sm:bottom-6"
        }`}
      >
        <span className="pl-2 pr-1 text-[#7b5c06] flex items-center" aria-hidden="true">
          <Globe className="w-3.5 h-3.5" />
        </span>
        {LOCALE_OPTIONS.map((opt) => (
          <button
            key={opt.code}
            type="button"
            onClick={() => setLocale(opt.code)}
            aria-pressed={locale === opt.code}
            title={opt.native}
            className={`min-h-[32px] px-2.5 py-1 rounded-lg font-mono text-xs font-semibold transition-colors ${
              locale === opt.code
                ? "bg-[#17201a] text-[#e9cb6b]"
                : "text-[#423f37] hover:bg-[#f2efe8]"
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {/* GDPR Cookie Banner */}
      <CookieBanner
        visible={cookieBannerVisible}
        locale={locale}
        onAcceptAll={() => handleCookieDecision("all")}
        onEssentialOnly={() => handleCookieDecision("essential")}
        onOpenPolicy={() => setIsPrivacyOpen(true)}
      />

      {/* Subtle Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 max-w-[90vw] px-4 py-2.5 rounded-lg bg-[#17201a] text-[#faf8f4] text-xs font-medium shadow-lg border border-[#2f3d34] text-center"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
