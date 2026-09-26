import { sales } from "@/data/sales";
import { stores } from "@/data/stores";

export type NotificationItem = {
  id: string;
  userId: string;
  storeId: string;
  storeName: string;
  saleId: string;
  title: string;
  discount: string;
  description: string;
  endsAt: string;
  sentAt: string;
  channel: "email" | "push";
};

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const storeParam = searchParams.get("stores");
  const selectedStores = storeParam ? storeParam.split(",").filter(Boolean) : [];

  const storeMap = Object.fromEntries(stores.map((store) => [store.id, store]));
  const relevantSales = selectedStores.length
    ? sales.filter((sale) => selectedStores.includes(sale.storeId))
    : sales;

  const notifications: NotificationItem[] = relevantSales.map((sale, index) => ({
    id: `notification-${sale.id}`,
    userId: "demo-user",
    storeId: sale.storeId,
    storeName: storeMap[sale.storeId]?.name ?? "Store",
    saleId: sale.id,
    title: sale.title,
    discount: sale.discount,
    description: sale.description,
    endsAt: sale.endsAt,
    sentAt: new Date(Date.now() - index * 3600000).toISOString(),
    channel: index % 2 === 0 ? "email" : "push",
  }));

  return Response.json(notifications);
}
