import { Unit, UnitFamily, UNIT_FAMILY, FAMILY_UNITS } from '../types';

export function getUnitFamily(unit: Unit): UnitFamily {
  return UNIT_FAMILY[unit] ?? 'count';
}

export function toBaseUnit(qty: number, unit: Unit): number {
  if (unit === 'kg') return qty * 1000; // → g
  if (unit === 'L') return qty * 1000;  // → mL
  return qty;
}

export function fromBaseDisplay(baseQty: number, family: UnitFamily): { quantity: number; unit: Unit } {
  if (family === 'weight') {
    if (baseQty >= 1000) return { quantity: +(baseQty / 1000).toFixed(3), unit: 'kg' };
    return { quantity: baseQty, unit: 'g' };
  }
  if (family === 'volume') {
    if (baseQty >= 1000) return { quantity: +(baseQty / 1000).toFixed(3), unit: 'L' };
    return { quantity: baseQty, unit: 'mL' };
  }
  return { quantity: baseQty, unit: 'nos' };
}

export function getCompatibleUnits(unit: Unit): Unit[] {
  return FAMILY_UNITS[getUnitFamily(unit)] ?? ['nos'];
}

export function formatQty(qty: number, unit: Unit): string {
  const trimmed = qty % 1 === 0 ? String(qty) : String(+qty.toFixed(2));
  return `${trimmed} ${unit}`;
}

/** Converts a "price per `unit`" into "price per base unit" (g / mL / nos). */
export function pricePerUnitToBase(price: number, unit: Unit): number {
  return price / toBaseUnit(1, unit);
}

/** Total cost for a given quantity, given a price per base unit (g / mL / nos). */
export function costForQty(pricePerBase: number, qty: number, unit: Unit): number {
  return pricePerBase * toBaseUnit(qty, unit);
}

export function formatPrice(value: number): string {
  const trimmed = value % 1 === 0 ? String(value) : String(+value.toFixed(2));
  return `₹${trimmed}`;
}
