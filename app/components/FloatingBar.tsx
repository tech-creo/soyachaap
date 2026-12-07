"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { OPEN_IN_NEW_TAB, ORDER_URL, WHATSAPP_URL } from "../config";

const LINKS = [
  { href: "#about", label: "About" },
  { href: "#gallery", label: "Gallery" },
  { href: "#reviews", label: "Reviews" },
  { href: "#contact", label: "Contact" },
];

const orderProps = { href: ORDER_URL, ...(OPEN_IN_NEW_TAB ? { target: "_blank", rel: "noopener" } : {}) };

function Chat({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3Z" fill="#fff" />
      <path d="M9.3 7.8c.2 0 .4 0 .6.5l.7 1.6c.1.2 0 .4-.1.6l-.5.6c-.1.1-.2.3 0 .5.5.9 1.4 1.9 2.6 2.5.2.1.4.1.5-.1l.7-.8c.2-.2.4-.2.6-.1l1.6.8c.2.1.4.2.4.4.1.6-.2 1.6-1.3 2-1 .4-2.4.2-4.3-1.2-1.6-1.2-2.6-2.7-2.9-3.6-.4-1.1-.1-2.2.5-2.9.2-.3.5-.4.9-.4Z" fill="#25d366" />
    </svg>
  );
}

/**
 * Appears once the hero is mostly covered, so ordering is always one tap away.
 * Laptop: slim top navigation. Mobile: order bar pinned to the bottom.
 */
export default function FloatingBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.75);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const motion = `transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${show ? "translate-y-0 opacity-100" : "pointer-events-none opacity-0"}`;

  return (
    <>
      {/* ── Laptop: top nav ── */}
      <header className={`fixed inset-x-0 top-0 z-50 hidden px-[3vw] pt-4 lg:block ${motion} ${show ? "" : "-translate-y-full"}`}>
        <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/10 bg-char/80 py-2.5 pl-6 pr-2.5 shadow-[0_12px_40px_-12px_rgba(0,0,0,.6)] backdrop-blur-xl">
          <a href="#top" aria-label="Back to top">
            <Image src="/images/logo-white.png" alt="The Soya Chaap Co." width={1386} height={336} className="h-8 w-auto" />
          </a>
          <ul className="flex items-center gap-8 text-xs font-semibold uppercase tracking-[0.2em] text-cream/70">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="transition-colors hover:text-cream">{l.label}</a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em]">
            <a href={WHATSAPP_URL} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-4 py-2.5 text-white transition-colors hover:bg-whatsapp-dark">
              <Chat className="h-4 w-4" /> WhatsApp
            </a>
            <a {...orderProps} className="rounded-full bg-chaap-red px-5 py-2.5 text-cream transition-colors hover:bg-chaap-ember">
              Order Online
            </a>
          </div>
        </nav>
      </header>

      {/* ── Mobile: bottom order bar ── */}
      <div className={`fixed inset-x-0 bottom-0 z-50 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden ${motion} ${show ? "" : "translate-y-full"}`}>
        <div className="flex items-center gap-2 rounded-full border border-white/10 bg-char/85 p-1.5 shadow-[0_-8px_40px_-8px_rgba(0,0,0,.7)] backdrop-blur-xl">
          <a
            {...orderProps}
            className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-chaap-red font-display text-lg uppercase tracking-wide text-cream active:scale-[.98]"
          >
            Order now
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden>
              <path d="M4 12h15m0 0-6-6m6 6-6 6" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener"
            aria-label="Order on WhatsApp"
            className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-whatsapp active:scale-95"
          >
            <Chat className="h-6 w-6" />
          </a>
        </div>
      </div>
    </>
  );
}
