import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";
import {
  Phone,
  MapPin,
  ALargeSmall,
  Search,
  FileText,
} from "lucide-react";

export const Items = [
  {
    icon: Search,
    title: "Understand What Local Customers Search For",
    desc: [
      "We find out how your prospective customers will be searching for your products and services based on location, terms related to your service and terms indicating high intent. This allows us to know which search terms will convert into relevant traffic instead of just large volumes of traffic."
    ]
  },
  {
    icon: ALargeSmall,
    title: "Find High-Intent Chapel Hill Keywords",
    desc: [
      "Not all keywords are created equal. We find keywords that signal a tight match between the customer‘s needs and your offering. These keywords are then directed to the appropriate service, geography and subpages."
    ]
  },
  {
    icon: MapPin,
    title: "Analyze Local Competitors",
    desc: [
      "Analyze competitors appearing in the local and organic search listings to identify your competitors strengths and content gaps, keyword risks and opportunities, backlink profile and where you will be able to build relevance."
    ]
  },
  {
    icon: FileText,
    title: "Build Location-Relevant Content",
    desc: [
      "Your website has to have a relevant and published presence specifically for your market. We will build and optimize service pages, local pages, FAQ’s and supporting content that is useful for your prospects and builds local topical relevance for you."
    ]
  },
  {
    icon: Phone,
    title: "Turn Search Traffic Into Leads",
    desc: [
      "Websites should ‘grow’ your business, not just rank higher on Google. We improve your customer experience from searching to surfing, providing concise messaging, compelling calls-to-action, service info and conversion opportunities to drive qualified traffic into inquiries and customers."
    ]
  },
];

export const strategyContent = {
  label: "SEO Strategy",
  heading: "A Chapel Hill Focused SEO Strategy That Works",
  intro: [
    "Getting ranked in local search is more than just knocking out a city name. Your local search engine optimization needs to match what Chapel Hill people are looking for, what they are seeking in services, and what companies are trying to rank best for these.",
    "Geekonomy develops a Chapel Hill SEO Company plan based on these key issues to achieve better visibility and more quality leads."
  ],
  cta: {
    "title": "Not sure where to start?",
    "description": "We help Chapel Hill businesses improve search visibility, attract the right customers, and grow with a tailored SEO strategy.",
    "buttonText": "Get a Free Plan"
  },
  card: Items
} satisfies IconCardLayout;
