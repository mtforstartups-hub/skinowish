import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AppointmentForm } from "@/components/AppointmentForm";
import { DecorativeRule } from "@/components/DecorativeRule";
import {
  ClockIcon,
  InstagramIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  WhatsAppIcon,
  YouTubeIcon,
} from "@/components/Icons";
import { buildWhatsAppUrl, CLINIC } from "@/lib/clinic";

export const metadata: Metadata = {
  title: "Contact & Directions",
  description:
    "Visit Skin O' Wish Aesthetic Clinic on Sardhana Rd, near St Francis' Convent School, Kanker Khera, Meerut Cantt. Open 10:00 AM – 8:00 PM all days.",
};

export default function ContactPage() {
  return (
    <>
      <section className="w-full border-b border-gold/35 bg-ivory py-8 sm:py-12 lg:py-16">
        <div className="container-wide space-y-4">
          <nav aria-label="Breadcrumb" className="text-[0.875rem] text-slate sm:text-[0.9rem]">
            <Link href="/" className="link-editorial">
              Home
            </Link>{" "}
            <span aria-hidden="true">/</span> Contact
          </nav>
          <p className="text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-crimson sm:text-[0.8rem] sm:tracking-[0.16em]">
            Visit Skin O&apos; Wish
          </p>
          <h1>Contact &amp; clinic directions</h1>
          <DecorativeRule />
          <p className="prose-measure text-[1rem] text-slate sm:text-[1.0625rem]">
            Find us on Sardhana Rd near St Francis&apos; Convent School in
            Kanker Khera, Meerut Cantt. Open 10:00 AM – 8:00 PM all days.
          </p>
        </div>
      </section>

      <section className="w-full bg-porcelain py-10 sm:py-14 lg:py-20">
        <div className="container-wide grid grid-cols-1 items-start gap-8 sm:gap-12 lg:grid-cols-12">
          {/* Left: Details + exterior + map */}
          <div className="space-y-6 sm:space-y-8 lg:col-span-6">
            <div className="overflow-hidden rounded-md border border-gold/55 bg-surface p-1.5 sm:p-2">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm sm:aspect-[16/9] lg:aspect-[1728/778]">
                <Image
                  src="/images/clinic-exterior.avif"
                  alt="Exterior frontage of Skin O' Wish Aesthetic Clinic on Sardhana Rd, Meerut Cantt"
                  fill
                  priority
                  sizes="(max-width: 1023px) 100vw, 48vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="rounded-md border border-gold/40 bg-surface p-5">
                <p className="flex items-center gap-2 text-[0.95rem] font-semibold text-forest">
                  <PhoneIcon className="h-4 w-4 text-crimson" />
                  Call &amp; WhatsApp
                </p>
                <div className="mt-3 space-y-2 text-[0.95rem]">
                  <div>
                    <a
                      href={CLINIC.primaryPhoneHref}
                      className="link-editorial"
                    >
                      {CLINIC.primaryPhoneDisplay}
                    </a>{" "}
                    <span className="text-slate">(Primary / WhatsApp)</span>
                  </div>
                  <div>
                    <a
                      href={CLINIC.alternatePhoneHref}
                      className="link-editorial"
                    >
                      {CLINIC.alternatePhoneDisplay}
                    </a>{" "}
                    <span className="text-slate">(Alternate)</span>
                  </div>
                  <div className="pt-1">
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-editorial inline-flex items-center gap-1.5"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      Chat on WhatsApp
                    </a>
                  </div>
                </div>
              </div>

              <div className="rounded-md border border-gold/40 bg-surface p-5">
                <p className="flex items-center gap-2 text-[0.95rem] font-semibold text-forest">
                  <ClockIcon className="h-4 w-4 text-crimson" />
                  Opening Hours
                </p>
                <p className="mt-3 text-[0.975rem] font-medium text-forest">
                  {CLINIC.hours}
                </p>
                <p className="mt-1 text-[0.9rem] text-slate">
                  Walk-in enquiries welcome; booking ahead helps avoid waiting.
                </p>
              </div>
            </div>

            <div className="space-y-4 rounded-md border border-gold/40 bg-surface p-6">
              <div className="flex items-start gap-3">
                <MapPinIcon className="mt-1 h-5 w-5 shrink-0 text-crimson" />
                <div>
                  <h2 className="font-display text-[1.4rem]">Clinic address</h2>
                  <p className="mt-1 text-[1rem] text-slate">
                    {CLINIC.address}
                  </p>
                  <p className="mt-1 text-[0.925rem] font-medium text-forest">
                    Landmark: {CLINIC.landmark}
                  </p>
                  <a
                    href={CLINIC.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-editorial mt-2 inline-block text-[0.95rem]"
                  >
                    Open in Google Maps
                  </a>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-gold/30 pt-4 text-[0.95rem]">
                <a
                  href={CLINIC.emailHref}
                  className="link-editorial inline-flex items-center gap-1.5"
                >
                  <MailIcon className="h-4 w-4" />
                  {CLINIC.email}
                </a>
                <a
                  href={CLINIC.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-editorial inline-flex items-center gap-1.5"
                >
                  <InstagramIcon className="h-4 w-4" />
                  {CLINIC.instagramHandle}
                </a>
                <a
                  href={CLINIC.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-editorial inline-flex items-center gap-1.5"
                >
                  <YouTubeIcon className="h-4 w-4" />
                  YouTube channel
                </a>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="overflow-hidden rounded-md border border-gold/50 bg-surface">
              <iframe
                title="Skin O' Wish Aesthetic Clinic location map on Sardhana Rd, Meerut Cantt"
                src={CLINIC.googleMapsEmbedUrl}
                width="100%"
                height="320"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block w-full border-0"
              />
            </div>
          </div>

          {/* Right: Inquiry form */}
          <div className="lg:col-span-6">
            <AppointmentForm
              heading="Send an enquiry"
              subheading="Share your question or preferred consultation time window. You can confirm immediately via WhatsApp or phone."
            />
          </div>
        </div>
      </section>
    </>
  );
}
