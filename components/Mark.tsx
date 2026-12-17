import React from 'react';

/** The MiniMe face. */
export function Mark({ size = 34 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 34 34" aria-hidden="true">
      <path d="M5 14C7 6 15 3 22 5c7 2 10 10 7 17-3 7-12 10-19 6C4 25 3 19 5 14Z" fill="#FFD6DC" />
      <circle cx="13" cy="15" r="1.6" fill="#2B2A28" />
      <circle cx="21" cy="15" r="1.6" fill="#2B2A28" />
      <path
        d="M12.5 21c2 2.2 7 2.2 9 0"
        stroke="#2B2A28"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}
