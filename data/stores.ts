export type Store = {
  id: string;
  name: string;
  category: string;
  description: string;
  accent: string;
};

export const stores: Store[] = [
  {
    id: "target",
    name: "Target",
    category: "Everyday essentials",
    description: "Home goods, seasonal items, and family favorites.",
    accent: "bg-rose-500",
  },
  {
    id: "nike",
    name: "Nike",
    category: "Athletic wear",
    description: "Sneakers, apparel, and performance gear for active lifestyles.",
    accent: "bg-sky-500",
  },
  {
    id: "bestbuy",
    name: "Best Buy",
    category: "Electronics",
    description: "Tech releases, accessories, and big-ticket markdowns.",
    accent: "bg-amber-500",
  },
  {
    id: "macy",
    name: "Macy's",
    category: "Fashion",
    description: "Beauty, accessories, and seasonal shopping events.",
    accent: "bg-violet-500",
  },
  {
    id: "amazon",
    name: "Amazon",
    category: "Everything",
    description: "Daily deals, household finds, and trending essentials.",
    accent: "bg-orange-500",
  },
  {
    id: "h&m",
    name: "H&M",
    category: "Apparel",
    description: "Style updates, basics, and wardrobe refreshes.",
    accent: "bg-pink-500",
  },
];
