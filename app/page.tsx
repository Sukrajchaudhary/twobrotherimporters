import { headers } from "next/headers";
import { publicCatalog } from "./api/shop/catalog";
import Store from "./Store";

export default async function Page() {
  const request = await headers();
  const mobile =
    request.get("sec-ch-ua-mobile") === "?1" ||
    /Android|iPhone|Mobile/i.test(request.get("user-agent") || "");
  const initial = await publicCatalog().catch(() => null);
  return <Store initial={initial} initialMobile={mobile} />;
}
