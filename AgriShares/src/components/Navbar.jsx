import { useState, useEffect } from "react";
import { Menu, X, Sprout } from "lucide-react";

const NAV_LINKS = [
  { label: "How It Works", href: "how-it-works" },
  { label: "Farms", href: "farms" },
  { label: "Benefits", href: "benefits" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Active section tracking
  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.href)).filter(Boolean);
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActiveSection(e.target.id); });
      },
      { threshold: 0.4 }
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "glass shadow-sm py-3" : "bg-transparent py-5"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 font-display font-bold text-xl" style={{ color: "var(--forest)" }}>
          <span className="w-8 h-8 rounded-lg btn-gradient flex items-center justify-center anim-pulse-glow">
            <Sprout size={16} color="white" />
          </span>
          AgriShares
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(({ label, href }) => (
            <li key={href}>
              <a
                href={`#${href}`}
                className={`nav-link text-sm ${activeSection === href ? "active-section" : ""}`}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a href="#" className="btn-outline text-sm font-semibold px-5 py-2 rounded-xl">Log In</a>
          <a href="#" className="btn-gradient text-white text-sm font-semibold px-5 py-2 rounded-xl">
            Get Started
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 rounded-lg transition-colors"
          style={{ color: "var(--forest)" }}
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div className={`mobile-menu md:hidden glass mx-4 mt-2 rounded-2xl p-5 ${open ? "open" : ""}`}>
        <ul className="flex flex-col gap-4 mb-5">
          {NAV_LINKS.map(({ label, href }) => (
            <li key={href}>
              <a
                href={`#${href}`}
                className={`nav-link text-sm font-medium ${activeSection === href ? "active-section" : ""}`}
                onClick={() => setOpen(false)}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-2">
          <a href="#" className="btn-outline text-sm font-semibold px-5 py-2.5 rounded-xl text-center">Log In</a>
          <a href="#" className="btn-gradient text-white text-sm font-semibold px-5 py-2.5 rounded-xl text-center">Get Started</a>
        </div>
      </div>
    </header>
  );
}
