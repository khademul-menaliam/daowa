import type { Metadata } from "next";
import { AuthForm } from "@/components/auth/AuthForm";

export const metadata: Metadata = { title: "Register as a Doctor — DAOWA" };

export default function DoctorRegisterPage() {
  return <AuthForm role="doctor" mode="register" />;
}
