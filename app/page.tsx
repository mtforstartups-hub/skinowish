import Image from "next/image";
import Link from "next/link";
import { AppointmentForm } from "@/components/AppointmentForm";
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
import { CONCERNS } from "@/lib/concerns";

export default function HomePage() {
  return (
    <>
      {/* 1. HERO SECTION — Full-bleed Ivory, expansive wide split */}
      <section className="w-full border-b border-gold/35 bg-ivory">
        <div className="container-wide py-12 sm:py-16 lg:py-20 xl:py-24">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
            {/* Copy + Actions (always above portrait on mobile) */}
            <div className="space-y-6 lg:col-span-6 xl:col-span-6">
              <p className="text-[0.8125rem] font-semibold uppercase tracking-[0.16em] text-crimson">
                Meerut Cantt &middot; Skin, Laser, Hair &amp; Wellness
              </p>
              <h1>
                Thoughtful aesthetic care, guided by Dr.&nbsp;Vanita&nbsp;Panwar
              </h1>
              <DecorativeRule />
              <p className="prose-measure text-[1.1rem] leading-relaxed text-slate">
                At Skin O&apos; Wish Aesthetic Clinic, every skin, laser, hair,
                and wellness plan begins with an honest one-to-one consultation
                and measured clinical care suited to your skin tone and daily
                routine.
              </p>
              <div className="flex flex-wrap items-center gap-5 pt-2">
                <Link href="/book" className="btn-primary">
                  Book a consultation
                </Link>
                <a
                  href="#treatments"
                  className="link-editorial inline-flex min-h-12 items-center gap-2 text-[1rem]"
                >
                  Explore treatments
                  <ArrowRightIcon className="h-4 w-4" />
                </a>
              </div>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-gold/40 pt-5 text-[0.95rem] text-forest">
                <span className="inline-flex items-center gap-2 font-medium">
                  <ClockIcon className="h-4 w-4 text-crimson" />
                  {CLINIC.hours}
                </span>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium underline decoration-gold underline-offset-4 hover:text-crimson"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  {CLINIC.primaryPhoneDisplay}
                </a>
              </div>
            </div>

            {/* Naturally lit hero portrait */}
            <div className="lg:col-span-6 xl:col-span-6">
              <div className="mx-auto max-w-[540px] lg:ml-auto lg:mr-0 lg:max-w-[580px]">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-md border border-gold/60 bg-surface p-2.5 sm:p-3.5">
                  <div className="relative h-full w-full overflow-hidden rounded-sm">
                    <Image
                      src="/images/stock/hero-portrait.webp"
                      alt="Naturally lit portrait showcasing calm, healthy glowing skin"
                      fill
                      priority
                      sizes="(max-width: 1023px) 100vw, 45vw"
                      className="object-cover object-top"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. BROWSE BY CONCERN — 6 concerns on Porcelain */}
      <section className="w-full bg-porcelain py-16 lg:py-24">
        <div className="container-wide">
          <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="space-y-3">
              <p className="text-[0.8rem] font-semibold uppercase tracking-[0.16em] text-crimson">
                Start With What Matters Most
              </p>
              <h2>Browse by concern</h2>
            </div>
            <Link
              href="/concerns"
              className="link-editorial inline-flex items-center gap-2 text-[1rem]"
            >
              View all 6 concerns
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {CONCERNS.map((concern, index) => (
              <article
                key={concern.slug}
                className="group flex flex-col overflow-hidden rounded-md border border-gold/40 bg-surface"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-ivory">
                  <Image
                    src={concern.image}
                    alt={concern.imageAlt}
                    fill
                    sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6 lg:p-7">
                  <p className="text-[0.8rem] font-semibold uppercase tracking-[0.14em] text-crimson">
                    0{index + 1} &middot; {concern.eyebrow}
                  </p>
                  <h3 className="mt-2 font-display text-[1.65rem] font-normal text-forest">
                    {concern.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-[1rem] leading-relaxed text-slate">
                    {concern.shortSummary}
                  </p>
                  <div className="mt-5 border-t border-gold/30 pt-4">
                    <Link
                      href={`/concerns/${concern.slug}`}
                      className="link-editorial inline-flex items-center gap-2 text-[0.95rem]"
                    >
                      Explore {concern.title}
                      <ArrowRightIcon className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. TREATMENT DIRECTORY — Filterable 10 treatments */}
      <section
        id="treatments"
        className="w-full border-y border-gold/35 bg-ivory py-16 lg:py-24"
      >
        <div className="container-wide">
          <TreatmentDirectory />
        </div>
      </section>

      {/* 4. MEET DR. VANITA PANWAR — Unfiltered real portrait, solid surfaces */}
      <section className="w-full bg-porcelain py-16 lg:py-24">
        <div className="container-editorial">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-md border border-gold/60 bg-ivory p-2.5 sm:p-3.5">
                <div className="relative aspect-square w-full overflow-hidden rounded-sm">
                  <Image
                    src="/images/dr-vanita-panwar.jpg"
                    alt="Dr. Vanita Panwar at Skin O' Wish Aesthetic Clinic in Meerut Cantt"
                    fill
                    sizes="(max-width: 1023px) 100vw, 40vw"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-6 lg:col-span-7">
              <p className="text-[0.8rem] font-semibold uppercase tracking-[0.16em] text-crimson">
                Meet the Clinician
              </p>
              <h2>Dr. Vanita Panwar</h2>
              <DecorativeRule />
              <p className="prose-measure text-[1.0625rem] leading-relaxed text-slate">
                At Skin O&apos; Wish Aesthetic Clinic, every visit begins with
                unhurried listening. Rather than rushing into trends or generic
                packages, Dr. Vanita Panwar focuses on understanding your skin
                history, lifestyle, comfort with downtime, and long-term goals.
              </p>
              <p className="prose-measure text-[1.0625rem] leading-relaxed text-slate">
                Whether you are visiting for persistent acne marks, stubborn
                pigmentation, laser hair care, hair restoration planning, or
                wellness support, options and realistic expectations are laid
                out clearly before any treatment begins.
              </p>
              <div className="flex flex-wrap items-center gap-5 pt-2">
                <Link href="/about" className="btn-outline">
                  Read about our clinic
                </Link>
                <Link
                  href="/book"
                  className="link-editorial inline-flex items-center gap-2 text-[1rem]"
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
      <section className="w-full border-y border-gold/35 bg-ivory py-16 lg:py-20">
        <div className="container-wide space-y-8">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="space-y-2">
              <p className="text-[0.8rem] font-semibold uppercase tracking-[0.16em] text-crimson">
                Inside Skin O&apos; Wish
              </p>
              <h2>A calm, hygienic space in Meerut Cantt</h2>
            </div>
            <p className="prose-measure text-[1rem] text-slate">
              Conveniently located on Sardhana Rd, near St Francis&apos; Convent
              School, Kanker Khera. Open all seven days from 10:00 AM to 8:00
              PM.
            </p>
          </div>
          <div className="overflow-hidden rounded-md border border-gold/55 bg-surface p-2 sm:p-3">
            <div className="relative aspect-[1728/778] w-full overflow-hidden rounded-sm">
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

      {/* 6. CONSULTATION JOURNEY — 3 clear steps */}
      <section className="w-full bg-porcelain py-16 lg:py-24">
        <div className="container-wide">
          <div className="mb-12 max-w-[65ch] space-y-3">
            <p className="text-[0.8rem] font-semibold uppercase tracking-[0.16em] text-crimson">
              Your Visit
            </p>
            <h2>What to expect at your consultation</h2>
          </div>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-3 lg:gap-9">
            {[
              {
                step: "01",
                title: "One-to-one clinical assessment",
                description:
                  "Share your goals, current skincare routine, and health history so we can examine your skin, scalp, or wellness needs carefully.",
              },
              {
                step: "02",
                title: "Individualised care plan",
                description:
                  "We outline suitable clinic options, expected recovery windows, and practical home-care steps clearly—with zero pressure to decide on the spot.",
              },
              {
                step: "03",
                title: "Guided care & follow-up",
                description:
                  "Every session is accompanied by clear aftercare advice and sun-protection guidance, with thoughtful follow-ups to monitor progress.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="flex flex-col rounded-md border border-gold/45 bg-surface p-7 lg:p-8"
              >
                <span className="font-display text-[2.25rem] leading-none text-crimson">
                  {item.step}
                </span>
                <div aria-hidden="true" className="my-4 h-px w-12 bg-gold" />
                <h3 className="text-[1.25rem] font-semibold text-forest">
                  {item.title}
                </h3>
                <p className="mt-3 text-[1rem] leading-relaxed text-slate">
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
        className="w-full border-t border-gold/35 bg-ivory py-16 lg:py-24"
      >
        <div className="container-wide">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left: Exterior photo + verified contact details */}
            <div className="space-y-8 lg:col-span-6">
              <div className="space-y-3">
                <p className="text-[0.8rem] font-semibold uppercase tracking-[0.16em] text-crimson">
                  Visit Our Clinic
                </p>
                <h2>Book your visit in Meerut Cantt</h2>
                <p className="prose-measure text-[1.0625rem] text-slate">
                  Reach us directly by phone or WhatsApp, or prepare your
                  consultation details using the form alongside.
                </p>
              </div>

              <div className="overflow-hidden rounded-md border border-gold/55 bg-surface p-2">
                <div className="relative aspect-[1728/778] w-full overflow-hidden rounded-sm">
                  <Image
                    src="/images/clinic-exterior.avif"
                    alt="Exterior view of Skin O' Wish Aesthetic Clinic on Sardhana Rd, Meerut Cantt"
                    fill
                    sizes="(max-width: 1023px) 100vw, 48vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <dl className="space-y-4 rounded-md border border-gold/45 bg-surface p-6 text-[1rem]">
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
                        className="link-editorial mt-1 inline-block text-[0.95rem]"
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
                    <dt className="font-semibold text-forest">Phone &amp; WhatsApp</dt>
                    <dd className="mt-1 flex flex-wrap gap-x-5 gap-y-2">
                      <a
                        href={CLINIC.primaryPhoneHref}
                        className="link-editorial text-[0.95rem]"
                      >
                        {CLINIC.primaryPhoneDisplay} (WhatsApp / Call)
                      </a>
                      <a
                        href={CLINIC.alternatePhoneHref}
                        className="link-editorial text-[0.95rem]"
                      >
                        {CLINIC.alternatePhoneDisplay} (Alternate)
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-gold/25 pt-4">
                  <MailIcon className="mt-1 h-5 w-5 shrink-0 text-crimson" />
                  <div>
                    <dt className="font-semibold text-forest">Email &amp; Social</dt>
                    <dd className="mt-1 flex flex-wrap items-center gap-x-5 gap-y-2">
                      <a
                        href={CLINIC.emailHref}
                        className="link-editorial text-[0.95rem]"
                      >
                        {CLINIC.email}
                      </a>
                      <a
                        href={CLINIC.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-editorial inline-flex items-center gap-1.5 text-[0.95rem]"
                      >
                        <InstagramIcon className="h-4 w-4" />
                        {CLINIC.instagramHandle}
                      </a>
                      <a
                        href={CLINIC.youtube}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-editorial inline-flex items-center gap-1.5 text-[0.95rem]"
                      >
                        <YouTubeIcon className="h-4 w-4" />
                        YouTube
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            {/* Right: Appointment Form */}
            <div className="lg:col-span-6">
              <AppointmentForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
