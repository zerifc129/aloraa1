(function () {
  const fab = document.getElementById("chatflowFab");
  const modal = document.getElementById("chatflow");
  const closeBtn = document.getElementById("chatflowClose");
  const form = document.getElementById("chatflowForm");
  const input = document.getElementById("chatflowInput");
  const body = document.getElementById("chatflowBody");

  if (!fab || !modal || !closeBtn || !form || !input || !body) return;

  const card = modal.querySelector(".chatflow__card");

  function nowTime() {
    try {
      return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    } catch {
      return "";
    }
  }

  function openChat() {
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    setTimeout(() => input.focus(), 50);
  }

  function closeChat() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
  }

  function scrollToBottom() {
    body.scrollTop = body.scrollHeight;
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (typeof text === "string") node.textContent = text;
    return node;
  }

  function addUserMessage(text) {
    const msg = el("div", "chatflow-msg chatflow-msg--user");
    const bubble = el("div", "chatflow-bubble", text);
    const meta = el("div", "chatflow-meta", nowTime());
    bubble.appendChild(meta);
    msg.appendChild(bubble);
    body.appendChild(msg);
    scrollToBottom();
  }

  function addBotMessage(text) {
    const msg = el("div", "chatflow-msg chatflow-msg--bot");
    msg.appendChild(el("div", "chatflow-avatar"));
    const bubble = el("div", "chatflow-bubble", text);
    const meta = el("div", "chatflow-meta", nowTime());
    bubble.appendChild(meta);
    msg.appendChild(bubble);
    body.appendChild(msg);
    scrollToBottom();
  }

  function addTyping() {
    const wrap = el("div", "chatflow-msg chatflow-msg--bot");
    wrap.appendChild(el("div", "chatflow-avatar"));

    const typing = el("div", "chatflow-typing");
    typing.appendChild(el("span"));
    typing.appendChild(el("span"));
    typing.appendChild(el("span"));

    wrap.appendChild(typing);
    body.appendChild(wrap);
    scrollToBottom();
    return wrap;
  }

  function replyFor(userText) {
    const t = userText.toLowerCase();

    if (t.includes("return") || t.includes("refund") || t.includes("policy")) {
      return "Sure — tell me the order date and item type, and I’ll explain the return window and the next steps.";
    }
    if (t.includes("hello") || t.includes("hi") || t.includes("salam")) {
      return "Hi! How can I help you today?";
    }
    if (t.includes("price") || t.includes("pricing") || t.includes("qiymət")) {
      return "I can help with pricing. Which plan or feature are you asking about?";
    }
    if (t.includes("help") || t.includes("support") || t.includes("kömək")) {
      return "Of course. Describe the issue briefly and I’ll guide you step‑by‑step.";
    }

    return "Got it. Can you share a bit more detail (what happened, and what you want to achieve)?";
  }

  fab.addEventListener("click", openChat);
  closeBtn.addEventListener("click", closeChat);

  // close on backdrop click
  modal.addEventListener("click", (e) => {
    if (card && !card.contains(e.target)) closeChat();
  });

  // close on ESC
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("is-open")) closeChat();
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = (input.value || "").trim();
    if (!text) return;

    addUserMessage(text);
    input.value = "";

    const typingWrap = addTyping();

    // simulate thinking
    const delay = Math.min(1400, 600 + text.length * 12);
    window.setTimeout(() => {
      typingWrap.remove();
      addBotMessage(replyFor(text));
    }, delay);
  });
})();