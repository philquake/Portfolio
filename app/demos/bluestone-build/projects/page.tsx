import type { Metadata } from "next";
import { CssFilter } from "@/components/demos/CssFilter";
import { categories, projects } from "@/data/demos/construction";
import { PageHead, ProjectTile, QuoteBanner, wrap } from "../ui";

export const metadata: Metadata = { title: "Projects" };

export default function Projects() {
  return (
    <>
      <PageHead title="Projects" intro="Sample projects for this demonstration, shown with stock photography." />
      <section className={`${wrap} py-10`}>
        <CssFilter
          id="category"
          label="Filter projects by type"
          options={categories.map((c) => [c, c] as const)}
          barClass="flex flex-wrap gap-x-7 border-b border-[#e2e8f0] text-sm font-bold uppercase tracking-wide text-[#334155]"
        >
          <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <li key={project.slug} data-group={project.category}>
                <ProjectTile project={project} heading="h2" />
              </li>
            ))}
          </ul>
        </CssFilter>
      </section>
      <QuoteBanner />
    </>
  );
}
