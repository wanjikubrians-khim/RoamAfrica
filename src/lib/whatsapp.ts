const DEFAULT_WHATSAPP_NUMBER = "254700000000";

export function buildWhatsAppUrl(
  message: string,
  phoneNumber: string = DEFAULT_WHATSAPP_NUMBER
): string {
  const sanitized = phoneNumber.replace(/[^\d]/g, "") || DEFAULT_WHATSAPP_NUMBER;
  return `https://wa.me/${sanitized}?text=${encodeURIComponent(message)}`;
}
