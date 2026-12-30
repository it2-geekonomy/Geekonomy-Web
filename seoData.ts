import { blogSEOData } from "@/lib/blog/seoData";
import type { Metadata } from "next";

export interface SEOData {
  title: string;
  description: string;
  url: string;
  canonical: string;
  image?: string;
  twitterHandle?: string;
}

export function createPageMetadata(data: SEOData): Metadata {
  return {
    title: data.title,
    description: data.description,
    alternates: { canonical: data.canonical },
    openGraph: {
      title: data.title,
      description: data.description,
      url: data.url,
      siteName: "Geekonomy",
      type: "website",
      images: data.image ? [{ url: data.image }] : [],
    },
    twitter: {
      card: data.image ? "summary_large_image" : "summary",
      title: data.title,
      description: data.description,
      images: data.image ? [data.image] : [],
      creator: data.twitterHandle,
    },
  };
}

export function getBaseUrl(): string {
  // Check if we're on the client side
  if (typeof window !== 'undefined') {
    return window.location.origin;
  }

  return process.env.NEXT_PUBLIC_BASE_URL || 'https://thegeekonomy.com';
}

export async function getBaseUrlFromHeaders(): Promise<string> {
  try {
    // Only import headers if we're on the server
    if (typeof window === 'undefined') {
      const { headers } = await import('next/headers');
      const headersList = await headers();
      const host = headersList.get('host');
      const protocol = headersList.get('x-forwarded-proto') || 'http';

      if (host) {
        return `${protocol}://${host}`;
      }
    }
  } catch {
  }

  return getBaseUrl();
}

export function getDynamicSEOData(key: string): SEOData {
  return normalizeSeoData(key);
}

export async function getDynamicSEODataFromHeaders(key: string): Promise<SEOData> {
  return normalizeSeoData(key);
}

// Static SEO data (non-blog pages) - triggering deploy
const seoData: Record<string, SEOData> = {
  home: {
    title: "Geekonomy | Branding, Marketing & Development",
    description:
      "From branding and digital marketing to full-stack development, Geekonomy builds scalable growth systems with strategy, web development, and execution.",
    url: "https://thegeekonomy.com",
    canonical: "https://thegeekonomy.com",
    image: "https://thegeekonomy.com/assets/og-home.jpg",
    twitterHandle: "@Geekonomy",
  },

  "privacy-policy": {
    title: "Privacy Policy For Users | Geekonomy",
    description:
      "Learn how Geekonomy collects, uses, protects, and manages your personal information when you use our website and services.",
    url: "https://thegeekonomy.com/privacy-policy",
    canonical: "https://thegeekonomy.com/privacy-policy",
    image: "https://thegeekonomy.com/assets/og-home.jpg",
    twitterHandle: "@Geekonomy",
  },

  "terms-and-conditions": {
    title: "Terms & Conditions | Geekonomy",
    description:
      "Read Geekonomy’s Terms & Conditions to understand the rules, responsibilities, and terms that apply when you use our website and services.",
    url: "https://thegeekonomy.com/terms-and-conditions",
    canonical: "https://thegeekonomy.com/terms-and-conditions",
    image: "https://thegeekonomy.com/assets/og-home.jpg",
    twitterHandle: "@Geekonomy",
  },

  about: {
    title: "About Geekonomy | Strategy, Branding & Growth Systems",
    description:
      "Discover Geekonomy's journey building growth systems for businesses through integrated strategy, technology, branding, and marketing solutions.",
    url: "https://thegeekonomy.com/about",
    canonical: "https://thegeekonomy.com/about",
    image: "https://thegeekonomy.com/assets/og-home.jpg",
    twitterHandle: "@Geekonomy",
  },

  "what-we-do": {
    title: "What We Do | Branding, Web & Digital Growth Experts",
    description:
      "Discover Geekonomy's branding, web development, SEO, AI, and digital marketing services designed to help businesses scale, grow, and succeed.",
    url: "https://thegeekonomy.com/what-we-do",
    canonical: "https://thegeekonomy.com/what-we-do",
    image: "https://thegeekonomy.com/assets/og-home.jpg",
    twitterHandle: "@Geekonomy",
  },

  "how-we-work": {
    title: "How We Work | Our Process & Approach",
    description:
      "Learn about Geekonomy's approach to building brand legacies through research, design, and code, emphasizing clarity and purpose.",
    url: "https://thegeekonomy.com/how-we-work",
    canonical: "https://thegeekonomy.com/how-we-work",
    image: "https://thegeekonomy.com/assets/og-home.jpg",
    twitterHandle: "@Geekonomy",
  },

  "contact-us": {
    title: "Contact Us | Get in Touch with Geekonomy",
    description:
      "Get in touch with Geekonomy for branding, digital marketing, and development services. Let’s build scalable growth systems with clarity and execution.",
    url: "https://thegeekonomy.com/contact-us",
    canonical: "https://thegeekonomy.com/contact-us",
    image: "https://thegeekonomy.com/assets/og-home.jpg",
    twitterHandle: "@Geekonomy",
  },


  careers: {
    title: "Careers at Geekonomy | Join Our Team",
    description:
      "Join a team focused on building scalable growth systems for ambitious businesses. Explore career opportunities in branding, marketing, and development.",
    url: "https://thegeekonomy.com/careers",
    canonical: "https://thegeekonomy.com/careers",
    image: "https://thegeekonomy.com/assets/og-home.jpg",
    twitterHandle: "@Geekonomy",
  },

  blog: {
    title: "Geekonomy Insights | Web, SEO & Marketing Trends",
    description:
      "Explore expert blogs on web design, SEO, and marketing by Geekonomy. Learn digital strategies to grow your business smarter.",
    url: "https://thegeekonomy.com/blog",
    canonical: "https://thegeekonomy.com/blog",
    image: "https://thegeekonomy.com/assets/og-home.jpg",
    twitterHandle: "@Geekonomy",
  },
};

