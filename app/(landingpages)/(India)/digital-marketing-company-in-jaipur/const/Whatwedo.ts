import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";
import {
  Search,
  Target,
  Users,
  Rocket,
  PenLine,
  MapPin,
  Monitor,
  SquareMenu,
} from "lucide-react";

export const WhatWeDoItems = [
  {
    icon: Search,
    title: "SEO Services",
    desc: ["Create sustainable organic visibility. Ensure your website caters to your customers’ queries and addresses the terms search engines want to see to understand your business.",
    "Our SEO can encompass technical SEO, keyword and search-intent research, on-page optimization, content strategies, internal linking, authority building, local SEO, and optimization for new search experiences.",
    "Our objective isn’t to climb positions in the search results, but to provide trusted digital marketing solutions. Our goal is to bring relevant organic visitors that have real possibilities of conversion."
  ],
  },
  {
    icon: Target,
    title: "Google Ads & PPC",
    desc: ["Target those who are looking for what you offer through top-rated digital marketing and paid search campaigns.",
      "We develop high-converting campaigns based on search intent, audience signals, geo-targeting, offers, landing page relevance, conversion tracking, and the economics of the campaign. Ongoing optimization allows us to determine what keywords, audiences, ads, and landing pages are producing valuable leads and measurable results for profitable growth.",
    ]
  },
  {
    icon: Users,
    title: "Social Media Marketing",
    desc: ["Make social media the vehicle for discovery, engagement, audience building, and demand creation.",
      "Either a mix of organic and paid campaigns on Facebook, Instagram, and/or LinkedIn, depending on where your audience is spending their time, can be created as part of your social media strategy. Content is created based on who your audience is, your brand position, industry, and business objectives, and not just to keep things ticking, especially when working with the best digital marketing company in Jaipur.",
    ]
  },
  {
    icon: PenLine,
    title: "Content Marketing",
    desc: ["Produce valuable, relevant content that helps answer customer questions and supports the buying decisions at every stage, enhancing our leading digital marketing efforts.",
      "Create content on topics, entities, search intent, customer pain points, products and services, and complementary questions. This creates topical relevance and provides prospects with what they need to transition from awareness to consideration and toward action, enhancing the effectiveness of meta ads.",
    ]
  },
  {
    icon: MapPin,
    title: "Local SEO",
    desc: ["Ensure that your business can be found easily and efficiently by customers in the pink city of Rajasthan and your specific service region.",
      "Local SEO may encompass Google Business Profile (formerly Google My Business), location-specific landing pages, content development with a local focus, review management strategy, local citations, on-page optimization signals, and optimization for local queries. The goal is to increase visibility in the local pack and Maps, as well as attract customers with real local intent in the pink city."
    ]
  },
  {
    icon: SquareMenu,
    title: "Conversion Rate Optimization",
    desc: ["More traffic is only part of the equation. Your website has to convert that optimized traffic into a relevant response.",
      "We evaluate landing pages, navigation, messaging, forms, calls to action, user flow, and conversion data and identify opportunities for friction to be eliminated and to increase the proportion of visitors who convert into enquiries, registrations, bookings, or customers."
    ]
  },
  {
    icon: Rocket,
    title: "Branding & Digital Strategy",
    desc: ["When your brand provides a reason for doing business with you, digital marketing becomes a lot more effective.",
      "Geekonomy links digital acquisition directly to your positioning, messaging, brand identity, and your experience. When your brand is consistent, your company becomes familiar in search, paid media, social, content, and all other digital channels, driving organic traffic."
    ]
  },
  {
    icon: Monitor,
    title: "Web & Technology",
    desc: ["Your marketing infrastructure should enable the experience that is created by your campaigns.",
      "With our technology expertise at Geekonomy, we can leverage the strategy with websites, landing pages, analytics, tracking, integrations, and other digital experiences that assist acquisition and conversion, integrated more tightly with marketing, technology, customer experience, website development, and business growth."
    ]
  },
];

export const servicesContent = {
  label: "what we do",
  heading: "Digital Marketing Services in Jaipur",
  intro: [
    "All of your customers will go through several points of contact before spending. They could find you via Google Search, browse competitors’ sites and social assets, click an ad, read reviews, or come back because they saw your brand elsewhere.",
    "Geekonomy spans all these touchpoints with an integrated digital marketing approach. We develop strategies and deploy services to grow online presence, take advantage of relevant demand, drive qualified traffic, and optimize conversion funnels."
  ],
  card: WhatWeDoItems
} satisfies IconCardLayout;
