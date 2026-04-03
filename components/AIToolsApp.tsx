"use client";
import React, { useState, useMemo, useEffect, useRef } from "react";

/* ─── TYPES ─────────────────────────────────────────────────────────────── */
interface Tool {
  id: number;
  name: string;
  cat: string;
  badge: string;
  free: boolean;
  paidINR: number | null;
  rating: number;
  reviews: number;
  desc: string;
  tags: string[];
  affiliate: string;
  logo: string;
}

/* ─── DATA ─────────────────────────────────────────────────────────────── */
const CATEGORIES = [
  { id: "all",       icon: "⚡", label: "All Tools" },
  { id: "writing",   icon: "✍️", label: "Writing & Copy" },
  { id: "image",     icon: "🎨", label: "Image & Design" },
  { id: "coding",    icon: "💻", label: "Coding & Dev" },
  { id: "video",     icon: "🎬", label: "Video & Media" },
  { id: "business",  icon: "📊", label: "Business & Finance" },
  { id: "education", icon: "📚", label: "Education" },
  { id: "chat",      icon: "💬", label: "AI Assistants" },
  { id: "audio",     icon: "🎙️", label: "Audio & Voice" },
];

const TOOLS: Tool[] = [
  { id:1,  name:"ChatGPT",        cat:"chat",      badge:"🔥 Most Popular",     free:true,  paidINR:1650,  rating:4.8, reviews:12400, desc:"OpenAI's flagship AI assistant. Write, code, analyze, and research anything in seconds.", tags:["GPT-4o","Free Tier","API Available"], affiliate:"https://chat.openai.com", logo:"🤖" },
  { id:2,  name:"Claude",         cat:"chat",      badge:"🧠 Best for Long Docs", free:true, paidINR:1650, rating:4.9, reviews:8200, desc:"Anthropic's AI — unmatched for long-context analysis, coding, and nuanced writing.", tags:["200K Context","Safe AI","API"], affiliate:"https://claude.ai", logo:"✨" },
  { id:3,  name:"Gemini Pro",     cat:"chat",      badge:"🇮🇳 India Friendly",   free:true,  paidINR:1900,  rating:4.6, reviews:6700, desc:"Google's AI with real-time search. Works great in Hindi and Marathi. Free on Android.", tags:["Google Search","Hindi Support","Free"], affiliate:"https://gemini.google.com", logo:"💎" },
  { id:4,  name:"Midjourney",     cat:"image",     badge:"🎨 Best Images",       free:false, paidINR:830,   rating:4.9, reviews:9100, desc:"World's best AI image generator. Used by Indian designers and ad agencies.", tags:["Discord","Photorealistic","Commercial Rights"], affiliate:"https://midjourney.com", logo:"🎭" },
  { id:5,  name:"Canva AI",       cat:"image",     badge:"🇮🇳 Hindi Templates",  free:true,  paidINR:3999,  rating:4.7, reviews:7800, desc:"Design anything in minutes with AI. Thousands of Indian festival, business templates.", tags:["Hindi Fonts","Free Tier","Magic Write"], affiliate:"https://canva.com", logo:"🖌️" },
  { id:6,  name:"Ideogram",       cat:"image",     badge:"💎 Best Free Alt",     free:true,  paidINR:665,   rating:4.5, reviews:3200, desc:"Excellent free Midjourney alternative. Great for logos, posters, and marketing creatives.", tags:["Free 10/day","Typography AI","Vector-style"], affiliate:"https://ideogram.ai", logo:"🔷" },
  { id:7,  name:"GitHub Copilot", cat:"coding",    badge:"⚡ Dev Must-Have",     free:false, paidINR:830,   rating:4.8, reviews:5600, desc:"AI pair programmer inside VS Code. Completes code, writes tests, explains bugs instantly.", tags:["VS Code","All Languages","Chat Mode"], affiliate:"https://github.com/features/copilot", logo:"🐙" },
  { id:8,  name:"Cursor",         cat:"coding",    badge:"🚀 Best AI IDE",       free:true,  paidINR:1660,  rating:4.9, reviews:4100, desc:"AI-first code editor. Write full features in plain English. Loved by indie hackers.", tags:["GPT-4","Codebase Chat","Free Tier"], affiliate:"https://cursor.sh", logo:"🖱️" },
  { id:9,  name:"v0 by Vercel",   cat:"coding",    badge:"🎯 UI Generator",      free:true,  paidINR:830,   rating:4.7, reviews:2800, desc:"Generate full React UI from text prompts. Deploy to Vercel in one click. Perfect for MVPs.", tags:["React","Tailwind","Instant Deploy"], affiliate:"https://v0.dev", logo:"▲" },
  { id:10, name:"Runway ML",      cat:"video",     badge:"🎬 AI Video King",     free:true,  paidINR:1245,  rating:4.7, reviews:3900, desc:"Edit videos with text. Remove backgrounds, generate scenes, add effects. No editing skills needed.", tags:["Gen-3","Video Editing","Green Screen"], affiliate:"https://runwayml.com", logo:"🎞️" },
  { id:11, name:"ElevenLabs",     cat:"audio",     badge:"🎙️ Best Voice AI",    free:true,  paidINR:830,   rating:4.8, reviews:5200, desc:"Clone any voice in seconds. Create Hindi, Marathi voiceovers for YouTube. Used by 1M+ creators.", tags:["Hindi Voice","Voice Clone","Commercial"], affiliate:"https://elevenlabs.io", logo:"🔊" },
  { id:12, name:"Murf AI",        cat:"audio",     badge:"🇮🇳 India Voices",     free:true,  paidINR:830,   rating:4.5, reviews:2100, desc:"Text-to-speech with natural Indian accents. Great for e-learning, ads, explainer videos.", tags:["Hindi/Tamil/Bengali","Natural Voices","PPT Sync"], affiliate:"https://murf.ai", logo:"🎵" },
  { id:13, name:"Notion AI",      cat:"writing",   badge:"📝 Best Workspace",    free:false, paidINR:830,   rating:4.7, reviews:6100, desc:"AI built into your notes and docs. Summarize meetings, write SOPs, translate in 1 click.", tags:["Workspace","Templates","Collaboration"], affiliate:"https://notion.so", logo:"📓" },
  { id:14, name:"Jasper AI",      cat:"writing",   badge:"📣 Marketing Copy",    free:false, paidINR:2900,  rating:4.5, reviews:3800, desc:"AI copywriter for ads, emails, product descriptions. Has Indian e-commerce templates.", tags:["SEO Mode","Brand Voice","Templates"], affiliate:"https://jasper.ai", logo:"📢" },
  { id:15, name:"Perplexity",     cat:"chat",      badge:"🔍 AI Search",         free:true,  paidINR:1660,  rating:4.8, reviews:5500, desc:"Google replacement with AI. Real-time web answers with citations. No more fake AI hallucinations.", tags:["Web Search","Citations","Free"], affiliate:"https://perplexity.ai", logo:"🔎" },
  { id:16, name:"Descript",       cat:"video",     badge:"✂️ Podcast Editor",    free:true,  paidINR:1245,  rating:4.6, reviews:2900, desc:"Edit video by editing the text transcript. Remove filler words, silence with one click.", tags:["Transcription","Overdub","Screen Record"], affiliate:"https://descript.com", logo:"📹" },
  { id:17, name:"Beautiful.ai",   cat:"business",  badge:"📊 Best Decks",        free:false, paidINR:1245,  rating:4.6, reviews:2200, desc:"AI presentation maker that auto-formats slides. Better than PowerPoint, loved by consultants.", tags:["Auto-Format","Templates","Collaborate"], affiliate:"https://beautiful.ai", logo:"📐" },
  { id:18, name:"Gamma",          cat:"business",  badge:"⚡ Fast Decks",        free:true,  paidINR:830,   rating:4.7, reviews:3600, desc:"Create beautiful presentations from a prompt in 30 seconds. Used by Indian startup founders.", tags:["1-Click Decks","Web Publish","Free Tier"], affiliate:"https://gamma.app", logo:"γ" },
  { id:19, name:"Grammarly",      cat:"writing",   badge:"✅ Writing Polish",    free:true,  paidINR:1490,  rating:4.6, reviews:8900, desc:"AI grammar, tone, and clarity checker. Essential for emails, reports, and professional writing.", tags:["Browser Extension","Tone Detector","Plagiarism"], affiliate:"https://grammarly.com", logo:"📝" },
  { id:20, name:"Tome",           cat:"business",  badge:"🌐 AI Storytelling",   free:true,  paidINR:830,   rating:4.4, reviews:1900, desc:"AI-powered narrative presentations. Great for pitch decks and investor storytelling.", tags:["Narrative Mode","AI Images","Embed Anything"], affiliate:"https://tome.app", logo:"📖" },
  { id:21, name:"Adobe Firefly",  cat:"image",     badge:"🔓 Safe for Biz",      free:true,  paidINR:4230,  rating:4.5, reviews:3100, desc:"Adobe's AI image tool. Commercially safe — trained only on licensed content. Part of Creative Cloud.", tags:["Commercial Safe","Photoshop Integration","Vector"], affiliate:"https://firefly.adobe.com", logo:"🔥" },
  { id:22, name:"Synthesia",      cat:"video",     badge:"🎤 AI Presenter",      free:false, paidINR:2490,  rating:4.6, reviews:2700, desc:"Create training videos with AI avatars speaking your script. No camera, no studio needed.", tags:["AI Avatar","Hindi Script","60+ Languages"], affiliate:"https://synthesia.io", logo:"🎥" },
  { id:23, name:"Otter.ai",       cat:"audio",     badge:"📋 Meeting Notes",     free:true,  paidINR:830,   rating:4.5, reviews:4200, desc:"Real-time meeting transcription and AI summaries. Connects with Zoom, Google Meet, Teams.", tags:["Auto-Transcribe","Action Items","Zoom Sync"], affiliate:"https://otter.ai", logo:"🦦" },
  { id:24, name:"Phind",          cat:"coding",    badge:"🧑‍💻 Dev Search",     free:true,  paidINR:1660,  rating:4.7, reviews:1800, desc:"AI search engine for developers. Better than Stack Overflow for debugging and coding questions.", tags:["Code Search","GPT-4","Free"], affiliate:"https://phind.com", logo:"🔬" },
  { id:25, name:"Khanmigo",       cat:"education", badge:"📚 Best Tutor",        free:false, paidINR:830,   rating:4.8, reviews:1400, desc:"AI tutor by Khan Academy. Teaches math, science, coding through Socratic questioning.", tags:["K-12","Socratic Method","Safe for Kids"], affiliate:"https://khanacademy.org/ai", logo:"🎓" },
  { id:26, name:"Duolingo Max",   cat:"education", badge:"🗣️ Language AI",       free:true,  paidINR:830,   rating:4.6, reviews:5600, desc:"AI language learning with roleplay conversations. Learn English naturally through real scenarios.", tags:["English Learning","GPT-4","Gamified"], affiliate:"https://duolingo.com", logo:"🦜" },
  { id:27, name:"Writesonic",     cat:"writing",   badge:"🇮🇳 India SEO",        free:true,  paidINR:1660,  rating:4.5, reviews:3300, desc:"AI writer with SEO tools built in. Writes Google-optimized blogs, product pages, and social posts.", tags:["SEO Checker","100+ Templates","Hindi Support"], affiliate:"https://writesonic.com", logo:"⚡" },
  { id:28, name:"Make (n8n alt)", cat:"business",  badge:"🔗 Best Automation",   free:true,  paidINR:830,   rating:4.7, reviews:2800, desc:"Connect 1,000+ apps with AI automation. Build workflows without code. India-based teams love it.", tags:["No-Code","1000+ Apps","Free Tier"], affiliate:"https://make.com", logo:"⚙️" },
];

