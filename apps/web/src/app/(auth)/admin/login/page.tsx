import type { Metadata } from "next";
import { AuthForm } from "@/components/auth/AuthForm";

export const metadata: Metadata = { title: "Admin Portal Login — DAOWA" };

export default function AdminLoginPage() {
  return <AuthForm role="admin" mode="login" />;
}
