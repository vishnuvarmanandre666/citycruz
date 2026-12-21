/** Set NEXT_PUBLIC_WHATSAPP_NUMBER in .env.local (country code + number, digits only). */
export const WHATSAPP_NUMBER = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "910000000000").replace(/\D/g, "");

export function openWhatsApp(message: string) {
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
}

export const inr = (n: number) => "₹" + n.toLocaleString("en-IN");
