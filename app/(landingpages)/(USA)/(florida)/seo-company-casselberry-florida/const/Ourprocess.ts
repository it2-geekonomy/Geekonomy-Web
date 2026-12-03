
import type { OurProcessContent } from "@/lib/constants/Landingpagetypes";

export const steps = [
  {
    n: "1",
    title: "SEO Audit & Website Analysis",
    desc: [
      "We review your website to identify technical issues, content gaps, on-page opportunities, indexing concerns, and areas that may be limiting organic search performance."
    ]
  },
  {
    n: "2",
    title: "Keyword & Competitor Research",
    desc: [
      "We research relevant search terms and analyze competing websites to understand the topics, services, pages, and search opportunities that matter within your market."
    ]
  },
  {
    n: "3",
    title: "On-Page & Technical Optimization",
    desc: [
      "We improve key website elements such as headings, metadata, internal linking, content structure, URLs, page performance, and technical SEO factors."
    ]
  },
  {
    n: "4",
    title: "Local SEO & Google Business Profile",
    desc: [
      "For businesses serving local customers, we optimize relevant local search signals, business information, location pages, and Google Business Profile elements."
    ]
  },
  {
    n: "5",
    title: "Content Development",
    desc: [
      "We create or improve useful content that addresses customer questions, service searches, and commercial intent while maintaining a natural and helpful user experience."
    ]
  },
  {
    n: "6",
    title: "Authority Building",
    desc: [
      "We work on developing relevant online authority through quality content, appropriate link opportunities, local citations, and other legitimate off-page strategies."
    ]
  },
  {
    n: "7",
    title: "Tracking, Reporting & Continuous Optimization",
    desc: [
      "SEO is an ongoing process. We monitor organic visibility, traffic, conversions, local performance, and other relevant metrics, then use the data to refine the strategy and identify new growth opportunities"
    ]
  },
];

export const ourProcessContent = {
  label: "Our Process",
  heading: "How Our SEO Process Works",
  intro: [
    "A structured SEO process makes it easier to identify opportunities, prioritize improvements, and measure progress over time. Geekonomy follows a step-by-step approach that begins with understanding your current website and business goals before implementing and refining the strategy.",
  ],
  steps,
} satisfies OurProcessContent;