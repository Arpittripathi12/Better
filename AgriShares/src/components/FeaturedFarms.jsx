import { useRef, useState, useEffect } from "react";
import { MapPin, Clock, TrendingUp, ArrowRight } from "lucide-react";
import { farms } from "../data/farms";

const tagColors = {
  "Trending":    { bg: "rgba(77,139,85,0.12)",  color: "var(--sage)" },
  "High ROI":    { bg: "rgba(212,168,67,0.15)", color: "#9a6f1a" },
  "Almost Full": { bg: "rgba(220,60,60,0.1)",   color: "#c0392b" },
  "New":         { bg: "rgba(59,130,246,0.1)",  color: "#2563eb" },
  "Impact":      { bg: "rgba(139,92,246,0.1)",  color: "#7c3aed" },
  "Fast Cycle":  { bg: "rgba(20,184,166,0.1)",  color: "#0f766e" },
};

const FILTERS = ["All", "High ROI", "Fast Cycle", "Impact", "New"];

function useTilt(ref) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      el.style.transform = `perspective(800px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-6px) scale(1.02)`;
      el.style.boxShadow = `${-x * 20}px ${-y * 20}px 60px rgba(26,58,42,0.18)`;
    };
    const onLeave = () => {
      el.style.transform = "";
      el.style.boxShadow = "";
    };
    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => { el.removeEventListener("mousemove", onMove); el.removeEventListener("mouseleave", onLeave); };
  }, [ref]);
}

function AnimatedProgress({ percent }) {
  const ref = useRef(null);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setLoaded(true); }, { threshold: 0.5 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} className="h-1.5 rounded-full" style={{ background: "var(--cream-dk)" }}>
      <div
        className="progress-bar h-full rounded-full"
        style={{
          width: loaded ? `${percent}%` : "0%",
          transition: "width 1.4s cubic-bezier(0.22,1,0.36,1)",
        }}
      />
    </div>
  );
}

function FarmCard({ farm }) {
  const cardRef = useRef(null);
  useTilt(cardRef);
  const tag = tagColors[farm.tag] || tagColors["Trending"];

  return (
    <article
      ref={cardRef}
      className="farm-card p-6 flex flex-col gap-5 tilt-card"
      style={{ transition: "transform 0.15s ease, box-shadow 0.15s ease, border-color 0.3s ease" }}
    >
      <div className="glow-ring rounded-[20px]" />

      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0 anim-float-slow"
            style={{ background: "var(--cream-dk)", animationDuration: `${5 + Math.random() * 3}s` }}
            aria-hidden="true"
          >
            {farm.cropEmoji}
          </div>
          <div>
            <h3 className="font-display font-bold text-base leading-tight" style={{ color: "var(--forest)" }}>
              {farm.name}
            </h3>
            <div className="flex items-center gap-1 mt-0.5">
              <MapPin size={11} style={{ color: "var(--muted)" }} />
              <span className="text-xs" style={{ color: "var(--muted)" }}>{farm.location}</span>
            </div>
          </div>
        </div>
        <span
          className="text-xs font-semibold px-2.5 py-1 rounded-full flex-shrink-0"
          style={{ background: tag.bg, color: tag.color }}
        >
          {farm.tag}
        </span>
      </div>

      {/* Crop chip */}
      <div className="tag-chip self-start">{farm.cropType}</div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-2">
        <div className="rounded-xl p-3 text-center" style={{ background: "var(--cream)" }}>
          <div className="text-xs mb-1" style={{ color: "var(--muted)" }}>Min. Invest</div>
          <div className="font-bold text-sm" style={{ color: "var(--forest)" }}>${farm.minInvestment}</div>
        </div>
        <div className="rounded-xl p-3 text-center roi-pill">
          <div className="text-xs mb-1 opacity-70">Exp. ROI</div>
          <div className="font-bold text-sm flex items-center justify-center gap-0.5">
            <TrendingUp size={11} /> {farm.expectedROI}%
          </div>
        </div>
        <div className="rounded-xl p-3 text-center" style={{ background: "var(--cream)" }}>
          <div className="text-xs mb-1" style={{ color: "var(--muted)" }}>Duration</div>
          <div className="font-bold text-sm flex items-center justify-center gap-0.5" style={{ color: "var(--forest)" }}>
            <Clock size={11} /> {farm.duration}
          </div>
        </div>
      </div>

      {/* Progress */}
      <div>
        <div className="flex justify-between text-xs mb-1.5" style={{ color: "var(--muted)" }}>
          <span>Funded</span>
          <span className="font-semibold" style={{ color: "var(--forest)" }}>{farm.fundedPercent}%</span>
        </div>
        <AnimatedProgress percent={farm.fundedPercent} />
      </div>

      {/* CTA */}
      <a
        href="#"
        className="btn-gradient text-white text-sm font-semibold py-3 rounded-xl flex items-center justify-center gap-2 mt-auto group"
        aria-label={`Invest in ${farm.name}`}
      >
        Invest Now
        <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
      </a>
    </article>
  );
}

export default function FeaturedFarms() {
  const [activeFilter, setActiveFilter] = useState("All");
  const filtered = activeFilter === "All" ? farms : farms.filter((f) => f.tag === activeFilter);

  return (
    <section id="farms" className="py-24" style={{ background: "var(--cream)" }}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 reveal">
          <div>
            <span className="tag-chip mb-4 inline-block">Live Opportunities</span>
            <h2 className="font-display text-4xl sm:text-5xl font-bold" style={{ color: "var(--forest)" }}>
              Featured Farms
            </h2>
            <p className="mt-3 text-base max-w-md" style={{ color: "var(--muted)" }}>
              Every farm is audited, insured, and monitored throughout the growing cycle.
            </p>
          </div>
          <a href="#" className="btn-outline font-semibold px-6 py-3 rounded-xl text-sm self-start sm:self-auto flex-shrink-0">
            View All Farms
          </a>
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap gap-2 mb-10 reveal">
          {FILTERS.map((f) => (
            <button
              key={f}
              className={`filter-tab ${activeFilter === f ? "active" : ""}`}
              onClick={() => setActiveFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((farm, i) => (
            <div
              key={farm.id}
              className="reveal"
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              <FarmCard farm={farm} />
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16" style={{ color: "var(--muted)" }}>
            <p className="text-4xl mb-3">🌱</p>
            <p className="font-medium">No farms match this filter right now.</p>
          </div>
        )}
      </div>
    </section>
  );
}
