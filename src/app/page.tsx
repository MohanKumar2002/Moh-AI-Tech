import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import {
  BrainCircuit,
  FileSpreadsheet,
  Workflow,
  ChevronRight,
  CheckCircle2,
  ShieldCheck,
  ArrowUpRight,
  Sparkles,
  Clock,
} from 'lucide-react';
import Footer from '@/components/layout/footer';

export const metadata: Metadata = {
  title: 'Moh-AI Tech | AI Document Intelligence & Workflow Automation',
  description:
    'Founder-led AI engineering for US, UK, and UAE businesses. Try Moh-AI DocFlow free with your own API key or book a custom AI workflow build.',
  alternates: {
    canonical: 'https://moh-ai-tech.com',
  },
};

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#F7F8FC] text-slate-900 font-sans antialiased">
      {/* ── HERO ── */}
      <section className="relative pt-32 sm:pt-40 pb-20 px-6 lg:px-12 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-[420px] bg-violet-500/10 rounded-full blur-[110px] -z-10 pointer-events-none" />

        <div className="max-w-5xl mx-auto text-center flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-slate-200 shadow-sm text-slate-700 text-xs font-semibold tracking-wide mb-8">
            <Sparkles size={14} className="text-violet-600" />
            Founder-Led AI Engineering · Serving US, UK &amp; UAE Teams
          </div>

          <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-[1.08] text-slate-900 mb-6">
            Automate your PDFs, invoices &amp; <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 via-indigo-600 to-purple-600">
              manual operations with AI.
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mb-10 leading-relaxed">
            Use <strong>Moh-AI DocFlow</strong> free right now to extract and chat with your documents—or hire us to
            build a custom AI workflow integrated into your stack in 5–7 days.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <Link
              href="/documind/dashboard"
              className="min-h-[52px] px-8 rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-bold text-base shadow-lg shadow-violet-600/25 hover:-translate-y-0.5 transition-all inline-flex items-center justify-center gap-2"
            >
              Try Moh-AI DocFlow Free <ChevronRight size={18} />
            </Link>
            <Link
              href="/contact"
              className="min-h-[52px] px-8 rounded-full bg-white text-slate-800 font-bold text-base border border-slate-200 hover:bg-slate-50 transition-all inline-flex items-center justify-center gap-2"
            >
              Book Custom Workflow <ArrowUpRight size={17} />
            </Link>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-xs sm:text-sm font-medium text-slate-600">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck size={16} className="text-emerald-600" /> Zero third-party model training
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock size={16} className="text-violet-600" /> Direct founder communication
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 size={16} className="text-emerald-600" /> No long-term enterprise lock-in
            </span>
          </div>
        </div>
      </section>

      {/* ── 1 PRODUCT + 1 SERVICE ── */}
      <section className="py-20 bg-white border-y border-slate-200/70 px-6 lg:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="text-xs font-bold text-violet-600 uppercase tracking-widest mb-2">
              Focused Solutions
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900">
              One Product. One Service. Zero Bloat.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-stretch">
            {/* 1 PRODUCT */}
            <div className="rounded-3xl p-8 sm:p-10 bg-[#F7F8FC] border border-slate-200 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-violet-600 text-white flex items-center justify-center shadow-md shadow-violet-600/20">
                    <FileSpreadsheet size={24} />
                  </div>
                  <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-700 text-xs font-bold uppercase tracking-wider">
                    Product
                  </span>
                </div>

                <h3 className="text-2xl font-black text-slate-900 mb-3">Moh-AI DocFlow</h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6">
                  Upload invoices, contracts, bank statements, or CSVs. Extract structured JSON/Excel and ask cited
                  questions—free &amp; unlimited with your own Gemini/OpenAI key, or managed for your team.
                </p>

                <ul className="space-y-3 mb-8 text-sm text-slate-700">
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 size={16} className="text-emerald-600 flex-shrink-0" />
                    1-Click Sample Invoice demo (no signup required)
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 size={16} className="text-emerald-600 flex-shrink-0" />
                    Native PDF, CSV, TXT &amp; Markdown support
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 size={16} className="text-emerald-600 flex-shrink-0" />
                    Managed plans starting at $99/month
                  </li>
                </ul>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="/documind/dashboard"
                  className="min-h-[46px] px-6 rounded-full bg-slate-900 text-white text-sm font-bold inline-flex items-center gap-1.5 hover:bg-slate-800 transition-colors"
                >
                  Launch Workspace <ArrowUpRight size={16} />
                </Link>
                <Link
                  href="/documind"
                  className="min-h-[46px] px-6 rounded-full bg-white border border-slate-200 text-slate-800 text-sm font-bold inline-flex items-center hover:bg-slate-50 transition-colors"
                >
                  Learn More
                </Link>
              </div>
            </div>

            {/* 1 SERVICE */}
            <div className="rounded-3xl p-8 sm:p-10 bg-slate-900 text-white border border-slate-800 flex flex-col justify-between shadow-xl">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 flex items-center justify-center">
                    <Workflow size={24} />
                  </div>
                  <span className="px-3 py-1 rounded-full bg-white/10 text-indigo-200 text-xs font-bold uppercase tracking-wider">
                    Service
                  </span>
                </div>

                <h3 className="text-2xl font-black mb-3">Custom AI Workflow Automation</h3>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
                  I work directly with founders and operations heads to automate repetitive document processing, CRM
                  lead follow-ups, and internal reporting—built and deployed in 5–7 days.
                </p>

                <ul className="space-y-3 mb-8 text-sm text-slate-200">
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 size={16} className="text-indigo-400 flex-shrink-0" />
                    Xero, QuickBooks, HubSpot, Notion &amp; ERP integrations
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 size={16} className="text-indigo-400 flex-shrink-0" />
                    Private cloud / self-hosted Docker deployment options
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 size={16} className="text-indigo-400 flex-shrink-0" />
                    Direct founder engineering &amp; fixed-scope delivery
                  </li>
                </ul>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="min-h-[46px] px-6 rounded-full bg-violet-600 text-white text-sm font-bold inline-flex items-center gap-1.5 hover:bg-indigo-600 transition-colors"
                >
                  Request Custom Build <ChevronRight size={16} />
                </Link>
                <Link
                  href="/documind/pricing"
                  className="min-h-[46px] px-6 rounded-full bg-white/10 text-white text-sm font-bold inline-flex items-center hover:bg-white/20 transition-colors"
                >
                  View Pricing
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOUNDER NOTE ── */}
      <section className="py-20 px-6 lg:px-12">
        <div className="max-w-4xl mx-auto bg-white rounded-3xl border border-slate-200 p-8 sm:p-12 text-center shadow-sm">
          <div className="w-12 h-12 rounded-2xl bg-violet-100 text-violet-700 flex items-center justify-center mx-auto mb-5">
            <BrainCircuit size={24} />
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mb-3">
            Want to see it on your own document first?
          </h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-xl mx-auto mb-7">
            Test Moh-AI DocFlow live in your browser, or send 1 sample PDF/workflow to{' '}
            <a href="mailto:info@moh-ai-tech.com" className="text-violet-600 font-semibold underline">
              info@moh-ai-tech.com
            </a>{' '}
            and I will personally send back a working 1-minute demo.
          </p>
          <Link
            href="/contact"
            className="min-h-[48px] px-8 rounded-full bg-slate-900 text-white text-sm font-bold inline-flex items-center gap-2 hover:bg-slate-800 transition-colors"
          >
            Get in Touch <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
