import { useState } from "react";
import { Section } from "./Section";

const socials = [
  {
    label: "Email",
    value: "iqra.aamir110@gmail.com",
    href: "mailto:iqra.aamir110@gmail.com",
  },
  { label: "Phone", value: "+92 305 444 3557", href: "tel:+923054443557" },
  {
    label: "LinkedIn",
    value: "iqra-aamir-aa0302374",
    href: "https://www.linkedin.com/in/iqra-aamir-aa0302374/",
  },
  {
    label: "GitHub",
    value: "BSSE24057",
    href: "https://github.com/BSSE24057",
  },
  {
    label: "IEEE",
    value: "International Student Member",
    href: "[PLACEHOLDER_IEEE_PROFILE_URL]",
  },
];

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const mailto = `mailto:iqra.aamir110@gmail.com?subject=${encodeURIComponent(
    `Portfolio contact from ${name || "someone"}`,
  )}&body=${encodeURIComponent(`${message}\n\n— ${name} (${email})`)}`;

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let's build, research, or collaborate."
      subtitle="Reach out for research programs, engineering roles, or thoughtful conversations."
    >
      <div className="grid gap-8 lg:grid-cols-5">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            window.location.href = mailto;
          }}
          className="glass hover-lift rounded-3xl p-8 lg:col-span-3"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="flex flex-col gap-2 text-xs uppercase tracking-widest text-muted-foreground">
              Name
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="rounded-xl border border-border/70 bg-white/[0.03] px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary/60 focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </label>
            <label className="flex flex-col gap-2 text-xs uppercase tracking-widest text-muted-foreground">
              Email
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@domain.com"
                className="rounded-xl border border-border/70 bg-white/[0.03] px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary/60 focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </label>
          </div>
          <label className="mt-5 flex flex-col gap-2 text-xs uppercase tracking-widest text-muted-foreground">
            Message
            <textarea
              required
              rows={6}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell me about your project, program, or idea…"
              className="resize-none rounded-xl border border-border/70 bg-white/[0.03] px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary/60 focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </label>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-muted-foreground">
              Submitting opens your email client with the message pre-filled.
            </p>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-accent px-6 py-3 text-sm font-semibold text-primary-foreground shadow-[0_10px_40px_-10px_var(--glow-blue)] transition-transform hover:scale-[1.02]"
            >
              Send message <span aria-hidden>→</span>
            </button>
          </div>
        </form>

        <aside className="glass hover-lift flex flex-col justify-between rounded-3xl p-8 lg:col-span-2">
          <div>
            <div className="text-xs uppercase tracking-[0.28em] text-primary/80">
              Direct channels
            </div>
            <ul className="mt-5 space-y-3">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target={
                      s.href.startsWith("http") || s.href.startsWith("[") ? "_blank" : undefined
                    }
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-2xl border border-border/60 bg-white/[0.02] px-4 py-3 text-sm transition-colors hover:border-primary/50 hover:bg-primary/5"
                  >
                    <div>
                      <div className="text-[10px] uppercase tracking-widest text-muted-foreground">
                        {s.label}
                      </div>
                      <div className="mt-0.5 text-foreground/90">{s.value}</div>
                    </div>
                    <span className="text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary">
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 border-t border-border/60 pt-6 text-xs text-muted-foreground">
            Based in Lahore, Pakistan · Open to remote roles and research programs worldwide.
          </div>
        </aside>
      </div>
    </Section>
  );
}
