import { useState } from "react";
import { ShieldCheck, BarChart3, Leaf, Lock, Globe, HeartHandshake } from "lucide-react";

const benefits = [
  {
    icon: ShieldCheck,
    title: "Insured & Verified",
    desc: "Every farm undergoes a 3-stage audit. Investments are insured against crop failure and fraud.",
    color: "var(--sage)",
    bg: "rgba(77,139,85,0.08)",
    hoverBg: "rgba(77,139,85,0.15)",
    stat: "100% audited",
  },
  {
    icon: BarChart3,
    title: "Live Transparency",
    desc: "Track soil health, weather data, and crop growth in real time via your investor dashboard.",
    color: "var(--gold)",
    bg: "rgba(212,168,67,0.08)",
    hoverBg: "rgba(212,168,67,0.15)",
    stat: "Real-time data",
  },
  {
    icon: Lock,
    title: "Escrow-Protected Funds",
    desc: "Your capital is held in regulated escrow and only released to farmers at verified milestones.",
    color: "var(--forest)",
    bg: "rgba(26,58,42,0.07)",
    hoverBg: "rgba(26,58,42,0.13)",
    stat: "Milestone-gated",
  },
  {
    icon: Globe,
    title: "Global Farm Access",
    desc: "Diversify across crops and continents — from wheat in Kansas to coffee in Colombia.",
    color: "var(--sage)",
    bg: "rgba(77,139,85,0.08)",
    hoverBg: "rgba(77,139,85,0.15)",
    stat: "12 countries",
  },
  {
    icon: Leaf,
    title: "Sustainable Impact",
    desc: "We partner only with farms that meet our environmental and fair-trade standards.",
    color: "#0f766e",
    bg: "rgba(20,184,166,0.08)",
    hoverBg: "rgba(20,184,166,0.15)",
    stat: "Eco-certified",
  },
  {
    icon: HeartHandshake,
    title: "Farmer-First Model",
    desc: "Farmers receive fair pricing and mentorship. Your investment directly improves livelihoods.",
    color: "#7c3aed",
    bg: "rgba(139,92,246,0.08)",
    hoverBg: "rgba(139,92,246,0.15)",
    stat: "Fair trade",
  },
];

export default function Benefits() {
  const [hovered, setHovered] = useState(null);

  return (
    <section id="benefits" className="py-24 bg-section-alt">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-16 reveal">
          <span className="tag-chip mb-4 inline-block">Why AgriShares</span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold mb-4" style={{ color: "var(--forest)" }}>
            Built on Trust &amp; Transparency
          </h2>
          <p className="text-base leading-relaxed" style={{ color: "var(--muted)" }}>
            Every feature is built around one principle: you should always know exactly where your money is and how it's working.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map(({ icon: Icon, title, desc, color, bg, hoverBg, stat }, i) => (
            <div
              key={title}
              className="benefit-card p-7 reveal cursor-default"
              style={{ transitionDelay: `${i * 0.1}s` }}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
            >
              {/* Icon */}
              <div
                className="benefit-icon w-14 h-14 rounded-2xl flex items-center justify-center mb-5"
                style={{ background: hovered === i ? hoverBg : bg }}
              >
                <Icon size={24} style={{ color }} />
              </div>

              {/* Stat badge */}
              <div
                className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full mb-3"
                style={{
                  background: hovered === i ? hoverBg : bg,
                  color,
                  transition: "background 0.3s",
                }}
              >
                {stat}
              </div>

              <h3 className="font-display font-bold text-lg mb-2" style={{ color: "var(--forest)" }}>
                {title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                {desc}
              </p>

              {/* Bottom accent line */}
              <div
                className="mt-5 h-0.5 rounded-full"
                style={{
                  background: `linear-gradient(90deg, ${color}, transparent)`,
                  width: hovered === i ? "100%" : "0%",
                  transition: "width 0.4s ease",
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
