// ===================================================
//  EDA AI CHATBOT — chatbot.js
// ===================================================

const CHATBOT_STORAGE_KEY = 'eda_data';
const CHATBOT_SESSION_KEY = 'eda_chat_history';

// ---- Load site data from localStorage ----
function getChatData() {
  try {
    const saved = JSON.parse(localStorage.getItem(CHATBOT_STORAGE_KEY) || '{}');
    return {
      programs:  saved.programs  || [],
      seasonal:  saved.seasonal  || [],
      contact:   saved.contact   || { address: 'Kigali, Rwanda', phone: '+250 788 539 102', email: 'espoireda@gmail.com', whatsapp: '+250 785 310 052' },
      about:     saved.about     || {},
      stats:     saved.stats     || [],
      partners:  saved.partners  || [],
      chatbot:   saved.chatbot   || {}
    };
  } catch { return { programs:[], seasonal:[], contact:{}, about:{}, stats:[], partners:[], chatbot:{} }; }
}

// ---- Build knowledge base from site data ----
function buildKnowledge() {
  const d = getChatData();
  const c = d.chatbot;

  const botName    = c.name     || 'EDA Assistant';
  const greeting   = c.greeting || `Hello! 👋 I'm **${botName}**, your guide to Espoir De L'Avenir. How can I help you today?`;

  const programList = d.programs.map((p, i) =>
    `• **${p.title}** — ${p.desc} [Learn more](program.html?id=${i})`
  ).join('\n');

  const seasonalList = d.seasonal.map(s =>
    `• **${s.title}** — ${s.desc}`
  ).join('\n');

  const statList = d.stats.map(s =>
    `• **${s.count.toLocaleString()}+** ${s.label}`
  ).join('\n');

  const partnerList = (d.partners || [])
    .map(p => typeof p === 'string' ? p : p.name)
    .join(', ');

  const phone    = d.contact.phone    || '+250 788 539 102';
  const email    = d.contact.email    || 'espoireda@gmail.com';
  const whatsapp = d.contact.whatsapp || '+250 785 310 052';
  const address  = d.contact.address  || 'Kigali, Rwanda';

  return { botName, greeting, programList, seasonalList, statList, partnerList, phone, email, whatsapp, address, customQA: c.customQA || [] };
}

