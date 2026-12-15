import type { ReactNode } from "react";
import { cn, container } from "@/lib/utils";

// The site's shared layout pieces, after the Runway home page: a stage, a ruled rail and wide-set mono labels.

export const Label = ({ children, className }: { children: ReactNode; className?: string }) => (
  <p className={cn("font-mono text-xs uppercase tracking-widest text-accent", className)}>{children}</p>
);

/** Two-digit counter used to number lists. */
export const num = (i: number) => String(i + 1).padStart(2, "0");

/** A ruled band: heading in a left column, content on the right. */
export function Section({ label, title, intro, id, className, children }: { label?: string; title?: string; intro?: string; id?: string; className?: string; children: ReactNode }) {
  const headed = label || title;
  return (
    <section id={id} className={cn("border-b border-line py-16 sm:py-20", id && "scroll-mt-16", className)}>
      <div className={cn(container, headed && "grid gap-10 lg:grid-cols-[20rem_1fr] lg:gap-16")}>
        {headed && (
          <div>
            {label && <Label>{label}</Label>}
            {title && <h2 className="mt-3 text-3xl font-semibold tracking-tight">{title}</h2>}
            {intro && <p className="mt-4 text-muted">{intro}</p>}
          </div>
        )}
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}

/** Main area beside a surface-coloured rail, like the Runway stage and its details column. */
export function Split({ rail, children, railFirst }: { rail: ReactNode; children: ReactNode; railFirst?: boolean }) {
  return (
    <div className="grid border-b border-line lg:grid-cols-[1fr_22rem]">
      <div className="min-w-0 px-5 py-12 sm:px-8 lg:px-12">{children}</div>
      <aside className={cn("border-line bg-surface px-5 py-10 sm:px-8 lg:border-l lg:p-8", railFirst ? "max-lg:order-first max-lg:border-b" : "max-lg:border-t")}>
        {rail}
      </aside>
    </div>
  );
}

/** Top-of-page heading used by every inner page. */
export function PageHeader({ label, title, intro, children }: { label: string; title: string; intro?: string; children?: ReactNode }) {
  return (
    <header className="border-b border-line bg-gradient-to-b from-bg to-surface">
      <div className={cn(container, "rise pb-12 pt-16 sm:pb-16 sm:pt-24")}>
        {children}
        <Label>{label}</Label>
        <h1 className="mt-4 max-w-4xl text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">{title}</h1>
        {intro && <p className="mt-6 max-w-2xl text-lg text-muted">{intro}</p>}
      </div>
    </header>
  );
}

export const Tag = ({ children }: { children: ReactNode }) => (
  <span className="rounded border border-line px-2 py-0.5 font-mono text-xs text-muted">{children}</span>
);
