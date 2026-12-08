import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { attorneys, firm, getArea, getAttorney } from "@/data/demos/law";
import { button, eyebrow, Monogram, serif, wrap } from "../../ui";

export const generateStaticParams = () => attorneys.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/demos/calder-vaughn-reid/attorneys/[slug]">): Promise<Metadata> {
  const person = getAttorney((await params).slug);
  return person ? { title: person.name, description: person.bio } : {};
}

export default async function AttorneyProfile({ params }: PageProps<"/demos/calder-vaughn-reid/attorneys/[slug]">) {
  const person = getAttorney((await params).slug);
  if (!person) notFound();

  return (
    <article className={`${wrap} grid gap-12 py-16 md:grid-cols-[18rem_1fr]`}>
      <div>
        <Monogram name={person.name} className="aspect-square text-6xl" />
        <Link href={`${firm.base}/contact`} className={`${button} mt-4 w-full justify-center`}>
          Request a meeting
        </Link>
        <p className="mt-4 text-sm text-[#4b5563]">{firm.phone}</p>
      </div>
      <div className="max-w-2xl">
        <p className={eyebrow}>{person.rank}</p>
        <h1 className={`${serif} mt-3 text-4xl font-semibold sm:text-5xl`}>{person.name}</h1>
        <p className="mt-6 text-lg text-[#4b5563]">{person.bio}</p>

        <h2 className={`${serif} mt-10 text-2xl font-semibold`}>Practice areas</h2>
        <ul className="mt-4 flex flex-wrap gap-3">
          {person.areas.map((slug) => (
            <li key={slug}>
              <Link href={`${firm.base}/practice-areas/${slug}`} className="flex min-h-11 items-center border border-[#cbd2dc] px-4 text-sm transition-colors hover:bg-[#f4f6fa]">
                {getArea(slug)?.name}
              </Link>
            </li>
          ))}
        </ul>

        <p className="mt-10 border-t border-[#e3e7ee] pt-5 text-sm text-[#4b5563]">
          A fictional profile for demonstration. A real firm would list qualifications and admissions here.
        </p>
      </div>
    </article>
  );
}
