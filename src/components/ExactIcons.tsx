import React from "react";

type IconProps = { className?: string };

/* ===== HEADER & COMMON ===== */
export function ExactWhatsAppSvg({ className = "w-6 h-6" }: IconProps) {
  return (
    <svg viewBox="0 0 360 362" aria-hidden="true" className={className}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M307.546 52.5655C273.709 18.685 228.706 0.0171895 180.756 0C81.951 0 1.53846 80.404 1.50408 179.235C1.48689 210.829 9.74646 241.667 25.4319 268.844L0 361.736L95.0236 336.811C121.203 351.096 150.683 358.616 180.679 358.625H180.756C279.544 358.625 359.966 278.212 360 179.381C360.017 131.483 341.392 86.4547 307.546 52.5741V52.5655ZM180.756 328.354H180.696C153.966 328.346 127.744 321.16 104.865 307.589L99.4242 304.358L43.034 319.149L58.0834 264.168L54.5423 258.53C39.6304 234.809 31.749 207.391 31.7662 179.244C31.8006 97.1036 98.6334 30.2707 180.817 30.2707C220.61 30.2879 258.015 45.8015 286.145 73.9665C314.276 102.123 329.755 139.562 329.738 179.364C329.703 261.513 262.871 328.346 180.756 328.346V328.354ZM262.475 216.777C257.997 214.534 235.978 203.704 231.869 202.209C227.761 200.713 224.779 199.966 221.796 204.452C218.814 208.939 210.228 219.029 207.615 222.011C205.002 225.002 202.389 225.372 197.911 223.128C193.434 220.885 179.003 216.158 161.891 200.902C148.578 189.024 139.587 174.362 136.975 169.875C134.362 165.389 136.7 162.965 138.934 160.739C140.945 158.728 143.412 155.505 145.655 152.892C147.899 150.279 148.638 148.406 150.133 145.423C151.629 142.432 150.881 139.82 149.764 137.576C148.646 135.333 139.691 113.287 135.952 104.323C132.316 95.5909 128.621 96.777 125.879 96.6309C123.266 96.5019 120.284 96.4762 117.293 96.4762C114.302 96.4762 109.454 97.5935 105.346 102.08C101.238 106.566 89.6691 117.404 89.6691 139.441C89.6691 161.478 105.716 182.785 107.959 185.776C110.202 188.767 139.544 234.001 184.469 253.408C195.153 258.023 203.498 260.782 210.004 262.845C220.731 266.257 230.494 265.776 238.212 264.624C246.816 263.335 264.71 253.786 268.44 243.326C272.17 232.866 272.17 223.893 271.053 222.028C269.936 220.163 266.945 219.037 262.467 216.794L262.475 216.777Z"
        fill="#25D366"
      />
    </svg>
  );
}

/* ===== HERO 4 TRUST STRIP ICONS (exact 40x40 stroke SVGs) ===== */
export function HeroExperienceIcon({ className = "w-10 h-10" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="12" cy="7" r="4" />
      <path d="M4.5 20v-1a7.5 7.5 0 0 1 10.5-6.9" />
      <path d="M17.8 21.8c-.3 0-.5-.1-.7-.3l-2.7-2.7a2.2 2.2 0 0 1 3.1-3.1l.3.3.3-.3a2.2 2.2 0 0 1 3.1 3.1l-2.7 2.7c-.2.2-.4.3-.7.3Z" />
    </svg>
  );
}

export function HeroReviewsIcon({ className = "w-10 h-10" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M10.8 17.8 6 20.5l1.2-6.4-4.7-4.5 6.5-.9L12 2.8l3 5.9 6.2.9" />
      <path d="M13.5 13.5h8M13.5 17h8M13.5 20.5h5" />
    </svg>
  );
}

