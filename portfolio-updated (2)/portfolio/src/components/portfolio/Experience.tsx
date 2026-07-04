import { Section } from "./Section";

type Role = {
  role: string;
  org: string;
  location: string;
  period: string;
  bullets: string[];
  url: string;
  tech?: string[];
};

const roles: Role[] = [
  {
    role: "Software Engineering Intern",
    org: "Manpoy Engineering (PVT) LTD",
    location: "Remote",
    period: "Jul 2026 – Present · 6 months",
    bullets: [
      "Building website improvements and internal automation tools for Manpoy Engineering, after starting with a brief onboarding task in data entry.",
      "Developed a voice-based chatbot (React frontend with a supporting backend) that responds to user queries with spoken replies instead of text.",
      "Progressed from onboarding tasks to full software engineering responsibilities and was granted admin access to the company's website and domains.",
    ],
    tech: ["React", "Voice/Chatbot Automation", "AI-Powered Features"],
    url: "[PLACEHOLDER_COMPANY_URL]",
  },
  {
    role: "Business Strategist",
    org: "Stealth Startup (Delaware LLC), under Nate Hendricks",
    location: "Remote",
    period: "Late 2025",
    bullets: [
      "Shaped early-stage business strategy, marketing direction, and operational workflows for a US-registered stealth startup.",
      "Managed content creation, social media, and brand messaging aligned with go-to-market objectives.",
      "Collaborated with founding leadership on cross-functional operations in a remote-first environment.",
    ],
    tech: ["Strategy", "Go-to-Market", "Ops"],
    url: "[PLACEHOLDER_COMPANY_URL]",
  },
  {
    role: "Intern (Friend of Corner)",
    org: "Lincoln Corner ITU",
    location: "Lahore",
    period: "Feb 2025 – Present",
    bullets: [
      "Co-organised career workshops, mental health sessions, and climate-change talks for the ITU community.",
      "Represented Lincoln Corner at its official ITU launch, delivering public remarks to a mixed institutional audience.",
      "Founded and leads an active Book Club, curating reading lists and facilitating literary discussions.",
    ],
    url: "[PLACEHOLDER_LINCOLN_CORNER_URL]",
  },
  {
    role: "University Ambassador",
    org: "GIKI, Swabi",
    location: "Pakistan",
    period: "Dec 2024 – Present",
    bullets: [
      "Represents GIKI at national events; contributed to a winning outreach team through coordinated campus engagement.",
      "Liaises between prospective students and faculty, strengthening GIKI's profile among top engineering candidates.",
    ],
    url: "[PLACEHOLDER_GIKI_URL]",
  },
  {
    role: "Brand Ambassador",
    org: "Sportzilla Go-Karting & Racing Arena",
    location: "Lahore",
    period: "Jan 2025 – Mar 2025",
    bullets: [
      "Grew the brand's social media following by 50% through targeted campus outreach and content campaigns.",
      "Secured 4 brand collaborations and drove measurable voucher redemptions across university networks.",
    ],
    url: "[PLACEHOLDER_SPORTZILLA_URL]",
  },
  {
    role: "Volunteer",
    org: "NASA Space Apps Challenge (Global Event)",
    location: "Global · Hackathon",
    period: "Oct 2024",
    bullets: [
      "Developed a prototype solution addressing UN SDGs using open-source NASA space data in a 48-hour hackathon.",
      "Collaborated with a multidisciplinary team; recognised with the Galvanic Problem Solver award.",
    ],
    tech: ["NASA Open Data", "Prototyping"],
    url: "https://www.spaceappschallenge.org/",
  },
];

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title="A timeline of roles, hackathons & community leadership."
    >
      <div className="relative">
        <div
          aria-hidden
          className="absolute left-4 top-2 hidden h-full w-px bg-gradient-to-b from-primary/60 via-accent/40 to-transparent md:block"
        />
        <ol className="space-y-6 md:space-y-8">
          {roles.map((r, i) => (
            <li key={r.role + r.org} className="relative md:pl-14">
              <span
                aria-hidden
                className="absolute left-2 top-8 hidden h-4 w-4 -translate-x-1/2 rounded-full border-2 border-primary bg-background shadow-[0_0_20px_var(--glow-blue)] md:block"
                style={{ transitionDelay: `${i * 40}ms` }}
              />
              <article className="glass hover-lift rounded-3xl p-7">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">{r.role}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      <a
                        href={r.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gradient-static font-medium underline-offset-4 hover:underline"
                      >
                        {r.org}
                      </a>{" "}
                      · {r.location}
                    </p>
                  </div>
                  <span className="glass rounded-full px-3 py-1 text-[11px] uppercase tracking-widest text-muted-foreground">
                    {r.period}
                  </span>
                </div>

                <ul className="mt-5 space-y-2.5 text-sm text-muted-foreground">
                  {r.bullets.map((b) => (
                    <li key={b} className="flex gap-3">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                      <span className="leading-relaxed">{b}</span>
                    </li>
                  ))}
                </ul>

                {r.tech && (
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {r.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-border/60 bg-white/[0.03] px-2.5 py-1 text-[11px] text-foreground/80"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </article>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
