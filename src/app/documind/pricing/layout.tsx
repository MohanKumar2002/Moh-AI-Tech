import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Moh-AI DocFlow Pricing — Starter, Business & Done-For-You Plans',
  description: 'Transparent B2B pricing for Moh-AI DocFlow document intelligence: Free BYOK workspace, Starter $99/mo, Business $499/mo, and Done-For-You $1,200/mo.',
  path: '/documind/pricing',
});

export default function DocuMindPricingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
