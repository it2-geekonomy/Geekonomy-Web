import type { OurProcessContent } from "@/lib/constants/Landingpagetypes";
export const steps = [
  {
    n: "1",
    title: "SEO Audit",
    desc: [
      "We examine your site for technical problems, content gaps and opportunities, keyword opportunities, local SEO issues, and anything else that could be blocking your site from getting visibility in the organic search results."
    ]
  },
  {
    n: "2",
    title: "Keyword & Competitor Research",
    desc: [
      "We investigate related keywords and review competitor sites to determine where the opportunities are and which searches match your offerings."
    ]
  },
  {
    n: "3",
    title: "Strategy & Site Planning",
    desc: [
      "Using our research, we then construct an SEO roadmap to include target keywords, target pages, content opportunities, technical recommendations, and local search focus areas."
    ]
  },
  {
    n: "4",
    title: "On-Page & Technical Optimization",
    desc: [
      "Optimise main sections of the website such as titles, headings, copy, internal links, site architecture and navigation, indexation and speed and all the rest of technicalSEO."
    ]
  },
  {
    n: "5",
    title: "Content & Authority Building",
    desc: [
      "Create or improve high value content and perform topical authority building activities which greatly increase your website topical relevance and organic visibility."
    ]
  },
  {
    n: "6",
    title: "Tracking, Reporting & Refinement",
    desc: [
      "Search engine optimization is an ongoing process. We will review the key indicators regularly, identify opportunities and optimize the search engine strategy."
    ]
  },
];

export const processContent = {
  label: "Our Process",
  heading: "How Our Andover SEO Process Works",
  intro: [
    "A solid search engine optimization campaign begins by knowing your website, your competitors, your customers and your business objectives. Geekonomy employs a systematic approach to review opportunities, prioritize optimization and continually improve your strategy."
  ],
  bottom: [
    "This type of planning allows Geekonomy to formulate an SEO campaign driven by your business rather than a standard campaign."
  ],
  steps: steps
} satisfies OurProcessContent;
