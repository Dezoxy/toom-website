// Brand mark: a copper "t" on a dark rounded tile. Shared by the header/footer.
// The favicon (app/icon.svg) and apple icon use the same artwork.
export function Logo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      role="img"
      aria-label="toomhorvath"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="100" height="100" rx="24" fill="#141417" />
      <rect
        x="1"
        y="1"
        width="98"
        height="98"
        rx="23"
        fill="none"
        stroke="#e0a36a"
        strokeOpacity="0.22"
        strokeWidth="1.5"
      />
      <g stroke="#e0a36a" strokeWidth="10.5" strokeLinecap="round" fill="none">
        <path d="M50 25 V62 Q50 74 61.5 74" />
        <path d="M34 41 H66" />
      </g>
    </svg>
  )
}
