function formatEmailHTML(restaurants, runTime) {
  const dateStr = runTime.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const timeStr = runTime.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  });

  const restaurantCards = restaurants
    .map(
      (r, i) => `
    <div style="
      background: #ffffff;
      border: 1px solid #e8e4f0;
      border-radius: 12px;
      padding: 20px 24px;
      margin-bottom: 16px;
      border-left: 4px solid #7b4fff;
    ">
      <div style="display: flex; align-items: flex-start; justify-content: space-between; margin-bottom: 10px;">
        <div>
          <div style="
            font-family: 'Segoe UI', Arial, sans-serif;
            font-size: 18px;
            font-weight: 700;
            color: #1a1030;
            margin-bottom: 4px;
          ">${i + 1}. ${escapeHtml(r.name)}</div>
          <div style="font-size: 13px; color: #7b6fa0;">
            📍 ${escapeHtml(r.area || "Hyderabad")}
          </div>
        </div>
        <div style="
          background: #f0ebff;
          color: #7b4fff;
          font-size: 12px;
          font-weight: 600;
          padding: 4px 12px;
          border-radius: 20px;
          white-space: nowrap;
          margin-left: 12px;
        ">${escapeHtml(r.cuisine || "Multi-cuisine")}</div>
      </div>

      <div style="
        display: flex;
        gap: 20px;
        margin-bottom: 12px;
        font-size: 13px;
        color: #6b6080;
      ">
        ${r.hours ? `<span>🕐 ${escapeHtml(r.hours)}</span>` : ""}
        ${r.contact ? `<span>📞 ${escapeHtml(r.contact)}</span>` : ""}
      </div>

      ${
        r.dishes && r.dishes.length > 0
          ? `
        <div style="margin-top: 10px;">
          <div style="font-size: 12px; font-weight: 600; color: #9e90b8; text-transform: uppercase; letter-spacing: 0.8px; margin-bottom: 8px;">Menu Highlights</div>
          <div style="display: flex; flex-wrap: wrap; gap: 6px;">
            ${r.dishes
              .map(
                (d) => `
              <span style="
                background: #f7f5ff;
                border: 1px solid #e0d8f8;
                color: #5a4880;
                font-size: 12px;
                padding: 4px 10px;
                border-radius: 6px;
              ">${escapeHtml(d)}</span>
            `
              )
              .join("")}
          </div>
        </div>
      `
          : ""
      }

      ${
        r.source
          ? `<div style="margin-top: 10px; font-size: 11px; color: #b0a8c8;">Source: ${escapeHtml(r.source)}</div>`
          : ""
      }
    </div>
  `
    )
    .join("");

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Hyderabad Restaurant Report</title>
</head>
<body style="margin: 0; padding: 0; background: #f4f1fa; font-family: 'Segoe UI', Arial, sans-serif;">

  <div style="max-width: 620px; margin: 0 auto; padding: 24px 16px;">

    <!-- Header -->
    <div style="
      background: linear-gradient(135deg, #7b4fff 0%, #c35eff 100%);
      border-radius: 16px;
      padding: 28px 32px;
      margin-bottom: 20px;
      text-align: center;
    ">
      <div style="font-size: 32px; margin-bottom: 8px;">🍽️</div>
      <h1 style="
        color: #ffffff;
        font-size: 22px;
        font-weight: 800;
        margin: 0 0 6px;
        letter-spacing: -0.3px;
      ">Hyderabad Restaurant Scout</h1>
      <p style="color: rgba(255,255,255,0.8); font-size: 14px; margin: 0;">
        ${dateStr} · ${timeStr} IST
      </p>
    </div>

    <!-- Summary bar -->
    <div style="
      background: #ffffff;
      border: 1px solid #e8e4f0;
      border-radius: 12px;
      padding: 16px 24px;
      margin-bottom: 20px;
      display: flex;
      align-items: center;
      gap: 12px;
    ">
      <div style="
        background: #f0ebff;
        color: #7b4fff;
        font-size: 24px;
        font-weight: 800;
        width: 52px;
        height: 52px;
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
      ">${restaurants.length}</div>
      <div>
        <div style="font-size: 15px; font-weight: 700; color: #1a1030;">Newly Opened Restaurants Found</div>
        <div style="font-size: 13px; color: #9e90b8;">in Hyderabad · Automatically discovered by AI agent</div>
      </div>
    </div>

    <!-- Restaurant cards -->
    <div style="margin-bottom: 20px;">
      <div style="
        font-size: 11px;
        font-weight: 600;
        letter-spacing: 1.2px;
        text-transform: uppercase;
        color: #9e90b8;
        margin-bottom: 12px;
      ">RESTAURANT DETAILS</div>
      ${restaurantCards}
    </div>

    <!-- Footer -->
    <div style="
      text-align: center;
      padding: 20px;
      font-size: 12px;
      color: #b0a8c8;
      border-top: 1px solid #e8e4f0;
    ">
      <p style="margin: 0 0 4px;">This report was automatically generated by your Hyderabad Restaurant Scout AI Agent.</p>
      <p style="margin: 0;">Runs daily at 10:00 PM IST · Powered by Anthropic Claude + Web Search</p>
    </div>

  </div>
</body>
</html>
  `.trim();
}

function escapeHtml(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

module.exports = { formatEmailHTML };
