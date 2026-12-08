import type { Metadata } from "next";
import Link from "next/link";
import { articles, firm } from "@/data/demos/law";
import { ConsultBanner, PageHead, serif, wrap } from "../ui";

export const metadata: Metadata = { title: "Insights" };

export default function Insights() {
  return (
    <>
      <PageHead label="Insights" title="General guidance" intro="Sample articles written for this demonstration. They are not legal advice." />
      <ul className={`${wrap} divide-y divide-[#e3e7ee] py-10`}>
        {articles.map((article) => (
          <li key={article.slug} className="py-7">
            <p className="text-sm text-[#4b5563]">{article.area}</p>
            <h2 className={`${serif} mt-2 text-2xl font-semibold`}>
              <Link href={`${firm.base}/insights/${article.slug}`} className="inline-block py-2 hover:underline">
                {article.title}
              </Link>
            </h2>
            <p className="mt-2 text-[#4b5563]">{article.summary}</p>
          </li>
        ))}
      </ul>
      <ConsultBanner />
    </>
  );
}
