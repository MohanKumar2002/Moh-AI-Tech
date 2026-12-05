import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'AI Vision Inspection Company India — Deep Learning Visual Inspection (<50ms)',
  description: 'Sub-millimeter deep learning visual inspection and high-speed automated optical defect detection for Indian factories. Air-gapped NVIDIA Jetson edge AI with 24V PLC triggers.',
  path: '/visioninspect',
});

export default function VisionInspectLayout({ children }: { children: React.ReactNode }) {
  return children;
}
