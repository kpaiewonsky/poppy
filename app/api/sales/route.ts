import { sales } from "@/data/sales";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const storeParam = searchParams.get("stores");
  const selectedStores = storeParam ? storeParam.split(",").filter(Boolean) : [];

  if (!selectedStores.length) {
    return Response.json(sales);
  }

  const filtered = sales.filter((sale) => selectedStores.includes(sale.storeId));
  return Response.json(filtered);
}
