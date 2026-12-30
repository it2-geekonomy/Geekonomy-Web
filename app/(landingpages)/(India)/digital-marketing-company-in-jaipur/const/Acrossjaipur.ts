import type { ServingNearbyContent } from "@/lib/constants/Landingpagetypes";
export const jaipurareas = [
  "C-Scheme",
  "Malviya Nagar",
  "Mansarovar",
  "Vaishali Nagar",
  "Jagatpura ",
  "Tonk Road",
  "MI Road",
  "Sitapura",
  "Sanganer",
  "Raja Park"
];

export const cards = [
    {
        title: "Reach the Right Customers in the Right Areas",
        paragraphs: [
            "No matter if you interact with visitors in all of Jaipur or at the central point, all your marketing needs to cater to the specific nature of each of the marketplace. We build location centric strategies that make you reach out to the relevant target market at the relevant locations.",
            "From local listing, directional content, to location oriented lead generation campaign, each factor is set with the needs, competition and search patterns to get your brand closest to your potential customers and also to generate more qualified leads at every point of service area.",
        ],
    },
    {
        title: "A Local Strategy Built Around Your Business",
        paragraphs: [
            "Different buyers require different strategies. So a real estate company that deals with property buyers in the whole of Jaipur doesn't require the same marketing mix strategy as a restaurant that is dealing with sitarabadi customers or a B2B business dealing with Sitapura companies.",
            "We analyze your industry, market, audience, target area, competitive environment, search purpose, benefit to customers, and sales through a trusted digital marketing agency in Jaipur that can significantly enhance brand visibility. We cycle to determine where and how to promote your business for growth and success.",
        ],
    },
];

export const nearbyContent = {
  label: "Across Jaipur, Rajasthan",
  heading: "Digital Marketing for Businesses Across Jaipur",
  intro: [
    "Jaipur is the place your customers are searching not just for businesses, but for solutions, services and providers! On Google Search and Maps, through paid advertising and social media, every click could be your business's growth and success.",
    "Geekonomy develops internet marketing campaigns based on the principles of the best digital marketing practices tailored for Rajasthan. research into the locations that your customers are searching, what they look for, and what strategies to customize for your audience. makes businesses grow by leveraging innovative marketing techniques."
  ],
  areasIntro: "We can build location-aware strategies for businesses serving areas such as:",
  image: "https://pub-67a4c50822e240c78b2f040321a1da26.r2.dev/landing-pages/jaipur-areas.png",
  imageAlt: "jaipur areas",
  bottom: [
    "This is what the Jaipur digital marketing strategy boils down to: it’s not about the dream of being everywhere, but about being the leading digital marketing provider in the pink city. More Recognizable brands are built through effective website design and development company services., relevant, and competitive where trusted digital marketing solutions are essential.",
    "Potential Customers are actually more likely to engage with a brand that understands their journey and offers customized solutions. searching for personalized marketing strategies that yield measurable results."
  ],
  areas: jaipurareas,
  detailCards: cards.map(({ title, paragraphs }) => ({ title, desc: paragraphs }))
} satisfies ServingNearbyContent;
