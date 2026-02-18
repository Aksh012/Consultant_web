import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";

// ── Tailwind + Google Fonts injected via style tag ──────────────────────────
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@300;400;500;600&display=swap');

    * { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; }
    body { font-family: 'DM Sans', sans-serif; color: #1a1a2e; overflow-x: hidden; }

    .font-display { font-family: 'Playfair Display', serif; }

    /* Counter animation */
    @keyframes countUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
    .count-animate { animation: countUp 0.8s ease forwards; }

    /* Hero overlay */
    .hero-overlay {
      background: linear-gradient(135deg, rgba(10,30,70,0.88) 0%, rgba(20,60,120,0.72) 60%, rgba(10,30,70,0.55) 100%);
    }

    /* Nav underline */
    .nav-link::after {
      content: ''; display: block; height: 2px; width: 0;
      background: #4a9eff; transition: width 0.3s ease;
    }
    .nav-link:hover::after { width: 100%; }

    /* Button shine */
    .btn-shine {
      position: relative; overflow: hidden;
    }
    .btn-shine::before {
      content: ''; position: absolute; top: 0; left: -100%;
      width: 60%; height: 100%;
      background: linear-gradient(120deg, transparent, rgba(255,255,255,0.25), transparent);
      transition: left 0.5s ease;
    }
    .btn-shine:hover::before { left: 140%; }

    /* Card hover lift */
    .card-lift { transition: transform 0.3s ease, box-shadow 0.3s ease; }
    .card-lift:hover { transform: translateY(-6px); box-shadow: 0 20px 40px rgba(0,50,120,0.15); }

    /* Fade in sections */
    @keyframes fadeInUp { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: translateY(0); } }
    .fade-in { opacity: 0; }
    .fade-in.visible { animation: fadeInUp 0.7s ease forwards; }

    /* Background patterns */
    .bg-dots {
      background-image: radial-gradient(circle, rgba(74,158,255,0.12) 1px, transparent 1px);
      background-size: 30px 30px;
    }

    /* Divider wave */
    .wave-divider { line-height: 0; }

    /* Metric card gradient border */
    .metric-card {
      background: white;
      border-radius: 16px;
      position: relative;
      z-index: 0;
    }
    .metric-card::before {
      content: ''; position: absolute; inset: 0;
      border-radius: 16px; padding: 2px;
      background: linear-gradient(135deg, #4a9eff, #0a3d8f);
      -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
      -webkit-mask-composite: xor; mask-composite: exclude;
      z-index: -1;
    }

    /* Mobile menu */
    .mobile-menu { transition: max-height 0.4s ease, opacity 0.4s ease; }
  `}</style>
);

// ── Reusable animated counter ───────────────────────────────────────────────
function AnimatedCounter({ target, suffix = "" }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 2000;
          const step = target / (duration / 16);
          let current = 0;
          const timer = setInterval(() => {
            current += step;
            if (current >= target) {
              setCount(target);
              clearInterval(timer);
            } else setCount(Math.floor(current));
          }, 16);
        }
      },
      { threshold: 0.5 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

// ── Fade-in on scroll ───────────────────────────────────────────────────────
function FadeIn({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.animationDelay = `${delay}ms`;
          el.classList.add("visible");
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);
  return (
    <div ref={ref} className={`fade-in ${className}`}>
      {children}
    </div>
  );
}

// ── Navigation ──────────────────────────────────────────────────────────────
function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const links = ["Home", "About Us", "Contact"];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-[#0a1e46] shadow-2xl" : "bg-[#0a1e46]/80 backdrop-blur-md"}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="flex gap-0.5">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex flex-col gap-0.5">
                  {[1, 2, 3].map((j) => (
                    <div
                      key={j}
                      className="w-1.5 h-1.5 bg-white rounded-sm opacity-90"
                    />
                  ))}
                </div>
              ))}
            </div>
            <span className="text-white font-display font-bold text-lg tracking-widest ml-1">
              PROMIND
            </span>
          </div>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-6">
            {links.map((link) => (
              <a
                key={link}
                href="#"
                className="nav-link text-white/80 hover:text-white text-sm font-medium transition-colors duration-200"
              >
                {link}
              </a>
            ))}
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden text-white p-2"
          >
            <div
              className={`w-6 h-0.5 bg-white mb-1.5 transition-all ${menuOpen ? "rotate-45 translate-y-2" : ""}`}
            />
            <div
              className={`w-6 h-0.5 bg-white mb-1.5 transition-all ${menuOpen ? "opacity-0" : ""}`}
            />
            <div
              className={`w-6 h-0.5 bg-white transition-all ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`}
            />
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`mobile-menu lg:hidden overflow-hidden ${menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}
        >
          <div className="py-4 flex flex-col gap-3 border-t border-white/10">
            {links.map((link) => (
              <a
                key={link}
                href="#"
                className="text-white/80 hover:text-white text-sm font-medium px-2 py-1"
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}

// ── Hero Section ────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image via gradient placeholder */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a1228] via-[#0d2757] to-[#1a4080]" />
      {/* Decorative circles */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="absolute bottom-20 -left-20 w-80 h-80 rounded-full bg-blue-300/10 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-blue-600/5 blur-2xl" />
      </div>
      {/* Dots pattern */}
      <div className="absolute inset-0 bg-dots opacity-40" />

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <FadeIn>
          <p className="text-blue-300 text-sm font-semibold tracking-[0.3em] uppercase mb-6">
            Technology & Talent Solutions
          </p>
        </FadeIn>
        <FadeIn delay={150}>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6">
            Your Ambition.{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-sky-200">
              Our People.
            </span>
            <br />
            The Right Path Forward.
          </h1>
        </FadeIn>
        <FadeIn delay={300}>
          <p className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            We build the teams and technology that power your progress, from
            strategy to execution.
          </p>
        </FadeIn>
        <FadeIn delay={450}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-shine bg-[#4a9eff] hover:bg-blue-400 text-white font-semibold px-8 py-3.5 rounded-full text-sm tracking-wide transition-colors duration-300 flex items-center gap-2 justify-center">
              Learn More <span>→</span>
            </button>
            <Link
              to="/contact"
              className="border border-white/30 hover:border-white/60 text-white font-medium px-8 py-3.5 rounded-full text-sm tracking-wide transition-all duration-300 backdrop-blur-sm flex items-center justify-center"
            >
              Work With Us
            </Link>
          </div>
        </FadeIn>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <div className="w-px h-12 bg-gradient-to-b from-white/0 to-white/40" />
        <div className="w-2 h-2 rounded-full bg-white/50 animate-bounce" />
      </div>
    </section>
  );
}

// ── About Section ───────────────────────────────────────────────────────────
function About() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text */}
          <FadeIn>
            <div>
              <p className="text-[#4a9eff] text-xs font-bold tracking-[0.3em] uppercase mb-4">
                About Us
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0a1e46] leading-tight mb-6">
                Empowering People &amp; Businesses since 1999
              </h2>
              <p className="text-gray-500 text-base leading-relaxed mb-8">
                At ProMind, we bring together the right talent and the right
                strategy to ensure the right work gets done. We build the teams
                and technology that power your progress — delivered with
                precision, care, and commitment.
              </p>
              <Link
                to="/contact"
                className="btn-shine bg-[#0a1e46] hover:bg-[#0d2757] text-white font-semibold px-7 py-3 rounded-full text-sm tracking-wide transition-colors duration-300 flex items-center gap-2"
              >
                Work With Us <span>→</span>
              </Link>
            </div>
          </FadeIn>

          {/* Image collage */}
          <FadeIn delay={200}>
            <div className="relative">
              <div className="rounded-2xl overflow-hidden h-80 sm:h-96 bg-gradient-to-br from-gray-200 to-gray-300 relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="grid grid-cols-3 gap-2 p-6 w-full h-full">
                    {[...Array(9)].map((_, i) => (
                      <div
                        key={i}
                        className={`rounded-lg ${i % 2 === 0 ? "bg-gray-400/50" : "bg-gray-300/50"} flex items-center justify-center`}
                      >
                        <svg
                          className="w-6 h-6 text-gray-500"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1}
                            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                          />
                        </svg>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a1e46]/30 to-transparent" />
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-5 -left-5 bg-[#0a1e46] text-white rounded-2xl p-4 shadow-xl">
                <p className="text-2xl font-display font-black text-[#4a9eff]">
                  25+
                </p>
                <p className="text-xs text-white/70 font-medium">
                  Years of Excellence
                </p>
              </div>
              <div className="absolute -top-5 -right-5 bg-white rounded-2xl p-4 shadow-xl border border-gray-100">
                <p className="text-2xl font-display font-black text-[#0a1e46]">
                  100%
                </p>
                <p className="text-xs text-gray-500 font-medium">Women-Owned</p>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Certifications */}
        <FadeIn delay={300}>
          <div className="mt-20 text-center">
            <p className="text-xs font-bold tracking-[0.3em] uppercase text-gray-400 mb-8">
              100% Women–Owned Business Enterprise
            </p>
            <div className="flex flex-wrap items-center justify-center gap-6">
              {["WBENC Certified", "NMSDC", "National", "Ariba Network"].map(
                (cert, i) => (
                  <div
                    key={i}
                    className="card-lift flex items-center gap-3 border border-gray-200 rounded-xl px-6 py-3 bg-white shadow-sm"
                  >
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#4a9eff] to-[#0a3d8f] flex items-center justify-center">
                      <svg
                        className="w-4 h-4 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span className="text-sm font-semibold text-[#0a1e46]">
                      {cert}
                    </span>
                  </div>
                ),
              )}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

// ── Stats Section ───────────────────────────────────────────────────────────
function Stats() {
  const metrics = [
    { value: 13221, label: "Projects Completed", icon: "📋" },
    { value: 14567, label: "Contractors Onboarded", icon: "🤝" },
    { value: 9335, label: "Employees Onboarded", icon: "👥" },
    { value: 457, label: "End Clients Served", icon: "🏢" },
  ];

  return (
    <section className="py-20 bg-gray-50 bg-dots relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-white/80 to-gray-50/80" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="text-center mb-14">
            <p className="text-[#4a9eff] text-xs font-bold tracking-[0.3em] uppercase mb-3">
              Our Impact
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0a1e46]">
              We Are Always Ready For A Challenge
            </h2>
          </div>
        </FadeIn>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {metrics.map((m, i) => (
            <FadeIn key={i} delay={i * 120}>
              <div className="metric-card card-lift p-6 lg:p-8 text-center">
                <div className="text-3xl mb-3">{m.icon}</div>
                <p className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-[#0a1e46] mb-2">
                  <AnimatedCounter target={m.value} />
                </p>
                <p className="text-gray-500 text-sm font-medium leading-tight">
                  {m.label}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Services Section ─────────────────────────────────────────────────────────
function Services() {
  const services = [
    {
      title: "Workforce Solutions",
      desc: "Smart hiring strategies for specialized and scalable talent needs. We connect businesses with the right people at the right time.",
      icon: (
        <svg
          className="w-8 h-8 text-white"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
          />
        </svg>
      ),
    },
    {
      title: "Technology Solutions",
      desc: "Transformative services engineered for enterprise agility and innovation. From cloud to AI, we architect your digital future.",
      icon: (
        <svg
          className="w-8 h-8 text-white"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18"
          />
        </svg>
      ),
    },
  ];

  return (
    <section className="py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-blue-50 to-transparent" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="text-center mb-14">
            <p className="text-[#4a9eff] text-xs font-bold tracking-[0.3em] uppercase mb-3">
              What We Do
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0a1e46] mb-4">
              Engineering Your Competitive Edge
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto text-base leading-relaxed">
              Whether you need to augment your team with world-class talent or
              build transformative technology from the ground up, our solutions
              are designed for one purpose: to deliver the outcomes you need to
              win.
            </p>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((s, i) => (
            <FadeIn key={i} delay={i * 150}>
              <div className="card-lift group relative rounded-2xl overflow-hidden border border-gray-100 bg-white shadow-sm hover:border-blue-200">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#4a9eff] to-[#0a3d8f] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                <div className="p-8 lg:p-10">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#4a9eff] to-[#0a3d8f] flex items-center justify-center mb-6 shadow-lg shadow-blue-200">
                    {s.icon}
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#0a1e46] mb-3">
                    {s.title}
                  </h3>
                  <p className="text-gray-500 leading-relaxed mb-6">{s.desc}</p>
                  <button className="btn-shine bg-[#0a1e46] hover:bg-[#4a9eff] text-white text-sm font-semibold px-6 py-2.5 rounded-full transition-colors duration-300 flex items-center gap-2">
                    Explore Our Capabilities <span>→</span>
                  </button>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Locations ───────────────────────────────────────────────────────────────
function Locations() {
  const offices = [
    {
      city: "New Jersey – HQ",
      addr: "400 Alexander Park Dr, Ste 103\nPrinceton, NJ 08540",
      flag: "🏢",
    },
    {
      city: "Texas",
      addr: "8281 N MacArthur Blvd, Ste 225\nDallas, TX 75039",
      flag: "🌵",
    },
    {
      city: "California",
      addr: "600 Pine Street, Ste 1230\nSan Francisco, CA 94111",
      flag: "🌉",
    },
    {
      city: "North Carolina",
      addr: "535 Fayetteville Street, Ste 301\nRaleigh, NC 27601",
      flag: "🌲",
    },
    {
      city: "India",
      addr: "Babji Innovation Center,\nC-86/86, C Block, Phase 2\nNoida, Uttar Pradesh 201309",
      flag: "🇮🇳",
    },
    {
      city: "Canada",
      addr: "5000 Yonge Street, Ste 1900\nToronto, ON M2N 7E9",
      flag: "🍁",
    },
  ];

  return (
    <section className="py-20 bg-[#0a1e46] relative overflow-hidden">
      <div className="absolute inset-0 bg-dots opacity-20" />
      <div className="absolute top-0 left-0 w-64 h-64 rounded-full bg-blue-500/10 blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-blue-700/10 blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="text-center mb-14">
            <p className="text-blue-300 text-xs font-bold tracking-[0.3em] uppercase mb-3">
              Our Footprint
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
              ProMind Worldwide
            </h2>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {offices.map((o, i) => (
            <FadeIn key={i} delay={i * 100}>
              <div className="card-lift group bg-white/5 backdrop-blur-sm border border-white/10 hover:border-blue-400/40 rounded-2xl p-6 text-center hover:bg-white/10 transition-colors duration-300">
                <div className="text-3xl mb-3">{o.flag}</div>
                <div className="w-6 h-0.5 bg-[#4a9eff] mx-auto mb-3 group-hover:w-12 transition-all duration-300" />
                <h3 className="text-white font-bold text-base mb-2">
                  {o.city}
                </h3>
                <p className="text-white/50 text-xs leading-relaxed whitespace-pre-line">
                  {o.addr}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── CTA Section ─────────────────────────────────────────────────────────────
function CTA() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0d2757] via-[#1a4080] to-[#0a1e46]" />
      <div className="absolute inset-0 bg-dots opacity-20" />
      {/* Animated shapes */}
      <div className="absolute top-10 left-10 w-32 h-32 rounded-full bg-blue-400/10 animate-pulse" />
      <div className="absolute bottom-10 right-10 w-48 h-48 rounded-full bg-sky-300/10 animate-pulse delay-700" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <FadeIn>
          <p className="text-blue-300 text-xs font-bold tracking-[0.3em] uppercase mb-4">
            Join The Team
          </p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-4 leading-tight">
            Build a Professional Team for{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-sky-200">
              Future Success
            </span>
          </h2>
          <p className="text-white/60 text-lg mb-10">
            Ready to work with ProMind?
          </p>
          <Link
            to="/contact"
            className="btn-shine bg-[#4a9eff] hover:bg-blue-300 text-white font-bold px-10 py-4 rounded-full text-base tracking-wide transition-colors duration-300 shadow-2xl shadow-blue-500/30 inline-block"
          >
            Contact Us →
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}

// ── Footer ──────────────────────────────────────────────────────────────────
function Footer() {
  const cols = [
    {
      heading: "PROMIND",
      links: ["Home", "About Us", "Why Us", "What We Do"],
    },
    {
      heading: "JOIN",
      links: ["Careers", "Invitation Hub", "Contact Us"],
    },
    {
      heading: "OTHER LINKS",
      links: ["Privacy Policy"],
    },
  ];

  return (
    <footer className="bg-[#050e1f] text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex gap-0.5">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex flex-col gap-0.5">
                    {[1, 2, 3].map((j) => (
                      <div
                        key={j}
                        className="w-1.5 h-1.5 bg-white rounded-sm opacity-70"
                      />
                    ))}
                  </div>
                ))}
              </div>
              <span className="text-white font-display font-bold text-base tracking-widest">
                PROMIND
              </span>
            </div>
            <p className="text-white/40 text-xs leading-relaxed mb-6">
              ProMind is a global Workforce and Technology Solutions provider
              with 25 years of industry experience. We help clients accelerate
              diverse business critical projects and achieve growth through
              specialized staffing and technology solutions across North
              America, India, and beyond — creating value at every stage of
              their operation, enabling newer, safer, and lasting impact.
            </p>
            <div className="flex gap-3">
              {["f", "in", "𝕏"].map((s, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-8 h-8 rounded-full border border-white/20 hover:border-[#4a9eff] hover:bg-[#4a9eff]/10 flex items-center justify-center text-xs text-white/50 hover:text-white transition-all duration-200"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Link cols */}
          {cols.map((col, i) => (
            <div key={i}>
              <h4 className="text-white font-bold text-sm tracking-widest mb-5">
                {col.heading}
              </h4>
              <ul className="space-y-2.5">
                {col.links.map((link, j) => (
                  <li key={j}>
                    <a
                      href="#"
                      className="text-white/40 text-sm hover:text-[#4a9eff] transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 pt-6 text-center">
          <p className="text-white/30 text-xs">
            Copyright © 2025 ProMind. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

// ── Main App ────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <>
      <GlobalStyles />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Stats />
        <Services />
        <Locations />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
