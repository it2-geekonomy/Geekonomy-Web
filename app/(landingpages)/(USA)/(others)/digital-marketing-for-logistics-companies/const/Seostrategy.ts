import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";


import {
  MapPin,
  Settings,
  Search,
  Layers,
  Link,
  Shield,
  Lightbulb,
} from "lucide-react";

export const SeoStrategyItems = [
  {
    icon: Search,
    title: "Commercial Keyword Research",
    desc: "We target keywords that are associated with the sort of services you actually offer and what your customers are looking for more broadly, such as freight, transportation, and warehousing to 3PLs and logistics solutions, and particular geographical locations.",
  },
  {
    icon: MapPin,
    title: "Service & Location Targeting",
    desc: "Develop targeted pages centered on the specialized services you offer, the markets you serve, and the pain points your solutions address to strengthen your unique selling proposition. These can be as simple as creating pages for the top 4-5 services you offer so Search Engines understand what you do and developing targeted pages for specific markets you are targeting so a prospective customer has a relevant page to go to within your site.",
  },
  {
    icon: Layers,
    title: "Topic Clusters & Content",
    desc: "Develop topical authority in logistics topics that are relevant to your customers. Supporting content ranges from answering informational questions to covering industry challenges to developing deeper associations between educational topics and your commercial offerings.",
  },
  {
    icon: Settings,
    title: "Technical SEO",
    desc: "A properly implemented technical website guarantees that search engines understand your pages better and makes them more discoverable, and it also guarantees a better user experience. Technical SEO aspects of the logistics industry include crawlability,  indexation, site architecture, page speed, mobile usability, and other core foundations.",
  },
  {
    icon: Link,
    title: "Internal Linking",
    desc: "Connect to similar service pages, location pages, and support content on your website using linking to create an intuitive linking structure that supports your digital marketing for logistics companies strategy.  Internal links should help a visitor find related content and support your most important pages.",
  },
  {
    icon: Shield,
    title: "Authority Building",
    desc: "BOLSTER your website’s authority by creating relevant content, industry citations, quality links, and other signals that reinforce your credibility and authority in the logistics space, thus enhancing brand awareness.",
  },
  {
    icon: Lightbulb,
    title: "AI & Search Visibility",
    desc: "Search is not just about blue-link results anymore. Make sure your content can define your brand‘s service, knowledge, and business environment to build a more solid base for your presence in contemporary search experiences and AI-powered discovery.",
  },
];

export const seoContent = {
  label: "SEO Strategy",
  heading: "SEO Strategy for Logistics Companies",
  intro: [
    "A logistics SEO strategy must not be focused just on enhancing visibility for generic, industry terms, but also on specialized services that meet buyer personas. Instead, it should enable your business to be found by the exact services, locations, industries, and solutions your customers are searching for.",
    "Geekonomy develops SEO plans based on search intent, topical relevance, and monetization to bring more high-value organic traffic, enhancing visibility and engagement.",
  ],
  card: SeoStrategyItems,
  cta: {
    title: "Every logistics business is different",
    description: "We build the channel mix around your services, markets, and sales cycle.",
    buttonText: "Get a Free Strategy",
  },
  bottom: ["The outcome is an SEO strategy aimed not just at ranking for more keywords, but at being found by the right customers, those most likely to become leads."],
} satisfies IconCardLayout;
