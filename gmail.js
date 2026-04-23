const nodemailer = require("nodemailer");
const config = require("../config");

// Create reusable transporter using Gmail SMTP
function createTransporter() {
  return nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: config.GMAIL_SENDER,
      pass: config.GMAIL_APP_PASSWORD, // Gmail App Password (not your real password)
    },
  });
}

async function sendGmailReport(to, subject, htmlContent) {
  const transporter = createTransporter();

  const mailOptions = {
    from: `"Restaurant Scout Agent 🤖" <${config.GMAIL_SENDER}>`,
    to,
    subject,
    html: htmlContent,
  };

  const info = await transporter.sendMail(mailOptions);
  console.log(`✅ [Gmail] Email sent! Message ID: ${info.messageId}`);
  return info;
}

module.exports = { sendGmailReport };
