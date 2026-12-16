import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { medicineService } from "@/services/medicineService";
import { MedicineDetail } from "./MedicineDetail";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const medicine = await medicineService.getById(id);
  return { title: medicine ? `${medicine.brandName} ${medicine.strength} — DAOWA` : "Medicine — DAOWA" };
}

export default async function MedicinePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [medicine, all] = await Promise.all([
    medicineService.getById(id),
    medicineService.list(),
  ]);
  if (!medicine) notFound();

  const related = [
    ...all.filter((m) => m.category === medicine.category && m.id !== medicine.id),
    ...all.filter((m) => m.category !== medicine.category && m.id !== medicine.id),
  ].slice(0, 4);

  return <MedicineDetail medicine={medicine} related={related} />;
}
