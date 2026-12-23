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
      <section className="w-full border-b border-gold/35 bg-ivory py-14 lg:py-20">
        <div className="container-wide space-y-5">
          <nav aria-label="Breadcrumb" className="text-[0.9rem] text-slate">
            <Link href="/" className="link-editorial">
              Home
            </Link>{" "}
            <span aria-hidden="true">/</span> Concerns
          </nav>
          <p className="text-[0.8rem] font-semibold uppercase tracking-[0.16em] text-crimson">
            Patient-First Guidance
          </p>
          <h1>Explore care by concern</h1>
          <DecorativeRule />
          <p className="prose-measure text-[1.0625rem] text-slate">
            Not sure which specific procedure to ask about? Start with the
            concern you would like to understand better and see which clinical
            treatments are commonly considered.
          </p>
        </div>
      </section>

      <section className="w-full bg-porcelain py-14 lg:py-20">
        <div className="container-wide grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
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
                  sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col p-6 lg:p-7">
                <p className="text-[0.8rem] font-semibold uppercase tracking-[0.14em] text-crimson">
                  0{index + 1} &middot; {concern.eyebrow}
                </p>
                <h2 className="mt-2 text-[1.75rem]">{concern.title}</h2>
                <p className="mt-3 flex-1 text-[1rem] leading-relaxed text-slate">
                  {concern.shortSummary}
                </p>
                <div className="mt-6 border-t border-gold/30 pt-4">
                  <Link
                    href={`/concerns/${concern.slug}`}
                    className="link-editorial inline-flex items-center gap-2 text-[0.95rem]"
                  >
                    Read more about {concern.title}
                    <ArrowRightIcon className="h-4 w-4" />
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
