import { useState, useEffect, useRef } from "react";

/* ─────────────────────────────────────────────────────────────────
   DESIGN TOKENS
   Palette: deep navy bg, off-white text, indigo accent, subtle slate borders
   Signature: left-rail vertical label on each section (rotated uppercase)
───────────────────────────────────────────────────────────────── */
const T = {
  bg:       "#06080f",
  bgSurf:   "#0d1117",
  bgCard:   "#111520",
  bgHov:    "#151b2a",
  border:   "#1c2333",
  borderHi: "#2e3f5c",
  ink:      "#e8edf5",
  muted:    "#6b7a99",
  dim:      "#38465e",
  accent:   "#4f72ff",
  accentLo: "#4f72ff18",
  accentMd: "#4f72ff44",
  accentHi: "#4f72ffcc",
  emerald:  "#10b981",
  grad:     "linear-gradient(135deg, #4f72ff 0%, #a855f7 100%)",
  gradText: "linear-gradient(135deg, #7c9fff 0%, #c084fc 100%)",
};

/* ─────────────────────────────────────────────────────────────────
   DATA
───────────────────────────────────────────────────────────────── */
const SKILLS = [
  { name: "HTML & CSS",     pct: 72, cat: "Front-end"  },
  { name: "JavaScript",     pct: 58, cat: "Front-end"  },
  { name: "Python",         pct: 63, cat: "Back-end"   },
  { name: "AI / ML Basics", pct: 52, cat: "AI"         },
  { name: "Full-Stack Dev", pct: 47, cat: "In progress"},
  { name: "Git & GitHub",   pct: 60, cat: "DevOps"     },
];

const EXPERIENCE = [
  {
    period: "2024 — Present",
    role:   "Full Stack & AI Intern",
    org:    "Elite Forums",
    desc:   "Building production features — web interfaces, API integrations, and AI-assisted tools. First real experience of shipping software at scale.",
  },
  {
    period: "Ongoing",
    role:   "Diploma in AI & ML",
    org:    "Maharashtra Institute",
    desc:   "Core coursework in Python, data structures, ML fundamentals, and neural network basics.",
  },
];

const PROJECTS = [
  {
    name:  "Fyntrix Clothing",
    desc:  "A modern fashion brand website built with React. Features a clean UI, responsive design, stylish collections, customer reviews, and an immersive shopping experience.",
    stack: ["React", "JavaScript"],
    year:  "2025",
    link:  "https://github.com/barkeatharva22/navin",
  },
  {
    name:  "Shoes Store",
    desc:  "A sneaker marketplace showcasing a variety of brands. Rich frontend with product browsing and a clean UI.",
    stack: ["JavaScript", "HTML", "CSS"],
    year:  "2025",
    link:  "https://github.com/barkeatharva22/shoes",
  },
  {
    name:  "Shoes Database",
    desc:  "A JavaScript-based database project for managing and querying shoe inventory data.",
    stack: ["JavaScript"],
    year:  "2025",
    link:  "https://github.com/barkeatharva22/shoes-database",
  },
  {
    name:  "FYNTRIXXX",
    desc:  "Experimental project exploring new UI ideas and component patterns for the Fyntrix brand.",
    stack: ["React", "JavaScript"],
    year:  "2025",
    link:  "https://github.com/barkeatharva22/FYNTRIXXX",
  },
];

const SERVICES = [
  { name: "Web Development",  desc: "Responsive interfaces built with clean, maintainable code." },
  { name: "AI Integration",   desc: "Connecting LLM APIs and ML models into real products." },
  { name: "Python Scripting", desc: "Automation, data wrangling, and backend utilities." },
  { name: "Tech Mentoring",   desc: "Helping juniors debug, understand concepts, and grow." },
];

const NAV_ITEMS = ["About", "Skills", "Experience", "Projects", "Services", "Contact"];

/* ─────────────────────────────────────────────────────────────────
   HOOKS
───────────────────────────────────────────────────────────────── */
function useInView(ref, threshold = 0.1) {
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVis(true); },
      { threshold }
    );
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return vis;
}

