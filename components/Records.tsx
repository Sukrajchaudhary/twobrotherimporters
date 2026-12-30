import { useEffect, useMemo, useState } from "react";
import type { Data, Kind, Row } from "./Shop";
import Icon from "./AdminIcon";
import {
  type Popup,
  Avatar,
  Badge,
  Stock,
  money,
  oid,
  person,
  status,
  stamp,
  date,
  total,
  stages,
  payments,
  visibility,
  lines,
} from "./AdminData";
const sorters: Record<string, (r: Row) => string | number> = {
  Product: (r) => r.title,
  SKU: (r) => r.sku || "",
  Category: (r) => r.category || "",
  Price: (r) => r.price,
  Stock: (r) => r.stock ?? -1,
  Status: status,
  "Order ID": oid,
  Customer: person,
  Date: stamp,
  Total: total,
  Payment: (r) => r.payment || "Unknown",
  "Order status": status,
};
export default function Records({
  kind,
  data,
  open,
  setCsv,
}: {
  kind: Kind;
  data: Data;
  open: (p: Popup) => void;
  setCsv: (r: Row[]) => void;
}) {
  const orders = kind === "orders",
    banners = kind === "banners",
    rows = data[kind];
  const [tab, T] = useState(""),
    [query, Q] = useState(""),
    [filter, F] = useState(""),
    [stock, S] = useState(""),
    [size, Z] = useState(() => (innerWidth < 760 ? 3 : 5)),
    [page, P] = useState(1),
    [selected, mark] = useState<string[]>([]),
    [sort, by] = useState(""),
    [dir, D] = useState(1);
  const tabs = orders ? stages : visibility;
  const categories = Array.from(
    new Set(rows.map((r) => r.category || "Other")),
  );
  const filtered = useMemo(() => {
    const result = rows.filter(
      (r) =>
        (!tab || status(r) === tab) &&
        (!filter ||
          (orders ? r.payment || "Unknown" : r.category || "Other") ===
            filter) &&
        (!stock ||
          (r.stock == null
            ? "Untracked"
            : r.stock === 0
              ? "Out of stock"
              : r.stock < 10
                ? "Low stock"
                : "In stock") === stock) &&
        [
          r.title,
          r.sku,
          r.email,
          r.customer,
          r.phone,
          r.city,
          r.district,
          r.address,
          ...(r.items || []).map((l) => l.title),
          oid(r),
          r.category,
        ]
          .join(" ")
          .toLowerCase()
          .includes(query.trim().toLowerCase()),
    );
    if (sort)
      result.sort(
        (a, b) =>
          dir *
          String(sorters[sort](a)).localeCompare(
            String(sorters[sort](b)),
            "en",
            { numeric: true },
          ),
      );
    return result;
  }, [rows, tab, filter, stock, query, sort, dir, orders]);
  useEffect(() => {
    setCsv(filtered.filter((r) => !selected.length || selected.includes(r.id)));
  }, [filtered, selected, setCsv]);
  function reset() {
    P(1);
    mark([]);
  }
  const count = Math.max(1, Math.ceil(filtered.length / size)),
    current = Math.min(count, page),
    start = (current - 1) * size,
    shown = filtered.slice(start, start + size);
  const cols = orders
    ? ["Order ID", "Customer", "Date", "Total", "Payment", "Order status"]
    : banners
      ? ["Banner"]
      : ["Product", "SKU", "Category", "Price", "Stock", "Status"];
  const noun = kind.slice(0, -1);
  function drop(
    label: string,
    values: string[],
    value: string,
    set: (v: string) => void,
    cls = "",
  ) {
    return (
      <label className={"drop " + cls}>
        <select
          aria-label={label}
          value={value}
          onChange={(e) => {
            set(e.target.value);
            reset();
          }}
        >
          {label !== "Page size" && <option value="">{label}</option>}
          {values.map((v) => (
            <option key={v} value={v}>
              {v}
            </option>
          ))}
        </select>
        <Icon name="select" />
      </label>
    );
  }
  return (
    <section className={"panel records " + kind}>
      <div className="list-top">
        <h2 className="capitalize">
          {noun} <span className="lowercase">list</span>
        </h2>
        <p>
          {orders
            ? "View all orders and update their fulfillment status."
            : banners
              ? "Manage homepage banner images."
              : "View and manage all products in your store."}
        </p>
        {!banners && (
          <nav>
            {["", ...tabs].map((k) => (
              <button
                key={k}
                aria-pressed={tab === k}
                onClick={() => {
                  T(k);
                  reset();
                }}
              >
                {k || "All " + kind}
                <small>
                  {k ? rows.filter((r) => status(r) === k).length : rows.length}
                </small>
              </button>
            ))}
          </nav>
        )}
      </div>
      <div className="filters">
        <label className="find">
          <Icon name="search" />
          <input
            type="search"
            aria-label={"Search " + kind}
            placeholder={
              orders
                ? "Search order ID or customer…"
                : banners
                  ? "Search banners…"
                  : "Search by name or SKU…"
            }
            value={query}
            onChange={(e) => {
              Q(e.target.value);
              reset();
            }}
          />
        </label>
        {!banners &&
          drop(
            orders ? "All payments" : "All categories",
            orders ? payments : categories,
            filter,
            F,
          )}
        {orders
          ? drop("All statuses", tabs, tab, T, "mobile-only")
          : !banners &&
            drop(
              "All stock",
              ["In stock", "Low stock", "Out of stock", "Untracked"],
              stock,
              S,
            )}
        {drop(
          "Page size",
          ["3 / page", "5 / page", "10 / page", "25 / page"],
          size + " / page",
          (v) => Z(parseInt(v)),
          "wide-only",
        )}
      </div>
      <div className="record labels">
        {!banners && (
          <input
            aria-label="Select page"
            type="checkbox"
            checked={
              !!shown.length && shown.every((r) => selected.includes(r.id))
            }
            onChange={(e) =>
              mark(
                e.target.checked
                  ? [...new Set([...selected, ...shown.map((r) => r.id)])]
                  : selected.filter((id) => !shown.some((r) => r.id === id)),
              )
            }
          />
        )}
        {cols.map((c) =>
          banners ? (
            <span key={c}>{c}</span>
          ) : (
            <button
              key={c}
              onClick={() => {
                by(c);
                D(sort === c ? -dir : 1);
                P(1);
              }}
            >
              {c}
              <Icon name="sort" />
            </button>
          ),
        )}
        Actions
      </div>
      {shown.map((r) => {
        const action = (a: Popup["action"]) =>
          open({ kind, row: r, action: a });
        return (
          <article key={r.id} className="record">
            {!banners && (
              <input
                type="checkbox"
                aria-label={"Select " + r.title}
                checked={selected.includes(r.id)}
                onChange={(e) =>
                  mark(
                    e.target.checked
                      ? [...selected, r.id]
                      : selected.filter((id) => id !== r.id),
                  )
                }
              />
            )}
            {orders ? (
              <>
                <button className="order-number" onClick={() => action("view")}>
                  <b className="link">{oid(r)}</b>
                  <small>
                    {lines(r).length} item{lines(r).length === 1 ? "" : "s"}
                  </small>
                </button>
                <div className="customer">
                  <Avatar name={person(r)} />
                  <span>
                    <b>{person(r)}</b>
                    <small>{r.email}</small>
                  </span>
                </div>
                <time>{date(stamp(r))}</time>
                <b className="amount">{money(total(r))}</b>
                <div className="payment">
                  <Badge table value={r.payment || "Unknown"} />
                </div>
                <div className="state">
                  <Badge table value={status(r)} />
                </div>
              </>
            ) : (
              <>
                <button className="product-name" onClick={() => action("view")}>
                  <img src={r.img} alt="" className="thumb" />
                  <span>
                    <b>{r.title}</b>
                    {!banners && (
                      <small>
                        {r.sku || "No SKU"} · {r.category || "Other"}
                      </small>
                    )}
                  </span>
                </button>
                {!banners && (
                  <>
                    <span className="sku">{r.sku || "—"}</span>
                    <span className="category">{r.category || "Other"}</span>
                    <b className="amount">{money(r.price)}</b>
                    <Stock r={r} />
                    <div className="state">
                      <Badge table value={status(r)} />
                    </div>
                  </>
                )}
              </>
            )}
            <div className="tools">
              {(["view", "edit", "delete"] as const).map((a) => (
                <button
                  key={a}
                  aria-label={a + " " + r.title}
                  onClick={() => action(a)}
                >
                  <Icon
                    name={
                      a === "view" ? "eye" : a === "delete" ? "trash" : "edit"
                    }
                  />
                </button>
              ))}
            </div>
          </article>
        );
      })}
      {!shown.length && (
        <p className="empty-note">
          No {kind} {rows.length ? "match your filters" : "yet"}
        </p>
      )}
      <footer>
        <span>
          {selected.length
            ? selected.length + " selected"
            : "Showing " +
              (shown.length ? start + 1 : 0) +
              "–" +
              (start + shown.length) +
              " of " +
              filtered.length +
              " " +
              kind}
        </span>
        <button disabled={current === 1} onClick={() => P(current - 1)}>
          ‹
        </button>
        {Array.from({ length: count }, (_, i) => i + 1)
          .filter((n) => Math.abs(n - current) < 2)
          .map((n) => (
            <button
              key={n}
              aria-current={n === current ? "page" : undefined}
              onClick={() => P(n)}
            >
              {n}
            </button>
          ))}
        <button disabled={current === count} onClick={() => P(current + 1)}>
          ›
        </button>
      </footer>
    </section>
  );
}
