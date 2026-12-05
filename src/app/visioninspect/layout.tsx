import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'VisionInspect Edge AI — Sub-Millimeter Factory Defect Detection',
  description: 'Real-time optical defect detection (<50ms inference) running 100% air-gapped on NVIDIA Jetson with GigE cameras and 24V PLC rejection solenoid integration.',
  path: '/visioninspect',
});

export default function VisionInspectLayout({ children }: { children: React.ReactNode }) {
  return children;
}
