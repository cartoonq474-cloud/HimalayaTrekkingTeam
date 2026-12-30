import Link from "next/link";
import { Info } from "lucide-react";
import {
  CardAwardRibbonIcon,
  CardCalendarIcon,
  CardGroupIcon,
  ExactArrowRightIcon,
} from "@/components/ExactIcons";
import type { TripRecord } from "@/data/trips";
import { assetPath } from "@/lib/assets";

interface TripCardProps {
  trip: TripRecord;
  variant?: "carousel" | "grid" | "finder";
  hideTripType?: boolean;
}

export function TripCard({ trip, variant = "carousel", hideTripType = false }: TripCardProps) {
  const widthClass =
    variant === "carousel"
      ? "w-[min(clamp(296px,26vw,336px),calc(100vw-32px))] shrink-0 snap-start"
      : "w-full";

  return (
    <Link
      href={`/trip/${trip.slug}/`}
      className={`ace-trip-card group flex flex-col justify-between ${widthClass}`}
    >
      <div>
        {/* 3:2 Photo */}
        <div className="relative aspect-[3/2] w-full overflow-hidden bg-[#0B3150]">
          <img
            src={assetPath(trip.image)}
            alt={trip.title}
            loading="lazy"
            className="ace-card-img h-full w-full object-cover"
          />
          {trip.badge && (
            <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-[#D98216] px-3 py-1 text-[12px] font-semibold text-white shadow-sm">
              <CardAwardRibbonIcon className="h-4 w-4" />
              {trip.badge}
            </span>
          )}
        </div>

        {/* Body on #0260a5 */}
        <div className="p-4 pb-3">
          {/* Metadata pills */}
          <div className="mb-2.5 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/15 px-2.5 py-1 text-[12px] font-medium text-white">
              <CardCalendarIcon className="h-4 w-4 text-white/90" />
              {trip.days} {trip.days === 1 ? "Day" : "Days"}
            </span>
            {!hideTripType && (
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[12px] font-semibold ${
                  trip.tripType === "Group & Private"
                    ? "bg-[#e3f4ea] text-[#0f6236]"
                    : "bg-[#f3ebff] text-[#6d28d9]"
                }`}
              >
                <CardGroupIcon className="h-4 w-4" />
                {trip.tripType}
              </span>
            )}
          </div>

          {/* Title */}
          <h3 className="text-[16px] font-semibold leading-[1.4] text-white transition-colors group-hover:text-[#ffd28a]">
            {trip.title}
          </h3>

          {/* Extra lines for Find Trips variant */}
          {variant === "finder" && (
            <div className="mt-2.5 space-y-1.5">
              <p className="text-[13px] text-white/80">
                {trip.destination}
                {trip.region ? ` · ${trip.region}` : ""}
              </p>
              <div className="flex items-center gap-2 text-[12px] text-white/80">
                <div className="flex items-center gap-0.5" aria-label={`Difficulty level ${trip.difficultyLevel} of 5`}>
                  {[1, 2, 3, 4, 5].map((lvl) => (
                    <span
                      key={lvl}
                      className={`h-1.5 w-3 rounded-full ${
                        lvl <= trip.difficultyLevel ? "bg-[#D98216]" : "bg-white/25"
                      }`}
                    />
                  ))}
                </div>
                <span className="font-medium text-white/95">{trip.difficultyLabel}</span>
                <Info className="h-3.5 w-3.5 text-white/75" />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Price & Amber Circle Arrow Footer */}
      <div className="mx-4 flex items-end justify-between border-t border-white/20 pb-4 pt-3.5">
        <div>
          {trip.priceUsd !== null ? (
            <>
              <span className="block text-[11px] font-medium text-white/75">From</span>
              <div className="flex items-baseline gap-1">
                <span className="text-[18px] font-bold tracking-tight text-white">
                  USD {trip.priceUsd.toLocaleString()}
                </span>
                <span className="text-[12px] text-white/75">per person</span>
              </div>
            </>
          ) : (
            <span className="inline-block text-[12px] font-bold uppercase tracking-wide text-white/85">
              PRICE ON REQUEST
            </span>
          )}
        </div>

        <span
          className="ace-card-go inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#D98216] text-white shadow-sm"
          aria-hidden="true"
        >
          <ExactArrowRightIcon className="h-5 w-5" />
        </span>
      </div>
    </Link>
  );
}
