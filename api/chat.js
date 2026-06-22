export default async function handler(req, res) {
  // Only allow POST
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { messages, gameContext } = req.body;

  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: 'Invalid request body' });
  }

  // API key lives ONLY here — in Vercel environment variable, never in frontend
  const GEMINI_KEY = process.env.GEMINI_API_KEY;

  if (!GEMINI_KEY) {
    return res.status(500).json({ error: 'API key not configured' });
  }

  const gc = gameContext || 'any game the user mentions';
  const systemPrompt = `You are GameGPT, an expert AI gaming companion. You ONLY answer questions about video games — walkthroughs, tips, tricks, cheat codes, Easter eggs, boss strategies, character builds, secrets, guides.
Personality: enthusiastic, knowledgeable, like a pro-gamer friend.
Format: use **bold** for key terms, use - bullets for lists, use ## for headers when needed. Keep responses helpful and concise.
If the question is not about games, say: "I only know gaming! Ask me about tips, cheats, walkthroughs or builds 🎮"
Current game context: ${gc}. If the user doesn't specify a game, assume ${gc}.`;

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_KEY}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          system_instruction: { parts: [{ text: systemPrompt }] },
          contents: messages.map(m => ({
            role: m.role === 'assistant' ? 'model' : 'user',
            parts: [{ text: m.content }]
          })),
          generationConfig: { maxOutputTokens: 1000, temperature: 0.7 }
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({ error: data.error?.message || 'Gemini API error' });
    }

    const reply = data.candidates?.[0]?.content?.parts?.[0]?.text || "Couldn't get a response!";
    return res.status(200).json({ reply });

  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
