import Image from "next/image";
import { BRAND, OPEN_IN_NEW_TAB, ORDER_URL } from "./config";
import OrderCursor from "./OrderCursor";
import SlideToOrder from "./SlideToOrder";

const linkProps = {
  href: ORDER_URL,
  ...(OPEN_IN_NEW_TAB ? { target: "_blank", rel: "noopener" } : {}),
};

const TICKER = ["Packed with Protein", "Soya Chaap", "Built for Big Hunger", "100% Pure Veg", "Hot off the Tandoor", "Order Direct"];

// Deterministic ember particles (no hydration mismatch)
const EMBERS = Array.from({ length: 18 }, (_, i) => ({
  left: (i * 37) % 100,
  size: 2 + (i % 4),
  delay: (i * 0.7) % 9,
  duration: 7 + (i % 5) * 1.6,
}));

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path d="M4 12h15m0 0-6-6m6 6-6 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Wordmark() {
  return (
    <a {...linkProps} className="block" aria-label={`${BRAND.name} — order now`}>
      <Image
        src="/images/logo-white.png"
        alt="The Soya Chaap Co. — Estd 2021"
        width={1386}
        height={336}
        priority
        className="h-[clamp(2.6rem,6.4dvh,3.3rem)] w-auto lg:h-[clamp(2.8rem,6.2dvh,3.6rem)]"
      />
    </a>
  );
}

function OrderButton({ size = "lg" }: { size?: "lg" | "xl" }) {
  const sizing =
    size === "xl"
      ? "w-full justify-between px-6 py-[clamp(0.9rem,2.4dvh,1.25rem)] text-[clamp(1.35rem,3.2dvh,1.75rem)]"
      : "px-8 py-[clamp(0.85rem,2.2dvh,1.3rem)] text-[clamp(1.3rem,2.6dvh,1.9rem)]";
  return (
    <a
      {...linkProps}
      className={`cta-pulse group inline-flex items-center gap-4 rounded-full bg-chaap-red font-display uppercase tracking-wide text-cream transition-colors duration-200 hover:bg-chaap-ember focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-cream ${sizing}`}
    >
      Order Now
      <span className="grid h-[1.6em] w-[1.6em] place-items-center rounded-full bg-cream text-chaap-red">
        <Arrow className="h-[0.9em] w-[0.9em]" />
      </span>
    </a>
  );
}

function Tile({ src, alt, label, className = "", priority = false, pos = "center" }: { src: string; alt: string; label: string; className?: string; priority?: boolean; pos?: string }) {
  return (
    <a {...linkProps} className={`group relative block overflow-hidden rounded-[1.6rem] bg-char-2 ${className}`}>
      <Image src={src} alt={alt} fill priority={priority} sizes="(min-width:1024px) 30vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-110" style={{ objectPosition: pos }} />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
      <span className="absolute bottom-4 left-4 right-4 flex items-center justify-between font-display text-lg uppercase tracking-wide text-cream xl:text-xl">
        {label}
        <span className="grid h-9 w-9 translate-x-1 place-items-center rounded-full bg-chaap-red opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
          <Arrow className="h-4 w-4" />
        </span>
      </span>
    </a>
  );
}

