import { Mail, MessageCircle, Phone } from "lucide-react";
import type { Metadata } from "next";
import { Barlow_Condensed } from "next/font/google";
import Link from "next/link";
import { DemoNav } from "@/components/demos/DemoNav";
import { company, nav, services } from "@/data/demos/construction";
import { button, display, wrap } from "./ui";

const condensed = Barlow_Condensed({ variable: "--font-build-display", subsets: ["latin"], weight: ["700"] });

export const metadata: Metadata = {
  title: { template: `%s | ${company.name} (demonstration)`, default: `${company.name} (demonstration site)` },
  description: "A demonstration website for a fictional Jamaican construction company.",
  // Fictional company: keep it out of search results so nobody mistakes it for a real one.
  robots: { index: false, follow: true },
};

export default function BuildLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${condensed.variable} flex flex-1 flex-col bg-white text-[#1f2937] [--accent:#c2410c]`}>
      <a href="#content" className="sr-only focus:not-sr-only focus:block focus:bg-white focus:p-3 focus:font-semibold focus:text-[#334155]">
        Skip to content
      </a>
      <div className="bg-[#1e293b] text-xs text-white">
        <div className={`${wrap} flex flex-wrap items-center gap-x-6 gap-y-1 py-2`}>
          <span className="flex items-center gap-2">
            <Phone className="size-3.5" aria-hidden="true" /> {company.phone}
          </span>
          <span className="flex items-center gap-2">
            <Mail className="size-3.5" aria-hidden="true" /> {company.email}
          </span>
        </div>
      </div>

      <header className="relative bg-[#334155] text-white [--accent:#fdba74]">
        <div className={`${wrap} flex items-center justify-between gap-4 py-3`}>
          <Link href={company.base} className={`${display} text-2xl leading-none`}>
            Bluestone <span className="block text-sm text-[#fdba74]">Build &amp; Maintain</span>
          </Link>
          <div className="flex items-center gap-4 text-sm font-semibold lg:gap-8">
            <div className="order-2 lg:order-1">
              <DemoNav label={company.name} base={company.base} items={nav} panelClass="bg-[#334155]" />
            </div>
            <Link href={`${company.base}/quote`} className={`${button} order-1 lg:order-2`}>
              Get a quote
            </Link>
          </div>
        </div>
      </header>

      <main id="content" className="flex-1">{children}</main>

      <footer className="bg-[#1e293b] text-sm text-[#cbd5e1] [--accent:#fdba74]">
        <div className={`${wrap} grid gap-10 py-14 md:grid-cols-3`}>
          <div>
            <p className={`${display} text-xl text-white`}>{company.name}</p>
            <p className="mt-3 leading-7">
              {company.address}
              <br />
              {company.hours}
              <br />
              {company.phone}
            </p>
          </div>
          <nav aria-label="Footer" className="flex flex-col items-start">
            {nav.map((item) => (
              <Link key={item.href} href={company.base + item.href} className="py-3 hover:underline">
                {item.label}
              </Link>
            ))}
          </nav>
          <ul>
            {services.map((service) => (
              <li key={service.slug}>
                <Link href={`${company.base}/services/${service.slug}`} className="inline-block py-3 hover:underline">
                  {service.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        {/* Extra bottom room so the floating button never covers this line. */}
        <p className={`${wrap} border-t border-white/15 pb-24 pt-6`}>
          {company.name} is a fictional business created for demonstration.
        </p>
      </footer>

      <Link
        href={`${company.base}/quote`}
        className="fixed bottom-4 right-4 z-10 flex size-14 items-center justify-center rounded-full bg-[#147a43] text-white shadow-lg"
      >
        <MessageCircle className="size-6" aria-hidden="true" />
        <span className="sr-only">Send us a message</span>
      </Link>
    </div>
  );
}
