import type { OurProcessContent } from "@/lib/constants/Landingpagetypes";

export const steps = [
  {
    n: "1",
    title: "SEO & Competitor Analysis",
    desc: [
      "We audit your website, current search visibility, technical configuration, competitors, content, backlinks and areas in which your site could rank higher. We will then be able to determine which opportunities require focus."
    ]
  },
  {
    n: "2",
    title: "Keyword Research & Search Intent",
    desc: [
      "We identify relevant commercial, service-based, and informational keywords based on what your upcoming customers are researching. Search intent is taken into account so each keyword can be paired with the proper page and copy."
    ]
  },
  {
    n: "3",
    title: "Website Optimization",
    desc: [
      "We enhance core on-site and technical factors such as titles, headings, content architecture, internal linking, URLs, indexing, mobile friendliness, and anything else that can be optimized for improved search rankings."
    ]
  },
  {
    n: "4",
    title: "Local SEO Optimization",
    desc: [
      "Google Business Profile Optimization, Citations, Locations-Specific Content and Other Local SEO Signals For a location-based businesses, you will want to bolster local signals such as Google Business Profile optimization, Citations, Reviews and Location-specific content."
    ]
  },
  {
    n: "5",
    title: "Content & Authority Building",
    desc: [
      "We create valuable content concerning relevant services and subjects as we continue building topical significance, as well as authority, on the website by means of right off-page methods."
    ]
  },
  {
    n: "6",
    title: "Tracking & Continuous Optimization",
    desc: [
      "SEO is not a once off task. We track performance, look for new opportunities and adjust the plan as search trends, competition and circumstances change."
    ]
  }
];

export const ourProcessContent = {
  label: "Our Process",
  heading: "Our Winter Springs SEO Process",
  intro: [
    "Successful SEO campaigns require a comprehensive knowledge of your website, your market, your customers and your competitors. At Geekonomy we use a strategic approach to SEO by emphasizing the elements of research, a healthy dose of optimization, relevant content, local search optimization and consistent results analysis.",
  ],
  steps,
} satisfies OurProcessContent;