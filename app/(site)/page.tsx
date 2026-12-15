import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ProjectCover } from "@/components/projects/ProjectCard";
import { ContactCta, serviceIcons } from "@/components/sections/HomeSections";
import { Runway } from "@/components/sections/Runway";
import { ButtonLink } from "@/components/ui/Button";
import { num, Section } from "@/components/ui/Section";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { site } from "@/data/site";
import { skills } from "@/data/skills";
import { getPosts } from "@/lib/blog";

export default function HomePage() {
  const shown = projects.filter((p) => p.screenshots.length > 0);
  const items = shown.map((p) => ({ slug: p.slug, name: p.name, tagline: p.tagline, category: p.categories[0], stack: p.stack.slice(0, 4) }));
  const covers = shown.map((p, i) => <ProjectCover key={p.slug} project={p} priority={i < 3} sizes="(min-width: 1024px) 576px, 352px" />);
  const post = getPosts().find((p) => !p.draft);

  return (
    <>
      <Runway items={items} covers={covers}>
        <p className="font-mono text-xs text-muted">{site.availability}</p>
        <h1 className="mt-3 text-3xl font-semibold leading-[1.1] tracking-tight sm:text-4xl">
          Building Practical Software. <span className="text-muted">Creating Digital Solutions.</span>
        </h1>
        <div className="mt-5 flex flex-wrap gap-3">
          <ButtonLink href="/projects">View My Work</ButtonLink>
          <ButtonLink href="/contact" variant="secondary">
            Let&apos;s Work Together
          </ButtonLink>
        </div>
        <div className="-ml-3 mt-2">
          <SocialLinks />
        </div>
      </Runway>

      <Section label="Services" title="What I can do for you" intro={site.bio}>
        <ul className="border-t border-line">
          {services.map((service, i) => {
            const Icon = serviceIcons[service.icon];
            return (
              <li key={service.slug} className="border-b border-line">
                <Link href={service.href ?? `/services#${service.slug}`} className="group flex items-center gap-4 py-5 sm:gap-8">
                  <span className="font-mono text-xs text-muted">{num(i)}</span>
                  <Icon className="size-5 shrink-0 text-accent" aria-hidden="true" />
                  <span className="flex-1">
                    <span className="block text-lg font-semibold tracking-tight group-hover:text-accent sm:text-2xl">{service.title}</span>
                    <span className="block text-sm text-muted">{service.summary}</span>
                  </span>
                  <ArrowRight className="size-4 shrink-0 text-muted" aria-hidden="true" />
                </Link>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section label="Technology" title="The tools I build with">
        <dl className="border-t border-line">
          {skills.map((g) => (
            <div key={g.category} className="grid gap-2 border-b border-line py-4 sm:grid-cols-[12rem_1fr]">
              <dt className="font-mono text-xs uppercase tracking-widest text-muted">{g.category}</dt>
              <dd>{g.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </Section>

      {post && (
        <Section label="Latest from the blog">
          <Link href={`/blog/${post.slug}`} className="group block">
            <h2 className="text-2xl font-semibold tracking-tight group-hover:text-accent sm:text-3xl">{post.title}</h2>
            <p className="mt-3 max-w-2xl text-muted">{post.excerpt}</p>
            <span className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-medium underline underline-offset-4">
              Read the article <ArrowRight className="size-4" aria-hidden="true" />
            </span>
          </Link>
        </Section>
      )}

      <ContactCta />
    </>
  );
}
