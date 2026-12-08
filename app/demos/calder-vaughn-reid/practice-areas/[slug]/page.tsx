import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { attorneysIn, getArea, practiceAreas } from "@/data/demos/law";
import { AttorneyCard, ConsultBanner, h2, PageHead, serif, wrap } from "../../ui";

export const generateStaticParams = () => practiceAreas.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/demos/calder-vaughn-reid/practice-areas/[slug]">): Promise<Metadata> {
  const area = getArea((await params).slug);
  return area ? { title: area.name, description: area.summary } : {};
}

export default async function PracticeArea({ params }: PageProps<"/demos/calder-vaughn-reid/practice-areas/[slug]">) {
  const area = getArea((await params).slug);
  if (!area) notFound();

  return (
    <>
      <PageHead label="Practice area" title={area.name} intro={area.summary} />

      <section className={`${wrap} grid gap-12 py-16 lg:grid-cols-[1fr_20rem]`}>
        <div className="max-w-2xl space-y-5 text-lg text-[#4b5563]">
          {area.overview.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <aside className="h-fit border-t-2 border-[#b8964b] bg-[#f4f6fa] p-6">
          <h2 className={`${serif} text-xl font-semibold`}>Typical matters</h2>
          <ul className="mt-4 space-y-2">
            {area.matters.map((matter) => (
              <li key={matter}>{matter}</li>
            ))}
          </ul>
        </aside>
      </section>

      <section className={`${wrap} pb-20`}>
        <h2 className={h2}>Attorneys in this area</h2>
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {attorneysIn(area.slug).map((person) => (
            <li key={person.slug}>
              <AttorneyCard person={person} />
            </li>
          ))}
        </ul>
      </section>

      <ConsultBanner />
    </>
  );
}
