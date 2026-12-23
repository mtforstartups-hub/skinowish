"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { CONCERNS, type ConcernSlug } from "@/lib/concerns";
import { TREATMENTS } from "@/lib/treatments";
import { ArrowRightIcon } from "./Icons";

interface TreatmentDirectoryProps {
  initialConcern?: string;
  showHeading?: boolean;
}

export function TreatmentDirectory({
  initialConcern,
  showHeading = true,
}: TreatmentDirectoryProps) {
  const validInitial = CONCERNS.some((c) => c.slug === initialConcern)
    ? (initialConcern as ConcernSlug)
    : "all";

  const [selectedConcern, setSelectedConcern] = useState<ConcernSlug | "all">(
    validInitial
  );

  const filtered =
    selectedConcern === "all"
      ? TREATMENTS
      : TREATMENTS.filter((t) => t.concernSlugs.includes(selectedConcern));

  return (
    <div>
      {showHeading && (
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="space-y-3">
            <p className="text-[0.8rem] font-semibold uppercase tracking-[0.16em] text-crimson">
              Clinical Directory
            </p>
            <h2>Treatments tailored to your skin, hair &amp; wellness</h2>
          </div>
          <p className="prose-measure text-[1rem] text-slate">
            Filter by concern below to explore the ten core treatments available
            at Skin O&apos; Wish Aesthetic Clinic in Meerut Cantt.
          </p>
        </div>
      )}

      {/* Filter Bar */}
      <div
        role="group"
        aria-label="Filter treatments by concern"
        className="mb-10 flex flex-wrap gap-2.5"
      >
        <button
          type="button"
          onClick={() => setSelectedConcern("all")}
          aria-pressed={selectedConcern === "all"}
          className={`min-h-11 rounded-md px-4 py-2 text-[0.95rem] font-medium transition-colors cursor-pointer ${
            selectedConcern === "all"
              ? "border border-forest bg-forest text-surface"
              : "border border-forest/35 bg-surface text-forest hover:bg-ivory"
          }`}
        >
          All treatments ({TREATMENTS.length})
        </button>
        {CONCERNS.map((concern) => {
          const active = selectedConcern === concern.slug;
          return (
            <button
              key={concern.slug}
              type="button"
              onClick={() => setSelectedConcern(concern.slug)}
              aria-pressed={active}
              className={`min-h-11 rounded-md px-4 py-2 text-[0.95rem] font-medium transition-colors cursor-pointer ${
                active
                  ? "border border-forest bg-forest text-surface"
                  : "border border-forest/35 bg-surface text-forest hover:bg-ivory"
              }`}
            >
              {concern.title}
            </button>
          );
        })}
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:gap-8 xl:grid-cols-3">
        {filtered.map((treatment) => (
          <article
            key={treatment.slug}
            className="flex h-full flex-col overflow-hidden rounded-md border border-gold/40 bg-surface"
          >
            <div className="relative aspect-[3/2] w-full overflow-hidden bg-ivory">
              <Image
                src={treatment.image}
                alt={treatment.imageAlt}
                fill
                sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 33vw"
                className="object-cover transition-transform duration-300 hover:scale-[1.03]"
              />
            </div>

            <div className="flex flex-1 flex-col p-6 lg:p-7">
              <h3 className="text-[1.3rem] font-semibold text-forest">
                {treatment.title}
              </h3>
              <p className="mt-1.5 text-[0.95rem] font-medium text-crimson">
                {treatment.patientConcern}
              </p>
              <p className="mt-3 flex-1 text-[1rem] leading-relaxed text-slate">
                {treatment.shortSummary}
              </p>
              <div className="mt-6 border-t border-gold/30 pt-4">
                <Link
                  href={`/treatments/${treatment.slug}`}
                  className="link-editorial inline-flex items-center gap-2 text-[0.975rem]"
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
  );
}
