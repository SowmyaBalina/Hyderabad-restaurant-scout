# 🍽️ Hyderabad Restaurant Scout — AI Agent

An AI-powered agent that **automatically searches for newly opened restaurants in Hyderabad every day at 10 PM IST** and sends a beautiful report to your Gmail.

---

## What It Does

- ⏰ Runs automatically every day at **10:00 PM IST**
- 🔍 Uses **Claude AI + Web Search** to find newly opened Hyderabad restaurants
- 📋 Extracts: name, location, cuisine, menu dishes, opening hours, contact
- 📧 Sends a **beautiful HTML email report** to your Gmail inbox

---

## Project Structure

```
restaurant-agent/
├── index.js              ← Entry point (start here)
├── config.js             ← Loads & validates .env variables
├── package.json          ← Dependencies
├── .env.example          ← Template for your secrets (copy → .env)
├── .gitignore
└── src/
    ├── agent.js          ← Core AI agent logic (search + extract)
    ├── scheduler.js      ← Cron scheduler (fires at 10 PM IST)
    ├── gmail.js          ← Gmail sending via Nodemailer
    └── emailTemplate.js  ← HTML email builder
```

---

## Setup (Step-by-Step)

### Step 1 — Install Node.js
Download from https://nodejs.org (v18 or higher)
Verify: `node --version`

### Step 2 — Install dependencies
```bash
cd restaurant-agent
npm install
```

### Step 3 — Get your Anthropic API Key
1. Go to https://console.anthropic.com/settings/keys
2. Click "Create Key"
3. Copy the key (starts with `sk-ant-...`)

### Step 4 — Set up Gmail App Password
> You cannot use your normal Gmail password. You need an "App Password".

1. Go to https://myaccount.google.com/security
2. Make sure **2-Step Verification** is ON
3. Search for **"App passwords"** in the search bar
4. Click "Create app password"
5. Name it: `Restaurant Scout Agent`
6. Copy the **16-character password** shown (e.g. `abcd efgh ijkl mnop`)

### Step 5 — Create your .env file
```bash
cp .env.example .env
```
Open `.env` and fill in:
```
ANTHROPIC_API_KEY=sk-ant-your-key-here
GMAIL_SENDER=yourgmail@gmail.com
GMAIL_APP_PASSWORD=abcd efgh ijkl mnop
GMAIL_RECIPIENT=yourgmail@gmail.com
```

### Step 6 — Test it immediately
```bash
npm test
# or
node index.js --now
```
This runs the agent right now and sends the email. Check your inbox!

### Step 7 — Start the scheduler (runs daily at 10 PM IST)
```bash
npm start
```
Keep this terminal window open. The agent will fire automatically every night.

---

## Running in the Background (Optional)

To keep the agent running even after closing your terminal, use **PM2**:

```bash
# Install PM2 globally
npm install -g pm2

# Start the agent with PM2
pm2 start index.js --name "restaurant-scout"

# Make it start automatically on PC restart
pm2 startup
pm2 save

# View logs
pm2 logs restaurant-scout

# Stop the agent
pm2 stop restaurant-scout
```

---

## Troubleshooting

| Problem | Solution |
|---------|----------|
| `Missing environment variables` | Make sure `.env` file exists and all 4 variables are filled |
| Gmail authentication error | Double-check App Password. Make sure 2FA is enabled on Gmail |
| No restaurants found | The web search may return different results each day — this is normal |
| `Cannot find module` | Run `npm install` again |

---

## Tech Stack

- **Runtime**: Node.js 18+
- **AI**: Anthropic Claude (claude-sonnet-4) with Web Search tool
- **Scheduler**: node-cron (IST timezone)
- **Email**: Nodemailer + Gmail SMTP
- **Config**: dotenv

---

Built with ❤️ using Claude AI
