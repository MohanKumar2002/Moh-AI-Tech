import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'DocuMind AI Pricing — Free, Pro & Enterprise Plans',
  description: 'Simple transparent pricing for DocuMind AI document intelligence: Free tier, Pro ₹999/month (200 documents), and Business enterprise plans.',
  path: '/documind/pricing',
});

export default function DocuMindPricingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
