const Anthropic = require("@anthropic-ai/sdk");
const { sendGmailReport } = require("./gmail");
const { formatEmailHTML } = require("./emailTemplate");
const config = require("../config");

const client = new Anthropic({ apiKey: config.ANTHROPIC_API_KEY });

// ── Step 1: Search for newly opened restaurants ──────────────────────────────
async function searchRestaurants() {
  console.log("\n🔍 [Agent] Searching for newly opened restaurants in Hyderabad...");

  const today = new Date().toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const response = await client.messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 4000,
    tools: [
      {
        type: "web_search_20250305",
        name: "web_search",
      },
    ],
    messages: [
      {
        role: "user",
        content: `Today is ${today}. Search the web and find newly opened restaurants in Hyderabad, India that opened recently (within the last 1-2 months). 

For each restaurant, find:
1. Restaurant name
2. Location / Area in Hyderabad
3. Cuisine type
4. Menu dishes (at least 4-6 dishes if available)
5. Opening hours
6. Contact number or address

Try to find at least 3-5 restaurants. Search using queries like:
- "newly opened restaurants Hyderabad 2025"
- "new restaurant openings Hyderabad this month"
- "latest restaurants opened Hyderabad"

After searching, return the results as a valid JSON array ONLY (no markdown, no explanation, just raw JSON):
[
  {
    "name": "Restaurant Name",
    "area": "Area, Hyderabad",
    "cuisine": "Cuisine Type",
    "dishes": ["Dish 1", "Dish 2", "Dish 3", "Dish 4"],
    "hours": "11 AM - 11 PM",
    "contact": "+91 XXXXX XXXXX or address",
    "source": "URL or source name"
  }
]`,
      },
    ],
  });

  // Extract the final text response which should be JSON
  const textBlocks = response.content.filter((b) => b.type === "text");
  const rawText = textBlocks.map((b) => b.text).join("");

  console.log("✅ [Agent] AI search complete. Parsing results...");

  // Parse JSON from response
  const jsonMatch = rawText.match(/\[[\s\S]*\]/);
  if (!jsonMatch) {
    throw new Error("Could not extract JSON from AI response:\n" + rawText);
  }

  const restaurants = JSON.parse(jsonMatch[0]);
  console.log(`✅ [Agent] Found ${restaurants.length} restaurants.`);
  return restaurants;
}

// ── Step 2: Run the full agent ───────────────────────────────────────────────
async function runAgent() {
  const startTime = new Date();
  console.log("\n╔════════════════════════════════════════╗");
  console.log("║   Hyderabad Restaurant Scout Agent     ║");
  console.log(`║   Started: ${startTime.toLocaleTimeString("en-IN")}                   ║`);
  console.log("╚════════════════════════════════════════╝");

  try {
    // Step 1: Search
    const restaurants = await searchRestaurants();

    if (!restaurants || restaurants.length === 0) {
      console.log("⚠️  [Agent] No restaurants found. Skipping email.");
      return;
    }

    // Step 2: Build HTML email
    console.log("\n📧 [Agent] Building email report...");
    const htmlContent = formatEmailHTML(restaurants, startTime);

    // Step 3: Send Gmail
    console.log(`\n📤 [Agent] Sending Gmail report to ${config.GMAIL_RECIPIENT}...`);
    await sendGmailReport(
      config.GMAIL_RECIPIENT,
      `🍽️ ${restaurants.length} New Restaurants in Hyderabad — ${startTime.toLocaleDateString("en-IN")}`,
      htmlContent
    );

    const duration = ((Date.now() - startTime) / 1000).toFixed(1);
    console.log(`\n✅ [Agent] Done! Report sent in ${duration}s`);
    console.log("════════════════════════════════════════\n");
  } catch (err) {
    console.error("\n❌ [Agent] Error:", err.message);
    process.exit(1);
  }
}

module.exports = { runAgent };
