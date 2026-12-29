import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";

import {
  Funnel,
  Search,
  Target,
  Users,
  Rocket,
} from "lucide-react";

export const WhyJaipurItems = [
  {
    icon: Funnel,
    title: "Jaipur Has a Diverse and Competitive Business Market",
    desc: ["Jaipur unites well-funded companies, expanding local businesses, startups, service providers, retailers, hotel brands, manufacturing companies, e-commerce companies, and more. All focus on different audiences, different sales cycles, different competition, and different customer requirements.",
    "What works for a hotel might not work for a real estate company. An e-commerce brand sells at different acquisition economics than a healthcare provider, and a B2B company requires multiple touches before a prospect becomes a sales opportunity, showcasing the need for tailored marketing solutions.", 
    "Your marketing plan must then identify relevant organic strategies for your Jaipur offering. what you are marketing, the target market, the source of demand, and the shopping behavior of consumers in Jaipur’s vibrant market.",
  ],
  },
  {
    icon: Target,
    title: "Capture Existing Demand",
    desc: ["Search engines help bring customers to your website. Customers turn to search engines such as Ask or Google first when they are looking for a product or service.",
      "Search engine optimization establishes relevance by building visibility for the most appropriate searches, and Google Ads forms ads for the most immediate purchase/enquiry intent searches to be available. Local SEO will allow your business to be linked to people looking for solutions in and around Jaipur.",
      "Here, the opportunity isn’t just to get a bunch more impressions. It’s to be there when your prospective consumers are most ready to act."
    ]
  },
  {
    icon: Search,
    title: "Create Demand Beyond Search",
    desc: ["Not all of the potential customers may have been actively looking for your brand.",
      "Ideas, content, and social media can bring your message to new audiences, show your expertise, answer questions, demonstrate your product or service, and increase recognition until a customer is ready to buy.",
      "This creates a broader acquisition system:",
      "Search creates demand → Content then creates relevance → social creates awareness → paid media creates speed of reach → your website converts interest into action."
    ]
  },
  {
    icon: Users,
    title: "Turn Traffic Into Business Opportunities",
    desc: ["A good marketing campaign is not over when someone hits your website.",
      "The experience of what happens after the click is equally important for ensuring that your marketing strategies are responsive to customer needs and drive growth. Everything from your messaging, layout, offer, trust factors, forms, calls to action, page speed, and user experience all impact whether a visitor continues to an inquiry or not.",
      "It’s clear why Geekonomy ties together acquisition, conversion optimization, analytics, and technology. Every piece should be working toward one goal: Creating more quality opportunities and success stories."
    ]
  },
  {
    icon: Rocket,
    title: "Build a System That Can Scale",
    desc: ["Short-term campaigns cause a spike in traffic; a well-built digital growth system creates an asset, which strengthens over time.",
      "We use data, understanding customers’ behaviors, finding which channels are profitable, and measuring conversion performance to perfect the strategy and help your business invest in what is generating measurable results.",
      "It’s about giving a positive, relevant, trustworthy digital experience to consumers that takes them on a progression towards conversion and sustainable growth, not just viewing each marketing channel as stand-alone jobs."
    ]
  },
];

export const jaipurContent = {
  label: "why digital marketing",
  heading: "Why Jaipur Businesses Need More Than Just Digital Marketing",
  intro: [
    "Getting customers online does not simply involve having a presence on one channel; it requires a comprehensive approach to website design and development and social media marketing services. Those searching for a company in Jaipur may come via Google, browse a number of websites, read some reviews, engage with social media, and come back through a paid campaign, highlighting the importance of digital marketing in Jaipur.",
    "Which means it’s not about deciding to invest in SEO, Google Ads, social media, or content as they’re not isolated pieces; it’s about understanding how each channel works together along the customer path."
  ],
  card: WhyJaipurItems
} satisfies IconCardLayout;
