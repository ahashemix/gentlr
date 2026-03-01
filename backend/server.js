require('dotenv').config();

const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

const MISTRAL_API_URL = 'https://api.mistral.ai/v1/chat/completions';
const MISTRAL_MODEL = 'mistral-small-latest';
const MISTRAL_API_KEY = process.env.MISTRAL_API_KEY;

if (!MISTRAL_API_KEY) {
  console.error('\n❌  MISTRAL_API_KEY is not set.');
  console.error('    Create a .env file with: MISTRAL_API_KEY=sk-...\n');
  process.exit(1);
}

// In-memory store for chat rooms (MVP)
const rooms = {};

// Analyze tone and suggest alternatives via Mistral
app.post('/api/analyze', async (req, res) => {
  const { message } = req.body;
  if (!message || !message.trim()) {
    return res.status(400).json({ error: 'Message is required' });
  }

  const systemPrompt = `You are Gentlr, an empathetic communication coach. Your job is to analyze a message's tone and, if it could be hurtful, confusing, or unnecessarily harsh, suggest kinder alternatives. 

Rules:
- Never censor or refuse to process messages
- Be concise and non-judgmental
- If the message is perfectly fine, say so warmly
- Suggest 1-3 alternative phrasings if needed
- Identify the tone briefly (e.g., "a bit blunt", "frustrated", "passive-aggressive", "could be misread as cold")
- Keep suggestions authentic to the user's intent — just softer or clearer

Respond ONLY with valid JSON in this exact format:
{
  "toneScore": <number 0-100, where 0=very harsh, 100=very kind>,
  "toneLabel": "<short label like 'Direct & Clear', 'A bit blunt', 'Warm & Friendly'>",
  "needsSuggestion": <true/false>,
  "feedback": "<one short sentence about the tone>",
  "suggestions": ["<alternative 1>", "<alternative 2>"] // empty array if needsSuggestion is false
}`;

  try {
    const response = await fetch(MISTRAL_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${MISTRAL_API_KEY}`
      },
      body: JSON.stringify({
        model: MISTRAL_MODEL,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: `Analyze this message: "${message}"` }
        ],
        temperature: 0.4,
        max_tokens: 400
      })
    });

    if (!response.ok) {
      const err = await response.json();
      return res.status(response.status).json({ error: err.message || 'Mistral API error' });
    }

    
    const data = await response.json();
    //console.log("API Resp: " + JSON.stringify(data));
    const content = data.choices[0].message.content.trim();

    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error('Invalid response format');

    const analysis = JSON.parse(jsonMatch[0]);
    res.json(analysis);
  } catch (error) {
    console.error('Analysis error:', error.message);
    res.status(500).json({ error: 'Failed to analyze message: ' + error.message });
  }
});

// Send message to a room
app.post('/api/rooms/:roomId/messages', (req, res) => {
  const { roomId } = req.params;
  const { sender, content, analysis } = req.body;

  if (!rooms[roomId]) rooms[roomId] = { messages: [], created: Date.now() };

  const message = {
    id: Date.now().toString(),
    sender,
    content,
    analysis: analysis || null,
    timestamp: new Date().toISOString()
  };

  rooms[roomId].messages.push(message);
  res.json(message);
});

// Get messages from a room
app.get('/api/rooms/:roomId/messages', (req, res) => {
  const { roomId } = req.params;
  if (!rooms[roomId]) rooms[roomId] = { messages: [], created: Date.now() };
  res.json(rooms[roomId].messages);
});

// List all active rooms
app.get('/api/rooms', (req, res) => {
  const roomList = Object.keys(rooms).map(id => ({
    id,
    messageCount: rooms[id].messages.length,
    created: rooms[id].created
  }));
  // Always include general even if empty
  if (!roomList.find(r => r.id === 'general')) {
    roomList.unshift({ id: 'general', messageCount: 0, created: Date.now() });
  }
  res.json(roomList);
});

// Health check
app.get('/api/health', (req, res) => res.json({ status: 'ok', version: '1.0.0' }));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`\n🌿 Gentlr server running at http://localhost:${PORT}\n`);
});
