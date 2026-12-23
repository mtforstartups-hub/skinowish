import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { DecorativeRule } from "@/components/DecorativeRule";
import { CheckIcon, WhatsAppIcon } from "@/components/Icons";
import { buildWhatsAppUrl, CLINIC } from "@/lib/clinic";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Skin O' Wish Aesthetic Clinic and Dr. Vanita Panwar in Meerut Cantt — our consultation-first skincare, laser, hair, and wellness philosophy.",
};

export default function AboutPage() {
  return (
    <>
      <section className="w-full border-b border-gold/35 bg-ivory py-8 sm:py-12 lg:py-20">
        <div className="container-editorial">
          <nav
            aria-label="Breadcrumb"
            className="mb-5 text-[0.875rem] text-slate sm:mb-8 sm:text-[0.9rem]"
          >
            <Link href="/" className="link-editorial">
              Home
            </Link>{" "}
            <span aria-hidden="true">/</span> About
          </nav>

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-14">
            <div className="space-y-4 sm:space-y-5 lg:col-span-7">
              <p className="text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-crimson sm:text-[0.8rem] sm:tracking-[0.16em]">
                About Skin O&apos; Wish
              </p>
              <h1>Calm, consultation-first aesthetic care in Meerut Cantt</h1>
              <DecorativeRule />
              <p className="prose-measure text-[1rem] leading-relaxed text-slate sm:text-[1.075rem]">
                Led by {CLINIC.practitioner}, Skin O&apos; Wish Aesthetic Clinic
                provides skin, laser, hair, and wellness care built around
                listening carefully, assessing thoroughly, and recommending only
                what fits your goals and comfort.
              </p>
              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:pt-2">
                <Link href="/book" className="btn-primary w-full sm:w-auto">
                  Book a consultation
                </Link>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline w-full sm:w-auto"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  WhatsApp clinic
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="mx-auto max-w-[290px] overflow-hidden rounded-md border border-gold/60 bg-surface p-2 sm:max-w-[380px] sm:p-3 lg:max-w-none">
                <div className="relative aspect-square w-full overflow-hidden rounded-sm">
                  <Image
                    src="/images/dr-vanita-panwar.jpg"
                    alt="Dr. Vanita Panwar seated at Skin O' Wish Aesthetic Clinic"
                    fill
                    priority
                    sizes="(max-width: 639px) 290px, (max-width: 1023px) 380px, 40vw"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy & Standards */}
      <section className="w-full bg-porcelain py-10 sm:py-14 lg:py-20">
        <div className="container-editorial grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <h2>Our approach to patient care</h2>
            <p className="prose-measure text-[1.0625rem] leading-relaxed text-slate">
              Good aesthetic care should feel unhurried, respectful, and easy to
              understand. We take time during every first visit to discuss what
              has worked for you in the past, examine skin or scalp condition
              closely, and explain realistic timelines and aftercare without
              exaggerated promises.
            </p>
            <p className="prose-measure text-[1.0625rem] leading-relaxed text-slate">
              From gentle medi facials and barrier-friendly peels to laser
              procedures, injectables, hair restoration consultations, and
              guided wellness plans, safety and daily sun protection guide every
              recommendation.
            </p>
          </div>

          <div className="rounded-md border border-gold/45 bg-ivory p-7 lg:col-span-5">
            <p className="text-[0.8rem] font-semibold uppercase tracking-[0.16em] text-crimson">
              What Guides Every Visit
            </p>
            <ul className="mt-5 space-y-4">
              {[
                "Honest skin, scalp & wellness assessment before recommending any procedure",
                "Measured protocols respectful of Indian skin tones and sensitivity",
                "Clean, hygienic clinical setting on Sardhana Rd, Kanker Khera",
                "Clear explanation of downtime, aftercare & follow-up expectations",
              ].map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-[0.975rem] text-forest"
                >
                  <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-forest" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Clinic Gallery */}
      <section className="w-full border-t border-gold/35 bg-ivory py-10 sm:py-14 lg:py-20">
        <div className="container-wide space-y-8 sm:space-y-10">
          <div className="space-y-2">
            <p className="text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-crimson sm:text-[0.8rem] sm:tracking-[0.16em]">
              Visit Skin O&apos; Wish
            </p>
            <h2>Inside &amp; outside our Meerut clinic</h2>
            <p className="prose-measure text-[0.975rem] text-slate sm:text-[1rem]">
              {CLINIC.address} &middot; {CLINIC.hours}.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:gap-7 lg:grid-cols-2">
            <figure className="overflow-hidden rounded-md border border-gold/55 bg-surface p-1.5 sm:p-2.5">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm sm:aspect-[16/9] lg:aspect-[1728/778]">
                <Image
                  src="/images/clinic-interior.avif"
                  alt="Interior of Skin O' Wish Aesthetic Clinic"
                  fill
                  sizes="(max-width: 1023px) 100vw, 48vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="px-2 pt-3 pb-1 text-[0.925rem] text-slate">
                Clinic interior — calm consultation &amp; treatment environment.
              </figcaption>
            </figure>

            <figure className="overflow-hidden rounded-md border border-gold/55 bg-surface p-1.5 sm:p-2.5">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm sm:aspect-[16/9] lg:aspect-[1728/778]">
                <Image
                  src="/images/clinic-exterior.avif"
                  alt="Exterior frontage of Skin O' Wish Aesthetic Clinic on Sardhana Rd, Meerut Cantt"
                  fill
                  sizes="(max-width: 1023px) 100vw, 48vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="px-2 pt-3 pb-1 text-[0.925rem] text-slate">
                Clinic exterior — {CLINIC.landmark}.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
    </>
  );
}
