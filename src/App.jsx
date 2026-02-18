import { useState, useEffect, useRef } from "react";

const NAV_ITEMS = ["Home", "About", "Experience", "Education", "Skills", "Contact"];

const SKILLS = [
  { name: "Large Language Models", level: 45, color: "#a78bfa" },
  { name: "Machine Learning", level: 85, color: "#60a5fa" },
  { name: "Python", level: 88, color: "#34d399" },
  { name: "Data Visualization", level: 82, color: "#f472b6" },
  { name: "AI / Deep Learning", level: 50, color: "#fb923c" },
  { name: "IoT (Internet of Things)", level: 70, color: "#f97316" },
  { name: "MongoDB", level: 75, color: "#facc15" },
  { name: "Presentation Skills", level: 92, color: "#e879f9" },
  { name: "Quantum Computing", level: 20, color: "#38bdf8" },
];

const EXPERIENCE = [
  {
    company: "CADMATIC Software Solutions",
    role: "Engineering Data Analysis and Visualization",
    period: "June 2025 · 1 month",
    location: "Thane, Maharashtra, India",
    points: [
      "Gained hands-on experience with CADMATIC Software focusing on engineering data management.",
      "Developed interactive dashboards using Python to visualize complex datasets.",
      "Integrated an AI-powered chatbot using LLMs to enhance data insights.",
    ],
    color: "#a78bfa",
  },
  {
    company: "NoviTech R&D Pvt Ltd",
    role: "Artificial Intelligence Intern",
    period: "Jan 2025 – Feb 2025 · 2 months",
    location: "India",
    points: [
      "Worked on real-world AI research and development projects.",
      "Applied machine learning models to solve practical engineering problems.",
      "Collaborated with senior engineers on AI-driven solutions.",
    ],
    color: "#60a5fa",
  },
];

const CERTS = [
  "C Essentials 2",
  "MongoDB CRUD Operations: Replace and Delete Documents",
  "Getting Started with AI on Jetson Nano",
  "Quantum Computing in Electrical Engineering",
  "MongoDB Indexes",
];

function ParticleCanvas() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let animId;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);
    const particles = Array.from({ length: 80 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2 + 0.5,
      dx: (Math.random() - 0.5) * 0.4,
      dy: (Math.random() - 0.5) * 0.4,
      alpha: Math.random() * 0.5 + 0.2,
      color: ["#a78bfa", "#60a5fa", "#34d399", "#f472b6"][Math.floor(Math.random() * 4)],
    }));
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.dx; p.y += p.dy;
        if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color + Math.floor(p.alpha * 255).toString(16).padStart(2, "0");
        ctx.fill();
      });
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dist = Math.hypot(particles[i].x - particles[j].x, particles[i].y - particles[j].y);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(167,139,250,${0.12 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(animId); window.removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={canvasRef} style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none" }} />;
}

function SkillBar({ name, level, color, delay }) {
  const [width, setWidth] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setTimeout(() => setWidth(level), delay); obs.disconnect(); }
    }, { threshold: 0.3 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [level, delay]);
  return (
    <div ref={ref} style={{ marginBottom: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
        <span style={{ color: "#e2e8f0", fontSize: 14, fontWeight: 500 }}>{name}</span>
        <span style={{ color, fontSize: 14, fontWeight: 700 }}>{level}%</span>
      </div>
      <div style={{ background: "rgba(255,255,255,0.07)", borderRadius: 99, height: 8, overflow: "hidden" }}>
        <div style={{
          height: "100%", borderRadius: 99, width: `${width}%`,
          background: `linear-gradient(90deg, ${color}88, ${color})`,
          boxShadow: `0 0 12px ${color}88`,
          transition: "width 1.2s cubic-bezier(.4,0,.2,1)",
        }} />
      </div>
    </div>
  );
}

function GlowCard({ children, style = {} }) {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);
  const ref = useRef(null);
  const handleMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    setPos({ x: clientX - rect.left, y: clientY - rect.top });
  };
  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onTouchMove={handleMove}
      onTouchStart={() => setHovered(true)}
      onTouchEnd={() => setHovered(false)}
      style={{
        position: "relative", overflow: "hidden",
        background: "rgba(15,15,30,0.7)",
        border: "1px solid rgba(167,139,250,0.2)",
        borderRadius: 20,
        backdropFilter: "blur(20px)",
        transition: "transform 0.3s, box-shadow 0.3s",
        transform: hovered ? "translateY(-4px)" : "translateY(0)",
        boxShadow: hovered ? "0 20px 60px rgba(167,139,250,0.25)" : "0 4px 20px rgba(0,0,0,0.3)",
        ...style,
      }}
    >
      {hovered && (
        <div style={{
          position: "absolute", pointerEvents: "none",
          width: 300, height: 300, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(167,139,250,0.15) 0%, transparent 70%)",
          left: pos.x - 150, top: pos.y - 150,
        }} />
      )}
      {children}
    </div>
  );
}

