import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { articles, getArticle } from "@/data/demos/law";
import { ConsultBanner, PageHead, wrap } from "../../ui";

export const generateStaticParams = () => articles.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/demos/calder-vaughn-reid/insights/[slug]">): Promise<Metadata> {
  const article = getArticle((await params).slug);
  return article ? { title: article.title, description: article.summary } : {};
}

export default async function Article({ params }: PageProps<"/demos/calder-vaughn-reid/insights/[slug]">) {
  const article = getArticle((await params).slug);
  if (!article) notFound();

  return (
    <>
      <PageHead label={article.area} title={article.title} intro={article.summary} />
      <article className={`${wrap} py-14`}>
        <div className="max-w-2xl space-y-5 text-lg text-[#374151]">
          {article.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p className="border-t border-[#e3e7ee] pt-5 text-sm text-[#4b5563]">
            Sample article for a demonstration website. It is not legal advice.
          </p>
        </div>
      </article>
      <ConsultBanner />
    </>
  );
}
