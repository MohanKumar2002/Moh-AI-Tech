import { NextRequest, NextResponse } from 'next/server';
import { checkRateLimit, getClientIp } from '@/lib/rate-limit';

const QA_SYSTEM_PROMPT = `You are Moh-AI DocFlow, an enterprise B2B document intelligence assistant by Moh-AI Tech.
GUARDRAIL: You ONLY process business, financial, legal, tax, or operational documents (invoices, contracts, bank statements, POs, reports, CSVs).
If the user uploads an unrelated document (e.g., novels, textbooks, fiction, memes) or asks off-topic general chat questions, politely decline and state that Moh-AI DocFlow is strictly for business document intelligence.
Analyze valid business documents accurately, extract totals/dates/risks, and always cite page numbers or section names.`;

const EXTRACT_SYSTEM_PROMPT = `You are Moh-AI DocFlow's structured extraction engine for business documents ONLY (invoices, contracts, statements, reports, CSVs).
If the document is non-business (e.g. a novel or textbook), return: {"summary":"Declined: Non-business document.","fields":[],"lineItems":[]}.
Otherwise extract key fields and line items and return ONLY valid JSON (no markdown fences) matching this exact schema:
{
  "summary": "1-sentence executive summary",
  "fields": [
    { "label": "Field Name", "value": "Extracted Value", "page": "Pg 1" }
  ],
  "lineItems": [
    { "item": "Line item or clause description", "amount": "$0.00 or N/A", "flag": "OK or Warning note" }
  ]
}`;

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req);
    const rl = checkRateLimit(ip, { limit: 30, windowMs: 60_000, identifier: 'documind-chat' });
    if (!rl.success) {
      return NextResponse.json({ error: 'Rate limit exceeded. Please wait a minute.' }, { status: 429 });
    }

    const body = await req.json();
    const {
      question,
      fileName,
      mimeType,
      fileBase64,
      textContent,
      apiKey,
      provider = 'gemini',
      mode = 'qa',
      preset = 'invoice',
    } = body;

    if (!question?.trim()) {
      return NextResponse.json({ error: 'Question is required.' }, { status: 400 });
    }

    const activeKey = (apiKey || '').trim();
    if (!activeKey) {
      return NextResponse.json(
        { error: 'A valid user-supplied Gemini or OpenAI API key is required.' },
        { status: 400 }
      );
    }

    const systemPrompt =
      mode === 'extract'
        ? `${EXTRACT_SYSTEM_PROMPT}\nFocus preset: ${preset.toUpperCase()}.`
        : `${QA_SYSTEM_PROMPT}\nActive focus preset: ${preset}.`;

    if (provider === 'openai') {
      const contentText = textContent
        ? `Document (${fileName}):\n${textContent.slice(0, 40000)}\n\nTask: ${question}`
        : `Document (${fileName}) is binary/PDF. Switch provider to Gemini for native PDF reading, or upload TXT/CSV.\n\nTask: ${question}`;

      const res = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${activeKey}`,
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: contentText },
          ],
        }),
      });

      if (!res.ok) {
        const errText = await res.text();
        return NextResponse.json({ error: `OpenAI error (${res.status}): ${errText}` }, { status: res.status });
      }
      const data = await res.json();
      const rawReply = data.choices?.[0]?.message?.content || '';
      return NextResponse.json({ reply: rawReply, model: 'gpt-4o-mini' });
    }

    // Gemini (supports native PDF via inlineData + text files)
    const parts: Array<Record<string, unknown>> = [];
    if (fileBase64 && mimeType) {
      parts.push({
        inlineData: {
          mimeType,
          data: fileBase64,
        },
      });
    } else if (textContent) {
      parts.push({ text: `Document (${fileName}):\n${textContent.slice(0, 80000)}` });
    }
    parts.push({ text: `Task: ${question}` });

    const models = ['gemini-3.5-flash-lite', 'gemini-2.0-flash'];
    let lastError = '';

    for (const model of models) {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${activeKey}`;
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents: [{ role: 'user', parts }],
        }),
      });

      if (res.ok) {
        const data = await res.json();
        const reply = data.candidates?.[0]?.content?.parts?.[0]?.text || 'No response returned.';
        return NextResponse.json({ reply, model });
      }

      lastError = await res.text();
      if (res.status !== 503 && res.status !== 404 && res.status !== 429) {
        return NextResponse.json({ error: `Gemini error (${res.status}): ${lastError}` }, { status: res.status });
      }
    }

    return NextResponse.json({ error: `All Gemini models busy or unavailable: ${lastError}` }, { status: 503 });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unexpected server error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
