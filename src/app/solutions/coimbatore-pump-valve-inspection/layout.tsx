import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Coimbatore Pump, Valve & Foundry AI Inspection Solutions',
  description: 'On-premise AI vision defect inspection for Coimbatore foundries, CNC pump housings, and precision valve manufacturers.',
  path: '/solutions/coimbatore-pump-valve-inspection',
});

export default function CoimbatoreLayout({ children }: { children: React.ReactNode }) {
  return children;
}
