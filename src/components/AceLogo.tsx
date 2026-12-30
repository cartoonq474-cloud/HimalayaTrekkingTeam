import React from "react";
import { assetPath } from "@/lib/assets";

export function AceLogo({
  className = "h-[52px] w-auto",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <span className="inline-flex items-center rounded-xl bg-white px-2.5 py-1 shadow-xs">
      <img
        src={assetPath("/images/himalaya-trekking-team-logo.png")}
        alt="Himalaya Trekking Team"
        className={`${className} object-contain`}
      />
    </span>
  );
}

export function WhatsAppIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 360 362" className={className} aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M307.546 52.5655C273.709 18.685 228.706 0.0171895 180.756 0C81.951 0 1.53846 80.404 1.50408 179.235C1.48689 210.829 9.74646 241.667 25.4319 268.844L0 361.736L95.0236 336.811C121.203 351.096 150.683 358.616 180.679 358.625H180.756C279.544 358.625 359.966 278.212 360 179.381C360.017 131.483 341.392 86.4547 307.546 52.5741V52.5655ZM180.756 328.354H180.696C153.966 328.346 127.744 321.16 104.865 307.589L99.4242 304.358L43.034 319.149L58.0834 264.168L54.5423 258.53C39.6304 234.809 31.749 207.391 31.7662 179.244C31.8006 97.1036 98.6334 30.2707 180.817 30.2707C220.61 30.2879 258.015 45.8015 286.145 73.9665C314.276 102.123 329.755 139.562 329.738 179.364C329.703 261.513 262.871 328.346 180.756 328.346V328.354ZM262.475 216.777C257.997 214.534 235.978 203.704 231.869 202.209C227.761 200.713 224.779 199.966 221.796 204.452C218.814 208.939 210.228 219.029 207.615 222.011C205.002 225.002 202.389 225.372 197.911 223.128C193.434 220.885 179.003 216.158 161.891 200.902C148.578 189.024 139.587 174.362 136.975 169.875C134.362 165.389 136.7 162.965 138.934 160.739C140.945 158.728 143.412 155.505 145.655 152.892C147.899 150.279 148.638 148.406 150.133 145.423C151.629 142.432 150.881 139.82 149.764 137.576C148.646 135.333 139.691 113.287 135.952 104.323C132.316 95.5909 128.621 96.777 125.879 96.6309C123.266 96.5019 120.284 96.4762 117.293 96.4762C114.302 96.4762 109.454 97.5935 105.346 102.08C101.238 106.566 89.6691 117.404 89.6691 139.441C89.6691 161.478 105.716 182.785 107.959 185.776C110.202 188.767 139.544 234.001 184.469 253.408C195.153 258.023 203.498 260.782 210.004 262.845C220.731 266.257 230.494 265.776 238.212 264.624C246.816 263.335 264.71 253.786 268.44 243.326C272.17 232.866 272.17 223.893 271.053 222.028C269.936 220.163 266.945 219.037 262.467 216.794L262.475 216.777Z"
        fill="#25D366"
      />
    </svg>
  );
}