export function HeroDepositIcon({ className = "w-10 h-10" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M20 11V5.6L12 2.5 4 5.6v5.9c0 4.7 3.3 8.3 8 10" />
      <path d="M12 6.49v1.12m0 6.19V14.91" />
      <path d="M13.98 9.07c-0.26 -0.69 -0.95 -1.12 -1.98 -1.12c-1.03 0 -1.81 0.52 -1.81 1.29c0 1.89 3.96 0.95 3.96 2.84c0 0.77 -0.77 1.29 -1.98 1.29c-1.03 0 -1.72 -0.34 -2.06 -1.12" />
      <circle cx="18" cy="18" r="4.3" />
      <path d="m15.9 18.1 1.6 1.6 2.8-3.1" />
    </svg>
  );
}

export function HeroSustainabilityIcon({ className = "w-10 h-10" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M21.8 3.5c-4.6-.3-8.2 1-9.7 3.5-1.2 2-1.1 4.1.1 6 2 1.2 4.1 1.3 6 .1 2.6-1.6 3.9-5.2 3.6-9.6Z" />
      <path d="M2.2 7.5c3.2-.2 5.7.7 6.9 2.6.9 1.5.9 3 0 4.5-1.5.9-3 .9-4.4 0-1.9-1.2-2.7-3.8-2.5-7.1Z" />
      <path d="M12 21v-4c0-1.5.1-2.8.2-4L18 7.2M12 17.5 5.5 11" />
    </svg>
  );
}

/* ===== SECTION 1: 5 ADVENTURE TAB ICONS (exact 20x20 stroke SVGs) ===== */
export function TabBestSellersIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8-4.3-4.1 5.9-.9Z" />
    </svg>
  );
}

export function TabLuxuryIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M6.5 4h11l3.5 5.5L12 20 3 9.5Z" />
      <path d="M3 9.5h18M9.5 4 8 9.5 12 20l4-10.5L14.5 4" />
    </svg>
  );
}

export function TabClimbingIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M2.5 20 9 8.5l3.8 6.5 2.2-3.5 6.5 8.5Z" />
      <path d="M9 8.5V3" />
      <path d="M9 3h4.5l-1.2 1.8 1.2 1.7H9" />
    </svg>
  );
}

export function TabShortTreksIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7v5l3.2 2" />
    </svg>
  );
}

export function TabBhutanIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M12 2.5v2M8.5 7.5 12 4.5l3.5 3M6 10.5l2.5-3h7l2.5 3M3 14l3-3.5h12l3 3.5ZM6.5 14l-.8 6.5h12.6L17.5 14M9.5 17.5h.01M12 17.5h.01M14.5 17.5h.01" />
    </svg>
  );
}

/* ===== TRIP CARD EXACT SVGS ===== */
export function CardAwardRibbonIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="12" cy="9" r="5.5" />
      <path d="m8.5 13.5-1.5 7 5-2.5 5 2.5-1.5-7" />
    </svg>
  );
}

export function CardCalendarIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="3.5" y="5" width="17" height="15" rx="2.5" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
    </svg>
  );
}

export function CardGroupIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3 19c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5" />
      <circle cx="17" cy="9" r="2.4" />
      <path d="M16.5 14c2.6 0 4.5 1.7 4.5 4.5" />
    </svg>
  );
}

export function ExactArrowRightIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

/* ===== REVIEW STAR ===== */
export function ExactReviewStarIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" className={className}>
      <path d="m12 2.8 2.8 6 6.5.8-4.8 4.5 1.3 6.5L12 17.4l-5.8 3.2 1.3-6.5-4.8-4.5 6.5-.8Z" />
    </svg>
  );
}

