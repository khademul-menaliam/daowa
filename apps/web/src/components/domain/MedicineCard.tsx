"use client";

import Link from "next/link";
import { useState } from "react";
import type { Medicine } from "@/types";
import { useCart } from "@/lib/cart";
import { Badge } from "@/components/ui/primitives";

export function MedicineCard({ medicine }: { medicine: Medicine }) {
  const { addItem, openCart } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  function handleAdd() {
    addItem(medicine, 1);
    setJustAdded(true);
    openCart();
    window.setTimeout(() => setJustAdded(false), 1400);
  }

  return (
    <article className="h-full bg-surface-container-lowest border border-outline-variant rounded-lg p-4 shadow-sm hover:border-primary transition-colors duration-100 flex flex-col gap-3">
      {/* Top Row: OTC/Rx Badge + Manufacturer */}
      <div className="flex items-center justify-between gap-2">
        <Badge variant={medicine.rxRequired ? "warning" : "primary"}>
          {medicine.rxRequired ? "Rx Required" : "OTC"}
        </Badge>
        <span className="font-body text-body-sm text-on-surface-variant truncate">
          {medicine.manufacturer}
        </span>
      </div>

      {/* Product Image */}
      <Link
        href={`/medicines/${medicine.id}`}
        className="block rounded-md overflow-hidden border border-outline-variant bg-surface"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={medicine.image}
          alt={`${medicine.brandName} ${medicine.strength}`}
          className="w-full h-32 object-cover"
        />
      </Link>

      {/* Title & Generic */}
      <div className="flex flex-col gap-0.5">
        <Link
          href={`/medicines/${medicine.id}`}
          className="font-title text-title-md text-on-surface hover:text-primary transition-colors duration-100 truncate"
        >
          {medicine.brandName}
        </Link>
        <p className="font-body text-body-sm text-on-surface-variant truncate">
          {medicine.genericName} · {medicine.strength} · {medicine.packSize}
        </p>
      </div>

      {/* Price */}
      <p className="font-headline text-headline-sm font-bold text-on-surface tabular-nums">
        ৳ {medicine.price.toFixed(2)}
      </p>

      {/* Stacked Action Buttons matching Stitch */}
      <div className="mt-auto flex flex-col gap-2">
        <button
          type="button"
          onClick={handleAdd}
          disabled={medicine.stock <= 0}
          className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-[8px] bg-primary text-on-primary font-label text-label-md hover:opacity-95 disabled:opacity-50 transition-colors duration-100"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            {justAdded ? "check" : "add_shopping_cart"}
          </span>
          {justAdded ? "Added" : "Add to Cart"}
        </button>
        <Link
          href={`/medicines/${medicine.id}`}
          className="w-full inline-flex items-center justify-center py-2 px-3 rounded-[8px] bg-surface-container-lowest text-on-surface border border-outline-variant font-label text-label-md hover:bg-surface-container-low transition-colors duration-100"
        >
          Shop Now
        </Link>
      </div>
    </article>
  );
}
