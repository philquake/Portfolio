import type { Metadata } from "next";
import { ContactForm } from "@/components/forms/ContactForm";
import { PageHeader, Section } from "@/components/ui/Section";
import { tutoring } from "@/data/services";

export const metadata: Metadata = {
  title: "Tutoring",
  description: "Online IT and CAPE Computer Science tutoring: one-on-one and small-group lessons for students and adults.",
  alternates: { canonical: "/tutoring" },
};

const List = ({ title, items }: { title: string; items: string[] }) => (
  <div>
    <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
    <ul className="mt-4 space-y-3 text-muted">
      {items.map((item) => (
        <li key={item} className="flex gap-3 border-t border-line pt-3">
          <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  </div>
);

export default function TutoringPage() {
  return (
    <>
      <PageHeader
        label="Tutoring"
        title="Learn IT. Ace CAPE."
        intro="One-on-one and small-group online lessons for students and adults, with clear explanations, worked examples and hands-on help with the projects you are marked on."
      />

      <Section label="What we cover">
        <div className="grid gap-12 md:grid-cols-2">
          <List title="IT tutoring" items={tutoring.it} />
          <List title="CAPE Computer Science" items={tutoring.cape} />
        </div>
      </Section>

      <Section id="enquiry" label="Tutoring enquiry" title="Ask about lessons" intro="Tell me what you are studying and what you want to get better at. Beginners are welcome, and lessons are online.">
        <div className="max-w-3xl">
          <ContactForm variant="tutoring" />
        </div>
      </Section>
    </>
  );
}
