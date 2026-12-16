import type { Metadata } from "next";
import { AuthForm } from "@/components/auth/AuthForm";

export const metadata: Metadata = { title: "Patient Portal Login — DAOWA" };

export default function PatientLoginPage() {
  return <AuthForm role="patient" mode="login" />;
}
