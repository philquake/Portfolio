import type { Metadata } from "next";
import { Source_Serif_4 } from "next/font/google";
import Link from "next/link";
import { DemoNav } from "@/components/demos/DemoNav";
import { firm, nav, practiceAreas } from "@/data/demos/law";
import { wrap } from "./ui";

const serif = Source_Serif_4({ variable: "--font-law-serif", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { template: `%s | ${firm.name} (demonstration)`, default: `${firm.name} (demonstration site)` },
  description: "A demonstration website for a fictional Jamaican law firm.",
  // Fictional firm: keep it out of search results so nobody mistakes it for a real one.
  robots: { index: false, follow: true },
};

export default function LawLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${serif.variable} flex flex-1 flex-col bg-white text-[#1f2937] [--accent:#8a6d2f]`}>
      <a href="#content" className="sr-only focus:not-sr-only focus:block focus:bg-white focus:p-3 focus:font-semibold focus:text-[#0b1f38]">
        Skip to content
      </a>
      <header className="relative border-b border-[#e3e7ee]">
        <div className={`${wrap} flex items-center justify-between gap-6 py-4`}>
          <Link href={firm.base} className="py-1 leading-tight text-[#0f2a4a]">
            <span className="block font-(family-name:--font-law-serif) text-xl font-semibold">{firm.name}</span>
            <span className="block text-xs uppercase tracking-[0.25em] text-[#6b5320]">{firm.descriptor}</span>
          </Link>
          <div className="text-sm font-semibold text-[#0f2a4a]">
            <DemoNav label={firm.name} base={firm.base} items={nav} panelClass="bg-white" />
          </div>
        </div>
      </header>

      <main id="content" className="flex-1">{children}</main>

      <footer className="bg-[#0f2a4a] text-sm text-[#cdd6e4]">
        <div className={`${wrap} grid gap-10 py-14 md:grid-cols-3`}>
          <div>
            <p className="font-(family-name:--font-law-serif) text-lg text-white">{firm.name}</p>
            <address className="mt-3 not-italic leading-7">
              {firm.address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
              <span className="block">{firm.phone}</span>
              <span className="block break-all">{firm.email}</span>
            </address>
          </div>
          <nav aria-label="Footer" className="flex flex-col items-start">
            {nav.map((item) => (
              <Link key={item.href} href={firm.base + item.href} className="py-3 hover:underline">
                {item.label}
              </Link>
            ))}
          </nav>
          <ul>
            {practiceAreas.map((area) => (
              <li key={area.slug}>
                <Link href={`${firm.base}/practice-areas/${area.slug}`} className="inline-block py-3 hover:underline">
                  {area.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <p className={`${wrap} border-t border-white/15 py-6`}>
          {firm.name} is a fictional firm created for demonstration. Nothing on this site is legal advice.
        </p>
      </footer>
    </div>
  );
}
