import { NextRequest, NextResponse } from 'next/server';
import { checkRateLimit, getClientIp } from '@/lib/rate-limit';

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req);
    const rl = checkRateLimit(ip, { limit: 15, windowMs: 60_000, identifier: 'documind-verify' });
    if (!rl.success) {
      return NextResponse.json({ valid: false, error: 'Too many requests. Please wait a minute.' }, { status: 429 });
    }
    const { apiKey, provider = 'gemini' } = await req.json();
    const key = (apiKey || '').trim();

    if (!key || key.length < 10) {
      return NextResponse.json({ valid: false, error: 'Invalid API key format.' }, { status: 400 });
    }

    if (provider === 'openai') {
      const res = await fetch('https://api.openai.com/v1/models', {
        headers: { Authorization: `Bearer ${key}` },
      });
      if (!res.ok) {
        return NextResponse.json(
          { valid: false, error: 'Invalid OpenAI API key. Please check and try again.' },
          { status: 401 }
        );
      }
      return NextResponse.json({ valid: true });
    }

    // Gemini key check (zero-cost models list endpoint)
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(key)}`);
    if (!res.ok) {
      return NextResponse.json(
        { valid: false, error: 'Invalid Gemini API key. Please check and try again.' },
        { status: 401 }
      );
    }

    return NextResponse.json({ valid: true });
  } catch {
    return NextResponse.json({ valid: false, error: 'Could not verify API key.' }, { status: 500 });
  }
}
