import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";


import {
  ChartColumnIncreasing,
  Eye,
  Monitor,
  Target,
  Shield,
  Phone,
  StickyNote,
} from "lucide-react";

export const ConversionItems = [
  {
    icon: Eye,
    title: "Make Your Services Easy to Understand",
    desc: "Visitors need to be able to ascertain very quickly what you do and which markets you serve. They need to know what makes your logistics proposition unique and how it is a solution to their problem, which is vital to a logistics marketer. Clear messaging will reduce the ‘unknowns’ and improve customer intimacy so that you have more prospects purchasing and closing.",
  },
  {
    icon: Monitor,
    title: "Create Focused Landing Pages",
    desc: "Build a destination for each key product/service target market using digital channels to increase visibility. Tailor the landing pages to cater for your customers’ needs rather than sending everyone to the same experience.",
  },
  {
    icon: Target,
    title: "Use Clear Calls to Action",
    desc: "Direct the prospect to take the next step in their journey of engaging with your complementary businesses. The prospect may need to receive a quote, have a conversation with your team, or gather more information about a service that solves the pain they are experiencing. Clarity and relevance in Calls-To-Action in your logistics marketing campaigns ease the process for potential clients and bolster brand engagement and awareness.",
  },
  {
    icon: Shield,
    title: "Build Trust at Key Decision Points",
    desc: "Buyers of logistics want proof to venture into a logistics relationship; signs of trust such as customer testimonials, experience, service portfolio, accreditations, case studies, etc. can be leveraged to strengthen credibility for new entrants into this space.",
  },
  {
    icon: StickyNote,
    title: "Make Lead Forms Simple",
    desc: "Forms that are long or difficult to complete can put off potential customers from initiating contact with you and therefore impact your ability to conduct digital marketing for logistics companies and convert these leads. Make the forms as straightforward as possible and ask for just the basic information you need from your sales team to develop the relationship with the customer.",
  },
  {
    icon: Phone,
    title: "Optimize for Mobile Users",
    desc: "Your potential clients could well be viewing your site on their phones and on other portable media. It is therefore incredibly important to improve visibility everywhere. Keeping a fast, user-friendly site with clear contact details and easy navigation may mean the difference between getting the customers to do what you want.",
  },
  {
    icon: ChartColumnIncreasing,
    title: "Connect Marketing With Sales",
    desc: "Your lead generation efforts in logistics must not stop at form submission; consider email marketing as part of your comprehensive marketing strategy to nurture prospects further and improve brand awareness. When you track conversions and see which channels, landing pages, and campaigns produce the best opportunities, your sales and marketing teams will have a clearer picture of where your growth is coming from.",
  },
];

export const conversionContent = {
  label: "Conversion",
  heading: "Turn Logistics Website Traffic Into Leads",
  intro: [
    "Driving more visitors to your logistics website is only of value if you are able to convert visitors into customers through effective digital marketing solutions and by building a logistics marketing strategy. Your website needs to be simple for prospects to understand what you do, select the appropriate service, and then act, ensuring a seamless engagement and conversion process.",
    "**Targeted Website Traffic:** Geekonomy is about converting targeted website traffic into sales leads.",
  ],
  card: ConversionItems,
} satisfies IconCardLayout;
