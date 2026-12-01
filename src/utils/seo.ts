import type { Product } from "../data/catalog";
import { COMPANY_INFO, type ProductQuestion, type ProductReview } from "../data/storeContent";
import { LOCALE_OPTIONS, TRANSLATIONS, type Locale } from "../i18n/translations";

function upsertMetaTag(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertLinkTag(rel: string, href: string, hreflang?: string) {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.head.querySelector<HTMLLinkElement>(selector);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    if (hreflang) el.setAttribute("hreflang", hreflang);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

export interface SeoPageContext {
  locale: Locale;
  activeProduct: Product | null;
  isGroupPage: boolean;
  isGiftCardPage: boolean;
  reviews: ProductReview[];
  questions: ProductQuestion[];
}

export function syncMultilingualSeo({
  locale,
  activeProduct,
  isGroupPage,
  isGiftCardPage,
  reviews,
  questions,
}: SeoPageContext) {
  if (typeof document === "undefined") return;

  const t = TRANSLATIONS[locale];
  const localeMeta = LOCALE_OPTIONS.find((l) => l.code === locale) ?? LOCALE_OPTIONS[0];
  document.documentElement.lang = locale;

  const baseUrl = window.location.origin + window.location.pathname;
  const hashSuffix = activeProduct
    ? `#prodotto/${activeProduct.slug}`
    : isGroupPage
      ? "#gruppo"
      : isGiftCardPage
        ? "#gift-card"
        : "";
  const canonicalUrl = `${baseUrl}?lang=${locale}${hashSuffix}`;

  let title = t.seo.homeTitle;
  let description = t.seo.homeDescription;

  if (activeProduct) {
    title = `${activeProduct.name} — ${t.seo.productTitleSuffix}`;
    const rawDesc = activeProduct.shortDescription || activeProduct.description || t.seo.homeDescription;
    description = rawDesc.replace(/\s+/g, " ").trim().slice(0, 158);
  } else if (isGroupPage) {
    title = t.seo.groupTitle;
    description = t.seo.groupDescription;
  } else if (isGiftCardPage) {
    title = t.seo.giftCardTitle;
    description = t.seo.giftCardDescription;
  }

  document.title = title;
  upsertMetaTag("name", "description", description);
  upsertMetaTag("property", "og:title", title);
  upsertMetaTag("property", "og:description", description);
  upsertMetaTag("property", "og:locale", localeMeta.ogLocale);
  upsertMetaTag("property", "og:url", canonicalUrl);
  upsertMetaTag("name", "twitter:title", title);
  upsertMetaTag("name", "twitter:description", description);

  if (activeProduct?.image) {
    upsertMetaTag("property", "og:image", activeProduct.image);
    upsertMetaTag("property", "og:type", "product");
  } else {
    upsertMetaTag("property", "og:type", isGiftCardPage ? "product" : "website");
  }

  upsertLinkTag("canonical", canonicalUrl);
  for (const opt of LOCALE_OPTIONS) {
    upsertLinkTag("alternate", `${baseUrl}?lang=${opt.code}${hashSuffix}`, opt.code);
  }
  upsertLinkTag("alternate", `${baseUrl}?lang=it${hashSuffix}`, "x-default");

  // Schema.org JSON-LD Graph
  const graph: Array<Record<string, unknown>> = [
    {
      "@type": "Store",
      "@id": `${baseUrl}#store`,
      name: "El Botegher",
      legalName: COMPANY_INFO.legalName,
      url: baseUrl,
      telephone: COMPANY_INFO.phone2,
      email: COMPANY_INFO.email,
      inLanguage: ["it", "en", "de"],
      address: {
        "@type": "PostalAddress",
        streetAddress: "Piazza Garibaldi, 1",
        addressLocality: "Limone sul Garda",
        postalCode: "25010",
        addressRegion: "BS",
        addressCountry: "IT",
      },
    },
  ];

  if (activeProduct) {
    const prodRevs = reviews.filter((r) => r.productId === activeProduct.id);
    const avg =
      prodRevs.length > 0
        ? Number((prodRevs.reduce((s, r) => s + r.rating, 0) / prodRevs.length).toFixed(1))
        : undefined;

    graph.push({
      "@type": "Product",
      name: activeProduct.name,
      image: activeProduct.images.length > 0 ? activeProduct.images : [activeProduct.image],
      description,
      sku: `EB-${activeProduct.id}`,
      brand: {
        "@type": "Brand",
        name: activeProduct.brandLine,
      },
      category: activeProduct.categoryName,
      offers: {
        "@type": "Offer",
        url: canonicalUrl,
        priceCurrency: "EUR",
        price: activeProduct.price.toFixed(2),
        availability: activeProduct.inStock
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
      },
      ...(avg && prodRevs.length > 0
        ? {
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: avg,
              reviewCount: prodRevs.length,
            },
          }
        : {}),
    });

    graph.push({
      "@type": "VideoObject",
      name: `${activeProduct.name} — ${t.pdp.videoTitle}`,
      description: t.pdp.videoSubtitle,
      thumbnailUrl: [activeProduct.image],
      uploadDate: "2026-10-15T09:00:00+02:00",
      duration: "PT45S",
      inLanguage: locale,
    });
  } else if (isGiftCardPage) {
    graph.push({
      "@type": "Product",
      name: "Gift Card Digitale El Botegher",
      description,
      sku: "EB-GIFT-CARD",
      brand: {
        "@type": "Brand",
        name: "El Botegher",
      },
      offers: {
        "@type": "AggregateOffer",
        url: canonicalUrl,
        priceCurrency: "EUR",
        lowPrice: "15.00",
        highPrice: "500.00",
        offerCount: 5,
        availability: "https://schema.org/InStock",
      },
    });
  } else if (isGroupPage) {
    graph.push({
      "@type": "TouristAttraction",
      name: t.group.title,
      description: t.group.introQuote,
      inLanguage: locale,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Via Porto, 7/9",
        addressLocality: "Limone sul Garda",
        postalCode: "25010",
        addressCountry: "IT",
      },
    });
  } else if (questions.length > 0) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: questions.slice(0, 6).map((q) => ({
        "@type": "Question",
        name: q.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: q.answer,
        },
      })),
    });
  }

  let script = document.getElementById("elbotegher-jsonld") as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement("script");
    script.id = "elbotegher-jsonld";
    script.type = "application/ld+json";
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": graph,
  });
}
