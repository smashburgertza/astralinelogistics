import { useState } from 'react';
import { Pencil, Plus, Save } from 'lucide-react';
import { useRegions, useUpdateRegion, Region } from '@/hooks/useRegions';
import { useRegionPricing, useCreateRegionPricing, useUpdateRegionPricing, RegionPricing } from '@/hooks/useRegionPricing';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Skeleton } from '@/components/ui/skeleton';
import { toast } from 'sonner';

type RateRegion = 'uk' | 'europe' | 'usa' | 'china' | 'dubai' | 'india';
const isRateRegion = (code: string): code is RateRegion => ['uk', 'europe', 'usa', 'china', 'dubai', 'india'].includes(code);
interface RateForm { id?: string; region: RateRegion; cargo_type: 'air' | 'sea'; service_type: 'door_to_door' | 'airport_to_airport'; customer_rate_per_kg: number; handling_fee: number; currency: string }

export function ShippingRatesEditor() {
  const { data: regions = [], isLoading, isError } = useRegions();
  const { data: rates = [], isLoading: ratesLoading, isError: ratesError } = useRegionPricing();
  const create = useCreateRegionPricing();
  const update = useUpdateRegionPricing();
  const updateRegion = useUpdateRegion();
  const [form, setForm] = useState<RateForm | null>(null);
  const [country, setCountry] = useState<Region | null>(null);
  function editRate(region: Region, rate?: RegionPricing) {
    if (!isRateRegion(region.code)) { toast.error('This origin is available by quotation only.'); return; }
    setForm({ id: rate?.id, region: region.code, cargo_type: rate?.cargo_type === 'air' ? 'air' : 'sea', service_type: rate?.service_type === 'airport_to_airport' ? 'airport_to_airport' : 'door_to_door', customer_rate_per_kg: rate?.customer_rate_per_kg ?? 0, handling_fee: rate?.handling_fee ?? 0, currency: rate?.currency ?? region.default_currency ?? 'USD' });
  }
  async function saveRate(e: React.FormEvent) {
    e.preventDefault();
    if (!form) return;
    const values = { region: form.region, cargo_type: form.cargo_type, service_type: form.cargo_type === 'sea' ? null : form.service_type, customer_rate_per_kg: form.customer_rate_per_kg, handling_fee: form.handling_fee, currency: form.currency };
    if (rates.some(rate => rate.id !== form.id && rate.region === values.region && rate.cargo_type === values.cargo_type && (values.cargo_type === 'sea' || rate.service_type === values.service_type))) { toast.error('This service already has a rate. Edit the existing rate instead.'); return; }
    try {
      if (form.id) await update.mutateAsync({ id: form.id, ...values });
      else await create.mutateAsync({ ...values, agent_rate_per_kg: 0 });
      setForm(null);
    } catch { /* mutation displays the error */ }
  }
  if (isLoading || ratesLoading) return <Skeleton className="h-64 w-full" />;
  if (isError || ratesError) return <p role="alert" className="text-destructive">Unable to load shipping rates. Please refresh.</p>;
  return <div className="space-y-6">
    {regions.map(region => <section key={region.id} className="border-b border-border pb-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-semibold">{region.flag_emoji} {region.name} {!region.is_active && <span className="text-sm text-muted-foreground">(Hidden)</span>}</h2>
        <div className="flex gap-2"><Button variant="outline" size="sm" onClick={() => setCountry({ ...region })}><Pencil className="mr-2 h-4 w-4" />Edit Country</Button><Button size="sm" onClick={() => editRate(region)} disabled={!isRateRegion(region.code)}><Plus className="mr-2 h-4 w-4" />Add Rate</Button></div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {rates.filter(rate => rate.region === region.code || rate.region_id === region.id).map(rate => <div key={rate.id} className="rounded-lg border border-border bg-card p-4">
          <div className="flex items-start justify-between gap-2"><div><p className="font-medium">{rate.cargo_type === 'air' ? 'Air Freight' : 'Sea Freight'}</p><p className="text-sm text-muted-foreground">{rate.service_type === 'airport_to_airport' ? 'Airport to airport' : 'Door to door'}</p></div><Button variant="ghost" size="icon" aria-label={`Edit ${region.name} ${rate.cargo_type} rate`} onClick={() => editRate(region, rate)}><Pencil className="h-4 w-4" /></Button></div>
          <p className="mt-3 text-xl font-bold">{rate.currency} {rate.customer_rate_per_kg}/kg</p><p className="mt-1 text-sm text-muted-foreground">Handling: {rate.currency} {rate.handling_fee ?? 0}</p>
        </div>)}
      </div>
      {!rates.some(rate => rate.region === region.code || rate.region_id === region.id) && <p className="text-sm text-muted-foreground">By quote</p>}
    </section>)}
    <Dialog open={!!form} onOpenChange={open => { if (!open) setForm(null); }}><DialogContent><DialogHeader><DialogTitle>{form?.id ? 'Edit Shipping Rate' : 'Add Shipping Rate'}</DialogTitle></DialogHeader>{form && <form onSubmit={saveRate} className="space-y-4">
      <div><Label>Shipping Method</Label><Select value={form.cargo_type} onValueChange={v => setForm({ ...form, cargo_type: v === 'air' ? 'air' : 'sea' })}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="air">Air Freight</SelectItem><SelectItem value="sea">Sea Freight</SelectItem></SelectContent></Select></div>
      {form.cargo_type === 'air' && <div><Label>Service</Label><Select value={form.service_type} onValueChange={v => setForm({ ...form, service_type: v === 'airport_to_airport' ? v : 'door_to_door' })}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="door_to_door">Door to door</SelectItem><SelectItem value="airport_to_airport">Airport to airport</SelectItem></SelectContent></Select></div>}
      <div><Label htmlFor="rate-per-kg">Customer Rate per kg</Label><Input id="rate-per-kg" type="number" min="0" step="0.01" required value={form.customer_rate_per_kg} onChange={e => setForm({ ...form, customer_rate_per_kg: Number(e.target.value) })} /></div>
      <div><Label htmlFor="rate-handling">Handling Fee</Label><Input id="rate-handling" type="number" min="0" step="0.01" required value={form.handling_fee} onChange={e => setForm({ ...form, handling_fee: Number(e.target.value) })} /></div>
      <div><Label>Currency</Label><Select value={form.currency} onValueChange={v => setForm({ ...form, currency: v })}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent>{Array.from(new Set(['TZS', 'USD', 'GBP', 'EUR', 'AED', 'CNY', 'INR', form.currency])).map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent></Select></div>
      <Button type="submit" disabled={create.isPending || update.isPending}><Save className="mr-2 h-4 w-4" />Save Rate</Button>
    </form>}</DialogContent></Dialog>
    <Dialog open={!!country} onOpenChange={open => { if (!open) setCountry(null); }}><DialogContent><DialogHeader><DialogTitle>Edit Country</DialogTitle></DialogHeader>{country && <form className="space-y-4" onSubmit={async e => { e.preventDefault(); try { await updateRegion.mutateAsync({ id: country.id, name: country.name, flag_emoji: country.flag_emoji, is_active: country.is_active, display_order: country.display_order }); setCountry(null); } catch { /* toast */ } }}>
      <div><Label htmlFor="country-name">Country Name</Label><Input id="country-name" required value={country.name} onChange={e => setCountry({ ...country, name: e.target.value })} /></div>
      <div><Label htmlFor="country-flag">Flag</Label><Input id="country-flag" value={country.flag_emoji ?? ''} onChange={e => setCountry({ ...country, flag_emoji: e.target.value })} /></div>
      <div><Label htmlFor="country-order">Display Order</Label><Input id="country-order" type="number" min="0" value={country.display_order} onChange={e => setCountry({ ...country, display_order: Number(e.target.value) })} /></div>
      <div className="flex items-center gap-2"><Switch id="country-visible" checked={country.is_active} onCheckedChange={v => setCountry({ ...country, is_active: v })} /><Label htmlFor="country-visible">Show on Website</Label></div>
      <Button disabled={updateRegion.isPending} type="submit">Save Country</Button>
    </form>}</DialogContent></Dialog>
  </div>;
}