
- Homepage origins/calculator rates come only from `region_pricing` via `useShippingOrigins`; estimate math lives in `src/lib/shippingEstimate.ts` (tested) so admin rate changes apply without code edits.
- Tests: Vitest 2.x (Vite 5 compatible), run with `bunx vitest run`.
- Shop For Me orders: public tracking goes only through the `track_order_requests(email, phone)` RPC; order tables are readable only by staff or the matching signed-in customer (protects customer contact data).
- Handle failed lazy-page downloads with the shared module recovery handler and root error boundary; permit only one automatic reload per minute per tab to recover stale deployment chunks without reload loops.
