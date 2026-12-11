import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  ArrowUpRight,
  Download,
  FileText,
  Mail,
  Moon,
  Phone,
  Send,
  Sun,
} from "lucide-react";
import {
  GlassActionButton,
  GlassButton,
  GlassCard,
  GlassTabs,
} from "@/components/liquid-glass";
import {
  portfolioContent,
  type Lang,
  type SkillGroupKey,
} from "@/data/portfolio";

export function App() {
  const [lang, setLang] = useState<Lang>("id");
  const [dark, setDark] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("about");
  const [skillFilter, setSkillFilter] = useState<SkillGroupKey>("all");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, scale: 1 });
  const isAutoScrollingRef = useRef(false);
  const scrollTimerRef = useRef<number | null>(null);

  const t = portfolioContent[lang];

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
    const raf = requestAnimationFrame(() => {
      window.dispatchEvent(new Event("resize"));
    });
    return () => cancelAnimationFrame(raf);
  }, [dark]);

  useEffect(() => {
    document.documentElement.setAttribute("data-lang", lang);
  }, [lang]);

  // Re-sync WebGL2 Liquid Glass canvas coordinates after hero entrance finishes
  useEffect(() => {
    const timer = window.setTimeout(() => {
      window.dispatchEvent(new Event("resize"));
    }, 950);
    return () => window.clearTimeout(timer);
  }, []);

  // Scroll Reveal Observer (re-runs when language or skill filter updates DOM nodes)
  useEffect(() => {
    const targets = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]")
    );

    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-revealed"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -36px 0px",
      }
    );

    targets.forEach((el) => {
      if (!el.classList.contains("is-revealed")) {
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, [lang, skillFilter]);

  useEffect(() => {
    const sectionIds = ["about", "experience", "education", "skills", "projects"];
    const onScroll = () => {
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - doc.clientHeight;
      setScrollProgress(maxScroll > 0 ? (doc.scrollTop / maxScroll) * 100 : 0);

      if (isAutoScrollingRef.current) return;

      const offset = 150;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.getBoundingClientRect().top <= offset) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    const target = document.getElementById(id);
    if (!target) return;

    isAutoScrollingRef.current = true;
    if (scrollTimerRef.current) window.clearTimeout(scrollTimerRef.current);

    const unlock = () => {
      isAutoScrollingRef.current = false;
      if (scrollTimerRef.current) {
        window.clearTimeout(scrollTimerRef.current);
        scrollTimerRef.current = null;
      }
    };

    window.addEventListener("scrollend", unlock, { once: true });
    scrollTimerRef.current = window.setTimeout(unlock, 900);

    const top = target.getBoundingClientRect().top + window.scrollY - 84;
    window.scrollTo({ top, behavior: "smooth" });
  };

  const triggerCvDownload = async () => {
    await new Promise((resolve) => setTimeout(resolve, 420));
    const link = document.createElement("a");
    link.href = "/Angga_Saputra_CV_2026.pdf";
    link.download = "Angga_Saputra_CV_2026.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const visibleSkillCategories =
    skillFilter === "all"
      ? t.skills.categories
      : t.skills.categories.filter((c) => c.group === skillFilter);

  const enterDelay = (ms: number) =>
    ({ "--enter-delay": `${ms}ms` }) as CSSProperties;

  const revealDelay = (ms: number) =>
    ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

  return (
    <div className="min-h-screen bg-[#f3f6fc] text-neutral-900 dark:bg-[#050811] dark:text-neutral-100">
      {/* Scroll progress bar */}
      <div
        className="fixed top-0 left-0 z-50 h-[2.5px] bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-500 transition-all duration-100"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* FLOATING LIQUID GLASS NAVBAR */}
      <header className="animate-nav-enter fixed top-0 right-0 left-0 z-40 px-3 pt-3 sm:px-6">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 rounded-full border border-neutral-200/90 bg-white px-3 shadow-[0_10px_30px_rgba(15,23,42,0.08)] sm:px-4 dark:border-white/12 dark:bg-[#0b101e] dark:shadow-[0_12px_32px_rgba(0,0,0,0.55)]">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-2 rounded-full px-3 text-sm font-semibold tracking-tight text-neutral-900 transition hover:bg-black/5 dark:text-white dark:hover:bg-white/10"
          >
            <span className="h-2 w-2 rounded-full bg-blue-600 dark:bg-sky-400" />
            <span>Angga Saputra</span>
          </button>

          <div className="hidden lg:block">
            <GlassTabs
              size="md"
              aria-label="Section navigation"
              value={activeSection}
              onValueChange={scrollToSection}
              options={[
                { value: "about", label: t.nav.about },
                { value: "experience", label: t.nav.exp },
                { value: "education", label: t.nav.edu },
                { value: "skills", label: t.nav.skills },
                { value: "projects", label: t.nav.projects },
              ]}
            />
          </div>

          <div className="flex shrink-0 items-center gap-2.5">
            <GlassTabs
              size="md"
              aria-label="Language switch"
              value={lang}
              onValueChange={(v) => setLang(v as Lang)}
              options={[
                { value: "id", label: "ID" },
                { value: "en", label: "EN" },
              ]}
            />

            <GlassButton
              size="md"
              aria-label="Toggle color theme"
              icon={dark ? <Sun /> : <Moon />}
              className="w-10 !px-0"
              onClick={() => setDark((prev) => !prev)}
            />

            <div className="hidden sm:block">
              <GlassButton
                size="md"
                material="tinted"
                className="bg-blue-600 text-white"
                onClick={() => scrollToSection("contact")}
              >
                {t.nav.contact}
              </GlassButton>
            </div>
          </div>
        </div>
      </header>

      {/* FIRST-FOLD VIEWPORT: HERO + RUNNING TEXT (100dvh CLEAN) */}
      <div className="relative flex min-h-dvh flex-col justify-between overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: dark
              ? "radial-gradient(ellipse 75% 65% at 18% 22%, rgba(14,165,233,0.34), transparent 62%), radial-gradient(ellipse 70% 60% at 84% 28%, rgba(99,102,241,0.32), transparent 60%), radial-gradient(ellipse 65% 55% at 52% 88%, rgba(16,185,129,0.22), transparent 65%)"
              : "radial-gradient(ellipse 75% 65% at 18% 22%, rgba(14,165,233,0.34), transparent 62%), radial-gradient(ellipse 70% 60% at 84% 28%, rgba(99,102,241,0.28), transparent 60%), radial-gradient(ellipse 65% 55% at 52% 88%, rgba(16,185,129,0.22), transparent 65%)",
          }}
        />

        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-45 dark:opacity-30"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="net-grid"
              width="56"
              height="56"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 56 0 L 0 0 0 56"
                fill="none"
                stroke={dark ? "rgba(148,163,184,0.22)" : "rgba(37,99,235,0.16)"}
                strokeWidth="1"
              />
              <circle
                cx="0"
                cy="0"
                r="2"
                fill={dark ? "rgba(56,189,248,0.4)" : "rgba(37,99,235,0.28)"}
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#net-grid)" />
          <circle
            cx="76%"
            cy="34%"
            r="220"
            fill="none"
            stroke={dark ? "rgba(56,189,248,0.22)" : "rgba(37,99,235,0.18)"}
            strokeWidth="1.5"
            strokeDasharray="6 6"
          />
          <circle
            cx="76%"
            cy="34%"
            r="320"
            fill="none"
            stroke={dark ? "rgba(129,140,248,0.18)" : "rgba(99,102,241,0.14)"}
            strokeWidth="1"
          />
        </svg>

        <section
          id="hero"
          className="relative flex flex-1 items-center pt-24 pb-8 sm:pt-28 sm:pb-10"
        >
          <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8">
          <div className="mb-8 flex justify-center lg:hidden">
            <div className="no-scrollbar max-w-full touch-pan-x overflow-x-auto p-1.5">
              <GlassTabs
                size="sm"
                aria-label="Mobile section navigation"
                value={activeSection}
                onValueChange={scrollToSection}
                options={[
                  { value: "about", label: t.nav.about },
                  { value: "experience", label: t.nav.exp },
                  { value: "education", label: t.nav.edu },
                  { value: "skills", label: t.nav.skills },
                  { value: "projects", label: t.nav.projects },
                ]}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-[190px_1fr] md:gap-10 lg:grid-cols-[240px_1fr] lg:gap-14">
            {/* Portrait Column */}
            <div
              style={enterDelay(80)}
              className="animate-hero-enter flex flex-col items-center md:items-start"
            >
              <div
                className="relative h-44 w-44 lg:h-52 lg:w-52"
                onMouseMove={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
                  const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
                  setTilt({ rx: dy * -12, ry: dx * 12, scale: 1.03 });
                }}
                onMouseLeave={() => setTilt({ rx: 0, ry: 0, scale: 1 })}
              >
                <div
                  className="h-full w-full overflow-hidden rounded-full border-2 border-white/80 bg-neutral-200 shadow-[0_20px_50px_rgba(37,99,235,0.22)] transition-transform duration-150 ease-out dark:border-sky-400/40 dark:bg-neutral-800 dark:shadow-[0_20px_50px_rgba(14,165,233,0.25)]"
                  style={{
                    transform: `perspective(600px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(${tilt.scale})`,
                  }}
                >
                  <img
                    src="/avatar.jpg"
                    alt="Angga Saputra"
                    draggable={false}
                    className="h-full w-full object-cover object-top"
                  />
                </div>

                <div
                  title="Not in Employment, Education, or Training"
                  className="group absolute right-0 bottom-2 inline-flex cursor-default items-center gap-1.5 rounded-full border border-white/80 bg-white/90 px-3 py-1 text-xs font-semibold tracking-wide text-neutral-800 shadow-lg backdrop-blur-md dark:border-white/15 dark:bg-neutral-900/90 dark:text-neutral-100"
                >
                  <span className="h-2 w-2 animate-pulse rounded-full bg-amber-500" />
                  <span>{t.hero.available}</span>
                  <span className="pointer-events-none absolute top-full right-0 mt-2 hidden w-max rounded-lg border border-black/10 bg-white/95 px-2.5 py-1 text-[11px] font-normal tracking-normal text-neutral-700 shadow-md backdrop-blur-md group-hover:block dark:border-white/15 dark:bg-neutral-900/95 dark:text-neutral-200">
                    Not in Employment, Education, or Training
                  </span>
                </div>
              </div>
            </div>

            {/* Hero Copy & Controls */}
            <div className="text-center md:text-left">
              <h1
                style={enterDelay(120)}
                className="animate-hero-enter text-4xl font-semibold tracking-tight text-neutral-950 sm:text-6xl dark:text-white"
              >
                Angga Saputra
              </h1>
              <p
                style={enterDelay(200)}
                className="animate-hero-enter mt-2 text-xl font-normal tracking-tight text-neutral-700 sm:text-3xl dark:text-neutral-300"
              >
                {t.hero.role}
              </p>
              <p
                style={enterDelay(280)}
                className="animate-hero-enter mt-5 max-w-2xl text-base leading-relaxed font-light text-neutral-600 sm:text-[17px] dark:text-neutral-300"
              >
                {t.hero.desc}
              </p>

              <div
                key={`hero-actions-${dark}`}
                style={enterDelay(360)}
                className="animate-hero-enter mt-8 flex flex-wrap items-center justify-center gap-3.5 md:justify-start"
              >
                <GlassButton
                  size="lg"
                  material="tinted"
                  className="bg-blue-600 text-white"
                  onClick={() => scrollToSection("experience")}
                >
                  {t.hero.ctaExp}
                </GlassButton>

                <GlassActionButton
                  size="lg"
                  material="tinted"
                  className="bg-neutral-900 text-white dark:bg-sky-500 dark:text-neutral-950"
                  pendingLabel={t.hero.ctaCvPending}
                  successLabel={t.hero.ctaCvDone}
                  resetAfter={4000}
                  onAction={triggerCvDownload}
                >
                  {t.hero.ctaCv}
                </GlassActionButton>

                <GlassButton
                  size="lg"
                  onClick={() => scrollToSection("contact")}
                >
                  {t.hero.ctaContact}
                </GlassButton>
              </div>

              <div
                style={enterDelay(450)}
                className="animate-hero-enter relative mt-8 overflow-hidden rounded-2xl p-[1px] lg:mt-9"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background: dark
                      ? "linear-gradient(125deg, rgba(14,165,233,0.34), rgba(99,102,241,0.26) 50%, rgba(16,185,129,0.24))"
                      : "linear-gradient(125deg, rgba(14,165,233,0.30), rgba(99,102,241,0.22) 50%, rgba(16,185,129,0.22))",
                  }}
                />
                <GlassCard key={`stats-card-${dark}`} className="rounded-2xl p-5 sm:p-6">
                  <div className="grid grid-cols-2 gap-5 sm:gap-6 lg:grid-cols-4">
                    {t.hero.stats.map((stat) => (
                      <div key={stat.label}>
                        <div className="text-2xl font-semibold tracking-tight text-neutral-950 sm:text-3xl dark:text-white">
                          {stat.num}
                        </div>
                        <div className="mt-1 text-xs text-neutral-700 dark:text-neutral-300">
                          {stat.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </GlassCard>
              </div>
            </div>
          </div>
        </div>
      </section>

        {/* MARQUEE TICKER */}
        <div className="relative shrink-0 overflow-hidden border-y border-black/8 bg-white/75 py-3.5 backdrop-blur-md dark:border-white/10 dark:bg-neutral-900/60">
          <div className="animate-marquee items-center gap-10">
            {[...t.marquee, ...t.marquee].map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="inline-flex items-center gap-4 text-[11px] font-medium tracking-widest text-neutral-500 uppercase dark:text-neutral-400"
              >
                {item}
                <span className="h-1 w-1 rounded-full bg-blue-500/60" />
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ABOUT & CERTIFICATIONS */}
      <section id="about" className="scroll-mt-24 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-[230px_1fr] md:gap-10 lg:grid-cols-[280px_1fr] lg:gap-14">
            <div data-reveal>
              <p className="text-[11px] font-semibold tracking-widest text-blue-600 uppercase dark:text-sky-400">
                {t.about.label}
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-neutral-950 sm:text-3xl dark:text-white">
                {t.about.titleLead}
                <em className="font-normal text-neutral-500 not-italic dark:text-neutral-400">
                  {t.about.titleEm}
                </em>
                {t.about.titleTail}
              </h2>

              <ul className="mt-6 space-y-3">
                {t.about.certs.map((cert, idx) => (
                  <li
                    key={cert.name}
                    data-reveal
                    style={revealDelay(idx * 90)}
                    className="flex items-start gap-3.5 rounded-2xl border border-white/80 bg-white/80 p-4 shadow-xs backdrop-blur-md transition hover:-translate-y-0.5 hover:shadow-md dark:border-white/10 dark:bg-neutral-900/75"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-base dark:bg-sky-400/15">
                      {cert.icon}
                    </div>
                    <div>
                      <div className="text-sm font-medium text-neutral-900 dark:text-white">
                        {cert.name}
                      </div>
                      <div className="mt-0.5 text-xs text-neutral-500 dark:text-neutral-400">
                        {cert.meta}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div
              data-reveal
              style={revealDelay(100)}
              className="space-y-4 rounded-3xl border border-white/80 bg-white/75 p-6 text-base leading-relaxed font-light text-neutral-700 shadow-xs backdrop-blur-md sm:p-8 dark:border-white/10 dark:bg-neutral-900/65 dark:text-neutral-300"
            >
              {t.about.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section
        id="experience"
        className="scroll-mt-24 border-y border-black/8 bg-white/55 py-20 backdrop-blur-sm sm:py-24 dark:border-white/10 dark:bg-neutral-900/35"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div data-reveal>
            <p className="text-[11px] font-semibold tracking-widest text-blue-600 uppercase dark:text-sky-400">
              {t.experience.label}
            </p>
            <h2 className="mt-2 mb-10 text-2xl font-semibold tracking-tight text-neutral-950 sm:text-4xl dark:text-white">
              {t.experience.titleLead}
              <em className="font-normal text-neutral-500 not-italic dark:text-neutral-400">
                {t.experience.titleEm}
              </em>
            </h2>
          </div>

          <div className="space-y-6">
            {t.experience.items.map((exp, idx) => (
              <div
                key={exp.company}
                data-reveal
                style={revealDelay(idx * 100)}
                className="grid grid-cols-1 gap-4 rounded-3xl border border-white/85 bg-white/85 p-6 shadow-xs backdrop-blur-md sm:p-8 md:grid-cols-[240px_1fr] md:gap-12 dark:border-white/10 dark:bg-neutral-900/75"
              >
                <div>
                  <span className="inline-block rounded-full bg-blue-600/10 px-3 py-1 text-xs font-medium text-blue-700 dark:bg-sky-400/15 dark:text-sky-300">
                    {exp.period}
                  </span>
                  <div className="mt-2.5 text-sm font-medium text-neutral-800 dark:text-neutral-200">
                    {exp.company}
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold tracking-tight text-neutral-950 sm:text-xl dark:text-white">
                    {exp.role}
                  </h3>
                  <ul className="mt-4 space-y-2.5">
                    {exp.bullets.map((bullet, bIdx) => (
                      <li
                        key={bIdx}
                        className="flex items-start gap-3 text-sm leading-relaxed font-light text-neutral-600 sm:text-[15px] dark:text-neutral-300"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600/75 dark:bg-sky-400/80" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EDUCATION & GLASS CV DOWNLOAD CARD */}
      <section id="education" className="scroll-mt-24 py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div data-reveal>
            <p className="text-[11px] font-semibold tracking-widest text-blue-600 uppercase dark:text-sky-400">
              {t.education.label}
            </p>
            <h2 className="mt-2 mb-8 text-2xl font-semibold tracking-tight text-neutral-950 sm:text-4xl dark:text-white">
              {t.education.titleLead}
              <em className="font-normal text-neutral-500 not-italic dark:text-neutral-400">
                {t.education.titleEm}
              </em>
            </h2>
          </div>

          <div
            data-reveal
            style={revealDelay(60)}
            className="grid grid-cols-1 gap-4 rounded-3xl border border-white/85 bg-white/85 p-6 shadow-xs backdrop-blur-md sm:p-8 md:grid-cols-[240px_1fr] md:gap-12 dark:border-white/10 dark:bg-neutral-900/75"
          >
            <div>
              <span className="inline-block rounded-full bg-neutral-900/5 px-3 py-1 text-xs font-medium text-neutral-600 dark:bg-white/10 dark:text-neutral-300">
                {t.education.period}
              </span>
              <div className="mt-2.5 text-sm font-medium text-neutral-800 dark:text-neutral-200">
                {t.education.school}
              </div>
            </div>
            <div className="flex items-center">
              <h3 className="text-lg font-semibold tracking-tight text-neutral-950 sm:text-xl dark:text-white">
                {t.education.role}
              </h3>
            </div>
          </div>

          {/* Featured GlassCard for CV Download */}
          <div
            data-reveal
            style={revealDelay(120)}
            className="relative mt-10 overflow-hidden rounded-3xl p-[1.5px]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background: dark
                  ? "linear-gradient(120deg, rgba(14,165,233,0.45), rgba(99,102,241,0.35) 50%, rgba(16,185,129,0.30))"
                  : "linear-gradient(120deg, rgba(14,165,233,0.42), rgba(99,102,241,0.30) 50%, rgba(16,185,129,0.28))",
              }}
            />
            <GlassCard key={`cv-card-${dark}`} className="rounded-3xl p-6 sm:p-7">
              <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-600/15 text-blue-600 dark:bg-sky-400/20 dark:text-sky-300">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="text-sm font-semibold text-neutral-950 sm:text-base dark:text-white">
                        {t.cvBanner.filename}
                      </span>
                      <span className="inline-flex items-center rounded-full bg-blue-600 px-2.5 py-0.5 text-xs font-semibold tracking-wide text-white shadow-xs dark:bg-sky-500 dark:text-neutral-950">
                        {t.cvBanner.badge}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-neutral-700 dark:text-neutral-300">
                      {t.cvBanner.subtitle}
                    </p>
                  </div>
                </div>

                <GlassButton
                  size="md"
                  material="tinted"
                  icon={<Download />}
                  className="bg-blue-600 text-white"
                  onClick={triggerCvDownload}
                >
                  {t.hero.ctaCv}
                </GlassButton>
              </div>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* SKILLS WITH INTERACTIVE GLASS TABS FILTER */}
      <section
        id="skills"
        className="scroll-mt-24 border-t border-black/8 py-20 sm:py-24 dark:border-white/10"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div
            data-reveal
            className="mb-10 flex flex-col items-start justify-between gap-5 md:flex-row md:items-end"
          >
            <div>
              <p className="text-[11px] font-semibold tracking-widest text-blue-600 uppercase dark:text-sky-400">
                {t.skills.label}
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-neutral-950 sm:text-4xl dark:text-white">
                {t.skills.titleLead}
                <em className="font-normal text-neutral-500 not-italic dark:text-neutral-400">
                  {t.skills.titleEm}
                </em>
              </h2>
            </div>

            <div className="no-scrollbar max-w-full touch-pan-x overflow-x-auto p-1.5 md:overflow-visible md:p-0">
              <GlassTabs
                size="md"
                aria-label="Filter skills"
                value={skillFilter}
                onValueChange={(v) => setSkillFilter(v as SkillGroupKey)}
                options={t.skills.filters}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visibleSkillCategories.map((cat, idx) => (
              <div
                key={cat.title}
                data-reveal
                style={revealDelay((idx % 3) * 75)}
                className="rounded-3xl border border-white/85 bg-white/85 p-6 shadow-xs backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-lg dark:border-white/10 dark:bg-neutral-900/75 dark:hover:border-sky-400/30"
              >
                <div className="mb-3.5 text-[11px] font-semibold tracking-widest text-blue-600 uppercase dark:text-sky-400">
                  {cat.title}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {cat.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-black/8 bg-neutral-100/80 px-2.5 py-1 text-xs text-neutral-800 transition hover:border-blue-500/40 hover:bg-blue-500/10 dark:border-white/10 dark:bg-neutral-800/90 dark:text-neutral-200 dark:hover:border-sky-400/40 dark:hover:bg-sky-400/15"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section
        id="projects"
        className="scroll-mt-24 border-t border-black/8 bg-white/55 py-20 backdrop-blur-sm sm:py-24 dark:border-white/10 dark:bg-neutral-900/35"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div data-reveal>
            <p className="text-[11px] font-semibold tracking-widest text-blue-600 uppercase dark:text-sky-400">
              {t.projects.label}
            </p>
            <h2 className="mt-2 mb-10 text-2xl font-semibold tracking-tight text-neutral-950 sm:text-4xl dark:text-white">
              {t.projects.titleLead}
              <em className="font-normal text-neutral-500 not-italic dark:text-neutral-400">
                {t.projects.titleEm}
              </em>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {t.projects.items.map((proj, idx) => (
              <article
                key={proj.index}
                data-reveal
                style={revealDelay((idx % 3) * 75)}
                className="flex flex-col rounded-3xl border border-white/85 bg-white/85 p-7 shadow-xs backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-lg dark:border-white/10 dark:bg-neutral-900/80 dark:hover:border-sky-400/30"
              >
                <div className="text-xs font-semibold tracking-wider text-blue-600 uppercase dark:text-sky-400">
                  {proj.index}
                </div>
                <h3 className="mt-3 text-lg font-semibold tracking-tight text-neutral-950 dark:text-white">
                  {proj.name}
                </h3>
                <p className="mt-2.5 mb-6 text-sm leading-relaxed font-light text-neutral-600 dark:text-neutral-300">
                  {proj.desc}
                </p>

                <div className="mt-auto flex items-center justify-between gap-3 pt-2">
                  <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                    {proj.tech}
                  </span>
                  {proj.url && (
                    <GlassButton
                      size="sm"
                      material="tinted"
                      icon={<ArrowUpRight />}
                      className="bg-blue-600 text-white"
                      onClick={() =>
                        window.open(proj.url, "_blank", "noopener,noreferrer")
                      }
                    >
                      {t.projects.openLabel}
                    </GlassButton>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="relative overflow-hidden bg-neutral-950 py-20 text-neutral-100 sm:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 65% 75% at 82% 35%, rgba(14,165,233,0.28), transparent 65%), radial-gradient(ellipse 55% 65% at 15% 80%, rgba(99,102,241,0.22), transparent 65%)",
          }}
        />

        <div
          data-reveal
          className="relative mx-auto max-w-6xl px-5 sm:px-8"
        >
          <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-center">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-5xl">
                {t.contact.headingLead}
                <em className="font-normal text-neutral-400 not-italic">
                  {t.contact.headingEm}
                </em>
              </h2>
              <p className="mt-3 max-w-md text-sm font-light text-neutral-400 sm:text-base">
                {t.contact.subtitle}
              </p>
            </div>

            <div key={`contact-actions-${dark}`} className="flex flex-wrap items-center gap-3">
              <GlassButton
                size="md"
                icon={<Mail />}
                onClick={() => {
                  window.location.href = "mailto:saputra.mung@gmail.com";
                }}
              >
                saputra.mung@gmail.com
              </GlassButton>

              <GlassButton
                size="md"
                icon={<Phone />}
                onClick={() =>
                  window.open(
                    "https://wa.me/6289614456776",
                    "_blank",
                    "noopener,noreferrer"
                  )
                }
              >
                +62 896-1445-6776
              </GlassButton>

              <GlassButton
                size="md"
                material="tinted"
                icon={<Send />}
                className="bg-sky-500 text-neutral-950"
                onClick={() =>
                  window.open(
                    "https://t.me/mungxbt",
                    "_blank",
                    "noopener,noreferrer"
                  )
                }
              >
                Telegram
              </GlassButton>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-neutral-950 px-5 py-6 text-xs text-neutral-500 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2">
          <p>© 2026 Angga Saputra</p>
          <p>Serpong, Tangerang Selatan, Indonesia</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
