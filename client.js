
const CAREER_FAQ = {
  "i don’t know which career is right for me": "No worries! Tell me about your interests and skills, and I’ll suggest suitable careers.",
  "what jobs can i get with my skills?": "Share your skills and experience, and I’ll recommend jobs that match you.",
  "i’m confused between two career paths": "I can help you compare them based on growth, skills, and your interests.",
  "is this field still worth pursuing?": "I can analyze industry trends and tell you if it’s promising right now.",
  "what should i learn to get a good job?": "Let’s identify the in-demand skills for your target role and make a learning plan.",
  "which career has good growth in the future?": "I can show careers with strong growth potential based on market trends.",
  "i’m a student, what should i do to get a job?": "Focus on projects, internships, and relevant skills; I can create a step-by-step plan.",
  "what skills should i learn as a fresher?": "I can suggest the most valuable skills for your target role and industry.",
  "how do i get my first internship?": "Build projects, network, and apply to internships; I can guide you with applications.",
  "what projects should i build?": "I can suggest projects that showcase your skills and make your resume stand out.",
  "how do i prepare for placements?": "Practice coding, aptitude, and interview questions; I can provide a tailored prep plan.",
  "is my degree enough or do i need extra skills?": "I can assess your degree and suggest any additional skills to stay competitive.",
  "can you help me make my resume?": "Yes! Share your details, and I’ll create a professional, ATS-friendly resume.",
  "is my resume ats-friendly?": "I can review it and ensure it passes ATS systems effectively.",
  "what skills should i add to my resume?": "I’ll suggest skills that match your target role and industry.",
  "can you improve my resume summary?": "I can rewrite your summary to highlight impact and key achievements.",
  "why am i not getting interview calls?": "I can analyze your resume and suggest improvements to increase interview calls.",
  "how do i tailor my resume for a job role?": "I’ll show you how to match keywords and highlight relevant experience.",
  "what interview questions should i prepare?": "I can generate role-specific interview questions for you.",
  "can you take a mock interview?": "Yes! I’ll ask one question at a time and give feedback after each answer.",
  "how do i answer hr questions?": "I’ll provide sample answers and tips for common HR questions.",
  "how do i explain gaps in my resume?": "I can guide you to explain gaps confidently and professionally.",
  "what are common interview mistakes?": "I’ll share mistakes to avoid and how to present yourself effectively.",
  "how do i improve my communication skills?": "I can suggest exercises, resources, and feedback tips to enhance your skills.",
  "i want to switch my job, where do i start?": "First, define your target role and skills, then update your resume and prepare for interviews.",
  "how do i move to a higher-paying role?": "Focus on skill growth, certifications, and networking; I can help create a strategy.",
  "what skills do i need for promotion?": "I’ll identify key skills and experiences needed for the next level in your career.",
  "is it a good time to switch jobs?": "I can analyze market trends and your readiness to give advice on timing.",
  "how do i negotiate salary?": "I’ll guide you on research, highlighting achievements, and negotiating confidently.",
  "how do i transition to another industry?": "I can help you map transferable skills and create a plan to switch industries.",
  "which skills are in demand right now?": "Top skills include AI, Data Analytics, Cloud Computing, Cybersecurity, and Communication.",
  "is ai going to replace this job?": "I can analyze trends and explain the potential impact of AI on your role.",
  "what industries are growing?": "I’ll highlight high-growth industries and opportunities based on current trends.",
  "is this role oversaturated?": "I can evaluate job demand and competition to advise on market saturation.",
  "what salary can i expect?": "I can provide realistic estimates based on role, experience, and location.",
  "which tools should i learn in 2025?": "I can suggest tools and technologies likely to be in high demand next year.",
  "i feel stuck in my career": "Let’s assess your skills and goals, then plan steps to move forward.",
  "i’m scared of interviews": "I can provide mock practice, tips, and confidence-building exercises.",
  "i keep getting rejected": "I can analyze your resume and interview approach to identify improvements.",
  "am i too late to switch careers?": "It’s never too late; I can guide you with a step-by-step transition plan.",
  "i feel underqualified": "I can help you build the necessary skills and confidence for your target roles.",
  "how do i stay motivated?": "I can suggest strategies, small goals, and tracking methods to keep you motivated.",
  "what jobs should i apply for?": "I’ll suggest roles that match your skills, experience, and career goals.",
  "am i ready to apply?": "I can review your resume and skills to confirm readiness for applications.",
  "which roles fit my profile?": "I’ll match your skills and experience to suitable roles and explain why.",
  "how many jobs should i apply to daily?": "I recommend a steady pace, e.g., 5–10 quality applications per day.",
  "can you help me with cover letters?": "Yes! I can draft or improve cover letters tailored to each job.",
  "how do i apply effectively?": "I’ll guide you on resume, cover letter, networking, and tracking applications.",
  "create a learning roadmap for me": "I can create a step-by-step learning plan based on your skills and goals.",
  "what should i learn first?": "I’ll prioritize skills to learn first based on your target role and experience.",
  "how long will it take to become job-ready?": "I can estimate timelines based on skills, experience, and effort level.",
  "what certifications matter?": "I’ll suggest certifications valued by employers in your target industry.",
  "are online courses worth it?": "Yes, if chosen carefully; I can recommend high-quality courses for your goals.",
  "what can you help me with?": "I can assist with career guidance, resumes, interview prep, job search, and learning plans.",
  "can you review my resume?": "Yes! Share it and I’ll provide actionable feedback for improvement.",
  "can you conduct a mock interview?": "Absolutely! I’ll ask questions one by one and give feedback after each.",
  "how accurate is your advice?": "I provide guidance based on current trends, best practices, and industry knowledge.",
  "can you remember my progress?": "I can track your progress within this session and provide ongoing recommendations."
};

