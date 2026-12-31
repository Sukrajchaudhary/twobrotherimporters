import Icon from "./AdminIcon";
import type { Row, Kind, Line } from "./Shop";
export type View = Kind | "overview";
export type Action = "create" | "edit" | "view" | "delete";
export type Popup = { action: Action; kind: Kind; row?: Row };
export const money = (n: number) => "Rs. " + n.toLocaleString("en-IN");
export const total = (r: Row) => r.total ?? r.price * r.qty;
export const oid = (r: Row) => "#" + r.id.slice(0, 8).toUpperCase();
export const person = (r: Row) => r.customer || r.email.split("@")[0];
export const status = (r: Row) =>
  r.status === "Confirmed"
    ? "Processing"
    : r.status || r.visibility || "Active";
export const stamp = (r: Row) => r.orderDate ?? r.created;
export const localDay = (n: number) =>
  new Date(n + 20700000).toISOString().slice(0, 10);
export const date = (n: number) =>
  new Date(n).toLocaleDateString("en-GB", {
    timeZone: "Asia/Kathmandu",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
export const stages = [
  "Pending",
  "Processing",
  "Shipped",
  "Delivered",
  "Cancelled",
];
export const payments = ["Paid", "Unpaid", "Refunded", "Unknown"];
export const visibility = ["Active", "Draft", "Archived"];
export const lines = (r: Row): Line[] => r.items || [r];
export function Badge({
  value,
  table = false,
  detail = false,
}: {
  value: string;
  table?: boolean;
  detail?: boolean;
}) {
  const tone = ["Paid", "Active", "Delivered"].includes(value)
    ? "green"
    : ["Processing", "Shipped"].includes(value)
      ? "blue"
      : ["Unpaid", "Pending", "Draft"].includes(value)
        ? "amber"
        : value === "Cancelled"
          ? "red"
          : "grey";
  return (
    <span className={"tag " + tone}>
      <Icon
        name={
          tone === "green"
            ? detail
              ? "greenDot"
              : "activeDot"
            : tone === "blue"
              ? table
                ? "tableBlue"
                : "blueDot"
              : tone === "amber"
                ? table
                  ? "tableAmber"
                  : "amberDot"
                : "zeroDot"
        }
      />
      {value}
    </span>
  );
}
export function Stock({ r }: { r: Row }) {
  return r.stock == null ? (
    <span className="muted">Untracked</span>
  ) : (
    <span
      className={
        "stock " + (r.stock === 0 ? "empty" : r.stock < 10 ? "low" : "")
      }
    >
      <Icon
        name={r.stock === 0 ? "zeroDot" : r.stock < 10 ? "lowDot" : "stockDot"}
      />
      {r.stock} in stock
    </span>
  );
}
export function Avatar({ name }: { name: string }) {
  return (
    <span className="avatar">
      {name
        .split(/[ ._-]/)
        .map((w) => w[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()}
    </span>
  );
}
export function exportRows(rows: Row[], orders: boolean) {
  const cells = orders
    ? [
        [
          "Order ID",
          "Customer",
          "Email",
          "Phone",
          "District",
          "City",
          "Address",
          "Delivery notes",
          "Items",
          "Date",
          "Total",
          "Payment",
          "Order status",
        ],
        ...rows.map((r) => [
          r.id,
          person(r),
          r.email,
          r.phone,
          r.district,
          r.city,
          r.address,
          r.notes,
          lines(r)
            .map((l) => l.title + " × " + l.qty + " @ " + l.price)
            .join(", "),
          date(stamp(r)),
          total(r),
          r.payment || "Unknown",
          status(r),
        ]),
      ]
    : [
        ["Product", "SKU", "Category", "Price", "Stock", "Status"],
        ...rows.map((r) => [
          r.title,
          r.sku,
          r.category,
          r.price,
          r.stock,
          status(r),
        ]),
      ];
  const csv = cells
    .map((row) =>
      row
        .map((v) => {
          let s = String(v ?? "");
          if (/^\s*[=+@-]/.test(s)) s = "'" + s;
          return '"' + s.replaceAll('"', '""') + '"';
        })
        .join(","),
    )
    .join("\r\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" }),
  );
  a.download = orders ? "orders.csv" : "products.csv";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
