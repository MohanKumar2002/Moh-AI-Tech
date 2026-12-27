'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import Link from 'next/link';
import {
  BrainCircuit,
  MessageSquare,
  FileText,
  UploadCloud,
  Lock,
  CheckCircle2,
  RefreshCw,
  ArrowUpRight,
  User,
  Sparkles,
  KeyRound,
  Download,
  Copy,
  AlertTriangle,
  FileSpreadsheet,
  ShieldAlert,
  Landmark,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import CheckoutButton from '@/components/documind/CheckoutButton';

const MAX_SAMPLE_CHATS = 15;
const STORAGE_KEY = 'documind_b2b_byok_v2';
const API_KEY_STORAGE = 'documind_user_api_key';

type ViewId = 'upload' | 'workspace';
type ProviderId = 'gemini' | 'openai';
type PresetId = 'invoice' | 'contract' | 'bank';

interface ExtractedField {
  label: string;
  value: string;
  page?: string;
}

interface ExtractedLineItem {
  item: string;
  amount: string;
  flag: string;
}

interface ExtractedData {
  summary: string;
  fields: ExtractedField[];
  lineItems: ExtractedLineItem[];
}

interface LockedDocument {
  id: string;
  name: string;
  size: string;
  mimeType: string;
  fileBase64?: string;
  textContent?: string;
  uploadedAt: number;
  isSample?: boolean;
  preset: PresetId;
}

interface Citation {
  page?: number;
  text?: string;
}

interface Message {
  id: string;
  role: 'user' | 'ai';
  content: string;
  citations?: Citation[];
  time: string;
}

interface Session {
  doc: LockedDocument | null;
  messages: Message[];
  extracted: ExtractedData | null;
  chatsUsed: number;
}

const PRESETS: { id: PresetId; label: string; desc: string; icon: React.ReactNode; prompts: string[] }[] = [
  {
    id: 'invoice',
    label: 'Invoice & AP Auditor',
    desc: 'Extract totals, vendor, due dates & flag surcharges',
    icon: <FileSpreadsheet size={16} />,
    prompts: ['Flag any surcharges above 8% or duplicate SKUs', 'Verify invoice total and payment terms'],
  },
  {
    id: 'contract',
    label: 'Contract Risk Reviewer',
    desc: 'Spot renewal traps, liability caps & termination clauses',
    icon: <ShieldAlert size={16} />,
    prompts: ['List top 3 legal or financial risks in this contract', 'Extract auto-renewal and termination notice period'],
  },
  {
    id: 'bank',
    label: 'Bank Statement Reconciler',
    desc: 'Summarize inflows, outflows & unusual transactions',
    icon: <Landmark size={16} />,
    prompts: ['Summarize total credits, debits, and ending balance', 'Flag any recurring subscriptions or large outliers'],
  },
];

const SAMPLES: Record<PresetId, { docName: string; size: string; welcome: string; extracted: ExtractedData }> = {
  invoice: {
    docName: 'INV-2026-0842_Apex_Logistics.pdf',
    size: '2.1 MB · 14 line items',
    welcome:
      'Loaded **INV-2026-0842_Apex_Logistics.pdf**. Structured fields and flagged exceptions are shown on the left—export CSV/JSON anytime or ask follow-up questions here.',
    extracted: {
      summary: 'Invoice INV-2026-0842 from Apex Logistics LLC totaling $14,850.00 USD with 1 flagged fuel surcharge.',
      fields: [
        { label: 'Vendor', value: 'Apex Logistics LLC', page: 'Pg 1' },
        { label: 'Invoice #', value: 'INV-2026-0842', page: 'Pg 1' },
        { label: 'Total Due', value: '$14,850.00 USD', page: 'Pg 1' },
        { label: 'Due Date', value: 'Jan 15, 2027', page: 'Pg 1' },
      ],
      lineItems: [
        { item: 'Freight Linehaul (Chicago -> Dallas)', amount: '$9,800.00', flag: 'OK' },
        { item: 'Pallet Handling & Cross-Dock', amount: '$3,930.00', flag: 'OK' },
        { item: 'Fuel Surcharge (11.5%)', amount: '$1,120.00', flag: 'Exceeds 8% Cap' },
      ],
    },
  },
  contract: {
    docName: 'MSA_CloudVendor_2027.pdf',
    size: '1.4 MB · 18 pages',
    welcome:
      'Loaded **MSA_CloudVendor_2027.pdf**. Extracted key renewal & liability clauses on the left—export CSV/JSON or ask about specific risks.',
    extracted: {
      summary: 'Master Services Agreement with a 60-day auto-renewal trap and uncapped indemnification on Section 9.',
      fields: [
        { label: 'Counterparty', value: 'Northstar Systems Inc.', page: 'Pg 1' },
        { label: 'Annual Value', value: '$48,000.00 USD', page: 'Pg 3' },
        { label: 'Auto-Renewal', value: '60-day prior notice', page: 'Pg 7' },
        { label: 'Liability Cap', value: '12 months fees', page: 'Pg 11' },
      ],
      lineItems: [
        { item: 'Sec 4.1 — Auto-Renewal Clause', amount: '$48,000/yr', flag: '60-day lock-in warning' },
        { item: 'Sec 9.2 — IP Indemnification', amount: 'Uncapped', flag: 'Review with Legal' },
        { item: 'Sec 12.1 — Data Privacy (GDPR)', amount: 'Included', flag: 'OK' },
      ],
    },
  },
  bank: {
    docName: 'Chase_Business_Nov2026.pdf',
    size: '940 KB · 6 pages',
    welcome:
      'Loaded **Chase_Business_Nov2026.pdf**. Reconciled inflows, outflows, and recurring SaaS charges on the left.',
    extracted: {
      summary: 'Business checking statement showing $64,200 inflows, $38,910 outflows, and 1 duplicate SaaS charge.',
      fields: [
        { label: 'Account', value: 'Chase Platinum Checking', page: 'Pg 1' },
        { label: 'Total Credits', value: '$64,200.00', page: 'Pg 1' },
        { label: 'Total Debits', value: '$38,910.00', page: 'Pg 1' },
        { label: 'Ending Balance', value: '$112,450.00', page: 'Pg 1' },
      ],
      lineItems: [
        { item: 'AWS Cloud Services (Monthly)', amount: '$1,840.00', flag: 'OK' },
        { item: 'Stripe Payout #8841', amount: '+$18,500.00', flag: 'OK' },
        { item: 'Duplicate Software Seat Charge', amount: '$499.00', flag: 'Possible Duplicate' },
      ],
    },
  },
};

export default function DocuMindDashboard() {
  const [view, setView] = useState<ViewId>('upload');
  const [session, setSession] = useState<Session>({ doc: null, messages: [], extracted: null, chatsUsed: 0 });
  const [isTyping, setIsTyping] = useState(false);
  const [isExtracting, setIsExtracting] = useState(false);
  const [inputVal, setInputVal] = useState('');
  const [dragOver, setDragOver] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [provider, setProvider] = useState<ProviderId>('gemini');
  const [preset, setPreset] = useState<PresetId>('invoice');
  const [userApiKey, setUserApiKey] = useState('');
  const [keyStatus, setKeyStatus] = useState<'idle' | 'verifying' | 'valid' | 'invalid'>('idle');
  const [keyError, setKeyError] = useState<string | null>(null);
  const [copiedJson, setCopiedJson] = useState(false);

  const chatEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      const savedKey = localStorage.getItem(API_KEY_STORAGE);
      if (savedKey) {
        setUserApiKey(savedKey);
        setKeyStatus('valid');
      }
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed: Session = JSON.parse(saved);
        setSession(parsed);
        if (parsed.doc) {
          setPreset(parsed.doc.preset || 'invoice');
          setView('workspace');
        }
      }
    } catch {
      // ignore
    }
  }, []);

  const handleApiKeyChange = (val: string) => {
    setUserApiKey(val);
    setKeyStatus('idle');
    setKeyError(null);
    setUploadError(null);
    try {
      localStorage.setItem(API_KEY_STORAGE, val);
    } catch {
      // ignore
    }
  };

  const verifyApiKey = async () => {
    const trimmed = userApiKey.trim();
    if (!trimmed) {
      setKeyStatus('invalid');
      setKeyError('Please enter an API key first.');
      return;
    }
    setKeyStatus('verifying');
    setKeyError(null);
    try {
      const res = await fetch('/api/documind/verify-key', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ apiKey: trimmed, provider }),
      });
      const data = await res.json();
      if (res.ok && data.valid) {
        setKeyStatus('valid');
        setKeyError(null);
        setUploadError(null);
      } else {
        setKeyStatus('invalid');
        setKeyError(data.error || 'Invalid API key — declined.');
      }
    } catch {
      setKeyStatus('invalid');
      setKeyError('Network error verifying key.');
    }
  };

  const saveSession = useCallback((s: Session) => {
    try {
      const safeDoc = s.doc ? { ...s.doc, fileBase64: undefined } : null;
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...s, doc: safeDoc }));
    } catch {
      // ignore quota errors
    }
    setSession(s);
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [session.messages, isTyping]);

  const isUnlimited = session.doc ? !session.doc.isSample : false;
  const chatsLeft = isUnlimited ? Infinity : MAX_SAMPLE_CHATS - session.chatsUsed;
  const chatPct = isUnlimited ? 100 : (session.chatsUsed / MAX_SAMPLE_CHATS) * 100;

  const resetSession = () => {
    localStorage.removeItem(STORAGE_KEY);
    setSession({ doc: null, messages: [], extracted: null, chatsUsed: 0 });
    setUploadError(null);
    setView('upload');
  };

  const runStructuredExtraction = async (doc: LockedDocument, currentMessages: Message[]) => {
    setIsExtracting(true);
    try {
      const res = await fetch('/api/documind/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: `Extract all key fields, totals, dates, and line items for this ${doc.preset} document.`,
          fileName: doc.name,
          mimeType: doc.mimeType,
          fileBase64: doc.fileBase64,
          textContent: doc.textContent,
          apiKey: userApiKey.trim(),
          provider,
          mode: 'extract',
          preset: doc.preset,
        }),
      });
      const data = await res.json();
      if (res.ok && data.reply) {
        const cleaned = data.reply.replace(/```json|```/g, '').trim();
        const parsed: ExtractedData = JSON.parse(cleaned);
        saveSession({ doc, messages: currentMessages, extracted: parsed, chatsUsed: 0 });
      }
    } catch {
      // Keep workspace usable even if JSON parse fails
    } finally {
      setIsExtracting(false);
    }
  };

  const loadSample = (targetPreset: PresetId = preset) => {
    setUploadError(null);
    const sample = SAMPLES[targetPreset];
    const doc: LockedDocument = {
      id: `sample_${targetPreset}_2026`,
      name: sample.docName,
      size: sample.size,
      mimeType: 'application/pdf',
      uploadedAt: Date.now(),
      isSample: true,
      preset: targetPreset,
    };

    const welcome: Message = {
      id: `w_${Date.now()}`,
      role: 'ai',
      content: sample.welcome,
      citations: [{ page: 1 }, { page: 3 }],
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setPreset(targetPreset);
    saveSession({ doc, messages: [welcome], extracted: sample.extracted, chatsUsed: 0 });
    setView('workspace');
  };

  const processFile = async (file: File) => {
    if (session.doc || uploading) return;
    if (keyStatus !== 'valid') {
      setUploadError('Please verify a valid Gemini or OpenAI API key above before uploading.');
      return;
    }
    if (file.size > 2.5 * 1024 * 1024) {
      setUploadError('Free browser demo supports files up to 2.5 MB. For 1,000+ PDFs or large files, use our Business Batch Pipeline.');
      return;
    }

    setUploading(true);
    setUploadError(null);

    try {
      const isText = /\.(txt|md|csv|json)$/i.test(file.name) || file.type.startsWith('text/');
      let fileBase64: string | undefined;
      let textContent: string | undefined;

      if (isText) {
        textContent = await file.text();
      } else {
        const buffer = await file.arrayBuffer();
        const bytes = new Uint8Array(buffer);
        let binary = '';
        for (let i = 0; i < bytes.byteLength; i++) {
          binary += String.fromCharCode(bytes[i]);
        }
        fileBase64 = btoa(binary);
      }

      const doc: LockedDocument = {
        id: `doc_${Date.now()}`,
        name: file.name,
        size: `${Math.max(1, Math.round(file.size / 1024))} KB`,
        mimeType: file.type || 'application/pdf',
        fileBase64,
        textContent,
        uploadedAt: Date.now(),
        isSample: false,
        preset,
      };

      const welcome: Message = {
        id: `w_${Date.now()}`,
        role: 'ai',
        content: `Loaded **${doc.name}** (${doc.size}) in **${PRESETS.find((p) => p.id === preset)?.label}** mode. Extracting structured fields on the left...`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      saveSession({ doc, messages: [welcome], extracted: null, chatsUsed: 0 });
      setView('workspace');
      setUploading(false);
      await runStructuredExtraction(doc, [welcome]);
    } catch {
      setUploadError('Could not read file. Please try a PDF, CSV, TXT, or Markdown file.');
      setUploading(false);
    }
  };

  const sendMessage = async (overrideText?: string) => {
    const q = (overrideText ?? inputVal).trim();
    if (!q || !session.doc || isTyping) return;
    if (!isUnlimited && session.chatsUsed >= MAX_SAMPLE_CHATS) {
      setShowUpgradeModal(true);
      return;
    }

    const uMsg: Message = {
      id: `u_${Date.now()}`,
      role: 'user',
      content: q,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const newChats = session.chatsUsed + 1;
    const updatedMessages = [...session.messages, uMsg];
    saveSession({ ...session, messages: updatedMessages, chatsUsed: newChats });
    if (!overrideText) setInputVal('');
    setIsTyping(true);

    let replyText = '';
    let citations: Citation[] = [];

    if (session.doc.isSample) {
      await new Promise((r) => setTimeout(r, 350));
      const lower = q.toLowerCase();
      if (lower.includes('surcharge') || lower.includes('flag') || lower.includes('duplicate')) {
        replyText =
          'Audit Complete — 1 Exception Found: Fuel Surcharge (Line #3) is billed at 11.5% ($1,120.00), exceeding your Master Agreement cap of 8%. No duplicate SKUs detected.';
        citations = [{ page: 3 }, { page: 4 }];
      } else {
        replyText =
          'Vendor: Apex Logistics LLC | Invoice #: INV-2026-0842 | Total: $14,850.00 USD | Due: Jan 15, 2027 | Confidence: 99.4%.';
        citations = [{ page: 1 }];
      }
    } else {
      try {
        const res = await fetch('/api/documind/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            question: q,
            fileName: session.doc.name,
            mimeType: session.doc.mimeType,
            fileBase64: session.doc.fileBase64,
            textContent: session.doc.textContent,
            apiKey: userApiKey.trim(),
            provider,
            mode: 'qa',
            preset: session.doc.preset,
          }),
        });

        const data = await res.json();
        replyText = res.ok ? data.reply : `Error: ${data.error || 'Could not process document.'}`;
      } catch {
        replyText = 'Network error reaching /api/documind/chat.';
      }
    }

    const aMsg: Message = {
      id: `a_${Date.now()}`,
      role: 'ai',
      content: replyText,
      citations,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    saveSession({ ...session, messages: [...updatedMessages, aMsg], chatsUsed: newChats });
    setIsTyping(false);

    if (!isUnlimited && newChats >= MAX_SAMPLE_CHATS) {
      setTimeout(() => setShowUpgradeModal(true), 500);
    }
  };

  const downloadCsv = () => {
    if (!session.extracted) return;
    const rows = [
      ['Type', 'Label / Item', 'Value / Amount', 'Note / Page'],
      ...session.extracted.fields.map((f) => ['Field', f.label, f.value, f.page || '']),
      ...session.extracted.lineItems.map((l) => ['LineItem', l.item, l.amount, l.flag]),
    ];
    const csv = rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${session.doc?.name || 'documind'}_extracted.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const copyJson = () => {
    if (!session.extracted) return;
    navigator.clipboard.writeText(JSON.stringify(session.extracted, null, 2));
    setCopiedJson(true);
    setTimeout(() => setCopiedJson(false), 2000);
  };

  const activePreset = PRESETS.find((p) => p.id === (session.doc?.preset || preset)) || PRESETS[0];

  return (
    <div className="flex h-screen bg-[#F7F8FC] font-sans text-slate-800">
      {/* ── SIDEBAR ── */}
      <aside className="w-60 bg-white border-r border-slate-200 hidden md:flex flex-col flex-shrink-0 z-10">
        <div className="h-14 px-5 border-b border-slate-100 flex items-center justify-between">
          <Link href="/documind" className="flex items-center gap-2 font-black text-base text-slate-900">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center text-white">
              <BrainCircuit size={16} />
            </div>
            DocFlow
          </Link>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 uppercase tracking-widest">
            BYOK
          </span>
        </div>

        <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-3 mb-2">
            Navigation
          </div>
          <button
            onClick={() => setView('upload')}
            className={`w-full min-h-[40px] flex items-center gap-2.5 px-3 rounded-xl text-sm font-medium transition-all ${view === 'upload' ? 'bg-violet-50 text-violet-700 font-semibold' : 'hover:bg-slate-50 text-slate-600'
              }`}
          >
            <UploadCloud size={17} /> New Upload
          </button>
          <button
            onClick={() => session.doc && setView('workspace')}
            disabled={!session.doc}
            className={`w-full min-h-[40px] flex items-center gap-2.5 px-3 rounded-xl text-sm font-medium transition-all ${view === 'workspace'
              ? 'bg-violet-50 text-violet-700 font-semibold'
              : !session.doc
                ? 'opacity-40 cursor-not-allowed text-slate-500'
                : 'hover:bg-slate-50 text-slate-600'
              }`}
          >
            <FileText size={17} /> Split Workspace
          </button>

          {session.doc && (
            <div className="mt-6 pt-5 border-t border-slate-100 px-1 space-y-3">
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 flex flex-col gap-1.5 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-violet-600" />
                <div className="flex items-center gap-1.5 text-violet-700 font-bold text-[10px] uppercase tracking-wider">
                  <Lock size={11} /> {session.doc.isSample ? 'Sample Demo' : 'Live AI'}
                </div>
                <div className="text-xs font-semibold text-slate-900 truncate">{session.doc.name}</div>
                <div className="text-[11px] text-slate-500">{session.doc.size}</div>
              </div>
              <button
                onClick={resetSession}
                className="w-full min-h-[36px] rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 flex items-center justify-center gap-1.5"
              >
                <RefreshCw size={12} /> Switch Document
              </button>
            </div>
          )}
        </div>

        <div className="p-4 border-t border-slate-100 bg-slate-50/70">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500">
              {isUnlimited ? 'BYOK Mode' : 'Sample Queries'}
            </span>
            <span className={`text-xs font-bold ${!isUnlimited && chatsLeft === 0 ? 'text-red-600' : 'text-violet-700'}`}>
              {isUnlimited ? 'Unlimited' : `${session.chatsUsed} / ${MAX_SAMPLE_CHATS}`}
            </span>
          </div>
          <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden mb-4">
            <div
              className={`h-full transition-all ${!isUnlimited && chatsLeft === 0 ? 'bg-red-500' : 'bg-violet-600'}`}
              style={{ width: `${Math.min(chatPct, 100)}%` }}
            />
          </div>
          <button
            onClick={() => setShowUpgradeModal(true)}
            className="w-full min-h-[38px] rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-all"
          >
            Managed Business Plan
          </button>
        </div>
      </aside>

      {/* ── MAIN AREA ── */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="h-14 px-6 bg-white/90 backdrop-blur-md border-b border-slate-200 flex items-center justify-between flex-shrink-0">
          <div className="font-semibold text-sm text-slate-900 flex items-center gap-2">
            {view === 'upload' ? 'Document Intelligence Setup' : `${activePreset.label} · ${session.doc?.name}`}
          </div>
          <div className="flex items-center gap-3">
            <select
              aria-label="Select AI Provider"
              value={provider}
              onChange={(e) => setProvider(e.target.value as ProviderId)}
              className="bg-white border border-slate-200 text-slate-700 text-xs font-medium rounded-lg px-3 py-1.5 outline-none"
            >
              <option value="gemini">Google Gemini (PDF + Text)</option>
              <option value="openai">OpenAI GPT-4o-mini (Text/CSV)</option>
            </select>
            <Link
              href="/documind/pricing"
              className="text-xs font-semibold text-violet-700 hover:underline inline-flex items-center gap-1"
            >
              Pricing <ArrowUpRight size={14} />
            </Link>
          </div>
        </header>

        {/* ── UPLOAD VIEW ── */}
        {view === 'upload' && (
          <div className="flex-1 flex flex-col items-center justify-start p-6 lg:p-10 overflow-y-auto gap-5">
            {/* Step 1: API Key Verification */}
            <div className="w-full max-w-4xl bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                  <KeyRound size={14} className="text-violet-600" />
                  Step 1: Verify Your {provider === 'gemini' ? 'Gemini' : 'OpenAI'} API Key
                </label>
                <span className="text-[11px] text-emerald-700 font-medium">
                  {keyStatus === 'valid' ? '✓ Key Verified' : 'Stored locally in your browser only'}
                </span>
              </div>
              <div className="flex gap-2">
                <input
                  type="password"
                  value={userApiKey}
                  onChange={(e) => handleApiKeyChange(e.target.value)}
                  placeholder={
                    provider === 'gemini'
                      ? 'Paste your free Gemini API key (aistudio.google.com)...'
                      : 'Paste your OpenAI API key (sk-...)...'
                  }
                  className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-violet-600 outline-none text-sm"
                />
                <button
                  type="button"
                  onClick={verifyApiKey}
                  disabled={keyStatus === 'verifying' || !userApiKey.trim()}
                  className="px-5 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 disabled:opacity-40 transition-colors"
                >
                  {keyStatus === 'verifying' ? 'Checking...' : keyStatus === 'valid' ? 'Verified ✓' : 'Verify Key'}
                </button>
              </div>
              {keyStatus === 'invalid' && keyError && (
                <p className="mt-2 text-xs font-semibold text-red-600">{keyError}</p>
              )}
            </div>

            {/* Step 2: Industry Preset */}
            <div className="w-full max-w-4xl grid sm:grid-cols-3 gap-3">
              {PRESETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPreset(p.id)}
                  className={`p-3.5 rounded-2xl border text-left transition-all ${preset === p.id
                    ? 'bg-violet-50 border-violet-500 shadow-sm'
                    : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                >
                  <div className="flex items-center gap-2 font-bold text-xs text-slate-900 mb-1">
                    <span className="text-violet-600">{p.icon}</span>
                    {p.label}
                  </div>
                  <p className="text-[11px] text-slate-500 leading-snug">{p.desc}</p>
                </button>
              ))}
            </div>

            {uploadError && (
              <div className="max-w-4xl w-full rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 text-xs text-amber-800 font-medium">
                {uploadError}
              </div>
            )}

            {/* Step 3: Dropzone */}
            <div
              className={`w-full max-w-4xl p-9 border-2 border-dashed rounded-3xl flex flex-col items-center justify-center text-center transition-all cursor-pointer ${dragOver
                ? 'border-violet-600 bg-violet-50/50'
                : 'border-slate-300 bg-white hover:border-violet-400 hover:bg-slate-50'
                }`}
              onDragOver={(e) => {
                e.preventDefault();
                if (!session.doc) setDragOver(true);
              }}
              onDragLeave={() => setDragOver(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragOver(false);
                if (!session.doc && e.dataTransfer.files[0]) processFile(e.dataTransfer.files[0]);
              }}
              onClick={() => {
                if (!session.doc) {
                  if (keyStatus !== 'valid') {
                    setUploadError('Please verify a valid Gemini or OpenAI API key above first to unlock Browse Files.');
                    return;
                  }
                  fileInputRef.current?.click();
                }
              }}
            >
              <input
                ref={fileInputRef}
                type="file"
                className="hidden"
                accept=".pdf,.txt,.md,.csv,.json"
                onChange={(e) => {
                  if (e.target.files?.[0]) processFile(e.target.files[0]);
                }}
              />

              {uploading ? (
                <div className="flex flex-col items-center gap-4">
                  <div className="w-10 h-10 rounded-full border-4 border-slate-200 border-t-violet-600 animate-spin" />
                  <p className="text-slate-600 font-medium text-sm">Loading document...</p>
                </div>
              ) : (
                <>
                  <div className="w-14 h-14 bg-violet-100 rounded-2xl flex items-center justify-center text-violet-700 mb-4">
                    <UploadCloud size={26} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-1.5">
                    Step 3: Drop a Business PDF, CSV, TXT, or Markdown
                  </h3>
                  <p className="text-slate-500 text-xs mb-6 max-w-md">
                    Up to 2.5 MB per file in browser demo. Need <strong>1,000+ PDFs/month</strong>?{' '}
                    <Link href="/documind/pricing" className="text-violet-600 font-semibold underline">
                      Use our Batch Pipeline
                    </Link>
                    .
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      disabled={keyStatus !== 'valid'}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (keyStatus !== 'valid') {
                          setUploadError('Please verify a valid Gemini or OpenAI API key above first to unlock Browse Files.');
                          return;
                        }
                        fileInputRef.current?.click();
                      }}
                      className={`px-6 py-2.5 font-bold text-sm rounded-xl transition-all ${keyStatus === 'valid'
                        ? 'bg-violet-600 text-white shadow-md hover:bg-indigo-600 cursor-pointer'
                        : 'bg-slate-200 text-slate-500 cursor-not-allowed'
                        }`}
                    >
                      {keyStatus === 'valid' ? 'Browse Files' : 'Verify API Key to Browse'}
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        loadSample(preset);
                      }}
                      className="px-6 py-2.5 bg-slate-900 text-white font-bold text-sm rounded-xl hover:bg-slate-800 transition-all inline-flex items-center gap-2"
                    >
                      <Sparkles size={15} /> Try {activePreset.label.split(' ')[0]} Sample (No Key)
                    </button>
                  </div>
                </>
              )}
            </div>

            {/* Bottom Capabilities Strip (fills wide screens cleanly) */}
            <div className="w-full max-w-4xl grid sm:grid-cols-3 gap-4 pt-2">
              {[
                {
                  title: '1. Structured Extraction',
                  desc: 'Pulls vendor names, totals, due dates, and line items into a clean table automatically.',
                },
                {
                  title: '2. Risk & Anomaly Flags',
                  desc: 'Highlights overcharges, duplicate SKUs, and contract renewal traps with page citations.',
                },
                {
                  title: '3. 1-Click CSV / JSON',
                  desc: 'Export extracted data straight to Excel, Xero, QuickBooks, or your internal ERP.',
                },
              ].map((card) => (
                <div key={card.title} className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
                  <div className="text-xs font-bold text-slate-900 mb-1">{card.title}</div>
                  <p className="text-xs text-slate-500 leading-relaxed">{card.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── SPLIT-SCREEN WORKSPACE ── */}
        {view === 'workspace' && session.doc && (
          <div className="flex-1 grid lg:grid-cols-12 min-h-0 overflow-hidden">
            {/* LEFT PANE: Structured Extraction + Export */}
            <div className="lg:col-span-5 bg-slate-50 border-r border-slate-200 p-5 overflow-y-auto space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-black text-slate-900 uppercase tracking-wider">
                  Extracted Data
                </h2>
                <div className="flex gap-2">
                  <button
                    type="button"
                    disabled={!session.extracted}
                    onClick={downloadCsv}
                    className="px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-bold inline-flex items-center gap-1.5 disabled:opacity-40"
                  >
                    <Download size={13} /> CSV
                  </button>
                  <button
                    type="button"
                    disabled={!session.extracted}
                    onClick={copyJson}
                    className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-700 text-xs font-bold inline-flex items-center gap-1.5 disabled:opacity-40"
                  >
                    <Copy size={13} /> {copiedJson ? 'Copied!' : 'JSON'}
                  </button>
                </div>
              </div>

              {isExtracting ? (
                <div className="bg-white border border-slate-200 rounded-2xl p-6 text-center text-xs text-slate-500">
                  Extracting structured fields &amp; line items...
                </div>
              ) : session.extracted ? (
                <>
                  <div className="bg-white border border-slate-200 rounded-2xl p-4 text-xs text-slate-700 leading-relaxed">
                    <div className="font-bold text-slate-900 mb-1">Executive Summary</div>
                    {session.extracted.summary}
                  </div>

                  <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
                    <div className="px-4 py-2.5 bg-slate-100/70 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      Key Fields
                    </div>
                    <div className="divide-y divide-slate-100">
                      {session.extracted.fields.map((f, i) => (
                        <div key={i} className="px-4 py-2.5 flex items-center justify-between text-xs">
                          <span className="text-slate-500">{f.label}</span>
                          <span className="font-bold text-slate-900">
                            {f.value}{' '}
                            {f.page && (
                              <span className="ml-1 text-[10px] bg-violet-100 text-violet-700 px-1.5 py-0.5 rounded">
                                {f.page}
                              </span>
                            )}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {session.extracted.lineItems.length > 0 && (
                    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
                      <div className="px-4 py-2.5 bg-slate-100/70 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        Line Items / Clauses
                      </div>
                      <div className="divide-y divide-slate-100">
                        {session.extracted.lineItems.map((l, i) => {
                          const isWarn = l.flag && l.flag.toLowerCase() !== 'ok';
                          return (
                            <div key={i} className="px-4 py-2.5 text-xs space-y-1">
                              <div className="flex justify-between font-semibold text-slate-900">
                                <span>{l.item}</span>
                                <span>{l.amount}</span>
                              </div>
                              <div className={`inline-flex items-center gap-1 text-[11px] font-semibold ${isWarn ? 'text-amber-700' : 'text-emerald-700'}`}>
                                {isWarn ? <AlertTriangle size={12} /> : <CheckCircle2 size={12} />} {l.flag}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <div className="bg-white border border-slate-200 rounded-2xl p-6 text-center text-xs text-slate-500">
                  Ask a question on the right or re-upload to extract structured fields.
                </div>
              )}
            </div>

            {/* RIGHT PANE: Cited Q&A */}
            <div className="lg:col-span-7 flex flex-col bg-white min-h-0">
              <div className="flex-1 overflow-y-auto p-6 space-y-5">
                {session.messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex gap-3 max-w-2xl ${msg.role === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
                  >
                    <div
                      className={`w-8 h-8 flex-shrink-0 rounded-full flex items-center justify-center ${msg.role === 'ai'
                        ? 'bg-violet-100 text-violet-700 border border-violet-200'
                        : 'bg-slate-100 text-slate-700 border border-slate-200'
                        }`}
                    >
                      {msg.role === 'ai' ? <BrainCircuit size={16} /> : <User size={16} />}
                    </div>
                    <div
                      className={`px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${msg.role === 'user'
                        ? 'bg-slate-900 text-white rounded-tr-sm'
                        : 'bg-slate-50 border border-slate-200 text-slate-800 rounded-tl-sm'
                        }`}
                    >
                      <div>{msg.content}</div>
                      {msg.citations && msg.citations.length > 0 && (
                        <div className="mt-2 pt-2 border-t border-slate-200/80 flex flex-wrap gap-1.5">
                          {msg.citations.map((c, idx) => (
                            <span
                              key={idx}
                              className="text-[11px] font-semibold bg-violet-100 text-violet-700 px-2 py-0.5 rounded"
                            >
                              {c.page ? `Page ${c.page}` : `Source ${idx + 1}`}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
                {isTyping && (
                  <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-violet-100 text-violet-700 border border-violet-200 flex items-center justify-center">
                      <BrainCircuit size={16} />
                    </div>
                    <div className="px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-500">
                      Analyzing document with {provider === 'gemini' ? 'Gemini' : 'OpenAI'}...
                    </div>
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>

              <div className="px-5 py-2 bg-slate-50 border-t border-slate-100 flex flex-wrap gap-2">
                {activePreset.prompts.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => sendMessage(prompt)}
                    className="text-xs font-medium px-3 py-1.5 rounded-full bg-white border border-slate-200 text-slate-700 hover:border-violet-400"
                  >
                    {prompt}
                  </button>
                ))}
              </div>

              <div className="p-4 bg-white border-t border-slate-200">
                <div className="flex gap-3">
                  <input
                    type="text"
                    value={inputVal}
                    onChange={(e) => setInputVal(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                    disabled={(!isUnlimited && chatsLeft <= 0) || isTyping}
                    placeholder="Ask for totals, line items, risks, or cited clauses..."
                    className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:bg-white focus:border-violet-600 outline-none disabled:opacity-50"
                  />
                  <button
                    onClick={() => sendMessage()}
                    disabled={!inputVal.trim() || (!isUnlimited && chatsLeft <= 0) || isTyping}
                    aria-label="Send message"
                    className="w-12 bg-violet-600 text-white rounded-xl flex items-center justify-center hover:bg-indigo-600 disabled:opacity-40 transition-colors"
                  >
                    <MessageSquare size={18} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* ── UPGRADE MODAL ── */}
      <AnimatePresence>
        {showUpgradeModal && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/45 backdrop-blur-sm"
            onClick={() => setShowUpgradeModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl border border-slate-200 relative text-left"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                aria-label="Close modal"
                onClick={() => setShowUpgradeModal(false)}
                className="absolute top-5 right-5 text-slate-400 hover:text-slate-700"
              >
                ✕
              </button>

              <div className="text-xs font-bold uppercase tracking-widest text-violet-600 mb-2">
                Moh-AI DocFlow Business
              </div>
              <h2 className="text-2xl font-black text-slate-900 mb-2">Done-For-You AI Document Pipelines</h2>
              <p className="text-slate-600 text-sm mb-6 leading-relaxed">
                No API keys needed—get 10,000 pages/month, custom invoice/contract schemas, and direct Xero/QuickBooks sync.
              </p>

              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 mb-6">
                <div className="flex items-baseline gap-1.5 mb-4">
                  <span className="text-3xl font-black text-slate-900">$499</span>
                  <span className="text-slate-500 text-sm">/ month</span>
                </div>
                <ul className="space-y-2.5 text-sm text-slate-700">
                  <li className="flex gap-2.5 items-center">
                    <CheckCircle2 size={16} className="text-emerald-600 flex-shrink-0" /> 10,000 pages / month
                  </li>
                  <li className="flex gap-2.5 items-center">
                    <CheckCircle2 size={16} className="text-emerald-600 flex-shrink-0" /> Custom JSON / CSV / ERP Sync
                  </li>
                  <li className="flex gap-2.5 items-center">
                    <CheckCircle2 size={16} className="text-emerald-600 flex-shrink-0" /> 10 team seats + priority support
                  </li>
                </ul>
              </div>

              <CheckoutButton
                planName="Business"
                priceLabel="$499/mo"
                inrAmount={42499}
                checkoutUrl={process.env.NEXT_PUBLIC_STRIPE_BUSINESS_URL}
                highlighted
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
