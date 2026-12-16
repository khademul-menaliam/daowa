import type { Metadata } from "next";
import { dashboardService } from "@/services/dashboardService";
import { PosTerminal } from "./PosTerminal";

export const metadata: Metadata = { title: "DAOWA Pharmacy POS" };

export default async function PosPage() {
  const products = await dashboardService.getPosProducts();
  return <PosTerminal products={products} />;
}
