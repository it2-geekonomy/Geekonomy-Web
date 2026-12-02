import type { OurProcessContent } from "@/lib/constants/Landingpagetypes";

export const steps = [
  {
    n: "1",
    title: "SEO Audit & Discovery",
    desc: [
      "Initial review We first look at your website and current search visibility, technical set up, content, local presence, and the competition. This is a good snapshot and will also indicate where to focus on."
    ]
  },
  {
    n: "2",
    title: "Keyword & Competitor Research",
    desc: [
      "We will analyze your relevant search terms, the intent of your customers, and what your competitors are doing to help identify opportunities for your business. Our research and analysis allows us to decide what you need to focus on in order of importance."
    ]
  },
  {
    n: "3",
    title: "Strategy Development",
    desc: [
      "Using the insights gained we develop an SEO roadmap that considers everything from technical improvements, to on-page and content opportunities, local search strategies and authority-building activities."
    ]
  },
  {
    n: "4",
    title: "On-Page & Technical Optimization",
    desc: [
      "We improve critical aspects of a website, while resolving troubleshooting issues that could impact crawling, indexing, usability or search performance. This provides much needed (and often long overdue) solid groundwork for future SEO efforts."
    ]
  },
  {
    n: "5",
    title: "Content & Authority Building",
    desc: [
      "Create valuable content around relevant search intent and work toward opportunities for building authority and relevance for your website within its industry."
    ]
  },
  {
    n: "6",
    title: "Tracking, Reporting & Continuous Improvement",
    desc: [
      "SEO performance is tracked using appropriate metrics like organic visibility, traffic, rankings, conversions and other business relevant metrics. The data provides valuable information that impacts current optimization efforts and future objectives."
    ]
  }
];

export const ourProcessContent = {
  label: "Our Process",
  heading: "Our SEO Process",
  intro: [
    "A defined SEO process helps to spot opportunities, to set priorities and to track results. Geekonomy adopts a structured process that links research and strategy with technical optimization, content, authority building and analysis.",
  ],
  steps,
} satisfies OurProcessContent;