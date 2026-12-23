import Image from "next/image";
import Link from "next/link";
import { AppointmentForm } from "@/components/AppointmentForm";
import { ConcernCarousel } from "@/components/ConcernCarousel";
import { DecorativeRule } from "@/components/DecorativeRule";
import {
  ArrowRightIcon,
  ClockIcon,
  InstagramIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  WhatsAppIcon,
  YouTubeIcon,
} from "@/components/Icons";
import { TreatmentDirectory } from "@/components/TreatmentDirectory";
import { buildWhatsAppUrl, CLINIC } from "@/lib/clinic";

export default function HomePage() {
  return (
    <>
      {/* 1. HERO SECTION — Centered on mobile, asymmetric split on desktop */}
      <section className="w-full border-b border-gold/35 bg-ivory">
        <div className="container-wide py-8 sm:py-14 lg:py-20 xl:py-24">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12 xl:gap-16">
            {/* Copy + Actions (centered on mobile/tablet, left-aligned on desktop) */}
            <div className="flex flex-col items-center space-y-4 text-center sm:space-y-6 lg:col-span-6 lg:items-start lg:text-left">
              <p className="text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-crimson sm:text-[0.8125rem] sm:tracking-[0.16em]">
                Meerut Cantt &middot; Skin, Laser, Hair &amp; Wellness
              </p>
              <h1>
                Thoughtful aesthetic care, guided by Dr.&nbsp;Vanita Panwar
              </h1>
              <DecorativeRule centeredOnMobile />
              <p className="prose-measure mx-auto text-[0.975rem] leading-relaxed text-slate sm:text-[1.1rem] lg:mx-0">
                At Skin O&apos; Wish Aesthetic Clinic, every skin, laser, hair,
                and wellness plan begins with an honest one-to-one consultation
                and measured clinical care suited to your skin tone and daily
                routine.
              </p>
              <div className="flex w-full max-w-[320px] flex-col gap-2.5 pt-1 sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-5 sm:pt-2 lg:justify-start">
                <Link href="/book" className="btn-primary w-full sm:w-auto">
                  Book a consultation
                </Link>
                <a
                  href="#treatments"
                  className="link-editorial inline-flex min-h-11 w-full items-center justify-center gap-2 text-[0.975rem] sm:min-h-12 sm:w-auto sm:text-[1rem]"
                >
                  Explore treatments
                  <ArrowRightIcon className="h-4 w-4" />
                </a>
              </div>
              <div className="flex flex-col items-center gap-1.5 border-t border-gold/40 pt-4 text-[0.875rem] text-forest sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-6 sm:pt-5 sm:text-[0.95rem] lg:justify-start">
                <span className="inline-flex items-center gap-2 font-medium">
                  <ClockIcon className="h-4 w-4 shrink-0 text-crimson" />
                  {CLINIC.hours}
                </span>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium underline decoration-gold underline-offset-4 hover:text-crimson"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  {CLINIC.primaryPhoneDisplay}
                </a>
              </div>
            </div>

            {/* Naturally lit hero portrait */}
            <div className="lg:col-span-6">
              <div className="mx-auto max-w-[340px] sm:max-w-[440px] lg:ml-auto lg:mr-0 lg:max-w-[580px]">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-md border border-gold/60 bg-surface p-2 sm:aspect-square sm:p-3.5 lg:aspect-[4/5]">
                  <div className="relative h-full w-full overflow-hidden rounded-sm">
                    <Image
                      src="/images/stock/hero-portrait.webp"
                      alt="Naturally lit portrait showcasing calm, healthy glowing skin"
                      fill
                      priority
                      sizes="(max-width: 639px) 340px, (max-width: 1023px) 440px, 45vw"
                      className="object-cover object-[50%_20%]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. BROWSE BY CONCERN — Spacious swipe carousel on mobile, grid on md+ */}
      <section className="w-full bg-porcelain py-10 sm:py-16 lg:py-24">
        <div className="container-wide">
          <div className="mb-6 flex flex-col items-center justify-between gap-3 text-center sm:mb-12 lg:flex-row lg:items-end lg:gap-6 lg:text-left">
            <div className="space-y-2 sm:space-y-3">
              <p className="text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-crimson sm:text-[0.8rem] sm:tracking-[0.16em]">
                Start With What Matters Most
              </p>
              <h2>Browse by concern</h2>
            </div>
            <Link
              href="/concerns"
              className="link-editorial inline-flex items-center gap-2 text-[0.95rem] sm:text-[1rem]"
            >
              View all 6 concerns
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>

          <ConcernCarousel />
        </div>
      </section>

      {/* 3. TREATMENT DIRECTORY — Filter chips + swipe carousel on mobile, grid on md+ */}
      <section
        id="treatments"
        className="w-full border-y border-gold/35 bg-ivory py-10 sm:py-16 lg:py-24"
      >
        <div className="container-wide">
          <TreatmentDirectory mobileCarousel />
        </div>
      </section>

      {/* 4. MEET DR. VANITA PANWAR — Centered on mobile, split on lg+ */}
      <section className="w-full bg-porcelain py-10 sm:py-16 lg:py-24">
        <div className="container-editorial">
          <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <div className="mx-auto max-w-[240px] overflow-hidden rounded-md border border-gold/60 bg-ivory p-2 sm:max-w-[340px] sm:p-3.5 lg:max-w-none">
                <div className="relative aspect-square w-full overflow-hidden rounded-sm">
                  <Image
                    src="/images/dr-vanita-panwar.jpg"
                    alt="Dr. Vanita Panwar at Skin O' Wish Aesthetic Clinic in Meerut Cantt"
                    fill
                    sizes="(max-width: 639px) 240px, (max-width: 1023px) 340px, 40vw"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-col items-center space-y-4 text-center sm:space-y-6 lg:col-span-7 lg:items-start lg:text-left">
              <p className="text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-crimson sm:text-[0.8rem] sm:tracking-[0.16em]">
                Meet the Clinician
              </p>
              <h2>Dr. Vanita Panwar</h2>
              <DecorativeRule centeredOnMobile />
              <p className="prose-measure mx-auto text-[0.975rem] leading-relaxed text-slate sm:text-[1.0625rem] lg:mx-0">
                At Skin O&apos; Wish Aesthetic Clinic, every visit begins with
                unhurried listening. Rather than rushing into trends or generic
                packages, Dr. Vanita Panwar focuses on understanding your skin
                history, lifestyle, comfort with downtime, and long-term goals.
              </p>
              <p className="prose-measure mx-auto text-[0.975rem] leading-relaxed text-slate sm:text-[1.0625rem] lg:mx-0">
                Whether you are visiting for persistent acne marks, stubborn
                pigmentation, laser hair care, hair restoration planning, or
                wellness support, options and realistic expectations are laid
                out clearly before any treatment begins.
              </p>
              <div className="flex w-full max-w-[320px] flex-col gap-2.5 pt-1 sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-5 sm:pt-2 lg:justify-start">
                <Link href="/about" className="btn-outline w-full sm:w-auto">
                  Read about our clinic
                </Link>
                <Link
                  href="/book"
                  className="link-editorial inline-flex min-h-11 items-center justify-center gap-2 text-[0.975rem] sm:text-[1rem]"
                >
                  Schedule a visit
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. PANORAMIC CLINIC INTERIOR SHOWCASE */}
      <section className="w-full border-y border-gold/35 bg-ivory py-10 sm:py-16 lg:py-20">
        <div className="container-wide space-y-5 sm:space-y-8">
          <div className="flex flex-col items-center justify-between gap-2.5 text-center lg:flex-row lg:items-end lg:gap-4 lg:text-left">
            <div className="space-y-1.5 sm:space-y-2">
              <p className="text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-crimson sm:text-[0.8rem] sm:tracking-[0.16em]">
                Inside Skin O&apos; Wish
              </p>
              <h2>A calm, hygienic space in Meerut Cantt</h2>
            </div>
            <p className="prose-measure text-[0.95rem] text-slate sm:text-[1rem]">
              Located on Sardhana Rd, near St Francis&apos; Convent School,
              Kanker Khera. Open all days, 10:00 AM – 8:00 PM.
            </p>
          </div>
          <div className="overflow-hidden rounded-md border border-gold/55 bg-surface p-1.5 sm:p-3">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm sm:aspect-[16/9] lg:aspect-[1728/778]">
              <Image
                src="/images/clinic-interior.avif"
                alt="Interior view of Skin O' Wish Aesthetic Clinic in Meerut Cantt"
                fill
                sizes="(max-width: 1520px) 100vw, 1520px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. CONSULTATION JOURNEY — Compact 3-step cards */}
      <section className="w-full bg-porcelain py-10 sm:py-16 lg:py-24">
        <div className="container-wide">
          <div className="mx-auto mb-6 max-w-[65ch] space-y-2 text-center sm:mb-12 sm:space-y-3 lg:mx-0 lg:text-left">
            <p className="text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-crimson sm:text-[0.8rem] sm:tracking-[0.16em]">
              Your Visit
            </p>
            <h2>What to expect at your consultation</h2>
          </div>

          <div className="grid grid-cols-1 gap-3.5 md:grid-cols-3 md:gap-7 lg:gap-9">
            {[
              {
                step: "01",
                title: "One-to-one clinical assessment",
                description:
                  "Share your goals, current routine, and health history so we can examine your skin, scalp, or wellness needs carefully.",
              },
              {
                step: "02",
                title: "Individualised care plan",
                description:
                  "We outline suitable clinic options, expected recovery windows, and practical home care clearly—with zero pressure.",
              },
              {
                step: "03",
                title: "Guided care & follow-up",
                description:
                  "Every session includes clear aftercare and sun-protection guidance, with thoughtful follow-ups to monitor progress.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="flex flex-col rounded-md border border-gold/45 bg-surface p-4 sm:p-7 lg:p-8"
              >
                <div className="flex items-baseline gap-3 md:block">
                  <span className="font-display text-[1.65rem] leading-none text-crimson md:text-[2.25rem]">
                    {item.step}
                  </span>
                  <div
                    aria-hidden="true"
                    className="my-4 hidden h-px w-12 bg-gold md:block"
                  />
                  <h3 className="text-[1.1rem] font-semibold text-forest md:text-[1.25rem]">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-slate md:mt-3 md:text-[1rem]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. APPOINTMENT FORM & MEERUT CLINIC LOCATION */}
      <section
        id="book"
        className="w-full border-t border-gold/35 bg-ivory py-10 sm:py-16 lg:py-24"
      >
        <div className="container-wide">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-14">
            {/* Appointment Form comes FIRST on mobile for faster booking */}
            <div className="order-1 lg:order-2 lg:col-span-6">
              <AppointmentForm />
            </div>

            {/* Exterior photo + verified contact details */}
            <div className="order-2 space-y-5 sm:space-y-8 lg:order-1 lg:col-span-6">
              <div className="space-y-2 text-center sm:space-y-3 lg:text-left">
                <p className="text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-crimson sm:text-[0.8rem] sm:tracking-[0.16em]">
                  Visit Our Clinic
                </p>
                <h2>Find us in Meerut Cantt</h2>
                <p className="prose-measure mx-auto text-[0.975rem] text-slate sm:text-[1.0625rem] lg:mx-0">
                  Reach us directly by phone or WhatsApp, or visit us on
                  Sardhana Rd any day between 10:00 AM and 8:00 PM.
                </p>
              </div>

              <div className="overflow-hidden rounded-md border border-gold/55 bg-surface p-1.5 sm:p-2">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm sm:aspect-[16/9] lg:aspect-[1728/778]">
                  <Image
                    src="/images/clinic-exterior.avif"
                    alt="Exterior view of Skin O' Wish Aesthetic Clinic on Sardhana Rd, Meerut Cantt"
                    fill
                    sizes="(max-width: 1023px) 100vw, 48vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <dl className="space-y-4 rounded-md border border-gold/45 bg-surface p-5 text-[0.95rem] sm:p-6 sm:text-[1rem]">
                <div className="flex items-start gap-3">
                  <MapPinIcon className="mt-1 h-5 w-5 shrink-0 text-crimson" />
                  <div>
                    <dt className="font-semibold text-forest">Address</dt>
                    <dd className="mt-0.5 text-slate">
                      {CLINIC.address}
                      <br />
                      <a
                        href={CLINIC.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-editorial mt-1.5 inline-block text-[0.95rem]"
                      >
                        Open in Google Maps
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-gold/25 pt-4">
                  <ClockIcon className="mt-1 h-5 w-5 shrink-0 text-crimson" />
                  <div>
                    <dt className="font-semibold text-forest">Clinic hours</dt>
                    <dd className="mt-0.5 text-slate">{CLINIC.hours}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-gold/25 pt-4">
                  <PhoneIcon className="mt-1 h-5 w-5 shrink-0 text-crimson" />
                  <div>
                    <dt className="font-semibold text-forest">
                      Phone &amp; WhatsApp
                    </dt>
                    <dd className="mt-1 flex flex-col gap-1.5 sm:flex-row sm:flex-wrap sm:gap-x-5 sm:gap-y-2">
                      <a
                        href={CLINIC.primaryPhoneHref}
                        className="link-editorial inline-flex min-h-9 items-center text-[0.95rem] sm:min-h-0"
                      >
                        {CLINIC.primaryPhoneDisplay} (WhatsApp / Call)
                      </a>
                      <a
                        href={CLINIC.alternatePhoneHref}
                        className="link-editorial inline-flex min-h-9 items-center text-[0.95rem] sm:min-h-0"
                      >
                        {CLINIC.alternatePhoneDisplay} (Alternate)
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-gold/25 pt-4">
                  <MailIcon className="mt-1 h-5 w-5 shrink-0 text-crimson" />
                  <div>
                    <dt className="font-semibold text-forest">
                      Email &amp; Social
                    </dt>
                    <dd className="mt-1 flex flex-col gap-1.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-5 sm:gap-y-2">
                      <a
                        href={CLINIC.emailHref}
                        className="link-editorial inline-flex min-h-9 items-center text-[0.95rem] sm:min-h-0"
                      >
                        {CLINIC.email}
                      </a>
                      <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                        <a
                          href={CLINIC.instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link-editorial inline-flex min-h-9 items-center gap-1.5 text-[0.95rem] sm:min-h-0"
                        >
                          <InstagramIcon className="h-4 w-4" />
                          {CLINIC.instagramHandle}
                        </a>
                        <a
                          href={CLINIC.youtube}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link-editorial inline-flex min-h-9 items-center gap-1.5 text-[0.95rem] sm:min-h-0"
                        >
                          <YouTubeIcon className="h-4 w-4" />
                          YouTube
                        </a>
                      </div>
                    </dd>
                  </div>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
