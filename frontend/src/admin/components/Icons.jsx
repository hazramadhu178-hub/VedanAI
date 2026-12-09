import React from 'react';
/** Soft rose-coral front-facing car icon (pe-7s-car) in Page Title Box */
export const CarTitleIcon = ({ className = 'w-7 h-7' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.25"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    {/* Windshield / Cabin */}
    <path d="M8.5 14L10.6 7.8C10.95 6.85 11.8 6.2 12.8 6.2H19.2C20.2 6.2 21.05 6.85 21.4 7.8L23.5 14" />
    {/* Side mirrors */}
    <path d="M6.2 13.5H8.3" />
    <path d="M23.7 13.5H25.8" />
    {/* Main Car Body */}
    <rect x="6" y="14" width="20" height="8.5" rx="2.2" />
    {/* Headlights */}
    <circle cx="9.8" cy="18.2" r="1.45" />
    <circle cx="22.2" cy="18.2" r="1.45" />
    {/* Grille lines */}
    <line x1="13.5" y1="17.6" x2="18.5" y2="17.6" />
    <line x1="13.5" y1="19.3" x2="18.5" y2="19.3" />
    {/* Tires */}
    <path d="M7.5 22.5V25.2C7.5 25.75 7.95 26.2 8.5 26.2H10.3C10.85 26.2 11.3 25.75 11.3 25.2V22.5" />
    <path d="M20.7 22.5V25.2C20.7 25.75 21.15 26.2 21.7 26.2H23.5C24.05 26.2 24.5 25.75 24.5 25.2V22.5" />
  </svg>
);
/** Tilted Search Magnifying Glass (lens top-right, handle bottom-left like ArchitectUI) */
export const SearchTiltedIcon = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <circle cx="13.5" cy="10.5" r="6.2" />
    <line x1="9.1" y1="14.9" x2="4.2" y2="19.8" />
  </svg>
);
export const RocketStrokeIcon = ({ className = 'w-[18px] h-[18px]' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.35"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M12 3c2.8 2.4 4.2 5.7 4.2 9.5l-4.2 3.5-4.2-3.5C7.8 8.7 9.2 5.4 12 3z" />
    <circle cx="12" cy="10" r="1.4" />
    <path d="M7.8 12.2L5 14.8v2.7l3.3-1.2" />
    <path d="M16.2 12.2L19 14.8v2.7l-3.3-1.2" />
    <path d="M10.5 18.5L12 21l1.5-2.5" />
  </svg>
);
export const DiamondStrokeIcon = ({ className = 'w-[18px] h-[18px]' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.3"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <polygon points="6 4 18 4 21.5 9.5 12 20.5 2.5 9.5" />
    <line x1="2.5" y1="9.5" x2="21.5" y2="9.5" />
    <polyline points="9.2 4 7.5 9.5 12 20.5 16.5 9.5 14.8 4" />
  </svg>
);
export const CarStrokeIcon = ({ className = 'w-[18px] h-[18px]' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.3"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M6 11l1.7-4.5A1.6 1.6 0 0 1 9.2 5.5h5.6a1.6 1.6 0 0 1 1.5 1L18 11" />
    <rect x="4" y="11" width="16" height="6.5" rx="1.6" />
    <circle cx="7.2" cy="14.2" r="1" />
    <circle cx="16.8" cy="14.2" r="1" />
    <path d="M5.5 17.5v2h2.2v-2" />
    <path d="M16.3 17.5v2h2.2v-2" />
  </svg>
);
export const TableStrokeIcon = ({ className = 'w-[18px] h-[18px]' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.3"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect x="3.5" y="4.5" width="17" height="15" rx="1.5" />
    <line x1="3.5" y1="9" x2="20.5" y2="9" />
    <line x1="9.5" y1="9" x2="9.5" y2="19.5" />
  </svg>
);
export const WidgetBoxStrokeIcon = ({ className = 'w-[18px] h-[18px]' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.3"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect x="3" y="5" width="18" height="13" rx="1.5" />
    <line x1="3" y1="8.5" x2="21" y2="8.5" />
    <rect x="6" y="11" width="5" height="4.5" />
    <line x1="13.5" y1="11.5" x2="18" y2="11.5" />
    <line x1="13.5" y1="14.5" x2="17" y2="14.5" />
  </svg>
);
export const MouseStrokeIcon = ({ className = 'w-[18px] h-[18px]' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.3"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect x="7" y="4" width="10" height="16" rx="5" />
    <line x1="12" y1="4" x2="12" y2="10.5" />
    <line x1="7" y1="10.5" x2="17" y2="10.5" />
  </svg>
);
export const EyedropperStrokeIcon = ({ className = 'w-[18px] h-[18px]' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.3"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M14.5 6.5l3 3" />
    <path d="M16.2 4.8a2.1 2.1 0 0 1 3 3L17 10l-3-3 2.2-2.2z" />
    <path d="M13.5 7.5L5.5 15.5V19h3.5l8-8" />
  </svg>
);
export const ValidationStrokeIcon = ({ className = 'w-[18px] h-[18px]' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.3"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect x="7" y="7" width="10" height="13" rx="1.8" />
    <path d="M9.5 7V4.5h5V7" />
    <polyline points="10 13.5 11.5 15 14.5 12" />
  </svg>
);
export const ChartFrameStrokeIcon = ({ className = 'w-[18px] h-[18px]' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.3"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect x="3.5" y="4.5" width="17" height="15" rx="1.5" />
    <polyline points="6.5 15.5 10 11.5 13 13.8 17.5 8.5" />
    <polyline points="15 8.5 17.5 8.5 17.5 11" />
  </svg>
);
export const ProFileStrokeIcon = ({ className = 'w-[18px] h-[18px]' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.3"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M6 3.5h8.5L18.5 7.5V20.5H6V3.5z" />
    <polyline points="14 3.5 14 8 18.5 8" />
    <line x1="9" y1="16.5" x2="9" y2="13.5" />
    <line x1="12" y1="16.5" x2="12" y2="11.5" />
    <line x1="15" y1="16.5" x2="15" y2="14.5" />
  </svg>
);
export const WhatsAppIcon = ({ className = 'w-[18px] h-[18px]' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
  </svg>
);