/* ─── HELPERS ───────────────────────────────────────────────────────────── */
const Stars = ({ r }: { r: number }) => {
  const full = Math.floor(r);
  const half = r % 1 >= 0.5;
  return (
    <span style={{ fontSize: 11, letterSpacing: 1 }}>
      {"★".repeat(full)}{half ? "½" : ""}{"☆".repeat(5 - full - (half ? 1 : 0))}
    </span>
  );
};

const formatINR = (n: number): string =>
  n >= 1000 ? `₹${(n / 1000).toFixed(1)}K` : `₹${n}`;

/* ─── TOOL CARD ─────────────────────────────────────────────────────────── */
const ToolCard = ({ tool, onOpen }: { tool: Tool; onOpen: (t: Tool) => void }) => {
  const [hov, setHov] = useState(false);
  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      onClick={() => onOpen(tool)}
      style={{
        background: hov ? "rgba(255,255,255,0.07)" : "rgba(255,255,255,0.035)",
        border: `1px solid ${hov ? "rgba(255,140,0,0.5)" : "rgba(255,255,255,0.08)"}`,
        borderRadius: 14,
        padding: "20px",
        cursor: "pointer",
        transition: "all 0.22s cubic-bezier(.4,0,.2,1)",
        transform: hov ? "translateY(-3px)" : "none",
        boxShadow: hov ? "0 12px 40px rgba(255,120,0,0.15)" : "none",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {hov && (
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 50% 0%, rgba(255,140,0,0.07), transparent 60%)", pointerEvents: "none" }} />
      )}
      <div style={{ display: "flex", alignItems: "flex-start", gap: 14, marginBottom: 12 }}>
        <div style={{ width: 44, height: 44, background: "rgba(255,140,0,0.12)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>
          {tool.logo}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: "'DM Serif Display',serif", fontSize: 16, fontWeight: 700, color: "#f0e6d0", marginBottom: 3 }}>{tool.name}</div>
          <div style={{ fontSize: 11, color: "#ff9d40", fontWeight: 600, background: "rgba(255,140,0,0.1)", display: "inline-block", padding: "2px 8px", borderRadius: 20, border: "1px solid rgba(255,140,0,0.2)" }}>
            {tool.badge}
          </div>
        </div>
      </div>

      <p style={{ fontSize: 13, color: "rgba(240,230,208,0.65)", lineHeight: 1.6, margin: "0 0 14px", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
        {tool.desc}
      </p>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginBottom: 14 }}>
        {tool.tags.map((t) => (
          <span key={t} style={{ fontSize: 10, color: "rgba(255,200,100,0.7)", background: "rgba(255,200,100,0.07)", border: "1px solid rgba(255,200,100,0.15)", padding: "2px 8px", borderRadius: 20 }}>{t}</span>
        ))}
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <span style={{ color: "#ffb347", fontSize: 13 }}><Stars r={tool.rating} /></span>
          <span style={{ color: "rgba(240,230,208,0.35)", fontSize: 11, marginLeft: 6 }}>{tool.reviews.toLocaleString("en-IN")} reviews</span>
        </div>
        <div style={{ textAlign: "right" }}>
          {tool.free && <span style={{ fontSize: 10, color: "#4ade80", fontWeight: 700, marginRight: 6 }}>FREE</span>}
          {tool.paidINR && <span style={{ fontSize: 12, color: "rgba(240,230,208,0.5)" }}>{formatINR(tool.paidINR)}/mo</span>}
        </div>
      </div>
    </div>
  );
};

