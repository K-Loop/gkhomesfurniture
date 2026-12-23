import React from 'react';

/**
 * Circular GK Homes Furniture emblem matching the brand logo in the reference UI.
 */
export default function BrandLogo({ className = 'w-12 h-12', darkBg = false }) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      role="img"
      aria-label="GK Homes Furniture Logo"
    >
      {/* Outer gold border */}
      <circle
        cx="60"
        cy="60"
        r="56"
        fill={darkBg ? '#FFF9F1' : '#FFFFFF'}
        stroke="#D9A51F"
        strokeWidth="3.5"
      />
      <circle
        cx="60"
        cy="60"
        r="50"
        fill="none"
        stroke="#D9A51F"
        strokeWidth="1"
        strokeOpacity="0.6"
      />

      {/* House roofline */}
      <path
        d="M34 45 L60 22 L86 45"
        fill="none"
        stroke="#062B52"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Chimney */}
      <path
        d="M74 33 L74 26 L79 26 L79 37"
        fill="#D9A51F"
      />

      {/* GK Monogram inside roof */}
      <text
        x="60"
        y="48"
        textAnchor="middle"
        fill="#062B52"
        fontFamily="Plus Jakarta Sans, sans-serif"
        fontWeight="800"
        fontSize="16"
        letterSpacing="0.5"
      >
        GK
      </text>

      {/* Sofa silhouette */}
      <g transform="translate(36, 53)" fill="#062B52">
        <rect x="4" y="4" width="40" height="9" rx="2.5" />
        <rect x="0" y="9" width="7" height="10" rx="2" />
        <rect x="41" y="9" width="7" height="10" rx="2" />
        <rect x="7" y="13" width="34" height="6" rx="1.5" fill="#D9A51F" />
        <rect x="5" y="19" width="3" height="3" rx="0.5" />
        <rect x="40" y="19" width="3" height="3" rx="0.5" />
      </g>

      {/* Brand label */}
      <text
        x="60"
        y="86"
        textAnchor="middle"
        fill="#062B52"
        fontFamily="Plus Jakarta Sans, sans-serif"
        fontWeight="800"
        fontSize="7.4"
        letterSpacing="0.3"
      >
        GK HOMES FURNITURE
      </text>

      {/* Gold underline */}
      <line
        x1="28"
        y1="91"
        x2="92"
        y2="91"
        stroke="#D9A51F"
        strokeWidth="1.2"
      />

      {/* Tagline */}
      <text
        x="60"
        y="101"
        textAnchor="middle"
        fill="#8A6410"
        fontFamily="Dancing Script, cursive"
        fontWeight="700"
        fontSize="7.5"
      >
        The Comfort You Need
      </text>
    </svg>
  );
}
