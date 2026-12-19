import React from "react";
import {
  COMPANY_INFO,
  NAV_LINKS,
  TERMS_SECTIONS,
} from "./data/termsData";

export function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F7F3EA] text-[#1E1C18] antialiased selection:bg-[#D8A35D]/30">
      {/* Top Bar + Hero Wrapper */}
      <div className="relative bg-[#14120F] text-white">
        {/* Background Wildlife Image */}
        <img
          src={COMPANY_INFO.heroImage}
          alt={COMPANY_INFO.heroAlt}
          className="absolute inset-0 h-full w-full object-cover object-center opacity-55"
        />
        {/* Dark Scrim for Text Legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/55 to-black/75" />

        {/* Navigation Bar */}
        <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <a
            href="#home"
            className="text-sm sm:text-base font-semibold tracking-tight text-white"
          >
            Sinamandla{" "}
            <span className="text-[#E0A95D] font-medium">Express Tours</span>
          </a>

          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-1 rounded-full bg-black/55 p-1 ring-1 ring-white/15 backdrop-blur-sm"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                aria-current={item.active ? "page" : undefined}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                  item.active
                    ? "bg-white text-[#14120F] shadow-sm"
                    : "text-white/80 hover:text-white"
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href="#reservations"
            className="inline-flex items-center gap-1 rounded-full border border-white/25 bg-black/45 px-4 py-1.5 text-xs font-medium text-white backdrop-blur-sm transition hover:border-[#E0A95D] hover:text-[#E0A95D]"
          >
            <span>Book Now</span>
            <span aria-hidden="true">↗</span>
          </a>
        </header>

        {/* Hero Content */}
        <section className="relative z-10 mx-auto max-w-5xl px-6 pt-14 pb-20 sm:pt-20 sm:pb-24">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-[1px] w-7 bg-[#E0A95D]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E0A95D]">
              Sinamandla Express Tours
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-white">
            Terms &amp; Conditions.
          </h1>

          <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-white/80">
            Official terms covering schedules, luggage, bookings and payments,
            travel documents, illness/disability disclosure, and photography.
          </p>
        </section>
      </div>

      {/* Main Legal Terms Body */}
      <main id="terms" className="flex-1 mx-auto w-full max-w-4xl px-6 py-12 sm:py-16">
        {/* Location Pill & Intro */}
        <div className="mb-10 border-b border-[#E5DEC9] pb-6">
          <span className="inline-block rounded bg-[#EFE7D4] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8C6226]">
            {COMPANY_INFO.locationBadge}
          </span>
          <p className="mt-3 text-xs sm:text-sm text-[#5C564C]">
            {COMPANY_INFO.intro}
          </p>
        </div>

        {/* Numbered Clauses */}
        <div className="space-y-10">
          {TERMS_SECTIONS.map((section) => (
            <article key={section.id} id={section.id} className="scroll-mt-8">
              <h2 className="text-base sm:text-lg font-bold text-[#1E1C18]">
                {section.number}. {section.title}
              </h2>

              <div className="mt-3 space-y-3.5 text-xs sm:text-sm leading-relaxed text-[#4A453D]">
                {section.paragraphs.map((text, idx) => (
                  <p key={idx}>{text}</p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </main>

      {/* Dark Footer */}
      <footer className="bg-[#171613] text-white/80">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 py-12 sm:grid-cols-12">
          <div className="sm:col-span-6 space-y-3">
            <div className="text-base font-semibold text-white">
              Sinamandla{" "}
              <span className="text-[#E0A95D] font-medium">Express Tours</span>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-white/65">
              {COMPANY_INFO.footerSummary}
            </p>
          </div>

          <div className="sm:col-span-3 space-y-2.5">
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E0A95D]">
              Explore
            </h3>
            <ul className="space-y-1.5 text-xs text-white/75">
              <li><a href="#home" className="hover:text-white">Home</a></li>
              <li><a href="#journeys" className="hover:text-white">Journeys</a></li>
              <li><a href="#reservations" className="hover:text-white">Reservations</a></li>
              <li><a href="#faq" className="hover:text-white">FAQ</a></li>
            </ul>
          </div>

          <div className="sm:col-span-3 space-y-2.5">
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E0A95D]">
              The Details
            </h3>
            <ul className="space-y-1.5 text-xs text-white/75">
              <li><a href="#terms" className="hover:text-white">Booking Terms</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="mx-auto max-w-6xl px-6 py-4 text-[11px] text-white/50">
            {COMPANY_INFO.copyrightLine}
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;