import { Section } from "./Section";

type Project = {
  title: string;
  tag: string;
  description: string;
  tech: string[];
  github: string;
  demo: string;
  caseStudy: string;
  gradient: string;
};

const projects: Project[] = [
  {
    title: "iDrive+",
    tag: "DSA Coursework · Real-time Systems",
    description:
      "An upgraded in-car system with an inbuilt WhatsApp-style messaging module. Applied data structures and algorithms to optimise real-time message routing and responsiveness. Debugged and iterated with Claude as an AI pair-programmer.",
    tech: ["C++", "Data Structures", "Algorithms", "Claude (AI pair-programming)"],
    github: "[PLACEHOLDER_GITHUB_REPO_URL]",
    demo: "[PLACEHOLDER_LIVE_DEMO_URL]",
    caseStudy: "[PLACEHOLDER_CASE_STUDY_URL]",
    gradient: "from-primary/40 to-accent/30",
  },
  {
    title: "UI/UX Product Prototypes",
    tag: "Figma · Interaction Design",
    description:
      "Multiple high-fidelity interactive prototypes with a focus on clean UX and modern design systems.",
    tech: ["Figma", "Design Systems", "Prototyping"],
    github: "[PLACEHOLDER_GITHUB_REPO_URL]",
    demo: "[PLACEHOLDER_FIGMA_URL]",
    caseStudy: "[PLACEHOLDER_CASE_STUDY_URL]",
    gradient: "from-accent/40 to-primary/30",
  },
  {
    title: "Smart Alarm Clock",
    tag: "Digital Logic Design Coursework",
    description:
      "A fully functional digital alarm clock designed and built with logic gates and sequential circuits.",
    tech: ["Digital Logic Design", "Sequential Circuits", "Logic Gates"],
    github: "[PLACEHOLDER_GITHUB_REPO_URL]",
    demo: "[PLACEHOLDER_LIVE_DEMO_URL]",
    caseStudy: "[PLACEHOLDER_CASE_STUDY_URL]",
    gradient: "from-primary/30 to-accent/40",
  },
];

function ProjectCard({ p, index }: { p: Project; index: number }) {
  return (
    <article
      className="glass hover-lift group relative overflow-hidden rounded-3xl"
      style={{ transitionDelay: `${index * 60}ms` }}
    >
      <div
        aria-hidden
        className={`relative aspect-[16/9] w-full overflow-hidden bg-gradient-to-br ${p.gradient}`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,white_0%,transparent_50%)] opacity-30 mix-blend-overlay" />
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "linear-gradient(to right, oklch(1 0 0 / 0.15) 1px, transparent 1px), linear-gradient(to bottom, oklch(1 0 0 / 0.15) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
        <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between">
          <span className="glass rounded-full px-3 py-1 text-[10px] uppercase tracking-widest text-foreground/90">
            {p.tag}
          </span>
          <span className="text-3xl font-semibold text-foreground/90 opacity-30 transition-opacity group-hover:opacity-70">
            0{index + 1}
          </span>
        </div>
      </div>

      <div className="p-7">
        <h3 className="text-2xl font-semibold text-gradient-static">{p.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.description}</p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {p.tech.map((t) => (
            <span
              key={t}
              className="rounded-full border border-border/60 bg-white/[0.03] px-2.5 py-1 text-[11px] text-foreground/80"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          <a
            href={p.github}
            target="_blank"
            rel="noopener noreferrer"
            className="glass inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium transition-colors hover:border-primary/50"
          >
            <GitHubIcon /> GitHub
          </a>
          <a
            href={p.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-xs font-medium text-foreground transition-colors hover:bg-primary/20"
          >
            Live Demo <span aria-hidden>↗</span>
          </a>
          <a
            href={p.caseStudy}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-border/60 px-4 py-2 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Read more →
          </a>
        </div>
      </div>
    </article>
  );
}

function GitHubIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 .5C5.7.5.6 5.6.6 12a11.4 11.4 0 0 0 7.8 10.9c.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.1.1 1.7 1.2 1.7 1.2 1 1.7 2.7 1.2 3.4.9.1-.7.4-1.2.7-1.5-2.5-.3-5.2-1.3-5.2-5.7 0-1.3.4-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.1 0 4.4-2.7 5.4-5.2 5.7.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A11.4 11.4 0 0 0 23.4 12C23.4 5.6 18.3.5 12 .5Z" />
    </svg>
  );
}

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Selected work — coursework, prototypes & AI-assisted builds."
      subtitle="Placeholder links stand in for repositories, demos, and case studies to be added."
    >
      <div className="grid gap-8 md:grid-cols-2">
        {projects.map((p, i) => (
          <ProjectCard key={p.title} p={p} index={i} />
        ))}
      </div>
    </Section>
  );
}
