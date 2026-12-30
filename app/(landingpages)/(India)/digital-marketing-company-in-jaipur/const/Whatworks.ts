import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";

import {
  Search,
  Target,
  Users,
  Rocket,
  PenLine,
  Link,
} from "lucide-react";

export const WhatWorksItems = [
  {
    icon: Search,
    title: "SEO Captures Existing Search Demand",
    desc: ["Search Engine Optimization (SEO) allows your business to appear at the very moment someone is searching for information, products, services, or solutions you provide.",
    "By matching your website with search intent, relevant content, technical aspects, and topics, ranking in the organic search can offer a reliable flow of relevant visitors leading to long-term success.",
  ],
  },
  {
    icon: Target,
    title: "Paid Ads Capture High-Intent Opportunities",
    desc: ["Google Ads and other paid campaigns are expensive but allow you to target very specific groups when they exist (demand) or to speed up.",
      "Keywords, audiences, locations, offers, products, or conversion goals can organize campaigns for a digital marketing agency in Jaipur. Performance metrics can then inform where to focus additional investment through campaign and customer investment."
    ]
  },
  {
    icon: Users,
    title: "Social Media Builds Awareness and Demand",
    desc: ["Your social media strategy might take on a different shape than your overall customer journey, and that’s OK. Social media can help customers find you even before they have a buying intent by allowing them to get to know your brand, identify how you stand out, and stay top-of-mind while they compare other options.",
      "Organic content and paid social, together, can build awareness, engagement, consideration, and remarketing audiences.",
    ]
  },
  {
    icon: PenLine,
    title: "Content Connects the Customer Journey",
    desc: ["Content is the information the customers need in between discovery and conversion.",
      "A prospective client might start by reading an educational article from the best digital marketing company, then visit a service page, compare other options, read a case study, and finally contact your firm. A robust content strategy will be built to take them through each of these steps rather than creating content just for the purpose of targeting specific keywords, ensuring high-converting results.",
    ]
  },
  {
    icon: Rocket,
    title: "CRO Turns Marketing Traffic Into Action",
    desc: ["It is just as important to drive traffic when the path forward is unambiguous.",
      "The factors affecting conversions include landing pages, service pages, product pages, forms, calls to action, trust signals, page speed, messaging, and our Jaipur offering. Conversion rate optimization identifies friction and increases the percentage of relevant visitors who convert into leads for small businesses."
    ]
  },
  {
    icon: Link,
    title: "Analytics Connects Everything",
    desc: ["Lack of good measurement means that we can’t be sure which marketing efforts are actually creating the growth.",
      "Correlation between campaign data, web activity, conversions, and business results. How the traffic, the engagement, the leads, the customers, and the revenue They tie into the overarching goals of growth and success."
    ]
  },

];

export const worksContent = {
  label: "what's working in jaipur",
  heading: "SEO, Paid Ads & Social Media Working Together",
  intro: [
    "Your customers don’t transition directly from those first initial touches to becoming a customer. For example, one individual might search for you to find your business, click on your link, visit your page, then see your brand again on social media before clicking on a paid ad and finally convert after shopping around.",
    "Hence, Geekonomy perceives digital marketing as an integrative acquisition system. Not as disconnected channels."
  ],
  card: WhatWorksItems
} satisfies IconCardLayout;
