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
    { src: medicine.image, alt: `${medicine.brandName} pack` },
    { src: "/images/med_tablet.jpg", alt: `${medicine.brandName} blister strip` },
    { src: "/images/med_capsule.jpg", alt: `${medicine.brandName} sealed carton` },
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

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
        {/* Product visual + 3-thumbnail sub-image gallery (Stitch) */}
        <div className="lg:col-span-5 flex flex-col gap-3">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-4 sm:p-5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={activeImg}
              alt={`${medicine.brandName} ${medicine.strength}`}
              className="w-full h-64 sm:h-80 object-cover rounded-md bg-primary-container border border-outline-variant"
            />
            <div className="mt-3 grid grid-cols-3 gap-2">
              {[
                { icon: "verified", label: "DGDA approved" },
                { icon: "local_shipping", label: "Fast delivery" },
                { icon: "inventory_2", label: "Genuine batch" },
              ].map((item) => (
                <div key={item.label} className="flex flex-col items-center gap-1 p-2 rounded-[8px] bg-surface border border-outline-variant text-center">
                  <span className="material-symbols-outlined text-primary text-title-lg" aria-hidden="true">{item.icon}</span>
                  <span className="font-label text-label-sm text-on-surface-variant">{item.label}</span>
                </div>
              ))}
            </div>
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

        {/* Product info */}
        <div className="lg:col-span-7 flex flex-col gap-5">
          <div className="flex flex-wrap items-center gap-2">
            {medicine.rxRequired ? (
              <Badge variant="warning" icon="prescription">Rx Required</Badge>
            ) : (
              <Badge variant="primary">OTC — No prescription needed</Badge>
            )}
            <Badge variant="neutral">{medicine.category}</Badge>
            {medicine.stock <= 10 ? (
              <Badge variant="error">Low Stock — only {medicine.stock} left</Badge>
            ) : (
              <Badge variant="mint" icon="check_circle">In stock</Badge>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <h1 className="font-headline text-headline-md sm:text-headline-lg text-on-surface">
              {medicine.brandName}{" "}
              <span className="font-medium text-on-surface-variant">{medicine.strength}</span>
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant">
              {medicine.genericName} · {medicine.dosageForm}
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 font-body text-body-sm text-on-surface-variant">
              <span className="inline-flex items-center gap-1 text-on-surface tabular-nums">
                <span
                  className="material-symbols-outlined text-warning text-title-md"
                  style={{ fontVariationSettings: '"FILL" 1' }}
                  aria-hidden="true"
                >
                  star
                </span>
                <span className="font-semibold">{medicine.rating}</span> ({medicine.reviews} reviews)
              </span>
              <span>By {medicine.manufacturer}</span>
              <span>Sold by {medicine.pharmacy}</span>
            </div>
          </div>

          <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-5 flex flex-col gap-4">
            <div className="flex items-end justify-between gap-4">
              <div className="flex flex-col">
                <span className="font-body text-body-sm text-on-surface-variant">{medicine.packSize}</span>
                <span className="font-headline text-headline-md font-bold text-on-surface tabular-nums">
                  ৳{medicine.price}
                </span>
                <span className="font-bangla text-bangla-md text-on-surface-variant">
                  ৳ {medicine.price} টাকা
                </span>
              </div>
              <div className="inline-flex items-center rounded-[8px] border border-outline-variant bg-surface">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="w-9 h-10 flex items-center justify-center text-on-surface"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">remove</span>
                </button>
                <span className="w-10 text-center font-label text-label-lg tabular-nums" aria-live="polite">{qty}</span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQty((q) => Math.min(medicine.stock, q + 1))}
                  className="w-9 h-10 flex items-center justify-center text-on-surface"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">add</span>
                </button>
              </div>
            </div>

            {medicine.rxRequired && (
              <div className="flex items-start gap-2.5 p-3 rounded-[8px] bg-warning-container text-on-warning-container">
                <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">prescription</span>
                <p className="font-body text-body-sm">
                  This medicine requires a valid prescription. Upload your Rx at checkout for pharmacist review.
                </p>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                onClick={handleAdd}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-[8px] bg-primary text-on-primary font-label text-label-lg hover:opacity-95 transition-colors duration-100"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">add_shopping_cart</span>
                {added ? "Added to Cart" : `Add to Cart · ৳${medicine.price * qty}`}
              </button>
              <Link
                href="/medicines"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-[8px] bg-surface-container-lowest text-primary border border-outline-variant font-label text-label-lg hover:bg-surface-container-low"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">shopping_bag</span>
                Shop Now
              </Link>
              <Link
                href="/patient/login"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-[8px] bg-primary-container text-on-primary-container border border-outline-variant font-label text-label-lg hover:opacity-90"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">add_a_photo</span>
                Upload Rx
              </Link>
            </div>
            <p className="flex items-center gap-1.5 font-body text-body-sm text-on-surface-variant">
              <span className="material-symbols-outlined text-body-lg text-primary" aria-hidden="true">local_shipping</span>
              Delivery in Dhanmondi, Gulshan 2, Banani &amp; Uttara — free above ৳500
            </p>
          </div>

          {/* Uses */}
          <div className="flex flex-wrap gap-2">
            {medicine.uses.map((u) => (
              <span key={u} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary-container text-on-primary-container font-label text-label-md">
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">check</span>
                {u}
              </span>
            ))}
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
              className={`px-4 py-3.5 font-label text-label-lg whitespace-nowrap border-b-2 transition-colors duration-100 ${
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
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="p-3 rounded-[8px] bg-surface border border-outline-variant">
                  <dt className="font-label text-label-md text-on-surface-variant">Dosage form</dt>
                  <dd className="font-title text-title-md text-on-surface">{medicine.dosageForm}</dd>
                </div>
                <div className="p-3 rounded-[8px] bg-surface border border-outline-variant">
                  <dt className="font-label text-label-md text-on-surface-variant">Pack size</dt>
                  <dd className="font-title text-title-md text-on-surface">{medicine.packSize}</dd>
                </div>
              </dl>
            </div>
          )}
          {tab === "composition" && (
            <div className="flex flex-col gap-3">
              <h3 className="font-title text-title-md text-on-surface">Active &amp; Excipient Composition</h3>
              <p>Active Ingredient: <span className="font-medium text-on-surface">{medicine.genericName}</span> ({medicine.strength}).</p>
              <p className="text-body-sm">Formulated in {medicine.dosageForm.toLowerCase()} form for consistent bioavailability and clinical stability.</p>
            </div>
          )}
          {tab === "manufacturer" && (
            <div className="flex flex-col gap-3">
              <h3 className="font-title text-title-md text-on-surface">Manufacturer Details</h3>
              <p>Manufactured by <span className="font-medium text-on-surface">{medicine.manufacturer}</span> (DGDA-approved facility, Bangladesh).</p>
              <p className="text-body-sm">Distributed via DAOWA verified partner pharmacy network ({medicine.pharmacy}).</p>
            </div>
          )}
          {tab === "usage" && (
            <div className="flex flex-col gap-3">
              <h3 className="font-title text-title-md text-on-surface">Approved Usage Information</h3>
              <p>{medicine.dosage}</p>
              <p className="text-body-sm">
                Always follow your doctor&apos;s or pharmacist&apos;s advice. This information is for general guidance only.
              </p>
            </div>
          )}
          {tab === "safety" && (
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <h3 className="font-title text-title-md text-on-surface">Safety &amp; Storage Information</h3>
                <p>{medicine.storage}</p>
              </div>
              <ul className="flex flex-col gap-2">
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

      {/* Branch Stock Availability (Stitch) */}
      <section className="bg-surface-container-lowest border border-outline-variant rounded-lg p-5 sm:p-6 flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-headline text-title-lg text-on-surface">Branch Stock Availability</h2>
            <p className="font-body text-body-sm text-on-surface-variant">
              Live inventory across DGDA-licensed DAOWA partner pharmacies in Dhaka.
            </p>
          </div>
          <Badge variant="primary">Delivery Availability: 35–45 mins</Badge>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { branch: "Lazz Pharma — Dhanmondi 27", stock: "In Stock (48 packs)", eta: "35 min delivery" },
            { branch: "Tamanna Pharmacy — Gulshan 2", stock: "In Stock (32 packs)", eta: "45 min delivery" },
            { branch: "Arogga Care — Banani", stock: "In Stock (19 packs)", eta: "40 min delivery" },
          ].map((b) => (
            <div key={b.branch} className="p-3.5 rounded-[8px] bg-surface border border-outline-variant flex flex-col gap-1">
              <span className="font-title text-title-md text-on-surface">{b.branch}</span>
              <span className="font-label text-label-md text-primary">{b.stock}</span>
              <span className="font-body text-body-sm text-on-surface-variant">{b.eta}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Related */}
      <section className="flex flex-col gap-5">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-headline text-headline-sm sm:text-headline-md text-on-surface">Related Medicines</h2>
          <Link href="/medicines" className="font-label text-label-md text-primary hover:underline">See all →</Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {related.map((m) => (
            <MedicineCard key={m.id} medicine={m} />
          ))}
        </div>
      </section>
    </div>
  );
}
