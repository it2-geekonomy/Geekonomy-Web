import type { FAQContent } from "@/lib/constants/Landingpagetypes";

export const faqs = [
  {
    q: "What digital marketing services do logistics companies need?",
    a: "A mix of SEO, paid search, content marketing, local SEO, website optimization, and conversion-specific plans that suit the logistics company’s market, services, locations, level of competition, and ultimate business goals is what will make any SEO campaign a winner.",
  },
  {
    q: "How can SEO help a logistics company generate leads?",
    a: "SEO brings traffic to your logistics business when visitors are searching for your specific services and solutions. With commercial keywords and relevant content, as well as optimising the service and location pages, you can get visitors who are already searching for your service and push them to contact you.",
  },
  {
    q: "How long does logistics SEO take to produce results?",
    a: "SEO digital marketing solutions are a long-term approach; therefore, the time scale will depend on the competitive nature of the chosen keywords, the current condition of the website, its established authority, and the scope of work in the logistics landscape. Some benefits can be seen fairly quickly; however, in most cases, success is achieved through sustained optimization of marketing campaigns over a period of time, which are concerned with industrial marketing.",
  },
  {
    q: "Is Google Ads effective for logistics companies?",
    a: "Google Ads allows logistics companies to reach customers who are actively searching for particular services. The success of any campaign is determined by the keyword, targeting, landing page quality, competition, budget, and tracking because of the high number of online searches, which makes it necessary for logistics marketers to use techniques and tactics properly.",
  },
  {
    q: "How much does digital marketing for a logistics company cost?",
    a: "There isn’t one cost that is really specific to all logistics services; it depends on your value offer, market research, and your target audience. The price differs for each service, for the target destination, for the competition level, for the size of the campaign, and the growth desired by your buyer persona. So you can use a customized approach accordingly; find out where it would be best to put most of the money in your holistic marketing plan.",
  },
  {
    q: "How can a logistics company improve its online visibility?",
    a: "First, build the right, technically sound website with shallow service pages, and begin to target the appropriate commercial search terms, informative content in the industry, high geo presence where suitable, and paid campaigns to attract the willing demand.",
  },
  {
    q: "Can digital marketing help a 3PL generate more leads?",
    a: "Yes. A 3PL could do SEO, content, paid search, landing pages, and conversion optimization to find companies looking for fulfillment, warehousing, transportation, distribution, and supply chain services.",
  },
  {
    q: "How do you measure logistics marketing ROI?",
    a: "ROI can be measured by correlating marketing spend with quantifiable leads, quoting requests, conversions, cost of sales, sales opportunities, and ultimately income from marketing-sourced prospects.",
  },
];

export const faqContent = {
  label: "ANSWERS",
  heading: "Frequently Asked Questions",
  faqs: faqs.map(({ q, a }) => ({ q, a: [a] })),
} satisfies FAQContent;
