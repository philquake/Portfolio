import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { articles, attorneys, firm } from "@/data/demos/law";
import { AreaGrid, AttorneyCard, button, ConsultBanner, eyebrow, h2, serif, wrap } from "./ui";

export const metadata: Metadata = { alternates: { canonical: "/demos/calder-vaughn-reid" } };

export default function LawHome() {
  return (
    <>
      <section className={`${wrap} grid items-center gap-10 py-14 lg:grid-cols-2 lg:py-20`}>
        <div>
          <p className={eyebrow}>Kingston, Jamaica</p>
          <h1 className={`${serif} mt-4 text-balance text-4xl font-semibold leading-tight sm:text-6xl`}>Clear advice for decisions that matter.</h1>
          <p className="mt-6 max-w-lg text-lg text-[#4b5563]">
            Property, business, family and estate matters for people in Jamaica and for those managing affairs here from abroad.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <Link href={`${firm.base}/contact`} className={button}>
              Request a consultation
            </Link>
            <Link href={`${firm.base}/attorneys`} className="inline-flex min-h-11 items-center text-sm font-semibold text-[#0f2a4a] underline underline-offset-4">
              Meet our attorneys
            </Link>
          </div>
        </div>
        <div className="relative aspect-[4/3]">
          <Image
            src="/images/demos/law/hero.jpg"
            alt="Stone steps and columns at the entrance of a classical building"
            fill
            preload
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </section>

      <section className="bg-[#f4f6fa] py-20">
        <div className={wrap}>
          <p className={eyebrow}>What we do</p>
          <h2 className={h2}>Practice areas</h2>
          <AreaGrid />
        </div>
      </section>

      <section className={`${wrap} py-20`}>
        <p className={eyebrow}>Our people</p>
        <h2 className={h2}>Partners</h2>
        <ul className="mt-10 grid gap-6 sm:grid-cols-3">
          {attorneys
            .filter((a) => a.rank === "Partner")
            .map((person) => (
              <li key={person.slug}>
                <AttorneyCard person={person} />
              </li>
            ))}
        </ul>
        <Link href={`${firm.base}/attorneys`} className={`${button} mt-10`}>
          See the whole team
        </Link>
      </section>

      <section className="border-y border-[#e3e7ee]">
        <div className={`${wrap} grid items-center gap-10 py-16 md:grid-cols-2`}>
          <div className="relative aspect-[3/2]">
            <Image
              src="/images/demos/law/justice.jpg"
              alt="Statue of Lady Justice holding a pair of scales"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <p className={eyebrow}>The firm</p>
            <h2 className={h2}>Careful work, explained plainly</h2>
            <p className="mt-5 text-[#4b5563]">
              We are a small firm. The attorney you meet is the one who knows your file, and you are told what happens next at every stage.
            </p>
            <Link href={`${firm.base}/about`} className="mt-4 inline-flex min-h-11 items-center font-semibold text-[#0f2a4a] underline underline-offset-4">
              More about the firm
            </Link>
          </div>
        </div>
      </section>

      <section className={`${wrap} py-20`}>
        <p className={eyebrow}>Insights</p>
        <h2 className={h2}>Sample articles</h2>
        <ul className="mt-10 grid gap-8 md:grid-cols-3">
          {articles.map((article) => (
            <li key={article.slug} className="border-t-2 border-[#b8964b] pt-5">
              <p className="text-sm text-[#4b5563]">{article.area}</p>
              <h3 className={`${serif} mt-1 text-xl font-semibold`}>
                <Link href={`${firm.base}/insights/${article.slug}`} className="inline-block py-2 hover:underline">
                  {article.title}
                </Link>
              </h3>
              <p className="mt-2 text-[#4b5563]">{article.summary}</p>
            </li>
          ))}
        </ul>
      </section>

      <ConsultBanner />
    </>
  );
}
