const forms: Record<string, (x: number, y: number) => boolean> = {
  medbay: (x, y) => {
    const pulse = x < 105 ? 126 : x < 133 ? 126 - (x - 105) * 2 : x < 182 ? 70 + (x - 133) * 2.2 : x < 212 ? 178 - (x - 182) * 1.7 : 127;
    return x > 39 && x < 281 && Math.abs(y - pulse) < 9;
  },
  evently: (x, y) => {
    const distance = Math.hypot((x - 160) * 0.85, y - 120);
    return distance < 91 && (distance % 27 < 8 || (Math.abs(x - 160) < 10 && Math.abs(y - 120) < 12));
  },
  "answer-sensei": (x, y) => {
    const offset = x - (y - 120) * 0.27;
    return offset > 74 && offset < 246 && y > 48 && y < 193 &&
      (offset < 91 || y < 62 || y > 179 || ((y - 73) % 21 < 8 && offset < 230 - (y % 4) * 5));
  },
};

function pixelField(contains: (x: number, y: number) => boolean) {
  let path = "";
  for (let y = 40; y <= 200; y += 5) {
    for (let x = 35; x <= 285; x += 5) {
      if (!contains(x, y)) continue;
      const size = (x + y) % 15 === 0 ? 2 : 3;
      path += `M${x} ${y}h${size}v${size}h-${size}Z`;
    }
  }
  return path;
}

const plots = Object.fromEntries(Object.entries(forms).map(([slug, form]) => [slug, pixelField(form)]));

export function ProjectArtwork({ slug }: { slug: string }) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 320 240" className="block size-full" fill="none">
      <path d="M24 42V24h18m236 0h18v18M24 198v18h18m236 0h18v-18" className="stroke-foreground/55" />
      <path d="M24 120h272M160 24v192" className="stroke-foreground/25" strokeDasharray="2 5" />
      <path d="M46 190h28m-28-4v8m14-6v4m14-6v8" className="stroke-foreground/40" />
      <path
        d={plots[slug]}
        className="fill-foreground/85 group-hover:fill-foreground group-focus-visible:fill-foreground motion-safe:transition-[transform,fill] motion-safe:duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-focus-visible:-translate-y-0.5"
      />
      {slug === "medbay" && <path d="M231 103h50m-25-8v16" className="stroke-foreground" />}
      {slug === "evently" && <circle cx="218" cy="89" r="5" className="fill-foreground" />}
      {slug === "answer-sensei" && <path d="M59 133h202m-202-5v10m202-10v10" className="stroke-foreground" />}
    </svg>
  );
}
