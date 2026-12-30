import { notFound } from "next/navigation";
import { caseStudies } from "@/lib/caseStudies";
import CaseStudyLayout from "@/components/case-studies/CaseStudyLayout";
import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildCaseStudyPageJsonLd } from "@/lib/schema/caseStudyPage";

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}): Promise<Metadata> {
  const { category, slug } = await params;

  const post = caseStudies.find(
    (c) => c.slug.toLowerCase() === slug.toLowerCase()
  );

  if (!post) {
    notFound();
  }

  const requestedCategory = category.toLowerCase();
  const hasCategory = post.category
    .map(slugify)
    .some((cat) => cat === requestedCategory);
  if (!hasCategory) notFound();

  // Always use the first category for canonical URL to avoid duplicate content issues
  const canonicalCategory = slugify(post.category[0] || "case-study");
  // Canonical URL should always point to the first category, regardless of which URL is accessed
  const canonicalUrl = `/case-studies/${canonicalCategory}/${post.slug}`;
  // Current URL for OpenGraph (can be the requested one)
  const currentUrl = `/case-studies/${hasCategory ? requestedCategory : canonicalCategory}/${post.slug}`;

  return {
    title: `${post.title} - Case Study | Geekonomy`,
    description:
      post.subtitle ||
      `Explore our ${post.title} case study showcasing our expertise in ${post.category.join(", ")}.`,
    keywords: post.category.join(", "),
    robots: {
      index: true,
      follow: true,
    },
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${post.title} - Case Study | Geekonomy`,
      description:
        post.subtitle ||
        `Explore our ${post.title} case study showcasing our expertise in ${post.category.join(", ")}.`,
      url: currentUrl,
      siteName: "Geekonomy",
      type: "article",
      images: post.image ? [{ url: post.image }] : [],
    },
    twitter: {
      card: "summary_large_image",
      title: `${post.title} - Case Study | Geekonomy`,
      description:
        post.subtitle ||
        `Explore our ${post.title} case study showcasing our expertise in ${post.category.join(", ")}.`,
      images: post.image ? [post.image] : [],
    },
  };
}

export async function generateStaticParams() {
  return caseStudies.flatMap((caseStudy) =>
    (caseStudy.category && caseStudy.category.length > 0
      ? caseStudy.category
      : ["case-study"]) // fallback category
      .map((cat) => ({ category: slugify(cat), slug: caseStudy.slug }))
  );
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { category, slug } = await params;

  const post = caseStudies.find(
    (c) => c.slug.toLowerCase() === slug.toLowerCase()
  );

  if (!post || !post.category.map(slugify).includes(category.toLowerCase())) notFound();

  const canonicalCategory = slugify(post.category[0] || "case-study");

  return (
    <main className="bg-black text-white">
      <JsonLd data={buildCaseStudyPageJsonLd(post, canonicalCategory)} />
      <CaseStudyLayout post={post} />
    </main>
  );
}


