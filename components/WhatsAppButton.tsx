import { MessageCircle } from 'lucide-react';
import { createWhatsAppLink } from '@/lib/whatsapp';

export function WhatsAppButton() {
  return (
    <a
      href={createWhatsAppLink()}
      target="_blank"
      rel="noreferrer"
      className="whatsapp-float"
      aria-label="Order on WhatsApp"
      title="Order on WhatsApp"
    >
      <span className="whatsapp-pulse" />
      <MessageCircle size={23} fill="currentColor" strokeWidth={1.7} />
    </a>
  );
}
