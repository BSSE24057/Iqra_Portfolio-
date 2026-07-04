import { Section } from "./Section";
import cvAsset from "@/assets/Iqra_Aamir_CV.pdf.asset.json";

export function Resume() {
  return (
    <Section
      id="resume"
      eyebrow="Resume"
      title="Download or read the full CV."
      subtitle="Always kept up to date — the PDF is the source of truth."
    >
      <div className="grid gap-8 lg:grid-cols-5">
        <div className="glass hover-lift rounded-3xl p-8 lg:col-span-2">
          <div className="text-xs uppercase tracking-[0.28em] text-primary/80">Latest version</div>
          <h3 className="mt-3 text-3xl font-semibold text-gradient-static">Iqra Aamir — CV</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            A concise overview of my education at ITU Lahore, technical projects, experience,
            certifications, and awards. Formatted for recruiters and research programs.
          </p>

          <div className="mt-8 flex flex-col gap-3">
            <a
              href={cvAsset.url}
              download="Iqra_Aamir_CV.pdf"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-accent px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-[0_10px_40px_-10px_var(--glow-blue)] transition-transform hover:scale-[1.02]"
            >
              <DownloadIcon />
              Download Resume (PDF)
            </a>
            <a
              href={cvAsset.url}
              target="_blank"
              rel="noopener noreferrer"
              className="glass inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-foreground hover:border-primary/50"
            >
              Open in new tab ↗
            </a>
          </div>

          <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-border/60 pt-6 text-xs">
            <div>
              <dt className="uppercase tracking-widest text-muted-foreground">File</dt>
              <dd className="mt-1 text-foreground/90">
                PDF · {(cvAsset.size / 1024).toFixed(0)} KB
              </dd>
            </div>
            <div>
              <dt className="uppercase tracking-widest text-muted-foreground">Updated</dt>
              <dd className="mt-1 text-foreground/90">
                {new Date(cvAsset.created_at).toLocaleDateString(undefined, {
                  year: "numeric",
                  month: "short",
                })}
              </dd>
            </div>
          </dl>
        </div>

        <div className="glass relative overflow-hidden rounded-3xl p-2 lg:col-span-3">
          <div className="pointer-events-none absolute inset-0 rounded-3xl border border-primary/20" />
          <object
            data={`${cvAsset.url}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
            type="application/pdf"
            className="h-[640px] w-full rounded-2xl"
            aria-label="Iqra Aamir Resume Preview"
          >
            <div className="flex h-[640px] flex-col items-center justify-center p-8 text-center text-muted-foreground">
              <p>Your browser can&apos;t display the PDF inline.</p>
              <a
                href={cvAsset.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 rounded-full border border-primary/40 px-4 py-2 text-sm text-foreground"
              >
                Open resume ↗
              </a>
            </div>
          </object>
        </div>
      </div>
    </Section>
  );
}

function DownloadIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M12 3v12" />
      <path d="m7 10 5 5 5-5" />
      <path d="M5 21h14" />
    </svg>
  );
}
