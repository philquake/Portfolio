import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { company, getBuild, projects } from "@/data/demos/construction";
import { display, PageHead, QuoteBanner, wrap } from "../../ui";

export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/demos/bluestone-build/projects/[slug]">): Promise<Metadata> {
  const project = getBuild((await params).slug);
  return project ? { title: project.name, description: project.summary } : {};
}

export default async function Project({ params }: PageProps<"/demos/bluestone-build/projects/[slug]">) {
  const project = getBuild((await params).slug);
  if (!project) notFound();

  return (
    <>
      <PageHead title={project.name} intro={project.summary} />
      <section className={`${wrap} grid gap-10 py-16 lg:grid-cols-[1fr_18rem]`}>
        <div className="relative aspect-[3/2]">
          <Image src={project.cover} alt={project.alt} fill preload sizes="(min-width: 1024px) 66vw, 100vw" className="object-cover" />
        </div>
        <aside className="h-fit border-t-4 border-[#f4d412] bg-[#f3f5f8] p-6">
          <dl className="space-y-4">
            <div>
              <dt className="text-sm text-[#4b5563]">Type</dt>
              <dd className="font-semibold">{project.category}</dd>
            </div>
            <div>
              <dt className="text-sm text-[#4b5563]">Parish</dt>
              <dd className="font-semibold">{project.parish}</dd>
            </div>
            <div>
              <dt className="text-sm text-[#4b5563]">Scope</dt>
              {project.scope.map((item) => (
                <dd key={item} className="font-semibold">
                  {item}
                </dd>
              ))}
            </div>
          </dl>
          <p className="mt-5 text-sm text-[#4b5563]">A sample project with a stock photo, not work that was carried out.</p>
          <Link href={`${company.base}/projects`} className={`${display} mt-3 inline-flex min-h-11 items-center text-lg text-[#0b1f38] underline`}>
            All projects
          </Link>
        </aside>
      </section>
      <QuoteBanner />
    </>
  );
}
