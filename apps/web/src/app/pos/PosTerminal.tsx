"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import type { PosProduct } from "@/types";
import { Logo } from "@/components/ui/Logo";
import { Badge } from "@/components/ui/primitives";

interface PosLine {
  product: PosProduct;
  qty: number;
}

type PaymentMethod = "Cash" | "bKash" | "Card" | "Nagad";

const CATEGORY_TABS = ["All", "General Medicine", "Diabetes Care", "Heart Care", "Respiratory & Allergy", "Gastric & Digestive"] as const;

export function PosTerminal({ products }: { products: PosProduct[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");
  const [lines, setLines] = useState<PosLine[]>([]);
  const [payment, setPayment] = useState<PaymentMethod>("Cash");
  const [discount, setDiscount] = useState(0);
  const [customer, setCustomer] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [now, setNow] = useState<Date | null>(null);
  const [receipt, setReceipt] = useState<{ id: string; total: number; lines: PosLine[]; payment: PaymentMethod; customer: string; at: string } | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setNow(new Date());
    const t = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(t);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      if (category !== "All" && p.category !== category) return false;
      if (q && !`${p.brandName} ${p.genericName} ${p.batch}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [products, query, category]);

  const subtotal = lines.reduce((s, l) => s + l.product.price * l.qty, 0);
  const discountValue = Math.min(Math.max(discount, 0), subtotal);
  const total = subtotal - discountValue;
  const itemCount = lines.reduce((s, l) => s + l.qty, 0);

  function addProduct(product: PosProduct) {
    setError("");
    setLines((prev) => {
      const existing = prev.find((l) => l.product.id === product.id);
      if (existing) {
        if (existing.qty >= product.stock) {
          setError(`Only ${product.stock} units of ${product.brandName} are in stock.`);
          return prev;
        }
        return prev.map((l) => (l.product.id === product.id ? { ...l, qty: Math.min(product.stock, l.qty + 1) } : l));
      }
      return [...prev, { product, qty: 1 }];
    });
  }

  function setQty(id: string, qty: number) {
    setError("");
    if (qty <= 0) {
      setLines((prev) => prev.filter((l) => l.product.id !== id));
      return;
    }
    setLines((prev) =>
      prev.map((l) =>
        l.product.id === id ? { ...l, qty: Math.min(l.product.stock, qty) } : l,
      ),
    );
  }

  function clearSale() {
    setLines([]);
    setDiscount(0);
    setCustomer("");
    setCustomerPhone("");
    setError("");
  }

  function completeSale() {
    if (lines.length === 0) {
      setError("Add at least one medicine to the cart before completing the sale.");
      return;
    }
    if (customerPhone && !/^(\+8801|01)[3-9]\d{8}$/.test(customerPhone.replace(/[\s-]/g, ""))) {
      setError("Enter a valid Bangladeshi mobile number or leave it empty for a walk-in customer.");
      return;
    }
    const id = `INV-${String(Math.floor(10000 + Math.random() * 89999))}`;
    setReceipt({
      id,
      total,
      lines,
      payment,
      customer: customer.trim() || "Walk-in Customer",
      at: now ? now.toLocaleString("en-GB", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }) : "",
    });
    setLines([]);
    setDiscount(0);
    setCustomer("");
    setCustomerPhone("");
    setError("");
  }

  return (
    <div className="min-h-screen bg-surface flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-surface-container-lowest border-b border-outline-variant">
        <div className="px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <Logo />
            <span className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary-container text-on-primary-container font-label text-label-md whitespace-nowrap">
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">point_of_sale</span>
              Pharmacy POS
            </span>
            <span className="hidden lg:inline font-body text-body-sm text-on-surface-variant truncate">
              Lazz Pharma — Dhanmondi 27 · Counter 1
            </span>
          </div>
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <span className="hidden sm:inline font-body text-body-sm text-on-surface-variant tabular-nums">
              {now ? now.toLocaleString("en-GB", { weekday: "short", day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit", second: "2-digit" }) : "—"}
            </span>
            <span className="hidden md:flex items-center gap-2 pl-3 border-l border-outline-variant">
              <span className="w-8 h-8 rounded-full bg-primary-container text-primary flex items-center justify-center font-headline text-label-lg font-bold">
                RU
              </span>
              <span className="flex flex-col leading-tight">
                <span className="font-label text-label-md text-on-surface">Rahim Uddin</span>
                <span className="font-body text-body-sm text-on-surface-variant">Cashier</span>
              </span>
            </span>
            <Link
              href="/dashboard/pharmacy"
              className="inline-flex items-center gap-1 px-3 py-2 rounded-[8px] bg-surface-container-lowest text-primary border border-outline-variant font-label text-label-md hover:bg-surface-container-low"
            >
              <span className="material-symbols-outlined text-body-lg" aria-hidden="true">exit_to_app</span>
              <span className="hidden sm:inline">Exit POS</span>
            </Link>
          </div>
        </div>
      </header>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 min-h-0">
        {/* Catalog */}
        <section className="lg:col-span-7 xl:col-span-8 p-4 sm:p-5 flex flex-col gap-4 min-w-0">
          <div className="flex flex-col gap-3">
            <label className="relative flex items-center">
              <span className="sr-only">Search medicines by name, generic or batch</span>
              <span aria-hidden="true" className="material-symbols-outlined absolute left-3.5 text-on-surface-variant text-title-lg pointer-events-none">search</span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search medicine by brand, generic or batch number..."
                className="w-full pl-11 pr-4 py-3 rounded-[8px] bg-surface-container-lowest border border-outline-variant font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              />
              <kbd className="hidden sm:inline absolute right-3 px-1.5 py-0.5 rounded border border-outline-variant bg-surface font-label text-label-sm text-on-surface-variant">
                F2
              </kbd>
            </label>
            <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1" role="tablist" aria-label="Product category">
              {CATEGORY_TABS.map((c) => (
                <button
                  key={c}
                  type="button"
                  role="tab"
                  aria-selected={category === c}
                  onClick={() => setCategory(c)}
                  className={`shrink-0 px-3 py-1.5 rounded-full font-label text-label-md border transition-colors duration-100 ${
                    category === c
                      ? "bg-primary text-on-primary border-primary"
                      : "bg-surface-container-lowest text-on-surface-variant border-outline-variant hover:border-primary"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-10 flex flex-col items-center gap-2 text-center">
              <span className="material-symbols-outlined text-headline-md text-on-surface-variant" aria-hidden="true">search_off</span>
              <p className="font-title text-title-md text-on-surface">No products found</p>
              <p className="font-body text-body-sm text-on-surface-variant">Try a different name, generic or batch number.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-2 xl:grid-cols-3 gap-3">
              {filtered.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => addProduct(p)}
                  disabled={p.stock === 0}
                  className="text-left bg-surface-container-lowest border border-outline-variant rounded-lg p-3.5 flex flex-col gap-2 hover:border-primary transition-colors duration-100 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="w-9 h-9 rounded-[8px] bg-primary-container text-primary flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">medication</span>
                    </span>
                    {p.stock <= 10 ? (
                      <Badge variant="error">Low · {p.stock}</Badge>
                    ) : (
                      <span className="font-label text-label-md text-on-surface-variant tabular-nums">{p.stock} in stock</span>
                    )}
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="font-title text-title-md text-on-surface">{p.brandName}</span>
                    <span className="font-body text-body-sm text-on-surface-variant">{p.genericName}</span>
                  </div>
                  <div className="mt-auto flex items-center justify-between gap-2 pt-2 border-t border-outline-variant">
                    <span className="font-headline text-title-lg font-bold text-on-surface tabular-nums">৳{p.price}</span>
                    <span className="inline-flex items-center gap-1 font-label text-label-md text-primary">
                      <span className="material-symbols-outlined text-body-lg" aria-hidden="true">add_circle</span>
                      Add
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </section>

        {/* Cart panel */}
        <aside className="lg:col-span-5 xl:col-span-4 border-t lg:border-t-0 lg:border-l border-outline-variant bg-surface-container-lowest flex flex-col min-h-0 lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)]">
          <div className="p-4 sm:p-5 border-b border-outline-variant flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-headline text-title-lg text-on-surface">Current Sale</h2>
              <div className="flex items-center gap-2">
                <Badge variant="primary">{itemCount} item{itemCount === 1 ? "" : "s"}</Badge>
                {lines.length > 0 && (
                  <button type="button" onClick={clearSale} className="font-label text-label-md text-error hover:underline">
                    Clear
                  </button>
                )}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-on-surface-variant">Customer name (optional)</span>
                <input
                  value={customer}
                  onChange={(e) => setCustomer(e.target.value)}
                  placeholder="Walk-in Customer"
                  className="w-full px-3 py-2 rounded-[8px] bg-surface border border-outline-variant font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-on-surface-variant">Mobile (for SMS receipt)</span>
                <input
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="01711-000482"
                  className="w-full px-3 py-2 rounded-[8px] bg-surface border border-outline-variant font-body text-body-md text-on-surface placeholder:text-on-surface-variant tabular-nums focus:border-primary focus:outline-none"
                />
              </label>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 sm:p-5 flex flex-col gap-2.5">
            {lines.length === 0 ? (
              <div className="flex flex-col items-center justify-center gap-2 py-10 text-center">
                <span className="w-14 h-14 rounded-full bg-primary-container text-primary flex items-center justify-center">
                  <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">shopping_cart</span>
                </span>
                <p className="font-title text-title-md text-on-surface">No items in this sale</p>
                <p className="font-body text-body-sm text-on-surface-variant max-w-[220px]">
                  Tap a medicine on the left to add it to the bill.
                </p>
              </div>
            ) : (
              lines.map((l) => (
                <div key={l.product.id} className="p-3 rounded-[8px] bg-surface border border-outline-variant flex flex-col gap-2">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-title text-title-md text-on-surface truncate">{l.product.brandName}</p>
                      <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
                        ৳{l.product.price} · Batch {l.product.batch}
                      </p>
                    </div>
                    <button
                      type="button"
                      aria-label={`Remove ${l.product.brandName}`}
                      onClick={() => setQty(l.product.id, 0)}
                      className="text-on-surface-variant hover:text-error shrink-0"
                    >
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">close</span>
                    </button>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="inline-flex items-center rounded-[8px] border border-outline-variant bg-surface-container-lowest">
                      <button
                        type="button"
                        aria-label="Decrease quantity"
                        onClick={() => setQty(l.product.id, l.qty - 1)}
                        className="w-8 h-8 flex items-center justify-center text-on-surface"
                      >
                        <span className="material-symbols-outlined text-title-md" aria-hidden="true">remove</span>
                      </button>
                      <span className="w-8 text-center font-label text-label-lg tabular-nums">{l.qty}</span>
                      <button
                        type="button"
                        aria-label="Increase quantity"
                        onClick={() => setQty(l.product.id, l.qty + 1)}
                        className="w-8 h-8 flex items-center justify-center text-on-surface disabled:opacity-40"
                        disabled={l.qty >= l.product.stock}
                      >
                        <span className="material-symbols-outlined text-title-md" aria-hidden="true">add</span>
                      </button>
                    </div>
                    <span className="font-headline text-title-md font-bold text-on-surface tabular-nums">
                      ৳{l.product.price * l.qty}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Totals & payment */}
          <div className="border-t border-outline-variant p-4 sm:p-5 flex flex-col gap-3 bg-surface-container-lowest">
            {error && (
              <div role="alert" className="flex items-start gap-2 p-2.5 rounded-[8px] bg-error-container text-on-error-container font-body text-body-sm">
                <span className="material-symbols-outlined text-body-lg shrink-0" aria-hidden="true">error</span>
                {error}
              </div>
            )}
            <div className="flex flex-col gap-1.5 font-body text-body-md">
              <div className="flex items-center justify-between text-on-surface-variant">
                <span>Subtotal</span>
                <span className="tabular-nums text-on-surface">৳{subtotal}</span>
              </div>
              <div className="flex items-center justify-between text-on-surface-variant">
                <span className="flex items-center gap-2">
                  Discount
                  <input
                    type="number"
                    min={0}
                    max={subtotal}
                    value={discount || ""}
                    onChange={(e) => setDiscount(Math.max(0, Math.min(subtotal, Number(e.target.value) || 0)))}
                    placeholder="0"
                    aria-label="Discount in BDT"
                    className="w-20 px-2 py-1 rounded-[6px] bg-surface border border-outline-variant font-body text-body-sm tabular-nums text-on-surface text-right focus:border-primary focus:outline-none"
                  />
                </span>
                <span className="tabular-nums text-on-surface">- ৳{discountValue}</span>
              </div>
              <div className="flex items-center justify-between text-on-surface-variant">
                <span>VAT (included)</span>
                <span className="tabular-nums text-on-surface">৳0</span>
              </div>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-dashed border-outline-variant">
              <span className="font-title text-title-md text-on-surface">Total Payable</span>
              <span className="font-headline text-headline-md font-bold text-primary tabular-nums">৳{total}</span>
            </div>
            <div className="grid grid-cols-4 gap-1.5">
              {(["Cash", "bKash", "Card", "Nagad"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setPayment(m)}
                  aria-pressed={payment === m}
                  className={`py-2 rounded-[8px] font-label text-label-md border transition-colors duration-100 ${
                    payment === m
                      ? "bg-primary-container border-primary text-on-primary-container"
                      : "bg-surface border-outline-variant text-on-surface-variant hover:border-primary"
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={completeSale}
              className="w-full py-3.5 rounded-[8px] bg-primary text-on-primary font-label text-label-lg hover:opacity-95 transition-colors duration-100 inline-flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">print</span>
              Complete Sale &amp; Print Receipt · ৳{total}
            </button>
          </div>
        </aside>
      </div>

      {/* Receipt modal */}
      {receipt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <button type="button" aria-label="Close receipt" onClick={() => setReceipt(null)} className="absolute inset-0 bg-on-surface/50" />
          <div role="dialog" aria-modal="true" aria-labelledby="receipt-title" className="relative w-full max-w-sm bg-surface-container-lowest border border-outline-variant rounded-lg p-6 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <span className="w-11 h-11 rounded-full bg-primary-container text-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">check_circle</span>
              </span>
              <div>
                <h2 id="receipt-title" className="font-headline text-title-lg text-on-surface">Sale Completed</h2>
                <p className="font-body text-body-sm text-on-surface-variant tabular-nums">{receipt.id} · {receipt.at}</p>
              </div>
            </div>
            <div className="font-body text-body-sm text-on-surface-variant border-t border-b border-dashed border-outline-variant py-3 flex flex-col gap-1">
              <p className="font-title text-title-md text-on-surface">DAOWA Pharmacy POS</p>
              <p>Lazz Pharma — Dhanmondi 27, Dhaka</p>
              <p>DGDA License #DG-2019-48211</p>
              <p className="tabular-nums">Customer: {receipt.customer}</p>
            </div>
            <div className="flex flex-col gap-2">
              {receipt.lines.map((l) => (
                <div key={l.product.id} className="flex items-center justify-between gap-2 font-body text-body-md text-on-surface">
                  <span className="min-w-0 truncate">
                    {l.product.brandName} <span className="text-on-surface-variant tabular-nums">× {l.qty}</span>
                  </span>
                  <span className="tabular-nums shrink-0">৳{l.product.price * l.qty}</span>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-outline-variant">
              <span className="font-title text-title-md text-on-surface">Paid via {receipt.payment}</span>
              <span className="font-headline text-title-lg font-bold text-primary tabular-nums">৳{receipt.total}</span>
            </div>
            <p className="font-body text-body-sm text-on-surface-variant">
              Demo receipt. No stock or sales data was changed.
            </p>
            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={() => setReceipt(null)}
                className="flex-1 py-2.5 rounded-[8px] bg-primary text-on-primary font-label text-label-lg hover:opacity-95"
              >
                New Sale
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="flex-1 py-2.5 rounded-[8px] bg-surface-container-lowest text-primary border border-outline-variant font-label text-label-lg hover:bg-surface-container-low"
              >
                Print
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
