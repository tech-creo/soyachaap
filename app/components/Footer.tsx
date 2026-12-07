import Image from "next/image";
import { BRAND, CONTACT, SOCIAL, WHATSAPP_URL } from "../config";
import { Arrow, ChatIcon, VegMark, linkProps } from "./ui";

const SOCIAL_LABELS: Record<keyof typeof SOCIAL, string> = {
  instagram: "Instagram",
  facebook: "Facebook",
  youtube: "YouTube",
  zomato: "Zomato",
  swiggy: "Swiggy",
};

function ColTitle({ children }: { children: React.ReactNode }) {
  return <h3 className="mb-4 text-[11px] font-bold uppercase tracking-[0.26em] text-chaap-red">{children}</h3>;
}

export default function Footer() {
  const socials = (Object.keys(SOCIAL) as (keyof typeof SOCIAL)[]).filter((k) => SOCIAL[k]);
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="relative bg-[#0b0605] text-cream">
      {/* last call */}
      <div className="border-b border-white/10 px-5 py-16 lg:px-[6vw] lg:py-24">
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-8 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="font-display text-[clamp(3rem,11vw,8rem)] uppercase leading-[0.9]">
            Hungry
            <br />
            <span className="text-chaap-red">yet?</span>
          </h2>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <a
              {...linkProps}
              className="cta-pulse inline-flex items-center justify-center gap-3 rounded-full bg-chaap-red px-8 py-4 font-display text-xl uppercase tracking-wide transition-colors hover:bg-chaap-ember"
            >
              Order now <Arrow className="h-5 w-5" />
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center justify-center gap-3 rounded-full bg-whatsapp px-8 py-4 font-display text-xl uppercase tracking-wide text-white transition-colors hover:bg-whatsapp-dark"
            >
              <ChatIcon className="h-5 w-5 [&>path:first-child]:fill-white [&>path:last-child]:fill-whatsapp" />
              WhatsApp us
            </a>
          </div>
        </div>
      </div>

      {/* details */}
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:px-[6vw] lg:py-16 xl:px-0">
        <div className="sm:col-span-2 lg:col-span-1">
          <Image src="/images/logo-white.png" alt={`${BRAND.name}, Estd 2021`} width={1386} height={336} className="h-12 w-auto" />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream/60">
            Tandoor-fired soya chaap, gourmet mushrooms and paneer. Packed with plant protein. Proudly pure vegetarian.
          </p>
          <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-1 text-xs text-cream/55">
            {CONTACT.extras.map((x) => (
              <li key={x} className="flex items-center gap-1.5"><span className="h-1 w-1 rounded-full bg-chaap-red" />{x}</li>
            ))}
          </ul>
          <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-veg/40 bg-veg/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-veg-soft">
            <VegMark className="h-3.5 w-3.5" /> 100% Pure Veg
          </span>
        </div>

        <div>
          <ColTitle>Visit us</ColTitle>
          <address className="text-[15px] not-italic leading-relaxed text-cream/85">
            {CONTACT.address.map((l) => (
              <span key={l} className="block">{l}</span>
            ))}
          </address>
          <a href={CONTACT.mapsUrl} target="_blank" rel="noopener" className="group mt-4 inline-flex items-center gap-2 text-sm font-semibold text-cream underline decoration-chaap-red decoration-2 underline-offset-4">
            Get directions <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        <div>
          <ColTitle>Hours</ColTitle>
          <p className="text-[15px] leading-relaxed text-cream/85">
            {CONTACT.hours.map((l) => (
              <span key={l} className="block">{l}</span>
            ))}
          </p>
          <ColTitle>
            <span className="mt-8 block">Contact</span>
          </ColTitle>
          <ul className="space-y-2 text-[15px] text-cream/85">
            <li><a href={CONTACT.phoneHref} className="hover:text-chaap-red">{CONTACT.phoneDisplay}</a></li>
            <li><a href={WHATSAPP_URL} target="_blank" rel="noopener" className="hover:text-chaap-red">WhatsApp</a></li>
            {CONTACT.email && <li><a href={`mailto:${CONTACT.email}`} className="hover:text-chaap-red">{CONTACT.email}</a></li>}
          </ul>
        </div>

        <div>
          <ColTitle>Follow &amp; order</ColTitle>
          <ul className="flex flex-wrap gap-2">
            {socials.map((k) => (
              <li key={k}>
                <a
                  href={SOCIAL[k]}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-sm font-semibold transition-colors hover:border-chaap-red hover:bg-chaap-red"
                >
                  {SOCIAL_LABELS[k]}
                  <Arrow className="h-3.5 w-3.5 -rotate-45" />
                </a>
              </li>
            ))}
            <li>
              <a {...linkProps} className="inline-flex items-center gap-1.5 rounded-full bg-cream px-4 py-2 text-sm font-semibold text-chaap-red transition-colors hover:bg-chaap-red hover:text-cream">
                Order direct
                <Arrow className="h-3.5 w-3.5 -rotate-45" />
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 px-5 py-6 pb-[calc(1.5rem+env(safe-area-inset-bottom)+5rem)] lg:px-[6vw] lg:pb-6">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 text-xs text-cream/45 sm:flex-row sm:justify-between">
          <p>© {year} {BRAND.name} All rights reserved.</p>
          <p>
            Website by{" "}
            <a href="https://creocreators.in" target="_blank" rel="noopener" className="text-cream/70 hover:text-cream">
              Creo Creators
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
