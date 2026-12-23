"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { buildWhatsAppUrl, CLINIC } from "@/lib/clinic";
import { CONCERNS } from "@/lib/concerns";
import { TREATMENTS } from "@/lib/treatments";
import {
  ChevronDownIcon,
  ClockIcon,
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
  const mobileConcernsId = useId();
  const mobileTreatmentsId = useId();

  // Reset transient dropdowns and mobile drawer when React <Activity> hides this layout.
  useLayoutEffect(() => {
    return () => {
      setOpenMenu(null);
      setMobileOpen(false);
      setMobileSection(null);
      document.body.style.overflow = "";
    };
  }, []);

  // Lock body scroll while the mobile slide-over drawer is open.
  useEffect(() => {
    if (!mobileOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileOpen]);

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
  };

  return (
    <>
      <header
        ref={headerRef}
        className="sticky top-0 z-40 w-full border-b border-gold/40 bg-porcelain/95 backdrop-blur-sm"
      >
        {/* Top micro utility strip (desktop/tablet) */}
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

        {/* Main Header Bar — Mobile has ONLY Logo (left) and Hamburger (right) */}
        <div className="container-wide flex h-[72px] items-center justify-between gap-4 sm:h-[84px] lg:h-[96px]">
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
              className="h-[54px] w-auto object-contain sm:h-16 lg:h-[74px]"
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
                  setOpenMenu((prev) =>
                    prev === "concerns" ? null : "concerns"
                  )
                }
                className="inline-flex cursor-pointer items-center gap-1.5 py-2 text-[0.95rem] font-medium text-forest transition-colors hover:text-crimson"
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
                className="inline-flex cursor-pointer items-center gap-1.5 py-2 text-[0.95rem] font-medium text-forest transition-colors hover:text-crimson"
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

          {/* Right Action — Desktop CTA on lg+, Hamburger only on < lg */}
          <div className="flex items-center">
            <Link
              href="/book"
              onNavigate={closeAll}
              className="btn-primary hidden px-5 text-[0.95rem] lg:inline-flex"
            >
              Book a consultation
            </Link>

            <button
              type="button"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls={mobileDrawerId}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-md border border-gold/70 bg-surface text-forest transition-colors hover:bg-ivory lg:hidden"
            >
              <MenuIcon className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Permanently mounted smooth overlay slide-over drawer (never pushes page content) */}
      <div
        id={mobileDrawerId}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 z-50 transition-[visibility] duration-300 lg:hidden ${
          mobileOpen
            ? "visible pointer-events-auto"
            : "invisible pointer-events-none"
        }`}
      >
        {/* Fading backdrop */}
        <div
          aria-hidden="true"
          onClick={closeAll}
          className={`absolute inset-0 bg-forest/45 transition-opacity duration-300 ease-out ${
            mobileOpen ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Smooth right-edge slide-over panel */}
        <div
          className={`relative ml-auto flex h-full w-full max-w-[380px] flex-col bg-porcelain shadow-2xl transition-transform duration-300 ease-out ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* Drawer Header */}
          <div className="flex h-[72px] shrink-0 items-center justify-between border-b border-gold/35 bg-porcelain px-5">
            <Link
              href="/"
              onNavigate={closeAll}
              tabIndex={mobileOpen ? 0 : -1}
              className="flex items-center py-1"
              aria-label="Skin O' Wish Aesthetic Clinic home"
            >
              <Image
                src="/images/skinowish-logo.png"
                alt="Skin O' Wish By Dr. Vanita Panwar"
                width={160}
                height={112}
                className="h-12 w-auto object-contain"
              />
            </Link>
            <button
              type="button"
              aria-label="Close navigation menu"
              tabIndex={mobileOpen ? 0 : -1}
              onClick={closeAll}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-gold/60 bg-surface text-forest hover:bg-ivory"
            >
              <CloseIcon className="h-5 w-5" />
            </button>
          </div>

          {/* Scrollable Nav Body */}
          <nav
            aria-label="Mobile navigation"
            className="flex-1 overflow-y-auto px-5 py-3"
          >
            <div className="divide-y divide-gold/35">
              {/* Mobile Concerns Smooth Accordion */}
              <div className="py-1.5">
                <button
                  type="button"
                  aria-expanded={mobileSection === "concerns"}
                  aria-controls={mobileConcernsId}
                  tabIndex={mobileOpen ? 0 : -1}
                  onClick={() =>
                    setMobileSection((prev) =>
                      prev === "concerns" ? null : "concerns"
                    )
                  }
                  className="flex min-h-12 w-full cursor-pointer items-center justify-between py-2 text-left font-display text-[1.25rem] font-normal text-forest"
                >
                  <span>Concerns</span>
                  <ChevronDownIcon
                    className={`h-5 w-5 text-crimson transition-transform duration-200 ${
                      mobileSection === "concerns" ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  id={mobileConcernsId}
                  className={`grid transition-[grid-template-rows] duration-250 ease-out ${
                    mobileSection === "concerns"
                      ? "grid-rows-[1fr]"
                      : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="mb-3 rounded-md border border-gold/30 bg-ivory p-3">
                      <ul className="space-y-0.5">
                        {CONCERNS.map((concern) => (
                          <li key={concern.slug}>
                            <Link
                              href={`/concerns/${concern.slug}`}
                              onNavigate={closeAll}
                              tabIndex={
                                mobileOpen && mobileSection === "concerns"
                                  ? 0
                                  : -1
                              }
                              className="block rounded px-2.5 py-2 hover:bg-surface"
                            >
                              <span className="block text-[0.95rem] font-semibold text-forest">
                                {concern.title}
                              </span>
                              <span className="block text-[0.8rem] text-slate">
                                {concern.eyebrow}
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-2 border-t border-gold/30 px-2.5 pt-2">
                        <Link
                          href="/concerns"
                          onNavigate={closeAll}
                          tabIndex={
                            mobileOpen && mobileSection === "concerns" ? 0 : -1
                          }
                          className="link-editorial text-[0.9rem]"
                        >
                          View all 6 concerns
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Mobile Treatments Smooth Accordion */}
              <div className="py-1.5">
                <button
                  type="button"
                  aria-expanded={mobileSection === "treatments"}
                  aria-controls={mobileTreatmentsId}
                  tabIndex={mobileOpen ? 0 : -1}
                  onClick={() =>
                    setMobileSection((prev) =>
                      prev === "treatments" ? null : "treatments"
                    )
                  }
                  className="flex min-h-12 w-full cursor-pointer items-center justify-between py-2 text-left font-display text-[1.25rem] font-normal text-forest"
                >
                  <span>Treatments</span>
                  <ChevronDownIcon
                    className={`h-5 w-5 text-crimson transition-transform duration-200 ${
                      mobileSection === "treatments" ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  id={mobileTreatmentsId}
                  className={`grid transition-[grid-template-rows] duration-250 ease-out ${
                    mobileSection === "treatments"
                      ? "grid-rows-[1fr]"
                      : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="mb-3 rounded-md border border-gold/30 bg-ivory p-3">
                      <ul className="grid grid-cols-2 gap-1">
                        {TREATMENTS.map((treatment) => (
                          <li key={treatment.slug}>
                            <Link
                              href={`/treatments/${treatment.slug}`}
                              onNavigate={closeAll}
                              tabIndex={
                                mobileOpen && mobileSection === "treatments"
                                  ? 0
                                  : -1
                              }
                              className="block rounded px-2 py-2 text-[0.875rem] font-medium leading-snug text-forest hover:bg-surface hover:text-crimson"
                            >
                              {treatment.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-2 border-t border-gold/30 px-2 pt-2">
                        <Link
                          href="/treatments"
                          onNavigate={closeAll}
                          tabIndex={
                            mobileOpen && mobileSection === "treatments"
                              ? 0
                              : -1
                          }
                          className="link-editorial text-[0.9rem]"
                        >
                          Explore all 10 treatments
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="py-1.5">
                <Link
                  href="/about"
                  onNavigate={closeAll}
                  tabIndex={mobileOpen ? 0 : -1}
                  className="flex min-h-12 items-center py-2 font-display text-[1.25rem] font-normal text-forest hover:text-crimson"
                >
                  About Dr. Vanita Panwar
                </Link>
              </div>

              <div className="py-1.5">
                <Link
                  href="/contact"
                  onNavigate={closeAll}
                  tabIndex={mobileOpen ? 0 : -1}
                  className="flex min-h-12 items-center py-2 font-display text-[1.25rem] font-normal text-forest hover:text-crimson"
                >
                  Contact &amp; Directions
                </Link>
              </div>
            </div>
          </nav>

          {/* Pinned Drawer Footer */}
          <div className="shrink-0 space-y-3 border-t border-gold/40 bg-ivory p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
            <Link
              href="/book"
              onNavigate={closeAll}
              tabIndex={mobileOpen ? 0 : -1}
              className="btn-primary w-full"
            >
              Book a consultation
            </Link>
            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={mobileOpen ? 0 : -1}
                className="btn-outline w-full px-3 text-[0.9rem]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                WhatsApp
              </a>
              <a
                href={CLINIC.primaryPhoneHref}
                tabIndex={mobileOpen ? 0 : -1}
                className="btn-outline w-full px-3 text-[0.9rem]"
              >
                <PhoneIcon className="h-4 w-4" />
                Call clinic
              </a>
            </div>
            <p className="flex items-center justify-center gap-1.5 pt-1 text-[0.825rem] font-medium text-forest">
              <ClockIcon className="h-3.5 w-3.5 text-crimson" />
              {CLINIC.hours}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
