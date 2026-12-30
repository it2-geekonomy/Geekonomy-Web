import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";
import {
  MapPin,
  Target,
  Network,
  Wrench,
  MousePointerClick,
  Sparkles,
} from "lucide-react";

export const items = [
  {
    icon: Target,
    title: "Strategy Built Around Search Intent",
    desc: "We discover what users truly want to achieve with their search; then we help your pages meet information, commerce, and transactional needs, increasing the chance your site turns visitors into buyers.",
  },
  {
    icon: MapPin,
    title: "Local SEO Expertise",
    desc: "Carlsbad searches. Customers in your area are likely to be looking for local businesses. We enhance your signals for local search across your website, Google Places, and other business listings, making you more visible for relevant Carlsbad and neighboring service searches.",
  },
  {
    icon: Network,
    title: "Semantic SEO Approach",
    desc: "We create linkages between topics, entities, services, locations, and search intent rather than optimizing pages around keywords by themselves. This provides a bigger thematic relevance and guides the search engines to understand what exactly your business does.",
  },
  {
    icon: Wrench,
    title: "Technical & Content Expertise",
    desc: "Top rankings demand a healthy website and valuable content. Geekonomy provides a more comprehensive foundation by integrating technical SEO, on-page optimization, content, and link-building strategies.",
  },
  {
    icon: MousePointerClick,
    title: "Built for Conversions",
    desc: "Traffic is just one aspect of SEO. We concentrate on drawing users who are relevant to your business to your site and then prepare the site in such a way as to bring some value back from the visitor, whether that be a phone call, a form fill, a consultation, a purchase, or some other goal.",
  },
  {
    icon: Sparkles,
    title: "Prepared for AI-Powered Search",
    desc: "The way people search is changing via AI Overviews and other AI-led discovery experiences. We organize content and amplify brand and entity signals so modern search systems better understand your business.",
  },
];

export const whyContent: IconCardLayout = {
  label: "WHY GEEKONOMY",
  heading: "Why Choose Geekonomy as Your Carlsbad SEO Company?",
  intro: ["SEO isn’t just about ranking at the top of the search results and getting more impressions and rankings. Geekonomy develops search strategies aligned with your business objectives, customers, competitive environment, and revenue opportunities so that organic visibility has a purpose"],
  card: items,
  bottom: ["Eager to enhance your search visibility in Carlsbad? Receive a tailor-made SEO plan from Geekonomy."],
};
