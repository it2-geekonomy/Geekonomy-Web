import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";
import {
  Search,
  Target,
  MapPin,
  Monitor,
  Phone,
} from "lucide-react";

export const WhatWeDoItems = [
  {
    icon: Search,
    title: "Window & Door SEO",
    desc: ["Elevate the organic search rankings for high-intent queries about window replacement, window installation, door replacement, entry doors, patio doors, and more. Our SEO services are tailored to the specific products and services you provide to ensure your window and door website is relevant to the online searches your customers are conducting, helping you reach the top of search results."
  ],
  },
  {
    icon: MapPin,
    title: "Local SEO",
    desc: ["Assist homeowners in your service areas in finding your business when they look for window & door companies in their neighborhood. Local SEO is geared towards increasing your visibility in local search results, service-area searches, Google Business Profile signals, and location pages.",
    ]
  },
  {
    icon: Target,
    title: "Google Ads & PPC",
    desc: ["Target homeowners who are searching for windows and doors (or are very likely to be searching for them soon) with targeted paid search campaigns (Google Ads). We audit your paid search campaign to ensure you pay for clicks on keywords, locations, audiences, and landing pages that reflect stronger commercial intent in the search engine results for window and door contractors.",
    ]
  },
  {
    icon: Phone,
    title: "Lead Generation",
    desc: ["Create campaigns based on the actions that impact your business, not just clicks and impressions. We develop a marketing process that will produce phone calls, requests for quotes, contact form submissions, consultation bookings and appointments from homeowners most likely to require your services.",
    ]
  },
  {
    icon: Monitor,
    title: "Website & Conversion Optimization",
    desc: ["Attracting visitors to your website is only part of the equation; converting them into high-quality leads is equally important. Your window and door website must also effectively guide and convert visitors into becoming customers through optimized landing pages. We optimize messaging, calls to action, page layout, forms, mobile experience, and landing pages to convert more qualified visitors into leads."
    ]
  },
];

export const servicesContent = {
  label: "what we do",
  heading: "Digital Marketing Services for Window & Door Companies",
  intro: [
    "Your window and door business needs a customized digital marketing strategy. Your potential customers will go online to research their project by searching for particular products, regions, services, and solutions in order to determine which company they will ultimately call. We provide all the vital digital marketing channels in synergy to enable your business growth by finding the relevant prospects, gaining their trust, and finally converting more of them into qualified leads."
  ],
  cta: {
    "title": "Not sure where to start?",
    "description": [
      "Every window and door company is different. We’ll create a custom digital marketing strategy based on your goals, target market, and the channels most likely to bring you qualified leads.",
      "From SEO and local search to PPC and lead generation, we’ll focus on what helps turn more searches into estimate requests and customers."
    ],
    "buttonText": "Get a Free Plan"
  },
  card: WhatWeDoItems
} satisfies IconCardLayout;
