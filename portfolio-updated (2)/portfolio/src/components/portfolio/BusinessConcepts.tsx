import { Section } from "./Section";

type Concept = {
  title: string;
  badge: string;
  description: string;
  tech: string[];
  demo: string;
  gradient: string;
};

const concepts: Concept[] = [
  {
    title: "HOUSE Coffee & Desserts — Website Concept",
    badge: "Independent Concept",
    description:
      "An independently designed website concept for HOUSE Coffee & Desserts, a three-branch specialty coffee brand in Lahore (Cantt, Badshahi Mosque View, Gulberg III). Built as an outreach proposal to demonstrate what a premium, cinematic web presence could look like for the brand — a custom hero section, an interactive multi-location switcher, a categorized digital menu, a customer-reviews section, and a full visual gallery, all fully responsive and mobile-first.",
    tech: ["React", "Responsive Design", "UI/UX", "Brand Identity"],
    demo: "https://old-lahore-brew.lovable.app",
    gradient: "from-primary/40 to-accent/30",
  },
];

function ConceptCard({ p, index }: { p: Concept; index: number }) {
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
            {p.badge}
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
            href={p.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-xs font-medium text-foreground transition-colors hover:bg-primary/20"
          >
            View Website <span aria-hidden>↗</span>
          </a>
        </div>
      </div>
    </article>
  );
}

export function BusinessConcepts() {
  return (
    <Section
      id="business-concepts"
      eyebrow="Business Website Concepts"
      title="Independent concept websites, built to show businesses what's possible."
      subtitle="These are self-initiated concept builds and outreach proposals — not official client engagements — created to demonstrate design and development skills to real businesses."
    >
      <div className="grid gap-8 md:grid-cols-2">
        {concepts.map((p, i) => (
          <ConceptCard key={p.title} p={p} index={i} />
        ))}
      </div>
    </Section>
  );
}
