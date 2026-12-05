import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'AI Products Suite — TaxFlow, VisionInspect, DocuMind & Recruiter AI',
  description: 'Explore Moh-AI Tech’s practical AI software suite: GST automation (TaxFlow), edge machine vision (VisionInspect), WhatsApp AutoDesk, HR Recruiter AI, and QuickInvoice OCR.',
  path: '/products',
});

export default function ProductsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