/* ─── MODAL ─────────────────────────────────────────────────────────────── */
const Modal = ({ tool, onClose }: { tool: Tool | null; onClose: () => void }) => {
  if (!tool) return null;
  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.75)", backdropFilter: "blur(8px)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
      <div onClick={(e) => e.stopPropagation()} style={{ background: "#13100a", border: "1px solid rgba(255,140,0,0.3)", borderRadius: 20, maxWidth: 560, width: "100%", padding: "32px", position: "relative", maxHeight: "90vh", overflowY: "auto" }}>
        <button onClick={onClose} style={{ position: "absolute", top: 16, right: 16, background: "rgba(255,255,255,0.05)", border: "none", color: "rgba(255,255,255,0.4)", width: 32, height: 32, borderRadius: 50, cursor: "pointer", fontSize: 18, display: "flex", alignItems: "center", justifyContent: "center" }}>×</button>

        <div style={{ display: "flex", gap: 16, alignItems: "center", marginBottom: 20 }}>
          <div style={{ width: 60, height: 60, background: "rgba(255,140,0,0.15)", borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28 }}>{tool.logo}</div>
          <div>
            <div style={{ fontFamily: "'DM Serif Display',serif", fontSize: 24, color: "#f0e6d0", fontWeight: 700 }}>{tool.name}</div>
            <div style={{ color: "#ff9d40", fontSize: 12, marginTop: 4 }}>{tool.badge}</div>
          </div>
        </div>

        <p style={{ color: "rgba(240,230,208,0.75)", lineHeight: 1.8, fontSize: 14, marginBottom: 20 }}>{tool.desc}</p>

        <div style={{ background: "rgba(255,255,255,0.04)", borderRadius: 12, padding: "16px 20px", marginBottom: 20 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <div>
              <div style={{ fontSize: 11, color: "rgba(240,230,208,0.35)", textTransform: "uppercase", letterSpacing: 1, marginBottom: 6 }}>Free Plan</div>
              <div style={{ fontSize: 16, color: tool.free ? "#4ade80" : "#ff6b6b", fontWeight: 700 }}>{tool.free ? "✅ Available" : "❌ Paid Only"}</div>
            </div>
            <div>
              <div style={{ fontSize: 11, color: "rgba(240,230,208,0.35)", textTransform: "uppercase", letterSpacing: 1, marginBottom: 6 }}>Paid Plan (India)</div>
              <div style={{ fontSize: 16, color: "#f0e6d0", fontWeight: 700 }}>{tool.paidINR ? `₹${tool.paidINR}/mo` : "—"}</div>
            </div>
            <div>
              <div style={{ fontSize: 11, color: "rgba(240,230,208,0.35)", textTransform: "uppercase", letterSpacing: 1, marginBottom: 6 }}>Rating</div>
              <div style={{ fontSize: 16, color: "#ffb347", fontWeight: 700 }}>{tool.rating} / 5.0</div>
            </div>
            <div>
              <div style={{ fontSize: 11, color: "rgba(240,230,208,0.35)", textTransform: "uppercase", letterSpacing: 1, marginBottom: 6 }}>Reviews</div>
              <div style={{ fontSize: 16, color: "#f0e6d0", fontWeight: 700 }}>{tool.reviews.toLocaleString("en-IN")}</div>
            </div>
          </div>
        </div>

        <div style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 12, color: "rgba(240,230,208,0.35)", marginBottom: 10, textTransform: "uppercase", letterSpacing: 1 }}>Features</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {tool.tags.map((t) => (
              <span key={t} style={{ fontSize: 12, color: "#ff9d40", background: "rgba(255,140,0,0.1)", border: "1px solid rgba(255,140,0,0.25)", padding: "5px 12px", borderRadius: 20 }}>{t}</span>
            ))}
          </div>
        </div>

        <a href={tool.affiliate} target="_blank" rel="noopener noreferrer" style={{ display: "block", textDecoration: "none" }}>
          <button style={{ width: "100%", background: "linear-gradient(135deg, #ff7b00, #ff9d40)", border: "none", color: "#1a0a00", fontWeight: 800, fontSize: 15, padding: "14px", borderRadius: 12, cursor: "pointer", fontFamily: "'DM Serif Display',serif", letterSpacing: 0.5 }}>
            Try {tool.name} Free → {tool.free ? "No Credit Card" : `From ₹${tool.paidINR}/mo`}
          </button>
        </a>
        <div style={{ textAlign: "center", fontSize: 10, color: "rgba(240,230,208,0.25)", marginTop: 10 }}>* Affiliate link — helps support this free directory</div>
      </div>
    </div>
  );
};

