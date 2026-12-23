import Link from "next/link";
import { DecorativeRule } from "@/components/DecorativeRule";

export default function NotFound() {
  return (
    <section className="w-full bg-ivory py-24 lg:py-32">
      <div className="container-editorial flex flex-col items-center space-y-5 text-center">
        <p className="text-[0.8rem] font-semibold uppercase tracking-[0.16em] text-crimson">
          Page Not Found
        </p>
        <h1>We couldn&apos;t find that page</h1>
        <DecorativeRule centered />
        <p className="prose-measure text-[1.0625rem] text-slate">
          The page you were looking for may have moved. Explore our treatments
          or return to the Skin O&apos; Wish home page.
        </p>
        <div className="flex flex-wrap justify-center gap-4 pt-3">
          <Link href="/" className="btn-primary">
            Return home
          </Link>
          <Link href="/treatments" className="btn-outline">
            Explore treatments
          </Link>
        </div>
      </div>
    </section>
  );
}
