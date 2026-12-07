DROP POLICY IF EXISTS "System can insert notifications" ON public.notifications;
CREATE POLICY "Staff or self can insert notifications" ON public.notifications
FOR INSERT TO authenticated
WITH CHECK (public.is_admin_or_employee(auth.uid()) OR auth.uid() = user_id);

DROP POLICY IF EXISTS "Anyone can view addresses" ON public.agent_addresses;
CREATE POLICY "Staff can view addresses" ON public.agent_addresses
FOR SELECT TO authenticated
USING (public.is_admin_or_employee(auth.uid()));