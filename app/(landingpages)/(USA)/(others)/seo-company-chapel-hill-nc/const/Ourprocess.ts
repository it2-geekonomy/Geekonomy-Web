import type { OurProcessContent } from "@/lib/constants/Landingpagetypes";

export const steps = [
  {
    n: "1",
    title: "SEO Audit & Opportunity Analysis",
    desc: [
      "We start by auditing your site, current search visibility, your technical solution, content, local profile & competitors. This is to establish the gaps & find the opportunities that are likely to have the greatest impact for your business."
    ]
  },
  {
    n: "2",
    title: "Keyword & Search Intent Research",
    desc: [
      "Determining the Keywords – We determine appropriate keywords relevant to your industry, target customers and location. We don’t just look at search volume, but examine the intent behind every search in order to determine the best keywords for your business."
    ]
  },
  {
    n: "3",
    title: "Competitor Analysis",
    desc: [
      "We analyze the businesses that are fighting for your desired searches to know what is helping them rank. That is the content, website structure, keywords targeted, local presence, and authority signals."
    ]
  },
  {
    n: "4",
    title: "Website Optimization",
    desc: [
      "We optimize your website to be SEO-friendly for both search engines and users. We optimize page structure, headings, metadata, internal link structure, topical relevance, technical factors, and all on-page SEO factors."
    ]
  },
  {
    n: "5",
    title: "Content Development",
    desc: [
      "We develop and improve keyword-focused, high-value content for your services and customer‘s search intent. This includes service pages, location pages, FAQs, blog content, and any other supporting content to boost your website‘s topical relevancy."
    ]
  },
  {
    n: "6",
    title: "Local SEO & Google Business Profile",
    desc: [
      "We enhance the local signals that help search engines associate your business to relevant searches. This depends on Google Business Profile optimization, local citations, location content, reviews and other local SEO opportunities."
    ]
  },
  {
    n: "7",
    title: "Authority & Link Building",
    desc: [
      "We enhance the authority of your site through relevant backlinks, high quality content, local opportunities, and other sustainable off-page methods that will lead to sustainable growth in the long term."
    ]
  },
  {
    n: "8",
    title: "Tracking, Reporting & Continuous Improvement",
    desc: [
      "Search Engine Optimization is an ongoing process. We constantly check key performance indicators, discover what works and what doesn‘t and seek out new opportunities while search activity and competitors change."
    ]
  },
];

export const processContent = {
  label: "Our Process",
  heading: "How Geekonomy Helps You Compete in Local Search",
  intro: [
    "To do good SEO, you need a disciplined plan, regular maintenance, and continuous improvement. Geekonomy takes a comprehensive approach, integrating technical SEO, content, local search, and link-building into a cohesive program that will help boost your visibility and generate more leads."
  ],
  steps: steps
} satisfies OurProcessContent;
