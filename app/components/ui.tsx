import Image from "next/image";
import { BRAND, HERO_RATING, OPEN_IN_NEW_TAB, ORDER_BENEFITS, ORDER_URL, PROOF, WHATSAPP_URL } from "../config";

export const linkProps = {
  href: ORDER_URL,
  ...(OPEN_IN_NEW_TAB ? { target: "_blank", rel: "noopener" } : {}),
};

export const TICKER = ["100% Pure Veg", "Packed with Protein", "Soya Chaap", "Built for Big Hunger", "Vegan & Jain Options", "Hot off the Tandoor", "Order Direct"];

// Deterministic ember particles (no hydration mismatch)
const EMBERS = Array.from({ length: 18 }, (_, i) => ({
  left: (i * 37) % 100,
  size: 2 + (i % 4),
  delay: (i * 0.7) % 9,
  duration: 7 + (i % 5) * 1.6,
}));

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path d="M4 12h15m0 0-6-6m6 6-6 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Indian vegetarian mark: green square, green dot */
export function VegMark({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden className={`grid shrink-0 place-items-center rounded-[3px] border-2 border-veg bg-white ${className}`}>
      <span className="h-[45%] w-[45%] rounded-full bg-veg" />
    </span>
  );
}

export function VegPill() {
  return (
    <p className="inline-flex w-fit items-center gap-[clamp(0.5rem,2.5vw,0.75rem)] whitespace-nowrap rounded-full border border-white/15 bg-black/35 py-1.5 pl-1.5 pr-[clamp(0.75rem,3.5vw,1rem)] text-[clamp(9px,2.75vw,10.5px)] font-semibold uppercase tracking-[clamp(0.12em,0.6vw,0.22em)] lg:tracking-[0.22em] text-cream/90 shadow-[0_8px_24px_-10px_rgba(0,0,0,.7),inset_0_1px_0_rgba(255,255,255,.08)] backdrop-blur-md lg:text-[11.5px]">
      <span className="flex items-center rounded-full bg-veg/15 px-3 py-1 text-veg-soft ring-1 ring-veg/40">
        100% Pure Veg
      </span>
      <span className="flex items-center gap-1.5">
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-chaap-red" fill="currentColor" aria-hidden>
          <path d="M13.2 2 4.8 13.4h5.6L9.6 22l8.6-11.6h-5.7L13.2 2Z" />
        </svg>
        High Protein
      </span>
    </p>
  );
}

