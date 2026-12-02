import {
  UserCircle,
  Building,
  FileText,
  Star,
  MapPin,
  Code
} from "lucide-react";
import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";

export const Items = [
  {
    icon: UserCircle,
    title: "Google Business Profile",
    desc: [
      "An optimized Google Business Profile, will help provide you with vital information about your business such as your services, hours of operation, photos, reviews and contact details."
    ]
  },
  {
    icon: Building,
    title: "Local Citations",
    desc: [
      "Consistent business information on those directories and websites relevant may be advantageous in reinforcing location and business details."
    ]
  },
  {
    icon: FileText,
    title: "NAP Consistency",
    desc: [
      "Have the same name, address and phone number across all of your key online properties... Reduces discrepancies by ensuring you provide accurate and consistent information."
    ]
  },
  {
    icon: Star,
    title: "Reviews",
    desc: [
      "Having a systematic approach to solicit and handle authentic customer feedback can enhance your online visibility and deliver helpful reassurance signals for potential customers."
    ]
  },
  {
    icon: MapPin,
    title: "Local Landing Pages",
    desc: [
      "Specific location and service pages allow your site to capture targeted searches while providing useful information to visitors."
    ]
  },
  {
    icon: Code,
    title: "Local Schema",
    desc: [
      "The more relevant structured data you provide, the more information search engines have to make the important details about your business, services and location clear."
    ]
  }
];

export const localSeoContent = {
  label: "Local SEO",
  heading: "Local SEO for Winter Springs Businesses",
  intro: [
    "Local search visibility enables businesses to reach consumers actively searching for products and services in their local region. An effective local SEO plan incorporates precise business details, appropriate on-site content, location indicators and a fully optimized web presence.",
    "Geekonomy allows brands to reinforce the local signals to their relevance on geographically targeted searches. This can be made using a mix of Google Business Profile optimization, local citations, review management, location pages, local schema and location-tailored content.",
  ],
  card: Items,
  bottom: [
    "The objective of a seo company winter springs florida strategy is to establish a stable local existence that ties your website and business information to targeted searches in the markets you are currently servicing.",
  ],
} satisfies IconCardLayout;