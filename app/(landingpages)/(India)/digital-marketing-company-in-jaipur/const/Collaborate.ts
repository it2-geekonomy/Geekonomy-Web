import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";

import {
  Funnel,
  Target,
  Users,
  Rocket,
  ChartColumnIncreasing,
  ShoppingCart,
  MapPin,
  User,
} from "lucide-react";

export const CollaborateItems = [
  {
    icon: Rocket,
    title: "Startups",
    desc: ["Lay the foundations for sustainable digital development from day one.",
    "We can support startups in defining their position, creating their online visibility, discovering acquisition opportunities, fostering conversion-oriented experiences, and creating a scalable marketing system.",
  ],
  },
  {
    icon: ChartColumnIncreasing,
    title: "Growing Businesses",
    desc: ["If your business is established with customers and activity, but requires steady growth, then we can uncover the missing links in acquisition and conversion.",
      "By the focus, we may mean: to increase organic visibility, to optimize the performance of Paid Campaigns, to develop new content ideas, to deepen the local presence, or to enhance the Website Experience."
    ]
  },
  {
    icon: Target,
    title: "Established Companies",
    desc: ["Existing companies already have brand equity, marketing channels, databases, or digital infrastructure.",
      "We can help link these assets, recognize the weak points, improve the economies of acquisition, and come up with strategies for long-term growth, not just raising marketing penetration through best SEO practices.",
    ]
  },
  {
    icon: User,
    title: "B2B Businesses",
    desc: ["The B2B customer journey is sometimes more complex, with (for example) several decision makers, longer sales cycles, and more research undertaken before a prospect becomes an opportunity.",
      "These elements SEO, thought leadership, content marketing, LinkedIn, paid search, landing pages, lead nurturing, and conversion optimization can combine to bring in potential buyers and educate them in the process.",
    ]
  },
  {
    icon: Users,
    title: "B2C Businesses",
    desc: ["B2C: Alongside this, the majority of business/consumer operators are often also competing with online competitors who are able to market and distribute more easily; B2C businesses need to grab the visitor’s attention quickly, and all routes from finding to purchase/enquiry need to be simple.",
      "We can bring together search, paid media, social content, remarketing, landing-page optimization, and conversion strategy around the customer experience."
    ]
  },
  {
    icon: MapPin,
    title: "Local & Multi-Location Businesses",
    desc: ["For businesses that target Jaipur or various geo-markets, visibility is key.",
      "Utilizing local SEO, destination-specific landing pages, optimizing your Google Business Profile, paid search, reviews, and content of local interest can assist you in making the right connections with customers within the markets you currently support."
    ]
  },
  {
    icon: ShoppingCart,
    title: "E-commerce Businesses",
    desc: ["Online stores offer the opportunity to bridge the gap between online research and conversion.",
      "SEO, Shopping campaigns, paid media, optimization of product/category/content, remarketing, analytics, conversion tutorials, etc, can be integrated together to get more qualified traffic and online sales."
    ]
  },
  {
    icon: Funnel,
    title: "Your Business Doesn’t Need a Generic Marketing Package",
    desc: ["There is no single best approach. The correct strategy will depend on your objectives and the economics of your business.",
      "We consider the origin of your customers, factors influencing their purchasing decisions, the ways in which we convert demand, and the opportunities with potential for the greatest business impact, prior to suggesting channels or campaigns."
    ]
  },
];

export const collaborateContent = {
  label: "Who can collaborate",
  heading: "Who We Work With",
  intro: [
    "The digital marketing needs evolve as a business develops, especially in the context of Jaipur's growing economy. The needs of a new company that is trying to identify its initial acquisition channels are very different from the needs of a mature business looking to optimize its marketing performance or to explore new markets.",
    "Geekonomy engages with companies at various levels of development, tailoring the approach to the business model, target market, sales cycle, competitors, market, and commercial goals."
  ],
  bottom: [
    "That gives us what we need to build a digital marketing strategy designed specifically for your business, incorporating proven SEO strategies instead of making your business fit into someone else’s one-size-fits-all delivery plan."
  ],
  card: CollaborateItems
} satisfies IconCardLayout;
