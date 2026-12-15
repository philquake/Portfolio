import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import { ContactForm } from "@/components/forms/ContactForm";
import { serviceIcons } from "@/components/sections/HomeSections";
import { ButtonLink } from "@/components/ui/Button";
import { num, PageHeader, Section } from "@/components/ui/Section";
import { process, services } from "@/data/services";
import { cn, container } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Business websites, local business booking and order forms, custom web applications, backend and API development, Flutter mobile apps, automation and AI integration, and online IT and CAPE Computer Science tutoring.",
  alternates: { canonical: "/services" },
};

const Bullets = ({ title, items }: { title: string; items: string[] }) => (
  <div>
    <h3 className="font-mono text-xs uppercase tracking-widest text-accent">{title}</h3>
    <ul className="mt-3 space-y-2 text-sm text-muted">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  </div>
);

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        label="Services"
        title="Websites, applications and the systems behind them"
        intro="I work with businesses, entrepreneurs and individuals. Every project starts with a conversation about what you need, and pricing is quoted per project once the scope is clear."
      />

      <div>
        {services.map((service, i) => {
          const Icon = serviceIcons[service.icon];
          return (
            <section
              key={service.slug}
              id={service.slug}
              className="scroll-mt-16 border-b border-line py-14"
            >
              <div className={cn(container, "grid gap-8 lg:grid-cols-[20rem_1fr] lg:gap-16")}>
              <div>
                <p className="flex items-center gap-4 font-mono text-sm text-muted">
                  {num(i)} <Icon className="size-5 text-accent" aria-hidden="true" />
                </p>
                <h2 className="mt-4 text-2xl font-semibold tracking-tight">{service.title}</h2>
                <p className="mt-3 text-muted">{service.description}</p>
                <ButtonLink href={service.href ?? "#inquiry"} variant="secondary" className="mt-6">
                  {service.href ? "See lesson details" : "Ask about this"} <ArrowRight className="size-4" aria-hidden="true" />
                </ButtonLink>
              </div>
              <div className="grid gap-8 sm:grid-cols-3">
                <Bullets title="Includes" items={service.includes} />
                <Bullets title="Useful for" items={service.applications} />
                <Bullets title="You receive" items={service.deliverables} />
              </div>
              </div>
            </section>
          );
        })}
      </div>

      <Section label="Process" title="How I Work">
        <ol className="grid gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {process.map((step, i) => (
            <li key={step.title} className="bg-bg p-6">
              <p className="font-mono text-2xl text-accent">{num(i)}</p>
              <h3 className="mt-3 font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="inquiry" label="Project inquiry" title="Have a Project in Mind?" intro="Tell me what you want to build. A few sentences about the goal, who it is for and any deadline is enough to start the conversation.">
        <div className="max-w-3xl">
          <ContactForm variant="inquiry" />
        </div>
      </Section>
    </>
  );
}