/**
 * Get all SEO data (static + blog SEO data)
 */
function getAllSEOData(): Record<string, SEOData> {
  return {
    ...seoData,
    ...(blogSEOData as Record<string, SEOData>),
  };
}

export function getStaticSEOData(key: string): SEOData | undefined {
  return Object.prototype.hasOwnProperty.call(getAllSEOData(), key)
    ? getAllSEOData()[key]
    : undefined;
}

export function getPreferredBaseUrl(): string {
  return (process.env.NEXT_PUBLIC_BASE_URL || "https://thegeekonomy.com").replace(/\/+$/, "");
}

/** Stable pathname from any absolute URL (drops duplicate slashes, bad host data in content files cannot skew canonical). */
function pathnameFromAbsoluteUrl(absoluteUrl: string): string {
  const pathname = new URL(absoluteUrl).pathname;
  return "/" + pathname.split("/").filter(Boolean).join("/");
}

const BLOG_POST_SEO_PREFIX = "blog/";

function slugFromBlogPostSeoKey(key: string): string | null {
  if (!key.startsWith(BLOG_POST_SEO_PREFIX)) return null;
  const slug = key.slice(BLOG_POST_SEO_PREFIX.length);
  if (!slug || slug.includes("/")) return null;
  return slug;
}

/** Canonical URL for a blog post — use anywhere you need the definitive production URL. */
export function getBlogPostCanonicalUrl(slug: string): string {
  const path = "/" + ["blog", slug].join("/");
  return `${getPreferredBaseUrl()}${path}`;
}

function normalizeSeoData(key: string): SEOData {
  const productionBaseUrl = getPreferredBaseUrl();
  const data = getStaticSEOData(key);
  if (!data) {
    throw new Error(`Missing SEO data for "${key}".`);
  }

  const postSlug = slugFromBlogPostSeoKey(key);
  if (postSlug) {
    const path = "/" + ["blog", postSlug].join("/");
    return {
      ...data,
      url: `${productionBaseUrl}${path}`,
      canonical: `${productionBaseUrl}${path}`,
    };
  }

  try {
    const urlPath = pathnameFromAbsoluteUrl(data.url);
    const canonicalPath = pathnameFromAbsoluteUrl(data.canonical);

    return {
      ...data,
      url: `${productionBaseUrl}${urlPath}`,
      canonical: `${productionBaseUrl}${canonicalPath}`,
    };
  } catch (error) {
    console.warn(`Failed to normalise SEO data for "${key}", using defaults.`, error);
    return data;
  }
}
