-- order_requests
DROP POLICY IF EXISTS "Anyone can view order requests" ON public.order_requests;
DROP POLICY IF EXISTS "Anyone can create order requests" ON public.order_requests;
CREATE POLICY "Staff or owner can view order requests" ON public.order_requests FOR SELECT TO authenticated
USING (public.is_admin_or_employee((select auth.uid())) OR lower(customer_email) = lower((select auth.jwt()->>'email')));
CREATE POLICY "Anyone can submit a new order request" ON public.order_requests FOR INSERT TO anon, authenticated
WITH CHECK (status = 'pending' AND estimate_id IS NULL AND notes IS NULL
  AND length(coalesce(customer_email,'')) BETWEEN 3 AND 255 AND length(coalesce(customer_name,'')) BETWEEN 1 AND 200);

-- order_items
CREATE OR REPLACE FUNCTION public.order_request_accepts_items(_order_id uuid)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.order_requests
    WHERE id = _order_id AND status = 'pending' AND created_at > now() - interval '15 minutes')
$$;
REVOKE EXECUTE ON FUNCTION public.order_request_accepts_items(uuid) FROM public;
GRANT EXECUTE ON FUNCTION public.order_request_accepts_items(uuid) TO anon, authenticated, service_role;

DROP POLICY IF EXISTS "Anyone can view order items" ON public.order_items;
DROP POLICY IF EXISTS "Anyone can insert order items" ON public.order_items;
CREATE POLICY "Staff or owner can view order items" ON public.order_items FOR SELECT TO authenticated
USING (public.is_admin_or_employee((select auth.uid())) OR order_request_id IN (
  SELECT id FROM public.order_requests WHERE lower(customer_email) = lower((select auth.jwt()->>'email'))));
CREATE POLICY "Items can be added to a just-submitted order" ON public.order_items FOR INSERT TO anon, authenticated
WITH CHECK (order_request_id IS NOT NULL AND public.order_request_accepts_items(order_request_id));

-- public tracking: requires both email and phone
CREATE OR REPLACE FUNCTION public.track_order_requests(_email text, _phone text)
RETURNS jsonb LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT coalesce(jsonb_agg(jsonb_build_object(
    'id', r.id, 'status', r.status, 'category', r.category,
    'total_product_cost', r.total_product_cost, 'estimated_shipping_cost', r.estimated_shipping_cost,
    'handling_fee', r.handling_fee, 'estimated_duty', r.estimated_duty, 'grand_total', r.grand_total,
    'created_at', r.created_at, 'updated_at', r.updated_at, 'notes', r.notes,
    'items', coalesce((SELECT jsonb_agg(jsonb_build_object('id', i.id, 'product_name', i.product_name,
        'product_url', i.product_url, 'product_price', i.product_price, 'quantity', i.quantity, 'currency', i.currency))
      FROM public.order_items i WHERE i.order_request_id = r.id), '[]'::jsonb)
  ) ORDER BY r.created_at DESC), '[]'::jsonb)
  FROM public.order_requests r
  WHERE length(trim(coalesce(_email,''))) > 3 AND length(regexp_replace(coalesce(_phone,''), '\D', '', 'g')) >= 6
    AND lower(r.customer_email) = lower(trim(_email))
    AND right(regexp_replace(coalesce(r.customer_phone,''), '\D', '', 'g'), 9) = right(regexp_replace(_phone, '\D', '', 'g'), 9)
$$;
REVOKE EXECUTE ON FUNCTION public.track_order_requests(text, text) FROM public;
GRANT EXECUTE ON FUNCTION public.track_order_requests(text, text) TO anon, authenticated, service_role;

-- settings
DROP POLICY IF EXISTS "Authenticated users can view settings" ON public.settings;
CREATE POLICY "Signed-in users can view public settings and their own" ON public.settings FOR SELECT TO authenticated
USING (category IN ('company','shipping','features','billing') OR key = 'push_notifications_' || (select auth.uid())::text);

-- expense_categories
DROP POLICY IF EXISTS "Allow authenticated read" ON public.expense_categories;
DROP POLICY IF EXISTS "Allow authenticated insert" ON public.expense_categories;
DROP POLICY IF EXISTS "Allow authenticated update" ON public.expense_categories;
DROP POLICY IF EXISTS "Allow authenticated delete" ON public.expense_categories;
CREATE POLICY "Staff can read expense categories" ON public.expense_categories FOR SELECT TO authenticated USING (public.is_admin_or_employee((select auth.uid())));
CREATE POLICY "Staff can add expense categories" ON public.expense_categories FOR INSERT TO authenticated WITH CHECK (public.is_admin_or_employee((select auth.uid())));
CREATE POLICY "Staff can update expense categories" ON public.expense_categories FOR UPDATE TO authenticated USING (public.is_admin_or_employee((select auth.uid()))) WITH CHECK (public.is_admin_or_employee((select auth.uid())));
CREATE POLICY "Staff can delete expense categories" ON public.expense_categories FOR DELETE TO authenticated USING (public.has_role((select auth.uid()), 'super_admin'));