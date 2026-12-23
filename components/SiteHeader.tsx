"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { buildWhatsAppUrl, CLINIC } from "@/lib/clinic";
import { CONCERNS } from "@/lib/concerns";
import { TREATMENTS } from "@/lib/treatments";
import {
  ChevronDownIcon,
  CloseIcon,
  MenuIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "./Icons";

type OpenMenu = "concerns" | "treatments" | null;

export function SiteHeader() {
  const [openMenu, setOpenMenu] = useState<OpenMenu>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<OpenMenu>(null);
  const headerRef = useRef<HTMLElement>(null);

  const concernsMenuId = useId();
  const treatmentsMenuId = useId();
  const mobileDrawerId = useId();

  // Reset transient dropdowns and mobile drawer when React <Activity> hides this layout.
  useLayoutEffect(() => {
    return () => {
      setOpenMenu(null);
      setMobileOpen(false);
      setMobileSection(null);
    };
  }, []);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setOpenMenu(null);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const closeAll = () => {
    setOpenMenu(null);
    setMobileOpen(false);
    setMobileSection(null);
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 w-full border-b border-gold/40 bg-porcelain/95 backdrop-blur-sm"
    >
      {/* Top micro utility strip */}
      <div className="hidden border-b border-gold/25 bg-ivory md:block">
        <div className="container-wide flex h-9 items-center justify-between text-[0.8125rem] text-forest">
          <p className="font-medium tracking-wide">
            {CLINIC.hours} &middot; Sardhana Rd, Kanker Khera, Meerut Cantt
          </p>
          <div className="flex items-center gap-6">
            <a
              href={CLINIC.primaryPhoneHref}
              className="inline-flex items-center gap-1.5 font-medium text-forest underline decoration-gold/80 underline-offset-4 hover:text-crimson"
            >
              <PhoneIcon className="h-3.5 w-3.5" />
              {CLINIC.primaryPhoneDisplay}
            </a>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-forest underline decoration-gold/80 underline-offset-4 hover:text-crimson"
            >
              <WhatsAppIcon className="h-3.5 w-3.5" />
              WhatsApp Booking
            </a>
          </div>
        </div>
      </div>

      <div className="container-wide flex h-[84px] items-center justify-between gap-4 lg:h-[96px]">
        {/* Brand Logo */}
        <Link
          href="/"
          onNavigate={closeAll}
          className="flex shrink-0 items-center py-1"
          aria-label="Skin O' Wish Aesthetic Clinic home"
        >
          <Image
            src="/images/skinowish-logo.png"
            alt="Skin O' Wish By Dr. Vanita Panwar"
            width={210}
            height={148}
            priority
            className="h-14 w-auto object-contain sm:h-16 lg:h-[74px]"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex xl:gap-9"
        >
          {/* Concerns Dropdown */}
          <div className="relative">
            <button
              type="button"
              aria-expanded={openMenu === "concerns"}
              aria-controls={concernsMenuId}
              onClick={() =>
                setOpenMenu((prev) => (prev === "concerns" ? null : "concerns"))
              }
              className="inline-flex items-center gap-1.5 py-2 text-[0.95rem] font-medium text-forest transition-colors hover:text-crimson cursor-pointer"
            >
              Concerns
              <ChevronDownIcon
                className={`h-4 w-4 transition-transform ${
                  openMenu === "concerns" ? "rotate-180" : ""
                }`}
              />
            </button>
            {openMenu === "concerns" && (
              <div
                id={concernsMenuId}
                className="absolute left-0 top-full mt-2 w-[320px] rounded-md border border-gold/50 bg-surface p-3 shadow-lg"
              >
                <ul className="space-y-1">
                  {CONCERNS.map((concern) => (
                    <li key={concern.slug}>
                      <Link
                        href={`/concerns/${concern.slug}`}
                        onNavigate={closeAll}
                        className="block rounded px-3 py-2.5 text-[0.95rem] font-medium text-forest transition-colors hover:bg-ivory hover:text-crimson"
                      >
                        <span className="block">{concern.title}</span>
                        <span className="block text-[0.8rem] font-normal text-slate">
                          {concern.eyebrow}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <div className="mt-2 border-t border-gold/30 pt-2">
                  <Link
                    href="/concerns"
                    onNavigate={closeAll}
                    className="link-editorial block px-3 py-1.5 text-[0.9rem]"
                  >
                    View all concerns
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Treatments Dropdown */}
          <div className="relative">
            <button
              type="button"
              aria-expanded={openMenu === "treatments"}
              aria-controls={treatmentsMenuId}
              onClick={() =>
                setOpenMenu((prev) =>
                  prev === "treatments" ? null : "treatments"
                )
              }
              className="inline-flex items-center gap-1.5 py-2 text-[0.95rem] font-medium text-forest transition-colors hover:text-crimson cursor-pointer"
            >
              Treatments
              <ChevronDownIcon
                className={`h-4 w-4 transition-transform ${
                  openMenu === "treatments" ? "rotate-180" : ""
                }`}
              />
            </button>
            {openMenu === "treatments" && (
              <div
                id={treatmentsMenuId}
                className="absolute -left-20 top-full mt-2 w-[560px] rounded-md border border-gold/50 bg-surface p-4 shadow-lg"
              >
                <ul className="grid grid-cols-2 gap-1">
                  {TREATMENTS.map((treatment) => (
                    <li key={treatment.slug}>
                      <Link
                        href={`/treatments/${treatment.slug}`}
                        onNavigate={closeAll}
                        className="block rounded px-3 py-2 text-[0.95rem] font-medium text-forest transition-colors hover:bg-ivory hover:text-crimson"
                      >
                        {treatment.title}
                      </Link>
                    </li>
                  ))}
                </ul>
                <div className="mt-3 flex items-center justify-between border-t border-gold/30 px-3 pt-3">
                  <Link
                    href="/treatments"
                    onNavigate={closeAll}
                    className="link-editorial text-[0.9rem]"
                  >
                    Explore all 10 treatments
                  </Link>
                  <Link
                    href="/book"
                    onNavigate={closeAll}
                    className="text-[0.875rem] font-medium text-crimson underline underline-offset-4 hover:text-forest"
                  >
                    Request a consultation
                  </Link>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/about"
            onNavigate={closeAll}
            className="py-2 text-[0.95rem] font-medium text-forest transition-colors hover:text-crimson"
          >
            About
          </Link>

          <Link
            href="/contact"
            onNavigate={closeAll}
            className="py-2 text-[0.95rem] font-medium text-forest transition-colors hover:text-crimson"
          >
            Contact
          </Link>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <Link
            href="/book"
            onNavigate={closeAll}
            className="btn-primary hidden px-5 text-[0.95rem] sm:inline-flex"
          >
            Book a consultation
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls={mobileDrawerId}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-forest/30 bg-surface text-forest lg:hidden cursor-pointer"
          >
            {mobileOpen ? (
              <CloseIcon className="h-5 w-5" />
            ) : (
              <MenuIcon className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id={mobileDrawerId}
          className="border-t border-gold/40 bg-porcelain lg:hidden"
        >
          <div className="container-wide max-h-[calc(100vh-80px)] space-y-5 overflow-y-auto py-6">
            <nav aria-label="Mobile navigation" className="divide-y divide-gold/30">
              {/* Mobile Concerns */}
              <div className="py-2">
                <button
                  type="button"
                  aria-expanded={mobileSection === "concerns"}
                  onClick={() =>
                    setMobileSection((prev) =>
                      prev === "concerns" ? null : "concerns"
                    )
                  }
                  className="flex w-full items-center justify-between py-2.5 text-left text-[1.0625rem] font-medium text-forest cursor-pointer"
                >
                  Concerns
                  <ChevronDownIcon
                    className={`h-4 w-4 transition-transform ${
                      mobileSection === "concerns" ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {mobileSection === "concerns" && (
                  <ul className="space-y-1 pb-3 pl-3">
                    {CONCERNS.map((concern) => (
                      <li key={concern.slug}>
                        <Link
                          href={`/concerns/${concern.slug}`}
                          onNavigate={closeAll}
                          className="block py-2 text-[0.95rem] text-slate underline-offset-4 hover:text-forest hover:underline"
                        >
                          {concern.title}
                        </Link>
                      </li>
                    ))}
                    <li>
                      <Link
                        href="/concerns"
                        onNavigate={closeAll}
                        className="link-editorial block py-2 text-[0.95rem]"
                      >
                        View all concerns
                      </Link>
                    </li>
                  </ul>
                )}
              </div>

              {/* Mobile Treatments */}
              <div className="py-2">
                <button
                  type="button"
                  aria-expanded={mobileSection === "treatments"}
                  onClick={() =>
                    setMobileSection((prev) =>
                      prev === "treatments" ? null : "treatments"
                    )
                  }
                  className="flex w-full items-center justify-between py-2.5 text-left text-[1.0625rem] font-medium text-forest cursor-pointer"
                >
                  Treatments
                  <ChevronDownIcon
                    className={`h-4 w-4 transition-transform ${
                      mobileSection === "treatments" ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {mobileSection === "treatments" && (
                  <ul className="space-y-1 pb-3 pl-3">
                    {TREATMENTS.map((treatment) => (
                      <li key={treatment.slug}>
                        <Link
                          href={`/treatments/${treatment.slug}`}
                          onNavigate={closeAll}
                          className="block py-2 text-[0.95rem] text-slate underline-offset-4 hover:text-forest hover:underline"
                        >
                          {treatment.title}
                        </Link>
                      </li>
                    ))}
                    <li>
                      <Link
                        href="/treatments"
                        onNavigate={closeAll}
                        className="link-editorial block py-2 text-[0.95rem]"
                      >
                        Explore all treatments
                      </Link>
                    </li>
                  </ul>
                )}
              </div>

              <div className="py-2">
                <Link
                  href="/about"
                  onNavigate={closeAll}
                  className="block py-2.5 text-[1.0625rem] font-medium text-forest"
                >
                  About Dr. Vanita Panwar
                </Link>
              </div>

              <div className="py-2">
                <Link
                  href="/contact"
                  onNavigate={closeAll}
                  className="block py-2.5 text-[1.0625rem] font-medium text-forest"
                >
                  Contact & Directions
                </Link>
              </div>
            </nav>

            <div className="space-y-3 border-t border-gold/40 pt-4">
              <Link
                href="/book"
                onNavigate={closeAll}
                className="btn-primary w-full"
              >
                Book a consultation
              </Link>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline w-full px-3 text-[0.9rem]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  WhatsApp
                </a>
                <a
                  href={CLINIC.primaryPhoneHref}
                  className="btn-outline w-full px-3 text-[0.9rem]"
                >
                  <PhoneIcon className="h-4 w-4" />
                  Call clinic
                </a>
              </div>
              <p className="text-center text-[0.875rem] text-slate">
                {CLINIC.hours}
              </p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
