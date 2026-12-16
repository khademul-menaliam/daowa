import Link from "next/link";
import { Logo } from "@/components/ui/Logo";

export function SiteFooter() {
  return (
    <footer className="bg-surface-container-lowest border-t border-outline-variant mt-16">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div className="flex flex-col gap-3">
          <Logo />
          <p className="font-body text-body-md text-on-surface-variant max-w-xs">
            Healthcare, Within Reach. Authentic medicines, BMDC-verified doctors
            and DGDA-licensed partner pharmacies across Bangladesh.
          </p>
          <p className="font-bangla text-bangla-md text-on-surface-variant">
            স্বাস্থ্যসেবা, আপনার হাতের মুঠোয়।
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="font-title text-title-md text-on-surface">Explore</h3>
          <div className="flex flex-col gap-2 font-body text-body-md text-on-surface-variant">
            <Link href="/medicines" className="hover:text-primary">
              Explore Medicines
            </Link>
            <Link href="/doctors" className="hover:text-primary">
              Find a Doctor
            </Link>
            <Link href="/consult/c-1001/waiting-room" className="hover:text-primary">
              Online Consultation
            </Link>
            <Link href="/#pharmacies" className="hover:text-primary">
              Partner Pharmacies
            </Link>
            <Link href="/#articles" className="hover:text-primary">
              Health Articles
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="font-title text-title-md text-on-surface">Portals</h3>
          <div className="flex flex-col gap-2 font-body text-body-md text-on-surface-variant">
            <Link href="/patient/login" className="hover:text-primary">
              Patient Portal
            </Link>
            <Link href="/doctor/login" className="hover:text-primary">
              Doctor Portal
            </Link>
            <Link href="/pharmacy/login" className="hover:text-primary">
              Pharmacy Portal
            </Link>
            <Link href="/pos" className="hover:text-primary">
              Pharmacy POS (Tablet)
            </Link>
            <Link href="/admin/login" className="hover:text-primary">
              Admin Portal (Restricted)
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="font-title text-title-md text-on-surface">Contact</h3>
          <div className="flex flex-col gap-2 font-body text-body-md text-on-surface-variant">
            <span className="flex items-start gap-2">
              <span className="material-symbols-outlined text-primary text-title-md" aria-hidden="true">
                call
              </span>
              <span className="tabular-nums">+880 9600-123456</span>
            </span>
            <span className="flex items-start gap-2">
              <span className="material-symbols-outlined text-primary text-title-md" aria-hidden="true">
                mail
              </span>
              <span>support@daowa.com.bd</span>
            </span>
            <span className="flex items-start gap-2">
              <span className="material-symbols-outlined text-primary text-title-md" aria-hidden="true">
                location_on
              </span>
              <span>Road 27, Dhanmondi, Dhaka 1209, Bangladesh</span>
            </span>
            <span className="flex items-start gap-2">
              <span className="material-symbols-outlined text-primary text-title-md" aria-hidden="true">
                schedule
              </span>
              <span>Emergency support: 24/7</span>
            </span>
          </div>
        </div>
      </div>

      <div className="border-t border-outline-variant">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 font-body text-body-sm text-on-surface-variant">
          <span>© 2026 DAOWA Healthcare Ltd. All rights reserved.</span>
          <span className="flex items-center gap-4">
            <Link href="/#articles" className="hover:text-primary">
              Privacy Policy
            </Link>
            <Link href="/#articles" className="hover:text-primary">
              Terms of Service
            </Link>
            <span>DGDA-compliant partner network</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
