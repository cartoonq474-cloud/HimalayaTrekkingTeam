import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ALL_TRIPS, getTripBySlug } from "@/data/trips";
import { TripDetailClient } from "@/components/trip/TripDetailClient";

export function generateStaticParams() {
  return ALL_TRIPS.map((trip) => ({ slug: trip.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const trip = getTripBySlug(slug);
  if (!trip) return { title: "Trip Not Found" };

  return {
    title: `${trip.title} - ${trip.days} ${trip.days === 1 ? "Day" : "Days"}`,
    description: trip.lead,
    alternates: { canonical: `/trip/${trip.slug}/` },
    openGraph: {
      title: `${trip.title} - ${trip.days} Days | Himalaya Trekking Team`,
      description: trip.lead,
    },
  };
}

export default async function TripDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const trip = getTripBySlug(slug);
  if (!trip) notFound();

  const tripJsonLd = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: `${trip.title} - ${trip.days} Days`,
    description: trip.lead,
    touristType: trip.tripType,
    provider: {
      "@type": "TravelAgency",
      name: "Himalaya Trekking Team",
      url: "https://www.himalayatrekkingteam.com/",
    },
    ...(trip.priceUsd !== null
      ? {
          offers: {
            "@type": "Offer",
            priceCurrency: "USD",
            price: trip.priceUsd,
            availability: "https://schema.org/InStock",
          },
        }
      : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(tripJsonLd) }}
      />
      <TripDetailClient trip={trip} />
    </>
  );
}
