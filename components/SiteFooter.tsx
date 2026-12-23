import Image from "next/image";
import Link from "next/link";
import { buildWhatsAppUrl, CLINIC } from "@/lib/clinic";
import { CONCERNS } from "@/lib/concerns";
import { TREATMENTS } from "@/lib/treatments";
import {
  ChevronDownIcon,
  ClockIcon,
  InstagramIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  WhatsAppIcon,
  YouTubeIcon,
} from "./Icons";

export function SiteFooter() {
  return (
    <footer className="footer-surface w-full bg-forest text-surface">
      <div className="container-wide pt-12 pb-28 sm:pt-16 lg:py-20">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-12 lg:grid-cols-12">
          {/* Brand & primary action */}
          <div className="flex flex-col items-center space-y-5 text-center md:items-start md:text-left lg:col-span-4">
            <Link
              href="/"
              className="inline-block"
              aria-label="Skin O' Wish Aesthetic Clinic home"
            >
              <Image
                src="/images/skinowish-logo.png"
                alt="Skin O' Wish By Dr. Vanita Panwar"
                width={240}
                height={169}
                className="h-20 w-auto object-contain sm:h-24"
              />
            </Link>
            <p className="prose-measure mx-auto text-[0.95rem] leading-relaxed text-surface/90 sm:text-[0.975rem] md:mx-0">
              Consultation-first skincare, laser, hair, and wellness care in
              Meerut Cantt. Every plan begins with a thoughtful assessment by{" "}
              {CLINIC.practitioner}.
            </p>
            <div className="w-full space-y-2.5 pt-1 sm:flex sm:w-auto sm:flex-wrap sm:items-center sm:gap-3 sm:space-y-0">
              <Link
                href="/book"
                className="inline-flex min-h-12 w-full items-center justify-center rounded-md bg-surface px-6 py-3 font-semibold text-forest no-underline transition-colors hover:bg-ivory hover:underline hover:underline-offset-4 sm:w-auto"
              >
                Book a consultation
              </Link>
              <div className="grid grid-cols-2 gap-2.5 sm:inline-flex">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-surface/55 px-4 py-2.5 text-[0.925rem] font-semibold text-surface underline underline-offset-4 hover:bg-surface/10 sm:min-h-12 sm:px-5 sm:text-[1rem]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  WhatsApp
                </a>
                <a
                  href={CLINIC.primaryPhoneHref}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-surface/55 px-4 py-2.5 text-[0.925rem] font-semibold text-surface underline underline-offset-4 hover:bg-surface/10 sm:hidden"
                >
                  <PhoneIcon className="h-4 w-4" />
                  Call clinic
                </a>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1 md:justify-start">
              <a
                href={CLINIC.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-2 rounded-md border border-gold/45 px-3.5 py-1.5 text-[0.9rem] font-medium text-surface underline underline-offset-4 hover:bg-surface/10"
              >
                <InstagramIcon className="h-4 w-4 text-gold" />
                Instagram
              </a>
              <a
                href={CLINIC.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-2 rounded-md border border-gold/45 px-3.5 py-1.5 text-[0.9rem] font-medium text-surface underline underline-offset-4 hover:bg-surface/10"
              >
                <YouTubeIcon className="h-4 w-4 text-gold" />
                YouTube
              </a>
            </div>
          </div>

          {/* Mobile collapsible Concerns & Treatments accordions */}
          <div className="border-y border-gold/35 md:hidden">
            <details className="sow-footer-group py-1">
              <summary className="flex min-h-12 cursor-pointer items-center justify-between py-2 font-display text-[1.2rem] font-normal tracking-wide text-surface">
                <span>Concerns ({CONCERNS.length})</span>
                <ChevronDownIcon className="sow-footer-chevron h-5 w-5 text-gold transition-transform duration-200" />
              </summary>
              <ul className="grid grid-cols-2 gap-x-3 gap-y-2.5 pb-4 text-[0.9rem]">
                {CONCERNS.map((concern) => (
                  <li key={concern.slug}>
                    <Link
                      href={`/concerns/${concern.slug}`}
                      className="text-surface/90 underline underline-offset-4 hover:text-ivory"
                    >
                      {concern.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </details>

            <details className="sow-footer-group border-t border-gold/25 py-1">
              <summary className="flex min-h-12 cursor-pointer items-center justify-between py-2 font-display text-[1.2rem] font-normal tracking-wide text-surface">
                <span>Treatments ({TREATMENTS.length})</span>
                <ChevronDownIcon className="sow-footer-chevron h-5 w-5 text-gold transition-transform duration-200" />
              </summary>
              <ul className="grid grid-cols-2 gap-x-3 gap-y-2.5 pb-4 text-[0.9rem]">
                {TREATMENTS.map((treatment) => (
                  <li key={treatment.slug}>
                    <Link
                      href={`/treatments/${treatment.slug}`}
                      className="text-surface/90 underline underline-offset-4 hover:text-ivory"
                    >
                      {treatment.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
          </div>

          {/* Desktop Concerns */}
          <div className="hidden md:block lg:col-span-2">
            <h3 className="font-display text-[1.125rem] font-normal tracking-wide text-surface">
              Concerns
            </h3>
            <div aria-hidden="true" className="my-3 h-px w-10 bg-gold" />
            <ul className="space-y-2.5 text-[0.95rem]">
              {CONCERNS.map((concern) => (
                <li key={concern.slug}>
                  <Link
                    href={`/concerns/${concern.slug}`}
                    className="text-surface/90 underline underline-offset-4 hover:text-ivory"
                  >
                    {concern.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Desktop Treatments */}
          <div className="hidden md:block lg:col-span-3">
            <h3 className="font-display text-[1.125rem] font-normal tracking-wide text-surface">
              Treatments
            </h3>
            <div aria-hidden="true" className="my-3 h-px w-10 bg-gold" />
            <ul className="grid grid-cols-1 gap-x-4 gap-y-2.5 text-[0.95rem] sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {TREATMENTS.map((treatment) => (
                <li key={treatment.slug}>
                  <Link
                    href={`/treatments/${treatment.slug}`}
                    className="text-surface/90 underline underline-offset-4 hover:text-ivory"
                  >
                    {treatment.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Visit & Contact — inset deep-green card on mobile */}
          <div className="rounded-md border border-gold/35 bg-[#1C322B] p-5 md:border-0 md:bg-transparent md:p-0 lg:col-span-3">
            <h3 className="font-display text-[1.175rem] font-normal tracking-wide text-surface sm:text-[1.125rem]">
              Visit &amp; Contact
            </h3>
            <div aria-hidden="true" className="my-3 h-px w-10 bg-gold" />
            <ul className="space-y-3.5 text-[0.925rem] text-surface/90 sm:text-[0.95rem]">
              <li className="flex items-start gap-2.5">
                <MapPinIcon className="mt-1 h-4 w-4 shrink-0 text-gold" />
                <span>
                  {CLINIC.address}
                  <br />
                  <a
                    href={CLINIC.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block text-surface underline underline-offset-4 hover:text-ivory"
                  >
                    Get directions on Google Maps
                  </a>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <ClockIcon className="mt-1 h-4 w-4 shrink-0 text-gold" />
                <span>{CLINIC.hours}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <PhoneIcon className="mt-1 h-4 w-4 shrink-0 text-gold" />
                <div className="space-y-1.5">
                  <div>
                    <a
                      href={CLINIC.primaryPhoneHref}
                      className="text-surface underline underline-offset-4 hover:text-ivory"
                    >
                      {CLINIC.primaryPhoneDisplay}
                    </a>{" "}
                    <span className="text-[0.825rem] text-surface/80">
                      (Call / WhatsApp)
                    </span>
                  </div>
                  <div>
                    <a
                      href={CLINIC.alternatePhoneHref}
                      className="text-surface underline underline-offset-4 hover:text-ivory"
                    >
                      {CLINIC.alternatePhoneDisplay}
                    </a>{" "}
                    <span className="text-[0.825rem] text-surface/80">
                      (Alternate)
                    </span>
                  </div>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <MailIcon className="h-4 w-4 shrink-0 text-gold" />
                <a
                  href={CLINIC.emailHref}
                  className="text-surface underline underline-offset-4 hover:text-ivory"
                >
                  {CLINIC.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col gap-4 border-t border-gold/35 pt-6 text-[0.85rem] text-surface/85 sm:mt-14 sm:flex-row sm:items-center sm:justify-between sm:pt-8 sm:text-[0.875rem]">
          <p>
            &copy; 2026 {CLINIC.name} ({CLINIC.tagline}). All rights reserved.
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link
              href="/about"
              className="text-surface underline underline-offset-4 hover:text-ivory"
            >
              About
            </Link>
            <Link
              href="/treatments"
              className="text-surface underline underline-offset-4 hover:text-ivory"
            >
              Treatments
            </Link>
            <Link
              href="/concerns"
              className="text-surface underline underline-offset-4 hover:text-ivory"
            >
              Concerns
            </Link>
            <Link
              href="/contact"
              className="text-surface underline underline-offset-4 hover:text-ivory"
            >
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
