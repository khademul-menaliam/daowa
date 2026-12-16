import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { doctorService } from "@/services/doctorService";
import { DoctorBooking } from "./DoctorBooking";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const doctor = await doctorService.getById(id);
  return { title: doctor ? `${doctor.name} — Book Appointment — DAOWA` : "Doctor — DAOWA" };
}

export default async function DoctorPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const doctor = await doctorService.getById(id);
  if (!doctor) notFound();
  return <DoctorBooking doctor={doctor} />;
}
