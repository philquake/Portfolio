import type { Metadata } from "next";
import { faqs } from "@/data/demos/construction";
import { PageHead, QuoteBanner, wrap } from "../ui";

export const metadata: Metadata = { title: "FAQ" };

export default function Faq() {
  return (
    <>
      <PageHead title="Common questions" intro="Answers written for this demonstration." />
      <section className={`${wrap} py-16`}>
        <div className="max-w-3xl divide-y divide-[#dde3ec] border-y border-[#dde3ec]">
          {faqs.map(([question, answer]) => (
            <details key={question} className="py-5">
              <summary className="cursor-pointer text-lg font-semibold text-[#0b1f38]">{question}</summary>
              <p className="mt-3 text-[#4b5563]">{answer}</p>
            </details>
          ))}
        </div>
      </section>
      <QuoteBanner />
    </>
  );
}
