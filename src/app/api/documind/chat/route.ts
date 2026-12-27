import { NextRequest, NextResponse } from 'next/server';

const SYSTEM_PROMPT = `You are DocuMind AI, an enterprise B2B document intelligence assistant by Moh-AI Tech.
Analyze the provided document accurately. Extract totals, dates, vendors, line items, risks, or clauses clearly.
Always cite page numbers or section names when visible in the document. Be concise, accurate, and structured.`;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      question,
      fileName,
      mimeType,
      fileBase64,
      textContent,
      apiKey,
      provider = 'gemini',
    } = body;

    if (!question?.trim()) {
      return NextResponse.json({ error: 'Question is required.' }, { status: 400 });
    }

    const activeKey = (apiKey || process.env.GEMINI_API_KEY || '').trim();
    if (!activeKey) {
      return NextResponse.json(
        { error: 'Please enter your own Gemini or OpenAI API key to analyze real documents.' },
        { status: 400 }
      );
    }

    if (provider === 'openai') {
      const contentText = textContent
        ? `Document (${fileName}):\n${textContent.slice(0, 40000)}\n\nQuestion: ${question}`
        : `Document (${fileName}) is binary/PDF. Please switch provider to Gemini for native PDF reading, or upload TXT/CSV.\n\nQuestion: ${question}`;

      const res = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${activeKey}`,
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [
            { role: 'system', content: SYSTEM_PROMPT },
            { role: 'user', content: contentText },
          ],
        }),
      });

      if (!res.ok) {
        const errText = await res.text();
        return NextResponse.json({ error: `OpenAI error (${res.status}): ${errText}` }, { status: res.status });
      }
      const data = await res.json();
      return NextResponse.json({
        reply: data.choices?.[0]?.message?.content || 'No response returned.',
        model: 'gpt-4o-mini',
      });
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
    parts.push({ text: `User Question: ${question}` });

    const models = ['gemini-3.5-flash-lite', 'gemini-2.0-flash'];
    let lastError = '';

    for (const model of models) {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${activeKey}`;
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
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
