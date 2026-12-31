import { connection } from "next/server";
import { publicProducts } from "../api/shop/catalog";
import Checkout from "./Checkout";

export default async function Page() {
  await connection();
  const products = await publicProducts().catch(() => null);
  return <Checkout products={products} />;
}
