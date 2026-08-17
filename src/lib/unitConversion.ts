import convert from "convert-units";

/**
 * Same-family unit normalization only (per spec Limitations):
 * - Volume family (tsp, tbsp, cup, ...) normalizes to ml
 * - Mass family (oz, lb, ...) normalizes to g
 * Cross-family conversion (e.g. tbsp of a dry ingredient -> g) is deferred
 * to a future density-based feature. Do NOT attempt cross-family conversion here.
 */

export type UnitFamily = "volume" | "mass" | "unknown";

const VOLUME_UNITS = new Set(["mm3", "cm3", "ml", "l", "kl", "tsp", "Tbs", "fl-oz", "cup", "pnt", "qt", "gal"]);
const MASS_UNITS = new Set(["mcg", "mg", "g", "kg", "oz", "lb", "mt", "t"]);

export function getUnitFamily(unit: string): UnitFamily {
  if (VOLUME_UNITS.has(unit)) return "volume";
  if (MASS_UNITS.has(unit)) return "mass";
  return "unknown";
}

/**
 * Normalizes a quantity to the canonical unit for its family (ml for volume, g for mass).
 * Returns the original {quantity, unit} unchanged if the unit isn't recognized or
 * belongs to a family with no defined canonical target.
 */
export function normalizeToCanonicalUnit(quantity: number, unit: string): { quantity: number; unit: string } {
  const family = getUnitFamily(unit);

  try {
    if (family === "volume") {
      return { quantity: convert(quantity).from(unit as never).to("ml"), unit: "ml" };
    }
    if (family === "mass") {
      return { quantity: convert(quantity).from(unit as never).to("g"), unit: "g" };
    }
  } catch {
    // Unit not supported by convert-units in this family; fall through unchanged.
  }

  return { quantity, unit };
}

/**
 * Merges ingredient quantities across recipes for the shopping list.
 * Ingredients are grouped by canonical ingredient id; quantities are normalized
 * within same-family units before summing. Different families (or unknown units)
 * are kept as separate line items rather than forced together.
 */
export function mergeQuantities(
  entries: { quantity: number; unit: string }[]
): { quantity: number; unit: string }[] {
  const buckets = new Map<string, { quantity: number; unit: string }>();

  for (const entry of entries) {
    const normalized = normalizeToCanonicalUnit(entry.quantity, entry.unit);
    const key = normalized.unit;
    const existing = buckets.get(key);
    if (existing) {
      existing.quantity += normalized.quantity;
    } else {
      buckets.set(key, { ...normalized });
    }
  }

  return Array.from(buckets.values());
}
