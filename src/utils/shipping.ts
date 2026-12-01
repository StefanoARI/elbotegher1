import type { Product } from "../data/catalog";

/**
 * Estimates real parcel weight (product + protective glass/cardboard packaging) in kg
 * by parsing format/volume/grams from the product name, falling back to category defaults.
 */
export function estimateProductWeightKg(product: Product): number {
  if (product.categorySlug === "gift-card") {
    return 0;
  }
  const name = product.name.toLowerCase();

  // Check liters (glass bottles weigh ~0.45kg extra for glass + protective sleeve)
  const literMatch = name.match(/(\d+(?:[.,]\d+)?)\s*(?:l|lt|litro|litri)\b/);
  if (literMatch) {
    const liters = parseFloat(literMatch[1].replace(",", "."));
    if (!Number.isNaN(liters) && liters > 0) {
      return Number((liters * 1.05 + 0.45).toFixed(2));
    }
  }

  // Check milliliters
  const mlMatch = name.match(/(\d+(?:[.,]\d+)?)\s*ml\b/);
  if (mlMatch) {
    const ml = parseFloat(mlMatch[1].replace(",", "."));
    if (!Number.isNaN(ml) && ml > 0) {
      const bottleTare = ml >= 400 ? 0.38 : 0.24;
      return Number((ml / 1000 + bottleTare).toFixed(2));
    }
  }

  // Check kilograms
  const kgMatch = name.match(/(\d+(?:[.,]\d+)?)\s*kg\b/);
  if (kgMatch) {
    const kg = parseFloat(kgMatch[1].replace(",", "."));
    if (!Number.isNaN(kg) && kg > 0) {
      return Number((kg + 0.15).toFixed(2));
    }
  }

  // Check grams
  const grMatch = name.match(/(\d+(?:[.,]\d+)?)\s*(?:gr|g)\b/);
  if (grMatch) {
    const gr = parseFloat(grMatch[1].replace(",", "."));
    if (!Number.isNaN(gr) && gr > 0) {
      // Glass jars add ~0.18kg, pasta/sweets add ~0.06kg
      const isJar =
        product.categorySlug === "salse-e-conserve" ||
        name.includes("miele") ||
        name.includes("crema") ||
        name.includes("marmellata") ||
        name.includes("confettura");
      const tare = isJar ? 0.18 : 0.06;
      return Number((gr / 1000 + tare).toFixed(2));
    }
  }

  // Category fallback weights
  switch (product.categorySlug) {
    case "limoncello-e-liquori":
      return 1.1;
    case "olio-e-aceto":
      return 0.95;
    case "salse-e-conserve":
      return 0.48;
    case "pasta":
      return 0.55;
    case "dolci-miele-e-marmellate":
      return 0.42;
    case "la-nostra-profumeria":
      return 0.32;
    case "tessile":
      return 0.35;
    default:
      return 0.5;
  }
}

export interface ShippingQuote {
  totalWeightKg: number;
  weightTierLabel: string;
  baseRate: number;
  orderDiscountRate: number; // 0, 0.30, 0.70, or 1.00
  discountReason: string | null;
  finalShippingCost: number;
  amountToTier100: number;
  amountToTier200: number;
}

export const SHIPPING_TIERS = [
  { maxKg: 2, label: "0 – 2 kg", rate: 6.9 },
  { maxKg: 5, label: "2 – 5 kg", rate: 9.9 },
  { maxKg: 10, label: "5 – 10 kg", rate: 13.9 },
  { maxKg: 20, label: "10 – 20 kg", rate: 18.9 },
  { maxKg: Infinity, label: "Oltre 20 kg", rate: 24.9 },
];

/**
 * Calculates insured shipping cost from total cart weight (kg) and order subtotal (€).
 * - Weight determines the base insured rate.
 * - Order >= €100 lowers shipping cost by 30%.
 * - Order >= €200 makes shipping FREE up to 10 kg, and lowers shipping by 70% above 10 kg.
 */
