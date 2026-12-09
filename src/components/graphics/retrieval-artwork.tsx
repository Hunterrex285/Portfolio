export function RetrievalArtwork() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 400 280"
      fill="none"
      className="block h-auto w-full border border-border bg-surface/35"
    >
      <path
        d="M24 40V24h16m320 0h16v16M24 240v16h16m320 0h16v-16"
        className="stroke-foreground/45"
      />
      <path
        d="M89 72h33l50 68m-83 0h83m-83 68h33l50-68m56 0h48l30-46m-30 46 30 46"
        className="stroke-foreground/65"
      />
      <path
        d="M172 140h56m-56 0 28-42 28 42-28 42z"
        className="stroke-foreground"
      />
      <path
        d="M200 98h76l30-4m-106 88h76l30 4"
        className="stroke-foreground/45"
        strokeDasharray="3 5"
      />
      <g className="fill-background stroke-foreground">
        {[72, 140, 208].map((y) => (
          <path key={y} d={`M61 ${y - 15}h20l8 8v22H61z m7 15h14m-14 6h14`} />
        ))}
        <circle cx="306" cy="94" r="6" />
        <circle cx="306" cy="186" r="6" />
        <circle cx="172" cy="140" r="4" />
        <circle cx="228" cy="140" r="4" />
      </g>
      <circle cx="200" cy="140" r="10" className="fill-primary stroke-foreground" />
    </svg>
  );
}
