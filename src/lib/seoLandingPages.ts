// Content for the SEO service landing pages. Never add prices, addresses or
// delivery times here: live rates come from admin, other details by enquiry.
export interface SeoFaq { q: string; a: string }
export interface SeoLandingPage {
  slug: string;
  title: string; // <title>, keep under ~60 chars
  description: string; // meta description, keep under ~160 chars
  keywords: string[];
  h1: string;
  intro: string;
  highlights: { title: string; text: string }[];
  faqs: SeoFaq[];
  related: string[];
}

const commonFaqTrack: SeoFaq = {
  q: 'Can I track my shipment?',
  a: 'Yes. Every shipment receives a tracking number you can enter on our Track Shipment page to see its latest status.',
};
const commonFaqPrice: SeoFaq = {
  q: 'How much does it cost?',
  a: 'Pricing depends on weight, size and service. Use the shipping calculator on our homepage for live rates where available, or send us an enquiry for a written quotation.',
};

export const SEO_LANDING_PAGES: SeoLandingPage[] = [
  {
    slug: 'uk-to-tanzania-air-cargo',
    title: 'UK to Tanzania Air Cargo | Astraline Logistics',
    description: 'Send air cargo from the UK to Tanzania with Astraline Logistics. Collection, customs clearance in Tanzania and delivery. Get a quote on WhatsApp.',
    keywords: ['UK to Tanzania cargo', 'air cargo UK to Tanzania', 'air freight London to Dar es Salaam', 'send parcels UK to Tanzania'],
    h1: 'UK to Tanzania Air Cargo',
    intro: 'Astraline Logistics ships parcels and commercial goods by air from the United Kingdom to Tanzania. We handle collection, documentation, customs clearance in Tanzania and onward delivery, so you deal with one partner from start to finish.',
    highlights: [
      { title: 'Parcels and business cargo', text: 'From personal parcels to commercial consignments, we arrange air freight that suits your shipment.' },
      { title: 'Customs handled in Tanzania', text: 'Our team prepares the paperwork and manages clearance on arrival.' },
      { title: 'Tracking included', text: 'Follow your shipment online with your Astraline tracking number.' },
    ],
    faqs: [
      { q: 'What can I send by air from the UK to Tanzania?', a: 'Most general goods, personal effects and commercial cargo. Restricted and dangerous goods need checking first, so contact us before you ship.' },
      commonFaqPrice,
      { q: 'Do you clear customs in Tanzania?', a: 'Yes. Customs clearance in Tanzania is part of our service. Duties and taxes set by the authorities depend on your goods.' },
      commonFaqTrack,
    ],
    related: ['uk-to-tanzania-sea-cargo', 'customs-clearance-tanzania', 'shop-and-ship-tanzania'],
  },
  {
    slug: 'uk-to-tanzania-sea-cargo',
    title: 'UK to Tanzania Sea Cargo | Astraline Logistics',
    description: 'Ship larger and heavier goods by sea from the UK to Tanzania. Astraline Logistics handles booking, customs clearance and delivery. Request a quote.',
    keywords: ['sea cargo UK to Tanzania', 'sea freight UK to Dar es Salaam', 'shipping container UK to Tanzania', 'sea cargo Tanzania'],
    h1: 'UK to Tanzania Sea Cargo',
    intro: 'For larger, heavier or less urgent shipments, sea cargo from the United Kingdom to Tanzania is often the most economical choice. Astraline Logistics arranges the booking, documents and clearance at the port of Dar es Salaam.',
    highlights: [
      { title: 'Ideal for bulky goods', text: 'Furniture, household goods, equipment and commercial stock.' },
      { title: 'Port clearance', text: 'We manage customs formalities on arrival in Tanzania.' },
      { title: 'One point of contact', text: 'Our team keeps you updated from booking to delivery.' },
    ],
    faqs: [
      { q: 'When should I choose sea cargo instead of air?', a: 'Sea cargo suits heavy or bulky goods where cost matters more than speed. Air cargo is better for urgent or smaller items.' },
      commonFaqPrice,
      { q: 'Can you ship household goods by sea?', a: 'Yes. Tell us what you are sending and we will advise on packing, documents and any restrictions.' },
      commonFaqTrack,
    ],
    related: ['uk-to-tanzania-air-cargo', 'international-car-shipping-tanzania', 'freight-forwarding-tanzania'],
  },
  {
    slug: 'germany-to-tanzania-shipping',
    title: 'Germany to Tanzania Shipping | Astraline Logistics',
    description: 'Shipping from Germany to Tanzania by air or sea. Astraline Logistics manages collection, customs clearance and delivery in Tanzania. Get a quote.',
    keywords: ['Germany to Tanzania shipping', 'cargo Germany to Tanzania', 'air freight Germany Dar es Salaam', 'send goods from Germany to Tanzania'],
    h1: 'Germany to Tanzania Shipping',
    intro: 'Astraline Logistics moves parcels and commercial cargo from Germany to Tanzania. Whether you are buying from German suppliers or sending personal goods, we coordinate the shipment and clear it through Tanzanian customs.',
    highlights: [
      { title: 'Air and sea options', text: 'Choose the service that fits your goods and timeline.' },
      { title: 'Supplier coordination', text: 'We can receive goods bought from German businesses on your behalf.' },
      { title: 'Clearance in Tanzania', text: 'Documents and customs handled by our team.' },
    ],
    faqs: [
      { q: 'Can I buy from a German online store and ship to Tanzania?', a: 'Yes. Use our Shop For Me service or ask us about receiving goods you have bought yourself.' },
      commonFaqPrice,
      { q: 'Which services do you offer from Germany?', a: 'Available services are shown on the rate cards on our homepage. Contact us for anything not listed.' },
      commonFaqTrack,
    ],
    related: ['buy-for-me-tanzania', 'customs-clearance-tanzania', 'freight-forwarding-tanzania'],
  },
  {
    slug: 'usa-to-tanzania-shipping',
    title: 'USA to Tanzania Shipping | Astraline Logistics',
    description: 'Ship from the USA to Tanzania with Astraline Logistics. Parcels, online purchases and commercial cargo with customs clearance in Tanzania.',
    keywords: ['USA to Tanzania shipping', 'ship from America to Tanzania', 'US to Dar es Salaam cargo', 'Amazon USA to Tanzania'],
    h1: 'USA to Tanzania Shipping',
    intro: 'Astraline Logistics ships parcels, online purchases and business cargo from the United States to Tanzania. We consolidate, ship and clear your goods so they reach you in Tanzania without the usual hassle.',
    highlights: [
      { title: 'Online shopping friendly', text: 'Ideal for goods bought from US stores and marketplaces.' },
      { title: 'Commercial cargo', text: 'Support for businesses importing stock and equipment.' },
      { title: 'Customs clearance', text: 'We manage the formalities in Tanzania.' },
    ],
    faqs: [
      { q: 'Can you buy items from US websites for me?', a: 'Yes. Our Shop For Me service lets you send us product links and we purchase and ship them.' },
      commonFaqPrice,
      { q: 'Do I pay duties in Tanzania?', a: 'Import duties and taxes are set by Tanzanian authorities and depend on the goods. We explain what applies when we quote.' },
      commonFaqTrack,
    ],
    related: ['shop-and-ship-tanzania', 'buy-for-me-tanzania', 'international-cargo-dar-es-salaam'],
  },
  {
    slug: 'dubai-to-tanzania-shipping',
    title: 'Dubai to Tanzania Shipping | Astraline Logistics',
    description: 'Shipping from Dubai (UAE) to Tanzania for traders and individuals. Air and sea cargo with customs clearance by Astraline Logistics.',
    keywords: ['Dubai to Tanzania shipping', 'cargo Dubai to Dar es Salaam', 'UAE to Tanzania freight', 'Dubai cargo Tanzania'],
    h1: 'Dubai to Tanzania Shipping',
    intro: 'Dubai is a key trading hub for Tanzanian businesses. Astraline Logistics helps traders and individuals ship goods from Dubai to Tanzania, handling the logistics and clearance so you can focus on your business.',
    highlights: [
      { title: 'Built for traders', text: 'Ship stock, electronics, textiles and general merchandise.' },
      { title: 'Air and sea', text: 'Options for urgent goods and larger consignments.' },
      { title: 'End-to-end support', text: 'From pick-up in Dubai to clearance in Tanzania.' },
    ],
    faqs: [
      { q: 'Can you collect from suppliers in Dubai?', a: 'Contact us with your supplier details and we will advise on collection or drop-off arrangements.' },
      commonFaqPrice,
      { q: 'Can you ship vehicles from Dubai?', a: 'Ask us about vehicle shipping. See our international car shipping page for more information.' },
      commonFaqTrack,
    ],
    related: ['china-to-tanzania-shipping', 'international-car-shipping-tanzania', 'freight-forwarding-tanzania'],
  },
  {
    slug: 'china-to-tanzania-shipping',
    title: 'China to Tanzania Shipping | Astraline Logistics',
    description: 'Import from China to Tanzania with Astraline Logistics. Air and sea cargo for businesses and individuals, with customs clearance in Tanzania.',
    keywords: ['China to Tanzania shipping', 'cargo China to Dar es Salaam', 'import from China Tanzania', 'Alibaba to Tanzania shipping'],
    h1: 'China to Tanzania Shipping',
    intro: 'Importing from China? Astraline Logistics ships goods from Chinese suppliers to Tanzania by air or sea, and manages customs clearance on arrival so your stock reaches you smoothly.',
    highlights: [
      { title: 'Supplier shipments', text: 'Goods from factories, wholesalers and online platforms.' },
      { title: 'Flexible services', text: 'Air for speed, sea for larger volumes.' },
      { title: 'Clearance support', text: 'Paperwork and customs handled in Tanzania.' },
    ],
    faqs: [
      { q: 'Can you receive goods from my Chinese supplier?', a: 'Yes. Contact us and we will share how your supplier should send goods to us.' },
      commonFaqPrice,
      { q: 'What documents do I need?', a: 'Usually a commercial invoice and packing list. We confirm exactly what is needed for your goods.' },
      commonFaqTrack,
    ],
    related: ['dubai-to-tanzania-shipping', 'customs-clearance-tanzania', 'freight-forwarding-tanzania'],
  },
  {
    slug: 'international-car-shipping-tanzania',
    title: 'International Car Shipping to Tanzania | Astraline',
    description: 'Ship cars and vehicles to Tanzania with Astraline Logistics. We help with booking, documents and customs clearance. Request a vehicle quote.',
    keywords: ['car shipping to Tanzania', 'import car to Tanzania', 'vehicle shipping Dar es Salaam', 'ship car UK to Tanzania'],
    h1: 'International Car Shipping to Tanzania',
    intro: 'Astraline Logistics helps you import cars and other vehicles to Tanzania. We coordinate shipping, prepare documents and support customs clearance, giving you one trusted partner for the whole process.',
    highlights: [
      { title: 'Vehicle sourcing support', text: 'Ask about buying a vehicle abroad through our Shop For Me service.' },
      { title: 'Documents and clearance', text: 'Guidance on the paperwork needed to import a vehicle.' },
      { title: 'Personal quotation', text: 'Every vehicle is quoted individually.' },
    ],
    faqs: [
      { q: 'How is vehicle shipping priced?', a: 'Vehicle shipping is quoted individually based on the vehicle, origin and service. Send us an enquiry with the details.' },
      { q: 'Are there import duties on cars in Tanzania?', a: 'Yes. Duties and taxes are set by Tanzanian authorities and depend on the vehicle. We explain what applies when we quote.' },
      { q: 'Which countries can you ship vehicles from?', a: 'Contact us with the vehicle location and we will confirm the available options.' },
      commonFaqTrack,
    ],
    related: ['buy-for-me-tanzania', 'customs-clearance-tanzania', 'uk-to-tanzania-sea-cargo'],
  },
  {
    slug: 'shop-and-ship-tanzania',
    title: 'Shop and Ship to Tanzania | Astraline Logistics',
    description: 'Shop online from the UK, USA, Europe, Dubai, China and India and ship to Tanzania with Astraline Logistics. Simple, tracked and cleared for you.',
    keywords: ['shop and ship Tanzania', 'online shopping delivery Tanzania', 'ship online orders to Tanzania', 'international shopping Tanzania'],
    h1: 'Shop and Ship to Tanzania',
    intro: 'Shop from international stores and let Astraline Logistics bring your orders to Tanzania. We receive your purchases at our partner locations abroad, ship them and clear them through customs.',
    highlights: [
      { title: 'Shop from many countries', text: 'UK, Germany, France, USA, China, Dubai and India.' },
      { title: 'We do the shipping', text: 'Your orders are shipped and cleared in Tanzania.' },
      { title: 'Prefer us to buy?', text: 'Try our Buy For Me service and we purchase for you.' },
    ],
    faqs: [
      { q: 'How do I start?', a: 'Contact us or create a customer account and we will share the details you need for your orders.' },
      commonFaqPrice,
      { q: 'Can I combine several orders?', a: 'Ask our team about combining purchases into one shipment.' },
      commonFaqTrack,
    ],
    related: ['buy-for-me-tanzania', 'usa-to-tanzania-shipping', 'uk-to-tanzania-air-cargo'],
  },
  {
    slug: 'buy-for-me-tanzania',
    title: 'Buy For Me Service Tanzania | Astraline Logistics',
    description: 'Can’t pay on foreign websites? Astraline’s Buy For Me service purchases products abroad for you and ships them to Tanzania.',
    keywords: ['buy for me Tanzania', 'shop for me Tanzania', 'personal shopper Tanzania', 'buy from Amazon Tanzania'],
    h1: 'Buy For Me Services in Tanzania',
    intro: 'Found something online but can’t buy it from Tanzania? Send us the product link. Astraline Logistics purchases the item for you, ships it to Tanzania and handles customs, all in one request.',
    highlights: [
      { title: 'Send a link', text: 'Paste product links into our Shop For Me request form.' },
      { title: 'We buy and ship', text: 'We purchase, collect and ship your items.' },
      { title: 'Track your order', text: 'Follow progress with your order details.' },
    ],
    faqs: [
      { q: 'How does Buy For Me work?', a: 'Submit your product links on our Shop For Me page. We confirm the total, buy the items and ship them to you.' },
      { q: 'How much does it cost?', a: 'You receive a full breakdown of product cost, service charges and shipping before anything is purchased.' },
      { q: 'Which websites can you buy from?', a: 'Most online stores in the countries we operate in. Send us the link and we will confirm.' },
      { q: 'Can I track my order?', a: 'Yes. Use the order tracking page with the email and phone number you used on your request.' },
    ],
    related: ['shop-and-ship-tanzania', 'usa-to-tanzania-shipping', 'international-car-shipping-tanzania'],
  },
  {
    slug: 'customs-clearance-tanzania',
    title: 'Customs Clearance in Tanzania | Astraline Logistics',
    description: 'Customs clearance in Tanzania for air and sea cargo. Astraline Logistics prepares documents and manages clearance in Dar es Salaam.',
    keywords: ['customs clearance Tanzania', 'clearing agent Dar es Salaam', 'Tanzania import clearance', 'cargo clearance Tanzania'],
    h1: 'Customs Clearance in Tanzania',
    intro: 'Customs can be the most stressful part of importing. Astraline Logistics prepares your documents and manages clearance of air and sea cargo in Tanzania, keeping you informed at every step.',
    highlights: [
      { title: 'Document preparation', text: 'We check and prepare what customs needs.' },
      { title: 'Air and sea cargo', text: 'Clearance for shipments arriving by air or sea.' },
      { title: 'Clear communication', text: 'We explain duties and taxes before you commit.' },
    ],
    faqs: [
      { q: 'Do you clear shipments you did not ship with Astraline?', a: 'Contact us with your shipment details and we will confirm whether we can help.' },
      { q: 'Who sets the import duties?', a: 'Duties and taxes are set by the Tanzanian authorities and depend on the type and value of goods.' },
      { q: 'What documents are usually required?', a: 'Typically a commercial invoice, packing list and transport document. We confirm the exact list for your goods.' },
      commonFaqTrack,
    ],
    related: ['freight-forwarding-tanzania', 'international-cargo-dar-es-salaam', 'china-to-tanzania-shipping'],
  },
  {
    slug: 'freight-forwarding-tanzania',
    title: 'Freight Forwarding Tanzania | Astraline Logistics',
    description: 'Freight forwarding to Tanzania from the UK, Europe, USA, Dubai, China and India. Air and sea freight with customs clearance by Astraline.',
    keywords: ['freight forwarding Tanzania', 'freight forwarder Dar es Salaam', 'international freight Tanzania', 'logistics company Tanzania'],
    h1: 'Freight Forwarding in Tanzania',
    intro: 'Astraline Logistics is a freight forwarder connecting Tanzania with the UK, Germany, France, the USA, China, Dubai and India. We plan, book and manage your shipments by air and sea, including customs clearance.',
    highlights: [
      { title: 'International network', text: 'Partners across seven origin countries.' },
      { title: 'Air and sea freight', text: 'Services matched to your cargo and budget.' },
      { title: 'Business support', text: 'Reliable logistics for importers and traders.' },
    ],
    faqs: [
      { q: 'Which countries do you ship from?', a: 'UK, Germany, France, USA, China, Dubai and India.' },
      commonFaqPrice,
      { q: 'Do you work with businesses?', a: 'Yes. We support both individuals and businesses importing goods into Tanzania.' },
      commonFaqTrack,
    ],
    related: ['customs-clearance-tanzania', 'international-cargo-dar-es-salaam', 'germany-to-tanzania-shipping'],
  },
  {
    slug: 'international-cargo-dar-es-salaam',
    title: 'International Cargo Services Dar es Salaam | Astraline',
    description: 'International cargo services in Dar es Salaam. Air and sea cargo, customs clearance and delivery from seven countries with Astraline Logistics.',
    keywords: ['international cargo Dar es Salaam', 'cargo services Dar es Salaam', 'air cargo Tanzania', 'sea cargo Tanzania'],
    h1: 'International Cargo Services in Dar es Salaam',
    intro: 'Based in Dar es Salaam, Astraline Logistics brings international cargo to Tanzania from the UK, Germany, France, the USA, China, Dubai and India. Air cargo, sea cargo, customs clearance and Shop For Me, all with one local team.',
    highlights: [
      { title: 'Local team', text: 'Support from our team in Dar es Salaam.' },
      { title: 'Seven origins', text: 'A network spanning Europe, America, the Middle East and Asia.' },
      { title: 'Full service', text: 'Shipping, clearance, tracking and shopping assistance.' },
    ],
    faqs: [
      { q: 'Where are you based?', a: 'Astraline Logistics is based in Dar es Salaam, Tanzania.' },
      commonFaqPrice,
      { q: 'How do I contact you?', a: 'Message us on WhatsApp, call us or send an enquiry using the form on this page.' },
      commonFaqTrack,
    ],
    related: ['freight-forwarding-tanzania', 'uk-to-tanzania-air-cargo', 'customs-clearance-tanzania'],
  },
];

export function getSeoLandingPage(slug: string | undefined) {
  return SEO_LANDING_PAGES.find((p) => p.slug === slug);
}
