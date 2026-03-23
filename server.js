const express = require('express');
const cors = require('cors');
const Groq = require('groq-sdk');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// ── Groq client (key lives ONLY on server, never sent to browser) ──
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

const MODEL = 'llama-3.3-70b-versatile';

// ── /api/chat  ──────────────────────────────────────────────────────
app.post('/api/chat', async (req, res) => {
  const { messages, systemPrompt } = req.body;
  if (!messages || !systemPrompt) {
    return res.status(400).json({ error: 'Missing messages or systemPrompt' });
  }
  try {
    const completion = await groq.chat.completions.create({
      model: MODEL,
      messages: [{ role: 'system', content: systemPrompt }, ...messages],
      max_tokens: 300,
      temperature: 0.8,
    });
    res.json({ reply: completion.choices[0].message.content });
  } catch (e) {
    console.error('Groq error:', e.message);
    res.status(500).json({ error: e.message });
  }
});

// ── /api/report  ────────────────────────────────────────────────────
app.post('/api/report', async (req, res) => {
  const { qalog, role } = req.body;
  if (!qalog || !qalog.length) return res.status(400).json({ error: 'No Q&A log provided' });

  const prompt = `You conducted a mock interview for: ${role}

Q&A Log:
${qalog.map((q, i) => `Q${i + 1}: ${q.question}\nA${i + 1}: ${q.answer}`).join('\n\n')}

Respond with ONLY valid JSON, no markdown, no backticks:
{"overall":75,"scores":{"clarity":78,"depth":70,"confidence":82,"relevance":74},"qa_feedback":[{"question":"...","answer_summary":"...","feedback":"one specific actionable tip"}],"strengths":["str1","str2"],"improvements":["imp1","imp2"],"summary":"2-3 warm encouraging sentences."}`;

  try {
    const completion = await groq.chat.completions.create({
      model: MODEL,
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 1400,
      temperature: 0.3,
    });
    const raw = completion.choices[0].message.content.replace(/```json|```/g, '').trim();
    res.json(JSON.parse(raw));
  } catch (e) {
    console.error('Report error:', e.message);
    res.status(500).json({ error: e.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(` PrepAI running at http://localhost:${PORT}`));
