require("dotenv").config();

const config = {
  // Anthropic API Key — get from https://console.anthropic.com
  ANTHROPIC_API_KEY: process.env.ANTHROPIC_API_KEY,

  // Gmail credentials
  GMAIL_SENDER: process.env.GMAIL_SENDER,         // your Gmail address
  GMAIL_APP_PASSWORD: process.env.GMAIL_APP_PASSWORD, // Gmail App Password
  GMAIL_RECIPIENT: process.env.GMAIL_RECIPIENT,   // where to send the report
};

// Validate required keys on startup
const required = ["ANTHROPIC_API_KEY", "GMAIL_SENDER", "GMAIL_APP_PASSWORD", "GMAIL_RECIPIENT"];
const missing = required.filter((k) => !config[k]);

if (missing.length > 0) {
  console.error("\n❌ Missing required environment variables in .env:");
  missing.forEach((k) => console.error(`   - ${k}`));
  console.error("\n📄 Please copy .env.example to .env and fill in the values.\n");
  process.exit(1);
}

module.exports = config;
