import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { type Attorney, firm, getArea, practiceAreas } from "@/data/demos/law";

export const wrap = "mx-auto w-full max-w-6xl px-6";
export const serif = "font-(family-name:--font-law-serif) text-[#0f2a4a]";
export const eyebrow = "text-xs font-bold uppercase tracking-[0.2em] text-[#6b5320]";
export const button = "inline-flex min-h-12 items-center gap-2 bg-[#0f2a4a] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#1c406b]";
export const h2 = `${serif} mt-3 text-3xl font-semibold sm:text-4xl`;

export function PageHead({ label, title, intro }: { label: string; title: string; intro?: string }) {
  return (
    <header className="border-b border-[#e3e7ee] bg-[#f4f6fa]">
      <div className={`${wrap} py-14 sm:py-20`}>
        <p className={eyebrow}>{label}</p>
        <h1 className={`${serif} mt-4 max-w-3xl text-balance text-4xl font-semibold leading-tight sm:text-5xl`}>{title}</h1>
        {intro && <p className="mt-5 max-w-2xl text-lg text-[#4b5563]">{intro}</p>}
      </div>
    </header>
  );
}

const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("");

/** Monogram in place of a portrait: no real face is given a fictional name. */
export function Monogram({ name, className = "aspect-[4/3] text-5xl" }: { name: string; className?: string }) {
  return (
    <span aria-hidden="true" className={`flex items-center justify-center bg-[#e8ecf3] ${serif} ${className}`}>
      {initials(name)}
    </span>
  );
}

export function AttorneyCard({ person, heading: Heading = "h3" }: { person: Attorney; heading?: "h2" | "h3" }) {
  return (
    <Link href={`${firm.base}/attorneys/${person.slug}`} className="group block h-full border border-[#e3e7ee]">
      <Monogram name={person.name} />
      <div className="border-t-2 border-[#b8964b] p-5">
        <Heading className={`${serif} text-xl font-semibold group-hover:underline`}>{person.name}</Heading>
        <span className="mt-1 block text-sm font-semibold">{person.rank}</span>
        <span className="mt-2 block text-sm text-[#4b5563]">{person.areas.map((a) => getArea(a)?.name).join(", ")}</span>
      </div>
    </Link>
  );
}

export function AreaGrid({ heading: Heading = "h3" }: { heading?: "h2" | "h3" }) {
  return (
    <ul className="mt-10 grid gap-px border border-[#e3e7ee] bg-[#e3e7ee] sm:grid-cols-2 lg:grid-cols-3">
      {practiceAreas.map((area) => (
        <li key={area.slug} className="bg-white">
          <Link href={`${firm.base}/practice-areas/${area.slug}`} className="group block h-full p-7 transition-colors hover:bg-[#f4f6fa]">
            <Heading className={`${serif} text-xl font-semibold`}>{area.name}</Heading>
            <span className="mt-2 block text-[#4b5563]">{area.summary}</span>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#6b5320]">
              Explore <ArrowRight className="size-4" aria-hidden="true" />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function ConsultBanner() {
  return (
    <section className="relative isolate bg-[#0f2a4a] text-white">
      <Image src="/images/demos/law/signing.jpg" alt="" fill sizes="100vw" className="-z-10 object-cover opacity-20" />
      <div className={`${wrap} py-16 text-center`}>
        <h2 className="font-(family-name:--font-law-serif) text-3xl font-semibold sm:text-4xl">Talk to us about your matter</h2>
        <p className="mx-auto mt-3 max-w-xl">A first conversation to understand what you need and who should handle it.</p>
        <Link href={`${firm.base}/contact`} className="mt-7 inline-flex min-h-12 items-center bg-white px-6 text-sm font-semibold text-[#0f2a4a]">
          Request a consultation
        </Link>
      </div>
    </section>
  );
}
