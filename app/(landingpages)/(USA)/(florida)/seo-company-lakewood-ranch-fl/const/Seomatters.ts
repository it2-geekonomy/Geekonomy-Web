import {
  Search,
  MapPin,
  Target,
  TrendingUp,
} from "lucide-react";
import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";

export const Items = [
  {
    icon: Search,
    title: "Reach Customers Searching for Your Services",
    desc: [
      "SEO focuses on connecting your business with people who are already searching for relevant products, services, and solutions. By targeting appropriate keywords and creating useful content, your website can become more visible for searches that align with your offerings."
    ]
  },
  {
    icon: MapPin,
    title: "Build Local Online Visibility",
    desc: [
      "Local SEO helps strengthen your presence for searches with geographic intent. Optimizing location information, service pages, Google Business Profile signals, and other local elements can help customers discover and learn more about your business."
    ]
  },
  {
    icon: Target,
    title: "Generate More Qualified Traffic",
    desc: [
      "Not every website visitor is equally valuable. SEO can focus on search queries that indicate genuine interest in your products or services, helping attract visitors who are more relevant to your business goals."
    ]
  },
  {
    icon: TrendingUp,
    title: "Support Long-Term Growth",
    desc: [
      "SEO is an ongoing process rather than a one-time marketing activity. Regular technical improvements, content updates, local optimization, and performance analysis can help your website adapt as search behavior and competition change."
    ]
  },
];

export const seoMattersContent = {
  label: "SEO Matters",
  heading: "Why SEO Matters for Lakewood Ranch Businesses",
  intro: [
    "When people need a product or service, search engines are often one of the first places they turn to. A strong online presence can help your business appear when potential customers are actively searching for the services you offer. For businesses serving Lakewood Ranch, investing in SEO can create opportunities to reach customers at different stages of the buying journey.",
    "A professional **lakewood ranch seo company** can help your business identify valuable local search terms, improve website visibility, and optimize important pages around customer intent. Instead of relying only on paid advertising or referrals, SEO can help build a sustainable source of organic traffic over time.",
    "Local competition also makes it important to have a website that clearly communicates what your business offers and where you serve. A targeted **seo company lakewood ranch fl** strategy can optimize your website, local search presence, content, and technical foundation so search engines can better understand your business.",
  ],
  card: Items,
  cta: {
    title: "Not sure where to start?",
    description:
      "We help Lakewood Ranch businesses improve search visibility, attract the right customers, and grow with a tailored SEO strategy.",
    buttonText: "Get a Free Plan",
  },
} satisfies IconCardLayout;