import Image from "next/image";
import heroImage from "../../../public/images/hero-ascii-magic.png";
import { ArtworkParallax } from "./artwork-parallax";
import styles from "./bitmap-artwork.module.css";

const sourceViewBox = `0 0 ${heroImage.width} ${heroImage.height}`;
const palm = { x: 0.785 * heroImage.width, y: 0.474 * heroImage.height };
const offsets = [
  [-224, -111], [-209, -67], [-197, 30], [-182, -144], [-175, -21], [-168, 86],
  [-153, -97], [-144, 47], [-133, -159], [-124, -58], [-113, 19], [-103, 94],
  [-91, -112], [-83, -174], [-74, -41], [-63, 50], [-48, -139], [-37, -69],
  [-24, 21], [-14, -186], [5, -115], [21, -52], [36, 60], [53, -147],
  [67, -81], [79, -20], [96, -120], [112, 29], [126, -45], [143, -96], [160, 16], [181, 74],
  [-186, -49], [-159, 9], [-115, -135], [-58, -102], [-32, -9], [48, -35], [92, 43], [135, -13],
  [-151, -65], [-138, -118], [-129, -27], [-120, 61], [-108, -89], [-97, -48],
  [-88, 6], [-78, -128], [-69, 16], [-60, -70], [-54, -24], [-45, 71],
  [-41, -111], [-29, -42], [-20, -153], [-11, 51], [-6, -83], [1, -23],
  [12, 5], [18, -140], [27, 35], [34, -93], [44, -119], [51, 11],
  [59, -57], [64, 38], [72, -139], [84, -57], [99, -19], [106, -87],
  [118, -113], [132, 43],
] as const;

export function HeroArtwork() {
  return (
    <ArtworkParallax
      image={
        <Image
          src={heroImage}
          alt=""
          fill
          preload
          draggable={false}
          sizes="(min-width: 1440px) 560px, (min-width: 640px) 42vw, 100vw"
        />
      }
      scan={
        <svg viewBox={sourceViewBox} className={styles.sourceLayer} aria-hidden="true">
          <defs>
            <clipPath id="hero-headset-scan">
              <path d="M572 499 Q572 430 623 418 Q704 400 812 411 Q896 411 897 478 L899 552 Q896 589 853 595 L613 597 Q576 589 573 551Z" />
            </clipPath>
          </defs>
          <g clipPath="url(#hero-headset-scan)">
            <path d="M560 414H908" vectorEffect="non-scaling-stroke" strokeWidth="2" className={`stroke-primary ${styles.scanLine}`} />
          </g>
        </svg>
      }
      particles={
        <svg viewBox={sourceViewBox} className={styles.sourceLayer} aria-hidden="true">
          <g data-particle-field data-palm-x={palm.x} data-palm-y={palm.y}>
            <g fill="none" className="stroke-primary">
              {[68, 126, 186].map((radius) => (
                <circle key={radius} cx={palm.x} cy={palm.y} r={radius} strokeWidth="1.25" vectorEffect="non-scaling-stroke" className={styles.palmRing} />
              ))}
            </g>
            {offsets.map(([dx, dy], index) => {
              const x = palm.x + dx;
              const y = palm.y + dy;
              const size = 3 + ((index * 5) % 7) / 2;
              const arm = size * 1.3;
              const color = index % 9 === 0 ? "stroke-secondary" : "stroke-primary";

              return (
                <g key={dx} data-particle="" data-x={x} data-y={y} opacity={0.35 + ((index * 7) % 12) * 0.05} fill="none" className={color}>
                  {index % 7 === 0 ? (
                    <path d={`M${x - arm} ${y}h${2 * arm}m-${arm} -${arm}v${2 * arm}`} strokeWidth="1.25" vectorEffect="non-scaling-stroke" />
                  ) : (
                    <path d={`M${x} ${y}h0.01`} strokeWidth={size} strokeLinecap={index % 2 === 0 ? "round" : "square"} vectorEffect="non-scaling-stroke" />
                  )}
                </g>
              );
            })}
          </g>
        </svg>
      }
      annotations={
        <svg viewBox="0 0 440 384" className={styles.sourceLayer} fill="none" aria-hidden="true">
          <path d="M27 48V29h20m369 314v18h-18" className="stroke-foreground/45" />
          <path d="M310 199h90m-53-41v92" strokeDasharray="2 6" className="stroke-foreground/30" />
          <path d="M311 225a44 44 0 0 1 20-64M89 270h35l31-31" className="stroke-foreground/40" />
          <path d="M89 265v10m12-8v6m12-6v6m11-8v10" className="stroke-foreground/45" />
          <text x="49" y="31" className="fill-foreground font-mono text-[9px] tracking-wider">FIG_01 / HUMAN–MACHINE INTERFACE</text>
        </svg>
      }
    />
  );
}
