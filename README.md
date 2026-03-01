# 🌿 Gentlr by ZOOR

**Real-time messaging assistant that helps you communicate with empathy and awareness.**

> *Gentlr: Because kindness is worth the pause.*

---

## A word on Digital Safety and 4C Framework

Growing up has never been easy — but today's generation is navigating something no previous generation ever had to face: a social life that never switches off. The 4C framework helps us understand the risks young people face online by grouping them into four areas: Content (what they see), Contact (who they talk to), Conduct (how they treat each other), and Commerce (ads, scams, and financial traps). Each one matters. But for teenagers and young adults living out their friendships, identities, and emotions on screens — Conduct hits different.

Because here's the truth: young people are still figuring out who they are. They're impulsive, emotional, and deeply affected by what their peers think of them. A cruel message, a dismissive reply, a public call-out — these don't disappear when the phone goes to sleep. They get screenshotted. They get shared. They get read over and over again at 2am by someone who is already struggling. Words that would fade in a hallway conversation become permanent fixtures online — and for a young person still building their confidence, their identity, and their place in the world, that permanence can be devastating. Young people have lost friendships, academic opportunities, and in the most heartbreaking cases, their lives — over words that took three seconds to type and could never be taken back.

## What is Gentlr?

Gentlr is a educational project, a real-time messaging assistant that analyzes your texts and suggests kinder alternatives if your tone might hurt or be misunderstood. **No censorship** — just smart, empathetic nudges to help you communicate better, whether on WhatsApp, in class, or with friends.

Gentlr objective is not policing what young people say, but to offer what the digital world has always lacked — a pause. A breath. A gentle nudge that asks: is this really what you want to say? Because young people aren't cruel by nature. They're fast, they're reactive, and sometimes they just need a moment. Gentlr gives them that moment — and in doing so, tries to make the internet a little less sharp, one message at a time.

Built for the **Mistral AI Hackathon 2026**.

---

## ✨ Features

- 🔍 **Live tone analysis** — Gentlr analyzes your message as you type (debounced, non-intrusive)
- 💡 **Kinder suggestions** — 1–3 rephrased alternatives that preserve your intent
- 📊 **Tone score** — Visual indicator from "harsh" to "warm & friendly"
- 💬 **Multi-room chat** — Share a room name with friends to chat together in real-time
- ⚡ **One-click send suggestion** — Replace your message with a gentler version instantly


---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- A [Mistral API key](https://console.mistral.ai) (free tier works)

### Install & Run

```bash
# Clone the repo
git clone https://github.com/ahashemix/gentlr
cd gentlr

# Install dependencies
npm install

# Start the server
npm start
```

Then open **http://localhost:3000** in your browser.

### Usage
1. store your API key in the .env and make sure it is not being uploaded to any repo using .gitignore
2. Enter your name and start
3. Join or create a chat room (share the room name with friends!)
4. Type a message — Gentlr will analyze it in real-time
5. If your tone could be gentler, you'll see alternative suggestions
6. Click a suggestion to send it instead, or send your original message as-is

---

## 🏗 Architecture

```
gentlr/
├── backend/
|   └──  server.js                          # Express backend
│        ├── POST /api/analyze              # Mistral tone analysis
│        ├── GET  /api/rooms/:id/messages   # Fetch messages
│        └── POST /api/rooms/:id/messages   # Send message
├── public/
│   └── index.html                          # Vanilla JS frontend (single file)
└── package.json
```

**Stack:**
- **Frontend**: Vanilla JavaScript, HTML5, CSS3
- **Backend**: Node.js + Express
- **AI**: Mistral AI (`mistral-small-latest`)
- **Storage**: In-memory (MVP)

---

## 🤖 How the AI Works

Gentlr sends your message to Mistral with a carefully crafted system prompt that instructs the model to:
1. Score the tone (0–100 scale)
2. Label the tone concisely ("A bit blunt", "Warm & Friendly", etc.)
3. Decide if a suggestion is needed
4. Return 1–3 rephrased alternatives that preserve the original intent

The model responds in structured JSON for reliable parsing.

```json
{
  "toneScore": 42,
  "toneLabel": "A bit blunt",
  "needsSuggestion": true,
  "feedback": "This might come across as dismissive.",
  "suggestions": [
    "I appreciate your help, but I think I've got it from here!",
    "Thanks, I can take it from here."
  ]
}
```

---

## 🌱 Roadmap (post-hackathon)

- [ ] A RAG augmenting the capacity of understanding sarcasms, double meaning expressions in different languages
- [ ] Custom tone profiles ("Professional", "With family", "With close friends")
- [ ] Context-aware suggestions (considers conversation history)
- [ ] Multilingual support
- [ ] WebSocket support for true real-time sync
- [ ] Persistent storage (database)
- [ ] Gentlr Agent / Browser extension for Third party App integration.
- [ ] Use Elevenlabs Speach to text for giving feedback on audio messages.
- [ ] Use Mistral for describing an image for giving feedback on image content.

---

## 📄 License

MIT
