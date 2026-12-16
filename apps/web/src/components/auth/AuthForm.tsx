"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormField, inputClass } from "@/components/ui/primitives";

type Role = "patient" | "doctor" | "pharmacy" | "admin";
type Mode = "login" | "register";

interface FieldDef {
  name: string;
  label: string;
  type?: string;
  placeholder: string;
  hint?: string;
  aside?: string;
  options?: string[];
  autoComplete?: string;
}

const config: Record<
  Role,
  {
    icon: string;
    badge: string;
    badgeVariant: "primary" | "neutral" | "warning";
    loginTitle: string;
    loginDesc: string;
    registerTitle: string;
    registerDesc: string;
    loginFields: FieldDef[];
    registerFields: FieldDef[];
    redirect: string;
    footerNote: string;
    footerPrompt: string;
    footerLinkLabel: string;
    footerLink: string;
    canRegister: boolean;
  }
> = {
  patient: {
    icon: "favorite",
    badge: "Patient Portal · /patient/login",
    badgeVariant: "primary",
    loginTitle: "Sign in to Patient Portal",
    loginDesc: "Order medicines, book doctor appointments, and access your private medical records.",
    registerTitle: "Create Patient Account",
    registerDesc: "Start ordering medicines and booking BMDC-verified doctors from one account.",
    loginFields: [
      { name: "identifier", label: "Phone Number or Email", placeholder: "+880 1711-000482 or tanvir@example.com", autoComplete: "username" },
      { name: "password", label: "Password", type: "password", placeholder: "Enter your password", aside: "Forgot password?", autoComplete: "current-password" },
    ],
    registerFields: [
      { name: "fullName", label: "Full Name", placeholder: "e.g. Tanvir Hasan", autoComplete: "name" },
      { name: "phone", label: "Mobile Number", placeholder: "+880 1711-000482", autoComplete: "tel" },
      { name: "email", label: "Email Address (optional)", type: "email", placeholder: "tanvir@example.com", autoComplete: "email" },
      { name: "password", label: "Password", type: "password", placeholder: "At least 6 characters", hint: "Use 6 or more characters.", autoComplete: "new-password" },
      { name: "confirm", label: "Confirm Password", type: "password", placeholder: "Re-enter your password", autoComplete: "new-password" },
    ],
    redirect: "/dashboard/customer",
    footerNote: "Authenticated patients redirect to /dashboard/customer",
    footerPrompt: "New to DAOWA?",
    footerLinkLabel: "Create Patient Account →",
    footerLink: "/patient/register",
    canRegister: true,
  },
  doctor: {
    icon: "stethoscope",
    badge: "Doctor Portal · /doctor/login",
    badgeVariant: "primary",
    loginTitle: "Doctor Portal Sign In",
    loginDesc: "Access your clinical schedule, conduct live video consultations, and issue digital prescriptions.",
    registerTitle: "Register as a Doctor",
    registerDesc: "Create your clinical profile. New accounts need BMDC verification before consultations go live.",
    loginFields: [
      { name: "identifier", label: "Registered Email or Phone", placeholder: "dr.farhana@daowa.com.bd", autoComplete: "username" },
      { name: "password", label: "Password", type: "password", placeholder: "Enter your password", aside: "Forgot password?", autoComplete: "current-password" },
    ],
    registerFields: [
      { name: "fullName", label: "Full Name", placeholder: "e.g. Dr. Farhana Rahman", autoComplete: "name" },
      { name: "bmdc", label: "BMDC Registration Number", placeholder: "e.g. 78211", hint: "Digits only, as printed on your BMDC certificate." },
      { name: "specialty", label: "Specialty", placeholder: "Select specialty", options: ["Medicine Specialist", "Cardiologist", "Dermatologist", "Paediatrician", "Other"] },
      { name: "phone", label: "Mobile Number", placeholder: "+880 1711-000482", autoComplete: "tel" },
      { name: "password", label: "Password", type: "password", placeholder: "At least 6 characters", hint: "Use 6 or more characters.", autoComplete: "new-password" },
    ],
    redirect: "/dashboard/doctor",
    footerNote: "Authenticated doctors redirect to /dashboard/doctor",
    footerPrompt: "BMDC-certified physician?",
    footerLinkLabel: "Register as a Doctor →",
    footerLink: "/doctor/register",
    canRegister: true,
  },
  pharmacy: {
    icon: "storefront",
    badge: "Pharmacy Portal · /pharmacy/login",
    badgeVariant: "neutral",
    loginTitle: "Pharmacy & POS Sign In",
    loginDesc: "Manage authorized pharmacy branches, inventory batches, and POS billing.",
    registerTitle: "Register Your Pharmacy",
    registerDesc: "Tell us about your DGDA-licensed pharmacy or clinic. Our team reviews every application.",
    loginFields: [
      { name: "identifier", label: "Pharmacy Account Email or Staff ID", placeholder: "manager@lazzpharma.com.bd or EMP-204", autoComplete: "username" },
      { name: "password", label: "Password", type: "password", placeholder: "Enter your password", aside: "Forgot password?", autoComplete: "current-password" },
      { name: "branch", label: "Authorized Branch (Post-Auth Selection)", placeholder: "", options: ["Lazz Pharma — Dhanmondi 27", "Lazz Pharma — Gulshan 2", "Lazz Pharma — Uttara Sector 7"] },
    ],
    registerFields: [
      { name: "pharmacyName", label: "Pharmacy / Business Name", placeholder: "e.g. Lazz Pharma" },
      { name: "dgda", label: "DGDA License Number", placeholder: "e.g. DG-2019-48211" },
      { name: "ownerName", label: "Owner / Manager Full Name", placeholder: "e.g. Rahim Uddin" },
      { name: "branch", label: "Primary Branch Address", placeholder: "House 71, Road 27, Dhanmondi, Dhaka" },
      { name: "email", label: "Business Email", type: "email", placeholder: "manager@lazzpharma.com.bd" },
      { name: "password", label: "Password", type: "password", placeholder: "At least 6 characters", hint: "Use 6 or more characters.", autoComplete: "new-password" },
    ],
    redirect: "/dashboard/pharmacy",
    footerNote: "Managers redirect to /dashboard/pharmacy · Cashiers to /pos",
    footerPrompt: "DGDA-licensed pharmacy?",
    footerLinkLabel: "Register Your Pharmacy →",
    footerLink: "/pharmacy/register",
    canRegister: true,
  },
  admin: {
    icon: "verified_user",
    badge: "Restricted Access · /admin/login",
    badgeVariant: "warning",
    loginTitle: "Admin Portal Sign In",
    loginDesc: "Permission-controlled access for authorized DAOWA platform administrators.",
    registerTitle: "",
    registerDesc: "",
    loginFields: [
      { name: "email", label: "Administrator Email", type: "email", placeholder: "admin@daowa.com.bd", autoComplete: "username" },
      { name: "password", label: "Password", type: "password", placeholder: "Enter administrator password", autoComplete: "current-password" },
      { name: "mfa", label: "Multi-Factor Authentication (MFA Code)", placeholder: "6-digit authenticator code" },
    ],
    registerFields: [],
    redirect: "/dashboard/admin",
    footerNote: "RBAC & MFA enforced · Authenticated admins redirect to /dashboard/admin",
    footerPrompt: "",
    footerLinkLabel: "",
    footerLink: "",
    canRegister: false,
  },
};

