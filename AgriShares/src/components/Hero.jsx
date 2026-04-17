import { useEffect, useRef, useState } from "react";
import { ArrowRight, TrendingUp, Shield, Users } from "lucide-react";

const TICKER_ITEMS = [
  "🌾 Sunridge Wheat +14% ROI",
  "🥑 Verde Avocado +19% ROI",
  "☕ Highland Coffee +22% ROI",
  "🌽 Savanna Maize +16% ROI",
  "🍅 Coastal Tomato +17% ROI",
  "🌿 Delta Rice +11% ROI",
  "✅ 98% On-Time Returns",
  "🌍 12 Countries Live",
  "💰 $12M+ Total Invested",
];

const STATS = [
  { end: 12, suffix: "M+", prefix: "$", label: "Total Invested" },
  { end: 4800, suffix: "+", prefix: "", label: "Active Investors" },
  { end: 98, suffix: "%", prefix: "", label: "On-Time Returns" },
  { end: 34, suffix: "", prefix: "", label: "Active Farms" },
];

function useCountUp(end, duration = 2000, started = false) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!started) return;
    let start = null;
    const step = (ts) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      setVal(Math.floor(ease * end));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [end, duration, started]);
  return val;
}

function StatItem({ stat, started }) {
  const val = useCountUp(stat.end, 1800, started);
  return (
    <div className="text-center">
      <div className="font-display text-3xl font-bold mb-1" style={{ color: "var(--forest)" }}>
        {stat.prefix}{val.toLocaleString()}{stat.suffix}
      </div>
      <div className="text-xs font-medium" style={{ color: "var(--muted)" }}>{stat.label}</div>
    </div>
  );
}

function ParticleCanvas() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    let raf;
    const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; };
    resize();
    window.addEventListener("resize", resize);

    const particles = Array.from({ length: 55 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2.5 + 0.5,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      alpha: Math.random() * 0.5 + 0.15,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(77,139,85,${p.alpha})`;
        ctx.fill();
      });
      // draw connecting lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 110) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(77,139,85,${0.12 * (1 - dist / 110)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={ref} className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true" />;
}

export default function Hero() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [statsStarted, setStatsStarted] = useState(false);
  const statsRef = useRef(null);

  useEffect(() => {
    const onMove = (e) => setMousePos({ x: e.clientX / window.innerWidth - 0.5, y: e.clientY / window.innerHeight - 0.5 });
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setStatsStarted(true); }, { threshold: 0.4 });
    if (statsRef.current) obs.observe(statsRef.current);
    return () => obs.disconnect();
  }, []);

  const ticker = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <section id="hero" className="bg-hero min-h-screen flex flex-col justify-center pt-24 pb-16 relative overflow-hidden">
      <ParticleCanvas />

      {/* Parallax orbs */}
      <div
        className="orb w-[500px] h-[500px] top-0 -left-40 opacity-25 transition-transform duration-75"
        style={{
          background: "var(--sage)",
          transform: `translate(${mousePos.x * -30}px, ${mousePos.y * -20}px)`,
        }}
      />
      <div
        className="orb w-80 h-80 bottom-10 right-0 opacity-20 transition-transform duration-100"
        style={{
          background: "var(--gold)",
          transform: `translate(${mousePos.x * 25}px, ${mousePos.y * 15}px)`,
        }}
      />
      <div
        className="orb w-48 h-48 top-1/2 right-1/4 opacity-10 transition-transform duration-150"
        style={{
          background: "var(--forest)",
          transform: `translate(${mousePos.x * 40}px, ${mousePos.y * 30}px)`,
        }}
      />

      <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          {/* Live badge */}
          <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-8 anim-fade-in">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ background: "var(--sage)" }} />
              <span className="relative inline-flex rounded-full h-2 w-2" style={{ background: "var(--sage)" }} />
            </span>
            <span className="text-xs font-semibold tracking-wide" style={{ color: "var(--sage)" }}>
              Now live in 12 countries
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight mb-6 anim-fade-up d-100">
            Invest in Real Farms.{" "}
            <span className="shimmer">Earn Real Returns.</span>
          </h1>

          {/* Subtext */}
          <p className="text-lg sm:text-xl leading-relaxed mb-10 anim-fade-up d-200" style={{ color: "var(--muted)" }}>
            AgriShares connects you directly to verified farms and crops worldwide.
            Start from <strong style={{ color: "var(--forest)" }}>$100</strong>, track your investment live,
            and earn returns after every harvest — transparently.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14 anim-fade-up d-300">
            <a
              href="#farms"
              className="magnetic btn-gradient text-white font-semibold px-8 py-4 rounded-2xl flex items-center gap-2 text-base w-full sm:w-auto justify-center"
            >
              Browse Farms <ArrowRight size={18} />
            </a>
            <a
              href="#how-it-works"
              className="magnetic btn-outline font-semibold px-8 py-4 rounded-2xl text-base w-full sm:w-auto text-center"
            >
              How It Works
            </a>
          </div>

          {/* Trust signals */}
          <div className="flex flex-wrap items-center justify-center gap-6 mb-16 anim-fade-up d-400">
            {[
              { icon: Shield, text: "Insured Investments" },
              { icon: TrendingUp, text: "Avg. 16% ROI" },
              { icon: Users, text: "No farming experience needed" },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2 text-sm font-medium" style={{ color: "var(--muted)" }}>
                <Icon size={15} style={{ color: "var(--sage)" }} />
                {text}
              </div>
            ))}
          </div>
        </div>

        {/* Stats bar */}
        <div ref={statsRef} className="glass rounded-3xl p-6 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto anim-scale-in d-500">
          {STATS.map((stat) => (
            <StatItem key={stat.label} stat={stat} started={statsStarted} />
          ))}
        </div>
      </div>

      {/* Ticker tape */}
      <div className="ticker-wrap mt-14 py-3 border-y" style={{ borderColor: "rgba(77,139,85,0.12)", background: "rgba(77,139,85,0.04)" }}>
        <div className="ticker-track">
          {ticker.map((item, i) => (
            <span key={i} className="flex items-center gap-2 px-8 text-sm font-medium whitespace-nowrap" style={{ color: "var(--forest)" }}>
              {item}
              <span className="w-1 h-1 rounded-full inline-block" style={{ background: "var(--sage-lt)" }} />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