export function Check() {
  return (
    <svg viewBox="0 0 24 24" className="h-[1.05em] w-[1.05em] shrink-0 text-chaap-red" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="11" fill="currentColor" />
      <path d="m7 12.5 3.2 3.2L17 9" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Why order direct (from config) */
export function Benefits({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex flex-wrap items-center gap-x-4 gap-y-1 text-[clamp(0.78rem,3.6vw,0.9rem)] font-semibold text-cream lg:text-[clamp(0.82rem,1.8dvh,0.98rem)] ${className}`}>
      {ORDER_BENEFITS.map((b) => (
        <li key={b} className="flex items-center gap-1.5">
          <Check />
          {b}
        </li>
      ))}
    </ul>
  );
}

/** One line of proof (from config) */
export function Proof({ className = "", veg = false }: { className?: string; veg?: boolean }) {
  return (
    <p className={`flex items-center gap-2 whitespace-nowrap text-[clamp(9.5px,2.9vw,11px)] font-semibold uppercase tracking-[0.16em] text-cream/70 lg:text-[11px] lg:tracking-[0.2em] ${className}`}>
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-chaap-red" fill="currentColor" aria-hidden>
        <path d="M12 2c.5 3.2 3.5 5 3.5 8.6 0 1.4-.5 2.5-1.3 3.3.2-2-1-3.2-2.2-4.4-.3 2.3-2.6 3.3-2.6 6 0 1.4.8 2.6 2 3.3-3.2-.4-5.9-3-5.9-6.6C5.5 7.4 11 6.2 12 2Z" />
      </svg>
      {PROOF}
      {veg && (
        <>
          <span className="text-cream/40">·</span>
          <span className="flex items-center gap-1.5 text-veg-soft">
            <VegMark className="h-3.5 w-3.5" />
            Veg
          </span>
        </>
      )}
    </p>
  );
}

export function ChatIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
      <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3Z" fill="currentColor" />
      <path d="M9.3 7.8c.2 0 .4 0 .6.5l.7 1.6c.1.2 0 .4-.1.6l-.5.6c-.1.1-.2.3 0 .5.5.9 1.4 1.9 2.6 2.5.2.1.4.1.5-.1l.7-.8c.2-.2.4-.2.6-.1l1.6.8c.2.1.4.2.4.4.1.6-.2 1.6-1.3 2-1 .4-2.4.2-4.3-1.2-1.6-1.2-2.6-2.7-2.9-3.6-.4-1.1-.1-2.2.5-2.9.2-.3.5-.4.9-.4Z" fill="#fff" />
    </svg>
  );
}

/** WhatsApp chat. "round" = mobile 20% button, "pill" = laptop header. */
export function WhatsAppButton({ variant, className = "" }: { variant: "round" | "pill"; className?: string }) {
  const base = "inline-flex shrink-0 items-center justify-center rounded-full bg-whatsapp text-white transition-[transform,background-color] duration-200 hover:bg-whatsapp-dark active:scale-95";
  if (variant === "round") {
    return (
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener"
        aria-label="Order on WhatsApp"
        className={`${base} aspect-square shadow-[0_10px_28px_-10px_rgba(37,211,102,.7),inset_0_1px_0_rgba(255,255,255,.25)] ${className}`}
        // same size both ways = a true circle, and matches the slider's height
        style={{ height: "clamp(3.9rem, 9dvh, 4.5rem)", width: "clamp(3.9rem, 9dvh, 4.5rem)" }}
      >
        <ChatIcon className="h-[48%] w-[48%] text-white [&>path:first-child]:fill-white [&>path:last-child]:fill-whatsapp" />
      </a>
    );
  }
  return (
    <a href={WHATSAPP_URL} target="_blank" rel="noopener" className={`${base} gap-2 px-4 py-2.5 ${className}`}>
      <ChatIcon className="h-4 w-4 [&>path:first-child]:fill-white [&>path:last-child]:fill-whatsapp" />
      WhatsApp
    </a>
  );
}

export function Wordmark() {
  return (
    <a {...linkProps} className="block" aria-label={`${BRAND.name}, order now`}>
      <Image
        src="/images/logo-white.png"
        alt="The Soya Chaap Co., Estd 2021"
        width={1386}
        height={336}
        priority
        className="h-[clamp(2.6rem,6.4dvh,3.3rem)] w-auto lg:h-[clamp(2.8rem,6.2dvh,3.6rem)]"
      />
    </a>
  );
}

export function OrderButton({ size = "lg" }: { size?: "lg" | "xl" }) {
  const sizing =
    size === "xl"
      ? "w-full justify-between px-6 py-[clamp(0.9rem,2.4dvh,1.25rem)] text-[clamp(1.35rem,3.2dvh,1.75rem)]"
      : "px-8 py-[clamp(0.85rem,2.2dvh,1.3rem)] text-[clamp(1.3rem,2.6dvh,1.9rem)]";
  return (
    <a
      {...linkProps}
      className={`cta-pulse group inline-flex shrink-0 items-center gap-4 whitespace-nowrap rounded-full bg-chaap-red font-display uppercase tracking-wide text-cream transition-colors duration-200 hover:bg-chaap-ember focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-cream ${sizing}`}
    >
      Order Now
      <span className="grid h-[1.6em] w-[1.6em] place-items-center rounded-full bg-cream text-chaap-red">
        <Arrow className="h-[0.9em] w-[0.9em]" />
      </span>
    </a>
  );
}

export function Tile({ src, alt, label, className = "", priority = false, pos = "center" }: { src: string; alt: string; label: string; className?: string; priority?: boolean; pos?: string }) {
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

export function Ticker({ className = "", textClass = "text-[clamp(0.95rem,2dvh,1.35rem)]", gap = "px-5" }: { className?: string; textClass?: string; gap?: string }) {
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

export function Embers() {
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


/** Tilted rating sticker that sits on the bottom-right corner of the headline */
export function RatingSticker({ className = "" }: { className?: string }) {
  return (
    <span
      className={`pointer-events-none inline-flex -rotate-6 items-center gap-1.5 whitespace-nowrap rounded-full bg-cream px-3 py-1.5 font-sans text-chaap-red shadow-[0_10px_24px_-8px_rgba(0,0,0,.7)] ring-2 ring-chaap-red/20 lg:gap-2 lg:px-4 lg:py-2 ${className}`}
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4 text-amber-400 lg:h-5 lg:w-5" fill="currentColor" aria-hidden>
        <path d="m12 2.5 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9L12 2.5Z" />
      </svg>
      <span className="text-base font-extrabold leading-none lg:text-xl">{HERO_RATING.rating}</span>
      <span className="h-3.5 w-px bg-char/20 lg:h-4" />
      <span className="text-sm font-bold leading-none text-char/60 lg:text-base">{HERO_RATING.count}</span>
    </span>
  );
}
