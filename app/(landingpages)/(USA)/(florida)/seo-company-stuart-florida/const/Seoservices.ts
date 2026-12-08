import {
  MapPin,
  FileCode,
  Cpu,
  Search,
  BookOpen,
  BadgeCheck,
  Link,
  ClipboardList,
} from "lucide-react";
import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";

export const Items = [
  {
    icon: MapPin,
    title: "Local SEO",
    desc: [
      "We are able to help improve your local search traffic so that when people search online for products or services your business offers they are able to find you more easily."
    ]
  },
  {
    icon: FileCode,
    title: "On-Page SEO",
    desc: [
      "We enhance title tags, headings, content hierarchy, internal linking, keyword focus, and other on-page factors to ensure critical pages are as beneficial as possible to users and search engines."
    ]
  },
  {
    icon: Cpu,
    title: "Technical SEO",
    desc: [
      "Technical Optimization- Involves all page and site architecture, crawlability, indexability, speed, mobile usability etc. factors that form the basis for an organic search."
    ]
  },
  {
    icon: Search,
    title: "Keyword Research",
    desc: [
      "We select the right search terms around business intent, search volume, competitiveness and business priorities. Our research informs us as to what areas and pages should be subject to on-page optimisation."
    ]
  },
  {
    icon: BookOpen,
    title: "SEO Content Strategy",
    desc: [
      "We create content opportunities based on the questions, issues, services and subjects that your consumers care about. The objective is to build value into your website so it can serve more of the search needs of your potential customers."
    ]
  },
  {
    icon: BadgeCheck,
    title: "Google Business Profile Optimization",
    desc: [
      "Optimized Google Business Profile: For local businesses, an optimized Google Business Profile can enhance local visibility. An optimized profile provides easy access for consumers to find key information about the business."
    ]
  },
  {
    icon: Link,
    title: "Link Building",
    desc: [
      "Outreach and Creation of Relevant Authority. We will work together to identify links that can be generated from the digital ‘world’ which will help increase the overall equity of your site."
    ]
  },
  {
    icon: ClipboardList,
    title: "SEO Audits",
    desc: [
      "Our SEO audits look at all technical, on-page, content, local and competitive aspects in order to detect problems and opportunities that can be used for a targeted optimization plan."
    ]
  }
];

export const seoServicesContent = {
  label: "SEO Services",
  heading: "Our SEO Services for Stuart Businesses",
  intro: [
    "No two businesses are the same, which means the search opportunities, competitors, customers, and objectives for growth will differ. Geekonomy puts together personalized campaigns that utilize various branches of search engine marketing instead of applying a method used one time. As a seo company stuart florida, our objective is to develop a comprehensive seo infrastructure to ensure visibility, targeted traffic, and conversions.",
  ],
  card: Items,
} satisfies IconCardLayout;