// ---- Intent matching ----
function matchIntent(msg, kb) {
  const t = msg.toLowerCase().trim();

  // Custom Q&A from admin (highest priority)
  for (const qa of kb.customQA) {
    if (qa.q && qa.a && t.includes(qa.q.toLowerCase())) {
      return qa.a;
    }
  }

  // Greetings
  if (/^(hi|hello|hey|salam|salut|bonjour|good\s*(morning|afternoon|evening)|greetings)/i.test(t)) {
    return `Hello! 👋 Great to meet you! I'm here to help you learn about **Espoir De L'Avenir (EDA)**.\n\nWhat would you like to know?`;
  }

  // About EDA
  if (/\b(what is eda|who is eda|about eda|about you|espoir|avenir|what do you do|organization|ngo|charity)\b/.test(t)) {
    return `**Espoir De L'Avenir (EDA)** means *"Hope for the Future"* in French. 🌟\n\nWe are a registered Rwandan NGO (RGB Certificate No: 223/RGB/NGO/IP/04/2018), founded in **2014**, dedicated to empowering vulnerable communities through:\n\n• Education & Scholarships\n• Healthcare\n• Economic Empowerment\n• Youth & Women programs\n• Water & Sanitation\n• Seasonal relief\n\nWould you like to know more about any specific program?`;
  }

  // Programs
  if (/\b(program|programmes|service|what you offer|initiative|project|education|healthcare|orphan|water|women|youth|dawat|seasonal|economic)\b/.test(t)) {
    if (!kb.programList) return `We run several impactful programs. Visit our [Programs section](index.html#programs) to learn more.`;
    return `Here are our current programs:\n\n${kb.programList}\n\nClick **Learn More** on any program for full details, or ask me about a specific one!`;
  }

  // Donate
  if (/\b(donat|give|contribut|support|fund|sponsor|pay|money|help us|how to help)\b/.test(t)) {
    return `💖 Thank you for wanting to support EDA!\n\nYou can donate through:\n\n🏦 **Bank Transfer**\n• Bank of Kigali | Account: 100010064826\n• IBAN: RW74 0401 0001 0064 8268 40\n• SWIFT: BKIGRWRW\n\n📱 **MTN MoMo** — Dial *182# or use the MoMo app\n\n💬 **WhatsApp** — [${kb.whatsapp}](https://wa.me/${kb.whatsapp.replace(/\D/g,'')})\n\nOr visit our full [Donate Page](donate.html) for all options!`;
  }

  // Contact
  if (/\b(contact|reach|call|phone|email|address|location|where|whatsapp|message us|get in touch)\b/.test(t)) {
    return `📍 You can reach us at:\n\n• **Address:** ${kb.address}\n• **Phone:** ${kb.phone}\n• **Email:** ${kb.email}\n• **WhatsApp:** ${kb.whatsapp}\n\nOr [send us a message](index.html#contact) directly on our website!`;
  }

  // Seasonal programs
  if (/\b(seasonal|iftar|ramadan|qurban|udhiyat|eid|best days|zakat|feast)\b/.test(t)) {
    if (!kb.seasonalList) return `We run several seasonal programs throughout the year. [View them here](index.html#seasonal)`;
    return `🌙 Our seasonal programs:\n\n${kb.seasonalList}\n\nYour donation helps make these possible — [Donate here](donate.html)!`;
  }

  // Stats / impact
  if (/\b(impact|how many|statistic|number|people|helped|beneficiar|achieve|result|accomplishment)\b/.test(t)) {
    if (!kb.statList) return `EDA has helped thousands of people across Rwanda. [See our impact](index.html#stats)`;
    return `📊 Here's the impact we've made so far:\n\n${kb.statList}\n\nAnd we're growing every day thanks to supporters like you! 🙏`;
  }

  // Partners
  if (/\b(partner|collaboration|work with|support us|sponsor|affili)\b/.test(t)) {
    return `🤝 EDA proudly works with:\n\n${kb.partnerList}\n\nThese partnerships help us expand our reach and impact across Rwanda.`;
  }

  // Gallery
  if (/\b(photo|picture|gallery|image|see your work|evidence)\b/.test(t)) {
    return `📸 You can see our work in action in our [Photo Gallery](index.html#gallery) — real moments from our programs across Rwanda!`;
  }

  // Volunteer
  if (/\b(volunteer|join|work with you|intern|help out|get involved)\b/.test(t)) {
    return `❤️ We love volunteers! If you'd like to get involved with EDA:\n\n• **Email us:** ${kb.email}\n• **WhatsApp:** ${kb.whatsapp}\n• **Phone:** ${kb.phone}\n\nTell us your skills and availability and we'll find the best way for you to contribute!`;
  }

  // Registration / legal
  if (/\b(register|legal|certificate|rgb|governance|official|recogni)\b/.test(t)) {
    return `✅ EDA is an officially registered NGO in Rwanda:\n\n• **Registration:** RGB Certificate No: 223/RGB/NGO/IP/04/2018\n• **Founded:** 2014\n• **Registered with:** Rwanda Governance Board`;
  }

  // Thank you
  if (/\b(thank|thanks|merci|shukran|appreciate)\b/.test(t)) {
    return `You're very welcome! 😊 It's our pleasure to help. Is there anything else you'd like to know about EDA?`;
  }

  // Bye
  if (/\b(bye|goodbye|see you|later|exit|close)\b/.test(t)) {
    return `Goodbye! 👋 Thank you for your interest in Espoir De L'Avenir. Together for our better future! 🌟`;
  }

  // Fallback
  return `I'm not sure I understood that, but I'm happy to help! Try asking about:\n\n• Our **programs**\n• How to **donate**\n• **Contact** information\n• Our **impact** & stats\n• **Seasonal** programs\n• **Volunteer** opportunities\n\nOr [contact us directly](index.html#contact) and we'll get back to you!`;
}

// ---- Format markdown-like text ----
function formatMsg(text) {
  return text
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2" target="_blank">$1</a>')
    .replace(/\n/g, '<br>');
}

