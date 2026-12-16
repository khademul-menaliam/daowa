"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import Link from "next/link";
import type { CartItem, Medicine } from "@/types";

interface CartContextValue {
  items: CartItem[];
  count: number;
  subtotal: number;
  isOpen: boolean;
  addItem: (medicine: Medicine, qty?: number) => void;
  setQty: (medicineId: string, qty: number) => void;
  removeItem: (medicineId: string) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "daowa.cart.v1";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setItems(JSON.parse(raw) as CartItem[]);
      }
    } catch {
      // ignore corrupted storage
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // storage unavailable
    }
  }, [items, hydrated]);

  const addItem = useCallback((medicine: Medicine, qty = 1) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.medicineId === medicine.id);
      if (existing) {
        return prev.map((i) =>
          i.medicineId === medicine.id
            ? { ...i, qty: Math.min(i.qty + qty, 99) }
            : i,
        );
      }
      return [
        ...prev,
        {
          medicineId: medicine.id,
          brandName: medicine.brandName,
          genericName: medicine.genericName,
          strength: medicine.strength,
          price: medicine.price,
          qty,
          rxRequired: medicine.rxRequired,
          image: medicine.image,
        },
      ];
    });
  }, []);

  const setQty = useCallback((medicineId: string, qty: number) => {
    setItems((prev) =>
      qty <= 0
        ? prev.filter((i) => i.medicineId !== medicineId)
        : prev.map((i) =>
            i.medicineId === medicineId
              ? { ...i, qty: Math.min(qty, 99) }
              : i,
          ),
    );
  }, []);

  const removeItem = useCallback((medicineId: string) => {
    setItems((prev) => prev.filter((i) => i.medicineId !== medicineId));
  }, []);

  const clearCart = useCallback(() => setItems([]), []);
  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const value = useMemo<CartContextValue>(() => {
    const count = items.reduce((sum, i) => sum + i.qty, 0);
    const subtotal = items.reduce((sum, i) => sum + i.qty * i.price, 0);
    return {
      items,
      count,
      subtotal,
      isOpen,
      addItem,
      setQty,
      removeItem,
      clearCart,
      openCart,
      closeCart,
    };
  }, [items, isOpen, addItem, setQty, removeItem, clearCart, openCart, closeCart]);

  return (
    <CartContext.Provider value={value}>
      {children}
      <CartDrawer />
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}

function CartDrawer() {
  const { items, subtotal, isOpen, closeCart, setQty, removeItem, clearCart } =
    useCart();
  const hasRx = items.some((i) => i.rxRequired);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[70] flex justify-end">
      <button
        type="button"
        aria-label="Close cart"
        onClick={closeCart}
        className="absolute inset-0 bg-on-surface/40"
      />
      <aside
        aria-label="Shopping cart"
        className="relative h-full w-full max-w-md bg-surface-container-lowest border-l border-outline-variant flex flex-col"
      >
        <header className="h-16 px-6 flex items-center justify-between border-b border-outline-variant">
          <h2 className="font-headline text-title-lg text-on-surface">
            Your Cart
          </h2>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close cart"
            className="w-9 h-9 rounded-[8px] border border-outline-variant flex items-center justify-center text-on-surface-variant hover:bg-surface-container-low"
          >
            <span className="material-symbols-outlined text-title-lg">close</span>
          </button>
        </header>

        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-3 py-16 text-center">
              <span className="w-14 h-14 rounded-full bg-primary-container text-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-headline-sm">
                  shopping_cart
                </span>
              </span>
              <p className="font-title text-title-md text-on-surface">
                Your cart is empty
              </p>
              <p className="font-body text-body-sm text-on-surface-variant max-w-[240px]">
                Add medicines from the catalog to start an order.
              </p>
              <Link
                href="/medicines"
                onClick={closeCart}
                className="mt-2 px-4 py-2.5 rounded-[8px] bg-primary text-on-primary font-label text-label-lg"
              >
                Browse Medicines
              </Link>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.medicineId}
                className="flex items-start gap-3 p-3 rounded-md border border-outline-variant bg-surface"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image}
                  alt={item.brandName}
                  className="w-16 h-16 rounded-[8px] object-cover border border-outline-variant bg-surface-container-lowest"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-title text-title-md text-on-surface truncate">
                        {item.brandName}
                      </p>
                      <p className="font-body text-body-sm text-on-surface-variant truncate">
                        {item.genericName} · {item.strength}
                      </p>
                    </div>
                    <button
                      type="button"
                      aria-label={`Remove ${item.brandName}`}
                      onClick={() => removeItem(item.medicineId)}
                      className="text-on-surface-variant hover:text-error"
                    >
                      <span className="material-symbols-outlined text-title-md">
                        delete
                      </span>
                    </button>
                  </div>
                  <div className="mt-2 flex items-center justify-between">
                    <div className="inline-flex items-center rounded-[8px] border border-outline-variant bg-surface-container-lowest">
                      <button
                        type="button"
                        aria-label="Decrease quantity"
                        onClick={() => setQty(item.medicineId, item.qty - 1)}
                        className="w-7 h-7 flex items-center justify-center text-on-surface"
                      >
                        <span className="material-symbols-outlined text-body-lg">
                          remove
                        </span>
                      </button>
                      <span className="w-7 text-center font-label text-label-lg tabular-nums">
                        {item.qty}
                      </span>
                      <button
                        type="button"
                        aria-label="Increase quantity"
                        onClick={() => setQty(item.medicineId, item.qty + 1)}
                        className="w-7 h-7 flex items-center justify-center text-on-surface"
                      >
                        <span className="material-symbols-outlined text-body-lg">
                          add
                        </span>
                      </button>
                    </div>
                    <span className="font-title text-title-md text-on-surface tabular-nums">
                      ৳{item.price * item.qty}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <footer className="border-t border-outline-variant p-6 flex flex-col gap-3">
            {hasRx && (
              <div className="flex items-start gap-2 p-3 rounded-[8px] bg-warning-container text-on-warning-container">
                <span className="material-symbols-outlined text-title-md">
                  prescription
                </span>
                <p className="font-body text-body-sm">
                  Your cart has prescription (Rx) medicines. Upload a valid
                  prescription at checkout.
                </p>
              </div>
            )}
            <div className="flex items-center justify-between">
              <span className="font-body text-body-md text-on-surface-variant">
                Subtotal
              </span>
              <span className="font-headline text-headline-sm text-on-surface tabular-nums">
                ৳{subtotal}
              </span>
            </div>
            <button
              type="button"
              className="w-full py-3 rounded-[8px] bg-primary text-on-primary font-label text-label-lg hover:opacity-95"
              onClick={() => {
                clearCart();
                closeCart();
              }}
            >
              Proceed to Checkout (Demo)
            </button>
          </footer>
        )}
      </aside>
    </div>
  );
}