export function calculateWeightBasedShipping(
  totalWeightKg: number,
  discountedSubtotal: number
): ShippingQuote {
  if (totalWeightKg <= 0 || discountedSubtotal <= 0) {
    return {
      totalWeightKg: 0,
      weightTierLabel: "0 kg",
      baseRate: 0,
      orderDiscountRate: 0,
      discountReason: null,
      finalShippingCost: 0,
      amountToTier100: 100,
      amountToTier200: 200,
    };
  }

  const tier =
    SHIPPING_TIERS.find((t) => totalWeightKg <= t.maxKg) ??
    SHIPPING_TIERS[SHIPPING_TIERS.length - 1];

  const baseRate = tier.rate;
  let orderDiscountRate = 0;
  let discountReason: string | null = null;
  let finalShippingCost = baseRate;

  if (discountedSubtotal >= 200) {
    if (totalWeightKg <= 10) {
      orderDiscountRate = 1;
      discountReason = "Ordine ≥ €200 (fino a 10 kg): spedizione azzerata";
      finalShippingCost = 0;
    } else {
      orderDiscountRate = 0.7;
      discountReason = "Ordine ≥ €200 (collo > 10 kg): -70% sulla spedizione";
      finalShippingCost = Number((baseRate * 0.3).toFixed(2));
    }
  } else if (discountedSubtotal >= 100) {
    orderDiscountRate = 0.3;
    discountReason = "Ordine ≥ €100: riduzione del 30% sul costo di spedizione";
    finalShippingCost = Number((baseRate * 0.7).toFixed(2));
  }

  return {
    totalWeightKg: Number(totalWeightKg.toFixed(2)),
    weightTierLabel: tier.label,
    baseRate,
    orderDiscountRate,
    discountReason,
    finalShippingCost,
    amountToTier100: Math.max(0, Number((100 - discountedSubtotal).toFixed(2))),
    amountToTier200: Math.max(0, Number((200 - discountedSubtotal).toFixed(2))),
  };
}

/**
 * Computes related Upsell (higher-price/larger format in same category)
 * and Cross-sell (complementary categories) products for any given product.
 */
export function getUpsellAndCrossSell(
  product: Product,
  allProducts: Product[]
): { upsells: Product[]; crossSells: Product[] } {
  const inStockOthers = allProducts.filter((p) => p.id !== product.id && p.inStock);

  // Upsells: same category, strictly higher price (or close premium alternatives)
  const sameCategoryHigher = inStockOthers
    .filter((p) => p.categorySlug === product.categorySlug && p.price > product.price)
    .sort((a, b) => a.price - b.price);

  const sameCategoryFallback = inStockOthers
    .filter((p) => p.categorySlug === product.categorySlug && p.price <= product.price)
    .sort((a, b) => b.price - a.price);

  const upsells = [...sameCategoryHigher, ...sameCategoryFallback].slice(0, 3);
  const usedIds = new Set([product.id, ...upsells.map((u) => u.id)]);

  // Cross-sell complementary category map
  const complementMap: Record<string, string[]> = {
    "limoncello-e-liquori": ["dolci-miele-e-marmellate", "pasta", "la-nostra-profumeria"],
    pasta: ["salse-e-conserve", "olio-e-aceto", "limoncello-e-liquori"],
    "olio-e-aceto": ["pasta", "salse-e-conserve", "limoncello-e-liquori"],
    "salse-e-conserve": ["pasta", "olio-e-aceto", "dolci-miele-e-marmellate"],
    "dolci-miele-e-marmellate": ["limoncello-e-liquori", "pasta", "la-nostra-profumeria"],
    "la-nostra-profumeria": ["tessile", "dolci-miele-e-marmellate", "limoncello-e-liquori"],
    tessile: ["la-nostra-profumeria", "olio-e-aceto", "dolci-miele-e-marmellate"],
  };

  const targetCats = complementMap[product.categorySlug] ?? [
    "limoncello-e-liquori",
    "dolci-miele-e-marmellate",
    "olio-e-aceto",
  ];

  const crossSells: Product[] = [];
  for (const catSlug of targetCats) {
    const match = inStockOthers.find(
      (p) => p.categorySlug === catSlug && !usedIds.has(p.id)
    );
    if (match) {
      crossSells.push(match);
      usedIds.add(match.id);
    }
  }

  return { upsells, crossSells };
}
