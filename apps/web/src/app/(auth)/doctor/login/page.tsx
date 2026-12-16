import type { Metadata } from "next";
import { AuthForm } from "@/components/auth/AuthForm";

export const metadata: Metadata = { title: "Doctor Portal Login — DAOWA" };

export default function DoctorLoginPage() {
  return <AuthForm role="doctor" mode="login" />;
}
