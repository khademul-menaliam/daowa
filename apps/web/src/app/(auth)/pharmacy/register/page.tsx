import type { Metadata } from "next";
import { AuthForm } from "@/components/auth/AuthForm";

export const metadata: Metadata = { title: "Register Your Pharmacy — DAOWA" };

export default function PharmacyRegisterPage() {
  return <AuthForm role="pharmacy" mode="register" />;
}
