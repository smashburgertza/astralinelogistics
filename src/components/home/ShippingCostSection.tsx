import { useEffect, useMemo, useRef, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { usePageContent, PageContent } from '@/hooks/usePageContent';
import { useShippingOrigins } from '@/hooks/useShippingOrigins';
import { calculateEstimate, formatMoney, rateLabel, DEFAULT_AIR_DIVISOR } from '@/lib/shippingEstimate';
import { whatsappLink } from '@/lib/whatsapp';
import { trackEvent } from '@/lib/analytics';

interface ShippingCostSectionProps {
  originCode: string;
  onOriginChange: (code: string) => void;
}

export function ShippingCostSection({ originCode, onOriginChange }: ShippingCostSectionProps) {
  const { data } = usePageContent('pricing');
  const content = data as PageContent | undefined;
  const c = content?.content || {};
  const { origins } = useShippingOrigins();

  const [rateId, setRateId] = useState('');
  const [kg, setKg] = useState('10');
  const [l, setL] = useState('40');
  const [w, setW] = useState('30');
  const [h, setH] = useState('30');

  const origin = origins.find((o) => o.code === originCode) || origins[0];
  const rate = origin?.rates.find((r) => r.id === rateId) || origin?.rates[0] || null;
  const destination = c.destination || 'Tanzania';
  const divisor = Number(c.air_divisor) || DEFAULT_AIR_DIVISOR;

  useEffect(() => {
    if (!originCode && origins[0]) onOriginChange(origins[0].code);
  }, [originCode, origins, onOriginChange]);

  useEffect(() => {
    setRateId(origin?.rates[0]?.id || '');
  }, [origin?.code]); // eslint-disable-line react-hooks/exhaustive-deps

  const estimate = useMemo(
    () =>
      rate
        ? calculateEstimate({ rate, weightKg: Number(kg), lengthCm: Number(l), widthCm: Number(w), heightCm: Number(h), airDivisor: divisor })
        : null,
    [rate, kg, l, w, h, divisor]
  );

  const touched = useRef(false);
  useEffect(() => {
    if (!touched.current || !estimate || !origin) return;
    const t = setTimeout(() => {
      trackEvent('shipping_calculator_use', {
        origin: origin.name,
        service: rate ? rateLabel(rate) : 'quote',
        weight_kg: Number(kg) || 0,
        estimate_value: Math.round(estimate.total),
        currency: estimate.currency,
      });
    }, 1500);
    return () => clearTimeout(t);
  }, [estimate]); // eslint-disable-line react-hooks/exhaustive-deps

  if (content && !content.is_visible) return null;

  const quoteText = origin
    ? `Hello Astraline, please confirm a quote. Origin: ${origin.name}; service: ${rate ? rateLabel(rate) : 'Tailored quotation'}; weight: ${kg} kg; dimensions: ${l} x ${w} x ${h} cm; estimate: ${estimate ? formatMoney(estimate.total, estimate.currency) : 'tailored quotation required'}.`
    : 'Hello Astraline, I would like a shipping quote.';

  return (
    <section className="section-padding bg-background overflow-hidden" onPointerDownCapture={() => (touched.current = true)} onKeyDownCapture={() => (touched.current = true)}>
      <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
        <div>
          <span className="inline-block px-3 sm:px-4 py-2 rounded-full bg-primary/10 text-primary font-semibold text-xs sm:text-sm uppercase tracking-wide mb-4">
            {content?.subtitle || 'Transparent pricing'}
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            {content?.title || 'Calculate your shipping cost'}
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base lg:text-lg mb-6">
            {content?.description ||
              'Enter your cargo weight and dimensions to get an indicative quotation. Final charges depend on cargo eligibility, measurements and customs requirements.'}
          </p>
          <Card className="border-0 shadow-lg bg-brand-navy text-white">
            <CardContent className="p-6">
              <h3 className="font-heading text-xl font-semibold mb-3">{c.how_title || 'How pricing works'}</h3>
              <p className="text-white/80 text-sm leading-relaxed">
                {c.how_text ||
                  `Air cargo is charged on the greater of actual and volumetric weight (length × width × height ÷ ${divisor.toLocaleString()}). Sea cargo is charged on actual weight.`}
              </p>
              {c.how_note && <p className="text-primary text-sm mt-3">{c.how_note}</p>}
            </CardContent>
          </Card>
        </div>

        <Card className="border-0 shadow-xl">
          <CardContent className="p-6 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="calc-origin">Origin</Label>
              <Select value={origin?.code || ''} onValueChange={onOriginChange}>
                <SelectTrigger id="calc-origin"><SelectValue placeholder="Choose origin" /></SelectTrigger>
                <SelectContent>
                  {origins.map((o) => (
                    <SelectItem key={o.code} value={o.code}>{o.flag} {o.name} → {destination}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="calc-service">Service</Label>
              <Select value={rate?.id || 'custom'} onValueChange={setRateId} disabled={!origin?.rates.length}>
                <SelectTrigger id="calc-service"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {origin?.rates.length ? (
                    origin.rates.map((r) => (
                      <SelectItem key={r.id} value={r.id}>{rateLabel(r)}</SelectItem>
                    ))
                  ) : (
                    <SelectItem value="custom">Request a tailored quotation</SelectItem>
                  )}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="calc-kg">Actual weight (kg)</Label>
              <Input id="calc-kg" type="number" min="0.01" step="0.01" value={kg} onChange={(e) => setKg(e.target.value)} />
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div className="space-y-2">
                <Label htmlFor="calc-l">Length (cm)</Label>
                <Input id="calc-l" type="number" min="0" value={l} onChange={(e) => setL(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="calc-w">Width (cm)</Label>
                <Input id="calc-w" type="number" min="0" value={w} onChange={(e) => setW(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="calc-h">Height (cm)</Label>
                <Input id="calc-h" type="number" min="0" value={h} onChange={(e) => setH(e.target.value)} />
              </div>
            </div>

            <div className="rounded-lg bg-muted/50 p-4" aria-live="polite">
              {!rate ? (
                <p className="text-sm text-muted-foreground">Tailored quotation required for this origin.</p>
              ) : !estimate ? (
                <p className="text-sm text-muted-foreground">Enter a valid positive weight and non-negative dimensions.</p>
              ) : (
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between"><span>Chargeable weight</span><strong>{estimate.chargeableWeight.toFixed(2)} kg</strong></div>
                  <div className="flex justify-between"><span>Freight ({formatMoney(rate.ratePerKg, rate.currency)}/kg)</span><strong>{formatMoney(estimate.freight, estimate.currency)}</strong></div>
                  <div className="flex justify-between"><span>Handling</span><strong>{formatMoney(estimate.handling, estimate.currency)}</strong></div>
                  <div className="flex justify-between items-end pt-2 border-t">
                    <span className="font-semibold">Estimated total</span>
                    <span className="font-heading text-2xl font-bold text-brand-navy">{formatMoney(estimate.total, estimate.currency)}</span>
                  </div>
                </div>
              )}
            </div>

            <Button asChild className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
              <a href={whatsappLink(c.whatsapp, quoteText)} target="_blank" rel="noopener noreferrer" data-ga-location="shipping_calculator" onClick={() => trackEvent('generate_lead', { lead_type: 'shipping_quote', origin: origin?.name })}>
                <MessageCircle className="w-4 h-4 mr-2" /> Request quote on WhatsApp
              </a>
            </Button>
            <p className="text-xs text-muted-foreground">
              {c.disclaimer || 'Estimate only. Excludes unconfirmed duties, collection, insurance and other applicable charges.'}
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
