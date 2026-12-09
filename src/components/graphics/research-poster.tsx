const clusters = [
  { x: 91, y: 82, radius: 34 },
  { x: 91, y: 150, radius: 27 },
  { x: 91, y: 218, radius: 34 },
  { x: 230, y: 150, radius: 53 },
  { x: 366, y: 99, radius: 30 },
  { x: 366, y: 201, radius: 30 },
];

const dots = clusters.map(({ x, y, radius }) => {
  let path = "";
  for (let dy = -radius; dy <= radius; dy += 5) {
    for (let dx = -radius; dx <= radius; dx += 5) {
      const distance = Math.hypot(dx, dy);
      const rank = Math.abs((dx + 3 * dy) % 11);
      if (distance > radius || rank > 11 - distance / radius * 8) continue;
      path += `M${x + dx} ${y + dy}h2v2h-2Z`;
    }
  }
  return path;
}).join("");

export function ResearchPoster() {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 456 300" fill="none" className="block h-auto w-full">
      <path d="M20 38V20h18m380 0h18v18M20 262v18h18m380 0h18v-18" className="stroke-foreground/60" />
      <path d="M28 150h400M230 28v244" className="stroke-foreground/25" strokeDasharray="2 6" />
      <path d={dots} className="fill-foreground/55" />
      <path d="M91 82h50l89 68m-139 0h139M91 218h50l89-68m0 0 74-51h62m-136 51 74 51h62" className="stroke-foreground" />
      <path d="M91 82h50l89 68 74-51h62" strokeWidth="2" className="stroke-primary opacity-45 group-hover/research:opacity-100 group-focus-within/research:opacity-100 motion-safe:transition-opacity motion-safe:duration-500" />
      <path d="M230 88l62 62-62 62-62-62Z" className="stroke-foreground/50" />
      <g className="fill-background stroke-foreground">
        {clusters.filter(({ x }) => x !== 230).map(({ x, y }) => <circle key={`${x}-${y}`} cx={x} cy={y} r="4" />)}
      </g>
      <circle cx="230" cy="150" r="11" className="fill-primary stroke-foreground" />
      <circle cx="230" cy="150" r="19" className="stroke-primary opacity-35 group-hover/research:opacity-100 group-focus-within/research:opacity-100 motion-safe:transition-opacity motion-safe:duration-500" />
      <path d="M351 251h42m-42-4v8m14-6v4m14-4v4m14-6v8" className="stroke-secondary" />
    </svg>
  );
}
