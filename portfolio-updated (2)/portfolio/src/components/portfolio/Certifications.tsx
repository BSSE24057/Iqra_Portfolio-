import { Section } from "./Section";

type Cert = {
  title: string;
  issuer: string;
  date: string;
  credentialId: string;
  verifyUrl: string;
  viewUrl: string;
};

const certs: Cert[] = [
  {
    title: "CS50: Introduction to Programming with Scratch",
    issuer: "Harvard University (CS50)",
    date: "2025",
    credentialId: "2859a627-a6f6-4851-9e19-c3562a129f6a",
    verifyUrl: "https://cs50.harvard.edu/certificates/2859a627-a6f6-4851-9e19-c3562a129f6a",
    viewUrl: "/certs/cs50-intro-programming.jpg",
  },
  {
    title: "Google AI Essentials (Specialization · 5 courses)",
    issuer: "Google · Coursera",
    date: "Aug 6, 2025",
    credentialId: "MFS78KLXGF6X",
    verifyUrl: "https://coursera.org/verify/specialization/MFS78KLXGF6X",
    viewUrl: "/certs/google-ai-essentials-specialization.jpg",
  },
  {
    title: "Generative AI: Prompt Engineering Basics",
    issuer: "IBM · Coursera",
    date: "Jul 30, 2025",
    credentialId: "YZR045I05TE1",
    verifyUrl: "https://coursera.org/verify/YZR045I05TE1",
    viewUrl: "/certs/genai-prompt-engineering-ibm.jpg",
  },
  {
    title: "Generative AI: Prompt Engineering (Digital Credential)",
    issuer: "IBM Developer Skills Network",
    date: "Jul 30, 2025",
    credentialId: "3b7d0c62-bc49-4bfe-b42d-8204ece175b9",
    verifyUrl: "https://www.credly.com/badges/3b7d0c62-bc49-4bfe-b42d-8204ece175b9",
    viewUrl: "/certs/ibm-genai-prompt-engineering-credly.jpg",
  },
  {
    title: "Modern and Contemporary Art and Design (Specialization · 4 courses)",
    issuer: "The Museum of Modern Art (MoMA) · Coursera",
    date: "Aug 6, 2025",
    credentialId: "QLGA9RVVO7G8",
    verifyUrl: "https://coursera.org/verify/specialization/QLGA9RVVO7G8",
    viewUrl: "/certs/modern-contemporary-art-design-specialization.jpg",
  },
  {
    title: "The AI Awakening: Implications for the Economy and Society",
    issuer: "Stanford Online · Coursera",
    date: "Jul 19, 2025",
    credentialId: "UPGZQ9M3OQ0J",
    verifyUrl: "https://coursera.org/verify/UPGZQ9M3OQ0J",
    viewUrl: "/certs/ai-awakening.jpg",
  },
  {
    title: "AI For Everyone",
    issuer: "DeepLearning.AI · Coursera",
    date: "Jul 29, 2025",
    credentialId: "3J3PHK9YA1F7",
    verifyUrl: "https://coursera.org/verify/3J3PHK9YA1F7",
    viewUrl: "/certs/ai-for-everyone.jpg",
  },
  {
    title: "Introduction to AI",
    issuer: "Google · Coursera",
    date: "Aug 6, 2025",
    credentialId: "GQXS5ROHR9HT",
    verifyUrl: "https://coursera.org/verify/GQXS5ROHR9HT",
    viewUrl: "/certs/introduction-to-ai.jpg",
  },
  {
    title: "Use AI Responsibly",
    issuer: "Google · Coursera",
    date: "Aug 6, 2025",
    credentialId: "ZDYFDOS6TEVD",
    verifyUrl: "https://coursera.org/verify/ZDYFDOS6TEVD",
    viewUrl: "/certs/use-ai-responsibly.jpg",
  },
  {
    title: "Discover the Art of Prompting",
    issuer: "Google · Coursera",
    date: "Aug 6, 2025",
    credentialId: "TE4WPPUOYI7N",
    verifyUrl: "https://coursera.org/verify/TE4WPPUOYI7N",
    viewUrl: "/certs/discover-art-of-prompting.jpg",
  },
  {
    title: "Business Writing (with Honors)",
    issuer: "University of Colorado Boulder · Coursera",
    date: "Aug 4, 2025",
    credentialId: "GYS4Y5500DXC",
    verifyUrl: "https://coursera.org/verify/GYS4Y5500DXC",
    viewUrl: "/certs/business-writing.jpg",
  },
  {
    title: "Successful Presentation",
    issuer: "University of Colorado Boulder · Coursera",
    date: "Aug 7, 2025",
    credentialId: "GUW2B8AALVOB",
    verifyUrl: "https://coursera.org/verify/GUW2B8AALVOB",
    viewUrl: "/certs/successful-presentation.jpg",
  },
  {
    title: "Data Science Math Skills",
    issuer: "Duke University · Coursera",
    date: "Jul 11, 2025",
    credentialId: "YPOYW9Q8JHZ7",
    verifyUrl: "https://coursera.org/verify/YPOYW9Q8JHZ7",
    viewUrl: "/certs/data-science-math-skills.jpg",
  },
  {
    title: "Code Yourself! An Introduction to Programming",
    issuer: "University of Edinburgh & Universidad ORT Uruguay · Coursera",
    date: "Jul 18, 2025",
    credentialId: "WN5G76NQY9T0",
    verifyUrl: "https://coursera.org/verify/WN5G76NQY9T0",
    viewUrl: "/certs/code-yourself.jpg",
  },
  {
    title: "Introduction to Philosophy",
    issuer: "University of Edinburgh · Coursera",
    date: "Jul 11, 2025",
    credentialId: "BZEVZCB1Z804",
    verifyUrl: "https://coursera.org/verify/BZEVZCB1Z804",
    viewUrl: "/certs/introduction-to-philosophy.jpg",
  },
  {
    title: "The Science of Well-Being",
    issuer: "Yale University · Coursera",
    date: "Jul 12, 2025",
    credentialId: "3359JQYVZCO7",
    verifyUrl: "https://coursera.org/verify/3359JQYVZCO7",
    viewUrl: "/certs/science-of-wellbeing.jpg",
  },
  {
    title: "Modern Art & Ideas",
    issuer: "The Museum of Modern Art (MoMA) · Coursera",
    date: "Jul 19, 2025",
    credentialId: "UMJ1LC1JZN96",
    verifyUrl: "https://coursera.org/verify/UMJ1LC1JZN96",
    viewUrl: "/certs/modern-art-ideas.jpg",
  },
  {
    title: "Seeing Through Photographs",
    issuer: "The Museum of Modern Art (MoMA) · Coursera",
    date: "Jul 19, 2025",
    credentialId: "LMYRECEWI6D5",
    verifyUrl: "https://coursera.org/verify/LMYRECEWI6D5",
    viewUrl: "/certs/seeing-through-photographs.jpg",
  },
  {
    title: "Sharpened Visions: A Poetry Workshop",
    issuer: "California Institute of the Arts (CalArts) · Coursera",
    date: "Jul 29, 2025",
    credentialId: "O15J58FZ8ZWQ",
    verifyUrl: "https://coursera.org/verify/O15J58FZ8ZWQ",
    viewUrl: "/certs/poetry-workshop.jpg",
  },
  {
    title: "AI Fluency: Framework & Foundations",
    issuer: "Anthropic",
    date: "2026",
    credentialId: "—",
    verifyUrl: "https://verify.skilljar.com/c/rmwm6ai3rykq",
    viewUrl: "/certs/ai-fluency-anthropic.jpg",
  },
  {
    title: "Claude 101",
    issuer: "Anthropic",
    date: "2026",
    credentialId: "—",
    verifyUrl: "https://verify.skilljar.com/c/a83o3shyo4dy",
    viewUrl: "/certs/claude-101-anthropic.jpg",
  },
];

