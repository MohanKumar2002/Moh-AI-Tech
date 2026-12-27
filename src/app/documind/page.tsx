'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  BrainCircuit,
  FileSpreadsheet,
  ShieldCheck,
  Zap,
  ChevronRight,
  CheckCircle2,
  FileSearch,
  Layers,
  Clock,
  Lock,
  Sparkles,
  FileText,
  Landmark,
  ShieldAlert,
} from 'lucide-react';

export default function DocuMindLanding() {
  const fadeUp = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };
  const stagger = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.08 } } };

  return (
    <div className="min-h-screen bg-[#F7F8FC] text-slate-900 font-sans antialiased">
      {/* ── HERO ── */}
      <section className="relative pt-12 sm:pt-16 pb-20 px-6 lg:px-12 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-[420px] bg-violet-500/10 rounded-full blur-[110px] -z-10 pointer-events-none" />

        {/* Subtle Floating Document Cards (Desktop only) */}
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden xl:flex items-center gap-3 absolute top-24 left-10 bg-white/90 backdrop-blur-md border border-slate-200/90 rounded-2xl p-3.5 shadow-lg shadow-slate-200/60"
        >
          <div className="w-9 h-9 rounded-xl bg-violet-100 text-violet-700 flex items-center justify-center">
            <FileText size={18} />
          </div>
          <div className="text-left">
            <div className="text-xs font-bold text-slate-900">Vendor_Invoice_842.pdf</div>
            <div className="text-[11px] text-emerald-700 font-semibold">$14,850.00 · JSON Ready</div>
          </div>
        </motion.div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden xl:flex items-center gap-3 absolute top-28 right-10 bg-white/90 backdrop-blur-md border border-slate-200/90 rounded-2xl p-3.5 shadow-lg shadow-slate-200/60"
        >
          <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
            <ShieldAlert size={18} />
          </div>
          <div className="text-left">
            <div className="text-xs font-bold text-slate-900">MSA_Contract_2027.pdf</div>
            <div className="text-[11px] text-amber-700 font-semibold">60-Day Auto-Renewal Flagged</div>
          </div>
        </motion.div>

        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden xl:flex items-center gap-3 absolute top-72 left-14 bg-white/90 backdrop-blur-md border border-slate-200/90 rounded-2xl p-3.5 shadow-lg shadow-slate-200/60"
        >
          <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
            <Landmark size={18} />
          </div>
          <div className="text-left">
            <div className="text-xs font-bold text-slate-900">Chase_Statement_Nov.pdf</div>
            <div className="text-[11px] text-slate-600 font-medium">$112,450 · Reconciled</div>
          </div>
        </motion.div>

        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden xl:flex items-center gap-3 absolute top-72 right-14 bg-white/90 backdrop-blur-md border border-slate-200/90 rounded-2xl p-3.5 shadow-lg shadow-slate-200/60"
        >
          <div className="w-9 h-9 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center">
            <FileSpreadsheet size={18} />
          </div>
          <div className="text-left">
            <div className="text-xs font-bold text-slate-900">PO_Batch_4092.csv</div>
            <div className="text-[11px] text-violet-700 font-semibold">142 Line Items · Exported</div>
          </div>
        </motion.div>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="max-w-5xl mx-auto flex flex-col items-center text-center"
        >
          <motion.div
            variants={fadeUp}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-slate-200 shadow-sm text-slate-700 text-xs font-semibold tracking-wide mb-8"
          >
            <Sparkles size={14} className="text-violet-600" />
            DocuMind AI · Built for US, UK &amp; UAE Finance, Legal &amp; Ops Teams
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="text-4xl sm:text-6xl font-black tracking-tight leading-[1.08] text-slate-900 mb-6"
          >
            Stop re-keying PDFs. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 via-indigo-600 to-purple-600">
              Extract, verify &amp; sync in seconds.
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="text-lg sm:text-xl text-slate-600 max-w-2xl mb-10 leading-relaxed"
          >
            Turn messy invoices, bank statements, and contracts into clean Excel/JSON and cited answers—without
            rigid OCR templates or $18,000/yr enterprise contracts.
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 mb-16">
            <Link
              href="/documind/dashboard"
              className="min-h-[52px] px-8 rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-bold text-base shadow-lg shadow-violet-600/25 hover:-translate-y-0.5 transition-all inline-flex items-center justify-center gap-2"
            >
              Open DocuMind Workspace <ChevronRight size={18} />
            </Link>
            <Link
              href="/documind/pricing"
              className="min-h-[52px] px-8 rounded-full bg-white text-slate-800 font-bold text-base border border-slate-200 hover:bg-slate-50 transition-all inline-flex items-center justify-center"
            >
              View B2B Pricing
            </Link>
          </motion.div>

          {/* ── PRODUCT PREVIEW ── */}
          <motion.div
            variants={fadeUp}
            className="w-full max-w-5xl rounded-3xl p-2 bg-white/80 backdrop-blur-md border border-slate-200 shadow-2xl shadow-slate-200/60"
          >
            <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white grid md:grid-cols-12 min-h-[400px] text-left">
              <div className="md:col-span-4 bg-slate-50 border-b md:border-b-0 md:border-r border-slate-200 p-5 flex flex-col justify-between gap-6">
                <div>
                  <div className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-3">
                    Ingested Document
                  </div>
                  <div className="bg-white border border-violet-200 p-3.5 rounded-xl shadow-sm flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-violet-100 text-violet-600 flex items-center justify-center flex-shrink-0">
                      <FileSpreadsheet size={20} />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-slate-900 truncate">INV-2026-0842_Apex.pdf</div>
                      <div className="text-xs text-slate-500">2.1 MB · 14 line items · Verified</div>
                    </div>
                  </div>

                  <div className="mt-5 space-y-2.5">
                    <div className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                      Extracted Fields
                    </div>
                    {[
                      ['Vendor', 'Apex Logistics LLC'],
                      ['Invoice Total', '$14,850.00 USD'],
                      ['Due Date', 'Jan 15, 2027'],
                      ['Confidence', '99.4% (Cited)'],
                    ].map(([k, v]) => (
                      <div key={k} className="flex items-center justify-between text-xs py-1.5 border-b border-slate-200/70">
                        <span className="text-slate-500">{k}</span>
                        <span className="font-semibold text-slate-900">{v}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2 font-medium">
                  <ShieldCheck size={15} /> Zero third-party model training
                </div>
              </div>

              <div className="md:col-span-8 p-6 flex flex-col justify-between gap-6 bg-white">
                <div className="space-y-4">
                  <div className="flex justify-end">
                    <div className="max-w-[82%] bg-slate-900 text-white rounded-2xl rounded-tr-sm px-4 py-3 text-sm shadow-sm">
                      Flag any duplicate line items or freight surcharges above 8% against our master contract.
                    </div>
                  </div>
                  <div className="flex justify-start">
                    <div className="max-w-[90%] bg-slate-50 border border-slate-200 text-slate-700 rounded-2xl rounded-tl-sm px-5 py-4 text-sm leading-relaxed space-y-3">
                      <div className="font-bold text-slate-900 flex items-center gap-2">
                        <CheckCircle2 size={16} className="text-emerald-600" /> Audit Complete — 1 Exception Found
                      </div>
                      <p>
                        1. <strong>Fuel Surcharge (Line #9):</strong> Billed at <strong>11.5% ($1,120.00)</strong>,
                        exceeding your Master Agreement cap of 8%.{' '}
                        <span className="inline-block bg-violet-100 text-violet-700 px-1.5 py-0.5 rounded text-[11px] font-bold">
                          Page 3 · Sec 4.2
                        </span>
                      </p>
                      <p>
                        2. <strong>Duplicate Check:</strong> No duplicate SKUs or PO numbers detected across 14 items.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs text-slate-500">
                  <span>Export ready: JSON · CSV · QuickBooks / Xero</span>
                  <span className="font-semibold text-violet-600">Average processing: 2.4s</span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* ── SOLUTIONS ── */}
      <section className="py-20 bg-white border-y border-slate-200/70 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-14">
            <h2 className="text-xs font-bold text-violet-600 uppercase tracking-widest mb-3">
              Built for Real Operations
            </h2>
            <p className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Eliminate the 15–20% time your team loses to manual document work.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <FileSearch size={22} />,
                title: 'Layout-Free Extraction',
                desc: 'Works on scanned PDFs, multi-page invoices, and bank statements—even when vendors change their layout.',
              },
              {
                icon: <Clock size={22} />,
                title: 'Cited Human-in-the-Loop',
                desc: 'Every extracted number links back to its exact page and clause. Your team only reviews flagged exceptions.',
              },
              {
                icon: <Lock size={22} />,
                title: 'GDPR & Private Cloud Ready',
                desc: 'Deploy in your private VPC or use zero-retention inference. Your financial and client data stays yours.',
              },
              {
                icon: <Layers size={22} />,
                title: 'Custom Workflow Sync',
                desc: 'Push clean JSON directly into Xero, QuickBooks, HubSpot, Notion, or your internal ERP via webhook.',
              },
              {
                icon: <FileSpreadsheet size={22} />,
                title: 'Instant Data Dashboards',
                desc: 'Upload messy CSV/Excel exports and get clean summaries, anomaly detection, and executive charts.',
              },
              {
                icon: <Zap size={22} />,
                title: 'Done-For-You Setup',
                desc: 'Need custom integrations? Our engineering team configures your exact pipeline in 5 business days.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="p-7 rounded-2xl bg-[#F7F8FC] border border-slate-200 hover:border-violet-300 transition-all"
              >
                <div className="w-11 h-11 rounded-xl bg-white border border-slate-200 text-violet-600 flex items-center justify-center mb-5 shadow-sm">
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── COMPARISON ── */}
      <section className="py-20 px-6 lg:px-12">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-xs font-bold text-violet-600 uppercase tracking-widest mb-3">
              Why Teams Switch to DocuMind AI
            </h2>
            <p className="text-3xl sm:text-4xl font-black text-slate-900">
              Enterprise accuracy without the $18,000/yr lock-in.
            </p>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="grid grid-cols-3 bg-slate-50 border-b border-slate-200 px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">
              <div>Capability</div>
              <div>Legacy Enterprise IDP</div>
              <div className="text-violet-600">DocuMind AI</div>
            </div>
            {[
              ['Starting Price', '$1,500+/mo (1-yr contract)', 'From $99/mo · Cancel anytime'],
              ['Setup Time', '6–12 weeks onboarding', 'Live in 5 minutes (or 5 days custom)'],
              ['New Vendor Layouts', 'Requires manual template rules', 'Zero templates (Multimodal AI)'],
              ['Done-For-You Integration', 'Extra $5k+ consulting fee', 'Included in Business & Custom plans'],
            ].map(([cap, oldWay, newWay]) => (
              <div key={cap} className="grid grid-cols-3 px-6 py-4 border-b last:border-b-0 border-slate-100 text-sm items-center">
                <div className="font-semibold text-slate-900">{cap}</div>
                <div className="text-slate-500">{oldWay}</div>
                <div className="font-semibold text-slate-900 flex items-center gap-1.5">
                  <CheckCircle2 size={16} className="text-emerald-600 flex-shrink-0" />
                  <span>{newWay}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center flex flex-wrap justify-center gap-4">
            <Link
              href="/documind/pricing"
              className="min-h-[52px] px-8 rounded-full bg-slate-900 text-white font-bold text-base hover:bg-slate-800 transition-all inline-flex items-center gap-2 shadow-md"
            >
              See Plans &amp; Book a Demo <ChevronRight size={18} />
            </Link>
            <Link
              href="/documind/login"
              className="min-h-[52px] px-8 rounded-full bg-white text-slate-800 font-bold text-base border border-slate-200 hover:bg-slate-50 transition-all inline-flex items-center gap-2"
            >
              <BrainCircuit size={18} className="text-violet-600" /> Sign In
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
