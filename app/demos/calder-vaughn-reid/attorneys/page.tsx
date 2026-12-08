import type { Metadata } from "next";
import { CssFilter } from "@/components/demos/CssFilter";
import { attorneys, ranks } from "@/data/demos/law";
import { AttorneyCard, ConsultBanner, PageHead, wrap } from "../ui";

export const metadata: Metadata = { title: "Attorneys" };

export default function Attorneys() {
  return (
    <>
      <PageHead label="Our attorneys" title="The people who handle your file" intro="All names and biographies are fictional." />
      <section className={`${wrap} py-10`}>
        <CssFilter
          id="rank"
          label="Filter attorneys by position"
          options={ranks.map(([value, plural]) => [value, plural] as const)}
          barClass="flex flex-wrap gap-x-7 border-b border-[#e3e7ee] text-sm font-bold uppercase tracking-wide text-[#0f2a4a]"
        >
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {attorneys.map((person) => (
              <li key={person.slug} data-group={person.rank}>
                <AttorneyCard person={person} heading="h2" />
              </li>
            ))}
          </ul>
        </CssFilter>
      </section>
      <ConsultBanner />
    </>
  );
}
