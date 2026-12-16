import { Suspense } from "react";
import type { Metadata } from "next";
import { medicineService } from "@/services/medicineService";
import { MedicinesCatalog } from "./MedicinesCatalog";

export const metadata: Metadata = {
  title: "Explore Medicines — DAOWA",
};

export default async function MedicinesPage() {
  const medicines = await medicineService.list();
  return (
    <Suspense
      fallback={
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-10 font-body text-body-md text-on-surface-variant">
          Loading medicines...
        </div>
      }
    >
      <MedicinesCatalog medicines={medicines} />
    </Suspense>
  );
}