function useTyping(words, speed = 80) {
  const [text, setText] = useState("");
  const [wi, setWi]     = useState(0);
  const [ci, setCi]     = useState(0);
  const [erasing, setErasing] = useState(false);
  useEffect(() => {
    const word = words[wi];
    const delay = erasing ? speed * 0.4 : speed;
    const t = setTimeout(() => {
      if (!erasing) {
        if (ci < word.length) { setText(word.slice(0, ci + 1)); setCi(c => c + 1); }
        else setTimeout(() => setErasing(true), 1600);
      } else {
        if (ci > 0) { setText(word.slice(0, ci - 1)); setCi(c => c - 1); }
        else { setErasing(false); setWi(w => (w + 1) % words.length); }
      }
    }, delay);
    return () => clearTimeout(t);
  }, [ci, erasing, wi]);
  return text;
}

/* ─────────────────────────────────────────────────────────────────
   PRIMITIVES
───────────────────────────────────────────────────────────────── */
function Reveal({ children, delay = 0 }) {
  const ref = useRef();
  const vis  = useInView(ref);
  return (
    <div ref={ref} style={{
      opacity:   vis ? 1 : 0,
      transform: vis ? "translateY(0)" : "translateY(20px)",
      transition: `opacity .55s ${delay}s ease, transform .55s ${delay}s ease`,
    }}>
      {children}
    </div>
  );
}

function SectionLabel({ text }) {
  return (
    <div style={{
      position: "absolute",
      left: -72,
      top: "50%",
      transform: "translateY(-50%) rotate(-90deg)",
      fontFamily: "'DM Mono', 'Fira Mono', monospace",
      fontSize: 10,
      letterSpacing: "0.22em",
      textTransform: "uppercase",
      color: T.dim,
      whiteSpace: "nowrap",
      userSelect: "none",
    }}>
      {text}
    </div>
  );
}

function Tag({ children }) {
  return (
    <span style={{
      fontFamily: "'DM Mono', monospace",
      fontSize: 11,
      padding: "3px 10px",
      background: T.accentLo,
      border: `1px solid ${T.accentMd}`,
      borderRadius: 3,
      color: T.accent,
      letterSpacing: "0.02em",
    }}>
      {children}
    </span>
  );
}

function Divider() {
  return <div style={{ height: 1, background: T.border, margin: "0" }} />;
}

/* ─────────────────────────────────────────────────────────────────
   NAV
───────────────────────────────────────────────────────────────── */
function Nav({ active }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  const go = id => document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 300,
      height: 58,
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "0 2.5rem",
      background: scrolled ? "rgba(6,8,15,0.92)" : "transparent",
      backdropFilter: scrolled ? "blur(20px)" : "none",
      borderBottom: scrolled ? `1px solid ${T.border}` : "none",
      transition: "background .3s, border-color .3s",
    }}>
      {/* wordmark */}
      <div style={{
        fontFamily: "'DM Mono', monospace",
        fontSize: 14, fontWeight: 700,
        color: T.ink, letterSpacing: "0.06em",
      }}>
        AB<span style={{ color: T.accent }}>.</span>
      </div>

      {/* links */}
      <div style={{ display: "flex", gap: 2 }}>
        {NAV_ITEMS.map(n => (
          <button key={n} onClick={() => go(n)} style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            fontFamily: "inherit",
            fontSize: 13,
            color: active === n ? T.ink : T.muted,
            padding: "6px 14px",
            borderRadius: 5,
            letterSpacing: "0.01em",
            transition: "color .2s",
            position: "relative",
          }}>
            {n}
            {active === n && (
              <div style={{
                position: "absolute", bottom: 2, left: "50%",
                transform: "translateX(-50%)",
                width: 16, height: 2,
                background: T.accent,
                borderRadius: 1,
              }} />
            )}
          </button>
        ))}
      </div>

      {/* CTA */}
      <a href="mailto:barkeatharva33@gmail.com" style={{
        fontSize: 13,
        padding: "7px 18px",
        background: T.accent,
        color: "#fff",
        borderRadius: 6,
        textDecoration: "none",
        fontWeight: 600,
        letterSpacing: "0.02em",
        transition: "opacity .2s",
      }}>
        Hire me
      </a>
    </nav>
  );
}

