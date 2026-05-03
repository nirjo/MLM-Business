// MLM Pricing & Commission utility functions

export const MARGINS = {
  MANUFACTURER: 0.20, // 20% margin
  STOCKHOLDER: 0.15,  // 15% margin
  DISTRIBUTOR: 0.10,  // 10% margin
};

export const COMMISSION_RATES = {
  LEVEL_1: 0.20, // 20% on direct referral sales
  LEVEL_2: 0.10, // 10% on level 2 sales
  LEVEL_3: 0.05, // 5% on level 3 sales
};

/**
 * Calculate the selling price at each MLM level
 * basePrice → Manufacturer price → Stockholder price → Distributor price → Retail price
 */
export function calculatePriceChain(basePrice: number) {
  const manufacturerPrice = basePrice * (1 + MARGINS.MANUFACTURER);
  const stockholderPrice = manufacturerPrice * (1 + MARGINS.STOCKHOLDER);
  const distributorPrice = stockholderPrice * (1 + MARGINS.DISTRIBUTOR);

  return {
    basePrice: round(basePrice),
    manufacturerPrice: round(manufacturerPrice),
    stockholderPrice: round(stockholderPrice),
    distributorPrice: round(distributorPrice),
    retailPrice: round(distributorPrice), // Distributor sells at this price to customer
  };
}

/**
 * Calculate commissions for an order
 * Walk up the referral chain from the seller and pay commissions at each level
 */
export function calculateCommissions(orderAmount: number) {
  return {
    level1: round(orderAmount * COMMISSION_RATES.LEVEL_1),
    level2: round(orderAmount * COMMISSION_RATES.LEVEL_2),
    level3: round(orderAmount * COMMISSION_RATES.LEVEL_3),
  };
}

function round(n: number) {
  return Math.round(n * 100) / 100;
}

/**
 * Example price chain:
 * Base: ₹10.00
 * → Manufacturer sells at: ₹12.00 (+20%)
 * → Stockholder sells at: ₹13.80 (+15%)
 * → Distributor sells at: ₹15.18 (+10%)
 * → Customer pays: ₹15.18
 *
 * If a customer buys ₹100 worth of products:
 * Level 1 (direct referrer) gets: ₹20
 * Level 2 gets: ₹10
 * Level 3 gets: ₹5
 */
