import Image from "next/image";
import { SIGNATURES } from "../config";
import { Arrow, VegMark, linkProps } from "./ui";

const FACTS = [
  { big: "2021", small: "Serving chaap since" },
  { big: "100%", small: "Pure veg kitchen" },
  { big: "4.3★", small: "On Google & Zomato" },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative flex min-h-dvh flex-col justify-center overflow-hidden rounded-t-[2rem] bg-cream px-5 py-20 text-char shadow-[0_-30px_60px_-20px_rgba(0,0,0,.6)] lg:rounded-t-[3rem] lg:px-[6vw] lg:py-28"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {/* copy */}
        <div className="lg:col-span-6">
          <p className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.28em] text-chaap-red">
            <span className="h-px w-8 bg-chaap-red" /> Our story
          </p>
          <h2 className="font-display text-[clamp(2.8rem,9vw,6rem)] uppercase leading-[0.95]">
            Soya chaap,
            <br />
            <span className="text-chaap-red">done properly.</span>
          </h2>
          <div className="mt-7 max-w-xl space-y-4 text-[clamp(1rem,1.2vw,1.15rem)] leading-relaxed text-char/75">
            <p>
              Since 2021 we&apos;ve been cooking fresh, homestyle North Indian food around one star: soya chaap. A vegetarian
              alternative to meat that&apos;s high in protein and big on flavour.
            </p>
            <p>
              Alongside the chaap you&apos;ll find gourmet mushrooms and paneer, all charred on the tandoor for the smoky, grilled
              taste vegetarians rarely get. Vegan and Jain (no onion, no garlic) versions are on the menu, portions are generous,
              and there&apos;s a garden to sit in when you dine with us in Arakere.
            </p>
          </div>

          <div className="mt-8">
            <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.22em] text-char/50">House favourites</p>
            <ul className="flex flex-wrap gap-2">
              {SIGNATURES.map((d) => (
                <li key={d} className="rounded-full border border-char/15 bg-white/60 px-3.5 py-1.5 text-sm font-semibold text-char/80">
                  {d}
                </li>
              ))}
            </ul>
          </div>

          <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-char/15 pt-8">
            {FACTS.map((f) => (
              <div key={f.small}>
                <dt className="font-display text-[clamp(2rem,4.5vw,3.25rem)] leading-none text-chaap-red">{f.big}</dt>
                <dd className="mt-2 text-[11px] font-semibold uppercase leading-snug tracking-[0.14em] text-char/60">{f.small}</dd>
              </div>
            ))}
          </dl>

          <a
            {...linkProps}
            className="group mt-10 inline-flex items-center gap-3 rounded-full bg-char px-7 py-4 font-display text-lg uppercase tracking-wide text-cream transition-colors hover:bg-chaap-red"
          >
            Taste it tonight
            <Arrow className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        {/* photos */}
        <div className="relative lg:col-span-6">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] shadow-2xl shadow-char/30">
            <Image src="/images/skewer-coals.webp" alt="Soya chaap skewer resting over glowing coals" fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
          </div>
          <div className="absolute -bottom-6 -left-3 w-[44%] overflow-hidden rounded-[1.25rem] border-[6px] border-cream shadow-xl lg:-left-10">
            <div className="relative aspect-square">
              <Image src="/images/wok-flare.webp" alt="Flames rising from the wok" fill sizes="25vw" className="object-cover" />
            </div>
          </div>
          <span className="absolute right-4 top-4 flex items-center gap-2 rounded-full bg-cream/95 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-veg shadow-lg">
            <VegMark className="h-4 w-4" /> Pure veg
          </span>
        </div>
      </div>
    </section>
  );
}
