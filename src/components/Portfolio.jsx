import { motion, useScroll, useSpring } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Download,
  Sun,
  Moon,
  Sparkles,
  ShieldCheck,
  Cpu,
  Code2,
  Blocks,
  Rocket,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { useMemo, useState } from "react";

function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

function MiniStat({ value, label, dark }) {
  return (
    <div
      className={cn(
        "rounded-2xl border p-4",
        dark ? "border-white/10 bg-white/5" : "border-slate-200/70 bg-white"
      )}
    >
      <p className={cn("text-2xl font-extrabold", dark ? "text-white" : "text-slate-900")}>
        {value}
      </p>
      <p className={cn("text-xs mt-1", dark ? "text-slate-200/75" : "text-slate-600")}>
        {label}
      </p>
    </div>
  );
}

function SectionTitle({ eyebrow, title, body, dark, id }) {
  return (
    <div id={id} className="max-w-2xl">
      <p className={cn("text-xs uppercase tracking-[0.18em]", dark ? "text-teal-200/85" : "text-teal-700")}>
        {eyebrow}
      </p>
      <h2 className={cn("text-3xl md:text-4xl font-extrabold mt-2", dark ? "text-white" : "text-slate-900")}>
        {title}
      </h2>
      {body ? <p className={cn("mt-3 text-base", dark ? "text-slate-200/80" : "text-slate-600")}>{body}</p> : null}
    </div>
  );
}

function SIcon({ icon }) {
  const Icon = icon;
  return <Icon className="text-teal-600" size={18} />;
}

function HIcon({ icon }) {
  const Icon = icon;
  return <Icon className="text-teal-200" size={18} />;
}

