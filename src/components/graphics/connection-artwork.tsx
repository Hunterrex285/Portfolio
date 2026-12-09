const orbitAngles = [-54, 0, 54];

function sampleOrbit(angle: number) {
  const rotation = angle * Math.PI / 180;
  return Array.from({ length: 82 }, (_, index) => {
    const phase = index / 82 * Math.PI * 2;
    const x = 119 * Math.cos(phase);
    const y = 43 * Math.sin(phase);
    const px = (160 + x * Math.cos(rotation) - y * Math.sin(rotation)).toFixed(1);
    const py = (122 + x * Math.sin(rotation) + y * Math.cos(rotation)).toFixed(1);
    const size = index % 5 === 0 ? 2.5 : 1.4;
    return `M${px} ${py}h${size}v${size}h-${size}Z`;
  }).join("");
}

const orbitPlot = orbitAngles.map(sampleOrbit).join("");

export function ConnectionArtwork() {
  return (
    <figure aria-hidden="true" className="group/connection hidden min-w-0 self-center lg:col-span-4 lg:block">
      <svg viewBox="0 0 320 244" focusable="false" fill="none" className="block h-auto w-full">
        <path d="M20 38V20h18m244 0h18v18M20 206v18h18m244 0h18v-18" className="stroke-primary/60" />
        <path d="M160 20v204M20 122h280" strokeDasharray="2 6" className="stroke-primary/35" />
        <circle cx="160" cy="122" r="64" strokeDasharray="2 5" className="stroke-primary/45" />
        <path d={orbitPlot} className="fill-primary" />
        <path d="M187 99h36l22-24h35" className="stroke-primary/55" />
        <circle cx="279" cy="122" r="4" className="fill-primary" />
        <circle cx="160" cy="122" r="5" className="fill-secondary" />
        <circle cx="160" cy="122" r="11" className="stroke-primary opacity-40 group-hover/connection:opacity-100 motion-safe:transition-opacity motion-safe:duration-500" />
      </svg>
      <figcaption className="mt-3 text-right font-mono text-xs tracking-wide text-background">
        FIG_03 / CONNECTION
      </figcaption>
    </figure>
  );
}
