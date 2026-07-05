import { Seo } from "@/components/seo/Seo";
import { GuideProfileCard } from "@/components/about/GuideProfileCard";
import { useRevealOnScroll } from "@/hooks/useRevealOnScroll";

const GUIDES = [
  {
    name: "Pemba Sherpa",
    role: "Lead Himalaya Guide",
    imageAlt: "Pemba Sherpa standing on a ridge in the Khumbu, prayer flags in the background",
    bio: "Fifteen years guiding the Everest, Annapurna and Manaslu regions. Born in Namche Bazaar, Pemba trained as a Nepal Mountaineering Association-certified trekking guide and still opens the season on the same trails he grew up on.",
  },
  {
    name: "Elena Fischer",
    role: "Alpine & Patagonia Guide",
    imageAlt: "Elena Fischer at a mountain refuge in the Alps with glaciated peaks behind",
    bio: "IFMGA-certified and based in Chamonix, Elena leads the Tour du Mont Blanc and Torres del Paine W Trek. She's spent a decade reading alpine weather windows so groups move when it's safe, not just when it's scheduled.",
  },
  {
    name: "Amara Mwangi",
    role: "East Africa Guide",
    imageAlt: "Amara Mwangi on the alpine desert of Kilimanjaro with Kibo's summit behind",
    bio: "A Kilimanjaro specialist and certified Wilderness First Responder, Amara has summited via the Machame route more than sixty times and trains every porter and assistant guide on her crew personally.",
  },
];

const VALUES = [
  {
    title: "Small, deliberate groups",
    body: "We cap group sizes below the norm for each route so guides know every traveler by name, not just by booking number.",
  },
  {
    title: "Guides who live there",
    body: "Every guide on our roster is based in the region they lead — this isn't a fly-in job for any of them, it's home turf.",
  },
  {
    title: "Honest route planning",
    body: "Acclimatization days are built in, not optional add-ons. We'd rather adjust a summit day than push a group past what's safe.",
  },
];

export default function AboutPage() {
  const { containerRef, isRevealed } = useRevealOnScroll<HTMLDivElement>();

  return (
    <>
      <Seo
        title="About Us"
        description="Trekkers Gateway is a small team of local, certified mountain guides running guided treks across Nepal, Tanzania, Patagonia, the Alps, Peru and New Zealand."
        canonicalPath="/about"
      />

      <div className="mx-auto max-w-6xl px-6 py-16 sm:px-12 sm:py-20">
        <h1 className="max-w-2xl text-3xl font-semibold tracking-tight text-[var(--foreground)] sm:text-4xl">
          Built by people who guide the trails themselves
        </h1>
        <p className="mt-4 max-w-2xl text-[var(--foreground)]/70">
          Trekkers Gateway started with a simple frustration: too many
          trekking bookings hand travelers off to whoever&apos;s available at
          basecamp. We work the other way — every trip is planned and led by
          the same guide from first message to final descent.
        </p>

        <div ref={containerRef} className="mt-16 space-y-20">
          <section
            data-reveal-id="story"
            className={`reveal grid gap-10 sm:grid-cols-2 sm:gap-14 ${isRevealed("story") ? "is-visible" : ""}`}
          >
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">
                Our story
              </h2>
              <p className="mt-4 text-[var(--foreground)]/70">
                We&apos;re a small, guide-led operation, not a call center booking
                trips on commission. Every route in our catalogue is one our
                lead guides have walked dozens of times themselves — we don&apos;t
                list a trek until someone on the team can tell you exactly
                which teahouse has the best dal bhat on day six.
              </p>
              <p className="mt-4 text-[var(--foreground)]/70">
                That means fewer routes than a big-brand agency, but every one
                of them run properly: sensible acclimatization schedules,
                realistic daily distances, and a guide who answers your
                questions from a place they actually know.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">
                What we care about
              </h2>
              <ul className="mt-4 space-y-4">
                {VALUES.map((value) => (
                  <li key={value.title}>
                    <p className="font-medium text-[var(--foreground)]">{value.title}</p>
                    <p className="mt-1 text-sm text-[var(--foreground)]/70">{value.body}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section
            data-reveal-id="guides"
            className={`reveal ${isRevealed("guides") ? "is-visible" : ""}`}
          >
            <h2 className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">
              Meet the guides
            </h2>
            <p className="mt-3 max-w-xl text-[var(--foreground)]/70">
              A handful of the people leading trips on the ground — each one
              based in, and certified for, the region they guide.
            </p>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {GUIDES.map((guide) => (
                <GuideProfileCard key={guide.name} {...guide} />
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
