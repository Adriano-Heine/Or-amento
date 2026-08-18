/**
 * Generates a clean WhatsApp direct link with formatted message
 */
export function getWhatsAppUrl(phone: string, message: string): string {
  // Strip non-numeric characters from phone
  const cleanPhone = phone.replace(/\D/g, "");
  const encodedText = encodeURIComponent(message);
  return `https://wa.me/${cleanPhone}?text=${encodedText}`;
}
