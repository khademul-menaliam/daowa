import Link from "next/link";
import type { Doctor } from "@/types";
import { Avatar, Badge } from "@/components/ui/primitives";

export function DoctorCard({ doctor }: { doctor: Doctor }) {
  return (
    <article className="h-full bg-surface-container-lowest border border-outline-variant rounded-lg p-4 sm:p-5 shadow-sm hover:border-primary transition-colors duration-100 flex flex-col justify-between gap-4">
      <div className="flex items-start gap-3.5">
        <Avatar name={doctor.name} src={doctor.photo} size={56} />
        <div className="min-w-0 flex-1 flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <Badge variant="mint" icon="verified">
              BMDC Verified
            </Badge>
          </div>
          <Link
            href={`/doctors/${doctor.id}`}
            className="font-title text-title-md text-on-surface hover:text-primary transition-colors duration-100 truncate"
          >
            {doctor.name}
          </Link>
          <p className="font-body text-body-sm text-primary font-medium truncate">
            {doctor.specialty}
          </p>
          <p className="font-body text-body-sm text-on-surface-variant truncate">
            {doctor.degrees}
          </p>
        </div>
      </div>

      {/* 2-col Experience & Next Slot box matching Stitch */}
      <div className="grid grid-cols-2 gap-2.5 p-3 rounded-[8px] bg-surface border border-outline-variant">
        <div className="flex flex-col">
          <span className="font-body text-body-sm text-on-surface-variant">Experience</span>
          <span className="font-label text-label-md text-on-surface tabular-nums">
            {doctor.experienceYears} Years
          </span>
        </div>
        <div className="flex flex-col">
          <span className="font-body text-body-sm text-on-surface-variant">Next Slot</span>
          <span
            className={`font-label text-label-md ${
              doctor.availableToday ? "text-primary" : "text-on-surface"
            }`}
          >
            {doctor.availableToday ? "Available Now" : "Tomorrow, 10:00 AM"}
          </span>
        </div>
      </div>

      {/* Bottom: Fee + Book Appointment */}
      <div className="flex items-center justify-between gap-3 pt-1">
        <div className="flex flex-col">
          <span className="font-body text-body-sm text-on-surface-variant">Consultation Fee</span>
          <span className="font-headline text-title-lg font-bold text-on-surface tabular-nums">
            ৳ {doctor.fee.toLocaleString("en-IN")}
          </span>
        </div>
        <Link
          href={`/doctors/${doctor.id}#booking`}
          className="inline-flex items-center justify-center px-4 py-2 rounded-[8px] bg-primary text-on-primary font-label text-label-md hover:opacity-95 transition-colors duration-100 shrink-0"
        >
          Book Appointment
        </Link>
      </div>
    </article>
  );
}
