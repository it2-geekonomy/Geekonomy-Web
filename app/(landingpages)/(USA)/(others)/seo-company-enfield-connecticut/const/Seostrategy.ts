import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";
import {
  Search,
  Phone,
  Rocket,
  MapPinned,
  TrendingUp,
} from "lucide-react";

export const Items = [
  {
    icon: Search,
    title: "Improve Local Search Visibility",
    desc: [
      "Having a good local SEO foundation will allow your business to be found for the relevant searches by potential customers in and around Enfield. Geekonomy can help establish a dominant presence through location based search opportunities by optimizing your website, local business information, content and other search signals."
    ]
  },
  {
    icon: MapPinned,
    title: "Increase Google Maps Exposure",
    desc: [
      "Google Maps is one of the key discovery channels for local customers searching for nearby businesses. Enhancing your local presence and ensuring your business information is accurate can allow your business to be competitive in relevant map and local searches."
    ]
  },
  {
    icon: Rocket,
    title: "Attract More Qualified Organic Traffic",
    desc: [
      "The more useful the traffic is to your specific business, the more useful SEO is. We concentrate on related keywords and search intent in order to make your website more likely to show up to those who are looking for or searching information about your products and services."
    ]
  },
  {
    icon: TrendingUp,
    title: "Build Long-Term Organic Growth",
    desc: [
      "Unlike promotional activities short in duration, SEO builds the long-term health of your website and overall presence. By doing regular optimization, providing valuable content, technical enhancements, and good local SEO practices you will be establishing a solid ground for continuous organic search prominence."
    ]
  },
  {
    icon: Phone,
    title: "Turn Local Searches Into Business Opportunities",
    desc: [
      "Visibility is just the start. Driving traffic to a website will not bring business unless the traffic is converted into sales. Any good SEO campaign will add search visibility and create a visitor experience which drives visitors to make contact, fill in the enquiry form, order a quote etc. Geekonomy will integrate SEO with conversion enhancements to increase the value of the traffic your website receives."
    ]
  },
];

export const strategyContent = {
  label: "SEO Strategy",
  heading: "Why Your Enfield Business Needs a Local SEO Strategy",
  intro: [
    "When searching for local businesses, people are more likely to use search engines first, looking for things like local businesses, to evaluate your competition or get more information to make buying decisions. That‘s where a strong local SEO strategy helps your business become visible for the relevant searches in your area."
  ],
  cta: {
    "title": "Not sure where to start?",
    "description": [
      "We help Enfield businesses improve search visibility, attract the right customers, and grow with a tailored SEO strategy.",
      "Our approach focuses on building sustainable online visibility that brings more qualified traffic and leads to your business."
    ],
    "buttonText": "Get a Free Plan"
  },
  card: Items
} satisfies IconCardLayout;