/* ===== SECTION 4: WHY ACE 6 EXACT DUOTONE SVGs (56x56, viewBox 0 0 48 48) ===== */
export function ExactWhyIcon({ type, className = "w-14 h-14 shrink-0" }: { type: string; className?: string }) {
  switch (type) {
    case "compass":
      return (
        <svg viewBox="0 0 48 48" aria-hidden="true" className={className}>
          <g stroke="#16130a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 41 18 17l8 13 6-9 12 20Z" fill="#CFE0FF" />
            <path d="M18 17l-4.2 7 4.2-1.6 4 2.6Z" fill="#fff" />
            <path d="M35 25c-4.2-4-6.2-6.9-6.2-9.6a6.2 6.2 0 0 1 12.4 0c0 2.7-2 5.6-6.2 9.6Z" fill="#D98216" />
            <circle cx="35" cy="15.4" r="2.3" fill="#fff" />
          </g>
        </svg>
      );
    case "shield":
      return (
        <svg viewBox="0 0 48 48" aria-hidden="true" className={className}>
          <g stroke="#16130a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M24 5 8 11v11c0 9.5 6.4 17.2 16 20 9.6-2.8 16-10.5 16-20V11Z" fill="#FFE1E1" />
            <path d="M21 15.5h6v5.5h5.5v6H27v5.5h-6V27h-5.5v-6H21Z" fill="#E5484D" stroke="none" />
          </g>
        </svg>
      );
    case "badge-dollar":
      return (
        <svg viewBox="0 0 48 48" aria-hidden="true" className={className}>
          <g stroke="#16130a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6.5 6.5h15.4l19.6 19.6-15 15L6.5 21.9Z" fill="#FFE08A" />
            <circle cx="14" cy="14" r="3" fill="#fff" />
            <circle cx="21" cy="26" r="2.6" fill="#2D74FF" />
            <circle cx="29.5" cy="34.5" r="2.6" fill="#2D74FF" />
            <path d="M30.5 24.5 20.5 36" strokeWidth="2.2" />
          </g>
        </svg>
      );
    case "award":
      return (
        <svg viewBox="0 0 48 48" aria-hidden="true" className={className}>
          <g stroke="#16130a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 27 9.5 41l7.5-2.5L20.5 45 24 30Z" fill="#2D74FF" />
            <path d="M33 27l5.5 14-7.5-2.5L27.5 45 24 30Z" fill="#E5484D" />
            <circle cx="24" cy="19" r="12" fill="#D98216" />
            <path d="m24 12.5 2.1 4.3 4.7.7-3.4 3.3.8 4.7-4.2-2.2-4.2 2.2.8-4.7-3.4-3.3 4.7-.7Z" fill="#fff" />
          </g>
        </svg>
      );
    case "heart":
      return (
        <svg viewBox="0 0 48 48" aria-hidden="true" className={className}>
          <g stroke="#16130a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 41S6 31.5 6 20.5A8.5 8.5 0 0 1 22 16.6 8.5 8.5 0 0 1 38 20.5C38 31.5 22 41 22 41Z" fill="#FF7F9E" />
            <path d="M30 14c0-6 4.5-9.5 11-9.5 0 6.5-4 10.5-11 9.5Z" fill="#5BC85B" />
            <path d="M31 13.5 38 8" strokeWidth="1.8" />
          </g>
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 48 48" aria-hidden="true" className={className}>
          <g stroke="#16130a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="6" y="9" width="36" height="32" rx="5" fill="#fff" />
            <path d="M6 14a5 5 0 0 1 5-5h26a5 5 0 0 1 5 5v5H6Z" fill="#2D74FF" />
            <path d="M15 5v7M33 5v7" strokeWidth="2.6" />
            <circle cx="33" cy="33" r="9.5" fill="#22A06B" stroke="#fff" strokeWidth="2.4" />
            <path d="m28.6 33.2 3.2 3.2 6-6.4" stroke="#fff" strokeWidth="2.6" />
          </g>
        </svg>
      );
  }
}

