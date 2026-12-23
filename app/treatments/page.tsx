import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { DecorativeRule } from "@/components/DecorativeRule";
import { TreatmentDirectory } from "@/components/TreatmentDirectory";
import { buildWhatsAppUrl, CLINIC } from "@/lib/clinic";

export const metadata: Metadata = {
  title: "Treatments",
  description:
    "Explore all 10 aesthetic skincare, laser, hair transplant, chemical peel, IV drip, pigmentation, tattoo removal, Botox/fillers/threads, and weight loss treatments at Skin O' Wish Meerut.",
};

async function FilteredDirectory({
  searchParams,
}: {
  searchParams: Promise<{ concern?: string }>;
}) {
  const { concern } = await searchParams;
  return <TreatmentDirectory initialConcern={concern} showHeading={false} />;
}

export default function TreatmentsPage({
  searchParams,
}: {
  searchParams: Promise<{ concern?: string }>;
}) {
  return (
    <>
      <section className="w-full border-b border-gold/35 bg-ivory py-14 lg:py-20">
        <div className="container-wide space-y-5">
          <nav aria-label="Breadcrumb" className="text-[0.9rem] text-slate">
            <Link href="/" className="link-editorial">
              Home
            </Link>{" "}
            <span aria-hidden="true">/</span> Treatments
          </nav>
          <p className="text-[0.8rem] font-semibold uppercase tracking-[0.16em] text-crimson">
            Skin O&apos; Wish Clinical Menu
          </p>
          <h1>Our aesthetic &amp; wellness treatments</h1>
          <DecorativeRule />
          <p className="prose-measure text-[1.0625rem] text-slate">
            Every treatment starts with an assessment by {CLINIC.practitioner}{" "}
            so safety, expectations, and home-care support match your skin tone,
            hair condition, and lifestyle.
          </p>
        </div>
      </section>

      <section className="w-full bg-porcelain py-14 lg:py-20">
        <div className="container-wide">
          <Suspense
            fallback={
              <TreatmentDirectory showHeading={false} />
            }
          >
            <FilteredDirectory searchParams={searchParams} />
          </Suspense>
        </div>
      </section>

      <section className="w-full border-t border-gold/35 bg-ivory py-14 lg:py-16">
        <div className="container-wide flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div className="space-y-2">
            <h2>Not sure which treatment fits your concern?</h2>
            <p className="prose-measure text-[1rem] text-slate">
              Book an unhurried consultation in Meerut Cantt or message us on
              WhatsApp for appointment timings.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/book" className="btn-primary">
              Book a consultation
            </Link>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              WhatsApp {CLINIC.primaryPhoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
