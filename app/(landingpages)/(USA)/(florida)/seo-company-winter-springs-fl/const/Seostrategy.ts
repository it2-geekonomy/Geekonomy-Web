import {
  MapPin,
  FileText,
  Copy,
  Link,
} from "lucide-react";
import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";

export const Items = [
  {
    icon: MapPin,
    title: "Target Relevant Service Areas",
    desc: [
      "Establish the presence of your business at the location; find places where your business already operates or is genuinely capable of serving customers. This provides a more solid ground in location specific SEO."
    ]
  },
  {
    icon: FileText,
    title: "Create Useful Local Content",
    desc: [
      "Location pages shouldn’t just be the exact same page in a different city. They should be a page that offers valuable details related to your services, time, place, and demand."
    ]
  },
  {
    icon: Copy,
    title: "Avoid Thin or Duplicate Pages",
    desc: [
      "Every location page must have a distinct purpose and provide a certain level of value. Location pages built just to satisfy more keywords can damage your website."
    ]
  },
  {
    icon: Link,
    title: "Connect Locations With Your Main Services",
    desc: [
      "Create and connect relevant location pages to browse: Linking between services pages and location pages can allow visitors to find more relevant information when they come to browse your website and provide a searchable website for search engines."
    ]
  }
];

export const seoStrategyContent = {
  label: "SEO Strategy",
  heading: "Expand Your Reach Beyond Winter Springs",
  intro: [
    "What local businesses (especially those operating in multiple neighboring cities) need to do is give some real usefulness to their local content if they are to grow their organic presence outside of just one location. They will want to avoid creating duplicate pages that their users will find of little value.",
    "Geokomony can pinpoint customer-relevant zip codes and service areas so you can target campaigns geographically on actual customer demand. Your reach may cover cities and counties such as Oviedo, Casselberry, Longwood, Winter Park, Seminole County, and the greater Orlando market.",
  ],
  card: Items,
  bottom: [
    "An seo company winter springs service-area strategy can therefore help both at the local level and extending out beyond the city limits while making sure the site remains of value to potential clients.",
  ],
} satisfies IconCardLayout;