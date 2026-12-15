"use client";

import { useState } from "react";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { cn } from "@/lib/utils";
import type { Project, ProjectCategory } from "@/types";

const ALL = "All Projects";

export function ProjectFilter({ projects, categories }: { projects: Project[]; categories: ProjectCategory[] }) {
  const [active, setActive] = useState<string>(ALL);
  const shown = active === ALL ? projects : projects.filter((p) => p.categories.includes(active as ProjectCategory));

  return (
    <>
      <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-x-8 border-b border-line">
        {[ALL, ...categories].map((category) => (
          <button
            key={category}
            type="button"
            aria-pressed={active === category}
            onClick={() => setActive(category)}
            className={cn(
              "-mb-px min-h-11 border-b-2 font-mono text-xs uppercase tracking-widest transition-colors",
              active === category ? "border-accent text-fg" : "border-transparent text-muted hover:text-fg",
            )}
          >
            {category}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="mt-6 text-sm text-muted">
        Showing {shown.length} {shown.length === 1 ? "project" : "projects"}
      </p>
      <div className="mt-8 grid gap-x-10 gap-y-16 md:grid-cols-2 xl:grid-cols-3">
        {shown.map((project, i) => (
          <ProjectCard key={project.slug} project={project} index={i} />
        ))}
      </div>
    </>
  );
}
