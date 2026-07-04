import { Section } from "./Section";

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title="A curious builder, working alongside AI."
      subtitle="Combining technical rigor with leadership and community organising."
    >
      <div className="grid gap-8 md:grid-cols-5">
        <div className="glass hover-lift rounded-3xl p-8 md:col-span-3">
          <p className="text-lg leading-relaxed text-foreground/90">
            I&apos;m a rising third-year Software Engineering student at{" "}
            <span className="text-gradient-static font-medium">
              Information Technology University (ITU), Lahore
            </span>
            . I write C++ and Python, design real-time systems with data structures and algorithms,
            and pair-program with AI tools like Claude to move faster and learn deeper.
          </p>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">
            Beyond code, I&apos;ve supported a Delaware-based stealth startup as a remote business
            strategist and led community organising across national competitions, hackathons, and
            campus programs. I&apos;m actively seeking research-driven opportunities — like the
            Anthropic Fellows Program — to deepen my work in AI safety and alignment.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {[
              { k: "SAT", v: "1390" },
              { k: "FSc", v: "A*" },
              { k: "Matric", v: "96%" },
            ].map((s) => (
              <div key={s.k} className="rounded-2xl border border-border/60 bg-white/[0.02] p-4">
                <div className="text-xs uppercase tracking-widest text-muted-foreground">{s.k}</div>
                <div className="mt-1 text-2xl font-semibold text-gradient-static">{s.v}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass hover-lift flex flex-col justify-between rounded-3xl p-8 md:col-span-2">
          <div>
            <div className="text-xs uppercase tracking-[0.28em] text-primary/80">Currently</div>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                <span>
                  Studying <b>BSc Software Engineering</b> at ITU Lahore (2024–2028).
                </span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>IEEE International Student Member.</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                <span>Exploring AI safety, alignment &amp; human–AI collaboration.</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>
                  Based in <b>Lahore, Pakistan</b> · open to remote.
                </span>
              </li>
            </ul>
          </div>

          <div className="mt-8 border-t border-border/60 pt-6">
            <div className="text-xs uppercase tracking-[0.28em] text-muted-foreground">
              Languages
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {["English — Advanced", "Urdu — Native"].map((l) => (
                <span
                  key={l}
                  className="rounded-full border border-border/70 bg-white/[0.03] px-3 py-1 text-xs text-muted-foreground"
                >
                  {l}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
