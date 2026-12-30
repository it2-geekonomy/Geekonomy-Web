import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";
import {
  MapPin,
  CircleCheck,
  ALargeSmall,
  CircleUser,
  MapPinned,
  FileText,
  BookUser,
} from "lucide-react";

export const Items = [
  {
    icon: CircleUser,
    title: "Google Business Profile Optimization",
    desc: [
      "Update your profile with current business details and services, choose appropriate categories and add content relevant to your local community."
    ]
  },
  {
    icon: ALargeSmall,
    title: "Local Keyword Targeting",
    desc: [
      "Discover relevant keywords that your potential customers are searching for through all online resources for your services and Andover area."
    ]
  },
  {
    icon: MapPinned,
    title: "Google Maps Visibility",
    desc: [
      "bolstering your local search visibility for related service and location based queries."
    ]
  },
  {
    icon: MapPin,
    title: "Local Citations",
    desc: [
      "Establish accurate and uniformed business data on appropriate online directories and search engines."
    ]
  },
  {
    icon: BookUser,
    title: "NAP Consistency",
    desc: [
      "Make sure your Name, Address and Phone details are correct across the web."
    ]
  },
  {
    icon: CircleCheck,
    title: "Review Signals",
    desc: [
      "Maintain a steady review development strategy that can help promote your local listing."
    ]
  },
  {
    icon: FileText,
    title: "Pages for locations",
    desc: [
      "develop informative pages that tie your locations together with the services you offer."
    ]
  }
];

export const localContent = {
  label: "Local SEO Services",
  heading: "Local SEO Built for Businesses in Andover, MN",
  intro: [
    "A local search happens when you want to find a business close to your location. If you are the one who appears in a local search, it could be just what your business needed. Geekonomy will help your business in enhancing its regional visibility in Google Search and Maps with a highly-customized approach.",
    "We use local SEO to develop the factors that allow search engines to get a clear picture of your business, services and location. This is an area where we shine as an SEO Company Andover MN businesses can depend on."
  ],
  subheading: "What Our Local SEO Includes",
  cta: {
    "title": "Not sure where to start?",
    "description": "We help Andover businesses improve search visibility, attract the right customers, and grow with a tailored SEO strategy.",
    "buttonText": "Get a Free Plan"
  },
  bottom: [
    "When you are analyzing choices for an **SEO Company Andover**, the intention should not be just to sprinkle your geographic location across a website. Strong local SEO ties together your business, the services it offers, its location, and the user‘s expectations in a meaningful way."
  ],
  card: Items
} satisfies IconCardLayout;
