import { createClient } from "npm:@supabase/supabase-js@2.57.4";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

const supabase = createClient(
  Deno.env.get("SUPABASE_URL") ?? "",
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "",
);

const services = new Set([
  "Custom website development",
  "AI chatbot development",
  "Business automation",
  "Website hosting & management",
  "Not sure yet",
]);

const challenges = new Set([
  "My website is not converting",
  "I am missing leads or calls",
  "My team spends too much time on admin",
  "Customers need answers after hours",
  "I need a better digital foundation",
  "Something else",
]);

const textValue = (value: unknown, maxLength: number) =>
  typeof value === "string" ? value.trim().slice(0, maxLength) : "";

const isValidEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

const NOTIFICATION_EMAIL = Deno.env.get("NOTIFICATION_EMAIL") ?? "";
const escapeHtml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const sendNotification = async (lead: {
  name: string;
  businessName: string;
  email: string;
  phone: string;
  website: string;
  service: string;
  challenge: string;
  message: string;
}) => {
  const apiKey = Deno.env.get("RESEND_API_KEY");
  if (!apiKey || !NOTIFICATION_EMAIL) return;

  const row = (label: string, value: string) =>
    value
      ? `<tr><td style="padding:6px 14px 6px 0;color:#6e777b;font-size:13px;vertical-align:top"><b>${label}</b></td><td style="padding:6px 0;color:#17222e;font-size:13px">${escapeHtml(value)}</td></tr>`
      : "";

  const html = `
    <div style="font-family:Arial,Helvetica,sans-serif;max-width:560px">
      <h2 style="color:#102232;font-size:18px;margin:0 0 16px">New consultation inquiry</h2>
      <table cellpadding="0" cellspacing="0" style="border-collapse:collapse">
        ${row("Name", lead.name)}
        ${row("Business", lead.businessName)}
        ${row("Email", lead.email)}
        ${row("Phone", lead.phone)}
        ${row("Website", lead.website)}
        ${row("Service", lead.service)}
        ${row("Challenge", lead.challenge)}
        ${row("Message", lead.message)}
      </table>
    </div>`;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Seco Notifications <onboarding@resend.dev>",
        to: [NOTIFICATION_EMAIL],
        reply_to: lead.email,
        subject: `New inquiry — ${lead.name}, ${lead.businessName}`,
        html,
      }),
    });
    if (!response.ok) {
      console.error("notification email rejected", await response.text());
    }
  } catch (error) {
    console.error("notification email failed", error);
  }
};

Deno.serve(async (request: Request) => {
  if (request.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  if (request.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  try {
    const payload = await request.json();
    const name = textValue(payload?.name, 120);
    const businessName = textValue(payload?.business, 160);
    const email = textValue(payload?.email, 180).toLowerCase();
    const phone = textValue(payload?.phone, 40);
    const website = textValue(payload?.website, 300);
    const service = textValue(payload?.service, 80);
    const challenge = textValue(payload?.challenge, 100);
    const message = textValue(payload?.message, 2000);
    const honeypot = textValue(payload?.company, 120);

    if (honeypot) {
      return new Response(JSON.stringify({ success: true }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const validWebsite = !website || /^https?:\/\/[^\s]+$/i.test(website);
    if (
      name.length < 2 ||
      businessName.length < 2 ||
      !isValidEmail(email) ||
      phone.length < 7 ||
      !services.has(service) ||
      !challenges.has(challenge) ||
      !validWebsite
    ) {
      return new Response(JSON.stringify({ error: "Please review the required fields." }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const { error } = await supabase.from("consultation_leads").insert({
      name,
      business_name: businessName,
      email,
      phone,
      website: website || null,
      service,
      challenge,
      message: message || null,
      source: "website",
    });

    if (error) {
      console.error("consultation lead insert failed", error);
      return new Response(JSON.stringify({ error: "We could not save your inquiry." }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    await sendNotification({
      name,
      businessName,
      email,
      phone,
      website,
      service,
      challenge,
      message,
    });

    return new Response(JSON.stringify({ success: true }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("consultation request failed", error);
    return new Response(JSON.stringify({ error: "We could not process your inquiry." }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