function normalizeText(s) {
  return s
    .toLowerCase()
    .replace(/[^\w\s']/g, "") 
    .replace(/\s+/g, " ")
    .trim();
}

function tokenize(s) {
  const stop = new Set(["the","a","an","is","are","to","for","and","of","in","on","with","i","me","my","you","your","it"]);
  return normalizeText(s)
    .split(" ")
    .filter(t => t && !stop.has(t));
}

function jaccard(aTokens, bTokens) {
  const A = new Set(aTokens);
  const B = new Set(bTokens);
  const inter = [...A].filter(x => B.has(x)).length;
  const union = new Set([...A, ...B]).size;
  return union === 0 ? 0 : inter / union;
}

function getTopMatches(text, n = 6) {
  const tTokens = tokenize(text);
  const tNorm = normalizeText(text);
  const results = [];
  for (const key in CAREER_FAQ) {
    const kTokens = tokenize(key);
    const j = jaccard(tTokens, kTokens);
    const kNorm = normalizeText(key);
    let boost = 0;
    if (kNorm.includes(tNorm) || tNorm.includes(kNorm)) boost = 0.18;
    const score = j + boost;
    results.push({ key, answer: CAREER_FAQ[key], score });
  }
  results.sort((a,b) => b.score - a.score);
  return results.slice(0, n).filter(r => r.score > 0.12); 
}

function debounce(fn, ms = 180) {
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), ms);
  };
}

document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("input");
  const messages = document.getElementById("messages");
  const sendBtn = document.getElementById("sendBtn");
  const flagManual = document.getElementById("flagManual");
  const manualPanel = document.getElementById("manualPanel");
  const manualReply = document.getElementById("manualReply");
  const sendManualBtn = document.getElementById("sendManualBtn");
  const suggestionsList = document.getElementById("suggestionsList");
  const requestManualBtn = document.getElementById("requestManualBtn");

  let pendingManual = null; 

  function appendMessage(text, cls = "") {
    const el = document.createElement("div");
    el.className = cls;
    el.textContent = text;
    messages.appendChild(el);
    messages.scrollTop = messages.scrollHeight;
    return el;
  }

  function renderSuggestions(items) {
    if (!items || items.length === 0) {
      suggestionsList.style.display = "none";
      suggestionsList.innerHTML = "";
      requestManualBtn && (requestManualBtn.style.display = "none");
      return;
    }
    suggestionsList.innerHTML = "";
    items.forEach(it => {
      const div = document.createElement("div");
      div.className = "suggestion-item";
      div.textContent = it.key;
      div.dataset.answer = it.answer;
      div.dataset.score = String(it.score);
      div.addEventListener("click", () => {
        
        input.value = it.key;
        suggestionsList.style.display = "none";
        input.focus();
      });
      suggestionsList.appendChild(div);
    });
    suggestionsList.style.display = "block";
  }

  const onType = debounce(() => {
    const text = input.value.trim();
    if (text.length < 2) {
      renderSuggestions(null);
      return;
    }
    const candidates = getTopMatches(text, 6);
    renderSuggestions(candidates);

    const top = getTopMatches(text, 1);
    const showManual = !(top && top.length > 0 && top[0].score >= 0.34);
    if (requestManualBtn) {
      requestManualBtn.style.display = showManual ? "inline-block" : "none";
    }
  }, 150);

  if (requestManualBtn) {
    requestManualBtn.addEventListener("click", () => {
      flagManual.checked = true;
      sendMessage();
      requestManualBtn.style.display = "none";
    });
  }
  input.addEventListener("input", onType);

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".suggestions")) {
      suggestionsList.style.display = "none";
    }
  });

  async function sendMessage() {
    const userText = input.value.trim();
    if (!userText) return;
    appendMessage("You: " + userText, "user");
    input.value = "";
    renderSuggestions(null);

    requestManualBtn && (requestManualBtn.style.display = "none");

    if (flagManual.checked) {

      const pendingEl = appendMessage("Awaiting manual reply...", "pending");
      pendingManual = { el: pendingEl, userText };
      manualPanel.style.display = "block";
      manualReply.focus();
      flagManual.checked = false;
      return;
    }

    const top = getTopMatches(userText, 1);
    if (top && top.length > 0 && top[0].score >= 0.34) {
      appendMessage("Bot: " + top[0].answer, "bot");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userText })
      });
      if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
      const data = await res.json();
      appendMessage("Bot: " + (data.reply ?? "No reply"), "bot");
    } catch (err) {
      appendMessage("Error: " + err.message, "error");
      console.error("Fetch error:", err);
    }
  }

  sendBtn.addEventListener("click", sendMessage);
  input.addEventListener("keydown", (e) => { if (e.key === "Enter") sendMessage(); });

  sendManualBtn.addEventListener("click", () => {
    if (!pendingManual) return;
    const replyText = manualReply.value.trim();
    if (!replyText) return;
  
    pendingManual.el.textContent = "Bot: " + replyText;
    pendingManual.el.className = "bot";
    pendingManual = null;
    manualReply.value = "";
    manualPanel.style.display = "none";
  });
});
