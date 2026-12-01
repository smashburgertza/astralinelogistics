
- Homepage origins/calculator rates come only from `region_pricing` via `useShippingOrigins`; estimate math lives in `src/lib/shippingEstimate.ts` (tested) so admin rate changes apply without code edits.
- Tests: Vitest 2.x (Vite 5 compatible), run with `bunx vitest run`.
