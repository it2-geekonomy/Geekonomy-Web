import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";
import {
  Search,
  MapPin,
  Settings,
  FileText,
  Link,
  StickyNote,
  ALargeSmall,
} from "lucide-react";

export const Items = [
  {
    icon: MapPin,
    title: "Local SEO",
    desc: [
      "Boost ranked references for your Frederick-based business locally and on Google Maps."
    ]
  },
  {
    icon: StickyNote,
    title: "On-Page SEO",
    desc: [
      "Optimize service pages, headings, metadata, internal links and search intent."
    ]
  },
  {
    icon: Settings,
    title: "Technical SEO",
    desc: [
      "Be concerned about crawlability, indexing, site speed and performance on mobile, URL structure…"
    ]
  },
  {
    icon: ALargeSmall,
    title: "Keyword Research",
    desc: [
      "Come up with a list of lucrative commercial, local and long tail keywords."
    ]
  },
  {
    icon: FileText,
    title: "Content SEO",
    desc: [
      "Create valuable content that enhances topical authority and bolsters key service pages."
    ]
  },
  {
    icon: Link,
    title: "Link Building",
    desc: [
      "Acquire backlinks that are relevant and of good quality. They will improve your site‘s authority."
    ]
  },
  {
    icon: Search,
    title: "Google Business Profile Optimization",
    desc: [
      "Enhance your local visibility and increase chances to rank for local searches."
    ]
  }
];

export const servicesContent = {
  label: "SEO Services",
  heading: "SEO Services for Frederick Businesses",
  intro: [
    "This is just the beginning of what your SEO plan must involve. Geekonomy tends to encompass the basic index building blocks that will assist in boosting business exposure and bringing customers to your door step."
  ],
  cta: {
    "title": "Not sure where to start?",
    "description": "We help Frederick, Maryland businesses improve search visibility, attract the right customers, and grow with a tailored SEO strategy.",
    "buttonText": "Get a Free Plan"
  },
  card: Items
} satisfies IconCardLayout;
