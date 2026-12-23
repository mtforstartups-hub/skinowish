"use client";

import Link from "next/link";
import { buildWhatsAppUrl, CLINIC } from "@/lib/clinic";
import { PhoneIcon, WhatsAppIcon } from "./Icons";

export function MobileActionBar() {
  return (
    <nav
      aria-label="Quick booking actions"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-gold/55 bg-porcelain/95 backdrop-blur-sm pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      <div className="grid grid-cols-3 gap-2 px-3 py-2.5">
        <a
          href={CLINIC.primaryPhoneHref}
          className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-md border border-forest bg-surface px-2 text-[0.875rem] font-semibold text-forest no-underline active:bg-ivory"
        >
          <PhoneIcon className="h-4 w-4 shrink-0" />
          <span>Call</span>
        </a>
        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-md border border-forest bg-surface px-2 text-[0.875rem] font-semibold text-forest no-underline active:bg-ivory"
        >
          <WhatsAppIcon className="h-4 w-4 shrink-0" />
          <span>WhatsApp</span>
        </a>
        <Link
          href="/book"
          className="inline-flex min-h-11 items-center justify-center rounded-md border border-forest bg-forest px-2 text-[0.875rem] font-semibold text-surface no-underline active:bg-[#182b25]"
        >
          Book
        </Link>
      </div>
    </nav>
  );
}
