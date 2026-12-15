import type { Metadata } from "next";
import Link from "next/link";
import { num, PageHeader, Section } from "@/components/ui/Section";
import { getPosts } from "@/lib/blog";
import { cn, container } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Blog",
  description: "Notes on software development, Python and backend work, Flutter, AI and automation, and lessons from building projects.",
  alternates: { canonical: "/blog" },
};

const blogCategories = [
  "Software Development",
  "Python and Backend Development",
  "Flutter and Mobile Development",
  "AI and Automation",
  "Project Development",
  "Lessons Learned",
];

export default function BlogPage() {
  const posts = getPosts();
  return (
    <>
      <PageHeader
        label="Blog"
        title="Notes from building software"
        intro="Technical write-ups and lessons learned from the projects I work on."
      />
      <Section label="Topics">
        <ul aria-label="Topics" className="flex flex-wrap gap-x-8 gap-y-3 font-mono text-xs uppercase tracking-widest text-muted">
          {blogCategories.map((category) => (
            <li key={category}>{category}</li>
          ))}
        </ul>
      </Section>
      <ul>
        {posts.map((post, i) => (
          <li key={post.slug} className="border-b border-line py-10">
            <article className={cn(container, "grid gap-3 lg:grid-cols-[20rem_1fr] lg:gap-16")}>
              <p className="font-mono text-xs uppercase tracking-widest text-muted">
                <span className="mb-2 block text-2xl">{num(i)}</span>
                <span className="text-accent">{post.category}</span>
                <br />
                {post.draft ? "Draft" : post.date} · {post.readingTime}
              </p>
              <div>
                <h2 className="max-w-3xl text-2xl font-semibold tracking-tight sm:text-3xl">
                  <Link href={`/blog/${post.slug}`} className="hover:text-accent">
                    {post.title}
                  </Link>
                </h2>
                <p className="mt-3 max-w-2xl text-muted">{post.excerpt}</p>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </>
  );
}
