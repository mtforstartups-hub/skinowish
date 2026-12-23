import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { DecorativeRule } from "@/components/DecorativeRule";
import { ArrowRightIcon } from "@/components/Icons";
import { CONCERNS } from "@/lib/concerns";

export const metadata: Metadata = {
  title: "Concerns",
  description:
    "Explore skin, laser, hair, and wellness concerns addressed at Skin O' Wish Aesthetic Clinic in Meerut Cantt: Skin Rejuvenation, Acne & Marks, Ageing Gracefully, Laser & Light, Hair & Scalp, and Body & Wellness.",
};

export default function ConcernsIndexPage() {
  return (
    <>
      <section className="w-full border-b border-gold/35 bg-ivory py-8 sm:py-12 lg:py-20">
        <div className="container-wide space-y-4 sm:space-y-5">
          <nav aria-label="Breadcrumb" className="text-[0.875rem] text-slate sm:text-[0.9rem]">
            <Link href="/" className="link-editorial">
              Home
            </Link>{" "}
            <span aria-hidden="true">/</span> Concerns
          </nav>
          <p className="text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-crimson sm:text-[0.8rem] sm:tracking-[0.16em]">
            Patient-First Guidance
          </p>
          <h1>Explore care by concern</h1>
          <DecorativeRule />
          <p className="prose-measure text-[1rem] text-slate sm:text-[1.0625rem]">
            Not sure which specific procedure to ask about? Start with the
            concern you would like to understand better and see which clinical
            treatments are commonly considered.
          </p>
        </div>
      </section>

      <section className="w-full bg-porcelain py-10 sm:py-14 lg:py-20">
        <div className="container-wide grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3">
          {CONCERNS.map((concern, index) => (
            <article
              key={concern.slug}
              className="flex flex-col overflow-hidden rounded-md border border-gold/40 bg-surface"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-ivory">
                <Image
                  src={concern.image}
                  alt={concern.imageAlt}
                  fill
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col p-5 sm:p-6 lg:p-7">
                <p className="text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-crimson sm:text-[0.8rem]">
                  0{index + 1} &middot; {concern.eyebrow}
                </p>
                <h2 className="mt-1.5 text-[1.5rem] leading-snug sm:mt-2 sm:text-[1.75rem]">
                  {concern.title}
                </h2>
                <p className="mt-2.5 flex-1 text-[0.975rem] leading-relaxed text-slate sm:mt-3 sm:text-[1rem]">
                  {concern.shortSummary}
                </p>
                <div className="mt-5 border-t border-gold/30 pt-4 sm:mt-6">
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
      </section>
    </>
  );
}
