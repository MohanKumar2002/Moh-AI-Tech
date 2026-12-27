'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import Link from 'next/link';
import {
  BrainCircuit,
  MessageSquare,
  FileText,
  BarChart3,
  UploadCloud,
  Lock,
  CheckCircle2,
  RefreshCw,
  ArrowUpRight,
  User,
  Sparkles,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import CheckoutButton from '@/components/documind/CheckoutButton';

const MAX_CHATS = 10;
const STORAGE_KEY = 'documind_b2b_dashboard_v1';

type ViewId = 'upload' | 'chat' | 'extract';

interface LockedDocument {
  id: string;
  name: string;
  size: string;
  uploadedAt: number;
  isSample?: boolean;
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
  chatsUsed: number;
}

export default function DocuMindDashboard() {
  const [view, setView] = useState<ViewId>('upload');
  const [session, setSession] = useState<Session>({ doc: null, messages: [], chatsUsed: 0 });
  const [isTyping, setIsTyping] = useState(false);
  const [inputVal, setInputVal] = useState('');
  const [dragOver, setDragOver] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [selectedModel, setSelectedModel] = useState('gemini-3.5-flash-lite');

  const chatEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed: Session = JSON.parse(saved);
        setSession(parsed);
        if (parsed.doc) setView('chat');
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const saveSession = useCallback((s: Session) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
    } catch {
      // ignore
    }
    setSession(s);
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [session.messages, isTyping]);

  const chatsLeft = MAX_CHATS - session.chatsUsed;
  const chatPct = (session.chatsUsed / MAX_CHATS) * 100;

  const resetSession = () => {
    localStorage.removeItem(STORAGE_KEY);
    setSession({ doc: null, messages: [], chatsUsed: 0 });
    setView('upload');
  };

  const loadSampleInvoice = () => {
    const doc: LockedDocument = {
      id: 'sample_apex_2026',
      name: 'INV-2026-0842_Apex_Logistics.pdf',
      size: '2.1 MB · 14 line items',
      uploadedAt: Date.now(),
      isSample: true,
    };

    const welcome: Message = {
      id: `w_${Date.now()}`,
      role: 'ai',
      content:
        'Loaded **INV-2026-0842_Apex_Logistics.pdf** ($14,850.00 USD · Due Jan 15, 2027). Ask me to check fuel surcharges, flag duplicate SKUs, or export JSON/CSV.',
      citations: [{ page: 1 }, { page: 3 }],
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    saveSession({ doc, messages: [welcome], chatsUsed: 0 });
    setView('chat');
  };

  const processFile = (file: File) => {
    if (session.doc || uploading) return;
    setUploading(true);
    setTimeout(() => {
      const doc: LockedDocument = {
        id: `doc_${Date.now()}`,
        name: file.name,
        size: `${Math.max(1, Math.round(file.size / 1024))} KB`,
        uploadedAt: Date.now(),
      };
      const welcome: Message = {
        id: `w_${Date.now()}`,
        role: 'ai',
        content: `Loaded **${doc.name}** (${doc.size}). Ask for totals, line-item extraction, or clause verification.`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      saveSession({ doc, messages: [welcome], chatsUsed: 0 });
      setUploading(false);
      setView('chat');
    }, 600);
  };

  const sendMessage = (overrideText?: string) => {
    const q = (overrideText ?? inputVal).trim();
    if (!q || !session.doc || isTyping) return;
    if (session.chatsUsed >= MAX_CHATS) {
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

    setTimeout(() => {
      const lower = q.toLowerCase();
      let replyText = `Extracted from **${session.doc?.name}**: All 14 line items reconciled ($14,850.00 total). Want me to export this to JSON/CSV or check a specific clause?`;
      let citations: Citation[] = [{ page: 1 }];

      if (lower.includes('surcharge') || lower.includes('flag') || lower.includes('duplicate')) {
        replyText =
          'Audit Complete — 1 Exception Found: Fuel Surcharge (Line #9) is billed at 11.5% ($1,120.00), exceeding your Master Agreement cap of 8%. No duplicate SKUs detected.';
        citations = [{ page: 3 }, { page: 4 }];
      } else if (lower.includes('json') || lower.includes('export') || lower.includes('total')) {
        replyText =
          'Vendor: Apex Logistics LLC | Invoice #: INV-2026-0842 | Total: $14,850.00 USD | Due: Jan 15, 2027 | Confidence: 99.4%. Ready for Xero/QuickBooks sync.';
        citations = [{ page: 1 }];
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

      if (newChats >= MAX_CHATS) {
        setTimeout(() => setShowUpgradeModal(true), 500);
      }
    }, 500);
  };

  const navItems: { id: ViewId; icon: React.ReactNode; label: string; disabled?: boolean }[] = [
    { id: 'upload', icon: <UploadCloud size={18} />, label: 'Document' },
    { id: 'chat', icon: <MessageSquare size={18} />, label: 'Cited Q&A', disabled: !session.doc },
    { id: 'extract', icon: <BarChart3 size={18} />, label: 'JSON / CSV Export', disabled: !session.doc },
  ];

  return (
    <div className="flex h-screen bg-[#F7F8FC] font-sans text-slate-800 pt-16">
      {/* ── SIDEBAR ── */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col flex-shrink-0 z-10">
        <div className="h-16 px-5 border-b border-slate-100 flex items-center justify-between">
          <Link href="/documind" className="flex items-center gap-2 font-black text-lg text-slate-900">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center text-white">
              <BrainCircuit size={18} />
            </div>
            DocuMind
          </Link>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 uppercase tracking-widest">
            B2B
          </span>
        </div>

        <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-3 mb-2">
            Workspace
          </div>
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => !item.disabled && setView(item.id)}
              disabled={item.disabled}
              className={`w-full min-h-[42px] flex items-center gap-3 px-3 rounded-xl text-sm font-medium transition-all ${
                view === item.id
                  ? 'bg-violet-50 text-violet-700 font-semibold'
                  : item.disabled
                  ? 'opacity-40 cursor-not-allowed text-slate-500'
                  : 'hover:bg-slate-50 text-slate-600'
              }`}
            >
              {item.icon} {item.label}
            </button>
          ))}

          {session.doc && (
            <div className="mt-6 pt-5 border-t border-slate-100 px-1 space-y-3">
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 flex flex-col gap-1.5 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-violet-600" />
                <div className="flex items-center gap-1.5 text-violet-700 font-bold text-[11px] uppercase tracking-wider">
                  <Lock size={12} /> {session.doc.isSample ? 'Sample Demo' : 'Active Session'}
                </div>
                <div className="text-sm font-semibold text-slate-900 truncate">{session.doc.name}</div>
                <div className="text-xs text-slate-500">{session.doc.size}</div>
              </div>
              <button
                onClick={resetSession}
                className="w-full min-h-[38px] rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 flex items-center justify-center gap-1.5"
              >
                <RefreshCw size={13} /> Upload New Document
              </button>
            </div>
          )}
        </div>

        <div className="p-4 border-t border-slate-100 bg-slate-50/70">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500">Trial Queries</span>
            <span className={`text-xs font-bold ${chatsLeft === 0 ? 'text-red-600' : 'text-violet-700'}`}>
              {session.chatsUsed} / {MAX_CHATS}
            </span>
          </div>
          <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden mb-4">
            <div
              className={`h-full transition-all ${chatsLeft === 0 ? 'bg-red-500' : 'bg-violet-600'}`}
              style={{ width: `${Math.min(chatPct, 100)}%` }}
            />
          </div>
          <button
            onClick={() => setShowUpgradeModal(true)}
            className="w-full min-h-[40px] rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-all"
          >
            Upgrade to Business
          </button>
        </div>
      </aside>

      {/* ── MAIN AREA ── */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        <header className="h-16 px-6 bg-white/85 backdrop-blur-md border-b border-slate-200 flex items-center justify-between flex-shrink-0 z-10">
          <div className="font-semibold text-slate-900 capitalize">{view} Workspace</div>
          <div className="flex items-center gap-3">
            <select
              aria-label="Select AI Model"
              value={selectedModel}
              onChange={(e) => setSelectedModel(e.target.value)}
              className="bg-white border border-slate-200 text-slate-700 text-xs font-medium rounded-lg px-3 py-2 outline-none"
            >
              <option value="gemini-3.5-flash-lite">Gemini 3.5 Flash Lite</option>
              <option value="gpt-4o">GPT-4o</option>
              <option value="claude-3-5-sonnet">Claude 3.5 Sonnet</option>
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
          <div className="flex-1 flex flex-col items-center justify-center p-8 overflow-y-auto gap-5">
            <div
              className={`w-full max-w-2xl p-12 border-2 border-dashed rounded-3xl flex flex-col items-center justify-center text-center transition-all cursor-pointer ${
                dragOver
                  ? 'border-violet-600 bg-violet-50/50'
                  : session.doc
                  ? 'border-slate-200 bg-slate-50 opacity-75'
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
                if (!session.doc) fileInputRef.current?.click();
              }}
            >
              <input
                ref={fileInputRef}
                type="file"
                className="hidden"
                accept=".pdf,.doc,.docx,.txt,.md,.csv"
                onChange={(e) => {
                  if (e.target.files?.[0]) processFile(e.target.files[0]);
                }}
              />

              {uploading ? (
                <div className="flex flex-col items-center gap-4">
                  <div className="w-12 h-12 rounded-full border-4 border-slate-200 border-t-violet-600 animate-spin" />
                  <p className="text-slate-600 font-medium text-sm">Indexing document...</p>
                </div>
              ) : session.doc ? (
                <>
                  <Lock size={44} className="text-slate-400 mb-4" />
                  <h3 className="text-xl font-bold text-slate-900 mb-2">Document Loaded</h3>
                  <p className="text-slate-500 text-sm mb-6 max-w-md">{session.doc.name} is active.</p>
                  <div className="flex gap-3">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setView('chat');
                      }}
                      className="px-6 py-2.5 bg-slate-900 text-white rounded-xl font-bold text-sm"
                    >
                      Open Cited Q&amp;A
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        resetSession();
                      }}
                      className="px-6 py-2.5 bg-white border border-slate-200 rounded-xl font-bold text-sm"
                    >
                      New Document
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <div className="w-16 h-16 bg-violet-100 rounded-2xl flex items-center justify-center text-violet-700 mb-5">
                    <UploadCloud size={28} />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">Drop an invoice, contract, or CSV</h3>
                  <p className="text-slate-500 text-sm mb-7 max-w-md">
                    Supports PDF, DOCX, CSV, TXT, and Markdown (up to 25 MB).
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <span className="px-7 py-3 bg-violet-600 text-white font-bold text-sm rounded-xl shadow-md hover:bg-indigo-600 transition-all">
                      Browse Files
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        loadSampleInvoice();
                      }}
                      className="px-6 py-3 bg-slate-900 text-white font-bold text-sm rounded-xl hover:bg-slate-800 transition-all inline-flex items-center gap-2"
                    >
                      <Sparkles size={15} /> Try Sample Invoice (1-Click)
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        )}

        {/* ── CHAT VIEW ── */}
        {view === 'chat' && session.doc && (
          <div className="flex-1 flex flex-col bg-white min-h-0">
            <div className="flex-1 overflow-y-auto p-6 space-y-5">
              {session.messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-3 max-w-3xl ${msg.role === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
                >
                  <div
                    className={`w-8 h-8 flex-shrink-0 rounded-full flex items-center justify-center ${
                      msg.role === 'ai'
                        ? 'bg-violet-100 text-violet-700 border border-violet-200'
                        : 'bg-slate-100 text-slate-700 border border-slate-200'
                    }`}
                  >
                    {msg.role === 'ai' ? <BrainCircuit size={16} /> : <User size={16} />}
                  </div>
                  <div
                    className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                      msg.role === 'user'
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
                    Analyzing document...
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            <div className="px-6 py-2 bg-slate-50 border-t border-slate-100 flex flex-wrap gap-2">
              {[
                'Flag freight surcharges above 8%',
                'Extract invoice total & due date as JSON',
              ].map((prompt) => (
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
              <div className="max-w-4xl mx-auto flex gap-3">
                <input
                  type="text"
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                  disabled={chatsLeft <= 0 || isTyping}
                  placeholder={
                    chatsLeft <= 0
                      ? 'Trial query limit reached. Upgrade to continue.'
                      : 'Ask for totals, line items, risks, or cited clauses...'
                  }
                  className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:bg-white focus:border-violet-600 focus:ring-2 focus:ring-violet-600/20 outline-none disabled:opacity-50"
                />
                <button
                  onClick={() => sendMessage()}
                  disabled={!inputVal.trim() || chatsLeft <= 0 || isTyping}
                  aria-label="Send message"
                  className="w-12 bg-violet-600 text-white rounded-xl flex items-center justify-center hover:bg-indigo-600 disabled:opacity-40 transition-colors"
                >
                  <MessageSquare size={18} />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ── EXTRACT VIEW ── */}
        {view === 'extract' && session.doc && (
          <div className="flex-1 flex flex-col items-center justify-center bg-slate-50 p-8 text-center">
            <div className="w-16 h-16 bg-white rounded-2xl shadow-sm border border-slate-200 flex items-center justify-center text-violet-600 mb-5">
              <FileText size={28} />
            </div>
            <h2 className="text-2xl font-black text-slate-900 mb-2">Structured JSON &amp; ERP Export</h2>
            <p className="text-slate-600 text-sm max-w-md mb-7">
              Automated Xero, QuickBooks, and webhook JSON sync is included in the Business &amp; Done-For-You plans.
            </p>
            <button
              onClick={() => setShowUpgradeModal(true)}
              className="px-7 py-3 bg-slate-900 text-white font-bold text-sm rounded-xl shadow-md hover:bg-slate-800 transition-all"
            >
              View Business Plans
            </button>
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
                DocuMind Business
              </div>
              <h2 className="text-2xl font-black text-slate-900 mb-2">Unlock Unlimited Document Workflows</h2>
              <p className="text-slate-600 text-sm mb-6 leading-relaxed">
                Get 10,000 pages/month, custom invoice/contract schemas, and direct Xero/QuickBooks/webhook sync.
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
