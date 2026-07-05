interface CloudEllipse {
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  opacity: number;
}

interface CloudProps {
  /** One of the `animate-cloud-*` drift keyframe classes from globals.css. */
  animationClassName: string;
  /** Position, size, opacity and blur — everything but the drift animation. */
  className: string;
  viewBox: string;
  ellipses: CloudEllipse[];
}

/** A single drifting cloud wisp, built from a handful of soft ellipses. */
export function Cloud({
  animationClassName,
  className,
  viewBox,
  ellipses,
}: CloudProps) {
  return (
    <svg
      aria-hidden
      className={`${animationClassName} absolute ${className}`}
      viewBox={viewBox}
      fill="white"
    >
      {ellipses.map((ellipse, i) => (
        <ellipse
          key={i}
          cx={ellipse.cx}
          cy={ellipse.cy}
          rx={ellipse.rx}
          ry={ellipse.ry}
          opacity={ellipse.opacity}
        />
      ))}
    </svg>
  );
}
