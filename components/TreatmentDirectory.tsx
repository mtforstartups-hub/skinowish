"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { CONCERNS, type ConcernSlug } from "@/lib/concerns";
import { TREATMENTS } from "@/lib/treatments";
import { ArrowRightIcon, ChevronLeftIcon, ChevronRightIcon } from "./Icons";

interface TreatmentDirectoryProps {
  initialConcern?: string;
  showHeading?: boolean;
  mobileCarousel?: boolean;
}

export function TreatmentDirectory({
  initialConcern,
  showHeading = true,
  mobileCarousel = true,
}: TreatmentDirectoryProps) {
  const validInitial = CONCERNS.some((c) => c.slug === initialConcern)
    ? (initialConcern as ConcernSlug)
    : "all";

  const [selectedConcern, setSelectedConcern] = useState<ConcernSlug | "all">(
    validInitial
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollerRef = useRef<HTMLDivElement>(null);

  const filtered =
    selectedConcern === "all"
      ? TREATMENTS
      : TREATMENTS.filter((t) => t.concernSlugs.includes(selectedConcern));

  function handleSelectConcern(slug: ConcernSlug | "all") {
    setSelectedConcern(slug);
    setActiveIndex(0);
    if (scrollerRef.current) {
      scrollerRef.current.scrollTo({ left: 0, behavior: "smooth" });
    }
  }

  function handleScroll() {
    if (!mobileCarousel) return;
    const el = scrollerRef.current;
    if (!el) return;
    const cards = Array.from(el.children) as HTMLElement[];
    if (cards.length === 0) return;
    const center = el.scrollLeft + el.clientWidth / 2;
    let closestIdx = 0;
    let minDist = Infinity;
    cards.forEach((card, idx) => {
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const dist = Math.abs(center - cardCenter);
      if (dist < minDist) {
        minDist = dist;
        closestIdx = idx;
      }
    });
    setActiveIndex(closestIdx);
  }

  function scrollByCard(direction: -1 | 1) {
    const el = scrollerRef.current;
    if (!el) return;
    const nextIdx = Math.max(
      0,
      Math.min(filtered.length - 1, activeIndex + direction)
    );
    const targetCard = el.children[nextIdx] as HTMLElement | undefined;
    if (targetCard) {
      el.scrollTo({
        left: targetCard.offsetLeft - 16,
        behavior: "smooth",
      });
      setActiveIndex(nextIdx);
    }
  }

  return (
    <div>
      {showHeading && (
        <div className="mb-6 flex flex-col items-center justify-between gap-3 text-center sm:mb-10 lg:flex-row lg:items-end lg:gap-6 lg:text-left">
          <div className="space-y-2.5 sm:space-y-3">
            <p className="text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-crimson sm:text-[0.8rem] sm:tracking-[0.16em]">
              Clinical Directory
            </p>
            <h2>Treatments tailored to your skin, hair &amp; wellness</h2>
          </div>
          <p className="prose-measure text-[0.975rem] text-slate sm:text-[1rem]">
            Filter by concern below to explore the ten core treatments available
            at Skin O&apos; Wish Aesthetic Clinic in Meerut Cantt.
          </p>
        </div>
      )}

      {/* Filter Bar — horizontal swipeable chip strip on mobile */}
      <div
        role="group"
        aria-label="Filter treatments by concern"
        className="no-scrollbar -mx-4 mb-4 flex flex-nowrap gap-2 overflow-x-auto px-4 pb-1 sm:-mx-8 sm:px-8 md:mx-0 md:mb-10 md:flex-wrap md:gap-2.5 md:overflow-visible md:px-0 md:pb-0"
      >
        <button
          type="button"
          onClick={() => handleSelectConcern("all")}
          aria-pressed={selectedConcern === "all"}
          className={`min-h-10 shrink-0 cursor-pointer whitespace-nowrap rounded-md px-3.5 py-2 text-[0.9rem] font-medium transition-colors md:min-h-11 md:px-4 md:text-[0.95rem] ${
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
              onClick={() => handleSelectConcern(concern.slug)}
              aria-pressed={active}
              className={`min-h-10 shrink-0 cursor-pointer whitespace-nowrap rounded-md px-3.5 py-2 text-[0.9rem] font-medium transition-colors md:min-h-11 md:px-4 md:text-[0.95rem] ${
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

      {/* Mobile Carousel Controls */}
      {mobileCarousel && filtered.length > 0 && (
        <div className="mb-4 flex items-center justify-between md:hidden">
          <p className="text-[0.875rem] font-medium text-forest">
            <span className="font-semibold">
              {Math.min(activeIndex + 1, filtered.length)}
            </span>
            <span className="text-slate"> / {filtered.length}</span>
            <span className="ml-2 text-slate">&middot; Swipe cards</span>
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              disabled={activeIndex === 0}
              aria-label="Previous treatment"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-forest/35 bg-surface text-forest transition-colors hover:bg-ivory disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeftIcon className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              disabled={activeIndex >= filtered.length - 1}
              aria-label="Next treatment"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-forest/35 bg-surface text-forest transition-colors hover:bg-ivory disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRightIcon className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Cards — horizontal swipe carousel on < md when mobileCarousel=true, full grid on md+ */}
      <div
        ref={scrollerRef}
        onScroll={handleScroll}
        className={
          mobileCarousel
            ? "no-scrollbar -mx-4 flex flex-nowrap snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-4 pb-2 md:mx-0 md:grid md:grid-cols-2 md:gap-7 md:overflow-visible md:px-0 md:pb-0 lg:gap-8 xl:grid-cols-3"
            : "grid grid-cols-1 gap-5 sm:gap-7 md:grid-cols-2 lg:gap-8 xl:grid-cols-3"
        }
      >
        {filtered.map((treatment) => (
          <article
            key={treatment.slug}
            className={
              mobileCarousel
                ? "flex w-[84vw] max-w-[330px] shrink-0 snap-center flex-col overflow-hidden rounded-md border border-gold/40 bg-surface md:h-full md:w-auto md:max-w-none md:shrink"
                : "flex h-full flex-col overflow-hidden rounded-md border border-gold/40 bg-surface"
            }
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-ivory sm:aspect-[3/2]">
              <Image
                src={treatment.image}
                alt={treatment.imageAlt}
                fill
                sizes="(max-width: 767px) 330px, (max-width: 1279px) 50vw, 33vw"
                className="object-cover transition-transform duration-300 hover:scale-[1.03]"
              />
            </div>

            <div className="flex flex-1 flex-col p-5 sm:p-6 lg:p-7">
              <h3 className="text-[1.225rem] font-semibold text-forest sm:text-[1.3rem]">
                {treatment.title}
              </h3>
              <p className="mt-1 text-[0.925rem] font-medium text-crimson sm:mt-1.5 sm:text-[0.95rem]">
                {treatment.patientConcern}
              </p>
              <p className="mt-2.5 flex-1 text-[0.975rem] leading-relaxed text-slate sm:mt-3 sm:text-[1rem]">
                {treatment.shortSummary}
              </p>
              <div className="mt-5 border-t border-gold/30 pt-3.5 sm:mt-6 sm:pt-4">
                <Link
                  href={`/treatments/${treatment.slug}`}
                  className="link-editorial inline-flex items-center gap-2 text-[0.95rem] sm:text-[0.975rem]"
                >
                  Explore {treatment.title}
                  <ArrowRightIcon className="h-4 w-4 shrink-0" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* View all link beneath mobile carousel */}
      {mobileCarousel && (
        <div className="mt-5 text-center md:hidden">
          <Link
            href="/treatments"
            className="link-editorial inline-flex items-center gap-2 text-[0.95rem]"
          >
            View all {TREATMENTS.length} treatments
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>
      )}
    </div>
  );
}
