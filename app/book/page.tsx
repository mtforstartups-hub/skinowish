import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { AppointmentForm } from "@/components/AppointmentForm";
import { DecorativeRule } from "@/components/DecorativeRule";
import {
  ClockIcon,
  MapPinIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "@/components/Icons";
import { buildWhatsAppUrl, CLINIC } from "@/lib/clinic";

export const metadata: Metadata = {
  title: "Book a Consultation",
  description:
    "Request a consultation at Skin O' Wish Aesthetic Clinic in Meerut Cantt. Open 10:00 AM – 8:00 PM all days. Book via WhatsApp (+91 96349 47666), phone, or our request form.",
};

async function PreselectedBookingForm({
  searchParams,
}: {
  searchParams: Promise<{ treatment?: string; concern?: string }>;
}) {
  const { treatment, concern } = await searchParams;
  return <AppointmentForm initialSelection={treatment ?? concern} />;
}

export default function BookPage({
  searchParams,
}: {
  searchParams: Promise<{ treatment?: string; concern?: string }>;
}) {
  return (
    <>
      <section className="w-full border-b border-gold/35 bg-ivory py-8 sm:py-12 lg:py-16">
        <div className="container-editorial space-y-4">
          <nav aria-label="Breadcrumb" className="text-[0.875rem] text-slate sm:text-[0.9rem]">
            <Link href="/" className="link-editorial">
              Home
            </Link>{" "}
            <span aria-hidden="true">/</span> Book a Consultation
          </nav>
          <p className="text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-crimson sm:text-[0.8rem] sm:tracking-[0.16em]">
            Appointments &middot; Meerut Cantt
          </p>
          <h1>Book a consultation</h1>
          <DecorativeRule />
          <p className="prose-measure text-[1rem] text-slate sm:text-[1.0625rem]">
            We are open every day from 10:00 AM to 8:00 PM. Call or message us
            on WhatsApp for the fastest confirmation, or prepare your booking
            details below.
          </p>
        </div>
      </section>

      <section className="w-full bg-porcelain py-10 sm:py-14 lg:py-20">
        <div className="container-editorial grid grid-cols-1 items-start gap-8 sm:gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Suspense fallback={<AppointmentForm />}>
              <PreselectedBookingForm searchParams={searchParams} />
            </Suspense>
          </div>

          <aside className="space-y-6 lg:col-span-5">
            <div className="rounded-md border border-gold/50 bg-ivory p-6 sm:p-8">
              <p className="text-[0.8rem] font-semibold uppercase tracking-[0.16em] text-crimson">
                Fastest Confirmation
              </p>
              <h2 className="mt-2 text-[1.75rem]">Call or WhatsApp directly</h2>
              <p className="mt-2 text-[0.975rem] text-slate">
                Our clinic team confirms appointments directly via phone and
                WhatsApp during clinic hours.
              </p>

              <div className="mt-6 flex flex-col gap-3">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  WhatsApp {CLINIC.primaryPhoneDisplay}
                </a>
                <a
                  href={CLINIC.primaryPhoneHref}
                  className="btn-outline w-full"
                >
                  <PhoneIcon className="h-4 w-4" />
                  Call {CLINIC.primaryPhoneDisplay}
                </a>
                <a
                  href={CLINIC.alternatePhoneHref}
                  className="btn-outline w-full"
                >
                  <PhoneIcon className="h-4 w-4" />
                  Alternate: {CLINIC.alternatePhoneDisplay}
                </a>
              </div>

              <dl className="mt-7 space-y-4 border-t border-gold/35 pt-6 text-[0.95rem]">
                <div className="flex items-start gap-3">
                  <ClockIcon className="mt-0.5 h-5 w-5 shrink-0 text-crimson" />
                  <div>
                    <dt className="font-semibold text-forest">Hours</dt>
                    <dd className="text-slate">{CLINIC.hours}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPinIcon className="mt-0.5 h-5 w-5 shrink-0 text-crimson" />
                  <div>
                    <dt className="font-semibold text-forest">Address</dt>
                    <dd className="text-slate">
                      {CLINIC.address}
                      <br />
                      <a
                        href={CLINIC.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-editorial mt-1 inline-block"
                      >
                        Get directions on Google Maps
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
