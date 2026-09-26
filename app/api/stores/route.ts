import { sales } from "@/data/sales";
import { stores } from "@/data/stores";

export async function GET() {
  return Response.json(stores);
}