// ---- Chatbot widget ----
(function initChatbot() {
  // Inject HTML
  const html = `
    <button class="chatbot-toggle" id="chatbotToggle" aria-label="Open chat">
      <i class="fas fa-comment-dots chat-icon"></i>
      <i class="fas fa-times close-icon"></i>
      <span class="chatbot-notif" id="chatNotif"></span>
    </button>

    <div class="chatbot-window" id="chatbotWindow">
      <div class="chatbot-header">
        <div class="chatbot-avatar"><i class="fas fa-robot"></i></div>
        <div class="chatbot-header-info">
          <h4 id="chatbotName">EDA Assistant</h4>
          <span class="chatbot-status">Online — ready to help</span>
        </div>
        <button class="chatbot-close-btn" id="chatbotClose"><i class="fas fa-times"></i></button>
      </div>

      <div class="chatbot-messages" id="chatMessages"></div>

      <div class="quick-replies" id="quickReplies">
        <button class="quick-reply-btn" data-msg="What programs do you have?">Our Programs</button>
        <button class="quick-reply-btn" data-msg="How can I donate?">Donate</button>
        <button class="quick-reply-btn" data-msg="How can I contact you?">Contact Us</button>
        <button class="quick-reply-btn" data-msg="What impact have you made?">Our Impact</button>
        <button class="quick-reply-btn" data-msg="How can I volunteer?">Volunteer</button>
      </div>

      <div class="chatbot-input-area">
        <input class="chatbot-input" id="chatInput" type="text" placeholder="Ask me anything..." autocomplete="off" />
        <button class="chatbot-send" id="chatSend"><i class="fas fa-paper-plane"></i></button>
      </div>
    </div>
  `;
  const wrapper = document.createElement('div');
  wrapper.innerHTML = html;
  document.body.appendChild(wrapper);

  // ---- State ----
  const kb       = buildKnowledge();
  const toggle   = document.getElementById('chatbotToggle');
  const window_  = document.getElementById('chatbotWindow');
  const close_   = document.getElementById('chatbotClose');
  const messages = document.getElementById('chatMessages');
  const input    = document.getElementById('chatInput');
  const sendBtn  = document.getElementById('chatSend');
  const notif    = document.getElementById('chatNotif');
  let   isOpen   = false;
  let   greeted  = false;

  // Set bot name
  const nameEl = document.getElementById('chatbotName');
  if (nameEl) nameEl.textContent = kb.botName;

  // ---- Open / Close ----
  function openChat() {
    isOpen = true;
    toggle.classList.add('open');
    window_.classList.add('open');
    if (notif) notif.remove();
    input.focus();
    if (!greeted) {
      greeted = true;
      setTimeout(() => addBotMsg(kb.greeting), 400);
    }
  }

  function closeChat() {
    isOpen = false;
    toggle.classList.remove('open');
    window_.classList.remove('open');
  }

  toggle.addEventListener('click', () => isOpen ? closeChat() : openChat());
  close_.addEventListener('click', closeChat);

  // ---- Add messages ----
  function addBotMsg(text, delay = 0) {
    // Show typing
    const typing = document.createElement('div');
    typing.className = 'msg bot';
    typing.innerHTML = `
      <div class="msg-avatar"><i class="fas fa-robot"></i></div>
      <div class="typing-bubble"><span></span><span></span><span></span></div>`;
    messages.appendChild(typing);
    scrollBottom();

    const wait = delay + 600 + Math.min(text.length * 8, 1200);
    setTimeout(() => {
      typing.remove();
      const el = document.createElement('div');
      el.className = 'msg bot';
      el.innerHTML = `
        <div class="msg-avatar"><i class="fas fa-robot"></i></div>
        <div class="msg-bubble">${formatMsg(text)}</div>`;
      messages.appendChild(el);
      scrollBottom();
    }, wait);
  }

  function addUserMsg(text) {
    const el = document.createElement('div');
    el.className = 'msg user';
    el.innerHTML = `<div class="msg-bubble">${escapeHtml(text)}</div>`;
    messages.appendChild(el);
    scrollBottom();
    // Hide quick replies after first user message
    const qr = document.getElementById('quickReplies');
    if (qr) qr.style.display = 'none';
  }

  function scrollBottom() {
    setTimeout(() => { messages.scrollTop = messages.scrollHeight; }, 50);
  }

  function escapeHtml(s) {
    return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  }

  // ---- Send message ----
  function sendMessage(text) {
    text = text.trim();
    if (!text) return;
    addUserMsg(text);
    input.value = '';
    const reply = matchIntent(text, kb);
    addBotMsg(reply);
  }

  sendBtn.addEventListener('click', () => sendMessage(input.value));
  input.addEventListener('keydown', e => { if (e.key === 'Enter') sendMessage(input.value); });

  // Quick reply buttons
  document.addEventListener('click', e => {
    if (e.target.classList.contains('quick-reply-btn')) {
      const msg = e.target.getAttribute('data-msg');
      if (msg) sendMessage(msg);
    }
  });

  // ---- Show notif dot after 3s to grab attention ----
  setTimeout(() => {
    if (!isOpen && notif && notif.parentElement) {
      notif.style.display = 'block';
    }
  }, 3000);

})();
