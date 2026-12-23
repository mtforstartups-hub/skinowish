import Image from "next/image";
import Link from "next/link";
import { buildWhatsAppUrl, CLINIC } from "@/lib/clinic";
import { CONCERNS } from "@/lib/concerns";
import { TREATMENTS } from "@/lib/treatments";
import {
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
      <div className="container-wide py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & primary action */}
          <div className="space-y-6 lg:col-span-4">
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
            <p className="prose-measure text-[0.975rem] leading-relaxed text-surface/90">
              Consultation-first skincare, laser, hair, and wellness care in
              Meerut Cantt. Every plan begins with a thoughtful assessment by{" "}
              {CLINIC.practitioner}.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/book"
                className="inline-flex min-h-12 items-center justify-center rounded-md bg-surface px-6 py-3 font-semibold text-forest no-underline transition-colors hover:bg-ivory hover:underline hover:underline-offset-4"
              >
                Book a consultation
              </Link>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-surface/60 px-5 py-3 font-semibold text-surface underline underline-offset-4 hover:bg-surface/10"
              >
                <WhatsAppIcon className="h-4 w-4" />
                WhatsApp
              </a>
            </div>
            <div className="flex items-center gap-5 pt-2">
              <a
                href={CLINIC.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[0.95rem] font-medium text-surface underline underline-offset-4 hover:text-ivory"
              >
                <InstagramIcon className="h-4 w-4" />
                Instagram
              </a>
              <a
                href={CLINIC.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[0.95rem] font-medium text-surface underline underline-offset-4 hover:text-ivory"
              >
                <YouTubeIcon className="h-4 w-4" />
                YouTube
              </a>
            </div>
          </div>

          {/* Concerns */}
          <div className="lg:col-span-2">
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

          {/* Treatments */}
          <div className="lg:col-span-3">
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

          {/* Visit & Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-[1.125rem] font-normal tracking-wide text-surface">
              Visit &amp; Contact
            </h3>
            <div aria-hidden="true" className="my-3 h-px w-10 bg-gold" />
            <ul className="space-y-3.5 text-[0.95rem] text-surface/90">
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
                <div className="space-y-1">
                  <div>
                    <a
                      href={CLINIC.primaryPhoneHref}
                      className="text-surface underline underline-offset-4 hover:text-ivory"
                    >
                      {CLINIC.primaryPhoneDisplay}
                    </a>{" "}
                    <span className="text-[0.85rem] text-surface/80">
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
                    <span className="text-[0.85rem] text-surface/80">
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
        <div className="mt-14 flex flex-col gap-4 border-t border-gold/35 pt-8 text-[0.875rem] text-surface/85 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; 2026 {CLINIC.name} ({CLINIC.tagline}). All rights reserved.
          </p>
          <div className="flex flex-wrap gap-6">
            <Link
              href="/about"
              className="text-surface underline underline-offset-4 hover:text-ivory"
            >
              About the clinic
            </Link>
            <Link
              href="/treatments"
              className="text-surface underline underline-offset-4 hover:text-ivory"
            >
              All treatments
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
