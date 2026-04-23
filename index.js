const { startScheduler } = require("./src/scheduler");
const { runAgent } = require("./src/agent");

const args = process.argv.slice(2);

if (args.includes("--now")) {
  // Run immediately (for testing)
  console.log("🚀 Running agent immediately (--now flag detected)...\n");
  runAgent().catch((err) => {
    console.error("Fatal error:", err);
    process.exit(1);
  });
} else {
  // Start the cron scheduler (normal mode)
  startScheduler();
}
