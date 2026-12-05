import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Enterprise AI ROI & Savings Calculator (Vision & TaxFlow)',
  description: 'Calculate monthly scrap recovery savings with VisionInspect Edge AI or ITC protection and audit hours saved with Moh-AI TaxFlow.',
  path: '/tools/roi-calculator',
});

export default function RoiCalculatorLayout({ children }: { children: React.ReactNode }) {
  return children;
}
