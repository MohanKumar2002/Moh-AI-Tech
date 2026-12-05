import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Moh-AI TaxFlow — GST Reconciliation & CA Automation Suite',
  description: 'Automate GSTR-2B vs Books reconciliation, batch invoice extraction to Tally XML & Excel, WhatsApp client reminders, and Sec 40A(3) audit checks for CA firms.',
  path: '/taxflow',
  image: '/images/products/taxflow-poster.jpg',
});

export default function TaxFlowLayout({ children }: { children: React.ReactNode }) {
  return children;
}
