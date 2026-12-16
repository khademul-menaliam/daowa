import type { Metadata } from "next";
import { AdminCommandCenter } from "./AdminCommandCenter";

export const metadata: Metadata = {
  title: "DAOWA Platform Command Center — Super Admin",
};

export default function AdminDashboardPage() {
  return <AdminCommandCenter />;
}
