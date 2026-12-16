"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { PosProduct } from "@/types";
import { Logo } from "@/components/ui/Logo";
import { Badge } from "@/components/ui/primitives";

interface PosLine {
  product: PosProduct;
  qty: number;
}

type PaymentMethod = "Cash" | "Card" | "bKash" | "Nagad" | "Split Payment";

const SUB_TABS = [
  "New Sale (F1)",
  "Sales History",
  "Returns & Refunds",
  "Purchase Management",
  "Inventory",
  "Batch Tracking",
  "Expiry Tracking",
  "Suppliers",
  "Stock Transfer",
  "Cash Register",
  "Reports",
] as const;

export function PosTerminal({ products }: { products: PosProduct[] }) {
  const [activeTab, setActiveTab] = useState<string>("New Sale (F1)");
  const [branch, setBranch] = useState("Lazz Pharma — Dhanmondi 27");
  const [barcode, setBarcode] = useState("");
  const [query, setQuery] = useState("");
  const [lines, setLines] = useState<PosLine[]>(() =>
    products.slice(0, 2).map((p) => ({ product: p, qty: 1 }))
  );
  const [payment, setPayment] = useState<PaymentMethod>("Cash");
  const [discount, setDiscount] = useState(0);
  const [customer, setCustomer] = useState("Tanvir Ahmed (+880 1711-000482 · Member)");
  const [receipt, setReceipt] = useState<{
    id: string;
    total: number;
    lines: PosLine[];
    payment: PaymentMethod;
    customer: string;
    at: string;
  } | null>(null);
  const [error, setError] = useState("");

  const filtered = useMemo(() => {
    const q = (query || barcode).trim().toLowerCase();
    if (!q) return products;
    return products.filter((p) =>
      `${p.brandName} ${p.genericName} ${p.batch}`.toLowerCase().includes(q)
    );
  }, [products, query, barcode]);

  const subtotal = lines.reduce((sum, l) => sum + l.product.price * l.qty, 0);
  const safeDiscount = Math.min(Math.max(0, discount), subtotal);
  const grandTotal = Math.max(0, subtotal - safeDiscount);

  function addProduct(product: PosProduct) {
    setError("");
    setLines((prev) => {
      const idx = prev.findIndex((l) => l.product.id === product.id);
      if (idx === -1) return [...prev, { product, qty: 1 }];
      const next = [...prev];
      if (next[idx].qty < product.stock) {
        next[idx] = { ...next[idx], qty: next[idx].qty + 1 };
      }
      return next;
    });
  }

  function setQty(id: string, qty: number) {
    if (qty <= 0) {
      setLines((prev) => prev.filter((l) => l.product.id !== id));
      return;
    }
    setLines((prev) =>
      prev.map((l) =>
        l.product.id === id ? { ...l, qty: Math.min(qty, l.product.stock) } : l
      )
    );
  }

  function checkout() {
    if (lines.length === 0) {
      setError("Add at least one medicine to complete the sale.");
      return;
    }
    setError("");
    setReceipt({
      id: `INV-${Math.floor(100000 + Math.random() * 899999)}`,
      total: grandTotal,
      lines,
      payment,
      customer,
      at: new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }),
    });
    setLines([]);
    setDiscount(0);
  }

  return (
    <div className="min-h-screen bg-surface flex flex-col">
      {/* Top POS Bar matching Stitch */}
      <header className="sticky top-0 z-30 bg-surface-container-lowest border-b border-outline-variant">
        <div className="px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <Logo />
            <span className="font-label text-label-md text-on-surface-variant">POS</span>
            <select
              aria-label="Select Pharmacy Branch"
              value={branch}
              onChange={(e) => setBranch(e.target.value)}
              className="hidden sm:block px-3 py-1.5 rounded-[8px] bg-surface border border-outline-variant font-label text-label-md text-on-surface focus:border-primary focus:outline-none"
            >
              <option>Lazz Pharma — Dhanmondi 27</option>
              <option>Lazz Pharma — Gulshan 2</option>
              <option>Lazz Pharma — Uttara Sector 7</option>
            </select>
            <span className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary-container text-on-primary-container font-label text-label-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-secondary" aria-hidden="true" />
              Register #02 · Open
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="hidden lg:inline font-body text-body-sm text-on-surface-variant tabular-nums">
              /pos · Shift #SH-204
            </span>
            <div className="hidden md:flex items-center gap-2 pl-3 border-l border-outline-variant">
              <span className="w-8 h-8 rounded-full bg-primary-container text-primary flex items-center justify-center font-headline text-label-md font-bold">
                TI
              </span>
              <span className="flex flex-col leading-tight">
                <span className="font-label text-label-md text-on-surface">Tariqul Islam</span>
                <span className="font-body text-[11px] text-on-surface-variant">Cashier · Pharmacist</span>
              </span>
            </div>
            <Link
              href="/dashboard/pharmacy"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-[8px] bg-surface-container-lowest text-primary border border-outline-variant font-label text-label-md hover:bg-surface-container-low"
            >
              <span className="material-symbols-outlined text-body-lg" aria-hidden="true">exit_to_app</span>
              <span className="hidden sm:inline">Exit POS</span>
            </Link>
          </div>
        </div>

        {/* Sub-Navigation Bar matching Stitch */}
        <div className="px-4 sm:px-6 py-2 border-t border-outline-variant bg-surface-container-lowest flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {SUB_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1.5 rounded-[8px] font-label text-label-sm whitespace-nowrap transition-colors duration-100 ${
                activeTab === tab
                  ? "bg-primary text-on-primary"
                  : "text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </header>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 min-h-0">
        {/* Left: Barcode + Search + 2-Col Product Cards */}
        <section className="lg:col-span-8 p-4 sm:p-5 flex flex-col gap-4 min-w-0">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-on-surface-variant">Barcode Scanner [F2]</span>
              <div className="relative flex items-center">
                <span className="material-symbols-outlined absolute left-3 text-on-surface-variant text-title-md pointer-events-none" aria-hidden="true">
                  barcode_scanner
                </span>
                <input
                  type="text"
                  value={barcode}
                  onChange={(e) => setBarcode(e.target.value)}
                  placeholder="Scan barcode or enter SKU..."
                  className="w-full pl-10 pr-3 py-2 rounded-[8px] bg-surface-container-lowest border border-outline-variant font-body text-body-md text-on-surface focus:border-primary focus:outline-none"
                />
              </div>
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-on-surface-variant">Search Medicine [F3]</span>
              <div className="relative flex items-center">
                <span className="material-symbols-outlined absolute left-3 text-on-surface-variant text-title-md pointer-events-none" aria-hidden="true">
                  search
                </span>
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Brand, generic, or manufacturer..."
                  className="w-full pl-10 pr-3 py-2 rounded-[8px] bg-surface-container-lowest border border-outline-variant font-body text-body-md text-on-surface focus:border-primary focus:outline-none"
                />
              </div>
            </label>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {filtered.map((p, idx) => (
              <article
                key={p.id}
                className="bg-surface-container-lowest border border-outline-variant rounded-lg p-4 shadow-sm flex flex-col gap-3"
              >
                <div className="flex items-start gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={idx % 3 === 0 ? "/images/med_tablet.jpg" : idx % 3 === 1 ? "/images/med_capsule.jpg" : "/images/med_bottle.jpg"}
                    alt={p.brandName}
                    className="w-16 h-14 rounded-md object-cover border border-outline-variant shrink-0 bg-surface"
                  />
                  <div className="min-w-0 flex-1 flex flex-col gap-0.5">
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant={idx % 2 === 1 ? "warning" : "primary"}>
                        {idx % 2 === 1 ? "Rx Required" : "OTC"}
                      </Badge>
                      <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
                        Stock: {p.stock} strips
                      </span>
                    </div>
                    <h3 className="font-title text-title-md text-on-surface truncate mt-1">
                      {p.brandName} {p.strength}
                    </h3>
                    <p className="font-body text-body-sm text-on-surface-variant truncate">
                      {p.genericName} · {p.category}
                    </p>
                  </div>
                </div>

                <div className="flex items-end justify-between gap-3 pt-2 border-t border-outline-variant">
                  <div className="flex flex-col gap-1 flex-1 min-w-0">
                    <span className="font-body text-[11px] text-on-surface-variant">Batch</span>
                    <select
                      aria-label={`Batch for ${p.brandName}`}
                      defaultValue={p.batch}
                      className="px-2 py-1 rounded-[6px] bg-surface border border-outline-variant font-label text-label-sm text-on-surface tabular-nums"
                    >
                      <option value={p.batch}>{p.batch} (Exp {p.expiry})</option>
                    </select>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="block font-body text-[11px] text-on-surface-variant">Unit Price</span>
                    <span className="font-headline text-title-lg font-bold text-on-surface tabular-nums">
                      ৳ {p.price.toFixed(2)}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => addProduct(p)}
                  disabled={p.stock <= 0}
                  className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-[8px] bg-primary text-on-primary font-label text-label-md hover:opacity-95 disabled:opacity-50"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">add</span>
                  Add to Sale
                </button>
              </article>
            ))}
          </div>
        </section>

        {/* Right: Customer + Current Sale Cart + Payment + Complete Sale [F9] */}
        <aside className="lg:col-span-4 bg-surface-container-lowest border-t lg:border-t-0 lg:border-l border-outline-variant p-4 sm:p-5 flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="pos-customer" className="font-label text-label-md text-on-surface">
              Customer (F1)
            </label>
            <select
              id="pos-customer"
              value={customer}
              onChange={(e) => setCustomer(e.target.value)}
              className="w-full px-3 py-2 rounded-[8px] bg-surface border border-outline-variant font-body text-body-md text-on-surface focus:border-primary focus:outline-none"
            >
              <option>Tanvir Ahmed (+880 1711-000482 · Member)</option>
              <option>Walk-in Customer</option>
              <option>Sadia Islam (+880 1812-442109)</option>
            </select>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-outline-variant">
            <h2 className="font-headline text-title-lg text-on-surface">Current Sale Cart</h2>
            <Badge variant="primary">{lines.reduce((s, l) => s + l.qty, 0)} items</Badge>
          </div>

          <div className="flex-1 flex flex-col gap-2.5 overflow-y-auto min-h-[160px]">
            {lines.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center py-8 text-on-surface-variant">
                <span className="material-symbols-outlined text-headline-md mb-1" aria-hidden="true">shopping_cart</span>
                <p className="font-body text-body-sm">No items in cart. Click Add to Sale on any medicine.</p>
              </div>
            ) : (
              lines.map((l) => (
                <div key={l.product.id} className="p-3 rounded-[8px] bg-surface border border-outline-variant flex items-center justify-between gap-2">
                  <div className="min-w-0 flex-1">
                    <p className="font-title text-title-md text-on-surface truncate">
                      {l.product.brandName} {l.product.strength}
                    </p>
                    <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
                      Batch {l.product.batch} · ৳{l.product.price.toFixed(2)}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => setQty(l.product.id, l.qty - 1)}
                      className="w-7 h-7 rounded-[6px] border border-outline-variant bg-surface-container-lowest flex items-center justify-center"
                      aria-label="Decrease quantity"
                    >
                      -
                    </button>
                    <span className="w-6 text-center font-label text-label-md tabular-nums">{l.qty}</span>
                    <button
                      type="button"
                      onClick={() => setQty(l.product.id, l.qty + 1)}
                      className="w-7 h-7 rounded-[6px] border border-outline-variant bg-surface-container-lowest flex items-center justify-center"
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                  <span className="font-label text-label-lg text-on-surface tabular-nums w-16 text-right">
                    ৳{(l.product.price * l.qty).toFixed(2)}
                  </span>
                </div>
              ))
            )}
          </div>

          <div className="pt-3 border-t border-outline-variant flex flex-col gap-2 font-body text-body-md">
            <div className="flex items-center justify-between">
              <span className="text-on-surface-variant">Subtotal</span>
              <span className="tabular-nums text-on-surface">৳{subtotal.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-on-surface-variant">Discount (৳)</span>
              <input
                type="number"
                min={0}
                value={discount}
                onChange={(e) => setDiscount(Number(e.target.value) || 0)}
                className="w-20 px-2 py-1 rounded-[6px] bg-surface border border-outline-variant text-right tabular-nums"
              />
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-outline-variant">
              <span className="font-title text-title-md text-on-surface">Grand Total</span>
              <span className="font-headline text-headline-md font-bold text-primary tabular-nums">
                ৳ {grandTotal.toFixed(2)}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <span className="font-label text-label-md text-on-surface">Payment Method [F8]</span>
            <div className="grid grid-cols-3 gap-1.5">
              {(["Cash", "Card", "bKash", "Nagad", "Split Payment"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setPayment(m)}
                  className={`py-2 px-2 rounded-[8px] font-label text-label-sm border transition-colors duration-100 ${
                    payment === m
                      ? "bg-primary text-on-primary border-primary"
                      : "bg-surface border-outline-variant text-on-surface hover:border-primary"
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          {error && (
            <p className="font-body text-body-sm text-error">{error}</p>
          )}

          <button
            type="button"
            onClick={checkout}
            className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-[8px] bg-primary text-on-primary font-label text-label-lg hover:opacity-95"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">receipt_long</span>
            Complete Sale [F9]
          </button>
        </aside>
      </div>

      {/* Thermal Receipt Modal */}
      {receipt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <button
            type="button"
            aria-label="Close receipt"
            onClick={() => setReceipt(null)}
            className="absolute inset-0 bg-on-surface/50"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="receipt-title"
            className="relative w-full max-w-sm bg-surface-container-lowest border border-outline-variant rounded-lg p-6 flex flex-col gap-4"
          >
            <div className="text-center border-b border-outline-variant pb-3">
              <h2 id="receipt-title" className="font-headline text-title-lg text-on-surface">
                80mm Thermal Receipt
              </h2>
              <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
                {receipt.id} · {receipt.at}
              </p>
            </div>
            <p className="font-body text-body-sm text-on-surface-variant">Customer: {receipt.customer}</p>
            <div className="flex flex-col gap-1.5 border-y border-outline-variant py-3 font-body text-body-sm">
              {receipt.lines.map((l) => (
                <div key={l.product.id} className="flex justify-between gap-2">
                  <span>{l.product.brandName} × {l.qty}</span>
                  <span className="tabular-nums">৳{(l.product.price * l.qty).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between">
              <span className="font-title text-title-md text-on-surface">Paid via {receipt.payment}</span>
              <span className="font-headline text-title-lg font-bold text-primary tabular-nums">
                ৳{receipt.total.toFixed(2)}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setReceipt(null)}
              className="w-full py-2.5 rounded-[8px] bg-primary text-on-primary font-label text-label-lg"
            >
              Start Next Sale
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
