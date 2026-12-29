import type { LucideIcon } from "lucide-react";

/* ---------- Hero ---------- */
export interface HeroStat {
  value: string;
  label: string;
}

export interface HeroContent {
  label: string;
  headingMain: string;
  headingHighlight: string;
  paragraphs: string[]; // use **double asterisks** for bold
  buttonText: string;
  image: string;
  imageAlt: string;
  aspect?: string;
  stats: HeroStat[];
  bannerText: string;
  keywords: string[];
  updatedDateSlug: string;
}

export interface HeroProps {
  content: HeroContent;
}


/* ---------- CTA ---------- */
export interface CTAContent {
  heading: string;
  paragraphs: string[];
  buttonText: string;
  secondaryButtonText?: string;
}

export interface CTAProps {
  content: CTAContent;
}


/* ---------- CTA button ---------- */
export interface CTAButtonProps {
  text: string;
  href?: string;
}


/* ---------- FAQ ---------- */
export interface FAQItem {
  q: string;
  a: string[];
}

export interface FAQContent {
  label: string;
  heading: string;
  intro?: string[];
  faqs: FAQItem[];
}

export interface FAQProps {
  content: FAQContent;
}


/* ---------- Icon cards ---------- */
export interface CardContent {
  icon: LucideIcon;
  title: string;
  desc: string | string[];
}

export interface CTACard {
  title: string;
  description: string | string[];
  buttonText: string;
}

export interface IconCardLayout {
  label: string;
  heading: string;
  subheading?: string;
  intro?: string[];
  flow?: string[];
  flowLabel?: string;
  card: CardContent[];
  detailCards?: { title: string; desc: string | string[] }[];
  tagPanel?: { heading: string; tags: string[] };
  bottom?: string[];
  bottomHeading?: string;
  cta?: CTACard;
}

export interface SectionProps {
  content: IconCardLayout;
}


/* ---------- Image card ---------- */
export interface CardItem {
  image: string;
  title: string;
  desc: string | string[];
}

export interface ImageCardContent {
  label: string;
  heading: string;
  intro: string[];
  bottom?: string[];
  items: CardItem[];
  columns?: 2 | 3 | 4;
  hideHeader?: boolean;
  flow?: string[];
  cta?: CTACard;
}

export const gridCols = {
  2: "grid-cols-1 md:grid-cols-2 ",
  3: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
  4: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
} as const;

export interface ImageCardProps {
  content: ImageCardContent;
}


/* ---------- Image content ---------- */
export interface ImageContentList {
  label: string;
  heading: string;
  intro: string[];
  subheading?: string;
  subintro?: string[];
  bulletIntro?: string;
  bullets?: string[];
  cards?: CardContent[];
  flow?: string[];
  flowLabel?: string;
  bottom?: string[];
  image: string;
  imageAlt: string;
}

export interface ImageContentProps {
  content: ImageContentList;
}


/* ---------- Serving Nearby ---------- */
export interface ServingNearbyContent {
  label: string;
  heading: string;
  intro: string[];
  image: string;
  imageAlt: string;
  areasIntro?: string;
  areas: string[];
  detailCards?: { title: string; desc: string | string[] }[];
  subheading?: string;
  bottom?: string[];
}

export interface ServingNearbyProps {
  content: ServingNearbyContent;
}

/* ---------- Step cards ---------- */
export interface ProcessStep {
  n: string | number;
  title: string;
  desc: string[];
}

export interface OurProcessContent {
  label: string;
  heading: string;
  intro: string[];
  bottom?: string[];
  flow?: string[];
  flowHeading?: string;
  flowIntro?: string;
  subheading?: string;
  subintro?: string[];
  steps: ProcessStep[];
}

export interface OurProcessProps {
  content: OurProcessContent;
}


/* ---------- Text content ---------- */
export interface TextSectionGroup {
  heading: string;
  items: string[];
}

export interface TextSectionContent {
  label: string;
  heading: string;
  paragraphs: string[];
  subheading?: string;
  groups?: TextSectionGroup[];
  bottom?: string[];
  flow?: string[];
}

export interface TextSectionProps {
  content: TextSectionContent;
}

/* ---------- Comparison table ---------- */
export interface ComparisonContent {
  label: string;
  heading: string;
  intro: string[];
  columns: { key: string; label: string; highlight?: boolean }[];
  rows: Record<string, string>[];
  bottom?: string[];
}
