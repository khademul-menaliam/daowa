"use client";

import { useMemo, useState, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { Medicine } from "@/types";
import { MedicineCard } from "@/components/domain/MedicineCard";
import { inputClass } from "@/components/ui/primitives";

const CATEGORIES = [
  "General Medicine",
  "Diabetes Care",
  "Heart Care",
  "Respiratory & Allergy",
  "Gastric & Digestive",
] as const;

const MANUFACTURERS = [
  "Beximco Pharma",
  "Square Pharmaceuticals",
  "Healthcare Pharma",
  "Incepta Pharmaceuticals",
  "Renata Limited",
];

const BRANDS = ["Napa", "Sergel", "Monas", "Comet", "Fexo", "Atova", "Ace", "Maxpro"];
const GENERICS = ["Paracetamol", "Esomeprazole", "Montelukast Sodium", "Metformin HCl", "Atorvastatin"];

const CATEGORY_COUNTS: Record<string, number> = {
  "General Medicine": 84,
  "Diabetes Care": 42,
  "Heart Care": 38,
  "Respiratory & Allergy": 29,
  "Gastric & Digestive": 35,
};

export function MedicinesCatalog({ medicines }: { medicines: Medicine[] }) {
  const params = useSearchParams();
  const initialQuery = params.get("q") ?? "";
  const initialCategory = params.get("category") ?? "";

  const [query, setQuery] = useState(initialQuery);
  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    initialCategory ? [initialCategory] : [],
  );
  const [rx, setRx] = useState<"all" | "otc" | "rx">("all");
  const [manufacturers, setManufacturers] = useState<string[]>([]);
  const [brand, setBrand] = useState<string>("");
  const [maxPrice, setMaxPrice] = useState(1500);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sort, setSort] = useState("popularity");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [page, setPage] = useState(1);
  const pageSize = 6;

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setQuery(initialQuery);
    setSelectedCategories(initialCategory ? [initialCategory] : []);
  }, [initialQuery, initialCategory]);

  const toggle = (list: string[], value: string) =>
    list.includes(value) ? list.filter((v) => v !== value) : [...list, value];

  const resetAll = () => {
    setQuery("");
    setSelectedCategories([]);
    setRx("all");
    setManufacturers([]);
    setBrand("");
    setMaxPrice(1500);
    setInStockOnly(false);
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let result = medicines.filter((m) => {
      if (q && !`${m.brandName} ${m.genericName} ${m.manufacturer}`.toLowerCase().includes(q)) return false;
      if (selectedCategories.length && !selectedCategories.includes(m.category)) return false;
      if (rx === "otc" && m.rxRequired) return false;
      if (rx === "rx" && !m.rxRequired) return false;
      if (manufacturers.length && !manufacturers.includes(m.manufacturer)) return false;
      if (brand && !m.brandName.toLowerCase().startsWith(brand.toLowerCase())) return false;
      if (m.price > maxPrice) return false;
      if (inStockOnly && m.stock <= 0) return false;
      return true;
    });
    result = [...result].sort((a, b) => {
      if (sort === "price-asc") return a.price - b.price;
      if (sort === "price-desc") return b.price - a.price;
      if (sort === "rating") return b.rating - a.rating;
      return b.reviews - a.reviews;
    });
    return result;
  }, [medicines, query, selectedCategories, rx, manufacturers, brand, maxPrice, inStockOnly, sort]);

  const filterPanel = (
    <aside
      aria-label="Catalog filters"
      className="bg-surface-container-lowest border border-outline-variant rounded-lg p-5 sm:p-6 flex flex-col gap-6 lg:sticky lg:top-24"
    >
      <div className="flex items-center justify-between pb-3 border-b border-outline-variant">
        <h2 className="font-title text-title-md text-on-surface">Filters</h2>
        <button type="button" onClick={resetAll} className="font-label text-label-md text-primary hover:underline">
          Reset all
        </button>
      </div>

      <div className="flex flex-col gap-2.5">
        <h3 className="font-label text-label-lg text-on-surface">Categories</h3>
        <div className="flex flex-col gap-2">
          {CATEGORIES.map((c) => (
            <label key={c} className="flex items-center justify-between gap-2 font-body text-body-md text-on-surface cursor-pointer">
              <span className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={selectedCategories.includes(c)}
                  onChange={() => setSelectedCategories((prev) => toggle(prev, c))}
                  className="rounded border-outline-variant accent-primary"
                />
                {c}
              </span>
              <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
                {CATEGORY_COUNTS[c]}
              </span>
            </label>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-2.5 pt-4 border-t border-outline-variant">
        <h3 className="font-label text-label-lg text-on-surface">Prescription Required</h3>
        <div className="flex flex-col gap-2">
          {(
            [
              ["all", "All Medicines"],
              ["otc", "OTC (No Rx Needed)"],
              ["rx", "Prescription Required (Rx)"],
            ] as const
          ).map(([value, label]) => (
            <label key={value} className="flex items-center gap-2 font-body text-body-md text-on-surface cursor-pointer">
              <input
                type="radio"
                name="rx"
                checked={rx === value}
                onChange={() => setRx(value)}
                className="accent-primary"
              />
              {label}
            </label>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-2.5 pt-4 border-t border-outline-variant">
        <h3 className="font-label text-label-lg text-on-surface">Manufacturers</h3>
        <div className="flex flex-col gap-2">
          {MANUFACTURERS.map((m) => (
            <label key={m} className="flex items-center gap-2 font-body text-body-md text-on-surface cursor-pointer">
              <input
                type="checkbox"
                checked={manufacturers.includes(m)}
                onChange={() => setManufacturers((prev) => toggle(prev, m))}
                className="accent-primary"
              />
              {m}
            </label>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-2.5 pt-4 border-t border-outline-variant">
        <h3 className="font-label text-label-lg text-on-surface">Brands</h3>
        <div className="flex flex-wrap gap-2">
          {BRANDS.map((b) => (
            <button
              key={b}
              type="button"
              onClick={() => setBrand(brand === b ? "" : b)}
              className={`px-2.5 py-1 rounded-full font-label text-label-md transition-colors duration-100 ${
                brand === b
                  ? "bg-primary-container text-on-primary-container"
                  : "bg-surface border border-outline-variant text-on-surface-variant hover:border-primary"
              }`}
            >
              {b}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-2.5 pt-4 border-t border-outline-variant">
        <h3 className="font-label text-label-lg text-on-surface">Generic Names</h3>
        <div className="flex flex-col gap-2">
          {GENERICS.map((g) => (
            <label key={g} className="flex items-center gap-2 font-body text-body-md text-on-surface cursor-pointer">
              <input
                type="checkbox"
                checked={query === g}
                onChange={() => setQuery(query === g ? "" : g)}
                className="accent-primary"
              />
              {g}
            </label>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3 pt-4 border-t border-outline-variant">
        <div className="flex items-center justify-between">
          <h3 className="font-label text-label-lg text-on-surface">Price Range</h3>
          <span className="font-body text-body-sm text-on-surface-variant tabular-nums">৳ 0 – ৳ {maxPrice}</span>
        </div>
        <input
          type="range"
          min={0}
          max={1500}
          step={10}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          aria-label="Maximum price in BDT"
          className="w-full accent-primary"
        />
        <div className="grid grid-cols-2 gap-2">
          <input type="number" value={0} readOnly aria-label="Minimum price in BDT" className="w-full px-2.5 py-1.5 rounded-[8px] bg-surface border border-outline-variant font-body text-body-sm tabular-nums" />
          <input type="number" value={maxPrice} readOnly aria-label="Maximum price in BDT" className="w-full px-2.5 py-1.5 rounded-[8px] bg-surface border border-outline-variant font-body text-body-sm tabular-nums" />
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-outline-variant">
        <span className="font-label text-label-lg text-on-surface">In Stock Only</span>
        <input
          type="checkbox"
          checked={inStockOnly}
          onChange={(e) => setInStockOnly(e.target.checked)}
          aria-label="In stock only"
          className="accent-primary"
        />
      </div>
    </aside>
  );

  return (
    <div className="max-w-[1320px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
      {/* Breadcrumb + title */}
      <section className="flex flex-col gap-4 pb-5 sm:pb-6 border-b border-outline-variant">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-body text-body-sm text-on-surface-variant">
          <Link href="/" className="hover:text-primary transition-colors duration-100">Home</Link>
          <span className="material-symbols-outlined text-body-lg" aria-hidden="true">chevron_right</span>
          <span className="text-on-surface font-medium" aria-current="page">Medicines</span>
        </nav>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h1 className="font-headline text-headline-md sm:text-headline-lg text-on-surface">Explore Medicines</h1>
            <p className="font-body text-body-md text-on-surface-variant">
              Browse DGDA-approved prescription and OTC medicines from verified Bangladeshi pharmacies.
            </p>
          </div>
          <div className="w-full lg:w-[460px]">
            <label className="relative flex items-center">
              <span className="sr-only">Search medicines, brands or generic names</span>
              <span aria-hidden="true" className="material-symbols-outlined absolute left-3.5 text-on-surface-variant text-title-lg pointer-events-none">search</span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search medicines, brands or generic names..."
                className="w-full pl-11 pr-4 py-2.5 rounded-[8px] bg-surface-container-lowest border border-outline-variant font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              />
            </label>
          </div>
        </div>

        {/* Mobile category chips */}
        <div className="lg:hidden flex gap-2 overflow-x-auto no-scrollbar pb-1">
          <button
            type="button"
            onClick={() => setSelectedCategories([])}
            className={`shrink-0 px-3 py-1.5 rounded-full font-label text-label-md border ${
              selectedCategories.length === 0
                ? "bg-primary text-on-primary border-primary"
                : "bg-surface-container-lowest text-on-surface-variant border-outline-variant"
            }`}
          >
            All
          </button>
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setSelectedCategories((prev) => toggle(prev, c))}
              className={`shrink-0 px-3 py-1.5 rounded-full font-label text-label-md border ${
                selectedCategories.includes(c)
                  ? "bg-primary text-on-primary border-primary"
                  : "bg-surface-container-lowest text-on-surface-variant border-outline-variant"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        <div className="hidden lg:block lg:col-span-3">{filterPanel}</div>

        <section className="lg:col-span-9 flex flex-col gap-5">
          <div className="flex items-center justify-between gap-3 bg-surface-container-lowest border border-outline-variant rounded-lg px-4 sm:px-5 py-3">
            <p className="font-body text-body-md text-on-surface-variant">
              Showing <span className="font-semibold text-on-surface tabular-nums">{filtered.length}</span> of{" "}
              <span className="font-semibold text-on-surface tabular-nums">228</span> medicines
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setFiltersOpen((v) => !v)}
                className="lg:hidden inline-flex items-center gap-1.5 px-3 py-2 rounded-[8px] border border-outline-variant text-primary font-label text-label-md"
                aria-expanded={filtersOpen}
              >
                <span className="material-symbols-outlined text-body-lg" aria-hidden="true">tune</span>
                Filters
              </button>
              <label className="hidden sm:flex items-center gap-2">
                <span className="font-label text-label-md text-on-surface-variant">Sort by</span>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className={`${inputClass} !w-auto !py-1.5 font-label text-label-md`}
                >
                  <option value="popularity">Popularity</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </label>
            </div>
          </div>

          {filtersOpen && <div className="lg:hidden">{filterPanel}</div>}

          {filtered.length === 0 ? (
            <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-10 flex flex-col items-center gap-3 text-center">
              <span className="w-14 h-14 rounded-full bg-primary-container text-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">search_off</span>
              </span>
              <h2 className="font-title text-title-lg text-on-surface">No medicines found</h2>
              <p className="font-body text-body-md text-on-surface-variant max-w-md">
                Try a different search term or clear your filters to see all available medicines.
              </p>
              <button
                type="button"
                onClick={resetAll}
                className="mt-1 px-4 py-2.5 rounded-[8px] bg-primary text-on-primary font-label text-label-lg"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-5 items-stretch">
                {filtered.slice((page - 1) * pageSize, page * pageSize).map((m) => (
                  <MedicineCard key={m.id} medicine={m} />
                ))}
              </div>

              <nav
                aria-label="Pagination"
                className="flex items-center justify-between pt-4 border-t border-outline-variant"
              >
                <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
                  Page {page} of {Math.max(1, Math.ceil(filtered.length / pageSize))}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={page <= 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    className="px-3 py-1.5 rounded-[8px] border border-outline-variant text-on-surface-variant disabled:opacity-50 font-label text-label-md"
                  >
                    Previous
                  </button>
                  {Array.from({ length: Math.max(1, Math.ceil(filtered.length / pageSize)) }, (_, i) => i + 1).map(
                    (num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setPage(num)}
                        className={`px-3 py-1.5 rounded-[8px] font-label text-label-md tabular-nums ${
                          page === num
                            ? "bg-primary text-on-primary"
                            : "bg-surface-container-lowest border border-outline-variant text-on-surface hover:border-primary"
                        }`}
                      >
                        {num}
                      </button>
                    )
                  )}
                  <button
                    type="button"
                    disabled={page >= Math.ceil(filtered.length / pageSize)}
                    onClick={() => setPage((p) => Math.min(Math.ceil(filtered.length / pageSize), p + 1))}
                    className="px-3 py-1.5 rounded-[8px] bg-surface-container-lowest border border-outline-variant text-on-surface hover:border-primary disabled:opacity-50 font-label text-label-md"
                  >
                    Next
                  </button>
                </div>
              </nav>
            </>
          )}

          <p className="font-body text-body-sm text-on-surface-variant text-center">
            All medicines are sourced from DGDA-licensed distributors. Prescription medicines need a valid Rx at checkout.
          </p>
        </section>
      </div>
    </div>
  );
}
