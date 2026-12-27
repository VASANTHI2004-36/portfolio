// Optional Vercel Serverless Function for live LLM synthesis grounded strictly in retrieved RAG chunks.
// Set GEMINI_API_KEY in your deployment environment variables to enable live Gemini responses.
// When unconfigured, the portfolio's client-side Hybrid Search RAG synthesizer answers automatically with zero errors.

interface RetrievedChunk {
  id: string;
  section: string;
  title: string;
  text: string;
  rrfScore: number;
}

interface RequestBody {
  query?: string;
  chunks?: RetrievedChunk[];
}

export default async function handler(
  req: { method?: string; body?: RequestBody },
  res: { status: (code: number) => { json: (data: unknown) => void } }
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({
      error: 'GEMINI_API_KEY is not configured; using local citation-grounded RAG engine.',
      mode: 'local-rag',
    });
  }

  const query = req.body?.query?.trim();
  const chunks = req.body?.chunks ?? [];

  if (!query || chunks.length === 0) {
    return res.status(400).json({ error: 'Query and retrieved chunks are required.' });
  }

  const contextBlock = chunks
    .map(
      (chunk, idx) =>
        `[${idx + 1}] (${chunk.section} · ${chunk.title})\n${chunk.text}`
    )
    .join('\n\n');

  const systemPrompt = [
    'You are Vasanthi Arava’s portfolio AI assistant, modeled after her SpecSense AI citation-grounded RAG assistant.',
    'Answer strictly using the provided resume context chunks. Do NOT invent experience, metrics, skills, or URLs.',
    'Cite claims inline using the exact chunk number tags like [1], [2].',
    'If the context does not answer the question, politely refuse and suggest asking about Vasanthi’s skills, internships, projects, SpecSense AI, education, or certifications.',
    'Keep responses concise (3–5 crisp sentences or short bullets).',
  ].join(' ');

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          system_instruction: { parts: [{ text: systemPrompt }] },
          contents: [
            {
              role: 'user',
              parts: [
                {
                  text: `Context:\n${contextBlock}\n\nQuestion: ${query}`,
                },
              ],
            },
          ],
          generationConfig: {
            temperature: 0.2,
            maxOutputTokens: 320,
          },
        }),
      }
    );

    if (!response.ok) {
      return res.status(502).json({ error: 'Upstream AI provider error', mode: 'local-rag' });
    }

    const data = (await response.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    };
    const answer = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();

    if (!answer) {
      return res.status(502).json({ error: 'Empty AI response', mode: 'local-rag' });
    }

    return res.status(200).json({
      answer,
      mode: 'gemini-rag',
    });
  } catch {
    return res.status(500).json({ error: 'Failed to synthesize AI response', mode: 'local-rag' });
  }
}