function SocialIcon({ href, label, color, icon }) {
  const [pressed, setPressed] = useState(false);
  return (
    <a
      href={href}
      target={href.startsWith("mailto") ? "_self" : "_blank"}
      rel="noopener noreferrer"
      aria-label={label}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onTouchStart={() => setPressed(true)}
      onTouchEnd={() => setPressed(false)}
      style={{
        display: "inline-flex", alignItems: "center", justifyContent: "center",
        width: 52, height: 52, borderRadius: 14,
        background: pressed ? color + "33" : "rgba(255,255,255,0.06)",
        border: `1.5px solid ${pressed ? color : "rgba(255,255,255,0.12)"}`,
        color: pressed ? color : "#94a3b8",
        textDecoration: "none",
        transform: pressed ? "scale(0.92)" : "scale(1)",
        boxShadow: pressed ? `0 0 20px ${color}66` : "none",
        transition: "all 0.18s cubic-bezier(.4,0,.2,1)",
        cursor: "pointer",
      }}
    >{icon}</a>
  );
}

export default function Portfolio() {
  const [active, setActive] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setActive(id);
    setMenuOpen(false);
  };

  const handleSend = () => {
    if (!form.name || !form.message) return;
    const subject = encodeURIComponent(form.subject || `Message from ${form.name}`);
    const body = encodeURIComponent(
      `Hi Barnaba,\n\nMy name is ${form.name}.${form.email ? "\nReply to: " + form.email : ""}\n\n${form.message}\n\nBest regards,\n${form.name}`
    );
    window.location.href = `mailto:barnabapadmanaban@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => { setSent(false); setForm({ name: "", email: "", subject: "", message: "" }); }, 4000);
  };

  const inputStyle = {
    width: "100%", padding: "14px 18px", borderRadius: 12, fontSize: 15,
    background: "rgba(255,255,255,0.05)", border: "1.5px solid rgba(167,139,250,0.2)",
    color: "#e2e8f0", outline: "none", transition: "border-color 0.2s",
    fontFamily: "inherit",
  };

  const LinkedInIcon = () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
      <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/>
      <circle cx="4" cy="4" r="2"/>
    </svg>
  );
  const GitHubIcon = () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
    </svg>
  );
  const MailIcon = ({ size = 22 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
      <polyline points="22,6 12,13 2,6"/>
    </svg>
  );

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", background: "#070714", minHeight: "100vh", color: "#e2e8f0", overflowX: "hidden" }}>
      <ParticleCanvas />

      {/* NAV */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: scrolled ? "rgba(7,7,20,0.9)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(167,139,250,0.1)" : "none",
        transition: "all 0.4s", padding: "0 24px",
        display: "flex", alignItems: "center", justifyContent: "space-between", height: 64,
      }}>
        <div style={{ fontSize: 22, fontWeight: 800, background: "linear-gradient(135deg,#a78bfa,#60a5fa)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
          BP<span style={{ fontSize: 10, WebkitTextFillColor: "#a78bfa", verticalAlign: "super" }}>✦</span>
        </div>
        <div style={{ display: "flex", gap: 4 }} className="desktop-nav">
          {NAV_ITEMS.map((item) => (
            <button key={item} onClick={() => scrollTo(item)} style={{
              background: active === item ? "rgba(167,139,250,0.15)" : "transparent",
              border: active === item ? "1px solid rgba(167,139,250,0.4)" : "1px solid transparent",
              color: active === item ? "#a78bfa" : "#94a3b8",
              padding: "6px 14px", borderRadius: 99, cursor: "pointer",
              fontSize: 13, fontWeight: 500, transition: "all 0.2s",
            }}>{item}</button>
          ))}
        </div>
        <button onClick={() => setMenuOpen(!menuOpen)} className="hamburger" style={{ display: "none", background: "none", border: "none", color: "#a78bfa", fontSize: 24, cursor: "pointer" }}>☰</button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{ position: "fixed", inset: 0, zIndex: 99, background: "rgba(7,7,20,0.97)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 24 }}>
          <button onClick={() => setMenuOpen(false)} style={{ position: "absolute", top: 20, right: 24, background: "none", border: "none", color: "#a78bfa", fontSize: 32, cursor: "pointer" }}>✕</button>
          {NAV_ITEMS.map((item) => (
            <button key={item} onClick={() => scrollTo(item)} style={{ background: "none", border: "none", color: "#e2e8f0", fontSize: 26, fontWeight: 700, cursor: "pointer", letterSpacing: 2 }}>{item}</button>
          ))}
        </div>
      )}

      {/* HERO */}
      <section id="home" style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "0 24px", position: "relative", zIndex: 1, textAlign: "center" }}>
        <div style={{ width: 120, height: 120, borderRadius: "50%", marginBottom: 28, background: "linear-gradient(135deg, #a78bfa, #60a5fa, #34d399)", padding: 3, boxShadow: "0 0 60px rgba(167,139,250,0.5)" }}>
          <div style={{ width: "100%", height: "100%", borderRadius: "50%", background: "#0f0f28", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 44, fontWeight: 800, color: "#a78bfa" }}>BP</div>
        </div>
        <div style={{ fontSize: 13, letterSpacing: 4, color: "#a78bfa", marginBottom: 16, textTransform: "uppercase" }}>✦ Technologist ✦</div>
        <h1 style={{ fontSize: "clamp(36px, 8vw, 72px)", fontWeight: 900, lineHeight: 1.1, margin: "0 0 20px", background: "linear-gradient(135deg, #ffffff 0%, #a78bfa 50%, #60a5fa 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
          Barnaba<br />Padmanaban
        </h1>
        <p style={{ maxWidth: 560, color: "#94a3b8", fontSize: 17, lineHeight: 1.7, marginBottom: 36 }}>
          B.Tech student at <span style={{ color: "#a78bfa" }}>Karunya Institute of Technology</span>, specializing in AI &amp; Data Science. Building intelligent systems with LLMs, ML, and cutting-edge technology.
        </p>
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap", justifyContent: "center", marginBottom: 44 }}>
          <button onClick={() => scrollTo("Contact")} style={{ padding: "14px 36px", borderRadius: 99, border: "none", background: "linear-gradient(135deg, #a78bfa, #60a5fa)", color: "#fff", fontSize: 15, fontWeight: 700, cursor: "pointer", boxShadow: "0 8px 32px rgba(167,139,250,0.4)", transition: "transform 0.2s, box-shadow 0.2s" }}
            onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.05)"; e.currentTarget.style.boxShadow = "0 12px 40px rgba(167,139,250,0.6)"; }}
            onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = "0 8px 32px rgba(167,139,250,0.4)"; }}>
            Get In Touch
          </button>
          <button onClick={() => scrollTo("Experience")} style={{ padding: "14px 36px", borderRadius: 99, background: "transparent", border: "1.5px solid rgba(167,139,250,0.5)", color: "#a78bfa", fontSize: 15, fontWeight: 700, cursor: "pointer", transition: "all 0.2s" }}
            onMouseEnter={e => { e.currentTarget.style.background = "rgba(167,139,250,0.1)"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}>
            View Work
          </button>
        </div>
        <div style={{ display: "flex", gap: 16 }}>
          <SocialIcon href="https://www.linkedin.com/in/barnaba-padmanaban-611663323" label="LinkedIn" color="#0ea5e9" icon={<LinkedInIcon />} />
          <SocialIcon href="https://github.com/BarnabaPadmanaban" label="GitHub" color="#a78bfa" icon={<GitHubIcon />} />
          <SocialIcon href="mailto:barnabapadmanaban@gmail.com" label="Email" color="#34d399" icon={<MailIcon />} />
        </div>
        <div style={{ position: "absolute", bottom: 32, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 8, color: "#4a4a6a", fontSize: 12 }}>
          <span>Scroll</span>
          <div style={{ width: 1, height: 48, background: "linear-gradient(to bottom, #4a4a6a, transparent)", animation: "pulse 2s infinite" }} />
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" style={{ minHeight: "100vh", display: "flex", alignItems: "center", padding: "100px 24px", position: "relative", zIndex: 1, maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, width: "100%", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 12, letterSpacing: 4, color: "#a78bfa", marginBottom: 16, textTransform: "uppercase" }}>About Me</div>
            <h2 style={{ fontSize: "clamp(28px,5vw,48px)", fontWeight: 800, lineHeight: 1.2, marginBottom: 24, color: "#fff" }}>
              Turning Data<br /><span style={{ background: "linear-gradient(135deg,#a78bfa,#60a5fa)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Into Intelligence</span>
            </h2>
            <p style={{ color: "#94a3b8", lineHeight: 1.8, fontSize: 16, marginBottom: 20 }}>
              I'm a passionate AI &amp; Data Science student at <strong style={{ color: "#e2e8f0" }}>Karunya Institute of Technology and Sciences</strong> (2024–2028), driven by curiosity about how machines can learn and make sense of complex data.
            </p>
            <p style={{ color: "#94a3b8", lineHeight: 1.8, fontSize: 16 }}>
              With internship experience at top companies and expertise in LLMs, Python, and AI, I love building intelligent systems that solve real-world problems.
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            {[
              { label: "Internships", value: "2+", icon: "💼", color: "#a78bfa" },
              { label: "Certifications", value: "5+", icon: "🏆", color: "#60a5fa" },
              { label: "Tech Stack", value: "10+", icon: "⚙️", color: "#34d399" },
              { label: "Year", value: "2nd", icon: "🎓", color: "#f472b6" },
            ].map((stat) => (
              <GlowCard key={stat.label} style={{ padding: 24, textAlign: "center" }}>
                <div style={{ fontSize: 32, marginBottom: 8 }}>{stat.icon}</div>
                <div style={{ fontSize: 32, fontWeight: 800, color: stat.color }}>{stat.value}</div>
                <div style={{ fontSize: 13, color: "#64748b", marginTop: 4 }}>{stat.label}</div>
              </GlowCard>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" style={{ padding: "100px 24px", position: "relative", zIndex: 1, maxWidth: 900, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <div style={{ fontSize: 12, letterSpacing: 4, color: "#a78bfa", marginBottom: 12, textTransform: "uppercase" }}>Experience</div>
          <h2 style={{ fontSize: "clamp(28px,5vw,48px)", fontWeight: 800, color: "#fff" }}>Where I've Worked</h2>
        </div>
        <div style={{ position: "relative" }}>
          <div style={{ position: "absolute", left: 24, top: 0, bottom: 0, width: 2, background: "linear-gradient(to bottom, #a78bfa, #60a5fa, transparent)" }} />
          {EXPERIENCE.map((exp, i) => (
            <div key={i} style={{ position: "relative", paddingLeft: 72, marginBottom: 40 }}>
              <div style={{ position: "absolute", left: 15, top: 24, width: 18, height: 18, borderRadius: "50%", background: exp.color, boxShadow: `0 0 20px ${exp.color}88`, border: "3px solid #070714" }} />
              <GlowCard style={{ padding: 32 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12, marginBottom: 16 }}>
                  <div>
                    <h3 style={{ fontSize: 20, fontWeight: 700, color: "#fff", margin: "0 0 4px" }}>{exp.role}</h3>
                    <div style={{ color: exp.color, fontWeight: 600, fontSize: 15 }}>{exp.company}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ background: `${exp.color}22`, color: exp.color, padding: "4px 14px", borderRadius: 99, fontSize: 13, fontWeight: 600 }}>{exp.period}</div>
                    <div style={{ color: "#64748b", fontSize: 13, marginTop: 4 }}>📍 {exp.location}</div>
                  </div>
                </div>
                <ul style={{ padding: 0, margin: 0, listStyle: "none" }}>
                  {exp.points.map((p, j) => (
                    <li key={j} style={{ display: "flex", gap: 12, marginBottom: 10, color: "#94a3b8", fontSize: 15, lineHeight: 1.6 }}>
                      <span style={{ color: exp.color, marginTop: 4, flexShrink: 0 }}>▸</span>{p}
                    </li>
                  ))}
                </ul>
              </GlowCard>
            </div>
          ))}
        </div>
      </section>

      {/* EDUCATION — FULLY SEPARATE SECTION */}
      <section id="education" style={{ padding: "100px 24px", position: "relative", zIndex: 1, maxWidth: 900, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <div style={{ fontSize: 12, letterSpacing: 4, color: "#34d399", marginBottom: 12, textTransform: "uppercase" }}>Education</div>
          <h2 style={{ fontSize: "clamp(28px,5vw,48px)", fontWeight: 800, color: "#fff" }}>Where I Study</h2>
        </div>
        <GlowCard style={{ padding: 40 }}>
          <div style={{ display: "flex", gap: 28, alignItems: "flex-start", flexWrap: "wrap" }}>
            <div style={{ width: 80, height: 80, borderRadius: 22, background: "linear-gradient(135deg,#34d399,#60a5fa)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36, flexShrink: 0, boxShadow: "0 0 40px rgba(52,211,153,0.35)" }}>🎓</div>
            <div style={{ flex: 1, minWidth: 220 }}>
              <div style={{ fontSize: 11, letterSpacing: 3, color: "#34d399", textTransform: "uppercase", marginBottom: 10 }}>Bachelor of Technology</div>
              <h3 style={{ fontSize: 24, fontWeight: 800, color: "#fff", margin: "0 0 8px" }}>Artificial Intelligence &amp; Data Science</h3>
              <div style={{ color: "#34d399", fontWeight: 600, fontSize: 16, marginBottom: 6 }}>Karunya Institute of Technology and Sciences</div>
              <div style={{ color: "#64748b", fontSize: 14, marginBottom: 24 }}>📍 Coimbatore, Tamil Nadu, India</div>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <span style={{ background: "#34d39922", color: "#34d399", padding: "7px 20px", borderRadius: 99, fontSize: 14, fontWeight: 600, border: "1px solid #34d39944" }}>2024 – 2028</span>
                <span style={{ background: "rgba(52,211,153,0.07)", color: "#34d399", padding: "7px 20px", borderRadius: 99, fontSize: 14, border: "1px solid rgba(52,211,153,0.25)", display: "flex", alignItems: "center", gap: 6 }}>
                  <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#34d399", display: "inline-block", boxShadow: "0 0 6px #34d399" }}></span>
                  Currently Pursuing
                </span>
                <span style={{ background: "rgba(96,165,250,0.07)", color: "#60a5fa", padding: "7px 20px", borderRadius: 99, fontSize: 14, border: "1px solid rgba(96,165,250,0.25)" }}>2nd Year</span>
              </div>
            </div>
          </div>
        </GlowCard>
      </section>

      {/* SKILLS */}
      <section id="skills" style={{ padding: "100px 24px", position: "relative", zIndex: 1, maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <div style={{ fontSize: 12, letterSpacing: 4, color: "#a78bfa", marginBottom: 12, textTransform: "uppercase" }}>Skills</div>
          <h2 style={{ fontSize: "clamp(28px,5vw,48px)", fontWeight: 800, color: "#fff" }}>My Expertise</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "start" }}>
          <GlowCard style={{ padding: 40 }}>
            <h3 style={{ color: "#fff", fontWeight: 700, fontSize: 20, marginBottom: 32 }}>Technical Proficiency</h3>
            {SKILLS.map((s, i) => <SkillBar key={s.name} {...s} delay={i * 100} />)}
          </GlowCard>
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            <GlowCard style={{ padding: 32 }}>
              <h3 style={{ color: "#fff", fontWeight: 700, fontSize: 20, marginBottom: 24 }}>🏅 Certifications</h3>
              {CERTS.map((cert, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14, padding: "12px 16px", borderRadius: 12, background: "rgba(167,139,250,0.06)", border: "1px solid rgba(167,139,250,0.12)" }}>
                  <span style={{ color: "#a78bfa", fontSize: 18 }}>✦</span>
                  <span style={{ color: "#94a3b8", fontSize: 14 }}>{cert}</span>
                </div>
              ))}
            </GlowCard>
            <GlowCard style={{ padding: 32 }}>
              <h3 style={{ color: "#fff", fontWeight: 700, fontSize: 20, marginBottom: 20 }}>🛠 Tech Stack</h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                {["Python", "LLMs", "TensorFlow", "MongoDB", "Jetson Nano", "Quantum Computing", "Data Science", "AI Chatbot", "Dashboard Dev", "C"].map((tech) => (
                  <span key={tech} style={{ padding: "6px 16px", borderRadius: 99, background: "rgba(96,165,250,0.1)", border: "1px solid rgba(96,165,250,0.3)", color: "#60a5fa", fontSize: 13, fontWeight: 500 }}>{tech}</span>
                ))}
              </div>
            </GlowCard>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ padding: "100px 24px 140px", position: "relative", zIndex: 1, maxWidth: 800, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <div style={{ fontSize: 12, letterSpacing: 4, color: "#a78bfa", marginBottom: 12, textTransform: "uppercase" }}>Contact</div>
          <h2 style={{ fontSize: "clamp(28px,5vw,48px)", fontWeight: 800, color: "#fff", marginBottom: 16 }}>Let's Connect</h2>
          <p style={{ color: "#94a3b8", fontSize: 17, lineHeight: 1.7 }}>
            I'm always open to exciting opportunities, collaborations, or just a good conversation about AI.
          </p>
        </div>

        {/* Quick contact links */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 48 }}>
          {[
            {
              href: "mailto:barnabapadmanaban@gmail.com",
              label: "barnabapadmanaban@gmail.com",
              icon: <MailIcon size={18} />,
              color: "#34d399", bg: "rgba(52,211,153,0.08)", openSelf: true,
            },
            {
              href: "https://www.linkedin.com/in/barnaba-padmanaban-611663323",
              label: "linkedin.com/in/barnaba-padmanaban",
              icon: <LinkedInIcon />,
              color: "#0ea5e9", bg: "rgba(14,165,233,0.08)", openSelf: false,
            },
            {
              href: "https://github.com/BarnabaPadmanaban",
              label: "github.com/BarnabaPadmanaban",
              icon: <GitHubIcon />,
              color: "#a78bfa", bg: "rgba(167,139,250,0.08)", openSelf: false,
            },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              target={item.openSelf ? "_self" : "_blank"}
              rel="noopener noreferrer"
              style={{ display: "flex", alignItems: "center", gap: 20, padding: "18px 24px", borderRadius: 16, background: item.bg, border: `1.5px solid ${item.color}33`, color: "#e2e8f0", textDecoration: "none", transition: "all 0.25s" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = item.color; e.currentTarget.style.transform = "translateX(6px)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = item.color + "33"; e.currentTarget.style.transform = "translateX(0)"; }}
              onTouchStart={e => { e.currentTarget.style.borderColor = item.color; e.currentTarget.style.transform = "translateX(6px)"; }}
              onTouchEnd={e => { e.currentTarget.style.borderColor = item.color + "33"; e.currentTarget.style.transform = "translateX(0)"; }}
            >
              <span style={{ width: 40, height: 40, borderRadius: 12, background: item.color + "22", display: "flex", alignItems: "center", justifyContent: "center", color: item.color, flexShrink: 0 }}>{item.icon}</span>
              <span style={{ fontSize: 15, color: "#cbd5e1" }}>{item.label}</span>
              <span style={{ marginLeft: "auto", color: item.color, fontSize: 20 }}>→</span>
            </a>
          ))}
        </div>

        {/* DROP A MESSAGE FORM */}
        <GlowCard style={{ padding: 40 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 32 }}>
            <div style={{ width: 48, height: 48, borderRadius: 14, background: "linear-gradient(135deg,#a78bfa,#60a5fa)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>✉️</div>
            <div>
              <h3 style={{ color: "#fff", fontWeight: 700, fontSize: 20, margin: "0 0 4px" }}>Drop Me a Message</h3>
              <p style={{ color: "#64748b", fontSize: 13, margin: 0 }}>Fills your email app — hit send and it goes straight to me!</p>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
            <div>
              <label style={{ color: "#94a3b8", fontSize: 13, fontWeight: 500, display: "block", marginBottom: 8 }}>Your Name <span style={{ color: "#f472b6" }}>*</span></label>
              <input
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                placeholder="John Doe"
                style={inputStyle}
                onFocus={e => e.target.style.borderColor = "#a78bfa"}
                onBlur={e => e.target.style.borderColor = "rgba(167,139,250,0.2)"}
              />
            </div>
            <div>
              <label style={{ color: "#94a3b8", fontSize: 13, fontWeight: 500, display: "block", marginBottom: 8 }}>Your Email <span style={{ color: "#64748b" }}>(optional)</span></label>
              <input
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                type="email"
                style={inputStyle}
                onFocus={e => e.target.style.borderColor = "#a78bfa"}
                onBlur={e => e.target.style.borderColor = "rgba(167,139,250,0.2)"}
              />
            </div>
          </div>

          <div style={{ marginBottom: 16 }}>
            <label style={{ color: "#94a3b8", fontSize: 13, fontWeight: 500, display: "block", marginBottom: 8 }}>Subject</label>
            <input
              value={form.subject}
              onChange={e => setForm({ ...form, subject: e.target.value })}
              placeholder="Let's collaborate!"
              style={inputStyle}
              onFocus={e => e.target.style.borderColor = "#a78bfa"}
              onBlur={e => e.target.style.borderColor = "rgba(167,139,250,0.2)"}
            />
          </div>

          <div style={{ marginBottom: 28 }}>
            <label style={{ color: "#94a3b8", fontSize: 13, fontWeight: 500, display: "block", marginBottom: 8 }}>Message <span style={{ color: "#f472b6" }}>*</span></label>
            <textarea
              value={form.message}
              onChange={e => setForm({ ...form, message: e.target.value })}
              placeholder="Hi Barnaba, I'd love to connect about..."
              rows={5}
              style={{ ...inputStyle, resize: "vertical", lineHeight: 1.7 }}
              onFocus={e => e.target.style.borderColor = "#a78bfa"}
              onBlur={e => e.target.style.borderColor = "rgba(167,139,250,0.2)"}
            />
          </div>

          <button
            onClick={handleSend}
            disabled={!form.name || !form.message}
            style={{
              width: "100%", padding: "16px", borderRadius: 12, border: "none",
              background: sent
                ? "linear-gradient(135deg,#34d399,#0ea5e9)"
                : (!form.name || !form.message)
                  ? "rgba(167,139,250,0.15)"
                  : "linear-gradient(135deg,#a78bfa,#60a5fa)",
              color: (!form.name || !form.message) ? "#4a4a6a" : "#fff",
              fontSize: 16, fontWeight: 700,
              cursor: (!form.name || !form.message) ? "not-allowed" : "pointer",
              boxShadow: (!form.name || !form.message) ? "none" : "0 8px 32px rgba(167,139,250,0.35)",
              transition: "all 0.3s",
              display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
            }}
            onMouseEnter={e => { if (form.name && form.message && !sent) { e.currentTarget.style.transform = "scale(1.02)"; e.currentTarget.style.boxShadow = "0 12px 40px rgba(167,139,250,0.5)"; } }}
            onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = "0 8px 32px rgba(167,139,250,0.35)"; }}
          >
            {sent ? (
              <><span style={{ fontSize: 18 }}>✓</span> Email App Opened — Hit Send!</>
            ) : (
              <>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
                </svg>
                Send Message to Barnaba
              </>
            )}
          </button>

          {!form.name || !form.message ? (
            <p style={{ textAlign: "center", color: "#4a5568", fontSize: 12, marginTop: 12 }}>Fill in your name and message to send ✦</p>
          ) : null}
        </GlowCard>

        {/* Social icons */}
        <div style={{ display: "flex", justifyContent: "center", gap: 20, marginTop: 48 }}>
          <SocialIcon href="https://www.linkedin.com/in/barnaba-padmanaban-611663323" label="LinkedIn" color="#0ea5e9" icon={<LinkedInIcon />} />
          <SocialIcon href="https://github.com/BarnabaPadmanaban" label="GitHub" color="#a78bfa" icon={<GitHubIcon />} />
          <SocialIcon href="mailto:barnabapadmanaban@gmail.com" label="Email" color="#34d399" icon={<MailIcon />} />
        </div>
      </section>

      {/* Footer */}
      <div style={{ textAlign: "center", padding: "24px", borderTop: "1px solid rgba(167,139,250,0.1)", color: "#4a4a6a", fontSize: 13, position: "relative", zIndex: 1 }}>
        Built with ✦ by Barnaba Padmanaban · 2025
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        @keyframes pulse { 0%,100% { opacity: 0.3 } 50% { opacity: 1 } }
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .hamburger { display: block !important; }
          section > div { grid-template-columns: 1fr !important; }
        }
        input::placeholder, textarea::placeholder { color: #374151; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #070714; }
        ::-webkit-scrollbar-thumb { background: #a78bfa44; border-radius: 99px; }
      `}</style>
    </div>
  );
}
