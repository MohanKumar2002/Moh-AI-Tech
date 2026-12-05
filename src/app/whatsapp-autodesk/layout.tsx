import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Moh-AI WhatsApp AutoDesk — 24/7 Official WhatsApp Business AI Bot',
  description: 'Turn WhatsApp into an automated sales & support desk using Official Meta WhatsApp Cloud API with instant catalog answers, lead qualification, and human handover.',
  path: '/whatsapp-autodesk',
});

export default function WhatsappAutodeskLayout({ children }: { children: React.ReactNode }) {
  return children;
}
