
- Homepage origins/calculator rates come only from `region_pricing` via `useShippingOrigins`; estimate math lives in `src/lib/shippingEstimate.ts` (tested) so admin rate changes apply without code edits.
- Tests: Vitest 2.x (Vite 5 compatible), run with `bunx vitest run`.
- Shop For Me orders: public tracking goes only through the `track_order_requests(email, phone)` RPC; order tables are readable only by staff or the matching signed-in customer (protects customer contact data).
- Handle failed lazy-page downloads with the shared module recovery handler and root error boundary; permit only one automatic reload per minute per tab to recover stale deployment chunks without reload loops.

- The active admin uses the operational overview and standalone ShippingRatesEditor; finance/agent routes are retired, with historical tables retained to avoid destroying linked customer records.
- Customer payment recording updates customer invoices and payment records only, never bank balances or agent settlements.
- Homepage visibility is controlled by page_content plus the two feature switches; Edit Homepage brings content, live shipping rates and shopping charges together.
- Origin cards render every live rate individually, preserving the admin cargo/service labels for display without changing calculator chargeable-weight rules.
- Analytics: GA4 loads once from `src/lib/analytics.ts` behind Consent Mode v2 defaults in index.html and the banner in `src/components/consent`; send events only via `trackEvent` (strips personal data) and never send manual page_views (GA4 history tracking covers SPA routes); page_location is always passed through `sanitizeUrl` so personal query parameters never reach GA.
- SEO service pages: content lives in `src/lib/seoLandingPages.ts` rendered by `/services/:slug`; never add prices, addresses or delivery times there (tested), and add each new slug to `public/sitemap.xml`.
- Public pages get one canonical on https://astralinelogistics.com from PublicLayout; /services pages set their own.