/* ===== SECTION 8: EBC COMPARISON CHECK & MINUS SVGs (#D98216 amber circle + white check) ===== */
export function EoIncludedIcon({ className = "w-6 h-6 shrink-0" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <circle cx="12" cy="12" r="10" fill="#D98216" />
      <path d="m7.8 12.4 2.9 2.9 5.6-5.8" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function EoExcludedIcon({ className = "w-6 h-6 shrink-0" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <circle cx="12" cy="12" r="10" fill="#e4e2da" />
      <path d="M7.5 12h9" fill="none" stroke="#6b675a" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/* ===== SECTION 12: COMMUNITY SUPPORT 6 EXACT AMBER-CIRCLE SVGs (white stroke on #D98216) ===== */
export function CmnImpactIcon({ index, className = "w-[22px] h-[22px]" }: { index: number; className?: string }) {
  const base = { viewBox: "0 0 24 24", "aria-hidden": true as const, fill: "none", stroke: "#ffffff", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, className };
  switch (index) {
    case 0: // Backpack
      return (
        <svg {...base}>
          <path d="M9 7V5.5a3 3 0 0 1 6 0V7" />
          <rect x="5" y="7" width="14" height="14" rx="4" />
          <path d="M8.5 15h7M12 12v0" />
        </svg>
      );
    case 1: // Health lab flask
      return (
        <svg {...base}>
          <path d="M9 3h6M10 3v6.2L5.2 18a2.2 2.2 0 0 0 1.9 3.3h9.8a2.2 2.2 0 0 0 1.9-3.3L14 9.2V3" />
          <path d="M7.5 15h9" />
        </svg>
      );
    case 2: // Venus female symbol
      return (
        <svg {...base}>
          <circle cx="12" cy="8.5" r="5" />
          <path d="M12 13.5V21M8.5 17.5h7" />
        </svg>
      );
    case 3: // Ambulance
      return (
        <svg {...base}>
          <path d="M5.2 17.2H3.5A1 1 0 0 1 2.5 16.2V7.6a1.6 1.6 0 0 1 1.6-1.6h9.8a1.6 1.6 0 0 1 1.6 1.6v9.6M9.8 17.2h5.7" />
          <path d="M15.5 10h3.1a1.6 1.6 0 0 1 1.3.7l1.6 2.3v3.2a1 1 0 0 1-1 1h-.7" />
          <circle cx="7.5" cy="17.4" r="2" />
          <circle cx="17.5" cy="17.4" r="2" />
          <path d="M8.7 8.4v4.2M6.6 10.5h4.2" />
        </svg>
      );
    case 4: // House / Relief
      return (
        <svg {...base}>
          <path d="M3.5 11 12 4l8.5 7" />
          <path d="M5.5 9.5V20h13V9.5" />
          <path d="M10 20v-5.5h4V20" />
        </svg>
      );
    default: // Graduation cap
      return (
        <svg {...base}>
          <path d="M2.5 9.5 12 5l9.5 4.5L12 14Z" />
          <path d="M6.5 11.8v4.2c0 1.2 2.5 2.7 5.5 2.7s5.5-1.5 5.5-2.7v-4.2M21.5 9.5v5" />
        </svg>
      );
  }
}

/* ===== FOOTER EXACT AI & SOCIAL & CONTACT SVGs ===== */
export function ExactAiIcon({ name, className = "w-5 h-5" }: { name: string; className?: string }) {
  if (name === "ChatGPT") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
        <path
          fill="currentColor"
          fillRule="evenodd"
          d="M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z"
        />
      </svg>
    );
  }
  if (name === "Google Gemini") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
        <path
          fill="currentColor"
          fillRule="evenodd"
          d="M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z"
        />
      </svg>
    );
  }
  if (name === "Claude") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
        <path
          fill="currentColor"
          fillRule="evenodd"
          d="M4.709 15.955l4.72-2.647.08-.23-.08-.128H9.2l-.79-.048-2.698-.073-2.339-.097-2.266-.122-.571-.121L0 11.784l.055-.352.48-.321.686.06 1.52.103 2.278.158 1.652.097 2.449.255h.389l.055-.157-.134-.098-.103-.097-2.358-1.596-2.552-1.688-1.336-.972-.724-.491-.364-.462-.158-1.008.656-.722.881.06.225.061.893.686 1.908 1.476 2.491 1.833.365.304.145-.103.019-.073-.164-.274-1.355-2.446-1.446-2.49-.644-1.032-.17-.619a2.97 2.97 0 01-.104-.729L6.283.134 6.696 0l.996.134.42.364.62 1.414 1.002 2.229 1.555 3.03.456.898.243.832.091.255h.158V9.01l.128-1.706.237-2.095.23-2.695.08-.76.376-.91.747-.492.584.28.48.685-.067.444-.286 1.851-.559 2.903-.364 1.942h.212l.243-.242.985-1.306 1.652-2.064.73-.82.85-.904.547-.431h1.033l.76 1.129-.34 1.166-1.064 1.347-.881 1.142-1.264 1.7-.79 1.36.073.11.188-.02 2.856-.606 1.543-.28 1.841-.315.833.388.091.395-.328.807-1.969.486-2.309.462-3.439.813-.042.03.049.061 1.549.146.662.036h1.622l3.02.225.79.522.474.638-.079.485-1.215.62-1.64-.389-3.829-.91-1.312-.329h-.182v.11l1.093 1.068 2.006 1.81 2.509 2.33.127.578-.322.455-.34-.049-2.205-1.657-.851-.747-1.926-1.62h-.128v.17l.444.649 2.345 3.521.122 1.08-.17.353-.608.213-.668-.122-1.374-1.925-1.415-2.167-1.143-1.943-.14.08-.674 7.254-.316.37-.729.28-.607-.461-.322-.747.322-1.476.389-1.924.315-1.53.286-1.9.17-.632-.012-.042-.14.018-1.434 1.967-2.18 2.945-1.726 1.845-.414.164-.717-.37.067-.662.401-.589 2.388-3.036 1.44-1.882.93-1.086-.006-.158h-.055L4.132 18.56l-1.13.146-.487-.456.061-.746.231-.243 1.908-1.312-.006.006z"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M19.785 0v7.272H22.5V17.62h-2.935V24l-7.037-6.194v6.145h-1.091v-6.152L4.392 24v-6.465H1.5V7.188h2.884V0l7.053 6.494V.19h1.09v6.49L19.786 0zm-7.257 9.044v7.319l5.946 5.234V14.44l-5.946-5.397zm-1.099-.08l-5.946 5.398v7.235l5.946-5.234V8.965zm8.136 7.58h1.844V8.349H13.46l6.105 5.54v2.655zm-8.982-8.28H2.59v8.195h1.8v-2.576l6.192-5.62zM5.475 2.476v4.71h5.115l-5.115-4.71zm13.219 0l-5.115 4.71h5.115v-4.71z"
      />
    </svg>
  );
}

