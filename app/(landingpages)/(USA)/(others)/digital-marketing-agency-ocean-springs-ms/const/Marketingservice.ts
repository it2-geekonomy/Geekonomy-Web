import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";


import {
  MapPin,
  Search,
  Megaphone,
  Share2,
  PenTool,
  Gauge,
  ShieldCheck,
  Globe,
} from "lucide-react";

export const ServiceItems = [
  {
    icon: MapPin,
    title: "Local SEO for Ocean Springs Businesses",
    desc: [
      "Local Presence Whether someone is searching for a business, service, restaurant, contractor, or professional near Ocean Springs, visibility in local search results is critical for leading prospects to your company. We optimize your Google Business Profile, local landing pages, business listings, online reviews, and other location signals to increase your visibility in relevant local searches."
    ]
  },
  {
    icon: Search,
    title: "SEO for Ocean Springs Search Demand",
    desc: [
      "Your visitors may search in various combinations of what they need (products/services) and where they are (location). We find promising search topics and develop an SEO plan including both major service pages and other supporting contents and local-minded searches."
    ]
  },
  {
    icon: Megaphone,
    title: "PPC and Google Ads",
    desc: [
      "Paid search: Get out in front of the right people. We use highly targeted search results, sharpen the focus of your geo targeting, develop targeted messaging for your advertisements, and associate campaigns with landing pages and conversion tracking to develop your on-line presence."
    ]
  },
  {
    icon: Share2,
    title: "Social Media Marketing",
    desc: [
      "For companies reaching Ocean Springs customers using social media we can help sustain local awareness and promote your products, services, offers, projects and events, and demonstrate customer experiences. We generate the content and campaigns around the audience and goals that are important to your enterprise."
    ]
  },
  {
    icon: PenTool,
    title: "Content Marketing",
    desc: [
      "Develop content that addresses the questions your customers are asking prior to making contact. We generate locally tailored, service-based, and educational content to improve search results as well as the customer journey."
    ]
  },
  {
    icon: Gauge,
    title: "Website and Conversion Optimization",
    desc: [
      "Your site must convert local interest into business. We optimize your service pages and landing pages using strong calls to action, clear messaging, seamless mobile experiences, confidence builders and lead capture."
    ]
  },
  {
    icon: ShieldCheck,
    title: "Online Reputation Management",
    desc: [
      "For local business, we understand that customer trust is vital. We assist in creating strategies for review generation and management, maintaining consistent information about your business online and improving the reputation indicators that can persuade future customers."
    ]
  },
  {
    icon: Globe,
    title: "Marketing Beyond a Single Ocean Springs Search",
    desc: [
      "As your business expands, your potential customers may include other Mississippi Gulf Coast communities in addition to Ocean Springs. We can set up your marketing so that local presence is scaled up rather than out, even as you reach more distant locations."
    ]
  },
];

export const servicesContent = {
  label: "Services",
  heading: "Digital Marketing Services in Ocean Springs",
  intro: [
    "Your business in Ocean Springs must attract the family living in Ocean Springs, the traveler visiting Ocean Springs, the resident of the neighboring community, and the online searcher who ventures online before buying. Your plan should include an understanding of those unique searchers, not a one size fits all campaign just for business owners.",
    "Geekonomy integrates SEO, local search, paid advertising, social media, content and conversion optimization to assist businesses in creating awareness and attracting more valuable enquiries.",
  ],
  card: ServiceItems,
} satisfies IconCardLayout;
