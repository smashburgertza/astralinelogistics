import { describe, expect, it } from 'vitest';
import { sanitizeParams } from './analytics';

describe('sanitizeParams', () => {
  it('drops personal fields and values', () => {
    expect(
      sanitizeParams({ email: 'a@b.com', customer_name: 'Jo', phone: '0712', origin: 'UK', note: 'me@x.com', tel: '+255 712 345 678', weight_kg: 10 }),
    ).toEqual({ origin: 'UK', weight_kg: 10 });
  });
});