function Ticker({ className = "", textClass = "text-[clamp(0.95rem,2dvh,1.35rem)]", gap = "px-5" }: { className?: string; textClass?: string; gap?: string }) {
  const row = [...TICKER, ...TICKER];
  return (
    <a {...linkProps} className={`block overflow-hidden bg-chaap-red text-cream ${className}`} aria-label="Order now">
      <div className="marquee flex w-max items-center whitespace-nowrap">
        {[0, 1].map((k) => (
          <div key={k} className="flex items-center" aria-hidden={k === 1}>
            {row.map((t, i) => (
              <span key={i} className={`flex items-center font-display uppercase tracking-wider ${textClass}`}>
                <span className={gap}>{t}</span>
                <span className="text-char/60">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </a>
  );
}

function Embers() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {EMBERS.map((e, i) => (
        <span
          key={i}
          className="ember absolute bottom-0 rounded-full bg-chaap-ember blur-[1px]"
          style={{ left: `${e.left}%`, width: e.size, height: e.size, animationDelay: `${e.delay}s`, animationDuration: `${e.duration}s` }}
        />
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <main className="grain relative h-dvh w-full overflow-hidden bg-char">
      <OrderCursor />
      {/* ───────────────────── MOBILE / TABLET (< lg) ───────────────────── */}
      <section className="relative flex h-full flex-col lg:hidden">
        {/* full-bleed photo — tapping anywhere on it orders */}
        <a {...linkProps} className="absolute inset-0" aria-label="Order now">
          <Image src="/images/skewer-fire-mobile.webp" alt="Soya chaap skewer over the tandoor flames" fill priority sizes="100vw" className="kenburns-soft object-cover object-[28%_top]" />
          {/* light shade behind the logo only */}
          <div className="absolute inset-x-0 top-0 h-[20%] bg-gradient-to-b from-char/70 to-transparent" />
          {/* fade into the text area — keeps the skewer clear above it */}
          <div className="absolute inset-x-0 bottom-0 h-[54%] bg-gradient-to-t from-char via-char/88 via-55% to-transparent" />
        </a>
        <Embers />

        <header className="relative z-10 flex items-center justify-center px-5 pt-[max(1rem,env(safe-area-inset-top))]">
          <Wordmark />
        </header>

        <div className="relative z-10 mt-auto flex flex-col gap-[clamp(0.7rem,2dvh,1.25rem)] px-5 pb-[clamp(0.8rem,2dvh,1.1rem)]">
          <p className="inline-flex w-fit items-center gap-2 rounded-full bg-chaap-red/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em]">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cream" /> High protein · 100% pure veg
          </p>
          <h1 className="fit-headline font-display uppercase">
            Big hunger?
            <br />
            Eat <span className="text-chaap-red">protein.</span>
          </h1>
          <SlideToOrder />
          <p className="max-w-sm text-[clamp(0.88rem,1.95dvh,1rem)] leading-[1.55] text-cream/80">
            Smoky, tandoor-charred soya chaap loaded with plant protein. Proper portions that actually fill you up.
          </p>
        </div>

        {/* thin moving strip — edge to edge, clears the home indicator */}
        <Ticker
          className="relative z-10 pb-[env(safe-area-inset-bottom)]"
          textClass="py-[5px] text-[0.78rem] leading-none tracking-[0.12em]"
          gap="px-3.5"
        />
      </section>

      {/* ───────────────────── LAPTOP / DESKTOP (≥ lg) ───────────────────── */}
      <section className="relative hidden h-full flex-col lg:flex">
        {/* red heat glow */}
        <div className="pointer-events-none absolute -left-40 bottom-0 h-[70dvh] w-[60vw] rounded-full bg-chaap-red/25 blur-[140px]" />
        <Embers />

        <header className="relative z-10 flex items-center justify-between px-[4vw] pt-[clamp(1rem,3dvh,2rem)]">
          <Wordmark />
          <nav className="flex items-center gap-8 text-xs font-semibold uppercase tracking-[0.22em] text-cream/70">
            <a {...linkProps} className="rounded-full bg-cream px-5 py-2.5 text-chaap-red transition-colors hover:bg-chaap-red hover:text-cream">
              Order Online
            </a>
          </nav>
        </header>

        <div className="relative z-10 grid min-h-0 flex-1 grid-cols-12 gap-[2.5vw] px-[4vw] py-[clamp(1rem,3.5dvh,2.5rem)]">
          {/* copy */}
          <div className="col-span-5 flex min-h-0 flex-col justify-center gap-[clamp(0.8rem,2.6dvh,1.8rem)]">
            <p className="inline-flex w-fit items-center gap-2 rounded-full border border-chaap-red/60 bg-chaap-red/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-cream/90">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-chaap-red" /> High protein · 100% Pure Veg
            </p>
            <h1 className="fit-headline font-display uppercase">
              Big hunger?
              <br />
              Eat
              <br />
              <span className="text-chaap-red">protein.</span>
            </h1>
            <p className="max-w-md text-[clamp(0.9rem,1.9dvh,1.1rem)] leading-relaxed text-cream/75">
              Soya chaap loaded with plant protein, charred on the tandoor and finished with butter and smoke. Proper portions for proper hunger — order direct from our kitchen.
            </p>
            <div className="flex items-center gap-6">
              <OrderButton />
              <span className="text-[11px] uppercase leading-relaxed tracking-[0.2em] text-cream/50">
                {BRAND.location}
                <br />
                {BRAND.city}
              </span>
            </div>
          </div>

          {/* photo bento — every tile orders */}
          <div className="relative col-span-7 grid min-h-0 grid-cols-5 grid-rows-2 gap-[1.2vw]">
            <Tile src="/images/skewer-fire.webp" alt="Soya chaap skewer over open flame" label="Protein, off the coals" className="col-span-3 row-span-2" priority pos="50% 40%" />
            <Tile src="/images/wok-fire.webp" alt="Flames leaping from the kitchen wok" label="Wok-tossed" className="col-span-2" pos="50% 35%" />
            <Tile src="/images/handoff.webp" alt="Hands sharing a crisp crumbed chaap ball" label="Made to share" className="col-span-2" pos="50% 55%" />
          </div>
        </div>

        <Ticker className="relative z-10 py-[clamp(0.45rem,1.3dvh,0.8rem)]" />
      </section>
    </main>
  );
}
