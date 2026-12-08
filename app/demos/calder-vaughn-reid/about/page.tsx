import type { Metadata } from "next";
import Image from "next/image";
import { firm, steps, values } from "@/data/demos/law";
import { ConsultBanner, eyebrow, h2, PageHead, serif, wrap } from "../ui";

export const metadata: Metadata = { title: "The Firm" };

export default function About() {
  return (
    <>
      <PageHead label="The firm" title="A small practice in Kingston" intro="Advice for individuals, families and growing businesses." />

      <section className={`${wrap} py-16`}>
        <ul className="grid gap-8 md:grid-cols-3">
          {values.map(([title, text]) => (
            <li key={title} className="border-t-2 border-[#b8964b] pt-5">
              <h2 className={`${serif} text-xl font-semibold`}>{title}</h2>
              <p className="mt-2 text-[#4b5563]">{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-[#f4f6fa] py-16">
        <div className={wrap}>
          <p className={eyebrow}>Working with us</p>
          <h2 className={h2}>How an engagement runs</h2>
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([title, text], i) => (
              <li key={title}>
                <p className={`${serif} text-4xl`}>{i + 1}</p>
                <h3 className="mt-3 font-semibold">{title}</h3>
                <p className="mt-1 text-[#4b5563]">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={`${wrap} grid items-center gap-10 py-16 md:grid-cols-2`}>
        <div>
          <p className={eyebrow}>Our office</p>
          <h2 className={h2}>Visit by appointment</h2>
          <p className="mt-5 text-[#4b5563]">
            {firm.address.join(", ")}. {firm.hours}.
          </p>
        </div>
        <div className="relative aspect-[3/2]">
          <Image
            src="/images/demos/law/meeting-room.jpg"
            alt="Meeting room with a round table and leather chairs"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </section>

      <ConsultBanner />
    </>
  );
}
