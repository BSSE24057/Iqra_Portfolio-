import { Section } from "./Section";

type Award = {
  title: string;
  org: string;
  date: string;
  url: string;
};

const awards: Award[] = [
  {
    title: "Winner — ISYS GIKI Competition",
    org: "GIKI, Swabi",
    date: "Dec 2024",
    url: "[PLACEHOLDER_AWARD_URL]",
  },
  {
    title: "Runner-Up — APMO Mathematics Competition",
    org: "GIKI",
    date: "Nov 2024",
    url: "[PLACEHOLDER_AWARD_URL]",
  },
  {
    title: "Runner-Up — LUMS Marketing Executive Club (LMEC)",
    org: "LUMS · Selective MBA-level competition",
    date: "2024",
    url: "[PLACEHOLDER_AWARD_URL]",
  },
  {
    title: "Galvanic Problem Solver",
    org: "NASA Space Apps Challenge — Global Event",
    date: "Oct 2024",
    url: "https://www.spaceappschallenge.org/",
  },
  {
    title: "Star of the Year",
    org: "Dar-e-Arqam Schools",
    date: "Aug 2022",
    url: "[PLACEHOLDER_AWARD_URL]",
  },
];

export function Achievements() {
  return (
    <Section
      id="achievements"
      eyebrow="Achievements"
      title="Awards from national competitions & global hackathons."
      subtitle="Each badge links to its issuing organisation for verification."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {awards.map((a, i) => (
          <a
            key={a.title}
            href={a.url}
            target="_blank"
            rel="noopener noreferrer"
            className="glass hover-lift group relative flex flex-col overflow-hidden rounded-3xl p-6"
            style={{ transitionDelay: `${i * 40}ms` }}
          >
            <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-accent/15 blur-3xl transition-opacity duration-500 group-hover:opacity-80" />
            <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-[0_10px_30px_-10px_var(--glow-blue)]">
              <TrophyIcon />
            </div>
            <h3 className="relative mt-5 text-lg font-semibold leading-snug text-foreground">
              {a.title}
            </h3>
            <p className="relative mt-1 text-sm text-muted-foreground">{a.org}</p>
            <div className="relative mt-6 flex items-center justify-between text-xs">
              <span className="uppercase tracking-widest text-muted-foreground">{a.date}</span>
              <span className="text-primary transition-transform group-hover:translate-x-1">
                Verify ↗
              </span>
            </div>
          </a>
        ))}
      </div>
    </Section>
  );
}

function TrophyIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M6 9a6 6 0 0 0 12 0V4H6z" />
      <path d="M6 4H3v3a3 3 0 0 0 3 3M18 4h3v3a3 3 0 0 1-3 3M12 15v4M8 22h8" />
    </svg>
  );
}
