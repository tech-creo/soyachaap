import Image from "next/image";
import SlideToOrder from "../SlideToOrder";
import { Benefits, Embers, RatingSticker, OrderButton, Proof, Tile, Ticker, VegPill, WhatsAppButton, Wordmark, linkProps } from "./ui";

/** The original single-screen hero. Pinned in place while the sections below scroll over it. */
export default function Hero() {
  return (
    <div className="grain relative h-dvh w-full overflow-hidden bg-char">
      {/* ───────────────────── MOBILE / TABLET (< lg) ───────────────────── */}
      <section className="relative flex h-full flex-col lg:hidden">
        {/* full-bleed photo: tapping anywhere on it orders */}
        <a {...linkProps} className="absolute inset-0" aria-label="Order now">
          <Image src="/images/skewer-fire-mobile.webp" alt="Soya chaap skewer over the tandoor flames" fill priority sizes="100vw" className="kenburns-soft object-cover object-[28%_top]" />
          {/* light shade behind the logo only */}
          <div className="absolute inset-x-0 top-0 h-[20%] bg-gradient-to-b from-char/70 to-transparent" />
          {/* fade into the text area, keeps the skewer clear above it */}
          <div className="absolute inset-x-0 bottom-0 h-[54%] bg-gradient-to-t from-char via-char/88 via-55% to-transparent" />
        </a>
        <Embers />

        <header className="relative z-10 flex items-center justify-center px-5 pt-[max(1rem,env(safe-area-inset-top))]">
          <Wordmark />
        </header>

        <div className="relative z-10 mt-auto flex flex-col gap-[clamp(0.6rem,1.8dvh,1.1rem)] px-5 pb-[clamp(0.7rem,1.8dvh,1rem)]">
          <VegPill />
          <div className="flex w-fit flex-col">
            <h1 className="fit-headline font-display uppercase">
              Big hunger?
              <br />
              Eat <span className="text-chaap-red">protein.</span>
            </h1>
            <RatingSticker className="mt-2 self-end" />
          </div>
          {/* paragraph drops out on short phones so everything still fits */}
          <p className="max-w-sm text-[clamp(0.88rem,1.95dvh,1rem)] leading-[1.5] text-cream/80 [@media(max-height:760px)]:hidden">
            Smoky, tandoor-charred soya chaap loaded with plant protein. Proper portions that actually fill you up.
          </p>
          <div className="flex flex-col gap-2.5">
            <Benefits className="justify-center" />
            {/* slider takes 80%, WhatsApp the remaining 20% */}
            <div className="flex items-center gap-2.5">
              <div className="min-w-0 flex-1">
                <SlideToOrder />
              </div>
              <WhatsAppButton variant="round" />
            </div>
            <Proof className="justify-center" veg />
          </div>
        </div>

        {/* thin moving strip, edge to edge, clears the home indicator */}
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
          <nav className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-cream/70">
            <WhatsAppButton variant="pill" />
            <a {...linkProps} className="rounded-full bg-cream px-5 py-2.5 text-chaap-red transition-colors hover:bg-chaap-red hover:text-cream">
              Order Online
            </a>
          </nav>
        </header>

        <div className="relative z-10 grid min-h-0 flex-1 grid-cols-12 gap-[2.5vw] px-[4vw] py-[clamp(1rem,3.5dvh,2.5rem)]">
          {/* copy */}
          <div className="col-span-5 flex min-h-0 flex-col justify-center gap-[clamp(0.8rem,2.6dvh,1.8rem)]">
            <VegPill />
            <div className="flex w-fit flex-col">
              <h1 className="fit-headline font-display uppercase">
                Big hunger?
                <br />
                Eat
                <br />
                <span className="text-chaap-red">protein.</span>
              </h1>
              <RatingSticker className="-mt-2 self-end" />
            </div>
            <p className="max-w-md text-[clamp(0.9rem,1.9dvh,1.1rem)] leading-relaxed text-cream/75">
              Soya chaap loaded with plant protein, charred on the tandoor and finished with butter and smoke. Proper portions for proper hunger.
            </p>
            <div className="flex flex-col gap-[clamp(0.6rem,1.6dvh,1rem)]">
              <Benefits />
              <div className="flex items-center gap-6">
                <OrderButton />
                <Proof className="leading-relaxed" />
              </div>
            </div>
          </div>

          {/* photo bento: every tile orders */}
          <div className="relative col-span-7 grid min-h-0 grid-cols-5 grid-rows-2 gap-[1.2vw]">
            <Tile src="/images/skewer-fire.webp" alt="Soya chaap skewer over open flame" label="Protein, off the coals" className="col-span-3 row-span-2" priority pos="50% 40%" />
            <Tile src="/images/wok-fire.webp" alt="Flames leaping from the kitchen wok" label="Wok-tossed" className="col-span-2" pos="50% 35%" />
            <Tile src="/images/handoff.webp" alt="Hands sharing a crisp crumbed chaap ball" label="Made to share" className="col-span-2" pos="50% 55%" />
          </div>
        </div>

        <Ticker className="relative z-10 py-[clamp(0.45rem,1.3dvh,0.8rem)]" />
      </section>
    </div>
  );
}
