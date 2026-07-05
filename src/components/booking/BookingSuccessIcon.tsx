/**
 * A one-shot "success" pop for the booking confirmation page: the circle
 * scales in with a slight spring overshoot, then the check stroke fades/
 * scales in a beat later. Both are transform/opacity only, and both are
 * near-instant under prefers-reduced-motion (see globals.css) rather than
 * being removed outright, so the mark still ends in its fully-visible state.
 */
export function BookingSuccessIcon() {
  return (
    <div
      aria-hidden
      className="animate-check-pop mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-900/40"
    >
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" className="animate-check-stroke text-emerald-600 dark:text-emerald-400">
        <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}
