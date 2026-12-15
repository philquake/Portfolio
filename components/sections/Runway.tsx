"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import "./Runway.css";

// Home hero, after the MotionSites "Runway Lookbook" layout: projects stand in a line into the distance.
// Depth stops from d = -1 (leaving on the right) to d = 5 (arriving out of the haze).
const KX = [1.2, 0.72, 0.47, 0.32, 0.21, 0.13, 0.07];
const KF = [1.1, 0.87, 0.76, 0.69, 0.64, 0.6, 0.58];
const KS = [1.4, 1, 0.69, 0.52, 0.4, 0.31, 0.23];
const KB = [0, 0, 1, 2.5, 4, 6, 8];
const KO = [0, 1, 1, 1, 0.8, 0.45, 0];

export interface RunwayItem {
  slug: string;
  name: string;
  tagline: string;
  category: string;
  stack: string[];
}

export function Runway({ items, covers, children }: { items: RunwayItem[]; covers: ReactNode[]; children: ReactNode }) {
  const n = items.length;
  const [pos, setPos] = useState(0);
  const press = useRef<{ x: number; y: number; depth: number } | null>(null);
  const router = useRouter();
  const active = ((pos % n) + n) % n;
  const item = items[active];
  const step = (by: number) => setPos((p) => p + by);

  const open = () => router.push(`/projects/${item.slug}`);

  const onKey = (e: KeyboardEvent) => {
    if (e.target !== e.currentTarget) return;
    const by = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (by) {
      e.preventDefault();
      step(by);
    } else if (e.key === "Enter") open();
  };
  const onDown = (e: PointerEvent) => {
    const target = e.target as HTMLElement;
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const depth = target.closest<HTMLElement>("[data-depth]")?.dataset.depth;
    press.current = { x: e.clientX, y: e.clientY, depth: depth === undefined ? -1 : Number(depth) };
  };
  const onUp = (e: PointerEvent) => {
    if (!press.current) return;
    const { x, y, depth } = press.current;
    press.current = null;
    const dx = e.clientX - x;
    if (Math.abs(dx) > 40) step(dx > 0 ? 1 : -1);
    else if (Math.hypot(dx, e.clientY - y) < 6) {
      // Tapping the front card opens it; a card further back walks the line up to it.
      if (depth === 0) open();
      else if (depth > 0) step(depth);
    }
  };

  return (
    <section className="runway">
      <div className="runway-stage">
        <div className="runway-intro">{children}</div>
        <div
          className="runway-line"
          tabIndex={0}
          role="group"
          aria-label="Projects. Drag or use the left and right arrow keys."
          onKeyDown={onKey}
          onPointerDown={onDown}
          onPointerUp={onUp}
          onPointerCancel={() => (press.current = null)}
        >
          {covers.map((cover, i) => {
            let d = (((i - active) % n) + n) % n;
            if (d === n - 1) d = -1;
            const k = Math.min(d, 5) + 1;
            return (
              <div
                key={items[i].slug}
                className="runway-card"
                data-depth={d}
                aria-hidden={d !== 0}
                style={
                  {
                    "--x": KX[k],
                    top: `${KF[k] * 100}%`,
                    transform: `translate(-50%, -100%) scale(${KS[k]})`,
                    filter: KB[k] ? `blur(${KB[k] / KS[k]}px)` : "none",
                    opacity: KO[k],
                    zIndex: 10 - d,
                    pointerEvents: KO[k] ? "auto" : "none",
                  } as CSSProperties
                }
              >
                {cover}
              </div>
            );
          })}
        </div>
        <p className="runway-count" aria-hidden="true">
          {String(active + 1).padStart(2, "0")}
          <span className="text-muted"> / {String(n).padStart(2, "0")}</span>
        </p>
      </div>

      <aside className="flex flex-col gap-4 border-line bg-surface p-6 max-lg:border-t lg:justify-center lg:border-l lg:p-8">
        <div aria-live="polite" className="flex flex-col gap-3">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">{item.category}</p>
          <h2 className="text-3xl font-semibold tracking-tight">{item.name}</h2>
          <p className="text-muted">{item.tagline}</p>
          <p className="font-mono text-xs text-muted">{item.stack.join(" · ")}</p>
        </div>
        <Link href={`/projects/${item.slug}`} className="inline-flex min-h-11 items-center gap-2 text-sm font-medium underline underline-offset-4">
          View case study <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
        <div className="flex gap-2">
          <button type="button" onClick={() => step(-1)} aria-label="Previous project" className="inline-flex size-11 items-center justify-center rounded-md border border-line hover:border-accent">
            <ArrowLeft className="size-4" aria-hidden="true" />
          </button>
          <button type="button" onClick={() => step(1)} aria-label="Next project" className="inline-flex size-11 items-center justify-center rounded-md border border-line hover:border-accent">
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        </div>
      </aside>
    </section>
  );
}