export default function Portfolio() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  const [dark, setDark] = useState(false);

  const theme = useMemo(
    () =>
      dark
        ? {
            page:
              "min-h-screen bg-gradient-to-br from-[#06102a] via-[#0b2f3a] to-[#06102a] text-slate-100 overflow-hidden",
            navText: "text-slate-100",
            muted: "text-slate-300/80",
            card:
              "rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-[0_18px_55px_rgba(0,0,0,0.35)]",
            outlineBtn: "border border-white/15 hover:bg-white/5",
          }
        : {
            page:
              "min-h-screen bg-gradient-to-br from-slate-950 via-[#062a33] to-slate-950 text-slate-50 overflow-hidden",
            navText: "text-white",
            muted: "text-white/80",
            card:
              "rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-[0_18px_55px_rgba(0,0,0,0.35)]",
            outlineBtn: "border border-white/15 hover:bg-white/5",
          },
    [dark]
  );

  const heroChips = [
    "Java",
    "Python",
    "JavaScript",
    "REST APIs",
    "MySQL",
    "Firebase",
    "Docker",
    "CI/CD",
    "GitHub/GitLab",
  ];

  const services = [
    {
      title: "Full Stack Development",
      body: "Build clean, scalable web applications with strong UX and maintainable architecture.",
      icon: Blocks,
    },
    {
      title: "Backend APIs",
      body: "Design and integrate RESTful APIs with secure server-side logic and clear documentation.",
      icon: Code2,
    },
    {
      title: "Databases & Data Flow",
      body: "Work confidently with MySQL and Firebase and build reliable data pipelines for apps.",
      icon: Cpu,
    },
    {
      title: "DevOps & Delivery",
      body: "Use Docker, Git workflows, and CI/CD to ship reliably and keep systems stable.",
      icon: Rocket,
    },
  ];

  const highlights = [
    { title: "Award Recognized", body: "Women in Tech Africa Awards 2024 — Most Impactful Initiative.", icon: Sparkles },
    { title: "Clean Systems", body: "Object-oriented design, readable code, and consistent structure.", icon: CheckCircle2 },
    { title: "Reliable Delivery", body: "Version control, CI/CD, and documentation to reduce risk.", icon: ShieldCheck },
    { title: "Strong Collaboration", body: "Clear communication across technical and non-technical stakeholders.", icon: Blocks },
  ];

  const projects = [
    {
      title: "AI Study Buddy",
      desc: "AI-powered learning assistant focused on clarity, explanations, and study efficiency.",
      link: "https://github.com/DimakatsoM99/AI_STUDY_BUDDY",
      tags: ["AI", "JS", "UX"],
    },
    {
      title: "Career Chatbot",
      desc: "Conversational chatbot that supports career guidance and learning path discovery.",
      link: "https://github.com/DimakatsoM99/career-chatbot",
      tags: ["AI", "APIs", "Chat"],
    },
    {
      title: "Task Manager App",
      desc: "Task manager with CRUD flows, clean UI, and scalable structure for real use.",
      link: "https://github.com/DimakatsoM99/Task-Manager-App",
      tags: ["React", "Firebase", "CRUD"],
    },
  ];

  const skillGroups = [
    { title: "Languages", items: ["Java", "Python", "JavaScript"] },
    { title: "Frontend", items: ["HTML", "CSS", "Responsive Web Design", "React"] },
    { title: "Backend", items: ["REST APIs", "Server-side logic"] },
    { title: "Databases", items: ["MySQL", "Firebase"] },
    { title: "DevOps & Tooling", items: ["Git", "GitHub", "GitLab", "Docker", "Maven", "CI/CD Pipelines"] },
    { title: "Practices", items: ["OOP", "Agile", "SDLC", "AI Fundamentals"] },
  ];

  return (
    <div className={theme.page}>
      {/* Progress bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-1 origin-left bg-teal-400/80 z-50"
      />

      {/* Background blobs */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 -left-40 w-[520px] h-[520px] rounded-full bg-teal-500/15 blur-3xl" />
        <div className="absolute top-10 right-[-180px] w-[520px] h-[520px] rounded-full bg-sky-500/10 blur-3xl" />
        <div className="absolute bottom-[-220px] left-[20%] w-[620px] h-[620px] rounded-full bg-teal-500/10 blur-3xl" />
      </div>

      {/* Nav */}
      <header className="relative z-20 max-w-6xl mx-auto px-6 md:px-8 pt-6">
        <div className="flex items-center justify-between">
          <a href="#top" className="font-extrabold tracking-tight text-white">
            DM<span className="text-teal-300">.</span>
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm text-white/80">
          <a className="hover:text-white transition" href="#hero">
              About
            </a>
            <a className="hover:text-white transition" href="#projects">
              Projects
            </a>
            <a className="hover:text-white transition" href="#skills">
              Skills
            </a>
            <a className="hover:text-white transition" href="#contact">
              Contact
            </a>
          </nav>

          <button
            onClick={() => setDark((v) => !v)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl border border-white/15 bg-white/5 hover:bg-white/10 transition"
            aria-label="Toggle theme"
          >
            {dark ? <Sun size={16} /> : <Moon size={16} />}
            <span className="text-sm text-white/90">{dark ? "Light" : "Dark"}</span>
          </button>
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="relative z-10 max-w-6xl mx-auto px-6 md:px-8 pt-8 pb-16 md:pt-14 md:pb-24">
        <div className={cn("hero-banner rounded-[28px] md:rounded-[34px] p-7 md:p-10 lg:p-12 border", "border-white/10")}>
          <div className="grid md:grid-cols-2 gap-10 md:gap-14 items-center">
            <motion.div initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
              <div className="inline-flex items-center gap-2 mb-5 px-4 py-1.5 rounded-full bg-white/5 text-teal-200 border border-white/10 text-sm">
                <Sparkles size={14} /> Open to Opportunities
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-[1.05] tracking-tight">
                <span className="name-gold">Dimakatso Mokhomo</span>
              </h1>

              <p className="mt-5 text-sm sm:text-base uppercase tracking-[0.18em] text-teal-200/90">
                Full Stack Software Developer <span className="text-teal-300/70">|</span> Java{" "}
                <span className="text-teal-300/70">•</span> Python <span className="text-teal-300/70">•</span> JavaScript{" "}
                <span className="text-teal-300/70">|</span> REST APIs <span className="text-teal-300/70">|</span> Cloud & DevOps
              </p>

              <p className="mt-6 text-base md:text-lg max-w-xl text-slate-200/85">
                Full Stack Software Developer with <span className="font-semibold">3+ years</span> of experience building and
                supporting scalable applications using Java, Python, JavaScript, REST APIs, databases, and DevOps tooling.
              </p>

              <div className="flex flex-wrap gap-3 md:gap-4 mt-9">
                <a
                  href="#projects"
                  className="px-6 md:px-7 py-3 rounded-2xl font-semibold inline-flex items-center gap-2 transition bg-teal-400 text-slate-950 hover:brightness-110 shadow-[0_18px_55px_rgba(20,184,166,0.28)]"
                >
                  View My Work <ArrowRight size={16} />
                </a>
              </div>

              <div className="mt-9 grid grid-cols-3 gap-4 max-w-xl">
                <MiniStat dark value="3+" label="Years building & supporting" />
                <MiniStat dark value="10+" label="Tools & technologies" />
                <MiniStat dark value="Award" label="Women in Tech Africa 2024" />
              </div>

              <div className="mt-8 flex flex-wrap gap-2">
                {heroChips.map((c) => (
                  <span key={c} className="px-3 py-1 rounded-full text-xs border bg-white/5 border-white/10 text-slate-200">
                    {c}
                  </span>
                ))}
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.08 }} className="relative">
              {/* Photo + highlights (tech banner style) */}
              <div className="relative">
                <div className="photo-card">
                  <img
                    src="/dimakatso-hero.jpg"
                    alt="Dimakatso Mokhomo"
                    className="photo-img"
                    loading="eager"
                  />
                  <div className="photo-overlay" aria-hidden="true" />
                </div>

                <div className="terminal-card relative overflow-hidden mt-5 md:-mt-16 z-10">
                  <div className="terminal-topbar">
                    <span className="dot red" />
                    <span className="dot amber" />
                    <span className="dot green" />
                    <span className="ml-3 text-xs text-slate-300/70">dimakatso@portfolio</span>
                  </div>

                  <div className="p-6 md:p-7">
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
                        <ShieldCheck className="text-teal-200" />
                      </div>
                      <div>
                        <p className="text-xs uppercase tracking-[0.18em] text-teal-200/80">Recognition</p>
                        <h3 className="text-xl md:text-2xl font-bold leading-snug mt-1 text-slate-100">
                          Women in Tech Africa Awards 2024
                        </h3>
                        <p className="mt-2 text-slate-200/75">
                          Most Impactful Initiative — recognized for leadership and community impact.
                        </p>
                      </div>
                    </div>

                    <div className="mt-7 grid sm:grid-cols-2 gap-4">
                      {highlights.map((h) => (
                        <div key={h.title} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                          <div className="flex items-center gap-2">
                            <HIcon icon={h.icon} />
                            <p className="font-semibold text-slate-100">{h.title}</p>
                          </div>
                          <p className="mt-2 text-sm text-slate-200/75">{h.body}</p>
                        </div>
                      ))}
                    </div>

                    <div className="mt-7 text-xs text-slate-300/70">
                      <span className="text-teal-200"></span> focus: clean-code · reliability · UX
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What I do */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 md:px-8 pb-6">
        <div className="grid lg:grid-cols-4 gap-4">
          {services.map((s) => (
            <motion.div key={s.title} whileHover={{ y: -6 }} className={theme.card + " p-5 hover-glow"}>
              <div className="w-11 h-11 rounded-2xl bg-teal-400/10 border border-teal-300/15 flex items-center justify-center">
                <SIcon icon={s.icon} />
              </div>
              <h4 className="font-semibold text-base mt-4 text-white">{s.title}</h4>
              <p className={"mt-2 text-sm " + theme.muted}>{s.body}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="relative z-10 max-w-6xl mx-auto px-6 md:px-8 py-16">
        <div className="flex items-end justify-between flex-wrap gap-6">
          <SectionTitle
            dark
            eyebrow="Featured work"
            title="Projects that show real skills"
            body="Three strong projects with clear value, clean structure, and practical engineering focus."
          />
          <a
            href="https://github.com/DimakatsoM99"
            target="_blank"
            rel="noreferrer"
            className={"inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl font-semibold transition " + theme.outlineBtn}
          >
            <Github size={18} /> View GitHub
          </a>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8 mt-12">
          {projects.map((p) => (
            <motion.a
              key={p.title}
              href={p.link}
              target="_blank"
              rel="noreferrer"
              whileHover={{ y: -8 }}
              className={cn(theme.card, "p-6 hover-glow group")}
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-xl font-bold text-white">{p.title}</h3>
                <ExternalLink className="opacity-70 group-hover:opacity-100 transition" />
              </div>
              <p className="mt-3 text-sm text-white/80">{p.desc}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span key={t} className="px-2.5 py-1 rounded-full text-xs border border-white/10 bg-white/5 text-white/80">
                    {t}
                  </span>
                ))}
              </div>
            </motion.a>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="relative z-10 max-w-6xl mx-auto px-6 md:px-8 pb-16">
        <SectionTitle dark eyebrow="Toolbox" title="Skills & Tech Stack" body="Grouped the way recruiters read: languages, frontend, backend, databases, DevOps." />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
          {skillGroups.map((g) => (
            <div key={g.title} className={cn(theme.card, "p-6")}>
              <h4 className="text-lg font-bold text-white">{g.title}</h4>
              <div className="mt-4 flex flex-wrap gap-2">
                {g.items.map((i) => (
                  <span key={i} className="px-2.5 py-1 rounded-full text-xs border border-white/10 bg-white/5 text-white/80">
                    {i}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="relative z-10 max-w-6xl mx-auto px-6 md:px-8 pb-24">
        <div className={cn("rounded-[28px] border border-white/10 bg-white/5 backdrop-blur-xl p-8 md:p-10")}>
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-xs uppercase tracking-[0.18em] text-teal-200/80">Let’s connect</p>
              <h3 className="text-3xl font-extrabold mt-2 text-white">Ready for interviews & real projects</h3>
              <p className="mt-3 text-white/80">
                If you’re hiring a developer who cares about clean systems, good UX, and reliable delivery — I’d love to talk.
              </p>
            </div>

            <div className="flex items-center gap-4">
              <a
                className="text-white hover:opacity-80 transition"
                href="https://github.com/DimakatsoM99"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <Github />
              </a>
              <a
                className="text-white hover:opacity-80 transition"
                href="mailto:dimakatsomokhomo4@gmail.com"
                aria-label="Email"
              >
                <Mail />
              </a>
              <a
                className="text-white hover:opacity-80 transition"
                href="https://www.linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin />
              </a>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="mailto:dimakatsomokhomo4@gmail.com"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-white text-slate-900 font-semibold hover:brightness-110 transition"
            >
              <Mail size={18} /> Email me
            </a>
            <a
              href="/cv.pdf"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl border border-white/15 bg-white/5 text-white font-semibold hover:bg-white/10 transition"
            >
              <Download size={18} /> Download CV
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
