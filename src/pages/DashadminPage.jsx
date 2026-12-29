import React from "react";
import { LayoutGrid, Bookmark, Bell, Sparkles, Search, CircleCheck, Home, BookOpen, ChevronRight } from "lucide-react";

const DATA = {
  date: "Tuesday, Nov 10",
  name: "Ayesha",
  score: "96.4",
  summary: "1,284 verified cards · updated 2 min ago",
  alerts: 3,
  stats: [
    { label: "Verified", value: "1,284", note: "+4.2% this week", Icon: CircleCheck },
    { label: "AI answers", value: "310", note: "98% cited", Icon: Sparkles },
    { label: "New cards", value: "46", note: "12 awaiting review", Icon: BookOpen },
    { label: "Saved", value: "128", note: "6 added today", Icon: Bookmark },
  ],
  reading: [
    { title: "Onboarding playbook", meta: "Operations · 4 min left" },
    { title: "Refund policy, 2026 update", meta: "Support · 6 min left" },
    { title: "API authentication guide", meta: "Engineering · 9 min left" },
  ],
};

const caps = { fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase" };
const card = { background: "#fff", borderRadius: 22, boxShadow: "0 8px 22px rgba(40,55,90,0.09)" };
const glass = { background: "rgba(255,255,255,0.8)", border: "1px solid #fff", backdropFilter: "blur(14px)", boxShadow: "0 8px 22px rgba(40,55,90,0.12)" };

const Round = ({ label, badge, children }) => (
  <button aria-label={label} className="relative flex items-center justify-center rounded-full" style={{ ...glass, width: 42, height: 42 }}>
    {children}
    {badge > 0 && (
      <span className="absolute flex items-center justify-center rounded-full text-white" style={{ top: -4, right: -4, width: 18, height: 18, fontSize: 10, background: "#ef4444" }}>{badge}</span>
    )}
  </button>
);

const Bars = () => (
  <div className="flex items-end justify-between" style={{ height: 34, margin: "18px 0 10px" }}>
    {Array.from({ length: 24 }, (_, i) => (
      <span key={i} style={{ width: 2, borderRadius: 2, height: i < 15 ? 7 + (i % 3) : 12 + (i - 15) * 2.7, background: i < 15 ? "#cfd4dd" : "#1c2433" }} />
    ))}
  </div>
);

// Set showNav={false} inside your app if the layout already has a menu bar.
export default function DashadminPage({ showNav = true }) {
  return (
    <div className="min-h-screen" style={{ color: "#1c2433", background: "linear-gradient(180deg,#8796ad 0px,#aeb9ca 240px,#eef0f4 520px)" }}>
      <div className="mx-auto max-w-6xl px-4 md:px-8 pt-4 pb-28 md:pb-10">
        <div className="flex justify-between">
          <Round label="Menu"><LayoutGrid size={18} /></Round>
          <div className="flex gap-2">
            <Round label="Bookmarks"><Bookmark size={18} /></Round>
            <Round label="Notifications" badge={DATA.alerts}><Bell size={18} /></Round>
          </div>
        </div>

        <header className="relative pt-5">
          <p style={{ ...caps, color: "#35415a" }}>{DATA.date}</p>
          <h1 className="text-3xl md:text-5xl mt-1">Good morning, {DATA.name}</h1>
          <p className="mt-10" style={{ ...caps, color: "#35415a" }}>Knowledge trust score</p>
          <p className="text-7xl md:text-9xl font-light text-white leading-none mt-1">
            {DATA.score}<span style={{ opacity: 0.55 }}>%</span>
          </p>
          <p className="mt-2" style={{ ...caps, fontSize: 9, color: "#35415a" }}>{DATA.summary}</p>
          <img src={MASCOT} alt="Assistant mascot" className="absolute right-0 bottom-4 w-28 md:w-48"
            style={{ WebkitMaskImage: "radial-gradient(closest-side,#000 72%,transparent)", maskImage: "radial-gradient(closest-side,#000 72%,transparent)" }} />
        </header>

        <div className="grid grid-cols-2 gap-3 my-6 md:max-w-md">
          <button className="flex items-center justify-center gap-2 rounded-full py-3 text-white" style={{ ...caps, background: "linear-gradient(100deg,#0b1730,#3163a8 55%,#0b1730)" }}>
            <Sparkles size={15} /> Ask Guru AI
          </button>
          <button className="flex items-center justify-center gap-2 rounded-full py-3" style={{ ...glass, ...caps, color: "#5d6778" }}>
            <Search size={15} /> Search
          </button>
        </div>

        <div className="flex gap-3 overflow-x-auto pb-3 md:grid md:grid-cols-4 md:gap-4">
          {DATA.stats.map(({ label, value, note, Icon }) => (
            <div key={label} className="flex-shrink-0 p-4" style={{ ...card, minWidth: "43%" }}>
              <div className="flex items-center justify-between">
                <span style={{ ...caps, fontSize: 9, color: "#8b94a3" }}>{label}</span>
                <Icon size={14} />
              </div>
              <Bars />
              <p className="text-3xl">{value}</p>
              <p style={{ ...caps, fontSize: 9, color: "#8b94a3" }}>{note}</p>
            </div>
          ))}
        </div>

        <div className="flex items-end justify-between mt-5">
          <div>
            <h2 className="text-xl">Continue reading</h2>
            <p style={{ ...caps, fontSize: 9, color: "#8b94a3" }}>{DATA.reading.length} cards · today</p>
          </div>
          <button style={{ ...caps, fontSize: 10, color: "#5d6778" }}>View all</button>
        </div>
        <div className="grid gap-3 mt-3 md:grid-cols-3">
          {DATA.reading.map((r) => (
            <button key={r.title} className="flex items-center justify-between text-left p-4" style={card}>
              <span>
                <span className="block text-sm">{r.title}</span>
                <span className="block mt-1" style={{ ...caps, fontSize: 9, color: "#8b94a3" }}>{r.meta}</span>
              </span>
              <ChevronRight size={16} />
            </button>
          ))}
        </div>
      </div>

      {showNav && (
        <nav className="fixed bottom-3 left-4 right-4 flex items-center gap-3 md:hidden">
          <div className="flex flex-1 items-center justify-between rounded-full pr-6 p-2" style={glass}>
            <span className="flex items-center gap-2 rounded-full p-1 pr-4" style={{ ...caps, background: "#eef0f4" }}>
              <span className="flex items-center justify-center rounded-full text-white" style={{ width: 34, height: 34, background: "linear-gradient(135deg,#3a6db5,#0d1b33)" }}><Home size={16} /></span>
              Home
            </span>
            {[Search, BookOpen, Bookmark].map((Icon, i) => <Icon key={i} size={20} color="#7b8493" />)}
          </div>
          <div className="rounded-full border-4 border-white" style={{ width: 60, height: 60, flexShrink: 0, background: "radial-gradient(circle at 40% 35%,#8fb6ee,#21406f 50%,#08111f)" }} />
        </nav>
      )}
    </div>
  );
}

const MASCOT = "data:image/png;base64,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";