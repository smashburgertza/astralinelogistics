import { useMemo } from 'react';
import { useActiveRegions } from '@/hooks/useRegions';
import { useRegionPricing } from '@/hooks/useRegionPricing';
import type { OriginRate } from '@/lib/shippingEstimate';

export interface ShippingOrigin {
  code: string;
  name: string;
  flag: string;
  rates: OriginRate[];
  /** Lowest per-kg rate retained for consumers that need a summary. */
  fromRate: OriginRate | null;
}

/** Active regions with their live customer rates from the admin pricing tables. */
export function useShippingOrigins() {
  const { data: regions, isLoading: regionsLoading } = useActiveRegions();
  const { data: pricing, isLoading: pricingLoading } = useRegionPricing();

  const origins = useMemo<ShippingOrigin[]>(() => {
    return (regions || []).map((region) => {
      const rates: OriginRate[] = (pricing || [])
        .filter((p) => p.region_id === region.id || p.region === region.code)
        .filter((p) => Number(p.customer_rate_per_kg) > 0)
        .map((p) => ({
          id: p.id,
          cargoType: p.cargo_type === 'sea' ? 'sea' : 'air',
          displayCargoType: p.cargo_type || undefined,
          serviceType: p.service_type,
          ratePerKg: Number(p.customer_rate_per_kg),
          handlingFee: Number(p.handling_fee) || 0,
          currency: p.currency || region.default_currency || 'USD',
        }));
      const fromRate = rates.length
        ? rates.reduce((min, r) => (r.ratePerKg < min.ratePerKg ? r : min), rates[0])
        : null;
      return { code: region.code, name: region.name, flag: region.flag_emoji || '🌍', rates, fromRate };
    });
  }, [regions, pricing]);

  return { origins, isLoading: regionsLoading || pricingLoading };
}
