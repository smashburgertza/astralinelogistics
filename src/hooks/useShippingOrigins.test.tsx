import { renderHook } from '@testing-library/react';
import { useShippingOrigins } from './useShippingOrigins';

vi.mock('@/hooks/useRegions', () => ({
  useActiveRegions: () => ({
    data: [{ id: 'uk-region', code: 'uk', name: 'United Kingdom', flag_emoji: '🇬🇧', default_currency: 'GBP' }],
    isLoading: false,
  }),
}));

vi.mock('@/hooks/useRegionPricing', () => ({
  useRegionPricing: () => ({
    data: [
      { id: 'air-door', region: 'uk', cargo_type: 'air', service_type: 'door_to_door', customer_rate_per_kg: 8, handling_fee: 0, currency: 'GBP' },
      { id: 'air-airport', region_id: 'uk-region', cargo_type: 'air', service_type: 'airport_to_airport', customer_rate_per_kg: 7, handling_fee: 5, currency: 'GBP' },
      { id: 'sea', region: 'uk', cargo_type: 'sea', service_type: null, customer_rate_per_kg: 3, handling_fee: 0, currency: 'GBP' },
      { id: 'road', region: 'uk', cargo_type: 'road', service_type: 'express', customer_rate_per_kg: 4, handling_fee: 2, currency: 'GBP' },
    ],
    isLoading: false,
  }),
}));

describe('live origin rate availability', () => {
  it('keeps both Air services and Sea rates for the same origin', () => {
    const { result } = renderHook(() => useShippingOrigins());
    const rates = result.current.origins[0]?.rates;
    expect(rates?.map(rate => rate.id)).toEqual(['air-door', 'air-airport', 'sea', 'road']);
    expect(rates?.map(rate => rate.ratePerKg)).toEqual([8, 7, 3, 4]);
    expect(rates?.map(rate => rate.handlingFee)).toEqual([0, 5, 0, 2]);
  });

  it('preserves any other configured cargo type and service for display', () => {
    const { result } = renderHook(() => useShippingOrigins());
    const rate = result.current.origins[0]?.rates.find(rate => rate.id === 'road');
    expect(rate?.displayCargoType).toBe('road');
    expect(rate?.serviceType).toBe('express');
  });
});