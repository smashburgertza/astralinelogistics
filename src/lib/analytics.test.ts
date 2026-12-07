import { describe, expect, it } from 'vitest';
import { sanitizeParams, sanitizeUrl } from './analytics';

describe('sanitizeParams', () => {
  it('drops personal fields and values', () => {
    expect(
      sanitizeParams({ email: 'a@b.com', customer_name: 'Jo', phone: '0712', origin: 'UK', note: 'me@x.com', tel: '+255 712 345 678', weight_kg: 10 }),
    ).toEqual({ origin: 'UK', weight_kg: 10 });
  });
});

describe('sanitizeUrl', () => {
  it('drops personal query parameters but keeps campaign tags', () => {
    expect(sanitizeUrl('https://astralinelogistics.com/x?email=jo%40x.com&phone=0712345678&tracking=AB1&utm_source=google#y'))
      .toBe('https://astralinelogistics.com/x?utm_source=google');
  });
});
