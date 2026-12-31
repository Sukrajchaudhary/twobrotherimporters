import { DeliveryFields, OrderItems } from "./OrderFields";
import { useRef, useState, useEffect, type FormEvent } from "react";
import type { Data, Row } from "./Shop";
import { request } from "./Shop";
import ImageUpload from "./ImageUpload";
import Icon from "./AdminIcon";
import {
  Badge,
  type Popup,
  lines,
  oid,
  total,
  money,
  stamp,
  status,
  stages,
  payments,
  visibility,
  localDay,
  date,
  person,
} from "./AdminData";
function Select({
  name,
  label,
  options,
  value,
}: {
  name: string;
  label: string;
  options: string[];
  value?: string;
}) {
  return (
    <label>
      {label}
      <span className="select-field">
        <select name={name} defaultValue={value}>
          {options.map((v) => (
            <option key={v}>{v}</option>
          ))}
        </select>
        <Icon name="arrow" />
      </span>
    </label>
  );
}
function ProductFields({ row }: { row?: Row }) {
  const [reference, set] = useState<{
    models: Row[];
    categories: { name: string; id: string }[];
  }>();
  useEffect(() => {
    fetch("/api/shop?editor=")
      .then((r) => r.json())
      .then((d) => set(d.reference))
      .catch(() => {});
  }, []);
  return (
    <>
      <label>
        Product name
        <input
          name="title"
          required
          maxLength={120}
          defaultValue={row?.title}
          placeholder="Enter product name"
          list="models"
          onChange={(e) => {
            const m = reference?.models.find((m) => m.title === e.target.value);
            if (!m || row) return;
            for (const key of ["category", "brand", "description"] as const) {
              const field = e.currentTarget.form!.elements.namedItem(
                key,
              ) as HTMLInputElement;
              if (!field.value) field.value = m[key] || "";
            }
          }}
        />
      </label>
      <datalist id="models">
        {reference?.models.map((m) => (
          <option key={m.title} value={m.title} />
        ))}
      </datalist>
      <label>
        SKU
        <input
          name="sku"
          required
          maxLength={80}
          defaultValue={row?.sku}
          placeholder="Enter unique SKU"
        />
      </label>
      <label>
        Category
        <span className="select-field">
          <input
            list="categories"
            maxLength={80}
            name="category"
            defaultValue={row?.category}
            placeholder="Enter category"
          />
          <Icon name="arrow" />
        </span>
      </label>
      <datalist id="categories">
        {reference?.categories.map((c) => (
          <option key={c.id} value={c.name} />
        ))}
      </datalist>
      <div className="pair">
        <label>
          Selling price (Rs.)
          <input
            name="price"
            type="number"
            min={1}
            required
            placeholder="Enter price"
            defaultValue={row?.price}
          />
        </label>
        <label>
          Stock quantity
          <input
            name="stock"
            type="number"
            min={0}
            placeholder="Enter quantity"
            defaultValue={row?.stock ?? ""}
          />
          {row && (
            <input type="hidden" name="stockWas" value={row.stock ?? ""} />
          )}
        </label>
      </div>
      <Select
        name="visibility"
        label="Status"
        options={visibility}
        value={row?.visibility}
      />
      <label>
        Description
        <textarea
          name="description"
          maxLength={1000}
          defaultValue={row?.description}
          placeholder="Enter a short description…"
        />
      </label>
      <details open={!!row?.brand}>
        <summary>Brand</summary>
        <input
          name="brand"
          aria-label="Brand"
          maxLength={80}
          defaultValue={row?.brand}
        />
      </details>
    </>
  );
}
function OrderFields({ row, data }: { row?: Row; data: Data }) {
  return (
    <>
      <DeliveryFields row={row} previous={data.orders} />
      <OrderItems products={data.products} row={row} />
      <h3>Order settings</h3>
      <label>
        Order date
        <input
          type="date"
          required
          name="date"
          defaultValue={localDay(row ? stamp(row) : Date.now())}
        />
      </label>
      <div className="pair">
        <Select
          name="status"
          label="Order status"
          options={stages}
          value={row ? status(row) : "Pending"}
        />
        <Select
          name="payment"
          label="Payment status"
          options={payments}
          value={row ? row.payment || "Unknown" : "Unpaid"}
        />
      </div>
    </>
  );
}
function Total({ amount }: { amount: number }) {
  return (
    <div className="sum">
      Order total<strong>{money(amount)}</strong>
    </div>
  );
}
function Details({
  row: r,
  kind,
  products,
}: {
  row: Row;
  kind: string;
  products: Row[];
}) {
  const orders = kind === "orders";
  const entries = orders
    ? [
        ["Order ID", oid(r)],
        ["Customer", person(r)],
        ...(r.source ? [["Source", r.source]] : []),
        ["Email", r.email],
        ["Phone", r.phone],
        ["Address", [r.address, r.city, r.district].filter(Boolean).join(", ")],
        ["Delivery notes", r.notes || "—"],
        ["Date", date(stamp(r))],
        ["Payment", <Badge detail value={r.payment || "Unknown"} />],
        ["Order status", <Badge detail value={status(r)} />],
      ]
    : kind === "products"
      ? [
          ["SKU", r.sku || "—"],
          ["Category", r.category || "Other"],
          ["Selling price", money(r.price)],
          ["Inventory", r.stock == null ? "Untracked" : r.stock + " in stock"],
        ]
      : [];
  return (
    <>
      {!orders && (
        <div className="item-preview">
          <img alt="" src={r.img} />
          <div>
            <h3>{r.title}</h3>
            {kind === "products" && <Badge detail value={status(r)} />}
          </div>
        </div>
      )}
      <dl>
        {entries.map(([label, value]) => (
          <div key={String(label)}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      {orders ? (
        <>
          <h3>Order items</h3>
          {lines(r).map((l) => {
            const img = products.find((p) => p.id === l.product)?.img;
            return (
              <div key={l.product} className="item-preview">
                {img && <img src={img} alt="" />}
                <div>
                  <b>{l.title}</b>
                  <small>
                    {l.qty} × {money(l.price)}
                  </small>
                </div>
                <b>{money(l.price * l.qty)}</b>
              </div>
            );
          })}
          <Total amount={total(r)} />
        </>
      ) : (
        kind === "products" && (
          <>
            <b>Description</b>
            <p>{r.description || "—"}</p>
          </>
        )
      )}
    </>
  );
}
export default function AdminDialog({
  popup,
  data,
  close,
  open,
  saved,
}: {
  popup: Popup;
  data: Data;
  close: () => void;
  open: (p: Popup) => void;
  saved: () => Promise<void>;
}) {
  const { action, kind, row } = popup;
  const ref = useRef<HTMLDialogElement>(null);
  const [busy, lock] = useState(false),
    [compressing, work] = useState(false),
    [error, warn] = useState("");
  useEffect(() => {
    const el = ref.current!;
    el.showModal();
    return () => el.close();
  }, []);
  const view = action === "view",
    del = action === "delete",
    orders = kind === "orders",
    noun = kind.slice(0, -1);
  const title = del
    ? "Delete " + noun + "?"
    : view
      ? orders
        ? "Order " + oid(row!)
        : kind === "products"
          ? "Product details"
          : "Banner details"
      : (row ? "Edit " : orders ? "Create " : "Add ") + noun;
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (view) {
      open({ ...popup, action: "edit" });
      return;
    }
    if (busy || compressing) return;
    const form = new FormData(e.currentTarget);
    if (orders && !del && !form.has("product")) {
      warn("Select at least one product.");
      return;
    }
    if (row) {
      form.set("id", row.id);
      if (orders) form.set("email", row.email);
    }
    form.set("kind", kind);
    form.set("action", del ? "delete" : "save");
    lock(true);
    try {
      await request(form);
      await saved();
    } catch (e) {
      warn(e instanceof Error ? e.message : "Save failed");
      lock(false);
    }
  }
  return (
    <dialog
      ref={ref}
      className={del ? "confirm" : "sheet"}
      aria-label={title}
      onCancel={(e) => {
        e.preventDefault();
        if (!busy) close();
      }}
    >
      <form onSubmit={submit}>
        {del ? (
          <div className="danger">
            <i className="red">
              <Icon name="deleteIcon" />
            </i>
            <h2>{title}</h2>
            <p>
              This will remove {orders ? oid(row!) : row?.title} from your{" "}
              {orders ? "orders" : "catalog"}. This cannot be undone here.
            </p>
          </div>
        ) : (
          <>
            <header>
              <button
                type="button"
                disabled={busy}
                aria-label="Close"
                onClick={close}
              >
                <Icon name="close" />
              </button>
              <h2>{title}</h2>
              <p>
                {orders
                  ? view
                    ? "Customer and fulfillment information."
                    : "Enter customer, items and order details."
                  : view
                    ? "Catalog item information."
                    : row
                      ? "Update " + noun + " information."
                      : "Add a new " +
                        (kind === "products"
                          ? "item to your catalog."
                          : "homepage banner.")}
              </p>
            </header>
            <div className="fields">
              {view ? (
                <Details row={row!} kind={kind} products={data.products} />
              ) : orders ? (
                <OrderFields row={row} data={data} />
              ) : (
                <>
                  <ImageUpload
                    compact={noun}
                    current={row?.img}
                    onBusy={work}
                  />
                  {kind === "products" ? (
                    <ProductFields row={row} />
                  ) : (
                    <label>
                      Banner alt text
                      <input required name="title" defaultValue={row?.title} />
                    </label>
                  )}
                </>
              )}
            </div>
          </>
        )}
        {error && (
          <p className="problem" role="alert">
            {error}
          </p>
        )}
        <footer>
          <button
            type="button"
            disabled={busy}
            className="secondary"
            onClick={close}
          >
            <Icon name="cancel" />
            {view ? "Close" : "Cancel"}
          </button>
          <button disabled={busy || compressing} className="primary">
            <Icon
              name={
                del ? "deleteWhite" : view ? "editWhite" : row ? "save" : "plus"
              }
            />
            {busy
              ? "Saving…"
              : del
                ? "Delete"
                : view
                  ? "Edit " + noun
                  : row
                    ? "Save changes"
                    : title}
          </button>
        </footer>
      </form>
    </dialog>
  );
}
