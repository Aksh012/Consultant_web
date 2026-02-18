import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useLocation,
} from "react-router-dom";
import { useState, useEffect } from "react";

// ── Page components ────────────────────────────────────────────────────────
import HomePage from "./components/ProMind.jsx";
import AboutPage from "./components/Aboutus.jsx";
import ContactPage from "./components/Contactus.jsx";

// ── Global styles ──────────────────────────────────────────────────────────
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@300;400;500;600&display=swap');
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; }
    body { font-family: 'DM Sans', sans-serif; color: #1a1a2e; overflow-x: hidden; }
    .font-display { font-family: 'Playfair Display', serif; }
    @keyframes fadeInUp { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: translateY(0); } }
    .fade-in { opacity: 0; }
    .fade-in.visible { animation: fadeInUp 0.7s ease forwards; }
    .bg-dots { background-image: radial-gradient(circle, rgba(74,158,255,0.12) 1px, transparent 1px); background-size: 30px 30px; }
    .btn-shine { position: relative; overflow: hidden; }
    .btn-shine::before { content: ''; position: absolute; top: 0; left: -100%; width: 60%; height: 100%; background: linear-gradient(120deg, transparent, rgba(255,255,255,0.25), transparent); transition: left 0.5s ease; }
    .btn-shine:hover::before { left: 140%; }
    .card-lift { transition: transform 0.3s ease, box-shadow 0.3s ease; }
    .card-lift:hover { transform: translateY(-6px); box-shadow: 0 20px 40px rgba(0,50,120,0.15); }
    .metric-card { background: white; border-radius: 16px; position: relative; z-index: 0; }
    .metric-card::before { content: ''; position: absolute; inset: 0; border-radius: 16px; padding: 2px; background: linear-gradient(135deg, #4a9eff, #0a3d8f); -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0); -webkit-mask-composite: xor; mask-composite: exclude; z-index: -1; }
  `}</style>
);

// ── Navbar ─────────────────────────────────────────────────────────────────
function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  // Close mobile menu + scroll to top on every route change
  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  // ✅ Only 3 links — all with real pages, no dead # hrefs
  const links = [
    { label: "Home", to: "/" },
    { label: "About Us", to: "/about" },
    { label: "Contact", to: "/contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0a1e46] shadow-2xl"
          : "bg-[#0a1e46]/80 backdrop-blur-md"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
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
            <span className="text-white font-bold text-lg tracking-widest ml-1">
              PROMIND
            </span>
          </Link>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-8">
            {links.map(({ label, to }) => (
              <Link
                key={label}
                to={to}
                className={`relative text-sm font-medium transition-colors duration-200 pb-1 group ${
                  location.pathname === to
                    ? "text-white"
                    : "text-white/65 hover:text-white"
                }`}
              >
                {label}
                {/* Active / hover underline */}
                <span
                  className={`absolute bottom-0 left-0 h-0.5 rounded-full bg-[#4a9eff] transition-all duration-300 ${
                    location.pathname === to
                      ? "w-full"
                      : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            ))}
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen((o) => !o)}
            className="lg:hidden text-white p-2"
            aria-label="Toggle menu"
          >
            <div
              className={`w-6 h-0.5 bg-white mb-1.5 transition-all duration-300 origin-center ${menuOpen ? "rotate-45 translate-y-2" : ""}`}
            />
            <div
              className={`w-6 h-0.5 bg-white mb-1.5 transition-all duration-300 ${menuOpen ? "opacity-0 scale-x-0" : ""}`}
            />
            <div
              className={`w-6 h-0.5 bg-white transition-all duration-300 origin-center ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`}
            />
          </button>
        </div>

        {/* Mobile dropdown */}
        <div
          className="lg:hidden overflow-hidden transition-all duration-300"
          style={{
            maxHeight: menuOpen ? "12rem" : "0",
            opacity: menuOpen ? 1 : 0,
          }}
        >
          <div className="py-3 flex flex-col gap-1 border-t border-white/10">
            {links.map(({ label, to }) => (
              <Link
                key={label}
                to={to}
                className={`text-sm font-medium px-3 py-2.5 rounded-lg transition-all duration-200 ${
                  location.pathname === to
                    ? "text-white bg-white/10 border-l-2 border-[#4a9eff] pl-4"
                    : "text-white/70 hover:text-white hover:bg-white/5"
                }`}
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}

// ── Footer ─────────────────────────────────────────────────────────────────
function Footer() {
  const navLinks = [
    { label: "Home", to: "/" },
    { label: "About Us", to: "/about" },
    { label: "Contact", to: "/contact" },
  ];

  return (
    <footer className="bg-[#050e1f] text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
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
              <span className="text-white font-bold text-base tracking-widest">
                PROMIND
              </span>
            </Link>
            <p className="text-white/40 text-xs leading-relaxed mb-6 max-w-sm">
              ProMind is a global Workforce and Technology Solutions provider
              with 25 years of industry experience. We help clients accelerate
              diverse business critical projects and achieve growth through
              specialized staffing and technology solutions across North
              America, India, and beyond.
            </p>
            <div className="flex gap-3">
              {[
                { s: "f", title: "Facebook" },
                { s: "in", title: "LinkedIn" },
                { s: "𝕏", title: "X / Twitter" },
              ].map(({ s, title }) => (
                <a
                  key={title}
                  href="#"
                  title={title}
                  className="w-8 h-8 rounded-full border border-white/20 hover:border-[#4a9eff] hover:bg-[#4a9eff]/10 flex items-center justify-center text-xs text-white/50 hover:text-white transition-all duration-200"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-widest mb-5 uppercase">
              Navigation
            </h4>
            <ul className="space-y-2.5">
              {navLinks.map(({ label, to }) => (
                <li key={label}>
                  <Link
                    to={to}
                    className="text-white/40 text-sm hover:text-[#4a9eff] transition-colors duration-200"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Other */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-widest mb-5 uppercase">
              Other Links
            </h4>
            <ul className="space-y-2.5">
              <li>
                <a
                  href="#"
                  className="text-white/40 text-sm hover:text-[#4a9eff] transition-colors duration-200"
                >
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>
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

// ── Root App ───────────────────────────────────────────────────────────────
export default function App() {
  return (
    <BrowserRouter>
      <GlobalStyles />
      <Navbar />
      <main className="pt-16">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}
