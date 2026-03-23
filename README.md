# 🎤 PrepAI — Free AI Voice Interview Coach

No API key entry needed by users. The key lives on your server only.

---

## ⚡ Setup in 5 minutes

### Step 1 — Install Node.js
Download from https://nodejs.org (choose LTS version)

### Step 2 — Get your FREE Groq API Key
1. Go to https://console.groq.com/keys
2. Sign up with Google/GitHub (for free)
3. Click "Create API Key"
4. Copy the key (starts with `gsk_...`)

### Step 3 — Add your key to the project
Open the `.env` file and replace the placeholder:
```
GROQ_API_KEY=gsk_paste_your_actual_key_here
```

### Step 4 — Install dependencies
Open a terminal in this folder and run:
```bash
npm install express cors groq-sdk dotenv
npm install
```

### Step 5 — Start the server
```bash
npm start
```

### Step 6 — Open the app
Go to http://localhost:3000 in your browser

✅ Done! No one ever needs to enter an API key again.

---

## 📁 Project Structure

```
prepai/
├── server.js        ← Backend (holds the API key securely)
├── .env             ← Your secret key goes here (never share this file!)
├── package.json     ← Dependencies
└── public/
    └── index.html   ← Frontend (no key needed here)
```

---

## 🌐 Share with others (optional)

Want friends or students to use it without running the server themselves?

### Option A — Keep running on your PC
Just leave `npm start` running. Others on the same WiFi can access it at:
`http://YOUR_LOCAL_IP:3000`

### Option B — Deploy free on Render.com
1. Push this folder to GitHub
2. Go to https://render.com → New Web Service
3. Connect your repo
4. Set environment variable: `GROQ_API_KEY = your_key`
5. Deploy! Get a free public URL like `https://prepai-xyz.onrender.com`

### Option C — Deploy free on Railway.app
1. Go to https://railway.app
2. New Project → Deploy from GitHub
3. Add `GROQ_API_KEY` in Variables tab
4. Done — free public URL!

---

## 🔄 Groq Free Tier Limits
- 14,400 requests/day (resets every 24 hours)
- 6,000 requests/minute
- More than enough for personal + friends use

If you ever hit the limit, it resets automatically the next day. You can also create multiple free Groq accounts and rotate keys in .env.

---

## 🛠 Troubleshooting

**"Cannot find module 'express'"**
→ Run `npm install` first

**"Port 3000 already in use"**
→ Change PORT=3001 in .env

**Mic not working**
→ Use Chrome or Edge browser. Allow microphone permission when asked.

**Speech not playing**
→ Make sure your browser isn't muted and volume is up
