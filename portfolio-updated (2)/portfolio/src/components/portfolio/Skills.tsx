import { Section } from "./Section";

const groups: { label: string; items: string[] }[] = [
  { label: "Programming Languages", items: ["C++", "Python", "HTML", "CSS"] },
  { label: "Frameworks", items: ["[PLACEHOLDER — add frameworks you've used]"] },
  { label: "AI Tools", items: ["Claude", "ChatGPT", "Prompt Engineering"] },
  { label: "Databases", items: ["[PLACEHOLDER — add databases]"] },
  { label: "Cloud", items: ["[PLACEHOLDER — add cloud platforms]"] },
  { label: "Developer Tools", items: ["Git", "Linux", "Figma", "MS Office", "Google Workspace"] },
  { label: "Concepts", items: ["OOP", "DSA", "Algorithms", "Digital Logic Design"] },
  {
    label: "Soft Skills",
    items: ["Leadership", "Public Speaking", "Event Management", "Research"],
  },
];

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="A stack shaped by coursework, curiosity & AI tooling."
      subtitle="Placeholders mark categories to fill in as the toolkit grows."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {groups.map((g, i) => (
          <div
            key={g.label}
            className="glass hover-lift group relative overflow-hidden rounded-3xl p-6"
            style={{ transitionDelay: `${i * 40}ms` }}
          >
            <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary/10 blur-2xl transition-opacity duration-500 group-hover:opacity-80" />
            <div className="relative">
              <div className="text-xs uppercase tracking-[0.24em] text-primary/80">{g.label}</div>
              <ul className="mt-4 flex flex-wrap gap-2">
                {g.items.map((it) => {
                  const isPlaceholder = it.startsWith("[PLACEHOLDER");
                  return (
                    <li
                      key={it}
                      className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${
                        isPlaceholder
                          ? "border-dashed border-muted-foreground/40 text-muted-foreground/70"
                          : "border-border/60 bg-white/[0.03] text-foreground/90 hover:border-primary/50 hover:bg-primary/10"
                      }`}
                    >
                      {it}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
