import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Free GST Invoice OCR to Excel & Tally XML Converter India — QuickInvoice',
  description: 'Free browser-based GST invoice to Excel CSV and Tally Prime XML converter. Extract GSTIN, HSN codes, line items, and CGST/SGST/IGST splits with zero cloud storage.',
  path: '/tools/quickinvoice',
});

export default function QuickInvoiceLayout({ children }: { children: React.ReactNode }) {
  return children;
}
