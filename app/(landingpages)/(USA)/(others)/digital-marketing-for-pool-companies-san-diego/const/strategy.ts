import { Search, TrendingUp, MapPin, LineChart } from "lucide-react";
import type { ImageContentList } from "@/lib/constants/Landingpagetypes";

export const items = [
  {
    icon: Search,
    title: "Reach Customers Searching for Pool Services",
    desc: "Your customers could be searching for simple weekly pool service or extensive backyard renovations. We develop customized campaigns built around high-intent search queries related to your services to help your business earn the best local visibility.",
  },
  {
    icon: TrendingUp,
    title: "Generate More Qualified Pool Leads",
    desc: "More visitors to your website is not always good. Our target is to bring you those visitors that are searching for a pool contractor and are ready to take an action, such as calling you, requesting a quote, or booking a consultation.",
  },
  {
    icon: MapPin,
    title: "Build Visibility Across Google",
    desc: "Consumers will find your business in search results, Google Maps, local directories, and paid adverts. Developing a consistent approach can allow your company to market to these critical decision-making stages instead of depending on one marketing channel.",
  },
  {
    icon: LineChart,
    title: "Turn Local Visibility Into Revenue",
    desc: "Your entire marketing funnel is relevant from your initial search all the way through to your final inquiry. We develop and optimize your website, landing pages, calls to action, campaigns, and tracking to understand which tactics are producing leads and to identify areas that need improvement.",
  },
];

export const strategyContent = {
  label: "WHY LOCAL STRATEGY WINS",
  heading: "Grow Your Pool Business With a San Diego Marketing Strategy",
  intro: [
    "Attracting additional pool leads in San Diego just isn’t about having a website or doing some advertising here and there. Pool companies are battling for those lucrative local search terms where customers are comparing companies, reading reviews, viewing project pictures, and seeking someone they can trust.",
    "A targeted pool marketing approach places your business in front of these customers at the optimum point in the buying cycle. Whether your business is focused on pool cleaning and maintenance or remodeling, repair, resurfacing, or new pool builders, your marketing should be consistent with your offerings.",
    "Geekonomy develops a marketing campaign based on your business goals, geography, competition, and how customers search for your business. We maximize organic and paid strategies to grow your company’s visibility, attract quality leads, and convert more website visitors into customers."
  ],
  image: "https://pub-67a4c50822e240c78b2f040321a1da26.r2.dev/landing-pages/strategy2.jpg",
  imageAlt: "San Diego pool marketing strategy",
  bottom: [
    "You’re not just trying to rank higher. You’re trying to help your San Diego pool business attract, convert, and retain more profitable customers."
  ],
  cards: items
} satisfies ImageContentList;
