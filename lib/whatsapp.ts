import { store } from '@/data/store';

function createLink(message: string): string {
  return `https://wa.me/${store.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function createWhatsAppLink(productName?: string): string {
  const message = productName
    ? `Hello Shri Shyam Medical Store!\n\nI would like to enquire about the following product:\n\nProduct Name: ${productName}\n\nPlease confirm its availability and price.\n\nThank you!`
    : `Hello Shri Shyam Medical Store!\n\nI would like to enquire about medicines or healthcare essentials. Please help me with availability and price.\n\nThank you!`;

  return createLink(message);
}

export function createPrescriptionWhatsAppLink(): string {
  return createLink(
    "Hello Shri Shyam Medical Store! I would like to share a photo of my doctor's prescription for an enquiry."
  );
}
