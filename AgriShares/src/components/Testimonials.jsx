import { useState, useEffect, useRef } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { testimonials } from "../data/farms";

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [dragging, setDragging] = useState(false);
  const startX = useRef(0);
  const timerRef = useRef(null);
  const total = testimonials.length;

  const go = (idx) => setCurrent((idx + total) % total);

  // Auto-rotate
  useEffect(() => {
    timerRef.current = setInterval(() => go(current + 1), 4500);
    return () => clearInterval(timerRef.current);
  }, [current]);

  // Touch/drag
  const onDragStart = (e) => { startX.current = e.touches?.[0]?.clientX ?? e.clientX; setDragging(true); };
  const onDragEnd = (e) => {
    if (!dragging) return;
    const endX = e.changedTouches?.[0]?.clientX ?? e.clientX;
    const diff = startX.current - endX;
    if (Math.abs(diff) > 40) go(current + (diff > 0 ? 1 : -1));
    setDragging(false);
  };

  return (
    <section className="py-24 overflow-hidden" style={{ background: "var(--cream)" }}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-14 reveal">
          <span className="tag-chip mb-4 inline-block">Investor Stories</span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold" style={{ color: "var(--forest)" }}>
            What Our Investors Say
          </h2>
        </div>

        {/* Desktop: 3-col grid */}
        <div className="hidden md:grid grid-cols-3 gap-6">
          {testimonials.map(({ id, name, role, avatar, quote, rating }, i) => (
            <div key={id} className="testimonial-card p-7 reveal" style={{ transitionDelay: `${i * 0.12}s` }}>
              <div className="flex gap-1 mb-4">
                {Array.from({ length: rating }).map((_, j) => (
                  <Star key={j} size={14} fill="var(--gold)" style={{ color: "var(--gold)" }} />
                ))}
              </div>
              <p className="text-sm leading-relaxed mb-6 italic" style={{ color: "var(--charcoal)" }}>
                "{quote}"
              </p>
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                  style={{ background: "linear-gradient(135deg, var(--sage), var(--forest))" }}
                >
                  {avatar}
                </div>
                <div>
                  <div className="font-semibold text-sm" style={{ color: "var(--forest)" }}>{name}</div>
                  <div className="text-xs" style={{ color: "var(--muted)" }}>{role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile: carousel */}
        <div
          className="md:hidden relative"
          onMouseDown={onDragStart} onMouseUp={onDragEnd}
          onTouchStart={onDragStart} onTouchEnd={onDragEnd}
        >
          <div className="overflow-hidden rounded-2xl">
            <div
              className="carousel-track"
              style={{ transform: `translateX(-${current * 100}%)` }}
            >
              {testimonials.map(({ id, name, role, avatar, quote, rating }) => (
                <div key={id} className="min-w-full testimonial-card p-7">
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: rating }).map((_, j) => (
                      <Star key={j} size={14} fill="var(--gold)" style={{ color: "var(--gold)" }} />
                    ))}
                  </div>
                  <p className="text-sm leading-relaxed mb-6 italic" style={{ color: "var(--charcoal)" }}>
                    "{quote}"
                  </p>
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                      style={{ background: "linear-gradient(135deg, var(--sage), var(--forest))" }}
                    >
                      {avatar}
                    </div>
                    <div>
                      <div className="font-semibold text-sm" style={{ color: "var(--forest)" }}>{name}</div>
                      <div className="text-xs" style={{ color: "var(--muted)" }}>{role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Arrows */}
          <button
            onClick={() => go(current - 1)}
            className="absolute left-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full glass flex items-center justify-center shadow-md"
            aria-label="Previous"
          >
            <ChevronLeft size={18} style={{ color: "var(--forest)" }} />
          </button>
          <button
            onClick={() => go(current + 1)}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full glass flex items-center justify-center shadow-md"
            aria-label="Next"
          >
            <ChevronRight size={18} style={{ color: "var(--forest)" }} />
          </button>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, i) => (
              <button
                key={i}
                className={`carousel-dot ${i === current ? "active" : ""}`}
                onClick={() => go(i)}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
