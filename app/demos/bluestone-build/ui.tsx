import Image from "next/image";
import Link from "next/link";
import { company, type projects, services } from "@/data/demos/construction";

export const wrap = "mx-auto w-full max-w-6xl px-6";
export const display = "font-(family-name:--font-build-display) font-bold uppercase tracking-wide";
export const button = "inline-flex min-h-12 items-center bg-[#f4d412] px-6 text-sm font-bold uppercase tracking-wide text-[#0b1f38] transition-colors hover:bg-[#ffe33d]";
export const h2 = `${display} text-4xl text-[#0b1f38] sm:text-5xl`;

export function PageHead({ title, intro, image }: { title: string; intro: string; image?: string }) {
  return (
    <header className="relative isolate bg-[#0b1f38] text-white">
      {image && <Image src={image} alt="" fill preload sizes="100vw" className="-z-10 object-cover opacity-30" />}
      <div className={`${wrap} py-16 sm:py-24`}>
        <h1 className={`${display} max-w-3xl text-balance text-5xl leading-none sm:text-6xl`}>{title}</h1>
        <p className="mt-4 max-w-2xl text-lg text-[#dbe3ef]">{intro}</p>
      </div>
    </header>
  );
}

export function ServiceGrid({ heading: Heading = "h3" }: { heading?: "h2" | "h3" }) {
  return (
    <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {services.map((service, i) => (
        <li key={service.slug}>
          <Link href={`${company.base}/services/${service.slug}`} className="group block h-full border border-[#dde3ec] bg-white">
            <span className="relative block aspect-[3/2]">
              <Image src={service.image} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
            </span>
            <div className="border-t-4 border-[#f4d412] p-6">
              <span className={`${display} block text-sm text-[#6b7280]`}>{String(i + 1).padStart(2, "0")}</span>
              <Heading className={`${display} mt-1 text-2xl text-[#0b1f38] group-hover:underline`}>{service.name}</Heading>
              <span className="mt-2 block text-[#4b5563]">{service.summary}</span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function ProjectTile({ project, heading: Heading = "h3" }: { project: (typeof projects)[number]; heading?: "h2" | "h3" }) {
  return (
    <Link href={`${company.base}/projects/${project.slug}`} className="group block">
      <span className="relative block aspect-[4/3] overflow-hidden">
        <Image
          src={project.cover}
          alt={project.alt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105"
        />
      </span>
      <Heading className={`${display} mt-3 text-2xl text-[#0b1f38] group-hover:underline`}>{project.name}</Heading>
      <span className="block text-sm text-[#4b5563]">
        Sample project · {project.category} · {project.parish}
      </span>
    </Link>
  );
}

export function QuoteBanner() {
  return (
    <section className="bg-[#f4d412] text-[#0b1f38]">
      <div className={`${wrap} flex flex-wrap items-center justify-between gap-6 py-12`}>
        <div>
          <h2 className={`${display} text-4xl`}>Ready to start your project?</h2>
          <p className="mt-1">Ask for a quote or a site visit.</p>
        </div>
        <Link href={`${company.base}/quote`} className="inline-flex min-h-12 items-center bg-[#0b1f38] px-6 text-sm font-bold uppercase tracking-wide text-white">
          Get a quote
        </Link>
      </div>
    </section>
  );
}
