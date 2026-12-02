import * as React from "react";

export function ClientBrandLogo({
  id,
  className = "h-12 w-full",
}: {
  id: string;
  className?: string;
}) {
  switch (id) {
    case "pavilions-interiors":
      return (
        <svg viewBox="0 0 200 68" className={className} aria-hidden="true">
          <g fill="none" stroke="#6E5A47" strokeWidth="2.2">
            <rect x="14" y="12" width="42" height="44" rx="4" />
            <path d="M23 56V32c0-7 5.5-12 12-12s12 5 12 12v24" />
            <path d="M35 20v36" strokeOpacity="0.45" />
          </g>
          <text x="68" y="31" fontSize="13.5" fontWeight="700" fill="#4E3F30" fontFamily="sans-serif">
            Pavilions
          </text>
          <text x="68" y="45" fontSize="13.5" fontWeight="700" fill="#8C735B" fontFamily="sans-serif">
            &amp; Interiors
          </text>
          <text x="68" y="57" fontSize="6.5" fontWeight="600" fill="#7D766D" fontFamily="sans-serif" letterSpacing="0.5">
            INDIA PRIVATE LIMITED
          </text>
        </svg>
      );

    case "renault":
      return (
        <svg viewBox="0 0 200 68" className={className} aria-hidden="true">
          <g transform="translate(86,6)" fill="none" stroke="#1A1A1A" strokeWidth="2.6">
            <polygon points="14,2 26,22 14,42 2,22" />
            <polygon points="14,11 20.5,22 14,33 7.5,22" strokeWidth="1.8" />
          </g>
          <text x="100" y="61" textAnchor="middle" fontSize="12" fontWeight="800" fill="#1A1A1A" fontFamily="sans-serif" letterSpacing="3">
            RENAULT
          </text>
        </svg>
      );

    case "subway":
      return (
        <svg viewBox="0 0 200 68" className={className} aria-hidden="true">
          <text x="100" y="42" textAnchor="middle" fontSize="26" fontWeight="900" fontFamily="sans-serif" letterSpacing="-0.5">
            <tspan fill="#008938">SUB</tspan>
            <tspan fill="#FFC600">WAY</tspan>
          </text>
          <polygon points="24,33 34,27 34,39" fill="#FFC600" />
          <polygon points="176,33 166,27 166,39" fill="#008938" />
        </svg>
      );

    case "bajaj-electricals":
      return (
        <svg viewBox="0 0 200 68" className={className} aria-hidden="true">
          <rect x="66" y="4" width="68" height="44" rx="4" fill="#00529B" />
          <path d="M90 12h15c5 0 9 3 9 7 0 3-2 5-5 6 4 1 6 3 6 7 0 5-4 8-10 8H90l6-6h8c3 0 4-1 4-3s-1-3-4-3h-8v-5h8c2 0 4-1 4-2.8 0-1.7-1.3-2.7-4-2.7h-8z" fill="#FFFFFF" />
          <text x="100" y="44" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#FFFFFF" fontFamily="sans-serif" letterSpacing="0.8">
            BAJAJ
          </text>
          <text x="100" y="61" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#00529B" fontFamily="sans-serif">
            Electricals
          </text>
        </svg>
      );

    case "maruti-suzuki":
      return (
        <svg viewBox="0 0 200 68" className={className} aria-hidden="true">
          <g transform="translate(76,5)">
            <polygon points="0,14 24,2 48,14 38,18 24,10 10,18" fill="#E31837" />
            <polygon points="10,20 24,12 38,20 24,28" fill="#003399" />
          </g>
          <text x="100" y="47" textAnchor="middle" fontSize="12.5" fontWeight="900" fill="#1F2B5B" fontFamily="sans-serif" letterSpacing="1.2">
            MARUTI
          </text>
          <text x="100" y="61" textAnchor="middle" fontSize="12.5" fontWeight="900" fill="#1A1A1A" fontFamily="sans-serif" letterSpacing="1.8">
            SUZUKI
          </text>
        </svg>
      );

    case "mercedes-benz":
      return (
        <svg viewBox="0 0 200 68" className={className} aria-hidden="true">
          <g transform="translate(79,4)" fill="none" stroke="#3B3D40" strokeWidth="2.4">
            <circle cx="21" cy="21" r="19" />
            <path d="M21 2 L21 21 L4.5 31 M21 21 L37.5 31" strokeWidth="2.8" />
          </g>
          <text x="100" y="59" textAnchor="middle" fontSize="13.5" fontWeight="600" fill="#20201D" fontFamily="Georgia, serif">
            Mercedes-Benz
          </text>
        </svg>
      );

    case "hero":
      return (
        <svg viewBox="0 0 200 68" className={className} aria-hidden="true">
          <g transform="translate(82,6)">
            <polygon points="0,4 12,10 12,34 0,28" fill="#20201D" />
            <polygon points="36,4 24,10 24,34 36,28" fill="#E31E24" />
            <polygon points="12,17 24,12 24,22 12,27" fill="#E31E24" />
          </g>
          <text x="100" y="59" textAnchor="middle" fontSize="16" fontWeight="800" fill="#E31E24" fontFamily="sans-serif" letterSpacing="0.8">
            Hero
          </text>
        </svg>
      );

    case "yamaha":
      return (
        <svg viewBox="0 0 200 68" className={className} aria-hidden="true">
          <g transform="translate(80,4)">
            <circle cx="20" cy="20" r="18" fill="none" stroke="#D5001C" strokeWidth="2.4" />
            <path d="M20 5 L20 35 M7 27 L33 13 M7 13 L33 27" stroke="#D5001C" strokeWidth="2.2" />
            <circle cx="20" cy="20" r="4" fill="#D5001C" />
          </g>
          <text x="100" y="59" textAnchor="middle" fontSize="15.5" fontWeight="900" fill="#D5001C" fontFamily="sans-serif" letterSpacing="1.6">
            YAMAHA
          </text>
        </svg>
      );

    case "motul":
      return (
        <svg viewBox="0 0 200 68" className={className} aria-hidden="true">
          <rect x="24" y="13" width="152" height="42" rx="4" fill="#E10600" />
          <text x="100" y="42" textAnchor="middle" fontSize="26" fontWeight="900" fontStyle="italic" fill="#FFFFFF" fontFamily="sans-serif" letterSpacing="1.5">
            MOTUL
          </text>
        </svg>
      );

    case "medplus":
      return (
        <svg viewBox="0 0 200 68" className={className} aria-hidden="true">
          <rect x="22" y="13" width="156" height="42" rx="6" fill="#C4161C" />
          <text x="86" y="42" textAnchor="middle" fontSize="22" fontWeight="800" fill="#FFFFFF" fontFamily="sans-serif">
            MedPlus
          </text>
          <rect x="140" y="21" width="24" height="24" rx="3" fill="#008F4C" />
          <path d="M152 25v16M144 33h16" stroke="#FFFFFF" strokeWidth="3.5" />
        </svg>
      );

    case "apollo-piping":
      return (
        <svg viewBox="0 0 200 68" className={className} aria-hidden="true">
          <g transform="translate(86,5)">
            <circle cx="14" cy="14" r="13" fill="#006A4E" />
            <path d="M8 20 L14 6 L20 20 M10 16 H18" stroke="#FFFFFF" strokeWidth="2.2" fill="none" />
          </g>
          <text x="100" y="47" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#006A4E" fontFamily="sans-serif" letterSpacing="1">
            APOLLO
          </text>
          <text x="100" y="59" textAnchor="middle" fontSize="8" fontWeight="700" fill="#4A4A46" fontFamily="sans-serif" letterSpacing="1.2">
            PIPING SYSTEMS
          </text>
        </svg>
      );

    case "eurogrip":
      return (
        <svg viewBox="0 0 200 68" className={className} aria-hidden="true">
          <rect x="22" y="12" width="156" height="44" rx="6" fill="#0B53A3" />
          <path d="M36 29h14M34 34h12M32 39h10" stroke="#F47920" strokeWidth="2.6" strokeLinecap="round" />
          <text x="114" y="39" textAnchor="middle" fontSize="18" fontWeight="900" fontStyle="italic" fill="#FFFFFF" fontFamily="sans-serif" letterSpacing="0.8">
            EUROGRIP
          </text>
          <text x="114" y="49" textAnchor="middle" fontSize="6" fontWeight="700" fill="#FDE047" fontFamily="sans-serif" letterSpacing="0.6">
            THE BIKE TYRE SPECIALIST
          </text>
        </svg>
      );

    case "adani-cement":
      return (
        <svg viewBox="0 0 200 68" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="adaniGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0066B2" />
              <stop offset="55%" stopColor="#802A8F" />
              <stop offset="100%" stopColor="#ED1C24" />
            </linearGradient>
          </defs>
          <text x="100" y="39" textAnchor="middle" fontSize="29" fontWeight="800" fill="url(#adaniGrad)" fontFamily="sans-serif" letterSpacing="-0.8">
            adani
          </text>
          <text x="100" y="57" textAnchor="middle" fontSize="12" fontWeight="700" fill="#3B3A36" fontFamily="sans-serif" letterSpacing="1.2">
            Cement
          </text>
        </svg>
      );

    case "sun-tv-network":
      return (
        <svg viewBox="0 0 200 68" className={className} aria-hidden="true">
          <g transform="translate(80,4)">
            <circle cx="20" cy="20" r="10" fill="#FDB913" />
            <path d="M20 2 L23 9 L17 9 Z M20 38 L23 31 L17 31 Z M2 20 L9 17 L9 23 Z M38 20 L31 17 L31 23 Z M7 7 L14 11 L11 14 Z M33 33 L26 29 L29 26 Z M33 7 L26 11 L29 14 Z M7 33 L14 29 L11 26 Z" fill="#FDB913" />
          </g>
          <text x="100" y="54" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#E31E24" fontFamily="sans-serif" letterSpacing="1">
            SUN TV
          </text>
          <text x="100" y="64" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#20201D" fontFamily="sans-serif" letterSpacing="1.8">
            NETWORK
          </text>
        </svg>
      );

    case "jyothy-labs":
      return (
        <svg viewBox="0 0 200 68" className={className} aria-hidden="true">
          <g transform="translate(85,5)" fill="none" stroke="#0066B3" strokeWidth="2.2">
            <circle cx="15" cy="7" r="4.5" />
            <circle cx="22.5" cy="12" r="4.5" />
            <circle cx="19.5" cy="20.5" r="4.5" />
            <circle cx="10.5" cy="20.5" r="4.5" />
            <circle cx="7.5" cy="12" r="4.5" />
          </g>
          <text x="100" y="55" textAnchor="middle" fontSize="16" fontWeight="700" fill="#20201D" fontFamily="sans-serif">
            Jyothy Labs
          </text>
        </svg>
      );

    case "orient-cement":
      return (
        <svg viewBox="0 0 200 68" className={className} aria-hidden="true">
          <rect x="44" y="16" width="8" height="24" fill="#F26522" />
          <text x="60" y="34" fontSize="18" fontWeight="800" fill="#20201D" fontFamily="sans-serif" letterSpacing="1.6">
            ORIENT
          </text>
          <text x="60" y="50" fontSize="11" fontWeight="700" fill="#69665F" fontFamily="sans-serif" letterSpacing="3.4">
            CEMENT
          </text>
        </svg>
      );

    case "rcfl":
      return (
        <svg viewBox="0 0 200 68" className={className} aria-hidden="true">
          <g transform="translate(22,12)">
            <circle cx="18" cy="20" r="15" fill="#1F8A44" />
            <path d="M10 24c4-9 12-13 17-12-1 6-6 12-17 12z" fill="#FFFFFF" />
          </g>
          <text x="64" y="31" fontSize="16" fontWeight="900" fill="#1F8A44" fontFamily="sans-serif" letterSpacing="1.2">
            RCFL
          </text>
          <text x="64" y="45" fontSize="7.5" fontWeight="600" fill="#4A4A46" fontFamily="sans-serif">
            Rashtriya Chemicals &amp; Fertilizers Ltd.
          </text>
        </svg>
      );

    case "embassy":
      return (
        <svg viewBox="0 0 200 68" className={className} aria-hidden="true">
          <g transform="translate(82,6)">
            <polygon points="18,2 35,34 1,34" fill="#1A1A1A" />
            <polygon points="18,12 24,25 12,25" fill="#FFFAF0" />
            <polygon points="10,27 26,27 29,34 7,34" fill="#D97732" />
          </g>
          <text x="100" y="57" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#C49A45" fontFamily="sans-serif" letterSpacing="2.4">
            EMBASSY
          </text>
        </svg>
      );

    case "neelkanth":
      return (
        <svg viewBox="0 0 200 68" className={className} aria-hidden="true">
          <g transform="translate(86,6)" fill="none" stroke="#C59B27" strokeWidth="1.8">
            <path d="M14 2 L18 11 L27 14 L18 17 L14 26 L10 17 L1 14 L10 11 Z" />
            <circle cx="14" cy="14" r="3" fill="#C59B27" />
          </g>
          <text x="100" y="51" textAnchor="middle" fontSize="13" fontWeight="700" fill="#20201D" fontFamily="Georgia, serif" letterSpacing="2">
            NEELKANTH
          </text>
          <text x="100" y="61" textAnchor="middle" fontSize="6.5" fontWeight="600" fill="#C59B27" fontFamily="sans-serif" letterSpacing="1.6">
            GOLD &amp; DIAMONDS
          </text>
        </svg>
      );

    case "geberit":
      return (
        <svg viewBox="0 0 200 68" className={className} aria-hidden="true">
          <rect x="28" y="25" width="16" height="16" fill="#0066B3" />
          <text x="52" y="40" fontSize="22" fontWeight="900" fill="#20201D" fontFamily="sans-serif" letterSpacing="1.5">
            GEBERIT
          </text>
        </svg>
      );

    case "biesse":
      return (
        <svg viewBox="0 0 200 68" className={className} aria-hidden="true">
          <path d="M30 22 c8 0 12 8 18 12 -6 4 -10 12 -18 12 l8 -12 z" fill="#0082C9" />
          <text x="60" y="42" fontSize="25" fontWeight="700" fill="#20201D" fontFamily="sans-serif">
            Biesse
          </text>
        </svg>
      );

    case "muthoot-fincorp":
    default:
      return (
        <svg viewBox="0 0 200 68" className={className} aria-hidden="true">
          <rect x="24" y="10" width="152" height="48" rx="6" fill="#0A4C8B" />
          <text x="100" y="34" textAnchor="middle" fontSize="16" fontWeight="800" fill="#FFFFFF" fontFamily="sans-serif">
            muthoot
          </text>
          <text x="100" y="49" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#E31837" fontFamily="sans-serif" letterSpacing="1.8">
            FINCORP
          </text>
        </svg>
      );
  }
}
