import type { Metadata } from "next";
import { faqs } from "@/data/demos/construction";
import { PageHead, QuoteBanner, wrap } from "../ui";

export const metadata: Metadata = { title: "FAQ" };

export default function Faq() {
  return (
    <>
      <PageHead title="Common questions" intro="Answers written for this demonstration." />
      <section className={`${wrap} py-16`}>
        <div className="max-w-3xl divide-y divide-[#e2e8f0] border-y border-[#e2e8f0]">
          {faqs.map(([question, answer]) => (
            <details key={question}>
              <summary className="cursor-pointer py-4 text-lg font-semibold text-[#334155]">{question}</summary>
              <p className="pb-5 text-[#4b5563]">{answer}</p>
            </details>
          ))}
        </div>
      </section>
      <QuoteBanner />
    </>
  );
}
