import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Free GST Invoice OCR to Excel & Tally XML Extractor',
  description: 'Free browser-based QuickInvoice tool: extract GSTIN, HSN codes, line items, and CGST/SGST/IGST splits from supplier invoices into Excel CSV & Tally XML.',
  path: '/tools/quickinvoice',
});

export default function QuickInvoiceLayout({ children }: { children: React.ReactNode }) {
  return children;
}
