import Link from "next/link";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="group flex items-center gap-2.5" aria-label="Music for Every Child UK — home">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo-mark.svg" alt="" width={36} height={36} className="transition-transform group-hover:-rotate-6" />
      <span className={`font-display text-lg font-semibold leading-none ${light ? "text-cream" : "text-ink"}`}>
        Music for Every Child
        <span className="ml-1.5 align-middle text-[0.65rem] font-sans font-bold tracking-widest text-coral">UK</span>
      </span>
    </Link>
  );
}