/* ─────────────────────────────────────────────────────────────────
   MAIN
───────────────────────────────────────────────────────────────── */
export default function AtharvaPortfolio() {
  const [active, setActive] = useState("About");
  const typed = useTyping(["AI/ML Student", "Full-Stack Learner", "Intern @ Elite Forums", "Curious Builder"], 80);

  useEffect(() => {
    const fn = () => {
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_ITEMS[i].toLowerCase());
        if (el && window.scrollY >= el.offsetTop - 160) {
          setActive(NAV_ITEMS[i]);
          break;
        }
      }
    };
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const MAX = { maxWidth: 960, margin: "0 auto", padding: "7rem 2.5rem", position: "relative" };

  return (
    <div style={{
      background: T.bg,
      color: T.ink,
      minHeight: "100vh",
      fontFamily: "'Inter', 'Helvetica Neue', system-ui, sans-serif",
      overflowX: "hidden",
    }}>
      <Nav active={active} />

      {/* ── HERO ──────────────────────────────────────────────────── */}
      <section style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        maxWidth: 960,
        margin: "0 auto",
        padding: "0 2.5rem",
      }}>
        <Reveal>
          <div style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "5px 12px",
            background: T.accentLo,
            border: `1px solid ${T.accentMd}`,
            borderRadius: 20,
            marginBottom: 32,
          }}>
            <div style={{ width: 7, height: 7, borderRadius: "50%", background: T.emerald, boxShadow: `0 0 8px ${T.emerald}` }} />
            <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 12, color: T.muted, letterSpacing: "0.04em" }}>
              Open to work · Maharashtra, India
            </span>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <h1 style={{
            fontSize: "clamp(52px, 8vw, 88px)",
            fontWeight: 800,
            lineHeight: 1.0,
            letterSpacing: "-3px",
            marginBottom: 20,
          }}>
            Atharva<br />
            <span style={{
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundImage: T.gradText,
              backgroundClip: "text",
            }}>
              Barke.
            </span>
          </h1>
        </Reveal>

        <Reveal delay={0.1}>
          <div style={{
            fontSize: "clamp(16px, 2.5vw, 22px)",
            color: T.muted,
            marginBottom: 28,
            height: 34,
            display: "flex",
            alignItems: "center",
            gap: 10,
          }}>
            <span style={{
              fontFamily: "'DM Mono', monospace",
              color: T.accent,
              fontSize: 14,
            }}>→</span>
            <span>{typed}</span>
            <span style={{ color: T.accent, animation: "blink 1s step-end infinite", fontWeight: 300 }}>|</span>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <p style={{
            fontSize: 16,
            color: T.muted,
            maxWidth: 540,
            lineHeight: 1.85,
            marginBottom: 40,
          }}>
            Diploma student in <span style={{ color: T.ink }}>AI & Machine Learning</span> from Maharashtra.
            Currently interning at <span style={{ color: T.ink }}>Elite Forums</span> — learning to build
            full-stack products and integrate AI into the real world.
          </p>
        </Reveal>

        <Reveal delay={0.2}>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <a href="mailto:barkeatharva33@gmail.com" style={{
              fontSize: 14,
              fontWeight: 600,
              padding: "12px 26px",
              background: T.accent,
              color: "#fff",
              borderRadius: 7,
              textDecoration: "none",
              letterSpacing: "0.01em",
              transition: "opacity .2s",
            }}>
              Get in touch
            </a>
            <a href="https://github.com/barkeatharva22" target="_blank" rel="noreferrer" style={{
              fontSize: 14,
              fontWeight: 500,
              padding: "12px 26px",
              background: "transparent",
              color: T.muted,
              border: `1px solid ${T.border}`,
              borderRadius: 7,
              textDecoration: "none",
              transition: "border-color .2s, color .2s",
            }}>
              GitHub ↗
            </a>
          </div>
        </Reveal>

        {/* scroll hint */}
        <div style={{
          position: "absolute",
          bottom: 40,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 6,
        }}>
          <div style={{ width: 1, height: 48, background: `linear-gradient(to bottom, transparent, ${T.dim})` }} />
          <div style={{ fontFamily: "monospace", fontSize: 10, color: T.dim, letterSpacing: "0.12em" }}>SCROLL</div>
        </div>
      </section>

      <Divider />

      {/* ── ABOUT ─────────────────────────────────────────────────── */}
      <section id="about">
        <div style={MAX}>
          <SectionLabel text="01 — About" />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem", alignItems: "start" }}>
            <div>
              <Reveal>
                <p style={{ fontSize: 12, fontFamily: "monospace", color: T.accent, letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: 16 }}>About me</p>
                <h2 style={{ fontSize: "clamp(26px,3.5vw,38px)", fontWeight: 750, letterSpacing: "-1px", lineHeight: 1.2, marginBottom: 24 }}>
                  The person<br />behind the code
                </h2>
              </Reveal>
              <Reveal delay={0.06}>
                <p style={{ fontSize: 15, color: T.muted, lineHeight: 1.9, marginBottom: 16 }}>
                  I'm <strong style={{ color: T.ink, fontWeight: 600 }}>Atharva Barke</strong> — a diploma
                  student from Maharashtra studying AI and Machine Learning. Right now I'm interning
                  at <span style={{ color: "#7c9fff" }}>Elite Forums</span>, where I'm discovering what
                  it actually means to ship software people use.
                </p>
                <p style={{ fontSize: 15, color: T.muted, lineHeight: 1.9 }}>
                  I pick up something new every day — a design pattern, an API quirk, a better way to
                  frame a problem. I'm early in my career and not pretending otherwise. What I bring is
                  curiosity, consistency, and a habit of finishing what I start.
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.1}>
              <div style={{ display: "grid", gap: 8, marginTop: 44 }}>
                {[
                  { label: "Location",   value: "Maharashtra, India" },
                  { label: "Education",  value: "Diploma · AI & ML" },
                  { label: "Currently",  value: "Intern @ Elite Forums" },
                  { label: "Email",      value: "barkeatharva33@gmail.com" },
                  { label: "GitHub",     value: "@barkeatharva22" },
                ].map(({ label, value }) => (
                  <div key={label} style={{
                    display: "grid",
                    gridTemplateColumns: "80px 1fr",
                    gap: 16,
                    padding: "12px 16px",
                    background: T.bgCard,
                    border: `1px solid ${T.border}`,
                    borderRadius: 7,
                    alignItems: "center",
                  }}>
                    <span style={{ fontFamily: "monospace", fontSize: 10, color: T.dim, letterSpacing: "0.1em", textTransform: "uppercase" }}>{label}</span>
                    <span style={{ fontSize: 13, color: T.ink }}>{value}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <Divider />

      {/* ── SKILLS ────────────────────────────────────────────────── */}
      <section id="skills" style={{ background: T.bgSurf }}>
        <div style={MAX}>
          <SectionLabel text="02 — Skills" />
          <Reveal>
            <p style={{ fontSize: 12, fontFamily: "monospace", color: T.accent, letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: 16 }}>Skills</p>
            <h2 style={{ fontSize: "clamp(26px,3.5vw,38px)", fontWeight: 750, letterSpacing: "-1px", marginBottom: 8 }}>
              What I work with
            </h2>
            <p style={{ fontSize: 14, color: T.muted, marginBottom: 48 }}>Honest self-assessment. Still learning every day.</p>
          </Reveal>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 4rem" }}>
            {SKILLS.map((s, i) => (
              <SkillBar key={s.name} {...s} delay={i * 0.06} />
            ))}
          </div>
        </div>
      </section>

      <Divider />

      {/* ── EXPERIENCE ────────────────────────────────────────────── */}
      <section id="experience">
        <div style={MAX}>
          <SectionLabel text="03 — Experience" />
          <Reveal>
            <p style={{ fontSize: 12, fontFamily: "monospace", color: T.accent, letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: 16 }}>Experience</p>
            <h2 style={{ fontSize: "clamp(26px,3.5vw,38px)", fontWeight: 750, letterSpacing: "-1px", marginBottom: 52 }}>
              Where I've been
            </h2>
          </Reveal>

          <div style={{ display: "grid", gap: 16 }}>
            {EXPERIENCE.map((e, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <div style={{
                  display: "grid",
                  gridTemplateColumns: "160px 1fr",
                  gap: "0 3rem",
                  padding: "28px 0",
                  borderTop: `1px solid ${T.border}`,
                }}>
                  <div>
                    <div style={{ fontFamily: "monospace", fontSize: 12, color: T.muted, marginBottom: 6 }}>{e.period}</div>
                    <div style={{ fontFamily: "monospace", fontSize: 11, color: T.accent, letterSpacing: "0.06em" }}>{e.org}</div>
                  </div>
                  <div>
                    <div style={{ fontSize: 17, fontWeight: 650, color: T.ink, marginBottom: 10, letterSpacing: "-0.3px" }}>{e.role}</div>
                    <div style={{ fontSize: 14, color: T.muted, lineHeight: 1.8 }}>{e.desc}</div>
                  </div>
                </div>
              </Reveal>
            ))}
            <div style={{ borderTop: `1px solid ${T.border}` }} />
          </div>
        </div>
      </section>

      <Divider />

      {/* ── PROJECTS ──────────────────────────────────────────────── */}
      <section id="projects" style={{ background: T.bgSurf }}>
        <div style={MAX}>
          <SectionLabel text="04 — Projects" />
          <Reveal>
            <p style={{ fontSize: 12, fontFamily: "monospace", color: T.accent, letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: 16 }}>Projects</p>
            <h2 style={{ fontSize: "clamp(26px,3.5vw,38px)", fontWeight: 750, letterSpacing: "-1px", marginBottom: 48 }}>
              Things I've built
            </h2>
          </Reveal>

          <div style={{ display: "grid", gap: 14 }}>
            {PROJECTS.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.07}>
                <ProjectRow {...p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Divider />

      {/* ── SERVICES ──────────────────────────────────────────────── */}
      <section id="services">
        <div style={MAX}>
          <SectionLabel text="05 — Services" />
          <Reveal>
            <p style={{ fontSize: 12, fontFamily: "monospace", color: T.accent, letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: 16 }}>Services</p>
            <h2 style={{ fontSize: "clamp(26px,3.5vw,38px)", fontWeight: 750, letterSpacing: "-1px", marginBottom: 48 }}>
              What I can do for you
            </h2>
          </Reveal>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 12 }}>
            {SERVICES.map((s, i) => (
              <Reveal key={s.name} delay={i * 0.07}>
                <ServiceCard {...s} idx={i} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Divider />

      {/* ── CONTACT ───────────────────────────────────────────────── */}
      <section id="contact">
        <div style={{ maxWidth: 960, margin: "0 auto", padding: "8rem 2.5rem" }}>
          <Reveal>
            <div style={{
              background: T.bgCard,
              border: `1px solid ${T.border}`,
              borderRadius: 16,
              padding: "4rem",
              textAlign: "center",
              position: "relative",
              overflow: "hidden",
            }}>
              {/* soft accent glow */}
              <div style={{
                position: "absolute", top: -80, left: "50%", transform: "translateX(-50%)",
                width: 400, height: 200,
                background: `radial-gradient(ellipse, ${T.accentLo} 0%, transparent 70%)`,
                pointerEvents: "none",
              }} />
              <p style={{ fontSize: 12, fontFamily: "monospace", color: T.accent, letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: 20 }}>Contact</p>
              <h2 style={{ fontSize: "clamp(30px,5vw,54px)", fontWeight: 800, letterSpacing: "-2px", lineHeight: 1.1, marginBottom: 16 }}>
                Let's build something<br />
                <span style={{ WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundImage: T.gradText, backgroundClip: "text" }}>
                  together.
                </span>
              </h2>
              <p style={{ fontSize: 15, color: T.muted, maxWidth: 400, margin: "0 auto 36px", lineHeight: 1.8 }}>
                Whether you have a project, an internship, or just want to talk tech — I'm here.
              </p>
              <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
                <a href="mailto:barkeatharva33@gmail.com" style={{
                  fontSize: 14, fontWeight: 600, padding: "13px 28px",
                  background: T.accent, color: "#fff", borderRadius: 7,
                  textDecoration: "none", letterSpacing: "0.01em",
                }}>
                  barkeatharva33@gmail.com
                </a>
                <a href="https://github.com/barkeatharva22" target="_blank" rel="noreferrer" style={{
                  fontSize: 14, fontWeight: 500, padding: "13px 28px",
                  background: "transparent", color: T.muted,
                  border: `1px solid ${T.border}`, borderRadius: 7,
                  textDecoration: "none",
                }}>
                  github.com/barkeatharva22 ↗
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── FOOTER ────────────────────────────────────────────────── */}
      <footer style={{
        borderTop: `1px solid ${T.border}`,
        padding: "1.5rem 2.5rem",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        maxWidth: 960,
        margin: "0 auto",
      }}>
        <span style={{ fontFamily: "monospace", fontSize: 11, color: T.dim }}>© 2025 Atharva Barke</span>
        <span style={{ fontFamily: "monospace", fontSize: 11, color: T.dim }}>
          Built with <span style={{ color: T.accent }}>React</span>
        </span>
      </footer>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=DM+Mono:wght@400;500&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body { background: #06080f; }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-track { background: #06080f; }
        ::-webkit-scrollbar-thumb { background: #1c2333; border-radius: 3px; }
        ::-webkit-scrollbar-thumb:hover { background: #2e3f5c; }
        ::selection { background: #4f72ff30; color: #e8edf5; }
        a:hover { opacity: .82; }
        @media (max-width: 700px) {
          nav > div:nth-child(2) { display: none; }
          section [style*="grid-template-columns: 1fr 1fr"],
          section [style*="gridTemplateColumns: 1fr 1fr"],
          section [style*="gridTemplateColumns: 160px"],
          section [style*="gridTemplateColumns: repeat(2"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────
   SKILL BAR
───────────────────────────────────────────────────────────────── */
function SkillBar({ name, pct, cat, delay }) {
  const ref = useRef();
  const vis  = useInView(ref);
  return (
    <div ref={ref} style={{ marginBottom: 28 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 8 }}>
        <span style={{ fontSize: 14, color: T.ink, fontWeight: 500 }}>{name}</span>
        <span style={{ fontFamily: "monospace", fontSize: 11, color: T.dim }}>{cat}</span>
      </div>
      <div style={{ height: 2, background: T.border, borderRadius: 1, overflow: "hidden" }}>
        <div style={{
          height: "100%",
          background: T.grad,
          borderRadius: 1,
          width:  vis ? `${pct}%` : "0%",
          transition: `width 1s ${delay + 0.15}s cubic-bezier(.22,1,.36,1)`,
        }} />
      </div>
      <div style={{ textAlign: "right", marginTop: 4 }}>
        <span style={{ fontFamily: "monospace", fontSize: 10, color: T.dim }}>{vis ? `${pct}%` : "—"}</span>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────
   PROJECT ROW
───────────────────────────────────────────────────────────────── */
function ProjectRow({ name, desc, stack, year, link }) {
  const [hov, setHov] = useState(false);
  const El = link ? "a" : "div";
  return (
    <El
      href={link} target="_blank" rel="noreferrer"
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: "grid",
        gridTemplateColumns: "1fr auto",
        gap: "1.5rem",
        padding: "24px 28px",
        background: hov ? T.bgHov : T.bgCard,
        border: `1px solid ${hov ? T.borderHi : T.border}`,
        borderRadius: 10,
        transition: "background .2s, border-color .2s",
        cursor: link ? "pointer" : "default",
        textDecoration: "none",
        color: "inherit",
      }}
    >
      <div>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
          <span style={{ fontSize: 16, fontWeight: 650, color: T.ink, letterSpacing: "-0.3px" }}>{name}</span>
          <span style={{ fontFamily: "monospace", fontSize: 11, color: T.dim }}>{year}</span>
        </div>
        <p style={{ fontSize: 13, color: T.muted, lineHeight: 1.75, marginBottom: 14 }}>{desc}</p>
        <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
          {stack.map(s => <Tag key={s}>{s}</Tag>)}
        </div>
      </div>
      <div style={{
        alignSelf: "center",
        fontSize: 18,
        color: hov ? T.accent : T.dim,
        transition: "color .2s, transform .2s",
        transform: hov ? "translate(3px,-3px)" : "none",
      }}>↗</div>
    </El>
  );
}

/* ─────────────────────────────────────────────────────────────────
   SERVICE CARD
───────────────────────────────────────────────────────────────── */
function ServiceCard({ name, desc, idx }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        padding: "28px",
        background: hov ? T.bgHov : T.bgCard,
        border: `1px solid ${hov ? T.borderHi : T.border}`,
        borderRadius: 10,
        transition: "background .2s, border-color .2s",
      }}
    >
      <div style={{
        fontFamily: "monospace",
        fontSize: 11,
        color: T.accent,
        letterSpacing: "0.12em",
        marginBottom: 14,
      }}>
        0{idx + 1}
      </div>
      <div style={{ fontSize: 15, fontWeight: 650, color: T.ink, marginBottom: 8 }}>{name}</div>
      <div style={{ fontSize: 13, color: T.muted, lineHeight: 1.7 }}>{desc}</div>
    </div>
  );
}