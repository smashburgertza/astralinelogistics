// Shared shipping estimate rules used by the public pricing calculator.
// Rates always come from the admin-managed region_pricing table.

export interface OriginRate {
  id: string;
  cargoType: 'air' | 'sea';
  /** Original admin type for display; does not change estimate rules. */
  displayCargoType?: string;
  serviceType: string | null;
  ratePerKg: number;
  handlingFee: number;
  currency: string;
}

export interface EstimateInput {
  rate: OriginRate;
  weightKg: number;
  lengthCm: number;
  widthCm: number;
  heightCm: number;
  airDivisor?: number;
}

export interface EstimateResult {
  chargeableWeight: number;
  volumetricWeight: number;
  freight: number;
  handling: number;
  total: number;
  currency: string;
}

export const DEFAULT_AIR_DIVISOR = 5000;

export function rateLabel(rate: OriginRate): string {
  const cargoType = rate.displayCargoType || rate.cargoType;
  const cargo = cargoType === 'air' ? 'Air cargo' : cargoType === 'sea' ? 'Sea cargo' : cargoType.replace(/_/g, ' ');
  const service = rate.serviceType?.replace(/_/g, ' ');
  if (service) return `${cargo} (${service})`;
  return cargoType === 'air' ? `${cargo} (door to door)` : cargo;
}

export function currencySymbol(currency: string): string {
  switch ((currency || '').toUpperCase()) {
    case 'GBP': return '£';
    case 'USD': return '$';
    case 'EUR': return '€';
    case 'TZS': return 'TSh ';
    default: return currency ? `${currency} ` : '';
  }
}

export function formatMoney(amount: number, currency: string): string {
  return `${currencySymbol(currency)}${amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

/** Returns null when the inputs are invalid. */
export function calculateEstimate(input: EstimateInput): EstimateResult | null {
  const { rate, weightKg, lengthCm, widthCm, heightCm } = input;
  const divisor = input.airDivisor && input.airDivisor > 0 ? input.airDivisor : DEFAULT_AIR_DIVISOR;
  const dims = [lengthCm, widthCm, heightCm];
  if (!Number.isFinite(weightKg) || weightKg <= 0) return null;
  if (dims.some((d) => !Number.isFinite(d) || d < 0)) return null;

  const volumetricWeight = (lengthCm * widthCm * heightCm) / divisor;
  // Air: greater of actual and volumetric weight. Sea: actual weight.
  const chargeableWeight = rate.cargoType === 'air' ? Math.max(weightKg, volumetricWeight) : weightKg;
  const freight = chargeableWeight * rate.ratePerKg;
  const handling = rate.handlingFee || 0;
  return {
    chargeableWeight,
    volumetricWeight,
    freight,
    handling,
    total: freight + handling,
    currency: rate.currency,
  };
}
