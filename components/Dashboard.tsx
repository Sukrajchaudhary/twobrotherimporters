import { useState, useEffect } from "react";
import type { Data, Kind, Row } from "./Shop";
import Icon, { type IconName } from "./AdminIcon";
import {
  type View,
  type Popup,
  Avatar,
  Badge,
  Stock,
  money,
  oid,
  person,
  status,
  stamp,
  localDay,
  date,
  total,
  exportRows,
} from "./AdminData";
import Records from "./Records";
import AdminDialog from "./AdminDialog";
import "./commerce.css";
import "./commerce-mobile.css";

const screens = {
  overview: ["Store overview", "Here’s what’s happening in your store."],
  products: ["Products", "Manage your product catalog, pricing and inventory."],
  orders: ["Orders", "Track, manage and fulfill your customer orders."],
  banners: ["Banners", "Manage your homepage promotions."],
};
const links = ["overview", "products", "orders"] as const;
const icons: IconName[][] = [
  ["gridNav", "gridActive", "mobileGrid", "mobileGridActive"],
  ["boxNav", "boxActive", "mobileBox", "mobileBoxActive"],
  ["bagNav", "bagActive", "mobileBag", "mobileBagActive"],
];
type Metric = [string, string | number, string, IconName, string];
export default function Dashboard({
  data,
  refresh,
  logout,
}: {
  data: Data;
  refresh: () => Promise<void>;
  logout: () => void;
}) {
  const [view, select] = useState<View>(() => {
    const key = location.hash.slice(1);
    return Object.hasOwn(screens, key) ? (key as View) : "overview";
  });
  const [menu, toggle] = useState(false),
    [popup, open] = useState<Popup>(),
    [message, warn] = useState(""),
    [csv, setCsv] = useState<Row[]>([]);
  useEffect(() => {
    function navigate() {
      const k = location.hash.slice(1);
      select(Object.hasOwn(screens, k) ? (k as View) : "overview");
      toggle(false);
      warn("");
    }
    window.addEventListener("hashchange", navigate);
    return () => window.removeEventListener("hashchange", navigate);
  }, []);
  function go(k: View) {
    location.hash = k;
    select(k);
    toggle(false);
  }
  const { products, orders } = data,
    now = Date.now(),
    name = data.email
      .split("@")[0]
      .replace(/[._-]/g, " ")
      .replace(/\b\w/g, (c) => c.toUpperCase());
  const pending = orders.filter((r) => status(r) === "Pending").length;
  const paid = orders.filter(
    (r) => r.payment === "Paid" && status(r) !== "Cancelled",
  );
  const alerts = products
    .filter((r) => status(r) === "Active" && r.stock != null && r.stock < 10)
    .sort((a, b) => a.stock! - b.stock!);
  const active = products.filter((r) => status(r) === "Active").length;
  const stats: Metric[] =
    view === "overview"
      ? [
          [
            "Paid revenue",
            money(paid.reduce((n, r) => n + total(r), 0)),
            "Excludes cancelled orders",
            "check",
            "green",
          ],
          ["Total orders", orders.length, "All customer orders", "box", "blue"],
          ["Active products", active, "Published items", "box", "blue"],
          [
            "Inventory alerts",
            alerts.length,
            "Low or out of stock",
            "alert",
            "amber",
          ],
        ]
      : view === "orders"
        ? [
            ["Total orders", orders.length, "All orders", "box", "blue"],
            [
              "Pending orders",
              pending,
              "Awaiting confirmation",
              "alert",
              "amber",
            ],
            [
              "In fulfillment",
              orders.filter((r) =>
                ["Processing", "Shipped"].includes(status(r)),
              ).length,
              "Being fulfilled",
              "box",
              "blue",
            ],
            [
              "Delivered",
              orders.filter((r) => status(r) === "Delivered").length,
              "Successfully delivered",
              "check",
              "green",
            ],
          ]
        : [
            [
              "Total products",
              products.length,
              "All catalog items",
              "box",
              "blue",
            ],
            ["Active products", active, "Published to store", "check", "green"],
            [
              "Low stock",
              alerts.filter((r) => r.stock).length,
              "Less than 10 units",
              "alert",
              "amber",
            ],
            [
              "Out of stock",
              alerts.filter((r) => !r.stock).length,
              "Needs restocking",
              "redBox",
              "red",
            ],
          ];
  function nav(mobile = false) {
    return links.map((k, i) => (
      <button
        key={k}
        aria-current={view === k ? "page" : undefined}
        onClick={() => go(k)}
      >
        <Icon name={icons[i][(mobile ? 2 : 0) + (view === k ? 1 : 0)]} />
        {k}
        {!mobile && k === "orders" && pending > 0 && <small>{pending}</small>}
      </button>
    ));
  }
  return (
    <main className="commerce">
      {menu && (
        <button
          aria-label="Close menu"
          className="scrim"
          onClick={() => toggle(false)}
        />
      )}
      <aside className={menu ? "expanded" : ""}>
        <a
          href="/"
          className="logo"
          aria-label="2 Brothers Importers storefront"
        >
          <img
            className="size-12 rounded-full bg-white object-contain p-1"
            src="/c15be5a51b8a9753.png"
            alt=""
          />
          <span>
            <strong>2 BROTHERS</strong>
            <small>IMPORTERS</small>
          </span>
        </a>
        <h4>Workspace</h4>
        <nav>{nav()}</nav>
        <div className="bottom">
          <button onClick={() => go("banners")} className="workspace">
            <Icon name="info" />
            <span>
              Store banners<small>Manage homepage images</small>
            </span>
          </button>
          <button className="profile" onClick={logout} title="Sign out">
            <Avatar name={name} />
            <span>
              {name}
              <small>Store admin · Sign out</small>
            </span>
          </button>
        </div>
      </aside>
      <header>
        <button
          aria-label="Open menu"
          className="hamb"
          onClick={() => toggle(true)}
        >
          <Icon name="menu" />
        </button>
        <a href="/">
          <img
            className="size-9 object-contain"
            src="/c15be5a51b8a9753.png"
            alt="2 Brothers Importers"
          />
          Store
          <Icon name="chevron" />
        </a>
        <img
          className="mobile-brand size-9 object-contain"
          src="/c15be5a51b8a9753.png"
          alt="2 Brothers Importers"
        />
        <b>{view}</b>
        <span className="today">
          <Icon name="calendar" />
          {new Date(now).toLocaleDateString("en-US", {
            timeZone: "Asia/Kathmandu",
            month: "long",
            day: "numeric",
            year: "numeric",
          })}
        </span>
        <button title="Sign out" aria-label="Sign out" onClick={logout}>
          <Avatar name={name} />
        </button>
      </header>
      <div className="content">
        <div className="heading">
          <div>
            <h1>{screens[view][0]}</h1>
            <p>
              {view === "overview" ? (
                <>
                  Welcome back, {name.split(" ")[0]}.{" "}
                  <span>{screens.overview[1]}</span>
                </>
              ) : (
                screens[view][1]
              )}
            </p>
          </div>
          <div className="actions">
            {view === "overview" ? (
              <button className="primary" onClick={() => go("orders")}>
                <Icon name="bag" />
                View orders
              </button>
            ) : (
              <>
                {view !== "banners" && (
                  <button
                    className="secondary"
                    onClick={() => exportRows(csv, view === "orders")}
                  >
                    <Icon name="download" />
                    Export CSV
                  </button>
                )}
                <button
                  className="primary"
                  onClick={() => open({ action: "create", kind: view })}
                >
                  <Icon name="plus" />
                  {view === "products"
                    ? "Add product"
                    : view === "orders"
                      ? "Create order"
                      : "Add banner"}
                </button>
              </>
            )}
          </div>
        </div>
        {message && <p role="status">{message}</p>}
        {view !== "banners" && (
          <div className="metrics">
            {stats.map(([label, value, note, icon, color]) => (
              <section className="panel" key={label}>
                <i className={color}>
                  <Icon name={icon} />
                </i>
                {label}
                <strong>{value}</strong>
                <small>{note}</small>
              </section>
            ))}
          </div>
        )}
        {view === "overview" ? (
          <Overview {...{ alerts, paid, orders, now, go, open }} />
        ) : (
          <Records
            key={view}
            kind={view}
            data={data}
            open={open}
            setCsv={setCsv}
          />
        )}
      </div>
      <nav className="dock">{nav(true)}</nav>
      {popup && (
        <AdminDialog
          key={popup.action + popup.kind}
          {...{ popup, data, open }}
          close={() => open(undefined)}
          saved={async () => {
            open(undefined);
            warn("Updating…");
            try {
              await refresh();
              warn("");
            } catch {
              warn("Saved. Refresh to reload your data.");
            }
          }}
        />
      )}
    </main>
  );
}
function Overview({
  alerts,
  paid,
  orders,
  now,
  go,
  open,
}: {
  alerts: Row[];
  paid: Row[];
  orders: Row[];
  now: number;
  go: (k: Kind) => void;
  open: (p: Popup) => void;
}) {
  const week = Array.from({ length: 7 }, (_, i) => {
    const time = now - (6 - i) * 86400000;
    return {
      day: date(time).split(" ").slice(0, 2),
      value: paid
        .filter((r) => localDay(stamp(r)) === localDay(time))
        .reduce((n, r) => n + total(r), 0),
    };
  });
  const max = Math.max(0, ...week.map((d) => d.value));
  return (
    <>
      <div className="insights">
        <section className="panel graph">
          <h2>Weekly revenue</h2>
          <p>
            Paid orders · {week[0].day[1]} {week[0].day[0]}–
            {week[6].day[1] !== week[0].day[1] ? week[6].day[1] + " " : ""}
            {week[6].day[0]}
          </p>
          <div className="plot">
            {[0, 1, 2, 3, 4].map((i) => (
              <div key={i} className="rule" style={{ top: i * 25 + "%" }}>
                <small>
                  {max
                    ? Intl.NumberFormat("en", { notation: "compact" }).format(
                        (max * (4 - i)) / 4,
                      )
                    : i === 4
                      ? "0"
                      : ""}
                </small>
              </div>
            ))}
            {week.map((d) => (
              <div key={d.day.join()} className="bar" title={money(d.value)}>
                <i
                  style={{ height: (max ? (100 * d.value) / max : 0) + "%" }}
                />
                <small>
                  {d.day[0]} <span>{d.day[1]}</span>
                </small>
              </div>
            ))}
            {!max && <div className="no-sales">No paid orders this week</div>}
          </div>
        </section>
        <section className="panel alerts">
          <button className="link" onClick={() => go("products")}>
            View products
          </button>
          <h2>Inventory alerts</h2>
          <p>Items with fewer than 10 units in stock.</p>
          {!alerts.length && <p className="empty-note">No low-stock alerts</p>}
          {alerts.slice(0, 3).map((r) => (
            <button
              className="alert-row"
              key={r.id}
              onClick={() => open({ kind: "products", action: "view", row: r })}
            >
              <img className="thumb" src={r.img} alt="" />
              <span>
                <b>{r.title}</b>
                <small>{r.sku || "No SKU"}</small>
              </span>
              <Stock r={r} />
            </button>
          ))}
        </section>
      </div>
      <section className="panel recent">
        <div>
          <button className="link" onClick={() => go("orders")}>
            View all orders
          </button>
          <h2>Recent orders</h2>
          <p>The latest orders from customers.</p>
        </div>
        <div className="recent-row labels">
          <span>Order ID</span>
          <span>Customer</span>
          <span>Date</span>
          <span>Total</span>
          <span>Status</span>
        </div>
        {orders.slice(0, 3).map((r) => (
          <button
            key={r.id}
            className="recent-row"
            onClick={() => open({ kind: "orders", action: "view", row: r })}
          >
            <b className="link">{oid(r)}</b>
            <b>{person(r)}</b>
            <time>{date(stamp(r))}</time>
            <b>{money(total(r))}</b>
            <Badge value={status(r)} />
          </button>
        ))}
        {!orders.length && <p className="empty-note">No orders yet</p>}
      </section>
    </>
  );
}
