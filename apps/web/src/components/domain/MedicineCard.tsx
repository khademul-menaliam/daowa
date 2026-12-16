"use client";

import Link from "next/link";
import type { Medicine } from "@/types";
import { useCart } from "@/lib/cart";
import { Badge } from "@/components/ui/primitives";

export function MedicineCard({ medicine }: { medicine: Medicine }) {
  const { addItem } = useCart();

  return (
    <article className="h-full bg-surface-container-lowest border border-outline-variant rounded-lg p-4 sm:p-5 flex flex-col gap-3 hover:border-primary transition-colors duration-100">
      <div className="flex items-center justify-between gap-2">
        {medicine.rxRequired ? (
          <Badge variant="warning" icon="prescription">
            Rx Required
          </Badge>
        ) : (
          <Badge variant="primary">OTC</Badge>
        )}
        {medicine.stock <= 10 ? (
          <Badge variant="error">Low Stock</Badge>
        ) : (
          <span className="inline-flex items-center gap-1 font-label text-label-md text-primary">
            <span className="w-1.5 h-1.5 rounded-full bg-secondary" aria-hidden="true" />
            In Stock
          </span>
        )}
      </div>

      <Link href={`/medicines/${medicine.id}`} className="flex flex-col gap-2 group">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={medicine.image}
          alt={`${medicine.brandName} ${medicine.strength}`}
          className="w-full h-32 sm:h-36 object-cover rounded-[8px] border border-outline-variant bg-primary-container"
        />
        <div className="flex flex-col gap-0.5">
          <h3 className="font-title text-title-md text-on-surface group-hover:text-primary transition-colors duration-100">
            {medicine.brandName}{" "}
            <span className="font-normal text-on-surface-variant">
              {medicine.strength}
            </span>
          </h3>
          <p className="font-body text-body-sm text-on-surface-variant">
            {medicine.genericName} · {medicine.manufacturer}
          </p>
        </div>
      </Link>

      <div className="mt-auto flex items-center justify-between gap-2 pt-1">
        <div className="flex flex-col">
          <span className="font-headline text-title-lg font-bold text-on-surface tabular-nums">
            ৳{medicine.price}
          </span>
          <span className="font-body text-body-sm text-on-surface-variant">
            {medicine.packSize}
          </span>
        </div>
        <button
          type="button"
          onClick={() => addItem(medicine)}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-[8px] bg-primary text-on-primary font-label text-label-md hover:opacity-95 transition-colors duration-100"
        >
          <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
            add_shopping_cart
          </span>
          Add
        </button>
      </div>
    </article>
  );
}
