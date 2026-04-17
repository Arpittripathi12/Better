import { useState } from "react";
import { ArrowRight, Sprout, CheckCircle2 } from "lucide-react";

const FLOATERS = [
  { emoji: "🌾", style: { top: "12%", left: "8%",  "--dur": "6s",  "--delay": "0s",   "--size": "2.2rem" } },
  { emoji: "🥑", style: { top: "20%", right: "10%", "--dur": "7s",  "--delay": "1s",   "--size": "1.8rem" } },
  { emoji: "☕", style: { bottom: "25%", left: "14%","--dur": "8s",  "--delay": "2s",   "--size": "2rem"   } },
  { emoji: "🌽", style: { bottom: "15%", right: "8%","--dur": "5.5s","--delay": "0.5s", "--size": "2.4rem" } },
  { emoji: "🍅", style: { top: "55%", left: "5%",   "--dur": "9s",  "--delay": "1.5s", "--size": "1.6rem" } },
  { emoji: "🌿", style: { top: "40%", right: "5%",  "--dur": "7.5s","--delay": "3s",   "--size": "1.9rem" } },
];

const PERKS = ["No farming experience needed", "Withdraw anytime", "Insured & regulated"];

export default function FinalCTA() {
  const [email, setValue] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) setSent(true);
  };

  return (
    <section className="py-28 bg-dark-section relative overflow-hidden grain">
      {/* Floating emojis */}
      {FLOATERS.map(({ emoji, style }, i) => (
        <span key={i} className="float-emoji" style={style} aria-hidden="true">{emoji}</span>
      ))}

      {/* Orbs */}
      <div className="orb w-[500px] h-[500px] -top-32 -left-32 opacity-15" style={{ background: "var(--sage)" }} />
      <div className="orb w-80 h-80 -bottom-20 right-10 opacity-10" style={{ background: "var(--gold)" }} />

      {/* Grid lines overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-5"
        style={{
          backgroundImage: "linear-gradient(rgba(77,139,85,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(77,139,85,0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="max-w-3xl mx-auto px-6 text-center relative z-10 reveal">
        {/* Animated icon ring */}
        <div className="relative inline-flex items-center justify-center mb-8">
          <div
            className="absolute w-20 h-20 rounded-full anim-rotate opacity-40"
            style={{ border: "2px dashed var(--sage-lt)" }}
          />
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center anim-pulse-glow"
            style={{ background: "rgba(77,139,85,0.2)", border: "1px solid rgba(77,139,85,0.4)" }}
          >
            <Sprout size={30} style={{ color: "var(--sage-lt)" }} />
          </div>
        </div>

        <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-5 leading-tight">
          Your Next Harvest <br />
          <span className="shimmer">Starts Today</span>
        </h2>

        <p className="text-base sm:text-lg mb-8 leading-relaxed" style={{ color: "rgba(255,255,255,0.65)" }}>
          Join 4,800+ investors already earning from real farms. No experience needed — just a willingness to grow.
        </p>

        {/* Perks */}
        <div className="flex flex-wrap justify-center gap-4 mb-10">
          {PERKS.map((p) => (
            <div key={p} className="flex items-center gap-2 text-sm" style={{ color: "rgba(255,255,255,0.7)" }}>
              <CheckCircle2 size={14} style={{ color: "var(--sage-lt)" }} />
              {p}
            </div>
          ))}
        </div>

        {/* Email form */}
        {!sent ? (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto mb-6">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setValue(e.target.value)}
              placeholder="Enter your email"
              className="email-input flex-1 px-5 py-3.5 text-sm"
              aria-label="Email address"
            />
            <button
              type="submit"
              className="btn-gold text-white font-semibold px-6 py-3.5 rounded-xl flex items-center justify-center gap-2 text-sm flex-shrink-0 group"
            >
              Get Early Access
              <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </form>
        ) : (
          <div className="glass rounded-2xl px-8 py-5 max-w-md mx-auto mb-6 anim-scale-in">
            <p className="font-semibold" style={{ color: "var(--sage-lt)" }}>
              🌱 You're on the list! We'll be in touch soon.
            </p>
          </div>
        )}

        <p className="text-xs mb-10" style={{ color: "rgba(255,255,255,0.3)" }}>
          No spam. Unsubscribe anytime. Your data is never sold.
        </p>

        {/* Secondary CTA */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#farms"
            className="btn-gradient text-white font-semibold px-8 py-4 rounded-2xl flex items-center gap-2 text-sm group"
          >
            Browse Live Farms
            <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
          </a>
          <a
            href="#how-it-works"
            className="text-sm font-medium underline underline-offset-4 transition-colors duration-200"
            style={{ color: "rgba(255,255,255,0.45)" }}
          >
            Learn how it works
          </a>
        </div>
      </div>
    </section>
  );
}
