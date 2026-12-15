import { ArrowRight, Bot, GraduationCap, Globe, LayoutDashboard, Server, Smartphone, Store } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/data/site";
import { Label } from "@/components/ui/Section";
import type { Service } from "@/types";

export const serviceIcons: Record<Service["icon"], typeof Globe> = {
  globe: Globe,
  layout: LayoutDashboard,
  server: Server,
  phone: Smartphone,
  bot: Bot,
  book: GraduationCap,
  store: Store,
};

export function ContactCta() {
  return (
    <section className="grid border-b border-line lg:grid-cols-[1fr_22rem]">
      <div className="bg-gradient-to-b from-bg to-surface px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <Label>Contact</Label>
        <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-tight sm:text-5xl">Have a Project in Mind?</h2>
        <p className="mt-5 max-w-xl text-lg text-muted">
          I am open to project inquiries, freelance work and professional connections. Tell me what you are trying to
          build.
        </p>
      </div>
      <div className="flex flex-col justify-center gap-3 border-line bg-surface px-5 py-10 max-lg:border-t sm:px-8 lg:border-l">
        <ButtonLink href="/contact">
          Get in touch <ArrowRight className="size-4" aria-hidden="true" />
        </ButtonLink>
        {site.email && (
          <ButtonLink href={`mailto:${site.email}`} variant="secondary" className="break-all">
            {site.email}
          </ButtonLink>
        )}
      </div>
    </section>
  );
}
