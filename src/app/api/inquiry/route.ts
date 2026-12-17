import { NextResponse } from "next/server";
import { appendInquiry, readInquiries } from "@/lib/inquiries";
import { getCurrentUser } from "@/lib/auth";
import { siteConfig } from "@/data/site";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const all = await readInquiries();
  const isOwner = user.email.toLowerCase() === siteConfig.contact.email.toLowerCase();
  const items = isOwner
    ? all
    : all.filter((i) => i.email.toLowerCase() === user.email.toLowerCase());

  return NextResponse.json({
    isOwner,
    inquiries: items,
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const track = body?.track === "ready-made" ? "ready-made" : "custom";
    const selectedItem = String(body?.selectedItem || "General Inquiry").trim();
    const budget = String(body?.budget || "Not specified").trim();
    const name = String(body?.name || "").trim();
    const email = String(body?.email || "").trim();
    const brief = String(body?.brief || "").trim();

    if (!name || !email || !brief) {
      return NextResponse.json(
        { error: "Please fill in your name, email, and project details." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    // 1. Persist via 3-tier serverless-safe store (Upstash Redis -> ./data -> /tmp)
    let savedCode = `ITA-${Date.now().toString().slice(-4)}`;
    try {
      const saved = await appendInquiry({
        track,
        selectedItem,
        budget,
        name,
        email,
        brief,
      });
      savedCode = saved.code;
    } catch {
      // Never block client lead delivery on storage hiccups
    }

    // 2. Forward rich embed to Discord Webhook if configured
    const webhookUrl = process.env.DISCORD_WEBHOOK_URL;
    if (webhookUrl) {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: "ITA Lead Bot",
          embeds: [
            {
              title: `${savedCode} · New ${
                track === "custom" ? "Custom Build" : "Ready-Made Purchase"
              } Lead`,
              color: track === "custom" ? 0x38bdf8 : 0xa855f7,
              fields: [
                { name: "Client", value: name, inline: true },
                { name: "Email", value: email, inline: true },
                { name: "Item / Package", value: selectedItem, inline: false },
                { name: "Budget / License", value: budget, inline: true },
                { name: "Brief", value: brief.slice(0, 1000), inline: false },
              ],
              timestamp: new Date().toISOString(),
            },
          ],
        }),
      }).catch(() => {});
    }

    // 3. Optional Resend email alert directly to agency inbox (kioitasa@gmail.com)
    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey) {
      const fromEmail = process.env.RESEND_FROM_EMAIL || "ITA Leads <onboarding@resend.dev>";
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [siteConfig.contact.email],
          reply_to: email,
          subject: `[${savedCode}] New ${
            track === "custom" ? "Custom Build" : "Ready-Made"
          } Lead — ${selectedItem}`,
          text: [
            `Code: ${savedCode}`,
            `Track: ${track === "custom" ? "Custom Build" : "Ready-Made Purchase"}`,
            `Client: ${name} <${email}>`,
            `Selected: ${selectedItem}`,
            `Budget / License: ${budget}`,
            "",
            "Brief:",
            brief,
          ].join("\n"),
        }),
      }).catch(() => {});
    }

    return NextResponse.json({
      ok: true,
      code: savedCode,
      message: `Inquiry ${savedCode} received successfully.`,
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
