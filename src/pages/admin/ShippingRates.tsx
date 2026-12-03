import { AdminLayout } from '@/components/layout/AdminLayout';
import { ShippingRatesEditor } from '@/components/admin/ShippingRatesEditor';
export default function ShippingRates() {
  return <AdminLayout title="Shipping Rates" subtitle="Countries, air and sea customer rates"><ShippingRatesEditor /></AdminLayout>;
}