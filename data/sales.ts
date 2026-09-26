export type Sale = {
  id: string;
  storeId: string;
  title: string;
  discount: string;
  description: string;
  endsAt: string;
};

export const sales: Sale[] = [
  {
    id: "sale-1",
    storeId: "target",
    title: "Back-to-school essentials",
    discount: "30% off",
    description: "School supplies, home organization, and everyday must-haves.",
    endsAt: "Sep 30",
  },
  {
    id: "sale-2",
    storeId: "nike",
    title: "Weekend sneaker drop",
    discount: "25% off",
    description: "Fresh styles and performance favorites for your next run.",
    endsAt: "Oct 1",
  },
  {
    id: "sale-3",
    storeId: "bestbuy",
    title: "Tech markdowns",
    discount: "20% off",
    description: "Laptops, earbuds, and accessories before the new release cycle.",
    endsAt: "Oct 2",
  },
  {
    id: "sale-4",
    storeId: "macy",
    title: "Members day preview",
    discount: "40% off",
    description: "Early access on beauty, apparel, and limited seasonal picks.",
    endsAt: "Sep 27",
  },
  {
    id: "sale-5",
    storeId: "amazon",
    title: "Prime home refresh",
    discount: "15% off",
    description: "Kitchen upgrades, small appliances, and home organization finds.",
    endsAt: "Sep 29",
  },
  {
    id: "sale-6",
    storeId: "h&m",
    title: "Autumn wardrobe edit",
    discount: "35% off",
    description: "Layering essentials, sweaters, and jackets for cooler days.",
    endsAt: "Oct 4",
  },
];
