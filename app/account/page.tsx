import { redirect } from "next/navigation";
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const query = await searchParams;
  const params = new URLSearchParams();
  for (const key of ["product", "cart", "qty"]) {
    const value = query[key];
    if (typeof value === "string") params.set(key, value);
  }
  redirect("/checkout" + (params.size ? "?" + params : ""));
}
