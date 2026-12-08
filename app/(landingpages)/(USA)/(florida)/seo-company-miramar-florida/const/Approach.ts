import type { OurProcessContent } from "@/lib/constants/Landingpagetypes";

export const steps = [
  {
    n: "1",
    title: "Website & SEO Audit",
    desc: [
      "We begin by analyzing your website to identify technical issues, content gaps, optimization problems, and other factors that may be limiting your organic search performance. This helps us understand what is working and where improvements are needed."
    ]
  },
  {
    n: "2",
    title: "Keyword & Competitor Research",
    desc: [
      "We research the keywords your potential customers use and analyze competing websites to identify relevant topics, services, and search intent. This helps us develop a targeted SEO roadmap and uncover opportunities to improve your search visibility."
    ]
  },
  {
    n: "3",
    title: "Local SEO Optimization",
    desc: [
      "We strengthen your local search presence by ensuring your business information is accurate and your website includes relevant location signals, service details, and other local SEO elements that support local rankings."
    ]
  },
  {
    n: "4",
    title: "Content & On-Page Optimization",
    desc: [
      "We improve existing website pages and create new content where needed. Each page is optimized around search intent, relevant keywords, and clear, valuable messaging to help potential customers understand your services."
    ]
  },
  {
    n: "5",
    title: "Authority & Link Building",
    desc: [
      "We focus on earning relevant, high-quality backlinks that strengthen your website's authority and support important pages. Our approach prioritizes link relevance and quality over the quantity of low-quality links."
    ]
  },
  {
    n: "6",
    title: "Performance Tracking & Reporting",
    desc: [
      "We measure SEO performance using key metrics such as organic visibility, website traffic, keyword rankings, landing page performance, and conversions. These insights guide ongoing optimization and help us improve results over time."
    ]
  }
];

export const approachContent = {
  label: "Our Approach",
  heading: "Our Approach to SEO for Miramar Businesses",
  intro: [
    "A good SEO campaign follows a process that includes research, high level technical work, content and continuous measurement. Geekonomy builds our campaigns based on the current state of your site, the goals of your business, and opportunities in your market.",
  ],
  steps,
} satisfies OurProcessContent;