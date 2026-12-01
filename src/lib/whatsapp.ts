export const DEFAULT_WHATSAPP = '447521787777';

export function whatsappLink(phone: string | undefined, text: string): string {
  const digits = (phone || DEFAULT_WHATSAPP).replace(/\D/g, '') || DEFAULT_WHATSAPP;
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}
