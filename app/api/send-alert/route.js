import { NextResponse } from "next/server";

// Optional Real-World Automatic Alert Endpoint (Vercel Serverless Function)
// Configure any of these environment variables in Vercel Project Settings:
//   - RESEND_API_KEY, ALERT_FROM_EMAIL (for real automatic Emails)
//   - TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_FROM_NUMBER (for real automatic SMS)
// If not configured, returns { configured: false } honestly so the UI guides the user
// to use one-tap Call / SMS / WhatsApp alerts instead of pretending an alert was sent.

export async function POST(request) {
  try {
    const body = await request.json();
    const contacts = Array.isArray(body?.contacts) ? body.contacts : [];
    const message = String(body?.message || "").trim();
    const subject = String(body?.subject || "ElderCare Hub Emergency Alert").trim();

    if (!message || contacts.length === 0) {
      return NextResponse.json(
        { configured: false, sentCount: 0, error: "Missing contacts or message" },
        { status: 400 }
      );
    }

    const resendKey = process.env.RESEND_API_KEY;
    const fromEmail = process.env.ALERT_FROM_EMAIL || "alerts@eldercare-hub.app";
    const twilioSid = process.env.TWILIO_ACCOUNT_SID;
    const twilioToken = process.env.TWILIO_AUTH_TOKEN;
    const twilioFrom = process.env.TWILIO_FROM_NUMBER;

    const emailEnabled = Boolean(resendKey);
    const smsEnabled = Boolean(twilioSid && twilioToken && twilioFrom);

    if (!emailEnabled && !smsEnabled) {
      return NextResponse.json({
        configured: false,
        emailEnabled: false,
        smsEnabled: false,
        sentCount: 0,
        note: "No SMS or email API keys configured yet. Use one-tap Call / SMS / WhatsApp buttons.",
      });
    }

    let sentEmails = 0;
    let sentSms = 0;
    const failures = [];

    // 1. Real Automatic Emails via Resend
    if (emailEnabled) {
      const emailTargets = contacts
        .map((c) => String(c?.email || "").trim())
        .filter((e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e));

      for (const to of emailTargets) {
        try {
          const r = await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: {
              Authorization: `Bearer ${resendKey}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              from: fromEmail,
              to: [to],
              subject,
              text: message,
            }),
          });
          if (r.ok) sentEmails += 1;
          else failures.push(`Email failed (${to})`);
        } catch {
          failures.push(`Email error (${to})`);
        }
      }
    }

    // 2. Real Automatic SMS via Twilio
    if (smsEnabled) {
      const smsTargets = contacts
        .map((c) => String(c?.phone || "").replace(/[^+\d]/g, ""))
        .filter((p) => p.length >= 10 && p.startsWith("+"));

      const authHeader = Buffer.from(`${twilioSid}:${twilioToken}`).toString("base64");
      for (const to of smsTargets) {
        try {
          const params = new URLSearchParams({
            From: twilioFrom,
            To: to,
            Body: message,
          });
          const r = await fetch(
            `https://api.twilio.com/2010-04-01/Accounts/${twilioSid}/Messages.json`,
            {
              method: "POST",
              headers: {
                Authorization: `Basic ${authHeader}`,
                "Content-Type": "application/x-www-form-urlencoded",
              },
              body: params.toString(),
            }
          );
          if (r.ok) sentSms += 1;
          else failures.push(`SMS failed (${to})`);
        } catch {
          failures.push(`SMS error (${to})`);
        }
      }
    }

    return NextResponse.json({
      configured: true,
      emailEnabled,
      smsEnabled,
      sentEmails,
      sentSms,
      sentCount: sentEmails + sentSms,
      failures,
    });
  } catch {
    return NextResponse.json(
      { configured: false, sentCount: 0, error: "Invalid request payload" },
      { status: 400 }
    );
  }
}
