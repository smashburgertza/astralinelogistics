import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { PackageSearch, ShoppingCart, UsersRound, FileText, Globe, ArrowRight } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { useAuth } from '@/hooks/useAuth';

export default function Overview() {
  const { hasPermission } = useAuth();
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['simple-admin-overview'],
    staleTime: 60000,
    queryFn: async () => {
      const results = await Promise.all([
        supabase.from('shipments').select('*', { count: 'exact', head: true }),
        supabase.from('order_requests').select('*', { count: 'exact', head: true }).eq('status', 'pending'),
        supabase.from('customers').select('*', { count: 'exact', head: true }),
        supabase.from('invoices').select('*', { count: 'exact', head: true }).is('agent_id', null).in('status', ['pending', 'overdue']),
      ]);
      for (const result of results) if (result.error) throw result.error;
      return results.map(result => result.count ?? 0);
    },
  });
  const items = [
    { label: 'Shipments', icon: PackageSearch, href: '/admin/shipments', permission: 'manage_shipments' as const },
    { label: 'Pending Shop Orders', icon: ShoppingCart, href: '/admin/orders', permission: 'manage_shipments' as const },
    { label: 'Customers', icon: UsersRound, href: '/admin/customers', permission: 'manage_customers' as const },
    { label: 'Unpaid Customer Invoices', icon: FileText, href: '/admin/billing', permission: 'manage_invoices' as const },
  ];
  return (
    <AdminLayout title="Dashboard" subtitle="Shipments, customer orders and your website">
      {isError && <div role="alert" className="mb-6 text-destructive">Unable to load the overview. <Button variant="outline" onClick={() => refetch()}>Try again</Button></div>}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {items.map((item, index) => hasPermission(item.permission) && (
          <Button key={item.href} variant="outline" asChild className="h-auto justify-start whitespace-normal p-5">
            <Link to={item.href} className="flex items-center gap-4">
              <item.icon className="h-7 w-7 shrink-0 text-brand-navy" />
              <div><p className="text-sm text-muted-foreground">{item.label}</p>{isLoading ? <Skeleton className="mt-2 h-8 w-16" /> : <p className="mt-1 text-3xl font-bold">{data?.[index] ?? '—'}</p>}</div>
            </Link>
          </Button>
        ))}
      </div>
      {hasPermission('manage_settings') && <section className="mt-10 border-t border-border pt-8">
        <h2 className="mb-4 text-xl font-semibold">Website</h2>
        <div className="flex flex-wrap gap-3">
          <Button asChild><Link to="/admin/content"><Globe className="mr-2 h-4 w-4" />Edit Homepage</Link></Button>
          <Button variant="outline" asChild><Link to="/admin/rates">Shipping Rates<ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
          <Button variant="outline" asChild><a href="/" target="_blank" rel="noreferrer">View Website</a></Button>
        </div>
      </section>}
    </AdminLayout>
  );
}