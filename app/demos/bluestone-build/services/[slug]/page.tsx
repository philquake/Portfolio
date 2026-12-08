import { Check } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { company, getService, services, stages } from "@/data/demos/construction";
import { button, display, h2, PageHead, QuoteBanner, wrap } from "../../ui";

export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/demos/bluestone-build/services/[slug]">): Promise<Metadata> {
  const service = getService((await params).slug);
  return service ? { title: service.name, description: service.summary } : {};
}

export default async function Service({ params }: PageProps<"/demos/bluestone-build/services/[slug]">) {
  const service = getService((await params).slug);
  if (!service) notFound();

  return (
    <>
      <PageHead title={service.name} intro={service.summary} />
      <section className={`${wrap} grid gap-12 py-16 lg:grid-cols-2`}>
        <div>
          <p className="text-lg text-[#374151]">{service.intro}</p>
          <h2 className={`${display} mt-8 text-2xl text-[#334155]`}>What is included</h2>
          <ul className="mt-4 space-y-3">
            {service.scope.map((item) => (
              <li key={item} className="flex items-center gap-3">
                <Check className="size-5 text-[#c2410c]" aria-hidden="true" /> {item}
              </li>
            ))}
          </ul>
          <Link href={`${company.base}/quote`} className={`${button} mt-8`}>
            Ask about {service.name.toLowerCase()}
          </Link>
        </div>
        <div className="relative aspect-[4/3]">
          <Image src={service.image} alt={service.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </div>
      </section>

      <section className="bg-[#f1f5f9] py-16">
        <div className={wrap}>
          <h2 className={h2}>How a job runs</h2>
          <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {stages.map(([title, text], i) => (
              <li key={title}>
                <p className={`${display} text-4xl text-[#6b7280]`}>{i + 1}</p>
                <h3 className="mt-2 font-bold text-[#334155]">{title}</h3>
                <p className="mt-1 text-[#4b5563]">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <QuoteBanner />
    </>
  );
}