export function Certifications() {
  return (
    <Section
      id="certifications"
      eyebrow="Certifications"
      title="Verified credentials from Harvard, Google, IBM, Anthropic & more."
      subtitle="Every card links to the official verification page, and to the original certificate as evidence."
    >
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {certs.map((c, i) => (
          <article
            key={c.title + c.credentialId}
            className="glass hover-lift group relative overflow-hidden rounded-3xl p-6"
            style={{ transitionDelay: `${i * 50}ms` }}
          >
            <div className="absolute right-0 top-0 h-40 w-40 -translate-y-1/2 translate-x-1/2 rounded-full bg-primary/15 blur-3xl transition-opacity duration-500 group-hover:opacity-80" />
            <div className="relative">
              <div className="flex items-start justify-between">
                <div className="glass flex h-11 w-11 items-center justify-center rounded-xl text-sm font-semibold text-gradient-static">
                  {c.issuer
                    .split("·")[0]
                    .trim()
                    .split(" ")
                    .map((w) => w[0])
                    .slice(0, 2)
                    .join("")}
                </div>
                <span className="rounded-full border border-primary/30 bg-primary/10 px-2.5 py-1 text-[10px] uppercase tracking-widest text-primary/90">
                  Verified
                </span>
              </div>

              <h3 className="mt-5 text-lg font-semibold leading-snug text-foreground">{c.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{c.issuer}</p>

              <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-border/60 pt-4 text-xs">
                <div>
                  <dt className="uppercase tracking-widest text-muted-foreground">Date</dt>
                  <dd className="mt-1 text-foreground/90">{c.date}</dd>
                </div>
                <div>
                  <dt className="uppercase tracking-widest text-muted-foreground">Credential</dt>
                  <dd className="mt-1 truncate text-foreground/90">{c.credentialId}</dd>
                </div>
              </dl>

              <div className="mt-5 flex flex-wrap gap-2">
                <a
                  href={c.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-primary to-accent px-3.5 py-1.5 text-xs font-semibold text-primary-foreground"
                >
                  Verify Certificate <span aria-hidden>↗</span>
                </a>
                <a
                  href={c.viewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium text-foreground/90"
                >
                  View Certificate
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
