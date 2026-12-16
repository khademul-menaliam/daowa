import Link from "next/link";
import { Logo } from "@/components/ui/Logo";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col justify-between p-4 sm:p-8">
      <header className="max-w-5xl w-full mx-auto flex items-center justify-between">
        <Logo />
        <Link
          href="/"
          className="font-label text-label-md text-primary hover:underline"
        >
          Back to Homepage
        </Link>
      </header>
      <main className="w-full">{children}</main>
      <footer className="max-w-5xl w-full mx-auto text-center font-body text-body-sm text-on-surface-variant">
        Role-based access enforced · DAOWA Healthcare Ecosystem
      </footer>
    </div>
  );
}
