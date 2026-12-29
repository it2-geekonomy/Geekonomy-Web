import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";


import {
  MousePointerClick,
  Workflow,
  MapPin,
  Star,
  Monitor,
} from "lucide-react";

export const ServicesItems = [
  {
    icon: Monitor,
    title: "Your Website Gets Visitors but Few Leads",
    desc: [
      "Traffic only has meaning if people stay on your site long enough to call, submit a form, request a quote, or buy something. Your site needs to lead people to what your business values."
    ]
  },
  {
    icon: MapPin,
    title: "Competitors Are Getting More Local Search Visibility",
    desc: [
      "Getting those local customers seeking out these services in Ocean Springs to come across your business by showing up high in the organic results and Google Maps."
    ]
  },
  {
    icon: Star,
    title: "Your Google Business Profile Is Not Generating Enough Customers",
    desc: [
      "Your local listing with us should be much more than just a business name and address. Providing accurate information, selection of proper categories, reviews, photos, services and ongoing optimization can help strengthen your local search standing."
    ]
  },
  {
    icon: MousePointerClick,
    title: "Paid Advertising Is Not Producing Enough Qualified Leads",
    desc: [
      "The clicks are just the start. Successful campaigns require targeted choosing the right search terms, ad copy, landing pages, conversion measurement and optimization."
    ]
  },
  {
    icon: Workflow,
    title: "Your Marketing Channels Are Working Separately",
    desc: [
      "Search engine optimization, paid search, social media, content, and your website should work together. Having a joined up approach will help to identify what is effective and where your marketing spend will have the greatest influence on your clients."
    ]
  },
];

export const challengesContent = {
  label: "challenges",
  heading: "What Is Holding Your Ocean Springs Business Back Online?",
  intro: [
    "Having a solid website by itself is not enough to have a steady stream of customers. Your business can have excellent products and services and yet, may lose customers to competitors showing up first in search results, if your Google Business Profile is hard to locate, or your website isn’t user friendly.",
    "Common challenges include:",
  ],
  card: ServicesItems,
} satisfies IconCardLayout;
