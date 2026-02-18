import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

// ─────────────────────────────────────────────
// Shared utility: fade-in on scroll
// (same pattern as the main SysMind.jsx)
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
// Section label + title pattern
// ─────────────────────────────────────────────
function SectionHeader({ eyebrow, title, light = false, center = true }) {
  return (
    <div className={center ? "text-center" : ""}>
      <div
        className={`flex items-center gap-2 mb-3 ${center ? "justify-center" : ""}`}
      >
        <div className="flex gap-0.5">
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
      </div>
      <h2
        className={`font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight ${
          light ? "text-white" : "text-[#0a1e46]"
        }`}
      >
        {title}
      </h2>
    </div>
  );
}

// ─────────────────────────────────────────────
// 1. HERO
// ─────────────────────────────────────────────
function AboutHero() {
  return (
    <section className="relative h-64 sm:h-80 lg:h-96 flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#050e1f] via-[#0d2757] to-[#0a1e46]" />
      {/* City skyline illustration via layered gradients */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#050e1f]/60 to-transparent" />
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute bottom-0 bg-white/5 rounded-t-sm"
            style={{
              left: `${i * 8.5}%`,
              width: `${Math.random() * 4 + 3}%`,
              height: `${Math.random() * 40 + 20}%`,
            }}
          />
        ))}
        <div className="absolute inset-0 bg-[#0a1e46]/50" />
      </div>
      {/* Dot pattern */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(74,158,255,0.15) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <FadeIn className="relative z-10 text-center px-4">
        <p className="text-blue-300 text-xs font-bold tracking-[0.35em] uppercase mb-4">
          Company
        </p>
        <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-black text-white tracking-wide">
          ABOUT US
        </h1>
        <div className="mt-4 w-16 h-0.5 bg-gradient-to-r from-transparent via-[#4a9eff] to-transparent mx-auto" />
      </FadeIn>
    </section>
  );
}

