import {
  Settings,
  MapPin,
  Search,
  Code,
  FileText,
  BarChart,
} from "lucide-react";
import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";

export const WhyGeekonomyItems = [
  {
    icon: Settings,
    title: "Customized SEO Strategies",
    desc: [
      "Every business has different customers, services, competitors and objectives for growth. We tailor strategies around each individual business rather than try to fit them into a pre-set campaign."
    ]
  },
  {
    icon: MapPin,
    title: "Local & Organic SEO",
    desc: [
      "We operate at the local and traditional organic search level to help companies establish pr, position and branding for relevant, location or service-related searches."
    ]
  },
  {
    icon: Search,
    title: "Data-Driven Keyword Research",
    desc: [
      "Keyword research allows you to identify opportunities by focusing on things like your customers’ search intent,keyword relevance, competition levels, and your leading service offerings."
    ]
  },
  {
    icon: Code,
    title: "Technical SEO Expertise",
    desc: [
      "A solid technical foundation enables search engines to crawl, understand and index your site more easily and offers a better experience for users."
    ]
  },
  {
    icon: FileText,
    title: "Conversion-Focused Content",
    desc: [
      "Our strategy is not just focused on gaining people to your website, but building on what happens once they arrive. Content designed to answer questions, reinforce benefits, establish credibility, and create calls to action."
    ]
  },
  {
    icon: BarChart,
    title: "Transparent Reporting",
    desc: [
      "Transparent reporting on results allows you to see what has been achieved, how your website is performing and where improvements can be made."
    ]
  }
];

export const whyGeekonomyContent = {
  label: "Why Geekonomy",
  heading: "Why Choose Geekonomy as Your SEO Partner?",
  intro: [
    "How do you know you’ve found the right team to partner with? You need a partner capable of understanding how search comes into play and the SEO strategy for your business. Geekonomy utilizes a custom approach to SEO.",
    "For SEO winter springs fl company, we take the time to research who your target audience is, what services you offer, who your competitors are and the search opportunities to put together a solid SEO plan of attack. We build our SEO strategies on a combination of local SEO, technical improvements, content enrichments, keyword analysis and conversion based suggestions depending on your needs.",
  ],
  card: WhyGeekonomyItems,
} satisfies IconCardLayout;