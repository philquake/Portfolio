import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/ui/Section";
import { getPost, getPosts } from "@/lib/blog";
import { cn, container } from "@/lib/utils";

export const generateStaticParams = () => getPosts().map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    robots: post.draft ? { index: false } : undefined, // drafts stay out of search results
    openGraph: { type: "article", images: post.cover ? [post.cover] : undefined },
  };
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  return (
    <article>
      <PageHeader label={post.category} title={post.title}>
        <Link href="/blog" className="mb-8 inline-flex min-h-11 items-center gap-2 text-sm text-muted hover:text-fg">
          <ArrowLeft className="size-4" aria-hidden="true" /> All articles
        </Link>
      </PageHeader>
      <div className="border-b border-line py-12">
        <div className={cn(container, "grid gap-10 lg:grid-cols-[20rem_1fr] lg:gap-16")}>
          <p className="font-mono text-xs uppercase tracking-widest text-muted">
            {post.draft ? "Draft" : post.date} · {post.readingTime}
          </p>
          <div className="min-w-0 max-w-3xl">
            {post.cover && <Image src={post.cover} alt="" width={1200} height={630} className="mb-10 h-auto w-full rounded-md border border-line" />}
            {/* Article HTML comes from our own Markdown files in content/blog, not from visitors. */}
            <div className="prose" dangerouslySetInnerHTML={{ __html: post.html }} />
          </div>
        </div>
      </div>
    </article>
  );
}
