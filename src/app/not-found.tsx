import Link from "next/link";

export default function NotFound() {
  return (
    <div className="w-full bg-[#0B3150] py-16">
      <div className="ace-wrap">
        <div className="htt-sheet flex min-h-[54vh] flex-col items-center justify-center px-6 py-16 text-center">
          <p className="ace-eyebrow-dark">404 · TRAIL NOT FOUND</p>
          <h1 className="text-[2.25rem] font-bold text-[#173560] sm:text-[2.75rem]">
            We couldn&apos;t find that page
          </h1>
          <p className="mt-3 max-w-[520px] text-[0.9688rem] text-[#4b6584]">
            The trail or article you requested may have moved. Explore our 108+ Himalayan treks and
            tours or view our complete Site Map.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link href="/" className="ace-btn-gold">
              Back to Homepage
            </Link>
            <Link href="/find-trips/" className="ace-btn-line">
              Find Your Trip
            </Link>
            <Link href="/site-map/" className="ace-btn-line">
              View Site Map
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
