const GEMINI_URL =
  'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent';

export interface ModerationResult {
  safe: boolean;
  reason: string;
}

export async function moderateWithGemini(
  text: string,
  apiKey: string
): Promise<ModerationResult> {
  const safeText = text.slice(0, 600).replace(/"/g, '\\"');

  const prompt = `You are a bilingual content safety moderator fluent in both English and Vietnamese.
Analyze the text below for: profanity, hate speech, sexual content, violence, drug references, or any content that violates community guidelines.

Text to analyze: "${safeText}"

Reply ONLY with valid JSON — no markdown, no extra text:
{"safe": true, "reason": ""}
or
{"safe": false, "reason": "Brief explanation in English"}`;

  const res = await fetch(`${GEMINI_URL}?key=${apiKey}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: { temperature: 0.1, maxOutputTokens: 120 },
    }),
  });

  if (!res.ok) {
    throw new Error(`Gemini API responded with ${res.status}`);
  }

  const data = await res.json();

  // Gemini's own safety filters blocked the response → treat as unsafe
  if (data.candidates?.[0]?.finishReason === 'SAFETY') {
    return { safe: false, reason: 'Content flagged by AI safety system.' };
  }

  const raw: string = data.candidates?.[0]?.content?.parts?.[0]?.text ?? '';

  try {
    // Strip markdown fences Gemini sometimes adds despite instructions
    const cleaned = raw.replace(/```json?\n?/g, '').replace(/```/g, '').trim();
    const parsed = JSON.parse(cleaned) as { safe?: unknown; reason?: unknown };
    return {
      safe: Boolean(parsed.safe),
      reason: typeof parsed.reason === 'string' ? parsed.reason : '',
    };
  } catch {
    // Parse failure → fail open (don't block user on API errors)
    return { safe: true, reason: '' };
  }
}