export function ExactSocialIcon({ name, className = "w-5 h-5" }: { name: string; className?: string }) {
  switch (name) {
    case "Facebook":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" className={className}>
          <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.2-2.2-.2-2.3 0-3.9 1.4-3.9 4v2.3H8v3h2.5V21h3Z" />
        </svg>
      );
    case "Facebook Group":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <circle cx="9" cy="8.5" r="3" />
          <path d="M3.5 19.5a5.5 5.5 0 0 1 11 0" />
          <circle cx="17" cy="9.5" r="2.5" />
          <path d="M16 14.5a4.5 4.5 0 0 1 5 4.5" />
        </svg>
      );
    case "Instagram":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17" cy="7" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "YouTube":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
          <path d="M10 9.5v5l4.5-2.5Z" fill="currentColor" stroke="none" />
        </svg>
      );
    case "TikTok":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" className={className}>
          <path d="M16.5 3h-2.9v11.6a2.6 2.6 0 1 1-2.6-2.6c.2 0 .4 0 .6.1V9.1a5.6 5.6 0 1 0 4.9 5.5V8.6a6.6 6.6 0 0 0 3.9 1.3V7a3.9 3.9 0 0 1-3.9-4Z" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" className={className}>
          <path d="M17.8 3h3l-6.6 7.5L22 21h-6l-4.7-6.1L5.9 21h-3l7-8L2.5 3h6.2l4.3 5.6L17.8 3Zm-1 16.2h1.7L7.8 4.7H6l10.8 14.5Z" />
        </svg>
      );
  }
}

export function FooterPhoneIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
    </svg>
  );
}

export function FooterClockIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </svg>
  );
}

export function FooterMailIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
      <path d="m4 7.5 8 6 8-6" />
    </svg>
  );
}

export function FooterSosIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M12 3 2.5 20h19L12 3Z" />
      <path d="M12 10v4.5M12 17.5v.1" />
    </svg>
  );
}
