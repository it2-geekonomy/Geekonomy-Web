import type { FAQContent } from "@/lib/constants/Landingpagetypes";
export const faqs = [
  {
    q: "What does a Carlsbad SEO company do?",
    a: "A Carlsbad SEO firm offers a free benefit of sorts to your business. A Carlsbad SEO firm helps your business rank highly in the organic search results for your business’ targeted products, services and local search terms. This can include anything from technical SEO, on-page optimization, content & link building and conversion optimization.",
  },
  {
    q: "How can SEO help my Carlsbad business?",
    a: "Using Search Engine Optimization (SEO), your business can attract the people already searching for what you sell. An effective campaign will enable your business to boost organic visibility, drive relevant traffic, create leads and sustain in local search.",
  },
  {
    q: "Do you provide local SEO in Carlsbad?",
    a: "Yes. Geekonomy provides local SEO services that will optimize the website to rank high in relevant Carlsbad searches. It may include optimization of Google Business Profile, local content, citation cleanup, local authority construction, as well as local Google Maps rankings.",
  },
  {
    q: "Can SEO help improve Google Maps rankings?",
    a: "Local SEO. Local SEO offers the opportunity to enhance the signals for your Google Business Profile and local presence. Factors such as business relevance, business proximity, business prominence, reviews, website signals, business data consistency, etc. can impact local search visibility.",
  },
  {
    q: "How long does SEO take to produce results?",
    a: "The SEO timeframes are different, depending on your website health, competition, industry, authority and the size of your SEO strategy. Some results can be noticed very quickly, and others take years for real organic visibility and reputation building.",
  },
  {
    q: "What SEO services does Geekonomy provide?",
    a: "In the world of the seo, Geekonomy offers a number of services, including Local SEO, technical SEO, on-page SEO, semantic SEO, content SEO, link building, Google Maps SEO, and AI search optimization. Targeted strategies should be customized for each organization, according to search opportunities in place.",
  },
  {
    q: "How do I get started with Geekonomy?",
    a: "Start with an SEO strategy or audit for your current capability. Geekonomy can evaluate your search presence and competition, your technical platform, content and local presence and develop a laser-targeted SEO plan for your business.",
  },
];

export const faqContent: FAQContent = {
  label: "ANSWERS",
  heading: "Carlsbad SEO Company FAQs",
  intro: ["The questions we hear most from Carlsbad businesses."],
  faqs: faqs.map(({ q, a }) => ({ q, a: [a] })),
};
