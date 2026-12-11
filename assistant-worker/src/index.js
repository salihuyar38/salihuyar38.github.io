// Cloudflare Worker: keeps the Anthropic API key off the website and forwards
// chat messages to Claude. Two modes:
//   - visitor: anyone on the site; answers questions about Salih from knowledge.js
//   - owner:   unlocked with OWNER_PASSWORD; a personal assistant for Salih
//
// Secrets (set with `npx wrangler secret put NAME`):
//   ANTHROPIC_API_KEY  - from https://platform.claude.com (API keys)
//   OWNER_PASSWORD     - any long password only you know

import Anthropic from "@anthropic-ai/sdk";
import { VISITOR_PROMPT, OWNER_PROMPT } from "./knowledge.js";

// Where the visitor is chatting from. Only known pages are accepted.
const PAGE_CONTEXT = {
  "kalkulation-demo":
    "The visitor is currently on the live Mini-Kalkulation Straßenbau demo page " +
    "(https://salihuyar38.github.io/demos/kalkulation/), looking at the app. Expect questions about the demo " +
    "and how to use it. In the app: the sidebar has the LV choice (Beispiel-LV Gemeindestraße or an own GAEB X83 " +
    "file), sliders for BGK, AGK, Wagnis, Gewinn, the fixed Umlage rates (Material, Gerät, Nachunternehmer) and " +
    "Lohnzusatzkosten; the main area shows EKT, Angebotssumme, Lohnzuschlag and Verrechnungslohn, and tabs " +
    "'LV mit Preisen', 'Position im Detail', 'Schlussblatt & Umlage' and 'Download' (GAEB X84 or Excel). " +
    "The example LV Gemeindestraße uses BGK 6 %, so its numbers differ from the 5-position mini example.",
};

const LIMITS = {
  visitor: { maxTurns: 12, maxChars: 1000, maxTokens: 2048, effort: "low" },
  owner: { maxTurns: 40, maxChars: 20000, maxTokens: 16000, effort: "medium" },
};

export default {
  async fetch(request, env) {
    const cors = corsHeaders(request, env);

    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    if (request.method !== "POST") return json({ error: "Method not allowed" }, 405, cors);
    if (!cors["Access-Control-Allow-Origin"]) return json({ error: "Origin not allowed" }, 403, cors);

    const ownerKey = request.headers.get("X-Owner-Key") || "";
    const isOwner = ownerKey !== "" && env.OWNER_PASSWORD && (await safeEqual(ownerKey, env.OWNER_PASSWORD));

    // Rate limit visitors and wrong password attempts per IP (the owner is not limited).
    if (!isOwner && env.VISITOR_LIMITER) {
      const ip = request.headers.get("CF-Connecting-IP") || "unknown";
      const { success } = await env.VISITOR_LIMITER.limit({ key: ip });
      if (!success) return json({ error: "Too many messages. Please wait a minute." }, 429, cors);
    }
    if (ownerKey !== "" && !isOwner) return json({ error: "Wrong password" }, 401, cors);
    const mode = isOwner ? "owner" : "visitor";
    const limits = LIMITS[mode];

    let body;
    try {
      body = await request.json();
    } catch {
      return json({ error: "Invalid JSON" }, 400, cors);
    }

    const messages = cleanMessages(body.messages, limits);
    if (!messages) return json({ error: "Invalid messages" }, 400, cors);

    const client = new Anthropic({ apiKey: env.ANTHROPIC_API_KEY, baseURL: env.ANTHROPIC_BASE_URL || undefined });
    const params = {
      model: env.MODEL || "claude-opus-5-5",
      max_tokens: limits.maxTokens,
      system: [{ type: "text", text: isOwner ? OWNER_PROMPT : VISITOR_PROMPT, cache_control: { type: "ephemeral" } }],
      output_config: { effort: limits.effort },
      // If a safety classifier declines, the API retries on a fallback model in the same call.
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      messages,
    };
    const pageContext = Object.hasOwn(PAGE_CONTEXT, body.page) ? PAGE_CONTEXT[body.page] : null;
    if (pageContext) params.system.push({ type: "text", text: pageContext });
    if (isOwner) params.tools = [{ type: "web_search_20260318", name: "web_search", max_uses: 5 }];

    try {
      let response = await client.beta.messages.create(params);
      // Server tools (web search) can pause a long turn; let it continue a few times.
      for (let i = 0; response.stop_reason === "pause_turn" && i < 3; i++) {
        params.messages = [...messages, { role: "assistant", content: response.content }];
        response = await client.beta.messages.create(params);
      }

      if (response.stop_reason === "refusal") {
        return json({ reply: "Sorry, I can't help with that one.", mode }, 200, cors);
      }
      const reply = response.content
        .filter((block) => block.type === "text")
        .map((block) => block.text)
        .join("")
        .trim();
      return json({ reply: reply || "Sorry, I have no answer to that.", mode }, 200, cors);
    } catch (err) {
      if (err instanceof Anthropic.RateLimitError) {
        return json({ error: "The assistant is busy. Please try again shortly." }, 503, cors);
      }
      if (err instanceof Anthropic.APIError) {
        console.error("Anthropic API error", err.status, err.message);
        return json({ error: "The assistant is unavailable right now." }, 502, cors);
      }
      console.error(err);
      return json({ error: "Unexpected error." }, 500, cors);
    }
  },
};

// Accept only plain text turns, alternating user/assistant, ending with the user.
function cleanMessages(raw, limits) {
  if (!Array.isArray(raw) || raw.length === 0) return null;
  const recent = raw.slice(-limits.maxTurns);
  const out = [];
  for (const m of recent) {
    if (!m || (m.role !== "user" && m.role !== "assistant") || typeof m.content !== "string") return null;
    const text = m.content.trim().slice(0, limits.maxChars);
    if (!text) continue;
    if (out.length && out[out.length - 1].role === m.role) {
      out[out.length - 1].content += "\n\n" + text;
    } else {
      out.push({ role: m.role, content: text });
    }
  }
  while (out.length && out[0].role !== "user") out.shift();
  if (!out.length || out[out.length - 1].role !== "user") return null;
  return out;
}

function corsHeaders(request, env) {
  const allowed = (env.ALLOWED_ORIGINS || "").split(",").map((s) => s.trim()).filter(Boolean);
  const origin = request.headers.get("Origin") || "";
  const headers = {
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, X-Owner-Key",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };
  if (allowed.includes(origin)) headers["Access-Control-Allow-Origin"] = origin;
  return headers;
}

async function safeEqual(a, b) {
  const enc = new TextEncoder();
  const [ha, hb] = await Promise.all([
    crypto.subtle.digest("SHA-256", enc.encode(a)),
    crypto.subtle.digest("SHA-256", enc.encode(b)),
  ]);
  return crypto.subtle.timingSafeEqual(ha, hb);
}

function json(data, status, headers) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...headers, "Content-Type": "application/json" },
  });
}
