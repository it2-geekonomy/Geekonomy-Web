import {
  MapPin,
  TrendingUp,
  Target,
  BarChart3,
} from "lucide-react";
import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";

export const Items = [
  {
    icon: MapPin,
    title: "Increase Local Visibility",
    desc: [
      "We will optimize your important website pages, along with your local search listings to position your business for increased visibility for critical search terms. Greater visibility in the search results can result in increased opportunities for your business to be found."
    ]
  },
  {
    icon: Target,
    title: "Generate More Qualified Traffic",
    desc: [
      "The best type of traffic is the kind that drives who are really interested in what you have to offer. Our keyword and content solutions are tailored to target aligned search intent to help increase the quality of traffic to your website."
    ]
  },
  {
    icon: BarChart3,
    title: "Turn Search Traffic Into Leads",
    desc: [
      "First, of course, we need to attract visitors to your site. We analyze page structure, calls to action, experience, conversion opportunities and others to help convert selected organic traffic into leads, calls, and other important actions."
    ]
  },
  {
    icon: TrendingUp,
    title: "Build Long-Term Organic Growth",
    desc: [
      "SEO is a ‘work in progress.’ We constantly review our performance, identify additional opportunities, resolve technical problems, refresh our content and adapt our approach as search habits and competitive landscape shift. This ensures that we are developing a stronger organic search platform as time goes on."
    ]
  }
];

export const seoStrategyContent = {
  label: "SEO Strategy",
  heading: "SEO Strategies Built Around Your Business Goals",
  intro: [
    "Search engine optimization is most effective when it is tied to the particular goals of the business. Rather than uniform application of one plan to all sites, Geekonomy creates a campaign tailored to your business, services, potential customers, competitors, existing website, and organic opportunities.",
  ],
  card: Items,
} satisfies IconCardLayout;