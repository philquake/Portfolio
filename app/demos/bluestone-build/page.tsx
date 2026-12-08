import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { company, projects, reasons } from "@/data/demos/construction";
import { button, display, h2, ProjectTile, QuoteBanner, ServiceGrid, wrap } from "./ui";

export const metadata: Metadata = { alternates: { canonical: "/demos/bluestone-build" } };

export default function BuildHome() {
  return (
    <>
      <section className="relative isolate bg-[#1e293b] text-white">
        <Image src="/images/demos/build/construction.jpg" alt="" fill preload sizes="100vw" className="-z-20 object-cover" />
        {/* Shade only where the text sits, so the photo still reads on wide screens. */}
        <div className="absolute inset-0 -z-10 bg-[#1e293b]/80 lg:bg-transparent lg:bg-linear-to-r lg:from-[#1e293b] lg:via-[#1e293b]/80 lg:via-70% lg:to-transparent" />
        <div className={`${wrap} py-24 sm:py-36`}>
          <p className={`${display} text-xl text-[#fdba74]`}>Construction and maintenance across Jamaica</p>
          <h1 className={`${display} mt-3 max-w-3xl text-balance text-6xl leading-[0.95] sm:text-8xl`}>Built right, from the ground up.</h1>
          <p className="mt-6 max-w-xl text-lg">Design, new builds, renovation and upkeep for homeowners, developers and families building from abroad.</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href={`${company.base}/quote`} className={button}>
              Get a quote
            </Link>
            <Link href={`${company.base}/services`} className="inline-flex min-h-12 items-center border-2 border-white px-6 text-sm font-bold uppercase tracking-wide">
              Our services
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#f1f5f9] py-20">
        <div className={wrap}>
          <h2 className={h2}>What we do</h2>
          <ServiceGrid />
        </div>
      </section>

      <section className={`${wrap} py-20`}>
        <h2 className={h2}>Why build with us</h2>
        <ul className="mt-10 grid gap-8 md:grid-cols-3">
          {reasons.map(([title, text]) => (
            <li key={title} className="border-l-4 border-[#ea580c] pl-5">
              <h3 className={`${display} text-2xl text-[#334155]`}>{title}</h3>
              <p className="mt-2 text-[#4b5563]">{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className={`${wrap} pb-20`}>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className={h2}>Recent projects</h2>
          <Link href={`${company.base}/projects`} className="inline-flex min-h-11 items-center font-semibold text-[#334155] underline underline-offset-4">
            All sample projects
          </Link>
        </div>
        <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {projects.slice(0, 3).map((project) => (
            <li key={project.slug}>
              <ProjectTile project={project} />
            </li>
          ))}
        </ul>
      </section>

      <QuoteBanner />
    </>
  );
}
