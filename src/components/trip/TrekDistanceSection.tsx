"use client";

import React, { useMemo } from "react";
import type { TripItineraryDay } from "@/data/trips";

interface TrekDistanceSectionProps {
  tripTitle: string;
  itinerary: TripItineraryDay[];
  unit: "m" | "ft";
}

function parseKm(distance?: string): number | null {
  if (!distance) return null;
  const match = distance.match(/([\d.]+)\s*km/i);
  if (!match) return null;
  const val = parseFloat(match[1]);
  return Number.isFinite(val) ? val : null;
}

function parseMeters(day: TripItineraryDay): number | null {
  if (typeof day.maxAltitudeM === "number") return day.maxAltitudeM;
  if (!day.maxAltitude) return null;
  const match = day.maxAltitude.match(/([\d,]+)\s*m\b/i);
  if (!match) return null;
  const val = parseInt(match[1].replace(/,/g, ""), 10);
  return Number.isFinite(val) ? val : null;
}

function formatAltitude(meters: number | null, unit: "m" | "ft"): string | null {
  if (meters === null) return null;
  if (unit === "m") {
    return `${meters.toLocaleString()} m`;
  }
  const feet = Math.round(meters * 3.28084);
  return `${feet.toLocaleString()} ft`;
}

function formatDurationCell(day: TripItineraryDay): string | null {
  if (day.duration) return day.duration;
  const parts: string[] = [];
  if (day.flight) parts.push(day.flight);
  if (day.drive && day.flight) parts.push(day.drive);
  return parts.length > 0 ? parts.join(", ") : null;
}

export function TrekDistanceSection({
  tripTitle,
  itinerary,
  unit,
}: TrekDistanceSectionProps) {
  const hasDistanceData = itinerary.some((d) => Boolean(d.distance));

  const totalDistanceLabel = useMemo(() => {
    const totalKm = itinerary.reduce((sum, d) => {
      const km = parseKm(d.distance);
      return sum + (km ?? 0);
    }, 0);
    if (totalKm <= 0) return null;
    const roundedKm = Math.round(totalKm * 10) / 10;
    const totalMi = Math.round(totalKm * 0.621371 * 10) / 10;
    return `${roundedKm.toLocaleString()} km / ${totalMi.toLocaleString()} mi`;
  }, [itinerary]);

  if (!hasDistanceData) return null;

  return (
    <div className="mt-10 sm:mt-12">
      <h3 className="mb-4 text-[1.125rem] font-bold leading-6 text-[var(--t2head)]">
        {tripTitle} distance
      </h3>

      <div className="overflow-hidden rounded-[12px] border border-[var(--line)] bg-white">
        <div
          tabIndex={0}
          role="region"
          aria-label={`${tripTitle} distance`}
          className="overflow-x-auto focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--gold)]"
        >
          <table className="w-full min-w-[640px] border-collapse text-left text-[0.875rem] leading-5">
            <thead>
              <tr>
                <th
                  scope="col"
                  className="w-[64px] whitespace-nowrap bg-[var(--chip)] px-[14px] py-[10px] font-semibold text-[var(--t2head)]"
                >
                  Day
                </th>
                <th
                  scope="col"
                  className="min-w-[200px] whitespace-nowrap bg-[var(--chip)] px-[14px] py-[10px] font-semibold text-[var(--t2head)]"
                >
                  Route
                </th>
                <th
                  scope="col"
                  className="whitespace-nowrap bg-[var(--chip)] px-[14px] py-[10px] font-semibold text-[var(--t2head)]"
                >
                  Distance
                </th>
                <th
                  scope="col"
                  className="min-w-[90px] whitespace-nowrap bg-[var(--chip)] px-[14px] py-[10px] font-semibold text-[var(--t2head)]"
                >
                  Duration
                </th>
                <th
                  scope="col"
                  className="whitespace-nowrap bg-[var(--chip)] px-[14px] py-[10px] font-semibold text-[var(--t2head)]"
                >
                  Max. altitude
                </th>
              </tr>
            </thead>

            <tbody>
              {itinerary.map((day) => {
                const durationText = formatDurationCell(day);
                // Match Ace: omit altitude on final transfer / return flight days without maxAltitudeM
                const isExplicitTransitWithoutAlt =
                  day.maxAltitudeM === undefined &&
                  Boolean(day.route) &&
                  !day.distance;
                const altText = isExplicitTransitWithoutAlt
                  ? null
                  : formatAltitude(parseMeters(day), unit);

                return (
                  <tr key={day.day}>
                    <th
                      scope="row"
                      className="w-[64px] whitespace-nowrap border-t border-[var(--line)] px-[14px] py-[10px] align-top font-semibold text-[var(--t2head)]"
                    >
                      {day.day}
                    </th>
                    <td className="min-w-[200px] border-t border-[var(--line)] px-[14px] py-[10px] align-top text-[var(--t2ink)]">
                      {day.route ?? day.title}
                    </td>
                    <td className="whitespace-nowrap border-t border-[var(--line)] px-[14px] py-[10px] align-top text-[var(--t2ink)]">
                      {day.distance ? (
                        day.distance
                      ) : (
                        <span aria-label="not set">–</span>
                      )}
                    </td>
                    <td className="min-w-[90px] border-t border-[var(--line)] px-[14px] py-[10px] align-top text-[var(--t2ink)]">
                      {durationText ? (
                        durationText
                      ) : (
                        <span aria-label="not set">–</span>
                      )}
                    </td>
                    <td className="whitespace-nowrap border-t border-[var(--line)] px-[14px] py-[10px] align-top text-[var(--t2ink)]">
                      {altText ? (
                        altText
                      ) : (
                        <span aria-label="not set">–</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>

            {totalDistanceLabel && (
              <tfoot>
                <tr>
                  <th
                    scope="row"
                    colSpan={2}
                    className="border-t border-[var(--line)] bg-[#D98216]/[0.12] px-[14px] py-[10px] text-left font-semibold text-[var(--t2head)]"
                  >
                    Total distance
                  </th>
                  <td
                    colSpan={3}
                    className="whitespace-nowrap border-t border-[var(--line)] bg-[#D98216]/[0.12] px-[14px] py-[10px] font-semibold text-[var(--t2head)]"
                  >
                    {totalDistanceLabel}
                  </td>
                </tr>
              </tfoot>
            )}
          </table>
        </div>
      </div>
    </div>
  );
}
