import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";


import {
    Search,
    Target,
    Monitor,
    PenLine,
    MapPin,
    ChartColumnIncreasing,
} from "lucide-react";


export const services = [
    {
        num: "01",
        icon: Search,
        title: "SEO for Logistics Companies",
        desc: "Create natural visibility for the logistics services and places that your customers search for. Our SEO service includes keyword research and implementation, technical SEO, service pages, location-based opportunities, content creation & optimization, internal linking, and topical authority.",
    },
    {
        num: "02",
        icon: Target,
        title: "PPC & Paid Search",
        desc: "Sort the prospects who are in active searches for their logistics needs on paid search campaigns in order to give your business more visibility in the logistics arena. We have a clear understanding of your campaigns and provide recommendations by reviewing keywords, landing pages, and conversion tracking. We are constantly optimizing campaigns so as to improve the quality of leads at an affordable cost of acquisition whilst observing industry trends.",
    },
    {
        num: "03",
        icon: PenLine,
        title: "Content Marketing",
        desc: "Search intent should be maximized, and content should be created that responds to customer queries as part of the buying process.  Types of content such as service content, industry resources, and commercial landing pages can all assist your brand to become authoritative and win relevance/search demand,  while also providing insight into the logistics industry.",
    },
    {
        num: "04",
        icon: MapPin,
        title: "Local SEO",
        desc: "Increase your visibility for people searching for logistics and transportation services in your local area. Local SEO improves your visibility for searches in your local area on search engines, including local search, business directories,  and the map pack,  and review signals.",
    },
    {
        num: "05",
        icon: Monitor,
        title: "Website & Conversion Optimization",
        desc: "Driving traffic to your site is only the beginning; understanding market trends will help you effectively convert that traffic. We do this through optimization for important pages and conversion routes so that prospects easily understand your services, develop confidence in your company, and move forward whether by requesting a proposal, calling your sales team, or using your online inquiry form.",
    },
    {
        num: "06",
        icon: ChartColumnIncreasing,
        title: "Data-Driven Marketing",
        desc: "Monitor your marketing campaign performance in every aspect, from impressions and clicks to rankings, traffic, leads, conversions, and campaign performance. We analyze and look for opportunities to optimize your digital marketing objectives and obtain greater results.",
    },

];

export const servicesContent = {
  label: "WHAT WE DO",
  heading: "Digital Marketing Services for Logistics Companies",
  intro: ["Your logistics business needs more than visibility; it needs to connect with 3PLs and complementary businesses to thrive. It needs a digital marketing strategy that delivers the right services to the right customers based on market research and generates leads for your sales team, utilizing digital marketing solutions to enhance visibility. Geekonomy unites several digital marketing channels to enable logistics companies to enhance visibility, drive targeted prospects, and increase conversions through industry insights and AI-driven tactics."],
  card: services,
} satisfies IconCardLayout;