function validateField(role: Role, mode: Mode, name: string, value: string, all: Record<string, string>): string {
  const v = value.trim();
  if (name === "email" && !v && role !== "patient") return "Email is required.";
  if (name === "email" && v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return "Enter a valid email address.";
  if (name === "identifier" && !v) return "This field is required.";
  if (name === "password" && v.length < 6) return "Password must be at least 6 characters.";
  if (name === "confirm" && v !== all.password) return "Passwords do not match.";
  if (name === "phone" && !/^(\+8801|01)[3-9]\d{8}$/.test(v.replace(/[\s-]/g, ""))) return "Enter a valid Bangladeshi mobile number.";
  if (name === "fullName" && v.length < 3) return "Enter your full name.";
  if (name === "ownerName" && v.length < 3) return "Enter the owner or manager name.";
  if (name === "pharmacyName" && v.length < 2) return "Enter your pharmacy name.";
  if (name === "dgda" && v.length < 4) return "Enter your DGDA license number.";
  if (name === "bmdc" && !/^\d{4,6}$/.test(v)) return "Enter a valid BMDC registration number (4–6 digits).";
  if (name === "branch" && role === "pharmacy" && mode === "register" && v.length < 5) return "Enter the branch address.";
  if (name === "mfa" && !/^\d{6}$/.test(v)) return "Enter the 6-digit code from your authenticator app.";
  const required = ["fullName", "phone", "bmdc", "specialty", "pharmacyName", "dgda", "ownerName", "branch", "mfa", "identifier", "email", "password", "confirm", "reason"];
  if (role !== "patient" && name === "email" && mode === "login" && !v) return "Email is required.";
  if (required.includes(name) && !v) {
    if (role === "patient" && (name === "email" || name === "confirm")) return "";
    return "This field is required.";
  }
  return "";
}

export function AuthForm({ role, mode }: { role: Role; mode: Mode }) {
  const c = config[role];
  const router = useRouter();
  const [values, setValues] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  // Patient login method: password or OTP
  const [authMode, setAuthMode] = useState<"password" | "otp">("password");
  // Pharmacy login role: manager or staff
  const [pharmacyRole, setPharmacyRole] = useState<"manager" | "staff">("manager");

  const fields = mode === "login" ? c.loginFields : c.registerFields;

  function update(name: string, value: string) {
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const next: Record<string, string> = {};
    for (const f of fields) {
      // OTP mode on patient login swaps password for a 6-digit code
      if (role === "patient" && mode === "login" && f.name === "password" && authMode === "otp") continue;
      const err = validateField(role, mode, f.name, values[f.name] ?? "", values);
      if (err) next[f.name] = err;
    }
    if (role === "patient" && mode === "login" && authMode === "otp") {
      if (!/^\d{6}$/.test((values.otp ?? "").trim())) next.otp = "Enter the 6-digit SMS code.";
    }
    if (mode === "register" && role !== "doctor" && values.terms !== "yes") {
      next.terms = role === "pharmacy"
        ? "Please confirm your DGDA license details."
        : "Please accept the Terms of Service and Privacy Policy.";
    }
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setSubmitting(true);
    // Demo only: simulated request. Phase 3 replaces this with authService.login().
    window.setTimeout(() => {
      setSubmitting(false);
      if (mode === "register") {
        setDone(true);
      } else {
        const target =
          role === "patient"
            ? "/dashboard/customer"
            : role === "pharmacy" && pharmacyRole === "staff"
              ? "/pos"
              : c.redirect;
        router.push(target);
      }
    }, 600);
  }

  const badgeStyles =
    c.badgeVariant === "warning"
      ? "bg-warning-container text-on-warning-container"
      : c.badgeVariant === "neutral"
        ? "bg-surface-container-low text-primary"
        : "bg-primary-container text-on-primary-container";

  if (done) {
    return (
      <main className="max-w-md w-full mx-auto my-8 bg-surface-container-lowest border border-outline-variant rounded-lg p-6 sm:p-8 shadow-sm flex flex-col gap-5">
        <span className="w-14 h-14 rounded-full bg-primary-container text-primary flex items-center justify-center">
          <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">mark_email_read</span>
        </span>
        <div className="flex flex-col gap-2">
          <h1 className="font-headline text-headline-md text-on-surface">
            {role === "doctor"
              ? "BMDC verification request received"
              : role === "pharmacy"
                ? "Pharmacy application received"
                : "Welcome to DAOWA"}
          </h1>
          <p className="font-body text-body-md text-on-surface-variant">
            {role === "doctor"
              ? "Our verification team will check your BMDC registration details. You will get an SMS once your account is approved."
              : role === "pharmacy"
                ? "Our onboarding team will review your DGDA license and branch details within 2 working days."
                : "Your patient account request has been recorded. In the live product you would now receive an OTP to verify your mobile number."}
          </p>
        </div>
        <div className="p-3.5 rounded-[8px] bg-surface border border-outline-variant font-body text-body-sm text-on-surface-variant">
          This is a frontend demo. No account was created and no data was sent to a server.
        </div>
        <Link
          href={`/${role}/login`}
          className="w-full inline-flex items-center justify-center py-3 rounded-[8px] bg-primary text-on-primary font-label text-label-lg hover:opacity-95"
        >
          Go to {role === "patient" ? "Patient" : role === "doctor" ? "Doctor" : "Pharmacy"} Sign In
        </Link>
      </main>
    );
  }

  return (
    <main className="max-w-md w-full mx-auto my-8 bg-surface-container-lowest border border-outline-variant rounded-lg p-6 sm:p-8 shadow-sm flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <span className={`self-start inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-label text-label-sm ${badgeStyles}`}>
          <span className="material-symbols-outlined text-body-md" aria-hidden="true">{c.icon}</span>
          {mode === "login" ? c.badge : c.badge.replace("/login", "/register")}
        </span>
        <h1 className="font-headline text-headline-md text-on-surface">
          {mode === "login" ? c.loginTitle : c.registerTitle}
        </h1>
        <p className="font-body text-body-md text-on-surface-variant">
          {mode === "login" ? c.loginDesc : c.registerDesc}
        </p>
      </div>

      {role === "doctor" && (
        <div className="p-3.5 rounded-md bg-primary-container/60 border border-outline-variant flex items-start gap-2.5">
          <span className="material-symbols-outlined text-primary text-title-md shrink-0 mt-0.5" aria-hidden="true">verified</span>
          <div>
            <p className="font-label text-label-md text-on-surface">BMDC Verification Required</p>
            <p className="font-body text-body-sm text-on-surface-variant">
              New doctor accounts undergo BMDC registration verification before video consultations go live.
            </p>
          </div>
        </div>
      )}

      {role === "admin" && (
        <div className="p-3.5 rounded-md bg-warning-container/60 border border-outline-variant flex items-start gap-2.5">
          <span className="material-symbols-outlined text-warning text-title-md shrink-0 mt-0.5" aria-hidden="true">shield_lock</span>
          <div>
            <p className="font-label text-label-md text-on-surface">Authorized Personnel Only</p>
            <p className="font-body text-body-sm text-on-surface-variant">
              Public registration is disabled. All sign-in attempts and role actions are recorded in the audit log.
            </p>
          </div>
        </div>
      )}

      {role === "patient" && mode === "login" && (
        <div className="grid grid-cols-2 gap-1 p-1 rounded-md bg-surface border border-outline-variant">
          {(["password", "otp"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setAuthMode(m)}
              aria-pressed={authMode === m}
              className={`py-2 rounded-[6px] font-label text-label-md transition-colors duration-100 ${
                authMode === m ? "bg-primary text-on-primary" : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              {m === "password" ? "Password" : "OTP Login"}
            </button>
          ))}
        </div>
      )}

      {role === "pharmacy" && mode === "login" && (
        <div className="grid grid-cols-2 gap-1 p-1 rounded-md bg-surface border border-outline-variant">
          {(
            [
              ["manager", "Pharmacy Manager"],
              ["staff", "POS Staff / Cashier"],
            ] as const
          ).map(([r, label]) => (
            <button
              key={r}
              type="button"
              onClick={() => setPharmacyRole(r)}
              aria-pressed={pharmacyRole === r}
              className={`py-2 rounded-[6px] font-label text-label-md transition-colors duration-100 ${
                pharmacyRole === r ? "bg-primary text-on-primary" : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        {fields.map((f) => {
          const isOtpMode = role === "patient" && mode === "login" && f.name === "password" && authMode === "otp";
          if (isOtpMode) {
            return (
              <FormField key="otp" label="6-Digit OTP Code" error={errors.otp}>
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={values.otp ?? ""}
                  onChange={(e) => update("otp", e.target.value.replace(/\D/g, ""))}
                  placeholder="Enter 6-digit SMS code"
                  className={`${inputClass} tabular-nums tracking-widest`}
                />
                <button type="button" className="self-end font-label text-label-sm text-primary hover:underline -mt-1">
                  Send OTP
                </button>
              </FormField>
            );
          }

          return (
            <FormField
              key={f.name}
              label={f.label}
              hint={f.hint}
              error={errors[f.name]}
              aside={
                f.aside ? (
                  <button type="button" className="font-label text-label-sm text-primary hover:underline">
                    {f.aside}
                  </button>
                ) : undefined
              }
            >
              {f.options ? (
                <select
                  value={values[f.name] ?? ""}
                  onChange={(e) => update(f.name, e.target.value)}
                  className={`${inputClass} appearance-none ${!values[f.name] ? "text-on-surface-variant" : ""}`}
                  aria-invalid={Boolean(errors[f.name])}
                >
                  <option value="">{f.placeholder}</option>
                  {f.options.map((o) => (
                    <option key={o} value={o}>{o}</option>
                  ))}
                </select>
              ) : (
                <input
                  type={f.type ?? "text"}
                  value={values[f.name] ?? ""}
                  onChange={(e) => update(f.name, e.target.value)}
                  placeholder={f.placeholder}
                  autoComplete={f.autoComplete}
                  aria-invalid={Boolean(errors[f.name])}
                  className={`${inputClass} ${
                    f.name === "phone" || f.name === "mfa" || f.name === "bmdc" ? "tabular-nums" : ""
                  }`}
                />
              )}
            </FormField>
          );
        })}

        {mode === "register" && role !== "doctor" && (
          <label className="flex items-start gap-2 font-body text-body-sm text-on-surface-variant">
            <input
              type="checkbox"
              checked={values.terms === "yes"}
              onChange={(e) => update("terms", e.target.checked ? "yes" : "")}
              className="mt-0.5 accent-primary"
            />
            {role === "pharmacy"
              ? "I confirm the pharmacy holds a valid DGDA license and the details are accurate."
              : "I agree to the DAOWA Terms of Service and Privacy Policy."}
          </label>
        )}
        {mode === "register" && role !== "doctor" && errors.terms && (
          <span role="alert" className="font-body text-body-sm text-error">{errors.terms}</span>
        )}

        <button
          type="submit"
          disabled={submitting}
          className={`w-full py-3 rounded-[8px] font-label text-label-lg transition-colors duration-100 hover:opacity-95 disabled:opacity-70 ${
            role === "admin"
              ? "bg-on-surface text-surface-container-lowest"
              : "bg-primary text-on-primary"
          }`}
        >
          {submitting
            ? "Please wait..."
            : mode === "login"
              ? role === "patient"
                ? "Sign In to Patient Dashboard"
                : role === "doctor"
                  ? "Sign In to Doctor Dashboard"
                  : role === "pharmacy"
                    ? "Sign In to Pharmacy Workspace"
                    : "Verify & Sign In to Admin Console"
              : role === "patient"
                ? "Create Patient Account"
                : role === "doctor"
                  ? "Submit for BMDC Verification"
                  : "Submit Pharmacy Application"}
        </button>
      </form>

      {c.canRegister && (
        <div className="pt-4 border-t border-outline-variant flex items-center justify-between gap-2 font-body text-body-sm">
          <span className="text-on-surface-variant">{c.footerPrompt}</span>
          <Link
            href={mode === "login" ? c.footerLink : `/${role}/login`}
            className="font-label text-label-md text-primary hover:underline text-right"
          >
            {mode === "login" ? c.footerLinkLabel : "Already have an account? Sign in →"}
          </Link>
        </div>
      )}

      <p className="text-center font-body text-body-sm text-on-surface-variant border-t border-outline-variant pt-4">
        {c.footerNote}
      </p>
    </main>
  );
}
