import { renderHook, act, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { vi } from 'vitest';
import { useRecordPayment } from './useInvoices';

const mocks = vi.hoisted(() => ({ from: vi.fn(), invoiceUpdate: vi.fn(), paymentInsert: vi.fn() }));
vi.mock('@/integrations/supabase/client', () => ({ supabase: { from: mocks.from } }));
vi.mock('sonner', () => ({ toast: { success: vi.fn(), error: vi.fn() } }));

describe('customer payments without finance accounts', () => {
  it('keeps customer invoices payable and stores converted payment without touching bank accounts', async () => {
    mocks.from.mockImplementation((table: string) => {
      if (table === 'payments') return { insert: mocks.paymentInsert.mockResolvedValue({ error: null }) };
      if (table !== 'invoices') throw new Error(`Unexpected table: ${table}`);
      return {
        select: () => ({ eq: () => ({ single: async () => ({ data: { amount: 206, amount_paid: 0, currency: 'GBP' }, error: null }) }) }),
        update: (value: unknown) => { mocks.invoiceUpdate(value); return { eq: () => ({ select: () => ({ single: async () => ({ data: value, error: null }) }) }) }; },
      };
    });
    const client = new QueryClient({ defaultOptions: { mutations: { retry: false } } });
    const { result } = renderHook(() => useRecordPayment(), { wrapper: ({ children }) => <QueryClientProvider client={client}>{children}</QueryClientProvider> });
    await act(async () => { await result.current.mutateAsync({ invoiceId: 'customer-invoice', amount: 206, amountInPaymentCurrency: 762200, paymentMethod: 'bank_transfer', paymentCurrency: 'TZS', paymentDate: '2026-12-03' }); });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(mocks.invoiceUpdate).toHaveBeenCalledWith(expect.objectContaining({ amount_paid: 206, status: 'paid' }));
    expect(mocks.paymentInsert).toHaveBeenCalledWith(expect.objectContaining({ amount: 762200, currency: 'TZS', invoice_id: 'customer-invoice' }));
    expect(mocks.from.mock.calls.map(call => call[0])).toEqual(['invoices', 'invoices', 'payments']);
  });
});