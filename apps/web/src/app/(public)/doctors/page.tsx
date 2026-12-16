import type { Metadata } from "next";
import { doctorService } from "@/services/doctorService";
import { DoctorsDirectory } from "./DoctorsDirectory";

export const metadata: Metadata = {
  title: "Find a Doctor — DAOWA",
};

export default async function DoctorsPage() {
  const doctors = await doctorService.list();
  return <DoctorsDirectory doctors={doctors} />;
}
