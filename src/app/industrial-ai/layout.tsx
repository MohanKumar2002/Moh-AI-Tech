import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Industrial AI Solutions — Machine Vision & Predictive Maintenance',
  description: 'Air-gapped industrial computer vision, predictive vibration maintenance, and private factory SOP knowledge retrieval systems for manufacturers in India.',
  path: '/industrial-ai',
});

export default function IndustrialAiLayout({ children }: { children: React.ReactNode }) {
  return children;
}
