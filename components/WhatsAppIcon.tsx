import { MessageCircle } from "lucide-react";

export function WhatsAppIcon({ size = 18 }: { size?: number }) {
  return <MessageCircle size={size} aria-hidden />;
}