// ─────────────────────────────────────────────
// 2. WHO WE ARE
// ─────────────────────────────────────────────
function WhoWeAre() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <FadeIn>
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl h-72 sm:h-80 bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center">
                {/* Simulated office photo */}
                <div className="absolute inset-0 flex items-end">
                  <div className="w-full h-3/4 bg-gradient-to-br from-gray-600 via-gray-700 to-gray-800 flex items-center justify-center">
                    <svg
                      className="w-24 h-24 text-gray-500"
                      fill="none"
                      viewBox="0 0 80 60"
                    >
                      <rect
                        x="5"
                        y="10"
                        width="30"
                        height="20"
                        rx="2"
                        fill="currentColor"
                        opacity="0.4"
                      />
                      <rect
                        x="45"
                        y="5"
                        width="30"
                        height="30"
                        rx="2"
                        fill="currentColor"
                        opacity="0.3"
                      />
                      <circle
                        cx="40"
                        cy="45"
                        r="10"
                        fill="currentColor"
                        opacity="0.2"
                      />
                      <rect
                        x="10"
                        y="35"
                        width="60"
                        height="2"
                        fill="currentColor"
                        opacity="0.3"
                      />
                    </svg>
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a1e46]/60 via-transparent to-transparent" />
              </div>
              {/* Floating accent */}
              <div className="absolute -top-4 -left-4 w-16 h-16 rounded-2xl bg-gradient-to-br from-[#4a9eff] to-[#0a3d8f] opacity-20 rotate-12" />
              <div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-2xl border-2 border-[#4a9eff]/20 rotate-6" />
            </div>
          </FadeIn>

          {/* Text */}
          <FadeIn delay={200}>
            <div>
              <SectionHeader eyebrow="" title="WHO WE ARE" center={false} />
              <div className="mt-6 space-y-4 text-gray-500 text-sm sm:text-base leading-relaxed">
                <p>
                  Our founder had a passion for a mission: to create something
                  meaningful that could support businesses with their talent
                  capabilities. Starting with a small but mighty team, ProMind
                  has grown into a global Workforce and Technology Solutions
                  powerhouse. A best of breed company, we assist companies on
                  their growth journey, supporting strategic hiring of
                  hard-to-find profiles and deep technology implementations.
                </p>
                <p>
                  As a women of color led business, we are uniquely positioned
                  to understand the diverse and complex challenges our clients
                  face. We lead from the front, always ready for them to thrive.
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────
// 3. OUR MISSION
// ─────────────────────────────────────────────
function Mission() {
  return (
    <section className="py-20 bg-gray-50 relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(74,158,255,0.1) 1px, transparent 1px)",
          backgroundSize: "30px 30px",
        }}
      />
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <FadeIn>
          <SectionHeader title="OUR MISSION" />
          <p className="mt-6 text-gray-500 text-base sm:text-lg leading-relaxed">
            Our mission is to empower our clients to navigate a dynamic and
            ever-evolving business landscape, and to connect skilled talent with
            organizations that need them. We exist to build bridges.
          </p>
          <div className="mt-8 grid sm:grid-cols-3 gap-6 text-left">
            {[
              {
                label: "Integrity",
                desc: "We operate with uncompromising honesty, accountability, and transparency in every relationship we build.",
                icon: "🎯",
              },
              {
                label: "Empowerment",
                desc: "We are committed to creating opportunities and building pathways for talent and businesses alike to thrive.",
                icon: "⚡",
              },
              {
                label: "Innovation",
                desc: "We constantly evolve our solutions to stay ahead of industry trends and deliver future-ready outcomes.",
                icon: "💡",
              },
            ].map((item, i) => (
              <FadeIn key={i} delay={i * 120}>
                <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300">
                  <div className="text-2xl mb-3">{item.icon}</div>
                  <h4 className="font-display font-bold text-[#0a1e46] text-lg mb-2">
                    {item.label}
                  </h4>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────
// 4. OUR VALUES  (dark blue, city-photo feel)
// ─────────────────────────────────────────────
function Values() {
  const values = [
    {
      label: "Professional Excellence",
      icon: (
        <svg
          className="w-7 h-7"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
          />
        </svg>
      ),
    },
    {
      label: "Innovative Thinking",
      icon: (
        <svg
          className="w-7 h-7"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
          />
        </svg>
      ),
    },
    {
      label: "Delivering Great Outcomes",
      icon: (
        <svg
          className="w-7 h-7"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M13 10V3L4 14h7v7l9-11h-7z"
          />
        </svg>
      ),
    },
    {
      label: "Collaboration",
      icon: (
        <svg
          className="w-7 h-7"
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
      label: "Long-Term Relationships",
      icon: (
        <svg
          className="w-7 h-7"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
          />
        </svg>
      ),
    },
  ];

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Dark blue city background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a1228] via-[#0d2757] to-[#0a1e46]" />
      {/* City silhouette */}
      <div className="absolute bottom-0 left-0 right-0 h-32 overflow-hidden opacity-20">
        {[...Array(16)].map((_, i) => (
          <div
            key={i}
            className="absolute bottom-0 bg-white rounded-t"
            style={{
              left: `${i * 6.5}%`,
              width: `${Math.random() * 3 + 2}%`,
              height: `${Math.random() * 80 + 20}px`,
            }}
          />
        ))}
      </div>
      <div
        className="absolute inset-0 opacity-15"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.08) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="text-center mb-16">
            <SectionHeader title="OUR VALUES" light />
            <p className="mt-5 text-white/50 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
              At ProMind, we are committed to upholding a set of core values
              that drive our culture, inform our decisions, and inspire
              extraordinary performance — because what sets apart a team is not
              just what they do, but who they are.
            </p>
          </div>
        </FadeIn>

        {/* Values row */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
          {values.map((v, i) => (
            <FadeIn key={i} delay={i * 100}>
              <div className="group text-center">
                <div className="mx-auto w-16 h-16 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center text-white mb-4 group-hover:bg-[#4a9eff]/20 group-hover:border-[#4a9eff]/40 transition-all duration-300">
                  {v.icon}
                </div>
                <p className="text-white/70 text-xs font-semibold tracking-wide leading-tight group-hover:text-white transition-colors duration-200 uppercase">
                  {v.label}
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
// 5. OUR STORY
// ─────────────────────────────────────────────
function OurStory() {
  const photos = [
    { label: "Team meeting", bg: "from-gray-400 to-gray-600" },
    { label: "Professionals", bg: "from-gray-500 to-gray-700" },
    { label: "City office", bg: "from-blue-900 to-gray-800" },
  ];

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="text-center mb-10">
            <SectionHeader title="OUR STORY" />
            <p className="mt-5 text-gray-500 max-w-3xl mx-auto text-sm sm:text-base leading-relaxed">
              Our story begins with our purpose for your future, and you can
              help us write it. We are more than a staffing firm — we are an
              investment in your ambition. We have a combined 200+ years of
              experience and have positioned ourselves as the world-class
              partner businesses and contractors can rely on for them to grow
              and scale, and for there to be reliable jobs available to them.
            </p>
          </div>
        </FadeIn>

        {/* Photo grid */}
        <div className="grid grid-cols-3 gap-4 sm:gap-6 mb-10">
          {photos.map((photo, i) => (
            <FadeIn key={i} delay={i * 150}>
              <div
                className={`rounded-2xl overflow-hidden h-40 sm:h-56 lg:h-64 bg-gradient-to-br ${photo.bg} relative shadow-lg`}
                style={{ transform: i === 1 ? "translateY(-12px)" : "none" }}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg
                    className="w-12 h-12 text-white/20"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1}
                      d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a1e46]/40 to-transparent" />
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={300}>
          <p className="text-center text-gray-500 text-sm leading-relaxed max-w-3xl mx-auto">
            We have the most transparent approach to our commitments and
            communications. Every contractor gets candid information about their
            assignment, so they can make the best decisions. We use our
            experience and financial support to deliver to the work that both
            businesses and contractors rely on. Your success is, quite
            literally, ours too.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────
// 6. SOCIAL RESPONSIBILITY
// ─────────────────────────────────────────────
function SocialResponsibility() {
  return (
    <section className="py-20 bg-gray-50 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-72 h-72 rounded-full bg-blue-100/40 blur-3xl" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          <FadeIn>
            <div>
              <SectionHeader title="SOCIAL RESPONSIBILITY." center={false} />
              <p className="mt-5 text-gray-500 text-sm sm:text-base leading-relaxed">
                The world is more in-tune with social and environmental
                responsibility than it's ever been. We believe that means more
                of us must step up and make sustainable, long-term, decisions
                about how we conduct ourselves as a business. And more so — that
                our partners share our understanding of this responsibility.
              </p>
              <p className="mt-4 text-gray-500 text-sm sm:text-base leading-relaxed">
                ProMind participates only in ethical business practices and
                champions the sustainability of the environment through our
                operations. In our office, we are dedicated to paperless
                working, sustainable technology, and ethical partnerships. We
                ensure that all of our subcontractors are committed to the same
                standards of sustainability and responsibility.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={200}>
            <div className="space-y-6">
              {[
                {
                  icon: "🌱",
                  title: "Environmental Commitment",
                  desc: "Paperless operations, responsible energy usage, and a pledge to reduce our carbon footprint across all offices.",
                },
                {
                  icon: "🤲",
                  title: "Community Investment",
                  desc: "Active investment in local talent development programs, scholarships, and STEM outreach for underrepresented communities.",
                },
                {
                  icon: "⚖️",
                  title: "Ethical Supply Chain",
                  desc: "We vet partners and vendors to ensure aligned values around fair labor, ethical sourcing, and environmental responsibility.",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex gap-4 bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300"
                >
                  <div className="text-2xl flex-shrink-0">{item.icon}</div>
                  <div>
                    <h4 className="font-bold text-[#0a1e46] text-sm mb-1">
                      {item.title}
                    </h4>
                    <p className="text-gray-500 text-xs leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────
// 7. DIVERSITY & INCLUSION
// ─────────────────────────────────────────────
function DiversityInclusion() {
  const certs = ["WBENC Certified", "NMSDC", "National", "Ariba Network"];

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <FadeIn>
          <SectionHeader title="DIVERSITY & INCLUSION" />
          <div className="mt-6 space-y-4 text-gray-500 text-sm sm:text-base leading-relaxed">
            <p>
              ProMind is committed to building and preserving a diverse and
              inclusive workplace. Our commitment is woven into the fabric of
              everything we do — our hiring, culture, client relations, and
              community involvement. We believe that diversity of background,
              thought, experience, ethnicity, and identity strengthens our
              company and makes us more innovative. This belief is in our
              company's DNA.
            </p>
            <p>
              We firmly work with clients to make sure they have access to the
              greatest diversity of candidates, so employees are assembled to
              access diversity of thought and innovation from day one.
            </p>
          </div>

          <button className="btn-shine mt-8 bg-[#0a1e46] hover:bg-[#4a9eff] text-white font-semibold px-8 py-3 rounded-full text-sm tracking-wide transition-colors duration-300 inline-flex items-center gap-2">
            Know More →
          </button>
        </FadeIn>

        {/* Certifications */}
        <FadeIn delay={200}>
          <div className="mt-12">
            <p className="text-xs font-bold tracking-[0.3em] uppercase text-gray-400 mb-6">
              Our Certifications
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              {certs.map((cert, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 border-2 border-gray-200 hover:border-[#4a9eff] rounded-xl px-5 py-3 bg-white shadow-sm transition-colors duration-200 cursor-pointer"
                >
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#4a9eff] to-[#0a3d8f] flex items-center justify-center">
                    <svg
                      className="w-3.5 h-3.5 text-white"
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
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────
// 8. PARTNERSHIPS & ALLIANCES
// ─────────────────────────────────────────────
function Partnerships() {
  const partners = [
    { name: "IBM", color: "from-blue-900 to-blue-700" },
    { name: "DELL", color: "from-blue-600 to-blue-500" },
    { name: "TIBCO", color: "from-gray-700 to-gray-600" },
    { name: "Strategy HR", color: "from-[#0a3d8f] to-[#4a9eff]" },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <FadeIn>
            <div>
              <SectionHeader title="PARTNERSHIPS & ALLIANCES" center={false} />
              <div className="mt-6 space-y-4 text-gray-500 text-sm sm:text-base leading-relaxed">
                <p>
                  ProMind has forged the best of the best partners to provide
                  additional resources. ProMind's partnerships allow access to
                  cutting-edge technology, tools, platforms, and systems that
                  boost the performance and outcomes for all of our clients.
                </p>
                <p>
                  ProMind participates in some of the most innovative
                  partnerships with some of the most iconic brands. This is
                  thanks to our track record of excellence and our ability to
                  deliver the promise we make to our clients, resulting in
                  longer, trusted relationships.
                </p>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={200}>
            <div className="grid grid-cols-2 gap-4">
              {partners.map((p, i) => (
                <div
                  key={i}
                  className={`rounded-2xl h-20 flex items-center justify-center bg-gradient-to-br ${p.color} shadow-lg cursor-pointer hover:scale-105 transition-transform duration-300`}
                >
                  <span className="text-white font-display font-black text-xl tracking-wider">
                    {p.name}
                  </span>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────
// 9. TESTIMONIALS
// ─────────────────────────────────────────────
function Testimonials() {
  const [active, setActive] = useState(0);
  const testimonials = [
    {
      quote:
        "From very early in our relationships, the ProMind team got a deep and tangible understanding of the genuinely rare capabilities that made our target talent unique. Their ability to tailor their process for our requirements is what sets them apart.",
      company: "P&C Insurance Company",
      role: "Chief Principal",
    },
    {
      quote:
        "ProMind has been an outstanding partner for our technology staffing needs. Their attention to detail, deep expertise, and commitment to our success has made them an indispensable part of our team.",
      company: "Fortune 500 Technology Firm",
      role: "VP of Engineering",
    },
    {
      quote:
        "Working with ProMind transformed our hiring process. They understand our culture, our needs, and consistently deliver exceptional candidates that align with our values and technical requirements.",
      company: "Global Financial Services",
      role: "Director of Talent",
    },
  ];

  useEffect(() => {
    const t = setInterval(
      () => setActive((a) => (a + 1) % testimonials.length),
      5000,
    );
    return () => clearInterval(t);
  }, []);

  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#050e1f] via-[#0d2757] to-[#050e1f]" />
      {/* City silhouette */}
      <div className="absolute bottom-0 left-0 right-0 h-24 overflow-hidden opacity-15">
        {[...Array(14)].map((_, i) => (
          <div
            key={i}
            className="absolute bottom-0 bg-white"
            style={{
              left: `${i * 7.2}%`,
              width: `${Math.random() * 3 + 2}%`,
              height: `${Math.random() * 70 + 15}px`,
            }}
          />
        ))}
      </div>
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.08) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <FadeIn>
          <SectionHeader title="WHAT PEOPLE SAY ABOUT US" light />
        </FadeIn>

        <FadeIn delay={200}>
          <div className="mt-12 relative min-h-[200px]">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className={`transition-all duration-700 ${
                  i === active
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-4 absolute inset-0"
                }`}
              >
                <div className="text-[#4a9eff] text-6xl font-display leading-none mb-4">
                  "
                </div>
                <p className="text-white/80 text-base sm:text-lg lg:text-xl leading-relaxed italic mb-8">
                  {t.quote}
                </p>
                <div className="w-12 h-0.5 bg-[#4a9eff] mx-auto mb-4" />
                <p className="text-white font-bold text-sm">{t.company}</p>
                <p className="text-white/50 text-xs mt-1">{t.role}</p>
              </div>
            ))}
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`rounded-full transition-all duration-300 ${
                  i === active
                    ? "w-8 h-2 bg-[#4a9eff]"
                    : "w-2 h-2 bg-white/30 hover:bg-white/50"
                }`}
              />
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────
// 10. CTA  (reused from main site)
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

// ─────────────────────────────────────────────
// MAIN EXPORT
// ─────────────────────────────────────────────
export default function AboutUs() {
  return (
    <>
      {/*
        ╔════════════════════════════════════════════╗
        ║  HOW TO USE IN YOUR APP                    ║
        ╠════════════════════════════════════════════╣
        ║  1. Add to App.jsx:                        ║
        ║     import AboutUs from './AboutUs';       ║
        ║                                            ║
        ║  2. Add to your router, e.g. React Router: ║
        ║     <Route path="/about" element=          ║
        ║       {<><Navbar /><AboutUs /><Footer/>}<} ║
        ║                                            ║
        ║  3. The Navbar & Footer are already in     ║
        ║     SysMind.jsx — import them from there.  ║
        ╚════════════════════════════════════════════╝
      */}
      <AboutHero />
      <WhoWeAre />
      <Mission />
      <Values />
      <OurStory />
      <SocialResponsibility />
      <DiversityInclusion />
      <Partnerships />
      <Testimonials />
      <CTA />
    </>
  );
}
