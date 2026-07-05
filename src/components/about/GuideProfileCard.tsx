import Image from "next/image";

interface GuideProfileCardProps {
  name: string;
  role: string;
  bio: string;
  imageAlt: string;
}

/** One guide's photo + name/role/bio, used in the About page's "Meet the guides" grid. */
export function GuideProfileCard({ name, role, bio, imageAlt }: GuideProfileCardProps) {
  return (
    <div className="group overflow-hidden rounded-2xl border border-[var(--foreground)]/10 transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-lg motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      <div className="relative aspect-[4/5] w-full overflow-hidden">
        <Image
          src="/images/guide-portrait.jpg"
          alt={imageAlt}
          fill
          quality={85}
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 100vw"
          className="object-cover object-[40%_35%] transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none"
        />
      </div>
      <div className="p-5">
        <h3 className="text-lg font-semibold text-[var(--foreground)]">{name}</h3>
        <p className="text-sm font-medium text-[#4a5f85] dark:text-[#8fa3d8]">{role}</p>
        <p className="mt-2 text-sm text-[var(--foreground)]/70">{bio}</p>
      </div>
    </div>
  );
}
