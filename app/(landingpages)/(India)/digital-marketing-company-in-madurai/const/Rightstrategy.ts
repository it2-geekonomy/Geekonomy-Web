import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";

import {
  Monitor,
  TrendingUp,
  User,
  Rocket,
} from "lucide-react";

export const RightStrategyItems = [
  {
    icon: Rocket,
    title: "If You Need Leads Faster",
    desc: ["Paid search enables you to target consumers who are actively seeking the ultimate digital solution for your product or service via tailored digital marketing campaigns. Google Ads can be very effective when campaigns are centered on intent-rich searches, appropriate landing pages, correct conversion tracking and optimization."
    ]
  },
  {
    icon: TrendingUp,
    title: "If You Want to Build Brand Awareness",
    desc: ["You can introduce your business to potential customers before they are willing to buy through social media, Reels, video content, paid social campaigns. By providing regular content, social media can grow your business by keeping your brand at the forefront of longer buying journeys and improving your marketing solutions and ROI for the long run."
    ]
  },
  {
    icon: User,
    title: "If Your Customers Are Local",
    desc: ["Focusing on local SEO is an essential part of all your digital marketing strategies if your business has to flourish. Optimizing your Google Business Profile, improving the visibility in Google Maps, generating location based relevant content and attracting the customer reviews will help in your efforts to rank for the searches of people in and around Madurai."
    ]
  },
  {
    icon: Monitor,
    title: "If Your Website Gets Traffic but Few Enquiries",
    desc: ["It might not be the traffic. It might be your website that requires more compelling messaging, more powerful calls to action, improved landing pages, streamlined enquiry forms and a more effective customer journey.",
    ]
  },
];

export const rightContent = {
  label: "Right Strategy",
  heading: "Choose the Right Digital Marketing Strategy for Your Goals",
  intro: [
    "It is not about having lots of channels, but about a digital marketing strategy that works. The most effective digital marketing strategy is driven by results and what works for your business.",
    "The right channel mix: fits your business goals, target market, competitors and buying cycle can help to transform your online presence.",
    "For some, reliable digital marketing will be vital to long-term success. Search Engine Optimization (SEO) and local SEO can create an essential part of an online marketing company in Tamil Nadu in any organics can help to establish long-term visibility. Some may require PPC through Google Ads along with conversion-suitable landing pages in order to obtain enquiries more quickly. Businesses concentrating on awareness should consider social media along with video and content in order to strengthen their position in the competitive market when seeking the most suitable digital strategies.",
    "If you want further increasing organic visibility then you can buy our reliable digital marketing solutions.",
    "SEO is a long run activity. A mix of technical SEO, valuable content, on-page optimizations, internal linking and local search optimization will help a brand build a strong online presence and stronger natural visibility in the long run."
  ],
  cta: {
    "title": "Not sure where to start?",
    "description": [
      "Every business in Madurai has unique goals and customers. We build customized digital marketing strategies that fit your business and connect you with the right local audience.",
      "From SEO and Google Ads to social media and lead generation, we help your business get noticed, attract more leads, and grow locally."
    ],
    "buttonText": "Get Your Free Plan"
  },
  bottom: [
    "This is the reason ‘our customized digital marketing’ services are designed considering your specific business requirements. Digital marketing services in Madurai begins with the goal of your business and not with a pre decided package. We observe what the greatest opportunity is and then focus on the channels that will aid in tangible growth."
  ],
  card: RightStrategyItems
} satisfies IconCardLayout;
