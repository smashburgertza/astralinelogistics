import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { HelmetProvider, Helmet } from 'react-helmet-async';
import { z } from 'zod';
import { CheckCircle2, MessageCircle, ArrowRight, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { trackEvent } from '@/lib/analytics';
import { whatsappLink } from '@/lib/whatsapp';
import { getSeoLandingPage } from '@/lib/seoLandingPages';
import NotFound from '@/pages/NotFound';

const SITE = 'https://astralinelogistics.com';

const enquirySchema = z.object({
  name: z.string().trim().min(1, 'Name is required').max(100),
  email: z.string().trim().email('Invalid email address').max(255),
  phone: z.string().trim().max(20).optional(),
  message: z.string().trim().min(1, 'Message is required').max(2000),
});

export default function ServiceLandingPage() {
  const { slug } = useParams();
  const page = getSeoLandingPage(slug);
  const { toast } = useToast();
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [sending, setSending] = useState(false);

  if (!page) return <NotFound />;

  const url = `${SITE}/services/${page.slug}`;
  const waText = `Hello Astraline, I'd like a quote for ${page.h1}.`;
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: page.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: page.h1,
    description: page.description,
    areaServed: 'Tanzania',
    provider: { '@type': 'Organization', name: 'Astraline Logistics', url: SITE },
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = enquirySchema.safeParse(form);
    if (!result.success) {
      toast({ title: 'Please check the form', description: result.error.errors[0].message, variant: 'destructive' });
      return;
    }
    setSending(true);
    const { error } = await supabase.from('contact_submissions').insert({
      name: result.data.name,
      email: result.data.email,
      phone: result.data.phone || null,
      subject: `Enquiry: ${page.h1}`,
      message: result.data.message,
    });
    setSending(false);
    if (error) {
      toast({ title: 'Could not send enquiry', description: 'Please try again or message us on WhatsApp.', variant: 'destructive' });
      return;
    }
    trackEvent('generate_lead', { lead_type: 'service_enquiry', service_page: page.slug });
    toast({ title: 'Enquiry sent', description: 'Our team will get back to you shortly.' });
    setForm({ name: '', email: '', phone: '', message: '' });
  };

  const related = page.related.map(getSeoLandingPage).filter(Boolean);

  return (
    <HelmetProvider>
      <Helmet>
        <title>{page.title}</title>
        <meta name="description" content={page.description} />
        <meta name="keywords" content={page.keywords.join(', ')} />
        <link rel="canonical" href={url} />
        <meta property="og:title" content={page.title} />
        <meta property="og:description" content={page.description} />
        <meta property="og:url" content={url} />
        <script type="application/ld+json">{JSON.stringify(serviceJsonLd)}</script>
        <script type="application/ld+json">{JSON.stringify(faqJsonLd)}</script>
      </Helmet>

      <section className="bg-brand-navy text-white py-16 sm:py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <nav aria-label="Breadcrumb" className="text-sm text-white/60 mb-4">
            <Link to="/" className="hover:text-primary">Home</Link> <span>/</span> <span>{page.h1}</span>
          </nav>
          <h1 className="font-heading text-3xl sm:text-5xl font-bold mb-5">{page.h1}</h1>
          <p className="text-lg text-white/80 leading-relaxed mb-8">{page.intro}</p>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg" className="bg-[#25D366] hover:bg-[#1ebe5a] text-white">
              <a href={whatsappLink(undefined, waText)} target="_blank" rel="noopener noreferrer" data-ga-location={`service_${page.slug}_hero`}>
                <MessageCircle className="w-5 h-5 mr-2" /> Get a quote on WhatsApp
              </a>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <a href="#enquiry">Send an enquiry</a>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="container mx-auto px-4 max-w-5xl grid gap-6 sm:grid-cols-3">
          {page.highlights.map((h) => (
            <div key={h.title} className="rounded-xl border bg-card p-6">
              <CheckCircle2 className="w-7 h-7 text-primary mb-3" />
              <h2 className="font-heading font-semibold text-lg mb-2">{h.title}</h2>
              <p className="text-muted-foreground text-sm">{h.text}</p>
            </div>
          ))}
        </div>
        <div className="container mx-auto px-4 max-w-5xl mt-8 text-center">
          <Link to="/" className="text-brand-navy font-semibold underline underline-offset-4">Check live rates with the shipping calculator on our homepage</Link>
        </div>
      </section>

      <section className="py-14 bg-muted/40">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold mb-6">Frequently asked questions</h2>
          <Accordion type="single" collapsible className="bg-card rounded-xl border px-4">
            {page.faqs.map((f, i) => (
              <AccordionItem key={f.q} value={`faq-${i}`}>
                <AccordionTrigger className="text-left">{f.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section id="enquiry" className="py-14 scroll-mt-20">
        <div className="container mx-auto px-4 max-w-2xl">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold mb-2">Request a quote</h2>
          <p className="text-muted-foreground mb-6">Tell us about your shipment and our team will reply with a quotation.</p>
          <form onSubmit={submit} className="space-y-4 rounded-xl border bg-card p-6">
            <div className="grid sm:grid-cols-2 gap-4">
              <div><Label htmlFor="enq-name">Name</Label><Input id="enq-name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
              <div><Label htmlFor="enq-email">Email</Label><Input id="enq-email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
            </div>
            <div><Label htmlFor="enq-phone">Phone (optional)</Label><Input id="enq-phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></div>
            <div><Label htmlFor="enq-message">What are you shipping?</Label><Textarea id="enq-message" rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} /></div>
            <Button type="submit" disabled={sending} className="w-full"><Send className="w-4 h-4 mr-2" />{sending ? 'Sending…' : 'Send enquiry'}</Button>
          </form>
        </div>
      </section>

      <section className="py-14 bg-brand-navy text-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="font-heading text-2xl font-bold mb-6">Related services</h2>
          <div className="grid sm:grid-cols-3 gap-4 mb-6">
            {related.map((r) => (
              <Link key={r!.slug} to={`/services/${r!.slug}`} className="rounded-xl bg-white/10 hover:bg-white/20 p-5 flex items-center justify-between">
                <span className="font-semibold">{r!.h1}</span><ArrowRight className="w-4 h-4 text-primary" />
              </Link>
            ))}
          </div>
          <div className="flex flex-wrap gap-4 text-sm text-white/80">
            <Link to="/shop-for-me" className="hover:text-primary">Shop For Me</Link>
            <Link to="/tracking" className="hover:text-primary">Track a shipment</Link>
            <Link to="/about" className="hover:text-primary">About Astraline</Link>
            <Link to="/contact" className="hover:text-primary">Contact us</Link>
          </div>
        </div>
      </section>
    </HelmetProvider>
  );
}