/* ─── NEWSLETTER ─────────────────────────────────────────────────────────── */
const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  return (
    <div style={{ background: "linear-gradient(135deg, rgba(255,100,0,0.12), rgba(255,200,0,0.08))", border: "1px solid rgba(255,140,0,0.25)", borderRadius: 20, padding: "40px 32px", textAlign: "center", margin: "48px 0" }}>
      <div style={{ fontSize: 36, marginBottom: 12 }}>📬</div>
      <h3 style={{ fontFamily: "'DM Serif Display',serif", fontSize: 26, color: "#f0e6d0", margin: "0 0 8px" }}>Weekly AI Digest</h3>
      <p style={{ color: "rgba(240,230,208,0.55)", fontSize: 14, margin: "0 0 24px" }}>
        5 new AI tools every Tuesday. INR pricing. India context. <br />
        Join <b style={{ color: "#ff9d40" }}>12,400+</b> Indian professionals.
      </p>
      {done ? (
        <div style={{ color: "#4ade80", fontSize: 16, fontWeight: 700 }}>✅ You&apos;re in! Check your inbox.</div>
      ) : (
        <div style={{ display: "flex", gap: 10, maxWidth: 400, margin: "0 auto", flexWrap: "wrap", justifyContent: "center" }}>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            style={{ flex: 1, minWidth: 200, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,140,0,0.3)", borderRadius: 10, padding: "12px 16px", color: "#f0e6d0", fontSize: 14, outline: "none", fontFamily: "'Sora',sans-serif" }}
          />
          <button
            onClick={() => email.includes("@") && setDone(true)}
            style={{ background: "linear-gradient(135deg,#ff7b00,#ffb347)", border: "none", color: "#1a0a00", fontWeight: 800, padding: "12px 24px", borderRadius: 10, cursor: "pointer", fontSize: 14, whiteSpace: "nowrap" }}
          >
            Subscribe Free →
          </button>
        </div>
      )}
    </div>
  );
};

