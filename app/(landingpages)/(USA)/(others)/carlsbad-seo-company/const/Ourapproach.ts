import type { OurProcessContent } from "@/lib/constants/Landingpagetypes";

export const steps = [
  {
    n: "1",
    title: "Audit",
    desc: ["Through audits, we identify your opportunities and issues. In our audits, we then examine your website, technical SEO, existing content, local presence, links, search results and competitors."],
  },
  {
    n: "2",
    title: "Strategy",
    desc: ["According to the type of services you offer, your target customers, your competitors, intention when searching and your business objectives, we create a customized SEO strategy Roadmap. Our Roadmap results from investigating specific keywords, entity associations, opportunities of the discussed subject and signals of the area."],
  },
  {
    n: "3",
    title: "Optimization",
    desc: ["We optimize the pages and SEO factors on your site most relevant to your business including technical SEO and on-page signals, site architecture, internal linking, local relevancy and topical authority."],
  },
  {
    n: "4",
    title: "Growth",
    desc: ["SEO is a continuous process. We track organic visibility, rankings, qualified traffic, leads, and other key indicators of performance to discover new opportunities and help to grow your presence in search."],
  },
];

export const flow = [
  "Audit",
  "Strategy",
  "Optimization",
  "Qualified Traffic",
  "Growth",
];

export const processContent = {
  label: "OUR APPROACH",
  heading: "Our Carlsbad SEO Process",
  intro: ["Great SEO starts with an intimate understanding of your business and ends with visible, measurable results. Geekonomy uses a laser-focused approach that connects the dots between the technical elements, the research of search intent, content development, positioning for authority and optimization for conversion."],
  steps,
  flow,
  bottom: ["Design a search strategy tailored to your business, NOT a standard SEO intensive checklist."],
} satisfies OurProcessContent;
