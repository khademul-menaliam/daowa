import type { Metadata } from "next";
import { AuthForm } from "@/components/auth/AuthForm";

export const metadata: Metadata = { title: "Create Patient Account — DAOWA" };

export default function PatientRegisterPage() {
  return <AuthForm role="patient" mode="register" />;
}
