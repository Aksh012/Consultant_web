import { useState, useEffect, useRef } from "react";

// ─────────────────────────────────────────────
// Shared: FadeIn on scroll
// ─────────────────────────────────────────────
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
      { threshold: 0.12 },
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

// ─────────────────────────────────────────────
// ProMind logo dots (reused pattern)
// ─────────────────────────────────────────────
function LogoDots({ light = false }) {
  return (
    <div className="flex gap-0.5 justify-center mb-1">
      {[1, 2, 3].map((i) => (
        <div key={i} className="flex flex-col gap-0.5">
          {[1, 2, 3].map((j) => (
            <div
              key={j}
              className={`w-1 h-1 rounded-sm ${light ? "bg-white/60" : "bg-[#4a9eff]"}`}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

// ─────────────────────────────────────────────
// 1. HERO
// ─────────────────────────────────────────────
function ContactHero() {
  return (
    <section className="relative h-56 sm:h-72 lg:h-80 flex items-center justify-center overflow-hidden">
      {/* Globe / world map feel */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#050e1f] via-[#0d2757] to-[#0a1e46]" />

      {/* Simulated globe decoration */}
      <div className="absolute inset-0 flex items-center justify-end pr-12 opacity-20">
        <div className="w-64 h-64 rounded-full border-2 border-white/20 relative">
          <div className="absolute inset-4 rounded-full border border-white/15" />
          <div className="absolute inset-8 rounded-full border border-white/10" />
          {/* Latitude lines */}
          {[25, 50, 75].map((t) => (
            <div
              key={t}
              className="absolute left-0 right-0 border-t border-white/10"
              style={{ top: `${t}%` }}
            />
          ))}
          {/* Longitude lines */}
          {[25, 50, 75].map((l) => (
            <div
              key={l}
              className="absolute top-0 bottom-0 border-l border-white/10"
              style={{ left: `${l}%` }}
            />
          ))}
        </div>
      </div>

      <div
        className="absolute inset-0 opacity-15"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(74,158,255,0.15) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#050e1f]/40 via-transparent to-[#0a1e46]/60" />

      <FadeIn className="relative z-10 text-center px-4">
        <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-black text-white tracking-[0.15em]">
          CONTACT
        </h1>
        <div className="mt-4 w-16 h-0.5 bg-gradient-to-r from-transparent via-[#4a9eff] to-transparent mx-auto" />
      </FadeIn>

      {/* Wave bottom */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 60"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0,40 C360,80 1080,0 1440,40 L1440,60 L0,60 Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────
// 2. CONTACT FORM + HQ INFO
// ─────────────────────────────────────────────
function ContactForm() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.firstName.trim()) e.firstName = "Required";
    if (!form.lastName.trim()) e.lastName = "Required";
    if (!form.email.trim()) e.email = "Required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Invalid email";
    if (!form.message.trim()) e.message = "Required";
    return e;
  };

  const handleSubmit = () => {
    const e = validate();
    if (Object.keys(e).length) {
      setErrors(e);
      return;
    }
    setSubmitted(true);
  };

  const inputClass = (field) =>
    `w-full bg-transparent border-b text-sm text-gray-700 placeholder-gray-400 py-2 outline-none transition-colors duration-200 focus:border-[#4a9eff] ${
      errors[field] ? "border-red-400" : "border-gray-300"
    }`;

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-20">
          {/* ── Form side ── */}
          <div className="lg:col-span-3">
            <FadeIn>
              <LogoDots />
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0a1e46] text-center mb-10">
                GET IN TOUCH WITH US
              </h2>
            </FadeIn>

            {submitted ? (
              <FadeIn>
                <div className="bg-green-50 border border-green-200 rounded-2xl p-10 text-center">
                  <div className="text-4xl mb-4">✅</div>
                  <h3 className="font-display font-bold text-xl text-[#0a1e46] mb-2">
                    Message Sent!
                  </h3>
                  <p className="text-gray-500 text-sm">
                    Thank you for reaching out. A member of the ProMind team
                    will be in touch shortly.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setForm({
                        firstName: "",
                        lastName: "",
                        phone: "",
                        email: "",
                        message: "",
                      });
                    }}
                    className="mt-6 text-[#4a9eff] text-sm font-semibold hover:underline"
                  >
                    Send another message
                  </button>
                </div>
              </FadeIn>
            ) : (
              <FadeIn delay={100}>
                <div className="space-y-6">
                  {/* Row 1 */}
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <input
                        placeholder="First Name"
                        value={form.firstName}
                        onChange={(e) => {
                          setForm({ ...form, firstName: e.target.value });
                          setErrors({ ...errors, firstName: "" });
                        }}
                        className={inputClass("firstName")}
                      />
                      {errors.firstName && (
                        <p className="text-red-400 text-xs mt-1">
                          {errors.firstName}
                        </p>
                      )}
                    </div>
                    <div>
                      <input
                        placeholder="Last Name"
                        value={form.lastName}
                        onChange={(e) => {
                          setForm({ ...form, lastName: e.target.value });
                          setErrors({ ...errors, lastName: "" });
                        }}
                        className={inputClass("lastName")}
                      />
                      {errors.lastName && (
                        <p className="text-red-400 text-xs mt-1">
                          {errors.lastName}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Row 2 */}
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <input
                        placeholder="Your Phone Number"
                        value={form.phone}
                        onChange={(e) =>
                          setForm({ ...form, phone: e.target.value })
                        }
                        className={inputClass("phone")}
                      />
                    </div>
                    <div className="relative">
                      <input
                        placeholder="Your Email"
                        value={form.email}
                        onChange={(e) => {
                          setForm({ ...form, email: e.target.value });
                          setErrors({ ...errors, email: "" });
                        }}
                        className={inputClass("email")}
                      />
                      {form.email && /\S+@\S+\.\S+/.test(form.email) && (
                        <span className="absolute right-0 bottom-2 text-green-500 text-sm">
                          ✓
                        </span>
                      )}
                      {errors.email && (
                        <p className="text-red-400 text-xs mt-1">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <textarea
                      placeholder="Message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => {
                        setForm({ ...form, message: e.target.value });
                        setErrors({ ...errors, message: "" });
                      }}
                      className={`${inputClass("message")} resize-none`}
                    />
                    {errors.message && (
                      <p className="text-red-400 text-xs mt-1">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {/* reCAPTCHA placeholder */}
                  <div className="flex items-center gap-3 border border-gray-200 rounded-lg px-4 py-3 w-fit bg-gray-50">
                    <input
                      type="checkbox"
                      className="w-4 h-4 accent-[#4a9eff]"
                      readOnly
                    />
                    <span className="text-xs text-gray-500">
                      I'm not a robot
                    </span>
                    <div className="ml-4 flex flex-col items-center">
                      <div className="w-8 h-8 bg-gradient-to-br from-[#4a9eff] to-[#0a3d8f] rounded opacity-80" />
                      <span className="text-[8px] text-gray-400 mt-0.5">
                        reCAPTCHA
                      </span>
                    </div>
                  </div>

                  {/* Submit */}
                  <div>
                    <button
                      onClick={handleSubmit}
                      className="btn-shine bg-[#0a1e46] hover:bg-[#4a9eff] text-white font-semibold px-8 py-3 rounded-full text-sm tracking-wide transition-colors duration-300 flex items-center gap-2"
                    >
                      Send Message <span>→</span>
                    </button>
                  </div>
                </div>
              </FadeIn>
            )}
          </div>

          {/* ── HQ Info side ── */}
          <div className="lg:col-span-2">
            <FadeIn delay={200}>
              <div className="space-y-8">
                {/* HQ Address */}
                <div className="border-b border-gray-100 pb-8">
                  <LogoDots />
                  <h3 className="font-display font-bold text-xl text-[#0a1e46] text-center mb-4">
                    PROMIND HQ
                  </h3>
                  <p className="text-gray-500 text-sm text-center leading-relaxed">
                    400 Alexander Park Drive, Ste 103
                    <br />
                    Princeton, NJ 08540
                  </p>
                </div>

                {/* Message us */}
                <div className="border-b border-gray-100 pb-8 text-center">
                  <p className="text-xs font-bold tracking-[0.25em] uppercase text-[#0a1e46] mb-3">
                    MESSAGE US
                  </p>
                  <a
                    href="mailto:info@promind.com"
                    className="text-[#4a9eff] text-sm hover:underline block"
                  >
                    Email: info@promind.com
                  </a>
                  <p className="text-gray-500 text-sm mt-1">
                    Phone: +1 609-897-9670
                  </p>
                </div>

                {/* Follow us */}
                <div className="text-center">
                  <p className="text-xs font-bold tracking-[0.25em] uppercase text-[#0a1e46] mb-4">
                    FOLLOW US
                  </p>
                  <div className="flex items-center justify-center gap-3">
                    {[
                      { label: "f", href: "#", title: "Facebook" },
                      { label: "𝕏", href: "#", title: "Twitter / X" },
                      { label: "in", href: "#", title: "LinkedIn" },
                    ].map((s) => (
                      <a
                        key={s.title}
                        href={s.href}
                        title={s.title}
                        className="w-9 h-9 rounded-full bg-[#0a1e46] hover:bg-[#4a9eff] flex items-center justify-center text-white text-xs font-bold transition-colors duration-200"
                      >
                        {s.label}
                      </a>
                    ))}
                  </div>
                </div>

                {/* Map preview */}
                <div className="rounded-2xl overflow-hidden border border-gray-100 shadow-sm h-40 bg-gradient-to-br from-blue-50 to-gray-100 flex items-center justify-center relative">
                  {/* Simple map placeholder */}
                  <div className="absolute inset-0 opacity-20">
                    {[...Array(8)].map((_, i) => (
                      <div
                        key={i}
                        className="absolute border-t border-gray-400"
                        style={{ top: `${i * 14}%`, left: 0, right: 0 }}
                      />
                    ))}
                    {[...Array(8)].map((_, i) => (
                      <div
                        key={i}
                        className="absolute border-l border-gray-400"
                        style={{ left: `${i * 14}%`, top: 0, bottom: 0 }}
                      />
                    ))}
                  </div>
                  <div className="relative z-10 flex flex-col items-center">
                    <div className="w-8 h-8 rounded-full bg-[#4a9eff] flex items-center justify-center shadow-lg animate-bounce">
                      <svg
                        className="w-4 h-4 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <p className="text-gray-500 text-xs mt-2 font-medium">
                      Princeton, NJ
                    </p>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────
// 3. PROMIND WORLDWIDE
// ─────────────────────────────────────────────
function Worldwide() {
  const offices = [
    {
      city: "New Jersey – HQ",
      addr: "400 Alexander Park Dr, Ste 103\nPrinceton, NJ 08540, USA",
      flag: "🏢",
      hq: true,
    },
    {
      city: "Texas",
      addr: "6565 N MacArthur Blvd, Ste 225\nDallas, TX 75039",
      flag: "🌵",
    },
    {
      city: "California",
      addr: "100 Pine Street, Ste 1250\nSan Francisco, CA 94111",
      flag: "🌉",
    },
    {
      city: "Virginia",
      addr: "1800 N. Glebe Road, Ste 1000\nArlington, VA 22201",
      flag: "🏛️",
    },
    {
      city: "Washington",
      addr: "6040 California Avenue SW\nSeattle, WA 98136",
      flag: "🌲",
    },
    {
      city: "Illinois",
      addr: "1900 E. Golf Rd., Ste 950\nSchaumburg, IL 60173",
      flag: "🏙️",
    },
    {
      city: "North Carolina",
      addr: "555 Fayetteville Street, Ste 201\nRaleigh, NC 27601",
      flag: "🌲",
    },
    {
      city: "India",
      addr: "Balaji Innovation Center, C-56/28\nC Block, Phase 2, Industrial Area\nNoida, Uttar Pradesh 201309",
      flag: "🇮🇳",
    },
    {
      city: "Canada",
      addr: "5000 Yonge Street, Ste 1901\nToronto, ON M2N 7E9",
      flag: "🍁",
    },
  ];

  return (
    <section className="py-20 bg-[#0a1e46] relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-15"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.08) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      <div className="absolute top-0 left-0 w-72 h-72 rounded-full bg-blue-500/10 blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-blue-700/10 blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="text-center mb-14">
            <LogoDots light />
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mt-2">
              PROMIND WORLDWIDE
            </h2>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 rounded-2xl overflow-hidden">
          {offices.map((o, i) => (
            <FadeIn key={i} delay={i * 70}>
              <div className="group bg-[#0a1e46] hover:bg-[#0d2757] p-8 text-center transition-colors duration-300 relative">
                {o.hq && (
                  <span className="absolute top-3 right-3 text-[9px] font-bold tracking-widest text-[#4a9eff] uppercase bg-[#4a9eff]/10 border border-[#4a9eff]/30 rounded-full px-2 py-0.5">
                    HQ
                  </span>
                )}
                {/* Pin icon */}
                <div className="flex justify-center mb-3">
                  <div className="w-8 h-8 rounded-full bg-[#4a9eff]/10 border border-[#4a9eff]/30 flex items-center justify-center group-hover:bg-[#4a9eff]/20 transition-colors duration-300">
                    <svg
                      className="w-4 h-4 text-[#4a9eff]"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                </div>
                <h3 className="text-white font-bold text-sm tracking-wide mb-2 uppercase">
                  {o.city}
                </h3>
                <p className="text-white/45 text-xs leading-relaxed whitespace-pre-line group-hover:text-white/60 transition-colors duration-300">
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

// ─────────────────────────────────────────────
// 4. CTA BANNER
// ─────────────────────────────────────────────
function CTA() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0d2757] via-[#1a4080] to-[#0a1e46]" />
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(74,158,255,0.12) 1px, transparent 1px)",
          backgroundSize: "30px 30px",
        }}
      />
      <div className="absolute top-10 left-10 w-32 h-32 rounded-full bg-blue-400/10 animate-pulse" />
      <div
        className="absolute bottom-10 right-10 w-48 h-48 rounded-full bg-sky-300/10 animate-pulse"
        style={{ animationDelay: "0.7s" }}
      />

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
          <button className="btn-shine bg-[#4a9eff] hover:bg-blue-300 text-white font-bold px-10 py-4 rounded-full text-base tracking-wide transition-colors duration-300 shadow-2xl shadow-blue-500/30 inline-flex items-center gap-2">
            Contact Us <span>→</span>
          </button>
        </FadeIn>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────
// MAIN EXPORT
// ─────────────────────────────────────────────
export default function ContactUs() {
  return (
    <>
      {/*
        ╔══════════════════════════════════════════╗
        ║  HOW TO ADD TO YOUR APP                  ║
        ╠══════════════════════════════════════════╣
        ║  In App.jsx add:                         ║
        ║    import ContactUs from './ContactUs';  ║
        ║    <Route path="/contact"                ║
        ║      element={<ContactUs />} />          ║
        ╚══════════════════════════════════════════╝
      */}
      <ContactHero />
      <ContactForm />
      <Worldwide />
      <CTA />
    </>
  );
}
