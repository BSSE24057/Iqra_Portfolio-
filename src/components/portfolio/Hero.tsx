import { useEffect, useState } from "react";

const phrases = [
  "Software Engineering Student",
  "Builder · Researcher · Communicator",
  "AI-Assisted Developer",
  "IEEE International Student Member",
];

export function Hero() {
  const [idx, setIdx] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = phrases[idx];
    const speed = deleting ? 35 : 65;
    const timeout = setTimeout(() => {
      if (!deleting) {
        const next = current.slice(0, text.length + 1);
        setText(next);
        if (next === current) {
          setTimeout(() => setDeleting(true), 1600);
        }
      } else {
        const next = current.slice(0, text.length - 1);
        setText(next);
        if (next === "") {
          setDeleting(false);
          setIdx((i) => (i + 1) % phrases.length);
        }
      }
    }, speed);
    return () => clearTimeout(timeout);
  }, [text, deleting, idx]);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-32"
    >
      {/* Ambient orbs */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 top-20 h-[520px] w-[520px] rounded-full bg-primary/30 blur-[140px] animate-float"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 top-40 h-[480px] w-[480px] rounded-full bg-accent/25 blur-[140px] animate-float-slow"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-primary/20 blur-[120px] animate-pulse-glow"
      />

      {/* Grid overlay */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "radial-gradient(ellipse 60% 50% at 50% 40%, black, transparent 80%)",
        }}
      />
      <div aria-hidden className="noise" />

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center text-center">
        <div className="glass mb-8 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs uppercase tracking-[0.28em] text-muted-foreground">
          <span className="relative flex h-2 w-2">
            <span className="absolute inset-0 animate-ping rounded-full bg-primary opacity-75" />
            <span className="relative h-2 w-2 rounded-full bg-primary" />
          </span>
          Available for research &amp; collaborations
        </div>

        <h1 className="text-5xl font-semibold leading-[1.02] tracking-tight sm:text-7xl md:text-8xl">
          <span className="text-gradient block">Iqra Aamir</span>
        </h1>

        <p className="mt-6 min-h-[2.75rem] text-lg text-muted-foreground sm:text-xl">
          <span className="caret">{text}</span>
        </p>

        <p className="mx-auto mt-8 max-w-2xl text-balance text-base text-muted-foreground/90 sm:text-lg">
          Rising third-year Software Engineering student at ITU Lahore, building real-time systems
          with C++ and Python, and exploring AI safety, alignment, and human–AI collaboration.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#projects"
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-primary to-accent px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-[0_10px_40px_-10px_var(--glow-blue)] transition-transform hover:scale-[1.02]"
          >
            <span className="relative z-10">View Projects</span>
            <span className="relative z-10 transition-transform group-hover:translate-x-1">→</span>
            <span className="absolute inset-0 translate-y-full bg-gradient-to-r from-accent to-primary transition-transform duration-500 group-hover:translate-y-0" />
          </a>
          <a
            href="#resume"
            className="glass hover-lift inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-foreground"
          >
            View Resume
            <span aria-hidden>↓</span>
          </a>
        </div>

        <div className="mt-16 flex items-center gap-6 text-xs uppercase tracking-[0.28em] text-muted-foreground">
          <a
            href="mailto:iqra.aamir110@gmail.com"
            className="transition-colors hover:text-foreground"
          >
            Email
          </a>
          <span className="h-px w-8 bg-border" />
          <a
            href="https://www.linkedin.com/in/iqra-aamir-aa0302374/"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground"
          >
            LinkedIn
          </a>
          <span className="h-px w-8 bg-border" />
          <a
            href="https://github.com/BSSE24057"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground"
          >
            GitHub
          </a>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to about section"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-muted-foreground sm:block"
      >
        <div className="flex h-10 w-6 items-start justify-center rounded-full border border-border p-1">
          <span className="block h-2 w-1 animate-bounce rounded-full bg-foreground" />
        </div>
      </a>
    </section>
  );
}
