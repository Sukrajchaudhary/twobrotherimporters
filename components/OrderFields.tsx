import { useState } from "react";
import type { Row } from "./Shop";
import "./order-fields.css";
import { lines, money, status } from "./AdminData";
import { Minus, Plus, Search, Trash2 } from "lucide-react";

export type Choice = { id: string; qty: number };
export function readCart(): Choice[] {
  try {
    const raw = JSON.parse(localStorage.getItem("tbi-cart") || "{}");
    return Object.keys(raw)
      .filter((k) => Number.isInteger(raw[k]) && raw[k] > 0)
      .map((id) => ({ id, qty: raw[id] }));
  } catch {
    return [];
  }
}
export function clearOrdered(form: FormData) {
  try {
    const basket = new Map(readCart().map((l) => [l.id, l.qty]));
    form.getAll("product").forEach((entry, i) => {
      const id = String(entry),
        left = (basket.get(id) || 0) - Number(form.getAll("qty")[i]);
      if (left > 0) basket.set(id, left);
      else basket.delete(id);
    });
    localStorage.setItem(
      "tbi-cart",
      JSON.stringify(Object.fromEntries(basket)),
    );
  } catch {}
}
export function DeliveryFields({
  row,
  email,
  previous = [],
}: {
  row?: Row;
  email?: string;
  previous?: Row[];
}) {
  const [copy, choose] = useState("");
  const seen = new Set<string>();
  const known = previous.filter((r) => {
    const key = JSON.stringify([
      r.email,
      r.customer,
      r.address,
      r.city,
      r.district,
    ]);
    if (!r.customer || !r.email || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
  const details = row || known.find((r) => r.id === copy);
  return (
    <section className="delivery-fields">
      <h3>Customer information</h3>
      {!row && known.length > 0 && (
        <label>
          {email ? "Use a previous address" : "Returning customer"}
          <select value={copy} onChange={(e) => choose(e.target.value)}>
            <option value="">Enter new details</option>
            {known.map((r) => (
              <option key={r.id} value={r.id}>
                {r.customer} · {email ? r.address : r.email + " · " + r.address}
              </option>
            ))}
          </select>
        </label>
      )}
      <div className="delivery-fields" key={copy}>
        <label>
          Full name
          <input
            name="customer"
            required
            minLength={2}
            maxLength={120}
            autoComplete="name"
            placeholder="Recipient’s full name"
            defaultValue={details?.customer}
          />
        </label>
        <div className="delivery-pair">
          <label>
            Email
            <input
              name="email"
              type="email"
              required
              maxLength={254}
              autoComplete="email"
              readOnly={!!row || !!email}
              defaultValue={email || details?.email}
              placeholder="name@example.com"
            />
          </label>
          <label>
            Phone number
            <input
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              maxLength={25}
              placeholder="+977 98XXXXXXXX"
              defaultValue={details?.phone}
              onChange={(e) => {
                const s = e.currentTarget.value;
                e.currentTarget.setCustomValidity(
                  /^\+?[0-9() -]+$/.test(s) &&
                    /^[0-9]{7,15}$/.test(s.replace(/\D/g, ""))
                    ? ""
                    : "Enter a phone number with 7 to 15 digits.",
                );
              }}
            />
          </label>
        </div>
        <h3>Delivery details</h3>
        <div className="delivery-pair">
          <label>
            District
            <input
              name="district"
              required={!row || !!row.district}
              maxLength={80}
              autoComplete="address-level1"
              placeholder="District"
              defaultValue={details?.district}
            />
          </label>
          <label>
            City or municipality
            <input
              name="city"
              required={!row || !!row.city}
              maxLength={100}
              autoComplete="address-level2"
              placeholder="City or municipality"
              defaultValue={details?.city}
            />
          </label>
        </div>
        <label>
          Street and area
          <input
            name="address"
            required
            maxLength={500}
            autoComplete="street-address"
            placeholder="House, street, ward or locality"
            defaultValue={details?.address}
          />
        </label>
        <label>
          Delivery notes{" "}
          <span className="font-normal text-slate-500">(optional)</span>
          <textarea
            name="notes"
            maxLength={500}
            rows={2}
            placeholder="Landmark or instructions for delivery"
            defaultValue={row?.notes}
          />
        </label>
      </div>
    </section>
  );
}
export function OrderItems({
  products,
  row,
  initial = [],
}: {
  products: Row[];
  row?: Row;
  initial?: Choice[];
}) {
  const [items, set] = useState<Choice[]>(() =>
    row ? lines(row).map((l) => ({ id: l.product, qty: l.qty })) : initial,
  );
  const [query, search] = useState(""),
    [expanded, toggle] = useState(!items.length);
  const options = products
    .filter((p) => status(p) === "Active")
    .map((p) => ({
      id: p.id,
      title: p.title,
      img: p.img,
      sku: p.sku,
      price: p.price,
      stock: p.stock,
      category: p.category,
    }));
  if (row)
    for (const item of lines(row)) {
      const p = options.find((p) => p.id === item.product);
      if (p) {
        p.price = item.price;
        p.title = item.title;
        if (p.stock != null) p.stock = Math.max(p.stock, item.qty);
      } else
        options.push({
          id: item.product,
          title: item.title,
          img: "",
          sku: undefined,
          price: item.price,
          stock: item.qty,
          category: undefined,
        });
    }
  const get = (id: string) => options.find((p) => p.id === id);
  const available = options.filter(
    (p) =>
      !items.some((l) => l.id === p.id) &&
      [p.title, p.sku, p.category]
        .join(" ")
        .toLowerCase()
        .includes(query.toLowerCase().trim()),
  );
  const invalid = items.some(
    (l) =>
      !get(l.id) || l.qty > Math.min(99, get(l.id)?.stock ?? 99) || l.qty < 1,
  );
  const amount = items.reduce((n, l) => n + (get(l.id)?.price || 0) * l.qty, 0);
  const count = items.reduce((n, l) => n + l.qty, 0);
  function change(id: string, qty: number) {
    set(items.map((l) => (l.id === id ? { id, qty } : l)));
  }
  return (
    <section className="order-items">
      <div className="order-heading">
        <h3>Order items</h3>
        <span>
          {count} {count === 1 ? "unit" : "units"}
        </span>
      </div>
      {items.map(({ id, qty }) => {
        const p = get(id),
          max = Math.min(99, p?.stock ?? 99);
        return (
          <div key={id} className="order-entry">
            <input type="hidden" name="product" value={id} />
            <input type="hidden" name="unitPrice" value={p?.price ?? ""} />
            {p?.img && <img src={p.img} alt="" />}
            <div className="order-name">
              <b>{p?.title || "Product no longer available"}</b>
              <small>
                {p && money(p.price) + " each"}
                {p?.sku && " · " + p.sku}
              </small>
            </div>
            <button
              type="button"
              aria-label={"Remove " + (p?.title || "item")}
              className="remove-line"
              onClick={() => {
                set(items.filter((l) => l.id !== id));
                if (items.length === 1) toggle(true);
              }}
            >
              <Trash2 size={16} />
            </button>
            <div className="quantity">
              <button
                type="button"
                aria-label="Decrease quantity"
                disabled={qty <= 1}
                onClick={() => change(id, qty - 1)}
              >
                <Minus size={14} />
              </button>
              <input
                aria-label="Quantity"
                name="qty"
                type="number"
                required
                min={1}
                max={max}
                value={qty || ""}
                onChange={(e) => change(id, Number(e.target.value))}
              />
              <button
                type="button"
                aria-label="Increase quantity"
                disabled={qty >= max}
                onClick={() => change(id, qty + 1)}
              >
                <Plus size={14} />
              </button>
            </div>
            <strong>{p ? money(p.price * qty) : "—"}</strong>
            {(!p || qty > max) && (
              <small className="line-warning">
                {!p || !max
                  ? "Unavailable. Remove this item to continue."
                  : "Maximum quantity: " + max}
              </small>
            )}
          </div>
        );
      })}
      {items.length < 30 && (
        <button
          type="button"
          className="add-line"
          onClick={() => toggle(!expanded)}
        >
          <Plus size={16} />
          {expanded ? "Close product list" : "Add item"}
        </button>
      )}
      {expanded && items.length < 30 && (
        <div className="picker">
          <label>
            <Search size={16} />
            <input
              aria-label="Search products"
              type="search"
              placeholder="Search by product or SKU"
              value={query}
              onKeyDown={(e) => {
                if (e.key === "Enter") e.preventDefault();
              }}
              onChange={(e) => search(e.target.value)}
            />
          </label>
          <div>
            {available.map((p) => (
              <button
                type="button"
                key={p.id}
                disabled={p.stock === 0}
                onClick={() => {
                  set([...items, { id: p.id, qty: 1 }]);
                  search("");
                  toggle(false);
                }}
              >
                {p.img && <img alt="" src={p.img} />}
                <span>
                  {p.title}
                  <small>
                    {[
                      p.sku,
                      p.stock == null
                        ? ""
                        : p.stock === 0
                          ? "Out of stock"
                          : p.stock + " in stock",
                    ]
                      .filter(Boolean)
                      .join(" · ")}
                  </small>
                </span>
                <b>{money(p.price)}</b>
              </button>
            ))}
            {!available.length && <p>No other matching products</p>}
          </div>
        </div>
      )}
      {(!items.length || invalid) && (
        <p className="line-warning">
          {!items.length
            ? "Select at least one product."
            : "Check the items and quantities before submitting."}
        </p>
      )}
      <div className="order-amount" aria-live="polite">
        Item total <strong>{money(amount)}</strong>
      </div>
    </section>
  );
}
