export interface BlogArticle {
  slug: string;
  title: string;
  description: string;
  excerpt: string;
  date: string;
  isoDate: string;
  category: string;
  readTime: string;
  ctaLabel: string;
  ctaHref: string;
  content: string;
}

export const BLOG_POSTS: BlogArticle[] = [
  {
    slug: 'ai-vision-inspection-companies-india-guide',
    title: 'AI Vision Inspection in India: Deep Learning Defect Detection, PLC Setup & ROI Guide',
    description: 'Practical guide for Indian manufacturers in Coimbatore, Chennai, and Tamil Nadu evaluating deep learning visual inspection, <50ms edge inference, and 24V PLC rejection.',
    excerpt: 'How Indian CNC, foundry, and automotive component factories replace manual optical checks with <50ms air-gapped NVIDIA Jetson vision inspection.',
    date: 'Dec 05, 2026',
    isoDate: '2026-12-05',
    category: 'Industrial AI',
    readTime: '6 min read',
    ctaLabel: 'Calculate VisionInspect ROI →',
    ctaHref: '/tools/roi-calculator',
    content: `
      <h2>Why Manual Quality Inspection Fails at Line Speed</h2>
      <p>Across CNC machining shops, pump foundries in Coimbatore, and Tier-1 automotive component corridors in Chennai, manual visual inspection hits a hard human ceiling. Fatigue sets in within 90 minutes, hairline surface scratches (&lt;0.1mm) slip past, and one rejected batch from an OEM customer costs far more than the inspection station itself.</p>

      <h2>What to Look for in an AI Vision Inspection System</h2>
      <ul>
        <li><strong>Air-Gapped Edge Inference (&lt;50ms):</strong> Factory floors cannot depend on internet latency. Models should run locally on industrial IPCs or NVIDIA Jetson units.</li>
        <li><strong>Industrial Illumination &amp; GigE Cameras:</strong> 80% of deep learning visual inspection accuracy comes from proper coaxial, ring, or dark-field lighting geometry—not just the neural network.</li>
        <li><strong>Direct 24V PLC Rejection:</strong> Detection is useless without physical sorting. Look for native Modbus TCP, OPC-UA, or 24V digital I/O triggers for pneumatic air-jet solenoids.</li>
      </ul>

      <h2>Zero-Risk Pilot Before Full Conveyor Rollout</h2>
      <p>At <strong>Moh-AI Tech</strong> (Namakkal, Tamil Nadu), we run a 20-part optical feasibility check before you purchase factory hardware. You can also estimate your monthly scrap savings using our <a href="/tools/roi-calculator">Enterprise ROI Calculator</a> or test defect scenarios on our <a href="/visioninspect">VisionInspect page</a>.</p>
    `,
  },
  {
    slug: 'gst-invoice-ocr-to-tally-xml-automation',
    title: 'How to Convert GST Supplier Invoices to Tally XML & Excel Automatically',
    description: 'Eliminate manual GST invoice data entry for CA firms and finance teams. Extract GSTIN, HSN codes, CGST/SGST/IGST splits into Excel and Tally Prime XML.',
    excerpt: 'Step-by-step breakdown of automating supplier bill entry, GSTIN validation, GSTR-2B reconciliation, and Tally Prime XML export without manual typing.',
    date: 'Dec 05, 2026',
    isoDate: '2026-12-05',
    category: 'CA & Tax Automation',
    readTime: '5 min read',
    ctaLabel: 'Try Free QuickInvoice Tool →',
    ctaHref: '/tools/quickinvoice',
    content: `
      <h2>The Bottleneck Inside Every CA Practice</h2>
      <p>During monthly GSTR-2B filing windows, accounting teams spend dozens of hours manually keying vendor GSTINs, HSN codes, taxable values, and tax splits from scanned PDFs and WhatsApp invoice photos into Tally or Excel.</p>

      <h2>Automated Invoice OCR → Excel &amp; Tally XML</h2>
      <ul>
        <li><strong>Header &amp; GSTIN Extraction:</strong> Automatically captures supplier GSTIN, invoice number, date, and Place of Supply to determine CGST/SGST vs IGST.</li>
        <li><strong>Line-Item &amp; HSN Parsing:</strong> Structures multi-row tables with quantities, rates, and GST slab percentages ready for Excel CSV export.</li>
        <li><strong>Tally Prime XML Import:</strong> Generates compliant purchase voucher XML payloads so entries import cleanly without rewriting your existing accounting workflow.</li>
      </ul>

      <h2>Try It Free in Your Browser</h2>
      <p>Test our zero-storage <a href="/tools/quickinvoice">Free QuickInvoice Extractor</a> right now, or explore <a href="/taxflow">Moh-AI TaxFlow</a> for 1–500 batch invoice OCR, Section 16(2)(aa) GSTR-2B reconciliation, and 1-click WhatsApp vendor reminders.</p>
    `,
  },
  {
    slug: 'building-hr-agent-resume-screening',
    title: 'How We Built an HR Agent that Screens 500 Resumes in 4 Minutes',
    description: 'A technical deep-dive into the semantic RAG scoring pipeline behind Moh-AI Recruiter AI for engineering and operations teams.',
    excerpt: 'A technical deep-dive into the RAG architecture and TF-IDF scoring pipeline behind our automated HR Recruiter AI.',
    date: 'Jul 15, 2026',
    isoDate: '2026-07-15',
    category: 'Engineering',
    readTime: '6 min read',
    ctaLabel: 'Explore HR Recruiter AI →',
    ctaHref: '/hr-recruiter',
    content: `
      <h2>The Problem with Modern Hiring</h2>
      <p>Most HR departments spend up to 30 hours a week reading through unqualified resumes. Traditional ATS platforms rely on brittle keyword matching, meaning strong candidates are often filtered out when they use different phrasing.</p>
      <h2>Our Architecture: Semantic Scoring Pipeline</h2>
      <ul>
        <li><strong>Document Parsing:</strong> Normalizes messy PDFs and DOCX resumes into clean structured JSON.</li>
        <li><strong>Baseline Relevance Filter:</strong> Fast TF-IDF pass filters out completely unrelated submissions.</li>
        <li><strong>Semantic Vector Matching:</strong> Scores candidate experience directly against technical rubrics.</li>
        <li><strong>Structured Recruiter Briefs:</strong> Generates concise, verifiable fit summaries so hiring managers review the top shortlist in minutes.</li>
      </ul>
    `,
  },
  {
    slug: 'why-msmes-need-custom-ai',
    title: 'Why MSMEs Should Stop Buying SaaS and Start Owning AI',
    description: 'How Indian MSMEs reduce per-seat SaaS costs and retain full data sovereignty with private custom AI workflows and WhatsApp automation.',
    excerpt: 'The hidden costs of per-seat SaaS licensing, and how custom data pipelines give mid-market companies an unfair advantage.',
    date: 'Jul 02, 2026',
    isoDate: '2026-07-02',
    category: 'Strategy',
    readTime: '4 min read',
    ctaLabel: 'Explore AI Product Engineering →',
    ctaHref: '/ai-product-engineering',
    content: `
      <h2>The Per-Seat SaaS Trap</h2>
      <p>Growing MSMEs often end up paying recurring per-seat fees across five separate tools while still doing copy-paste work between WhatsApp, spreadsheets, and accounting software.</p>
      <h2>The Custom AI Advantage</h2>
      <p>When you own a lightweight, tailored AI workflow—like an official <a href="/whatsapp-autodesk">WhatsApp AutoDesk</a> bot or an internal RAG manual assistant—your proprietary SOPs, catalogs, and customer data stay under your control without escalating seat fees.</p>
    `,
  },
];

export const BLOG_POSTS_BY_SLUG: Record<string, BlogArticle> = Object.fromEntries(
  BLOG_POSTS.map((post) => [post.slug, post])
);
