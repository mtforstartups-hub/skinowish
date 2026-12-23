import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { DecorativeRule } from "@/components/DecorativeRule";
import { FaqAccordion } from "@/components/FaqAccordion";
import {
  ArrowRightIcon,
  CheckIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "@/components/Icons";
import { buildWhatsAppUrl, CLINIC } from "@/lib/clinic";
import { getConcernsBySlugs } from "@/lib/concerns";
import { getTreatmentBySlug, TREATMENTS } from "@/lib/treatments";

export function generateStaticParams() {
  return TREATMENTS.map((treatment) => ({ slug: treatment.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const treatment = getTreatmentBySlug(slug);
  if (!treatment) {
    return { title: "Treatment Not Found" };
  }
  return {
    title: treatment.title,
    description: `${treatment.title} at Skin O' Wish Aesthetic Clinic in Meerut Cantt. ${treatment.shortSummary}`,
  };
}

function TreatmentDetailFallback() {
  return (
    <>
      <section
        aria-hidden="true"
        className="w-full border-b border-gold/35 bg-ivory py-12 lg:py-20"
      >
        <div className="container-editorial">
          <div className="mb-8 h-4 w-56 rounded bg-gold/25" />
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="space-y-5 lg:col-span-7">
              <div className="h-3.5 w-44 rounded bg-gold/30" />
              <div className="h-12 w-3/4 rounded bg-gold/25" />
              <div className="h-5 w-24 rounded bg-gold/20" />
              <div className="space-y-2.5">
                <div className="h-4 w-full max-w-[65ch] rounded bg-gold/20" />
                <div className="h-4 w-5/6 max-w-[60ch] rounded bg-gold/20" />
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <div className="h-12 w-44 rounded-md bg-forest/20" />
                <div className="h-12 w-40 rounded-md border border-forest/20 bg-surface" />
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-md border border-gold/55 bg-surface p-2.5">
                <div className="aspect-[4/3] w-full rounded-sm bg-ivory" />
              </div>
            </div>
          </div>
        </div>
      </section>
      <section aria-hidden="true" className="w-full bg-porcelain py-14 lg:py-20">
        <div className="container-editorial grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            <div className="h-9 w-2/3 rounded bg-gold/20" />
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div className="h-16 rounded-md bg-surface" />
              <div className="h-16 rounded-md bg-surface" />
              <div className="h-16 rounded-md bg-surface" />
              <div className="h-16 rounded-md bg-surface" />
            </div>
          </div>
          <div className="h-72 rounded-md border border-gold/40 bg-ivory lg:col-span-4" />
        </div>
      </section>
    </>
  );
}

export default function TreatmentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<TreatmentDetailFallback />}>
      <TreatmentDetailContent params={params} />
    </Suspense>
  );
}

async function TreatmentDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const treatment = getTreatmentBySlug(slug);
  if (!treatment) {
    notFound();
  }

  const linkedConcerns = getConcernsBySlugs(treatment.concernSlugs);
  const relatedTreatments = TREATMENTS.filter(
    (t) =>
      t.slug !== treatment.slug &&
      t.concernSlugs.some((c) => treatment.concernSlugs.includes(c))
  ).slice(0, 3);

  const whatsappMessage = `Hello ${CLINIC.name}, I would like to ask about ${treatment.title} and book a consultation.`;

  return (
    <>
      {/* Hero header */}
      <section className="w-full border-b border-gold/35 bg-ivory py-8 sm:py-12 lg:py-20">
        <div className="container-editorial">
          <nav
            aria-label="Breadcrumb"
            className="mb-5 text-[0.875rem] text-slate sm:mb-8 sm:text-[0.9rem]"
          >
            <Link href="/" className="link-editorial">
              Home
            </Link>{" "}
            <span aria-hidden="true">/</span>{" "}
            <Link href="/treatments" className="link-editorial">
              Treatments
            </Link>{" "}
            <span aria-hidden="true">/</span> {treatment.title}
          </nav>

          <div className="grid grid-cols-1 items-center gap-7 sm:gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="space-y-4 sm:space-y-5 lg:col-span-7">
              <p className="text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-crimson sm:text-[0.8rem] sm:tracking-[0.16em]">
                {treatment.patientConcern}
              </p>
              <h1>{treatment.title}</h1>
              <DecorativeRule />
              <p className="prose-measure text-[1rem] leading-relaxed text-slate sm:text-[1.1rem]">
                {treatment.overview}
              </p>
              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center sm:pt-2">
                <Link
                  href={`/book?treatment=${treatment.slug}`}
                  className="btn-primary w-full sm:w-auto"
                >
                  Book a consultation
                </Link>
                <a
                  href={buildWhatsAppUrl(whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline w-full sm:w-auto"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Ask on WhatsApp
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-md border border-gold/55 bg-surface p-2.5">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm">
                  <Image
                    src={treatment.image}
                    alt={treatment.imageAlt}
                    fill
                    priority
                    sizes="(max-width: 1023px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="w-full bg-porcelain py-14 lg:py-20">
        <div className="container-editorial grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="space-y-12 lg:col-span-8">
            {/* Suited for */}
            <div className="space-y-5">
              <h2>Who this is commonly suited for</h2>
              <ul className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {treatment.suitedFor.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-md border border-gold/40 bg-surface p-4 text-[1rem] text-slate"
                  >
                    <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-forest" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* What to expect */}
            <div className="space-y-6">
              <h2>What to expect at Skin O&apos; Wish</h2>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                {[
                  {
                    label: "Consultation",
                    copy: treatment.whatToExpect.consultation,
                  },
                  { label: "Session", copy: treatment.whatToExpect.session },
                  { label: "Aftercare", copy: treatment.whatToExpect.aftercare },
                ].map((stage) => (
                  <div
                    key={stage.label}
                    className="rounded-md border border-gold/40 bg-surface p-6"
                  >
                    <p className="text-[0.8rem] font-semibold uppercase tracking-[0.14em] text-crimson">
                      {stage.label}
                    </p>
                    <p className="mt-3 text-[0.975rem] leading-relaxed text-slate">
                      {stage.copy}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* FAQs */}
            <FaqAccordion items={treatment.faqs} />
          </div>

          {/* Sticky sidebar rail */}
          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-md border border-gold/50 bg-ivory p-6 lg:sticky lg:top-28">
              <p className="text-[0.8rem] font-semibold uppercase tracking-[0.16em] text-crimson">
                Ready to visit?
              </p>
              <h3 className="mt-2 font-display text-[1.5rem] font-normal text-forest">
                Consult {CLINIC.practitioner}
              </h3>
              <p className="mt-2 text-[0.95rem] text-slate">
                {CLINIC.hours}. Located on Sardhana Rd, Kanker Khera, Meerut
                Cantt.
              </p>
              <div className="mt-5 flex flex-col gap-3">
                <Link
                  href={`/book?treatment=${treatment.slug}`}
                  className="btn-primary w-full"
                >
                  Request appointment
                </Link>
                <a
                  href={buildWhatsAppUrl(whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline w-full text-[0.95rem]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  WhatsApp {CLINIC.primaryPhoneDisplay}
                </a>
                <a
                  href={CLINIC.primaryPhoneHref}
                  className="link-editorial inline-flex items-center justify-center gap-1.5 py-2 text-[0.95rem]"
                >
                  <PhoneIcon className="h-4 w-4" />
                  Call {CLINIC.primaryPhoneDisplay}
                </a>
              </div>

              {linkedConcerns.length > 0 && (
                <div className="mt-6 border-t border-gold/35 pt-5">
                  <p className="text-[0.875rem] font-semibold text-forest">
                    Concerns addressed
                  </p>
                  <ul className="mt-2.5 flex flex-wrap gap-2">
                    {linkedConcerns.map((concern) => (
                      <li key={concern.slug}>
                        <Link
                          href={`/concerns/${concern.slug}`}
                          className="inline-block rounded border border-forest/30 bg-surface px-3 py-1.5 text-[0.875rem] font-medium text-forest underline underline-offset-4 hover:bg-ivory hover:text-crimson"
                        >
                          {concern.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </aside>
        </div>
      </section>

      {/* Related treatments */}
      {relatedTreatments.length > 0 && (
        <section className="w-full border-t border-gold/35 bg-ivory py-14 lg:py-20">
          <div className="container-wide">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <h2>Related treatments</h2>
              <Link
                href="/treatments"
                className="link-editorial inline-flex items-center gap-2 text-[0.95rem]"
              >
                View all treatments
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
              {relatedTreatments.map((rel) => (
                <article
                  key={rel.slug}
                  className="flex flex-col rounded-md border border-gold/40 bg-surface p-6"
                >
                  <h3 className="text-[1.25rem] font-semibold text-forest">
                    {rel.title}
                  </h3>
                  <p className="mt-1 text-[0.9rem] font-medium text-crimson">
                    {rel.patientConcern}
                  </p>
                  <p className="mt-3 flex-1 text-[0.975rem] text-slate">
                    {rel.shortSummary}
                  </p>
                  <div className="mt-5 border-t border-gold/30 pt-4">
                    <Link
                      href={`/treatments/${rel.slug}`}
                      className="link-editorial inline-flex items-center gap-2 text-[0.95rem]"
                    >
                      Explore {rel.title}
                      <ArrowRightIcon className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
