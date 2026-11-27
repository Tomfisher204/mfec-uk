"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Container } from "@/components/Container";
import { Logo } from "@/components/Logo";
import { NAV_LINKS } from "@/components/nav-links";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-[background-color,box-shadow] ${
        scrolled || open ? "bg-cream/95 shadow-[0_1px_0_rgba(31,37,71,0.08)] backdrop-blur" : "bg-cream"
      }`}
    >
      <Container className="flex h-16 items-center justify-between">
        <Logo />

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="rounded-full px-3.5 py-2 text-sm font-medium text-ink-soft hover:bg-sand hover:text-ink">
                  {l.label}
                </Link>
              </li>
            ))}
            <li className="ml-2">
              <Link href="/contact" className="btn-primary">Contact us</Link>
            </li>
          </ul>
        </nav>

        <button
          type="button"
          className="rounded-full p-2 text-ink hover:bg-sand md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </Container>

      {open && (
        <nav id="mobile-nav" aria-label="Main" className="border-t border-ink/10 md:hidden">
          <Container className="flex flex-col py-3">
            {NAV_LINKS.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="rounded-xl px-3 py-3 font-medium hover:bg-sand">
                {l.label}
              </Link>
            ))}
            <Link href="/contact" className="btn-primary mt-2">Contact us</Link>
          </Container>
        </nav>
      )}
    </header>
  );
}