export function FlagIcon({ code, className = "w-5 h-3.5" }: { code: string; className?: string }) {
  if (code === "NP") {
    return (
      <svg viewBox="0 0 20 16" className={className} aria-label="Nepal">
        <path d="M2 1 L15 7.5 L8 7.5 L16 15 L2 15 Z" fill="#DC143C" stroke="#003893" strokeWidth="1.2" />
        <circle cx="6.2" cy="11.5" r="1.5" fill="#ffffff" />
        <circle cx="6.2" cy="5.8" r="1.1" fill="#ffffff" />
      </svg>
    );
  }
  if (code === "US") {
    return (
      <svg viewBox="0 0 20 14" className={className} aria-label="United States">
        <rect width="20" height="14" rx="1.5" fill="#ffffff" />
        <rect y="0" width="20" height="2" fill="#B22234" />
        <rect y="4" width="20" height="2" fill="#B22234" />
        <rect y="8" width="20" height="2" fill="#B22234" />
        <rect y="12" width="20" height="2" fill="#B22234" />
        <rect width="9" height="8" fill="#3C3B6E" />
      </svg>
    );
  }
  if (code === "CH") {
    return (
      <svg viewBox="0 0 20 14" className={className} aria-label="Switzerland">
        <rect width="20" height="14" rx="1.5" fill="#D52B1E" />
        <rect x="8.5" y="3" width="3" height="8" fill="#ffffff" />
        <rect x="6" y="5.5" width="8" height="3" fill="#ffffff" />
      </svg>
    );
  }
  if (code === "ID") {
    return (
      <svg viewBox="0 0 20 14" className={className} aria-label="Indonesia">
        <rect width="20" height="7" rx="1" fill="#CE1126" />
        <rect y="7" width="20" height="7" fill="#ffffff" />
      </svg>
    );
  }
  if (code === "KR") {
    return (
      <svg viewBox="0 0 20 14" className={className} aria-label="South Korea">
        <rect width="20" height="14" rx="1.5" fill="#ffffff" stroke="#e5e7eb" strokeWidth="0.6" />
        <circle cx="10" cy="7" r="3.4" fill="#CD2E3A" />
        <path d="M6.6 7 a3.4 3.4 0 0 0 6.8 0 a1.7 1.7 0 0 1 -3.4 0 a1.7 1.7 0 0 0 -3.4 0 Z" fill="#0047A0" />
      </svg>
    );
  }
  return <span className="text-[11px] font-bold">{code}</span>;
}

export function PlatformMark({
  platform,
  className = "w-6 h-6",
}: {
  platform: "Tripadvisor" | "Google" | "Trustpilot" | "Exped Review";
  className?: string;
}) {
  if (platform === "Tripadvisor") {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="11" fill="#34E0A1" />
        <circle cx="8.5" cy="12.5" r="2.6" fill="#000" />
        <circle cx="15.5" cy="12.5" r="2.6" fill="#000" />
        <circle cx="8.5" cy="12.5" r="1.1" fill="#fff" />
        <circle cx="15.5" cy="12.5" r="1.1" fill="#fff" />
        <path d="M12 13.5 L10.7 15.8 L13.3 15.8 Z" fill="#000" />
      </svg>
    );
  }
  if (platform === "Google") {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path fill="#4285F4" d="M21.8 12.2c0-.7-.1-1.4-.2-2H12v3.9h5.5c-.2 1.2-1 2.3-2 3v2.5h3.2c1.9-1.8 3.1-4.4 3.1-7.4z" />
        <path fill="#34A853" d="M12 22c2.8 0 5.1-.9 6.8-2.5l-3.2-2.5c-.9.6-2.1 1-3.6 1-2.8 0-5.1-1.9-6-4.4H2.7v2.6C4.4 19.6 7.9 22 12 22z" />
        <path fill="#FBBC05" d="M6 13.6c-.2-.6-.4-1.3-.4-2s.1-1.4.4-2V7H2.7C2 8.4 1.6 10 1.6 11.6s.4 3.2 1.1 4.6L6 13.6z" />
        <path fill="#EA4335" d="M12 5.2c1.5 0 2.9.5 4 1.5l3-3C17.1 2 14.8 1 12 1 7.9 1 4.4 3.4 2.7 7L6 9.6c.9-2.5 3.2-4.4 6-4.4z" />
      </svg>
    );
  }
  if (platform === "Trustpilot") {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path
          fill="#00B67A"
          d="M12 2l2.9 8.9H24l-7.4 5.4 2.8 8.7L12 19.6 4.6 25l2.8-8.7L0 10.9h9.1L12 2z"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 36 24" className={className} aria-hidden="true">
      <path d="M2 19 L11 7 L17 15 L23 5 L34 19" fill="none" stroke="#0260a5" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="23" cy="5" r="2" fill="#D98216" />
    </svg>
  );
}
