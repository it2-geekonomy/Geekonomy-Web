import type { OurProcessContent } from "@/lib/constants/Landingpagetypes";

export const steps = [
  {
    n: "1",
    title: "Audit & Discovery",
    desc: [
      "We analyze your website and current search engine visibility, positive strengths, the technical infrastructure, competitor websites, the contribution of existing content to search engine visibility, as well as new potentials."
    ]
  },
  {
    n: "2",
    title: "Search & Competitor Research",
    desc: [
      "We recognize the effective keywords, customer demand, and examine our rivals’ approaches to dominance on the organic and local searches."
    ]
  },
  {
    n: "3",
    title: "Keyword & Topic Mapping",
    desc: [
      "Optional relevant keyword list: This is used to identify the most relevant pages on your website to thematically map keywords and topics, to ensure no keyword cannibalisation occurs and all services are structured around."
    ]
  },
  {
    n: "4",
    title: "Optimize the Foundation",
    desc: [
      "We handle technical SEO, on-page factors, site structure, internal links, local signals and other base level opportunities."
    ]
  },
  {
    n: "5",
    title: "Build Content & Authority",
    desc: [
      "Appropriate service content, enhancement of supporting topics, and authority building activities broaden your website‘s capacity to claim the search ranks worth competing for."
    ]
  },
  {
    n: "6",
    title: "Measure & Improve",
    desc: [
      "Search Engine Optimization is a long-term journey. We analyze the results, optimize everything we can, spy a bit on all the competitors, and adapt the strategy according to real measurements."
    ]
  },
];

export const processContent = {
  label: "Our Process",
  heading: "SEO Process From Strategy to Growth",
  intro: [
    "Search Engine Optimization will be successful if all activities are driven by goals. Rather than making jobs that don‘t have an end result we follow a process that links research, optimization, content, authority, monitoring."
  ],
  bottom: [
    "Provides for a Rock Hill SEO company strategy that adapts to market developments, comp competitiveness, search habits and company objectives -rather than shifting focus to the latest ranking improvements."
  ],
  steps: steps
} satisfies OurProcessContent;
