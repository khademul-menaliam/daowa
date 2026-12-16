"use client";

import { useState } from "react";
import Link from "next/link";
import type { Medicine } from "@/types";
import { useCart } from "@/lib/cart";
import { Badge } from "@/components/ui/primitives";
import { MedicineCard } from "@/components/domain/MedicineCard";

export function MedicineDetail({
  medicine,
  related,
}: {
  medicine: Medicine;
  related: Medicine[];
}) {
  const { addItem, openCart } = useCart();
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState<"product" | "composition" | "manufacturer" | "usage" | "safety">("product");
  const [added, setAdded] = useState(false);

  const gallery = [
    { src: medicine.image, alt: `${medicine.brandName} carton and strip` },
    { src: "/images/med_tablet.jpg", alt: `${medicine.brandName} blister strip view` },
    { src: "/images/med_capsule.jpg", alt: `${medicine.brandName} sealed carton side view` },
  ];
  const [activeImg, setActiveImg] = useState(medicine.image);

  function handleAdd() {
    addItem(medicine, qty);
    setAdded(true);
    openCart();
    window.setTimeout(() => setAdded(false), 2000);
  }

  const tabs = [
    { id: "product", label: "Product Information" },
    { id: "composition", label: "Composition" },
    { id: "manufacturer", label: "Manufacturer Details" },
    { id: "usage", label: "Approved Usage Information" },
    { id: "safety", label: "Safety Information" },
  ] as const;

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-8">
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-body text-body-sm text-on-surface-variant flex-wrap">
        <Link href="/" className="hover:text-primary">Home</Link>
        <span className="material-symbols-outlined text-body-lg" aria-hidden="true">chevron_right</span>
        <Link href="/medicines" className="hover:text-primary">Medicines</Link>
        <span className="material-symbols-outlined text-body-lg" aria-hidden="true">chevron_right</span>
        <span className="text-on-surface font-medium" aria-current="page">{medicine.brandName}</span>
      </nav>

      {/* Stitch 2-Column Top Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left: Clean Product Image + 3 Sub-image Thumbnails */}
        <div className="lg:col-span-5 flex flex-col gap-3">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-5 shadow-sm">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={activeImg}
              alt={`${medicine.brandName} ${medicine.strength}`}
              className="w-full h-72 sm:h-80 object-cover rounded-md"
            />
          </div>
          <div className="grid grid-cols-3 gap-3">
            {gallery.map((g, idx) => (
              <button
                key={`${g.src}-${idx}`}
                type="button"
                onClick={() => setActiveImg(g.src)}
                className={`bg-surface-container-lowest rounded-md p-1.5 transition-colors duration-100 ${
                  activeImg === g.src
                    ? "border-2 border-primary"
                    : "border border-outline-variant hover:border-primary"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={g.src} alt={g.alt} className="w-full h-16 sm:h-20 object-cover rounded" />
              </button>
            ))}
          </div>
        </div>

        {/* Right: Purchase & Clinical Metadata matching Stitch */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-5 sm:p-6 shadow-sm flex flex-col gap-4">
            {/* Badges + DGDA Reg */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                {medicine.rxRequired ? (
                  <Badge variant="warning" icon="prescriptions">
                    Prescription Required (Rx)
                  </Badge>
                ) : (
                  <Badge variant="primary" icon="verified">
                    OTC Medicine
                  </Badge>
                )}
                <Badge variant="mint">
                  {medicine.stock > 0 ? "In Stock" : "Out of Stock"}
                </Badge>
              </div>
              <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
                DGDA Reg: 004-0472-078
              </span>
            </div>

            {/* Title, Generic, Manufacturer */}
            <div className="flex flex-col gap-1">
              <h1 className="font-headline text-headline-md text-on-surface">
                {medicine.brandName} {medicine.strength} {medicine.dosageForm}
              </h1>
              <p className="font-body text-body-md text-on-surface-variant">
                Generic: <span className="text-on-surface font-medium">{medicine.genericName}</span>
              </p>
              <p className="font-body text-body-sm text-on-surface-variant">
                Manufacturer: {medicine.manufacturer}
              </p>
            </div>

            {/* 3-Column Metadata Row */}
            <div className="grid grid-cols-3 gap-3 py-3 border-y border-outline-variant">
              <div className="flex flex-col gap-0.5">
                <span className="font-body text-body-sm text-on-surface-variant">Strength</span>
                <span className="font-title text-title-md text-on-surface tabular-nums">{medicine.strength}</span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="font-body text-body-sm text-on-surface-variant">Dosage Form</span>
                <span className="font-title text-title-md text-on-surface">{medicine.dosageForm}</span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="font-body text-body-sm text-on-surface-variant">Pack Size</span>
                <span className="font-title text-title-md text-on-surface">{medicine.packSize}</span>
              </div>
            </div>

            {/* Price + Qty + Add to Cart + Shop Now on ONE row */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-col">
                <span className="font-body text-body-sm text-on-surface-variant">
                  Unit Price ({medicine.packSize})
                </span>
                <span className="font-headline text-headline-md font-bold text-on-surface tabular-nums">
                  ৳ {(medicine.price * qty).toFixed(2)}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <div className="inline-flex items-center border border-outline-variant rounded-[8px] bg-surface">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="w-9 h-10 flex items-center justify-center text-on-surface hover:bg-surface-container-low rounded-l-[8px]"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">remove</span>
                  </button>
                  <span className="w-9 text-center font-label text-label-lg tabular-nums">{qty}</span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQty((q) => Math.min(20, q + 1))}
                    className="w-9 h-10 flex items-center justify-center text-on-surface hover:bg-surface-container-low rounded-r-[8px]"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">add</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAdd}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[8px] bg-primary text-on-primary font-label text-label-lg hover:opacity-95 transition-colors duration-100"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">add_shopping_cart</span>
                  {added ? "Added" : "Add to Cart"}
                </button>

                <Link
                  href="/medicines"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-[8px] bg-surface-container-lowest text-on-surface border border-outline-variant font-label text-label-lg hover:bg-surface-container-low"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">shopping_bag</span>
                  Shop Now
                </Link>
              </div>
            </div>
          </div>

          {/* Yellow Prescription Verification Card with Upload Rx */}
          <div className="bg-warning-container/60 border border-warning/30 rounded-lg p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-2.5">
              <span className="material-symbols-outlined text-warning text-title-lg mt-0.5" aria-hidden="true">
                prescriptions
              </span>
              <div>
                <h2 className="font-title text-title-md text-on-warning-container">
                  Prescription Verification Required
                </h2>
                <p className="font-body text-body-sm text-on-warning-container/90">
                  Upload a clear photo or PDF of your valid prescription from a BMDC-registered doctor. Our Grade-A pharmacist will verify it before dispatch.
                </p>
              </div>
            </div>
            <Link
              href="/patient/login"
              className="shrink-0 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-[8px] bg-surface-container-lowest text-on-surface border border-outline-variant font-label text-label-md hover:bg-surface-container-low"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">add_a_photo</span>
              Upload Rx
            </Link>
          </div>

          {/* 2-Column Delivery Availability & Branch Stock Availability */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-4 flex flex-col gap-1.5">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-title-md" aria-hidden="true">local_shipping</span>
                <h2 className="font-title text-title-md text-on-surface">Delivery Availability</h2>
              </div>
              <p className="font-body text-body-sm text-on-surface-variant">
                Express 45-min delivery to Dhanmondi, Dhaka. Same-day dispatch across Dhaka Metro &amp; Chattogram.
              </p>
            </div>

            <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-4 flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-title-md" aria-hidden="true">storefront</span>
                <h2 className="font-title text-title-md text-on-surface">Branch Stock Availability</h2>
              </div>
              <div className="flex flex-col gap-1 font-body text-body-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-on-surface-variant">Lazz Pharma — Dhanmondi 27</span>
                  <span className="font-label text-label-sm text-primary tabular-nums">In Stock (18)</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-on-surface-variant">Tamanna Pharmacy — Gulshan 2</span>
                  <span className="font-label text-label-sm text-primary tabular-nums">In Stock (12)</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-on-surface-variant">WellCare Hub — Uttara Sec 7</span>
                  <span className="font-label text-label-sm text-warning tabular-nums">Low Stock (4)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Details tabs */}
      <section className="bg-surface-container-lowest border border-outline-variant rounded-lg">
        <div role="tablist" aria-label="Medicine details" className="flex overflow-x-auto no-scrollbar border-b border-outline-variant px-2">
          {tabs.map((t) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={`px-4 py-3 font-label text-label-lg whitespace-nowrap border-b-2 transition-colors duration-100 ${
                tab === t.id
                  ? "border-primary text-primary"
                  : "border-transparent text-on-surface-variant hover:text-on-surface"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div className="p-5 sm:p-6 font-body text-body-md text-on-surface-variant max-w-3xl">
          {tab === "product" && (
            <div className="flex flex-col gap-3">
              <h3 className="font-title text-title-md text-on-surface">Product Overview</h3>
              <p>{medicine.description}</p>
            </div>
          )}
          {tab === "composition" && (
            <div className="flex flex-col gap-3">
              <h3 className="font-title text-title-md text-on-surface">Active &amp; Excipient Composition</h3>
              <p>Active Ingredient: <span className="font-medium text-on-surface">{medicine.genericName}</span> ({medicine.strength}).</p>
            </div>
          )}
          {tab === "manufacturer" && (
            <div className="flex flex-col gap-3">
              <h3 className="font-title text-title-md text-on-surface">Manufacturer Details</h3>
              <p>Manufactured by <span className="font-medium text-on-surface">{medicine.manufacturer}</span> (DGDA-approved facility, Bangladesh).</p>
            </div>
          )}
          {tab === "usage" && (
            <div className="flex flex-col gap-3">
              <h3 className="font-title text-title-md text-on-surface">Approved Usage Information</h3>
              <p>{medicine.dosage}</p>
            </div>
          )}
          {tab === "safety" && (
            <div className="flex flex-col gap-3">
              <h3 className="font-title text-title-md text-on-surface">Safety &amp; Storage Information</h3>
              <p>{medicine.storage}</p>
              <ul className="flex flex-col gap-1.5">
                {medicine.sideEffects.map((s) => (
                  <li key={s} className="flex items-start gap-2">
                    <span className="material-symbols-outlined text-body-lg text-on-surface-variant" aria-hidden="true">info</span>
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* Related */}
      <section className="flex flex-col gap-4">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-headline text-headline-sm sm:text-headline-md text-on-surface">Related Medicines</h2>
          <Link href="/medicines" className="font-label text-label-md text-primary hover:underline">See all →</Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {related.map((m) => (
            <MedicineCard key={m.id} medicine={m} />
          ))}
        </div>
      </section>
    </div>
  );
}