/* ─── STATS BAR ─────────────────────────────────────────────────────────── */
const StatsBar = () => (
  <div style={{ display: "flex", justifyContent: "center", gap: "40px", flexWrap: "wrap", padding: "20px 0", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
    {([ ["28+","AI Tools Listed"], ["9","Categories"], ["100%","India Pricing"], ["Free","No Signup"] ] as [string,string][]).map(([n, l]) => (
      <div key={l} style={{ textAlign: "center" }}>
        <div style={{ fontFamily: "'DM Serif Display',serif", fontSize: 24, color: "#ff9d40", fontWeight: 700 }}>{n}</div>
        <div style={{ fontSize: 11, color: "rgba(240,230,208,0.4)", textTransform: "uppercase", letterSpacing: 1 }}>{l}</div>
      </div>
    ))}
  </div>
);

/* ─── MAIN APP ──────────────────────────────────────────────────────────── */
export default function AIToolsApp() {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("all");
  const [sort, setSort] = useState("popular");
  const [modal, setModal] = useState<Tool | null>(null);
  const [freeOnly, setFreeOnly] = useState(false);
  const [tick, setTick] = useState(0);
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const t = setInterval(() => setTick((x) => x + 1), 3000);
    return () => clearInterval(t);
  }, []);

  const headlines = [
    "Best AI Tools for Indian Freelancers",
    "Top Rated AI in India 2025",
    "Save Hours Every Day with AI",
    "AI Tools with INR Pricing — Finally",
  ];

  const filtered = useMemo(() => {
    let r = TOOLS;
    if (cat !== "all") r = r.filter((t) => t.cat === cat);
    if (freeOnly) r = r.filter((t) => t.free);
    if (query.trim()) {
      const q = query.toLowerCase();
      r = r.filter(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          t.desc.toLowerCase().includes(q) ||
          t.tags.some((tg) => tg.toLowerCase().includes(q))
      );
    }
    if (sort === "popular") r = [...r].sort((a, b) => b.reviews - a.reviews);
    if (sort === "rating")  r = [...r].sort((a, b) => b.rating - a.rating);
    if (sort === "price")   r = [...r].sort((a, b) => (a.paidINR ?? 9999) - (b.paidINR ?? 9999));
    return r;
  }, [cat, query, freeOnly, sort]);

  const heroWord = headlines[tick % headlines.length].split("for ")[1] ?? "Indian Professionals";

  return (
    <div style={{ minHeight: "100vh", background: "#0e0b07", color: "#f0e6d0" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Sora:wght@300;400;500;600;700&display=swap');
        * { box-sizing: border-box; margin:0; padding:0; }
        body { background: #0e0b07; }
        ::-webkit-scrollbar { width:5px; }
        ::-webkit-scrollbar-thumb { background:#3a2a12; border-radius:4px; }
        input::placeholder { color: rgba(240,230,208,0.3); }
        @keyframes fadeUp { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:none; } }
        @keyframes slide { 0%{transform:translateY(0);opacity:1} 40%{transform:translateY(-20px);opacity:0} 60%{transform:translateY(20px);opacity:0} 100%{transform:translateY(0);opacity:1} }
      `}</style>

      {/* NAV */}
      <nav style={{ padding: "16px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid rgba(255,255,255,0.06)", background: "rgba(14,11,7,0.92)", backdropFilter: "blur(12px)", position: "sticky", top: 0, zIndex: 50 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 32, height: 32, background: "linear-gradient(135deg,#ff7b00,#ffde59)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>⚡</div>
          <div>
            <span style={{ fontFamily: "'DM Serif Display',serif", fontSize: 18, color: "#f0e6d0", fontWeight: 700 }}>AItools</span>
            <span style={{ fontFamily: "'DM Serif Display',serif", fontSize: 18, color: "#ff9d40", fontWeight: 700 }}>.india</span>
          </div>
        </div>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <div style={{ fontSize: 11, background: "rgba(255,140,0,0.12)", border: "1px solid rgba(255,140,0,0.25)", color: "#ff9d40", padding: "4px 12px", borderRadius: 20 }}>
            🇮🇳 INR Pricing
          </div>
          <button style={{ background: "linear-gradient(135deg,#ff7b00,#ff9d40)", border: "none", color: "#1a0a00", padding: "8px 18px", borderRadius: 8, cursor: "pointer", fontWeight: 700, fontSize: 12, fontFamily: "'Sora',sans-serif" }}>
            Submit Tool
          </button>
        </div>
      </nav>

      {/* HERO */}
      <div style={{ padding: "60px 24px 40px", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 600, height: 400, background: "radial-gradient(ellipse, rgba(255,100,0,0.08) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div style={{ fontSize: 12, letterSpacing: 3, color: "#ff9d40", textTransform: "uppercase", marginBottom: 20, animation: "fadeUp 0.5s ease" }}>
          🇮🇳 India&apos;s First AI Tools Directory · With INR Pricing
        </div>
        <h1 style={{ fontFamily: "'DM Serif Display',serif", fontSize: "clamp(32px,6vw,64px)", lineHeight: 1.1, marginBottom: 16, animation: "fadeUp 0.6s ease" }}>
          <span style={{ color: "#f0e6d0" }}>Find the Best </span>
          <span style={{ background: "linear-gradient(135deg,#ff7b00,#ffde59)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>AI Tools</span>
          <br />
          <span style={{ color: "#f0e6d0" }}>for </span>
          <span key={tick} style={{ color: "#ff9d40", display: "inline-block", animation: "slide 0.6s ease" }}>
            {heroWord}
          </span>
        </h1>
        <p style={{ color: "rgba(240,230,208,0.45)", fontSize: 16, maxWidth: 500, margin: "0 auto 36px", lineHeight: 1.7, animation: "fadeUp 0.7s ease" }}>
          Curated AI tools with real Indian Rupee pricing. No dollar confusion, no fake reviews. Updated weekly.
        </p>

        {/* SEARCH */}
        <div style={{ maxWidth: 580, margin: "0 auto", position: "relative", animation: "fadeUp 0.8s ease" }}>
          <div style={{ position: "absolute", left: 18, top: "50%", transform: "translateY(-50%)", fontSize: 18, opacity: 0.4 }}>🔍</div>
          <input
            ref={searchRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tools by name, use case, or category..."
            style={{ width: "100%", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,140,0,0.3)", borderRadius: 14, padding: "18px 18px 18px 52px", color: "#f0e6d0", fontSize: 15, outline: "none", fontFamily: "'Sora',sans-serif" }}
            onFocus={(e) => (e.target.style.border = "1px solid rgba(255,140,0,0.7)")}
            onBlur={(e) => (e.target.style.border = "1px solid rgba(255,140,0,0.3)")}
          />
          {query && (
            <button onClick={() => setQuery("")} style={{ position: "absolute", right: 16, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", color: "rgba(240,230,208,0.4)", cursor: "pointer", fontSize: 20 }}>×</button>
          )}
        </div>
      </div>

      <StatsBar />

      {/* CATEGORIES */}
      <div style={{ padding: "24px 24px 0", maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 4 }}>
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              onClick={() => setCat(c.id)}
              style={{
                flexShrink: 0,
                background: cat === c.id ? "linear-gradient(135deg,#ff7b00,#ff9d40)" : "rgba(255,255,255,0.04)",
                border: cat === c.id ? "none" : "1px solid rgba(255,255,255,0.08)",
                color: cat === c.id ? "#1a0a00" : "rgba(240,230,208,0.5)",
                padding: "8px 16px", borderRadius: 20, cursor: "pointer", fontSize: 13,
                fontWeight: cat === c.id ? 700 : 400, fontFamily: "'Sora',sans-serif",
                transition: "all 0.2s", whiteSpace: "nowrap",
              }}
            >
              {c.icon} {c.label}
            </button>
          ))}
        </div>
      </div>

      {/* FILTERS */}
      <div style={{ padding: "16px 24px", maxWidth: 1100, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
        <div style={{ fontSize: 13, color: "rgba(240,230,208,0.4)" }}>
          Showing <span style={{ color: "#ff9d40", fontWeight: 700 }}>{filtered.length}</span> tools
          {query && <span> for &quot;<span style={{ color: "#f0e6d0" }}>{query}</span>&quot;</span>}
        </div>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <label style={{ display: "flex", alignItems: "center", gap: 6, cursor: "pointer", fontSize: 13, color: "rgba(240,230,208,0.5)" }}>
            <div
              onClick={() => setFreeOnly(!freeOnly)}
              style={{ width: 36, height: 20, background: freeOnly ? "linear-gradient(135deg,#ff7b00,#ff9d40)" : "rgba(255,255,255,0.08)", borderRadius: 20, position: "relative", transition: "all 0.25s", cursor: "pointer" }}
            >
              <div style={{ width: 16, height: 16, background: "white", borderRadius: 50, position: "absolute", top: 2, left: freeOnly ? 18 : 2, transition: "left 0.25s" }} />
            </div>
            Free Only
          </label>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "rgba(240,230,208,0.6)", padding: "6px 12px", borderRadius: 8, fontSize: 13, fontFamily: "'Sora',sans-serif", outline: "none", cursor: "pointer" }}
          >
            <option value="popular">Most Popular</option>
            <option value="rating">Highest Rated</option>
            <option value="price">Lowest Price</option>
          </select>
        </div>
      </div>

      {/* GRID */}
      <div style={{ padding: "0 24px 32px", maxWidth: 1100, margin: "0 auto" }}>
        {filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "80px 20px", color: "rgba(240,230,208,0.3)" }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
            <div style={{ fontSize: 18, marginBottom: 8 }}>No tools found for &quot;{query}&quot;</div>
            <div style={{ fontSize: 14 }}>Try a different search term</div>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 16 }}>
            {filtered.map((tool, i) => (
              <div key={tool.id} style={{ animation: `fadeUp 0.4s ease ${(i % 9) * 0.05}s both` }}>
                <ToolCard tool={tool} onOpen={setModal} />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* NEWSLETTER */}
      <div style={{ padding: "0 24px", maxWidth: 700, margin: "0 auto" }}>
        <Newsletter />
      </div>

      {/* BROWSE BY PROFESSION */}
      <div style={{ padding: "0 24px 60px", maxWidth: 1100, margin: "0 auto" }}>
        <h2 style={{ fontFamily: "'DM Serif Display',serif", fontSize: 28, color: "#f0e6d0", marginBottom: 6 }}>Browse by Profession</h2>
        <p style={{ color: "rgba(240,230,208,0.4)", fontSize: 14, marginBottom: 24 }}>Find AI tools curated for your role</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: 12 }}>
          {(
            [
              ["🧑‍💼", "Founders & CXOs"], ["✍️", "Content Creators"], ["💻", "Developers"],
              ["📐", "Designers"],        ["📚", "Students"],          ["🏪", "Kirana & SMBs"],
              ["📣", "Marketers"],        ["🎓", "Teachers"],          ["📋", "Consultants"],
              ["⚖️", "CA / Finance"],    ["🎨", "Freelancers"],       ["🎙️", "Podcasters"],
            ] as [string, string][]
          ).map(([e, l]) => (
            <div
              key={l}
              onClick={() => {
                setQuery(l.split(" ")[0].toLowerCase());
                searchRef.current?.focus();
              }}
              style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 12, padding: "16px", textAlign: "center", cursor: "pointer", transition: "all 0.2s" }}
              onMouseEnter={(e) => { e.currentTarget.style.border = "1px solid rgba(255,140,0,0.3)"; e.currentTarget.style.background = "rgba(255,140,0,0.06)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.border = "1px solid rgba(255,255,255,0.07)"; e.currentTarget.style.background = "rgba(255,255,255,0.03)"; }}
            >
              <div style={{ fontSize: 24, marginBottom: 8 }}>{e}</div>
              <div style={{ fontSize: 12, color: "rgba(240,230,208,0.5)" }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* FOOTER */}
      <footer style={{ borderTop: "1px solid rgba(255,255,255,0.06)", padding: "32px 24px", textAlign: "center" }}>
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 8, marginBottom: 12 }}>
          <div style={{ width: 24, height: 24, background: "linear-gradient(135deg,#ff7b00,#ffde59)", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12 }}>⚡</div>
          <span style={{ fontFamily: "'DM Serif Display',serif", fontSize: 16, color: "#f0e6d0" }}>AItools<span style={{ color: "#ff9d40" }}>.india</span></span>
        </div>
        <p style={{ fontSize: 12, color: "rgba(240,230,208,0.25)", marginBottom: 8 }}>
          India&apos;s most trusted AI tools directory. Updated weekly. INR pricing. No fluff.
        </p>
        <p style={{ fontSize: 11, color: "rgba(240,230,208,0.15)" }}>
          This site contains affiliate links. We earn a small commission when you sign up via our links — at no extra cost to you.
        </p>
      </footer>

      <Modal tool={modal} onClose={() => setModal(null)} />
    </div>
  );
}
