import { useState } from "react";
import { Search, Wallet, Banknote, CheckCircle2 } from "lucide-react";

const steps = [
  {
    step: "01",
    icon: Search,
    title: "Choose a Farm",
    desc: "Browse verified farms filtered by crop type, location, ROI, and duration. Every farm comes with a full due-diligence report.",
    detail: "Filter by crop, country, risk level, and expected return. Each listing includes satellite imagery, soil reports, and farmer profiles.",
    color: "rgba(77,139,85,0.12)",
    iconColor: "var(--sage)",
    accent: "var(--sage)",
    bullets: ["Verified farm profiles", "Satellite monitoring", "Risk ratings"],
  },
  {
    step: "02",
    icon: Wallet,
    title: "Invest",
    desc: "Start from just $100. Funds are held in escrow and released to farmers only after verification milestones are met.",
    detail: "Secure checkout in under 2 minutes. Funds are insured and milestone-gated — you're protected at every stage.",
    color: "rgba(212,168,67,0.12)",
    iconColor: "var(--gold)",
    accent: "var(--gold)",
    bullets: ["From $100 minimum", "Escrow-protected", "Instant confirmation"],
  },
  {
    step: "03",
    icon: Banknote,
    title: "Earn Returns",
    desc: "After harvest, your principal plus returns are deposited directly to your wallet. Track everything in real time.",
    detail: "Receive harvest notifications, live crop updates, and automatic payouts. Reinvest in one click.",
    color: "rgba(26,58,42,0.1)",
    iconColor: "var(--forest)",
    accent: "var(--forest)",
    bullets: ["Auto payouts", "Live crop tracking", "Reinvest in 1 click"],
  },
];

export default function HowItWorks() {
  const [active, setActive] = useState(null);

  return (
    <section id="how-it-works" className="py-24 bg-section-alt overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-16 reveal">
          <span className="tag-chip mb-4 inline-block">Simple Process</span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold mb-4" style={{ color: "var(--forest)" }}>
            How AgriShares Works
          </h2>
          <p className="text-base leading-relaxed" style={{ color: "var(--muted)" }}>
            From browsing to earning — three steps, zero farming expertise required.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Animated SVG connector */}
          <svg
            className="hidden md:block absolute top-14 left-0 w-full pointer-events-none"
            height="4" style={{ zIndex: 0 }}
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="connGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="var(--sage)" stopOpacity="0.4" />
                <stop offset="50%" stopColor="var(--gold)" stopOpacity="0.6" />
                <stop offset="100%" stopColor="var(--sage)" stopOpacity="0.4" />
              </linearGradient>
            </defs>
            <line x1="16.5%" y1="2" x2="83.5%" y2="2" stroke="url(#connGrad)" strokeWidth="2" strokeDasharray="6 4">
              <animate attributeName="stroke-dashoffset" from="0" to="-20" dur="1.5s" repeatCount="indefinite" />
            </line>
          </svg>

          {steps.map(({ step, icon: Icon, title, desc, detail, color, iconColor, accent, bullets }, i) => (
            <div
              key={step}
              className={`step-card p-8 reveal cursor-pointer relative z-10 ${active === i ? "active" : ""}`}
              style={{ transitionDelay: `${i * 0.15}s` }}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
            >
              {/* Step number watermark */}
              <span
                className="absolute top-4 right-5 font-display text-7xl font-bold leading-none select-none pointer-events-none"
                style={{ color: accent, opacity: active === i ? 0.08 : 0.05, transition: "opacity 0.3s" }}
              >
                {step}
              </span>

              <div className="flex items-center gap-4 mb-5">
                <div
                  className="step-icon-wrap w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
                  style={{
                    background: active === i ? accent : color,
                    transition: "background 0.3s ease",
                  }}
                >
                  <Icon size={24} color={active === i ? "white" : iconColor} style={{ transition: "color 0.3s" }} />
                </div>
                <div
                  className="h-px flex-1"
                  style={{
                    background: `linear-gradient(90deg, ${accent}, transparent)`,
                    opacity: active === i ? 0.5 : 0.15,
                    transition: "opacity 0.3s",
                  }}
                />
              </div>

              <h3 className="font-display text-xl font-bold mb-3" style={{ color: "var(--forest)" }}>
                {title}
              </h3>
              <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
                {active === i ? detail : desc}
              </p>

              {/* Bullet points — visible on hover */}
              <ul
                className="flex flex-col gap-2 overflow-hidden"
                style={{
                  maxHeight: active === i ? "120px" : "0",
                  opacity: active === i ? 1 : 0,
                  transition: "max-height 0.4s ease, opacity 0.3s ease",
                }}
              >
                {bullets.map((b) => (
                  <li key={b} className="flex items-center gap-2 text-xs font-medium" style={{ color: accent }}>
                    <CheckCircle2 size={13} />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
