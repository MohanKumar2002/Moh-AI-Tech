import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Official WhatsApp Business AI Chatbot India — Moh-AI WhatsApp AutoDesk',
  description: 'Automate 24/7 customer inquiries, catalog quotes, and sales lead routing on Official Meta WhatsApp Business Cloud API with English & Tamil support.',
  path: '/whatsapp-autodesk',
});

export default function WhatsappAutodeskLayout({ children }: { children: React.ReactNode }) {
  return children;
}
