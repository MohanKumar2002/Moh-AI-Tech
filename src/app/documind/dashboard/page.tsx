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
  KeyRound,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import CheckoutButton from '@/components/documind/CheckoutButton';

const MAX_SAMPLE_CHATS = 15;
const STORAGE_KEY = 'documind_b2b_byok_v1';
const API_KEY_STORAGE = 'documind_user_api_key';

type ViewId = 'upload' | 'chat' | 'extract';
type ProviderId = 'gemini' | 'openai';

interface LockedDocument {
  id: string;
  name: string;
  size: string;
  mimeType: string;
  fileBase64?: string;
  textContent?: string;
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
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [provider, setProvider] = useState<ProviderId>('gemini');
  const [userApiKey, setUserApiKey] = useState('');
  const [keyStatus, setKeyStatus] = useState<'idle' | 'verifying' | 'valid' | 'invalid'>('idle');
  const [keyError, setKeyError] = useState<string | null>(null);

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
        if (parsed.doc) setView('chat');
      }
    } catch {
      // ignore storage errors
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
      localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
    } catch {
      // ignore quota limits for large base64 files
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
    setSession({ doc: null, messages: [], chatsUsed: 0 });
    setUploadError(null);
    setView('upload');
  };

  const loadSampleInvoice = () => {
    setUploadError(null);
    const doc: LockedDocument = {
      id: 'sample_apex_2026',
      name: 'INV-2026-0842_Apex_Logistics.pdf',
      size: '2.1 MB · 14 line items',
      mimeType: 'application/pdf',
      uploadedAt: Date.now(),
      isSample: true,
    };

    const welcome: Message = {
      id: `w_${Date.now()}`,
      role: 'ai',
      content:
        'Loaded **INV-2026-0842_Apex_Logistics.pdf** ($14,850.00 USD · Due Jan 15, 2027) in Sample Demo Mode. Click a prompt chip below or upload your own file with your API key.',
      citations: [{ page: 1 }, { page: 3 }],
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    saveSession({ doc, messages: [welcome], chatsUsed: 0 });
    setView('chat');
  };

  const processFile = async (file: File) => {
    if (session.doc || uploading) return;
    if (keyStatus !== 'valid') {
      setUploadError('Please verify a valid Gemini or OpenAI API key above before uploading.');
      return;
    }
    if (file.size > 4 * 1024 * 1024) {
      setUploadError('File too large for browser upload (max 4 MB).');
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
      };

      const welcome: Message = {
        id: `w_${Date.now()}`,
        role: 'ai',
        content: `Loaded **${doc.name}** (${doc.size}) with your ${provider === 'gemini' ? 'Gemini' : 'OpenAI'} key. Ask any question to extract data or verify clauses.`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      saveSession({ doc, messages: [welcome], chatsUsed: 0 });
      setView('chat');
    } catch {
      setUploadError('Could not read file. Please try a PDF, CSV, TXT, or Markdown file.');
    } finally {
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
      await new Promise((r) => setTimeout(r, 400));
      const lower = q.toLowerCase();
      if (lower.includes('surcharge') || lower.includes('flag') || lower.includes('duplicate')) {
        replyText =
          'Audit Complete — 1 Exception Found: Fuel Surcharge (Line #9) is billed at 11.5% ($1,120.00), exceeding your Master Agreement cap of 8%. No duplicate SKUs detected.';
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
          }),
        });

        const data = await res.json();
        if (res.ok) {
          replyText = data.reply;
        } else {
          replyText = `Error: ${data.error || 'Could not process document.'}`;
        }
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
            BYOK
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
                  <Lock size={12} /> {session.doc.isSample ? 'Sample Demo' : 'Live AI'}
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
            <span className="text-xs font-semibold text-slate-500">
              {isUnlimited ? 'BYOK Mode' : 'Sample Queries'}
            </span>
            <span className={`text-xs font-bold ${!isUnlimited && chatsLeft === 0 ? 'text-red-600' : 'text-violet-700'}`}>
              {isUnlimited ? 'Unlimited' : `${session.chatsUsed} / ${MAX_SAMPLE_CHATS}`}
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
            Managed Business Plan
          </button>
        </div>
      </aside>

      {/* ── MAIN AREA ── */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        <header className="h-16 px-6 bg-white/85 backdrop-blur-md border-b border-slate-200 flex items-center justify-between flex-shrink-0 z-10">
          <div className="font-semibold text-slate-900 capitalize">{view} Workspace</div>
          <div className="flex items-center gap-3">
            <select
              aria-label="Select AI Provider"
              value={provider}
              onChange={(e) => setProvider(e.target.value as ProviderId)}
              className="bg-white border border-slate-200 text-slate-700 text-xs font-medium rounded-lg px-3 py-2 outline-none"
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
          <div className="flex-1 flex flex-col items-center justify-center p-6 sm:p-8 overflow-y-auto gap-5">
            {/* BYOK API Key Card */}
            <div className="w-full max-w-2xl bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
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
                  className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-violet-600 focus:ring-2 focus:ring-violet-600/20 outline-none text-sm"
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

            {uploadError && (
              <div className="max-w-2xl w-full rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 text-xs text-amber-800 font-medium">
                {uploadError}
              </div>
            )}

            <div
              className={`w-full max-w-2xl p-10 sm:p-12 border-2 border-dashed rounded-3xl flex flex-col items-center justify-center text-center transition-all cursor-pointer ${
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
                  <div className="w-12 h-12 rounded-full border-4 border-slate-200 border-t-violet-600 animate-spin" />
                  <p className="text-slate-600 font-medium text-sm">Loading document...</p>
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
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">
                    Step 2: Drop a PDF, CSV, TXT, or Markdown
                  </h3>
                  <p className="text-slate-500 text-sm mb-7 max-w-md">
                    Uses your own API key for real AI extraction (up to 4 MB), or try the 1-click sample below.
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
                      className={`px-7 py-3 font-bold text-sm rounded-xl transition-all ${
                        keyStatus === 'valid'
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
                        loadSampleInvoice();
                      }}
                      className="px-6 py-3 bg-slate-900 text-white font-bold text-sm rounded-xl hover:bg-slate-800 transition-all inline-flex items-center gap-2"
                    >
                      <Sparkles size={15} /> Try Sample Invoice (No Key Needed)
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
                    className={`px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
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
                    Analyzing document with {provider === 'gemini' ? 'Gemini' : 'OpenAI'}...
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            <div className="px-6 py-2 bg-slate-50 border-t border-slate-100 flex flex-wrap gap-2">
              {[
                'Summarize key totals, dates, and action items',
                'Flag any risks, surcharges, or anomalies',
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
                      ? 'Session query limit reached. Upgrade for unlimited.'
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
