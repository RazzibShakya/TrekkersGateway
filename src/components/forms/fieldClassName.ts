/** Shared input/textarea/select styling for the booking and contact forms, with an error state. */
export function fieldClassName(hasError: boolean, extra = ""): string {
  return `w-full rounded-lg border bg-[var(--background)] px-3 py-2.5 text-sm text-[var(--foreground)] transition-colors duration-150 focus:outline-none ${
    hasError
      ? "border-rose-500 focus:border-rose-500"
      : "border-[var(--foreground)]/15 focus:border-[#4a5f85] dark:focus:border-[#8fa3d8]"
  } ${extra}`;
}
