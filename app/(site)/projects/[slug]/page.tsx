import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import DepthCarousel from "@/components/ui/DepthCarousel";
import { ProjectCover } from "@/components/projects/ProjectCard";
import { ContactCta } from "@/components/sections/HomeSections";
import { ButtonLink } from "@/components/ui/Button";
import { GitHubIcon } from "@/components/ui/icons";
import { Label, num, Split, Tag } from "@/components/ui/Section";
import { getProject, projects } from "@/data/projects";
import { cn, container } from "@/lib/utils";

export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return {
    title: `${project.name}: ${project.tagline}`,
    description: project.description,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: { images: project.screenshots[0] && project.device === "desktop" ? [project.screenshots[0].src] : undefined },
  };
}

const arrow = "inline-flex size-11 items-center justify-center rounded-md border border-line hover:border-accent";

const Block = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="grid gap-4 border-t border-line py-10 md:grid-cols-[14rem_1fr] md:gap-10 lg:grid-cols-[20rem_1fr] lg:gap-16">
    <h2 className="font-mono text-xs uppercase tracking-widest text-accent">{title}</h2>
    <div className="max-w-2xl text-muted">{children}</div>
  </section>
);

const List = ({ items }: { items: string[] }) => (
  <ul className="space-y-2">
    {items.map((item) => (
      <li key={item} className="flex gap-3">
        <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
        {item}
      </li>
    ))}
  </ul>
);

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  const cs = project.caseStudy;
  const phone = project.device === "phone";

  const at = projects.findIndex((p) => p.slug === project.slug);
  const prev = projects[(at - 1 + projects.length) % projects.length];
  const next = projects[(at + 1) % projects.length];

  return (
    <>
      <article>
        <Split
          railFirst
          rail={
            <div className="rise flex h-full flex-col justify-center gap-4">
              <Link href="/projects" className="inline-flex min-h-11 items-center gap-2 self-start text-sm text-muted hover:text-fg">
                <ArrowLeft className="size-4" aria-hidden="true" /> All projects
              </Link>
              <Label>{project.categories.join(" · ")}</Label>
              <h1 className="text-4xl font-semibold tracking-tight">{project.name}</h1>
              <p className="text-lg text-muted">{project.tagline}</p>
              <p className="border-y border-line py-3 text-sm">
                <span className="text-muted">Status:</span> {project.status}
              </p>
              <p className="font-mono text-xs text-muted">{project.stack.join(" · ")}</p>
              {(project.liveUrl || project.sourceUrl) && (
                <div className="flex flex-wrap gap-3">
                  {project.liveUrl && (
                    <ButtonLink href={project.liveUrl}>
                      View live demonstration <ExternalLink className="size-4" aria-hidden="true" />
                    </ButtonLink>
                  )}
                  {project.sourceUrl && (
                    <ButtonLink href={project.sourceUrl} variant="secondary">
                      <GitHubIcon className="size-4" /> View source
                    </ButtonLink>
                  )}
                </div>
              )}
              <nav aria-label="Other projects" className="mt-2 flex gap-2">
                <Link href={`/projects/${prev.slug}`} aria-label={`Previous project: ${prev.name}`} className={arrow}>
                  <ArrowLeft className="size-4" aria-hidden="true" />
                </Link>
                <Link href={`/projects/${next.slug}`} aria-label={`Next project: ${next.name}`} className={arrow}>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
                <span className="ml-auto self-center font-mono text-sm text-muted">
                  {num(at)} / {num(projects.length - 1)}
                </span>
              </nav>
            </div>
          }
        >
          <div className="mx-auto max-w-3xl">
            <ProjectCover project={project} priority />
          </div>
          <p className="mx-auto mt-8 max-w-3xl text-lg text-muted">{project.description}</p>
        </Split>

        <div className={cn(container, "[&>section:first-child]:border-t-0")}>
          <Block title="Overview">{cs.overview}</Block>
          <Block title="Problem or opportunity">{cs.problem}</Block>
          <Block title="Objectives">
            <List items={cs.objectives} />
          </Block>
          <Block title="Solution">{cs.solution}</Block>
          <Block title="Technical architecture">
            <List items={cs.architecture} />
          </Block>
          <Block title="Technologies used">
            <ul className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <li key={tech}>
                  <Tag>{tech}</Tag>
                </li>
              ))}
            </ul>
          </Block>
          <Block title="Key features">
            <List items={cs.features} />
          </Block>
          <Block title="Challenges and solutions">
            <dl className="space-y-6">
              {cs.challenges.map(({ challenge, solution }) => (
                <div key={challenge}>
                  <dt className="font-medium text-fg">{challenge}</dt>
                  <dd className="mt-1">{solution}</dd>
                </div>
              ))}
            </dl>
          </Block>
          <Block title="Lessons learned">
            <List items={cs.lessons} />
          </Block>

        {project.screenshots.length > 0 && (
          <section className="border-t border-line py-10">
            <h2 className="font-mono text-xs uppercase tracking-widest text-accent">Screenshots</h2>
            <div className={cn("mt-8 overflow-hidden rounded-md border border-line bg-gradient-to-b from-bg to-surface", phone ? "h-[480px]" : "h-[440px]")}>
              <DepthCarousel
                label={`${project.name} screenshots`}
                items={project.screenshots.map((s) => ({ image: s.src, alt: s.alt }))}
                cardWidth={phone ? 200 : 520}
                cardHeight={phone ? 400 : 325}
                radius={10}
                spread={phone ? 70 : 90}
                depth={200}
                tilt={20}
                visibleCards={3}
                blur={4}
                loop
              />
            </div>
          </section>
        )}
        </div>
      </article>
      <ContactCta />
    </>
  );
}
