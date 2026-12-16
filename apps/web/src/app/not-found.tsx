import Link from "next/link";
import { Logo } from "@/components/ui/Logo";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-surface flex flex-col">
      <header className="h-16 px-4 sm:px-8 bg-surface-container-lowest border-b border-outline-variant flex items-center">
        <Logo />
      </header>
      <main className="flex-1 flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-surface-container-lowest border border-outline-variant rounded-lg p-8 flex flex-col items-center text-center gap-4">
          <span className="w-16 h-16 rounded-full bg-primary-container text-primary flex items-center justify-center">
            <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">search_off</span>
          </span>
          <h1 className="font-headline text-headline-md text-on-surface">Page not found</h1>
          <p className="font-body text-body-md text-on-surface-variant">
            The page you are looking for does not exist or may have moved.
          </p>
          <div className="flex flex-wrap justify-center gap-2.5 pt-1">
            <Link href="/" className="px-4 py-2.5 rounded-[8px] bg-primary text-on-primary font-label text-label-lg">
              Back to Homepage
            </Link>
            <Link href="/medicines" className="px-4 py-2.5 rounded-[8px] bg-surface-container-lowest text-primary border border-outline-variant font-label text-label-lg">
              Explore Medicines
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
