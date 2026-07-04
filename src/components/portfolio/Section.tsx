import type { PropsWithChildren } from "react";
import { useReveal } from "@/hooks/useReveal";

type Props = PropsWithChildren<{
  id?: string;
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  className?: string;
}>;

export function Section({ id, eyebrow, title, subtitle, className, children }: Props) {
  const { ref, visible } = useReveal();
  return (
    <section
      id={id}
      ref={ref}
      data-visible={visible}
      className={`reveal relative mx-auto w-full max-w-6xl scroll-mt-24 px-6 py-24 sm:py-32 md:px-10 ${className ?? ""}`}
    >
      {(eyebrow || title || subtitle) && (
        <header className="mb-14 max-w-3xl">
          {eyebrow && (
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.28em] text-primary/80">
              {eyebrow}
            </p>
          )}
          {title && (
            <h2 className="text-4xl font-semibold sm:text-5xl md:text-6xl">
              <span className="text-gradient-static">{title}</span>
            </h2>
          )}
          {subtitle && (
            <p className="mt-5 text-base text-muted-foreground sm:text-lg">{subtitle}</p>
          )}
        </header>
      )}
      {children}
    </section>
  );
}
