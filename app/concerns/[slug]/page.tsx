import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { DecorativeRule } from "@/components/DecorativeRule";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ArrowRightIcon, CheckIcon, WhatsAppIcon } from "@/components/Icons";
import { buildWhatsAppUrl, CLINIC } from "@/lib/clinic";
import { CONCERNS, getConcernBySlug } from "@/lib/concerns";
import { getTreatmentsBySlugs } from "@/lib/treatments";

export function generateStaticParams() {
  return CONCERNS.map((concern) => ({ slug: concern.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const concern = getConcernBySlug(slug);
  if (!concern) {
    return { title: "Concern Not Found" };
  }
  return {
    title: concern.title,
    description: `${concern.title} care at Skin O' Wish Aesthetic Clinic, Meerut Cantt. ${concern.shortSummary}`,
  };
}

function ConcernDetailFallback() {
  return (
    <>
      <section
        aria-hidden="true"
        className="w-full border-b border-gold/35 bg-ivory py-12 lg:py-20"
      >
        <div className="container-editorial">
          <div className="mb-8 h-4 w-48 rounded bg-gold/25" />
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="space-y-5 lg:col-span-7">
              <div className="h-3.5 w-36 rounded bg-gold/30" />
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
        <div className="container-editorial">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-6">
              <div className="h-9 w-2/3 rounded bg-gold/20" />
              <div className="h-14 w-full rounded-md bg-surface" />
              <div className="h-14 w-full rounded-md bg-surface" />
              <div className="h-14 w-full rounded-md bg-surface" />
            </div>
            <div className="h-64 rounded-md border border-gold/40 bg-ivory lg:col-span-6" />
          </div>
        </div>
      </section>
    </>
  );
}

export default function ConcernDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<ConcernDetailFallback />}>
      <ConcernDetailContent params={params} />
    </Suspense>
  );
}

async function ConcernDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const concern = getConcernBySlug(slug);
  if (!concern) {
    notFound();
  }

  const relatedTreatments = getTreatmentsBySlugs(concern.relatedTreatmentSlugs);
  const whatsappMessage = `Hello ${CLINIC.name}, I would like to book a consultation regarding ${concern.title}.`;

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
            <span aria-hidden="true">/</span>{" "}
            <Link href="/concerns" className="link-editorial">
              Concerns
            </Link>{" "}
            <span aria-hidden="true">/</span> {concern.title}
          </nav>

          <div className="grid grid-cols-1 items-center gap-7 sm:gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="space-y-4 sm:space-y-5 lg:col-span-7">
              <p className="text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-crimson sm:text-[0.8rem] sm:tracking-[0.16em]">
                {concern.eyebrow}
              </p>
              <h1>{concern.title}</h1>
              <DecorativeRule />
              <p className="prose-measure text-[1rem] leading-relaxed text-slate sm:text-[1.1rem]">
                {concern.overview}
              </p>
              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:pt-2">
                <Link
                  href={`/book?concern=${concern.slug}`}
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
                  WhatsApp clinic
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-md border border-gold/55 bg-surface p-2.5">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm">
                  <Image
                    src={concern.image}
                    alt={concern.imageAlt}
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

      <section className="w-full bg-porcelain py-14 lg:py-20">
        <div className="container-editorial space-y-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-6">
              <h2>Common signs patients bring to us</h2>
              <ul className="space-y-3">
                {concern.commonSigns.map((sign) => (
                  <li
                    key={sign}
                    className="flex items-start gap-3 rounded-md border border-gold/40 bg-surface p-4 text-[1rem] text-slate"
                  >
                    <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-forest" />
                    <span>{sign}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-center rounded-md border border-gold/50 bg-ivory p-7 lg:col-span-6 lg:p-9">
              <p className="text-[0.8rem] font-semibold uppercase tracking-[0.16em] text-crimson">
                Our Clinical Approach
              </p>
              <h2 className="mt-2">Assessment before treatment</h2>
              <p className="prose-measure mt-4 text-[1.0625rem] leading-relaxed text-slate">
                {concern.consultationApproach}
              </p>
              <div className="mt-6">
                <Link
                  href={`/book?concern=${concern.slug}`}
                  className="btn-primary"
                >
                  Schedule an assessment
                </Link>
              </div>
            </div>
          </div>

          {/* Mapped treatments */}
          <div className="space-y-7">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2>Related treatments at Skin O&apos; Wish</h2>
              <Link
                href="/treatments"
                className="link-editorial inline-flex items-center gap-2 text-[0.95rem]"
              >
                Explore full menu
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
              {relatedTreatments.map((treatment) => (
                <article
                  key={treatment.slug}
                  className="flex flex-col overflow-hidden rounded-md border border-gold/40 bg-surface"
                >
                  <div className="relative aspect-[3/2] w-full overflow-hidden bg-ivory">
                    <Image
                      src={treatment.image}
                      alt={treatment.imageAlt}
                      fill
                      sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-[1.25rem] font-semibold text-forest">
                      {treatment.title}
                    </h3>
                    <p className="mt-1 text-[0.925rem] font-medium text-crimson">
                      {treatment.patientConcern}
                    </p>
                    <p className="mt-3 flex-1 text-[0.975rem] text-slate">
                      {treatment.shortSummary}
                    </p>
                    <div className="mt-5 border-t border-gold/30 pt-4">
                      <Link
                        href={`/treatments/${treatment.slug}`}
                        className="link-editorial inline-flex items-center gap-2 text-[0.95rem]"
                      >
                        Explore {treatment.title}
                        <ArrowRightIcon className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <FaqAccordion items={concern.faqs} />
        </div>
      </section>
    </>
  );
}
