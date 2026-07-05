import Link from "next/link";

const FOOTER_LINKS = [
  { href: "/", label: "Home" },
  { href: "/treks", label: "Treks" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-[var(--foreground)]/10 px-6 py-12 text-[var(--foreground)] sm:px-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
        <div className="max-w-sm">
          <span className="text-lg font-semibold tracking-tight">Trekkers Gateway</span>
          <p className="mt-3 text-sm text-[var(--foreground)]/60">
            Guided treks and custom mountain itineraries, built around you and
            led by the people who know the trail best.
          </p>
        </div>

        <nav aria-label="Footer" className="flex gap-x-8 gap-y-2 text-sm">
          {FOOTER_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[var(--foreground)]/70 transition-colors duration-150 hover:text-[var(--foreground)]"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>

      <div className="mx-auto mt-10 max-w-6xl border-t border-[var(--foreground)]/10 pt-6 text-sm text-[var(--foreground)]/50">
        © {new Date().getFullYear()} Trekkers Gateway. All rights reserved.
      </div>
    </footer>
  );
}
