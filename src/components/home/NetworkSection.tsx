import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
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
    <section className="section-padding bg-muted/30 overflow-hidden">
      <div className="container mx-auto px-4">
        <div ref={ref} className={cn('text-center mb-10 sm:mb-14 scroll-animate', isVisible && 'visible')}>
          <span className="inline-block px-3 sm:px-4 py-2 rounded-full bg-primary/10 text-primary font-semibold text-xs sm:text-sm uppercase tracking-wide mb-4">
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
            ? [1, 2, 3].map((i) => <Skeleton key={i} className="h-52 rounded-xl" />)
            : origins.map((origin) => (
                <Card
                  key={origin.code}
                  className={cn(
                    'h-full border-2 shadow-md transition-all',
                    activeCode === origin.code ? 'border-primary shadow-lg' : 'border-transparent'
                  )}
                >
                  <CardContent className="p-6 flex flex-col h-full">
                    <div className="text-4xl mb-3" aria-hidden>{origin.flag}</div>
                    <h3 className="font-heading text-xl font-semibold text-foreground">{origin.name}</h3>
                    <p className="font-heading text-2xl font-bold text-brand-navy mt-2">
                      {origin.fromRate
                        ? `${origin.rates.length > 1 ? 'From ' : ''}${currencySymbol(origin.fromRate.currency)}${origin.fromRate.ratePerKg}/kg`
                        : 'By quote'}
                    </p>
                    <p className="text-muted-foreground text-sm mt-2 flex-1">
                      {notes[origin.code] || origin.rates.map(rateLabel).join(' · ') || 'Contact us for a tailored quotation'}
                    </p>
                    <Button variant="outline" className="mt-4 w-full" onClick={() => handleDetails(origin.code)}>
                      Shipping details
                    </Button>
                  </CardContent>
                </Card>
              ))}
        </div>

        {active && (
          <div className="mt-8 rounded-xl bg-brand-navy text-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center gap-4 justify-between">
            <div>
              <h3 className="font-heading text-xl sm:text-2xl font-bold">
                {active.flag} {active.name} → {destination}
              </h3>
              <p className="text-white/80 mt-2">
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
