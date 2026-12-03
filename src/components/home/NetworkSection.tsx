import { useState } from 'react';
import { ArrowRight, PlaneTakeoff, Ship } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { usePageContent, PageContent } from '@/hooks/usePageContent';
import { useShippingOrigins } from '@/hooks/useShippingOrigins';
import { currencySymbol, rateLabel } from '@/lib/shippingEstimate';
import { cn } from '@/lib/utils';

interface NetworkSectionProps {
  onSelectOrigin: (code: string) => void;
}

export function NetworkSection({ onSelectOrigin }: NetworkSectionProps) {
  const { ref, isVisible } = useScrollAnimation();
  const { data } = usePageContent('network');
  const content = data as PageContent | undefined;
  const { origins, isLoading } = useShippingOrigins();
  const [activeCode, setActiveCode] = useState<string | null>(null);

  if (content && !content.is_visible) return null;

  const notes: Record<string, string> = Object.fromEntries(
    ((content?.content?.origin_notes as { code: string; note: string }[]) || []).map((n) => [n.code, n.note])
  );
  const destination = content?.content?.destination || 'Tanzania';
  const active = origins.find((o) => o.code === activeCode) || null;

  const handleDetails = (code: string) => {
    setActiveCode(code);
    onSelectOrigin(code);
  };

  const goToCalculator = () => {
    document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="section-padding bg-muted overflow-hidden">
      <div className="container mx-auto px-4">
        <div ref={ref} className={cn('text-center mb-10 sm:mb-14 scroll-animate', isVisible && 'visible')}>
          <span className="inline-block px-3 sm:px-4 py-2 rounded-full bg-primary text-brand-navy-deep font-bold text-xs sm:text-sm uppercase tracking-wide mb-4">
            {content?.subtitle || 'Our international network'}
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            {content?.title || 'Where are you shipping from?'}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base lg:text-lg">
            {content?.description || 'Choose your origin for rates, warehouse details and quotations.'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {isLoading
            ? [1, 2, 3].map((i) => <Skeleton key={i} className="h-64 rounded-2xl" />)
            : origins.map((origin, index) => {
                const cargoTypes = Array.from(new Set(origin.rates.map((r) => r.cargoType)));
                const isActive = activeCode === origin.code;
                return (
                  <div
                    key={origin.code}
                    className={cn('scroll-animate-scale h-full', isVisible && 'visible')}
                    style={{ transitionDelay: `${index * 80}ms` }}
                  >
                    <Card
                      className={cn(
                        'h-full overflow-hidden rounded-2xl border-2 border-brand-navy/20 bg-card shadow-lg shadow-brand-navy/10 transition-all duration-300 hover:-translate-y-1 hover:border-brand-navy/50 hover:shadow-xl hover:shadow-brand-navy/20',
                        isActive && 'border-brand-navy ring-2 ring-brand-navy/25'
                      )}
                    >
                      <CardContent className="p-5 sm:p-6 flex flex-col h-full">
                        <div className="flex items-start justify-between gap-3">
                          <div
                            className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-brand-navy/5 border border-brand-navy/10 flex items-center justify-center text-3xl sm:text-4xl"
                            aria-hidden
                          >
                            {origin.flag}
                          </div>
                          <span className="inline-flex items-center rounded-full bg-primary px-3 py-1 text-xs font-bold text-brand-navy-deep shadow-sm">
                            → {destination}
                          </span>
                        </div>

                        <h3 className="font-heading text-xl sm:text-2xl font-bold text-brand-navy-deep mt-4">
                          {origin.name}
                        </h3>

                        <div className="mt-3 rounded-xl bg-primary p-4 shadow-sm shadow-primary/30 flex items-end justify-between gap-3">
                          {origin.fromRate ? (
                            <>
                              <div>
                                <p className="text-[11px] font-bold uppercase tracking-wider text-brand-navy-deep/85">
                                  {origin.rates.length > 1 ? 'From' : 'Rate'}
                                </p>
                                <p className="font-heading text-2xl sm:text-3xl font-extrabold leading-none text-brand-navy-deep mt-1">
                                  {currencySymbol(origin.fromRate.currency)}
                                  {origin.fromRate.ratePerKg.toLocaleString()}
                                  <span className="text-base sm:text-lg font-semibold text-brand-navy-deep/85">/kg</span>
                                </p>
                              </div>
                              <p className="text-xs font-bold text-brand-navy-deep/85 text-right shrink-0 pb-0.5">
                                {origin.fromRate.handlingFee > 0
                                  ? `+ ${currencySymbol(origin.fromRate.currency)}${origin.fromRate.handlingFee.toLocaleString()} handling`
                                  : 'No handling fee'}
                              </p>
                            </>
                          ) : (
                            <>
                              <div>
                                <p className="text-[11px] font-bold uppercase tracking-wider text-brand-navy-deep/85">
                                  Pricing
                                </p>
                                <p className="font-heading text-2xl sm:text-3xl font-extrabold leading-none text-brand-navy-deep mt-1">
                                  By quote
                                </p>
                              </div>
                              <p className="text-xs font-bold text-brand-navy-deep/85 text-right shrink-0 pb-0.5">
                                On request
                              </p>
                            </>
                          )}
                        </div>

                        <div className="mt-3 flex flex-wrap gap-2">
                          {cargoTypes.includes('air') && (
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-navy/5 border border-brand-navy/20 px-3 py-1 text-xs font-semibold text-brand-navy-deep">
                              <PlaneTakeoff className="w-3.5 h-3.5" /> Air cargo
                            </span>
                          )}
                          {cargoTypes.includes('sea') && (
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-navy/5 border border-brand-navy/20 px-3 py-1 text-xs font-semibold text-brand-navy-deep">
                              <Ship className="w-3.5 h-3.5" /> Sea cargo
                            </span>
                          )}
                          {!cargoTypes.length && (
                            <span className="inline-flex items-center rounded-full bg-brand-navy/5 border border-brand-navy/20 px-3 py-1 text-xs font-semibold text-brand-navy-deep">
                              All services
                            </span>
                          )}
                        </div>

                        <p className="text-brand-navy-deep/70 text-sm mt-3 flex-1">
                          {notes[origin.code] ||
                            origin.rates.map(rateLabel).join(' · ') ||
                            'Contact us for a tailored quotation'}
                        </p>

                        <Button
                          className="mt-4 w-full bg-brand-navy text-primary-foreground hover:bg-brand-navy-dark font-semibold"
                          onClick={() => handleDetails(origin.code)}
                        >
                          View rates &amp; route
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                      </CardContent>
                    </Card>
                  </div>
                );
              })}
        </div>

        {active && (
          <div className="mt-8 rounded-xl bg-brand-navy text-primary-foreground p-6 sm:p-8 flex flex-col md:flex-row md:items-center gap-4 justify-between">
            <div>
              <h3 className="font-heading text-xl sm:text-2xl font-bold">
                {active.flag} {active.name} → {destination}
              </h3>
              <p className="text-primary-foreground/80 mt-2">
                {notes[active.code] ? `${notes[active.code]}. ` : ''}
                {active.rates.length
                  ? active.rates.map((r) => `${rateLabel(r)}: ${currencySymbol(r.currency)}${r.ratePerKg}/kg`).join(' · ')
                  : 'Contact us for a quotation.'}
              </p>
            </div>
            <Button onClick={goToCalculator} className="bg-primary text-primary-foreground hover:bg-primary/90 shrink-0">
              Calculate shipping <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
