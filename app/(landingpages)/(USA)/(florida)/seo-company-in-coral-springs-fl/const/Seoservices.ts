import {
  MapPin,
  Settings,
  FileText,
  Link,
  StickyNote,
  Brain,
} from "lucide-react";

export const Items = [
  {
    icon: MapPin,
    title: "Local SEO",
    desc: [
      "Enhance your local search rankings and appear on Google Maps using techniques to improve your Google Business Profile and target locally using local landing pages, citations, and other local marketing techniques."
    ]
  },
  {
    icon: StickyNote,
    title: "On-Page SEO",
    desc: [
      "We optimize important pages within, search intent, keyword relevance, headings, internal link strategy, meta data and clean content that helps search engines as well as customers to understand your offerings."
    ]
  },
  {
    icon: Settings,
    title: "Technical SEO",
    desc: [
      "A well-implemented website provides search engines with a solid foundation to crawl, index and rank your pages. We handle problems related to site structure, mobile usability, page speed, redirects, canonicalization and structured data."
    ]
  },
  {
    icon: FileText,
    title: "SEO Content",
    desc: [
      "Developing and implementing effective, service-oriented content that will deliver the answers your customers have been seeking, support your core pages, and develop topical relevance for the products and services you want to be seen for."
    ]
  },
  {
    icon: Link,
    title: "Link Building & Authority",
    desc: [
      "Quality and relevant links can add authority to your website helping it compete for valuable search terms. Our emphasis is on quality and relevance, not quantity."
    ]
  },
  {
    icon: Brain,
    title: "AI Search Optimization",
    desc: [
      "We also explore traditional search engines and results from Google. We also look at how we can understand and show your business and content as part of innovative AI-based search experiences like Google AI Overviews and conversational search."
    ]
  }
];

export const seoServicesContent = {
  label: "SEO Services",
  heading: "SEO Services for Coral Springs Businesses",
  intro: [
    "One method will not make your SEO campaign successful. Your website, local SEO, content, technical SEO and the authority of your domain all combine to improve the barriers for potential customers to find you. We combine all of these elements into a single strategy based upon your business and objectives.",
  ],
  card: Items,
  bottom: [
    "As a Coral Springs SEO Firm, this is what we‘re trying to do: synthesize these services into a logical plan of attack, not think about SEO as an amorphous set of individual to-do items.",
  ],
} satisfies IconCardLayout;
import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";
