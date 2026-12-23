"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { CONCERNS } from "@/lib/concerns";
import { ArrowRightIcon, ChevronLeftIcon, ChevronRightIcon } from "./Icons";

export function ConcernCarousel() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  function handleScroll() {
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
      Math.min(CONCERNS.length - 1, activeIndex + direction)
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
      {/* Mobile Carousel Controls */}
      <div className="mb-4 flex items-center justify-between md:hidden">
        <p className="text-[0.875rem] font-medium text-forest">
          <span className="font-semibold">{activeIndex + 1}</span>
          <span className="text-slate"> / {CONCERNS.length}</span>
          <span className="ml-2 text-slate">&middot; Swipe to explore</span>
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            disabled={activeIndex === 0}
            aria-label="Previous concern"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-forest/35 bg-surface text-forest transition-colors hover:bg-ivory disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeftIcon className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            disabled={activeIndex === CONCERNS.length - 1}
            aria-label="Next concern"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-forest/35 bg-surface text-forest transition-colors hover:bg-ivory disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronRightIcon className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Swipe carousel on < md, spacious multi-column grid on md+ */}
      <div
        ref={scrollerRef}
        onScroll={handleScroll}
        className="no-scrollbar -mx-4 flex flex-nowrap snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-4 pb-2 md:mx-0 md:grid md:grid-cols-2 md:gap-7 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-3 lg:gap-8"
      >
        {CONCERNS.map((concern, index) => (
          <article
            key={concern.slug}
            className="group flex w-[82vw] max-w-[320px] shrink-0 snap-center flex-col overflow-hidden rounded-md border border-gold/40 bg-surface md:w-auto md:max-w-none md:shrink"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-ivory">
              <Image
                src={concern.image}
                alt={concern.imageAlt}
                fill
                sizes="(max-width: 767px) 320px, (max-width: 1023px) 50vw, 33vw"
                className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </div>
            <div className="flex flex-1 flex-col p-5 sm:p-6 lg:p-7">
              <p className="text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-crimson sm:text-[0.8rem]">
                0{index + 1} &middot; {concern.eyebrow}
              </p>
              <h3 className="mt-2 font-display text-[1.45rem] font-normal leading-snug text-forest sm:text-[1.65rem]">
                {concern.title}
              </h3>
              <p className="mt-2.5 flex-1 text-[0.975rem] leading-relaxed text-slate sm:text-[1rem]">
                {concern.shortSummary}
              </p>
              <div className="mt-5 border-t border-gold/30 pt-4">
                <Link
                  href={`/concerns/${concern.slug}`}
                  className="link-editorial inline-flex items-center gap-2 text-[0.95rem]"
                >
                  Explore {concern.title}
                  <ArrowRightIcon className="h-4 w-4 shrink-0" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
