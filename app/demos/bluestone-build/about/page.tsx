import type { Metadata } from "next";
import { reasons, stages } from "@/data/demos/construction";
import { display, h2, PageHead, QuoteBanner, wrap } from "../ui";

export const metadata: Metadata = { title: "About" };

export default function About() {
  return (
    <>
      <PageHead
        title="About us"
        intro="A sample building company that designs, builds and looks after homes and small commercial property."
        image="/images/demos/build/design.jpg"
      />
      <section className={`${wrap} py-16`}>
        <ul className="grid gap-8 md:grid-cols-3">
          {reasons.map(([title, text]) => (
            <li key={title} className="border-l-4 border-[#ea580c] pl-5">
              <h2 className={`${display} text-2xl text-[#334155]`}>{title}</h2>
              <p className="mt-2 text-[#4b5563]">{text}</p>
            </li>
          ))}
        </ul>
      </section>
      <section className="bg-[#f1f5f9] py-16">
        <div className={wrap}>
          <h2 className={h2}>From first visit to handover</h2>
          <ol className="mt-8 max-w-2xl space-y-6">
            {stages.map(([title, text], i) => (
              <li key={title} className="flex gap-5">
                <span className={`${display} w-8 text-4xl text-[#6b7280]`}>{i + 1}</span>
                <span>
                  <span className="block font-bold text-[#334155]">{title}</span>
                  <span className="block text-[#4b5563]">{text}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <QuoteBanner />
    </>
  );
}
