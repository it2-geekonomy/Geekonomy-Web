import type { OurProcessContent } from "@/lib/constants/Landingpagetypes";

export const steps = [
  {
    n: "1",
    title: "Discover",
    desc: ["Initially, we have to develop a comprehensive knowledge of your logistics services, the markets you are serving, your major clients, your main competitors, your online presence, and your final aims and targets. From this, we can then draw up a strategic methodology for efficient logistics marketing based on real potential."],
  },
  {
    n: "2",
    title: "Build the Strategy",
    desc: ["We discover profitable avenues of inquiry, potential marketing channels, content needs, conversions, and gaps in your competition. This is the focused roadmap created with your priorities."],
  },
  {
    n: "3",
    title: "Execute",
    desc: ["We implement the strategy through SEO, content, paid search, landing page optimization, local SEO, and other marketing initiatives that all contribute to the overall objective of producing a qualified lead stream."],
  },
  {
    n: "4",
    title: "Measure",
    desc: ["We measure the performance of your campaigns, website, and activities with appropriate indicators (organic visibility, qualified traffic, leads, conversions, and costs per lead)."],
  },
    {
    n: "5",
    title: "Optimize",
    desc: ["We monitor performance data and use it to optimize the strategy for engagement and conversion constantly. Bad-performing pages, campaigns, keywords, and conversion paths are optimized while top-performing opportunities in the logistics industry are scaled up to differentiate your brand."],
  },
];

 
export const flow = [
  "Discover",
  "Strategize",
  "Execute",
  "Measure",
  "Optimize",
];

export const processContent = {
  label: "Our Process",
  heading: "Our Logistics Digital Marketing Process",
  intro: ["Effective logistics marketing starts when logistics marketers understand your business and finishes with measurable results through best practices for logistics companies, logistics engagement, and conversion strategies. Geekonomy has a proven process that is designed to link strategy, execution, measurement, and constant optimization."],
  steps,
  flow,
  bottom: ["This allows you to focus your digital marketing on ongoing iterations, rather than a single “throw it at the wall” effort."],
} satisfies OurProcessContent;
