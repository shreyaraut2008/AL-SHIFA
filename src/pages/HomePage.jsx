import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { clinicConfig } from '../config/clinicConfig';
import { reviewsData } from '../data/reviews';
import {
  CalendarIcon,
  ArrowRightIcon,
  LeafIcon,
  FamilyIcon,
  ShieldPlusIcon,
  HeartIcon,
  LotusIcon,
  MortarPestleIcon,
  RefreshCycleIcon,
  StethoscopeIcon,
  HomeCrossIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from '../components/Icons';
import Hero from '../components/Hero';
import TrustBar from '../components/TrustBar';
import useVelocityTilt from '../hooks/useVelocityTilt';

const BADGE_ICONS = {
  calendar: CalendarIcon,
  family: FamilyIcon,
  leaf: LeafIcon,
};

const APPROACH_ICONS = {
  lotus: LotusIcon,
  mortar: MortarPestleIcon,
  refresh: RefreshCycleIcon,
};

const HIGHLIGHT_ICONS = {
  stethoscope: StethoscopeIcon,
  family: FamilyIcon,
  shield: ShieldPlusIcon,
};

const SERVICE_ICONS = {
  stethoscope: StethoscopeIcon,
  calendar: CalendarIcon,
  mortar: MortarPestleIcon,
  homeCross: HomeCrossIcon,
};

export default function HomePage() {
  const { homePage, booking, hero } = clinicConfig;
  const { aboutPreview, approachStrip, doctorBand, servicesPreview, testimonialsBand, bottomCta } =
    homePage;

  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const reviewItems = Array.isArray(reviewsData.reviews) ? reviewsData.reviews : [];
  const totalTestimonials = reviewItems.length;

  const handlePrev = () => {
    if (!totalTestimonials) return;
    setActiveTestimonial((prev) => (prev - 1 + totalTestimonials) % totalTestimonials);
  };

  const handleNext = () => {
    if (!totalTestimonials) return;
    setActiveTestimonial((prev) => (prev + 1) % totalTestimonials);
  };
  const velocityTiltProps = useVelocityTilt((direction) => {
    if (direction < 0) handlePrev();
    else handleNext();
  });

  const currentQuote = totalTestimonials > 0 ? reviewItems[activeTestimonial % totalTestimonials] : null;

  return (
    <div className="overflow-x-clip bg-[#F7F6F1]">
      <Hero />
      <TrustBar />

      {/* 2. About Preview (2-Column) */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl bg-white p-2 shadow-[0_12px_32px_rgba(25,68,38,0.06)] ring-1 ring-[#E2E5DF]">
                <img
                  src={aboutPreview.imageSrc}
                  alt={aboutPreview.imageAlt}
                  className="aspect-[16/10] w-full rounded-xl object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="mb-3.5 flex items-center gap-3.5">
                <span className="text-[12px] font-bold tracking-[0.2em] text-[#264D2F] uppercase">
                  {aboutPreview.eyebrow}
                </span>
                <span className="h-[1.5px] w-10 rounded-full bg-[#C89A2B]" aria-hidden="true" />
              </div>

              <h2 className="font-serif-display text-[30px] font-bold leading-[1.16] tracking-[-0.015em] text-[#194426] sm:text-[38px]">
                {aboutPreview.heading}
              </h2>

              <p className="mt-4 max-w-2xl text-[15.5px] leading-relaxed text-[#4A564D]">
                {aboutPreview.description}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-5 sm:gap-7">
                {aboutPreview.badges.map((badge) => {
                  const Icon = BADGE_ICONS[badge.icon] || LeafIcon;
                  return (
                    <span
                      key={badge.id}
                      className="inline-flex items-center gap-2 text-[14px] font-medium text-[#2F3A32]"
                    >
                      <Icon className="h-5 w-5 text-[#194426]" />
                      <span>{badge.label}</span>
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Our Approach Strip (Full-Width Dark Green Band) */}
      <section className="pb-14 sm:pb-16">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl bg-[#194426] px-6 py-9 text-white shadow-[0_14px_36px_rgba(25,68,38,0.14)] sm:px-10 sm:py-10 lg:px-12">
            {/* Subtle decorative leaf accent on left */}
            <svg
              className="pointer-events-none absolute -bottom-12 -left-10 h-48 w-48 text-[#E4EBD9]/12"
              viewBox="0 0 120 120"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M18 102C20 52 54 18 104 16c-2 50-36 84-86 86Z" />
            </svg>

            <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
              {/* Left */}
              <div className="lg:col-span-4">
                <div className="mb-3 flex items-center gap-3">
                  <span className="text-[12px] font-bold tracking-[0.2em] text-[#E4EBD9] uppercase">
                    {approachStrip.eyebrow}
                  </span>
                  <span className="h-[1.5px] w-10 rounded-full bg-[#C89A2B]" aria-hidden="true" />
                </div>
                <h2 className="font-serif-display text-[26px] font-semibold leading-[1.2] text-white sm:text-[30px]">
                  {approachStrip.heading}
                </h2>
              </div>

              {/* Right: 3 Horizontal Columns with thin dividers */}
              <div className="grid grid-cols-1 gap-6 divide-y divide-white/15 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-y-0 lg:col-span-8">
                {approachStrip.steps.map((step, idx) => {
                  const Icon = APPROACH_ICONS[step.icon] || LotusIcon;
                  return (
                    <div
                      key={step.id}
                      className={`text-center ${
                        idx > 0 ? 'pt-6 sm:px-5 sm:pt-0' : 'sm:pr-5'
                      }`}
                    >
                      <div className="mx-auto inline-flex h-10 w-10 items-center justify-center text-[#E9D7B1]">
                        <Icon className="h-7 w-7" />
                      </div>
                      <h3 className="mt-2.5 text-[16px] font-bold text-white">{step.title}</h3>
                      <p className="mx-auto mt-1 max-w-[200px] text-[13px] leading-relaxed text-white/75">
                        {step.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Meet Your Doctor Band (Balanced 3-Part Horizontal Row) */}
      <section className="pb-14 sm:pb-16">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-[#E2E5DF] bg-white p-6 shadow-[0_12px_32px_rgba(25,68,38,0.06)] sm:p-8 lg:grid-cols-12 lg:gap-10">
            {/* Left: Compact Well-Proportioned Doctor Portrait */}
            <div className="mx-auto w-full max-w-[260px] lg:col-span-3 lg:max-w-none">
              <div className="overflow-hidden rounded-2xl border border-[#E4E2DB] bg-[#F8F7F2] p-2">
                <img
                  src={hero.panelSrc}
                  alt={hero.panelAlt}
                  className="aspect-[4/4.4] w-full rounded-xl bg-[#FCFBF8] object-cover object-[35%_top]"
                />
              </div>
            </div>

            {/* Center: Name, Credentials, Quote, Bio & CTA */}
            <div className="lg:col-span-5">
              <div className="mb-3 flex items-center gap-3">
                <span className="text-[12px] font-bold tracking-[0.2em] text-[#264D2F] uppercase">
                  {doctorBand.eyebrow}
                </span>
                <span className="h-[1.5px] w-10 rounded-full bg-[#C89A2B]" aria-hidden="true" />
              </div>

              <h2 className="font-serif-display text-[30px] font-bold leading-tight text-[#194426] sm:text-[36px]">
                {doctorBand.name}
              </h2>

              <div className="mt-3 flex flex-wrap items-center gap-2.5">
                <span className="text-[14.5px] font-semibold text-[#2F3A32]">
                  {doctorBand.credentials}
                </span>
                <span className="rounded-full border border-[#8A4142]/30 bg-[#FCFBF8] px-3.5 py-1 text-[12.5px] font-bold text-[#703839] tabular-nums">
                  {doctorBand.regBadge}
                </span>
                <span className="rounded-full bg-[#E4EBD9] px-3.5 py-1 text-[12.5px] font-semibold text-[#264D2F]">
                  {doctorBand.experienceBadge}
                </span>
              </div>

              <p className="mt-4 text-[15px] leading-relaxed text-[#4A564D]">{doctorBand.bio}</p>

              <blockquote className="font-serif-display mt-4 border-l-2 border-[#C89A2B] pl-4 text-[16px] italic text-[#194426]">
                “{doctorBand.quote}”
              </blockquote>

              <div className="mt-5">
                <Link
                  to="/about"
                  className="group inline-flex items-center gap-2 text-[14px] font-bold text-[#194426] transition-colors hover:text-[#264D2F]"
                >
                  <span>About the Doctor</span>
                  <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            {/* Right: Rich Stacked Highlight Card */}
            <div className="lg:col-span-4">
              <div className="divide-y divide-[#E2E5DF] rounded-2xl border border-[#E2E5DF] bg-[#F2EFE6] px-6 py-2">
                {doctorBand.highlights.map((item) => {
                  const Icon = HIGHLIGHT_ICONS[item.icon] || ShieldPlusIcon;
                  return (
                    <div key={item.id} className="flex items-start gap-4 py-4">
                      <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#194426] shadow-xs ring-1 ring-[#E2E5DF]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-[14.5px] font-bold text-[#194426]">
                          {item.line1} {item.line2}
                        </p>
                        <p className="mt-0.5 text-[13px] leading-relaxed text-[#4A564D]">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Services & Pricing Preview */}
      <section className="pb-14 sm:pb-16">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
            {/* Left Copy Column */}
            <div className="lg:col-span-4">
              <div className="mb-3.5 flex items-center gap-3">
                <span className="text-[12px] font-bold tracking-[0.2em] text-[#264D2F] uppercase">
                  {servicesPreview.eyebrow}
                </span>
                <span className="h-[1.5px] w-10 rounded-full bg-[#C89A2B]" aria-hidden="true" />
              </div>

              <h2 className="font-serif-display text-[28px] font-bold leading-[1.18] tracking-[-0.01em] text-[#194426] sm:text-[32px]">
                {servicesPreview.heading}
              </h2>

              <p className="mt-3.5 text-[14.5px] leading-relaxed text-[#4A564D]">
                {servicesPreview.description}
              </p>

              <div className="mt-6">
                <Link
                  to="/services"
                  className="group inline-flex items-center gap-2 rounded-full border border-[#C89A2B]/60 bg-[#F2EFE6] px-5 py-2.5 text-[13.5px] font-bold text-[#194426] transition-colors hover:bg-[#E9D7B1]"
                >
                  <span>{servicesPreview.ctaLabel}</span>
                  <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            {/* Right 4-Card Pricing Grid */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4">
              {servicesPreview.items.map((item) => {
                const Icon = SERVICE_ICONS[item.icon] || StethoscopeIcon;
                return (
                  <div
                    key={item.id}
                    className="flex flex-col items-center justify-between rounded-2xl border border-[#E2E5DF] bg-[#F2EFE6]/70 p-5 text-center shadow-[0_8px_22px_rgba(25,68,38,0.04)] transition-colors hover:bg-white"
                  >
                    <div className="text-[#194426]">
                      <Icon className="h-7 w-7" />
                    </div>
                    <div className="my-4">
                      <h3 className="text-[15px] font-bold text-[#194426]">{item.title}</h3>
                      <p className="mt-0.5 text-[12.5px] text-[#4A564D]">{item.subtitle}</p>
                    </div>
                    <span className="inline-flex w-full items-center justify-center rounded-full border border-[#E4E2DB] bg-[#FCFBF8] px-3 py-1.5 text-[13.5px] font-bold text-[#202923] tabular-nums">
                      {item.price}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Testimonials Band (Dark Green) */}
      <section className="pb-10 sm:pb-12">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl bg-[#194426] px-6 py-9 text-white shadow-[0_14px_36px_rgba(25,68,38,0.14)] sm:px-10 sm:py-10 lg:px-12">
            {/* Subtle botanical leaf accent on left */}
            <svg
              className="pointer-events-none absolute -bottom-10 -left-8 h-44 w-44 text-[#E4EBD9]/12"
              viewBox="0 0 120 120"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M18 102C20 52 54 18 104 16c-2 50-36 84-86 86Z" />
            </svg>

            <div className="relative z-10 grid grid-cols-1 items-center gap-7 lg:grid-cols-12">
              {/* Left */}
              <div className="lg:col-span-3">
                <p className="text-[12px] font-bold tracking-[0.2em] text-[#E4EBD9] uppercase">
                  {testimonialsBand.eyebrow}
                </p>
                <h2 className="font-serif-display mt-2 text-[28px] font-semibold leading-tight text-white sm:text-[32px]">
                  {testimonialsBand.heading}
                </h2>
              </div>

              {/* Center: White Rounded Quote Card */}
              <div className="lg:col-span-7">
                {currentQuote ? (
                  <div
                    {...velocityTiltProps}
                    className="flex items-start gap-4 rounded-2xl bg-white p-6 text-[#2F3A32] shadow-sm sm:gap-5 sm:p-7"
                  >
                    <span
                      className="font-serif-display shrink-0 text-[52px] leading-none font-bold text-[#C89A2B]"
                      aria-hidden="true"
                    >
                      “
                    </span>
                    <div>
                      <p className="text-[14.5px] leading-relaxed italic text-[#2F3A32] sm:text-[15.5px]">
                        {currentQuote.quote}
                      </p>
                      <p className="mt-3 text-[13px] font-semibold text-[#4A564D]">
                        — {currentQuote.attribution}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="rounded-2xl bg-white p-6 text-center text-[#2F3A32] shadow-sm sm:p-7">
                    <p className="text-[14.5px] text-[#4A564D]">{reviewsData.emptyFallback}</p>
                    <a
                      href={reviewsData.summary.googleUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-4 inline-flex items-center rounded-full bg-[#194426] px-5 py-2 text-[13.5px] font-semibold text-white hover:bg-[#12331C]"
                    >
                      {reviewsData.externalCtaLabel} ↗
                    </a>
                  </div>
                )}
              </div>

              {/* Right: Prev/Next Arrows & Pagination Dots */}
              {totalTestimonials > 1 && (
                <div className="flex flex-row items-center justify-center gap-4 lg:col-span-2 lg:flex-col">
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous testimonial"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:bg-white/15"
                    >
                      <ChevronLeftIcon className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next testimonial"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#E9D7B1] text-[#194426] transition-colors hover:bg-[#DFCA9A]"
                    >
                      <ChevronRightIcon className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    {reviewItems.map((item, idx) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveTestimonial(idx)}
                        aria-label={`Show testimonial ${idx + 1}`}
                        className={`h-2 rounded-full transition-all ${
                          idx === activeTestimonial ? 'w-5 bg-[#E9D7B1]' : 'w-2 bg-white/35'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Bottom Booking Strip */}
      <section className="pb-14 sm:pb-16">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#E2E5DF] bg-[#F2EFE6] px-6 py-6 sm:px-10 sm:py-7 lg:flex-row lg:items-center">
            <div className="flex items-center gap-4">
              <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-[#194426] ring-1 ring-[#E2E5DF]">
                <CalendarIcon className="h-6 w-6" />
              </div>
              <h2 className="font-serif-display text-[22px] font-bold leading-snug text-[#194426] sm:text-[26px]">
                {bottomCta.heading}
              </h2>
            </div>

            <div className="hidden h-10 w-px bg-[#D7D8D0] lg:block" aria-hidden="true" />

            <p className="max-w-md text-[14.5px] leading-relaxed text-[#4A564D]">
              {bottomCta.description}
            </p>

            <Link
              to={booking.to}
              data-magnetic
              className="group inline-flex shrink-0 items-center gap-2.5 rounded-full bg-[#194426] px-6 py-3.5 text-[14.5px] font-medium text-white transition-colors hover:bg-[#12331C]"
            >
              <CalendarIcon className="h-4 w-4 text-white/90" />
              <span data-magnetic-label>{bottomCta.buttonLabel}</span>
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
