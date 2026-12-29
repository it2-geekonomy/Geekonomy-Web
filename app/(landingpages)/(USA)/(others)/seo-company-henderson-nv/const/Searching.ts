import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";
import {
  CircleUser,
  Search,
  MapPin,
  Link,
  Star,
  MapPinned,
} from "lucide-react";

export const Items = [
  {
    icon: CircleUser,
    title: "Google Business Profile",
    desc: [
      "Maximize your business profile with accurate information, categories, services, descriptions, and every other important local signal."
    ]
  },
  {
    icon: Search,
    title: "Local Search Visibility",
    desc: [
      "Build your pages and content around relevant Henderson service searches: Create links between your business and would-be customers, who are conducting searches for the services you provide."
    ]
  },
  {
    icon: MapPin,
    title: "Location-Based Service Pages",
    desc: [
      "Design effective, optimized pages that demonstrate how your services apply to the regions you target without using the same locations over and over."
    ]
  },
  {
    icon: Link,
    title: "Local Citations",
    desc: [
      "Ensure your key business details are identical across relevant directories and local sites."
    ]
  },
  {
    icon: Star,
    title: "Reviews & Reputation Signals",
    desc: [
      "Create a more significant customer presence by inspiring honest reviews and providing accurate details about your business on your profiles."
    ]
  },
  {
    icon: MapPinned,
    title: "Google Maps Visibility",
    desc: [
      "Build up the local SEO foundation that will enable your business to fight for the relevant Google Maps and local search."
    ]
  },
];

export const searchingContent = {
  label: "Customers Are Searching",
  heading: "Get Found When Henderson Customers Are Searching",
  intro: [
    "When searching for a local service, people are likely looking for a provider that is relevant to both their location and their specific requirements. By using an effective local SEO strategy, you will be able to boost your business visibility on all such high-intent searches.",
    "Our Henderson SEO Company targets the strengthening of local signals that tell search engines the location of your business and what services you offer."
  ],
  card: Items
} satisfies IconCardLayout;
