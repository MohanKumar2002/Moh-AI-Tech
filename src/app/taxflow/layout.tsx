import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'GSTR-2B Reconciliation & GST Invoice OCR Software India — Moh-AI TaxFlow',
  description: 'Automate GSTR-2B vs Books reconciliation, batch invoice OCR to Tally XML & Excel, Sec 40A(3) audit flags, and WhatsApp vendor compliance notices for Indian CA firms.',
  path: '/taxflow',
  image: '/images/products/taxflow-poster.jpg',
});

export default function TaxFlowLayout({ children }: { children: React.ReactNode }) {
  return children;
}
