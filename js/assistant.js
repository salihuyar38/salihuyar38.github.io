// AI assistant chat widget.
// Talks to the Cloudflare Worker in /assistant-worker. Set window.SALIH_ASSISTANT_URL
// in index.html to the Worker's URL; the widget stays hidden until it is set.
// Owner mode: open the site with ?owner to see the lock button, then enter your password.
(function () {
  "use strict";

  const API = window.SALIH_ASSISTANT_URL;
  if (!API) return;

  const TEXTS = {
    en: {
      button: "Ask my AI assistant",
      title: "Salih's AI assistant",
      sub: "Answers about my work, projects and CV",
      hello: "Hi! I'm Salih's AI assistant. Ask me anything about his experience, projects or skills.",
      chips: ["What does Salih work on?", "Tell me about Klaim", "Which languages does he speak?"],
      placeholder: "Type your question…",
      note: "AI can make mistakes. For anything important, use the contact form.",
      thinking: "thinking…",
      error: "Something went wrong. Please try again.",
      ownerHello: "Owner mode is on. How can I help you today?",
      ownerSub: "Personal mode",
      password: "Password",
      unlock: "Unlock",
    },
    de: {
      button: "Frag meinen KI-Assistenten",
      title: "Salihs KI-Assistent",
      sub: "Antworten zu Erfahrung, Projekten und Lebenslauf",
      hello: "Hallo! Ich bin Salihs KI-Assistent. Fragen Sie mich gern zu seiner Erfahrung, seinen Projekten oder Kenntnissen.",
      chips: ["Woran arbeitet Salih?", "Was ist Klaim?", "Welche Sprachen spricht er?"],
      placeholder: "Ihre Frage…",
      note: "KI kann Fehler machen. Für Wichtiges bitte das Kontaktformular nutzen.",
      thinking: "denkt nach…",
      error: "Etwas ist schiefgelaufen. Bitte erneut versuchen.",
      ownerHello: "Owner-Modus ist aktiv. Wobei kann ich helfen?",
      ownerSub: "Persönlicher Modus",
      password: "Passwort",
      unlock: "Entsperren",
    },
    tr: {
      button: "AI asistanıma sor",
      title: "Salih'in AI asistanı",
      sub: "Deneyim, projeler ve CV hakkında cevaplar",
      hello: "Merhaba! Ben Salih'in AI asistanıyım. Deneyimi, projeleri veya yetenekleri hakkında her şeyi sorabilirsiniz.",
      chips: ["Salih ne üzerinde çalışıyor?", "Klaim nedir?", "Hangi dilleri konuşuyor?"],
      placeholder: "Sorunuzu yazın…",
      note: "AI hata yapabilir. Önemli konular için iletişim formunu kullanın.",
      thinking: "düşünüyor…",
      error: "Bir sorun oluştu. Lütfen tekrar deneyin.",
      ownerHello: "Özel mod açık. Bugün nasıl yardımcı olabilirim?",
      ownerSub: "Kişisel mod",
      password: "Şifre",
      unlock: "Aç",
    },
  };
  // A page can fix the widget language with window.SALIH_ASSISTANT_LANG (e.g. "de" on the
  // Kalkulation demo); otherwise it follows the browser language.
  const wanted = window.SALIH_ASSISTANT_LANG || (navigator.language || "en").slice(0, 2);
  const lang = TEXTS[wanted] ? wanted : "en";
  const t = TEXTS[lang];
  const PAGE = window.SALIH_ASSISTANT_PAGE || "home";
  const PAGE_TEXTS = {
    "kalkulation-demo": {
      en: { hello: "Hi! I'm Salih's AI assistant. Ask me anything about this Kalkulation demo: how prices are calculated, the markups, GAEB import/export or the technology.",
            chips: ["How is the unit price calculated?", "What does the Umlage do?", "How do I load my own GAEB file?"] },
      de: { hello: "Hallo! Ich bin Salihs KI-Assistent. Fragen Sie mich gern zu dieser Kalkulationsdemo: Rechenweg, Zuschläge, GAEB-Import/-Export oder Technik.",
            chips: ["Wie entsteht der Einheitspreis?", "Was bewirkt die Umlage?", "Wie lade ich eine eigene GAEB-Datei?"] },
      tr: { hello: "Merhaba! Ben Salih'in AI asistanıyım. Bu kalkulasyon demosu hakkında her şeyi sorabilirsiniz: hesaplama, zamlar, GAEB içe/dışa aktarma veya teknoloji.",
            chips: ["Birim fiyat nasıl hesaplanıyor?", "Umlage ne işe yarıyor?", "Kendi GAEB dosyamı nasıl yüklerim?"] },
    },
  };
  if (PAGE_TEXTS[PAGE]) Object.assign(t, PAGE_TEXTS[PAGE][lang]);
  const showLock = new URLSearchParams(location.search).has("owner");

  let ownerKey = sessionStorage.getItem("ai-owner-key") || "";
  let history = [];
  let busy = false;

  // ---------- DOM ----------
  const root = document.createElement("div");
  root.className = "ai-root";
  root.innerHTML = `
    <button class="ai-launcher" type="button" aria-label="${t.button}">
      <i class="fa fa-comments" aria-hidden="true"></i><span>${t.button}</span>
    </button>
    <section class="ai-panel" role="dialog" aria-label="${t.title}">
      <header class="ai-head">
        <span class="ai-dot"></span>
        <div><div class="ai-title">${t.title}</div><div class="ai-sub"></div></div>
        <span class="ai-spacer"></span>
        <button type="button" class="ai-lock" aria-label="Owner mode" ${showLock ? "" : "hidden"}><i class="fa fa-lock"></i></button>
        <button type="button" class="ai-close" aria-label="Close"><i class="fa fa-times"></i></button>
      </header>
      <form class="ai-unlock">
        <input type="password" placeholder="${t.password}" aria-label="${t.password}" autocomplete="current-password">
        <button type="submit">${t.unlock}</button>
      </form>
      <div class="ai-log" aria-live="polite"></div>
      <form class="ai-form">
        <textarea rows="1" placeholder="${t.placeholder}" aria-label="${t.placeholder}"></textarea>
        <button type="submit" aria-label="Send"><i class="fa fa-paper-plane"></i></button>
      </form>
      <div class="ai-note">${t.note}</div>
    </section>`;
  document.body.appendChild(root);

  const $ = (sel) => root.querySelector(sel);
  const log = $(".ai-log");
  const form = $(".ai-form");
  const input = $(".ai-form textarea");
  const sendBtn = $(".ai-form button");
  const unlockForm = $(".ai-unlock");

  // ---------- Rendering ----------
  function escapeHtml(s) {
    return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  // Minimal, safe markdown: links, bold, inline code. Everything else is plain text.
  function render(text) {
    let html = escapeHtml(text);
    html = html.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
    html = html.replace(/(^|[\s(])(https?:\/\/[^\s<)]+)/g, '$1<a href="$2" target="_blank" rel="noopener">$2</a>');
    html = html.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    html = html.replace(/`([^`]+)`/g, "<code>$1</code>");
    return html;
  }

  function addMessage(role, text) {
    const div = document.createElement("div");
    div.className = "ai-msg " + role;
    div.innerHTML = role === "user" ? escapeHtml(text) : render(text);
    log.appendChild(div);
    log.scrollTop = log.scrollHeight;
    return div;
  }

  function reset() {
    history = [];
    log.innerHTML = "";
    root.classList.toggle("ai-owner", !!ownerKey);
    $(".ai-lock i").className = ownerKey ? "fa fa-unlock" : "fa fa-lock";
    $(".ai-sub").textContent = ownerKey ? t.ownerSub : t.sub;
    addMessage("bot", ownerKey ? t.ownerHello : t.hello);
    if (!ownerKey) {
      const chips = document.createElement("div");
      chips.className = "ai-chips";
      t.chips.forEach((q) => {
        const b = document.createElement("button");
        b.type = "button";
        b.textContent = q;
        b.addEventListener("click", () => send(q));
        chips.appendChild(b);
      });
      log.appendChild(chips);
    }
  }

  // The Kalkulation demo puts a JSON summary of the current calculation (LV, prices, markups,
  // results) into a hidden element; it is sent along so the assistant can explain the numbers.
  function currentAppState() {
    if (PAGE !== "kalkulation-demo") return null;
    const el = document.getElementById("kalk-kontext");
    const text = el ? el.textContent.trim() : "";
    return text ? text.slice(0, 15000) : null;
  }

  // ---------- Network ----------
  async function send(text) {
    text = text.trim();
    if (!text || busy) return;
    busy = true;
    sendBtn.disabled = true;
    const chips = log.querySelector(".ai-chips");
    if (chips) chips.remove();

    addMessage("user", text);
    history.push({ role: "user", content: text });
    const typing = addMessage("bot typing", t.thinking);

    try {
      const headers = { "Content-Type": "application/json" };
      if (ownerKey) headers["X-Owner-Key"] = ownerKey;
      const payload = { messages: history, page: PAGE };
      const appState = currentAppState();
      if (appState) payload.app_state = appState;
      const res = await fetch(API, { method: "POST", headers, body: JSON.stringify(payload) });
      const data = await res.json().catch(() => ({}));
      typing.remove();

      if (res.status === 401) {
        ownerKey = "";
        sessionStorage.removeItem("ai-owner-key");
        history.pop();
        addMessage("err", data.error || "Wrong password");
        root.classList.remove("ai-owner");
        return;
      }
      if (!res.ok || !data.reply) {
        history.pop();
        addMessage("err", data.error || t.error);
        return;
      }
      history.push({ role: "assistant", content: data.reply });
      addMessage("bot", data.reply);
    } catch (e) {
      typing.remove();
      history.pop();
      addMessage("err", t.error);
    } finally {
      busy = false;
      sendBtn.disabled = false;
      input.focus();
    }
  }

  // ---------- Events ----------
  $(".ai-launcher").addEventListener("click", () => {
    root.classList.add("ai-open");
    if (!log.children.length) reset();
    input.focus();
  });
  $(".ai-close").addEventListener("click", () => root.classList.remove("ai-open"));
  $(".ai-lock").addEventListener("click", () => {
    if (ownerKey) {
      ownerKey = "";
      sessionStorage.removeItem("ai-owner-key");
      reset();
    } else {
      unlockForm.classList.toggle("show");
      unlockForm.querySelector("input").focus();
    }
  });
  unlockForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const pw = unlockForm.querySelector("input").value;
    if (!pw) return;
    ownerKey = pw;
    sessionStorage.setItem("ai-owner-key", pw);
    unlockForm.querySelector("input").value = "";
    unlockForm.classList.remove("show");
    reset();
  });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = input.value;
    input.value = "";
    send(text);
  });
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      form.requestSubmit();
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") root.classList.remove("ai-open");
  });
})();
