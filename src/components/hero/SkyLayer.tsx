import type { RefObject } from "react";
import { Cloud } from "./Cloud";

const CLOUDS = [
  {
    animationClassName: "animate-cloud-a",
    className: "left-[1%] top-[17%] w-[34%] max-w-xs opacity-55 mix-blend-screen blur-[2px]",
    viewBox: "0 0 200 70",
    ellipses: [
      { cx: 55, cy: 42, rx: 50, ry: 15, opacity: 0.9 },
      { cx: 95, cy: 30, rx: 38, ry: 17, opacity: 0.85 },
      { cx: 30, cy: 35, rx: 26, ry: 11, opacity: 0.7 },
      { cx: 130, cy: 40, rx: 24, ry: 10, opacity: 0.6 },
    ],
  },
  {
    animationClassName: "animate-cloud-b",
    className: "left-[18%] top-[25%] w-[26%] max-w-[220px] opacity-40 mix-blend-screen blur-[3px]",
    viewBox: "0 0 200 70",
    ellipses: [
      { cx: 65, cy: 38, rx: 44, ry: 14, opacity: 0.85 },
      { cx: 110, cy: 28, rx: 32, ry: 15, opacity: 0.75 },
      { cx: 35, cy: 32, rx: 20, ry: 9, opacity: 0.6 },
    ],
  },
  {
    animationClassName: "animate-cloud-c",
    className: "left-[8%] top-[10%] w-[18%] max-w-[150px] opacity-25 mix-blend-screen blur-[1px]",
    viewBox: "0 0 200 40",
    ellipses: [
      { cx: 60, cy: 22, rx: 55, ry: 7, opacity: 0.7 },
      { cx: 120, cy: 18, rx: 35, ry: 6, opacity: 0.5 },
    ],
  },
];

interface SkyLayerProps {
  wrapRef: RefObject<HTMLDivElement | null>;
}

/** Sun glow + drifting cloud wisps over the hero photo, parallaxed on scroll. */
export function SkyLayer({ wrapRef }: SkyLayerProps) {
  return (
    <div ref={wrapRef} className="parallax-layer absolute inset-0">
      <div
        aria-hidden
        className="animate-sun-glow absolute right-[6%] top-[4%] h-40 w-40 rounded-full bg-[radial-gradient(circle,#fff9e6_0%,#ffe9a8_55%,transparent_75%)] mix-blend-screen blur-md sm:h-56 sm:w-56"
      />
      {CLOUDS.map((cloud, i) => (
        <Cloud key={i} {...cloud} />
      ))}
    </div>
  );
}
