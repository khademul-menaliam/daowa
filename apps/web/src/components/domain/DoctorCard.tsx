import Link from "next/link";
import type { Doctor } from "@/types";
import { Avatar, Badge } from "@/components/ui/primitives";

export function DoctorCard({ doctor }: { doctor: Doctor }) {
  return (
    <article className="bg-surface-container-lowest border border-outline-variant rounded-lg p-5 flex flex-col gap-4 hover:border-primary transition-colors duration-100">
      <div className="flex items-start gap-4">
        <Avatar name={doctor.name} src={doctor.photo || undefined} size={64} />
        <div className="min-w-0 flex-1 flex flex-col gap-1">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="font-title text-title-lg text-on-surface truncate">
                {doctor.name}
              </h3>
              <p className="font-body text-body-md text-primary">{doctor.specialty}</p>
            </div>
            <span className="inline-flex items-center gap-1 font-label text-label-md text-on-surface tabular-nums shrink-0">
              <span
                className="material-symbols-outlined text-warning text-body-lg"
                style={{ fontVariationSettings: '"FILL" 1' }}
                aria-hidden="true"
              >
                star
              </span>
              {doctor.rating}
            </span>
          </div>
          <p className="font-body text-body-sm text-on-surface-variant">{doctor.degrees}</p>
          <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
            {doctor.bmdc} · {doctor.experienceYears} yrs exp
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 font-body text-body-sm text-on-surface-variant">
        <span className="inline-flex items-center gap-1">
          <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
            local_hospital
          </span>
          {doctor.hospital}
        </span>
        <span className="inline-flex items-center gap-1">
          <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
            location_on
          </span>
          {doctor.area}, {doctor.city}
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {doctor.focusAreas.slice(0, 3).map((tag) => (
          <Badge key={tag} variant="neutral">
            {tag}
          </Badge>
        ))}
      </div>

      <div className="flex items-center justify-between gap-3 pt-3 border-t border-outline-variant">
        <div className="flex flex-col">
          <span className="font-headline text-title-lg font-bold text-on-surface tabular-nums">
            ৳{doctor.fee}
          </span>
          <span className="font-body text-body-sm text-on-surface-variant">
            {doctor.availableToday ? (
              <span className="inline-flex items-center gap-1 text-primary">
                <span className="w-1.5 h-1.5 rounded-full bg-secondary" aria-hidden="true" />
                Available today
              </span>
            ) : (
              "Next: Tomorrow"
            )}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href={`/doctors/${doctor.id}`}
            className="px-3.5 py-2 rounded-[8px] bg-surface-container-lowest text-primary border border-outline-variant font-label text-label-lg hover:bg-surface-container-low transition-colors duration-100"
          >
            View Profile
          </Link>
          <Link
            href={`/doctors/${doctor.id}#booking`}
            className="px-3.5 py-2 rounded-[8px] bg-primary text-on-primary font-label text-label-lg hover:opacity-95 transition-colors duration-100"
          >
            Book Now
          </Link>
        </div>
      </div>
    </article>
  );
}
