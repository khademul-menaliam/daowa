import type { Metadata } from "next";
import { AuthForm } from "@/components/auth/AuthForm";

export const metadata: Metadata = { title: "Pharmacy Portal Login — DAOWA" };

export default function PharmacyLoginPage() {
  return <AuthForm role="pharmacy" mode="login" />;
}
