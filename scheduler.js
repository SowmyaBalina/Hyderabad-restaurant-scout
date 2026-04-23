const cron = require("node-cron");
const { runAgent } = require("./agent");

// IST is UTC+5:30
// 10:00 PM IST = 16:30 UTC
// Cron format: second(optional) minute hour day month weekday
// "30 16 * * *" = every day at 16:30 UTC = 10:00 PM IST

const CRON_SCHEDULE = "30 16 * * *"; // 10:00 PM IST daily

function startScheduler() {
  console.log("╔════════════════════════════════════════╗");
  console.log("║   Hyderabad Restaurant Scout — Ready   ║");
  console.log("╠════════════════════════════════════════╣");
  console.log("║  Schedule : Daily at 10:00 PM IST      ║");
  console.log("║  Cron     : 30 16 * * * (UTC)          ║");
  console.log("║  Delivery : Gmail                      ║");
  console.log("╚════════════════════════════════════════╝");
  console.log("\n⏳ Scheduler is running. Waiting for 10 PM IST...");
  console.log('   (Run "node index.js --now" to trigger immediately)\n');

  cron.schedule(
    CRON_SCHEDULE,
    async () => {
      console.log("\n⏰ [Scheduler] 10 PM IST trigger fired!");
      await runAgent();
    },
    {
      timezone: "Asia/Kolkata", // IST timezone
    }
  );
}

module.exports = { startScheduler };
