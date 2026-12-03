import { useState } from 'react';
import { HeroSection } from '@/components/home/HeroSection';
import { AboutSection } from '@/components/home/AboutSection';
import { ServicesSection } from '@/components/home/ServicesSection';
import { ShopForMeSection } from '@/components/home/ShopForMeSection';
import { NetworkSection } from '@/components/home/NetworkSection';
import { ShippingCostSection } from '@/components/home/ShippingCostSection';
import { TestimonialsSection } from '@/components/home/TestimonialsSection';
import { PartnersSection } from '@/components/home/PartnersSection';

import { ContactSection } from '@/components/home/ContactSection';
import { CTASection } from '@/components/home/CTASection';
import { usePageContent, PageContent } from '@/hooks/usePageContent';
import { useFeatureVisibility } from '@/hooks/useFeatureVisibility';

const Index = () => {
  const { showOnPublic: showShopForMe } = useFeatureVisibility('shop_for_me');
  const { showOnPublic: showShippingCalc } = useFeatureVisibility('shipping_calculator');
  const { data } = usePageContent();
  const sections = Array.isArray(data) ? data as PageContent[] : [];
  const visible = (key: string) => sections.find(section => section.section_key === key)?.is_visible !== false;
  const [originCode, setOriginCode] = useState('');

  return (
    <div className="scroll-smooth">
      {visible("hero") && <HeroSection />}
      {visible("partners") && <PartnersSection />}
      <section id="network">
        {visible("network") && <NetworkSection onSelectOrigin={setOriginCode} />}
      </section>
      <section id="services">
        {visible("services") && <ServicesSection />}
      </section>
      {showShippingCalc && visible("pricing") && (
        <section id="pricing">
          <ShippingCostSection originCode={originCode} onOriginChange={setOriginCode} />
        </section>
      )}
      <section id="about">
        {visible("about") && <AboutSection />}
      </section>
      {showShopForMe && visible("shop_for_me") && (
        <ShopForMeSection />
      )}
      {visible("testimonials") && <TestimonialsSection />}
      <section id="contact">
        {visible("contact") && <ContactSection />}
      </section>
      {visible("cta") && <CTASection />}
    </div>
  );
};

export default Index;
