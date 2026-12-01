import { calculateEstimate, type OriginRate } from './shippingEstimate';

const air: OriginRate = { id: 'a', cargoType: 'air', serviceType: 'door_to_door', ratePerKg: 8, handlingFee: 5, currency: 'GBP' };
const sea: OriginRate = { id: 's', cargoType: 'sea', serviceType: null, ratePerKg: 2, handlingFee: 0, currency: 'GBP' };

describe('calculateEstimate', () => {
  it('air uses volumetric weight when it is greater than actual weight', () => {
    // 40x30x30 / 5000 = 7.2 kg volumetric; actual 5 kg
    const r = calculateEstimate({ rate: air, weightKg: 5, lengthCm: 40, widthCm: 30, heightCm: 30 })!;
    expect(r.chargeableWeight).toBeCloseTo(7.2);
    expect(r.total).toBeCloseTo(7.2 * 8 + 5);
  });

  it('air uses actual weight when it is greater', () => {
    const r = calculateEstimate({ rate: air, weightKg: 10, lengthCm: 40, widthCm: 30, heightCm: 30 })!;
    expect(r.chargeableWeight).toBe(10);
    expect(r.total).toBe(85);
  });

  it('sea charges by actual weight only', () => {
    const r = calculateEstimate({ rate: sea, weightKg: 10, lengthCm: 200, widthCm: 200, heightCm: 200 })!;
    expect(r.chargeableWeight).toBe(10);
    expect(r.total).toBe(20);
  });

  it('rejects zero weight', () => {
    expect(calculateEstimate({ rate: air, weightKg: 0, lengthCm: 1, widthCm: 1, heightCm: 1 })).toBeNull();
  });
});
