import React from 'react';
import { Link } from 'react-router-dom';
import { clinicConfig } from '../config/clinicConfig';
import {
  ClipboardCheckIcon,
  LeafIcon,
  RefreshCycleIcon,
  LotusIcon,
  ShieldPlusIcon,
  FamilyIcon,
  ClockIcon,
  CalendarIcon,
  ArrowRightIcon,
} from '../components/Icons';

const STEP_ICONS = {
  clipboard: ClipboardCheckIcon,
  leaf: LeafIcon,
  refresh: RefreshCycleIcon,
  lotus: LotusIcon,
};

const PRINCIPLE_ICONS = {
  shield: ShieldPlusIcon,
  family: FamilyIcon,
  leaf: LeafIcon,
  clock: ClockIcon,
};

export default function ApproachPage() {
  const { approachPage, booking } = clinicConfig;
  const { philosophy, cta } = approachPage;

  return (
    <div className="overflow-x-clip bg-[#F7F6F1]">
      {/* 1. Curved Hero Section (2-Column) */}
      <section className="relative overflow-hidden bg-[#F7F6F1]">
        <div className="mx-auto max-w-[1440px] px-5 pt-8 pb-10 sm:px-6 sm:pt-12 lg:px-8 lg:py-0">
          <div className="grid grid-cols-1 items-center gap-10 lg:min-h-[420px] lg:grid-cols-12 lg:gap-6">
            {/* Left Column */}
            <div className="lg:col-span-5 lg:py-14">
              <div className="mb-4 flex items-center gap-3.5">
                <span className="text-[12px] font-bold tracking-[0.2em] text-[#264D2F] uppercase">
                  {approachPage.eyebrow}
                </span>
                <span className="h-[1.5px] w-10 rounded-full bg-[#C89A2B]" aria-hidden="true" />
              </div>

              <h1 className="font-serif-display text-[36px] font-bold leading-[1.1] tracking-[-0.02em] text-[#194426] sm:text-[46px] lg:text-[52px]">
                <span className="block">{approachPage.titleLine1}</span>
                <span className="block">{approachPage.titleLine2}</span>
                <span className="block">
                  {approachPage.titleLine3Prefix}
                  <em className="italic text-[#194426]">{approachPage.titleLine3Accent}</em>
                </span>
              </h1>

              <p className="mt-5 max-w-md text-[15.5px] leading-relaxed text-[#4A564D] sm:text-[16px]">
                {approachPage.subtitle}
              </p>
            </div>

            {/* Right Column: Flush pre-curved hero image with built-in gold arc */}
            <div className="relative lg:col-span-7 lg:self-stretch">
              <div className="relative h-full w-full overflow-hidden rounded-2xl lg:-mr-8 lg:w-[calc(100%+2rem)] lg:rounded-none">
                <img
                  src={approachPage.heroImageSrc}
                  alt={approachPage.heroImageAlt}
                  className="h-full w-full object-cover object-left lg:object-right"
                />
                {/* Soft left edge blend to merge seamlessly with #F7F6F1 */}
                <div
                  className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#F7F6F1] via-[#F7F6F1]/70 to-transparent"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Our Treatment Process (4-Step Connected Timeline) */}
      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <div className="flex items-center justify-center gap-4">
              <span className="h-px w-12 bg-[#C89A2B]/70 sm:w-20" aria-hidden="true" />
              <h2 className="font-serif-display text-[30px] font-bold tracking-[-0.01em] text-[#194426] sm:text-[36px]">
                {approachPage.processHeading}
              </h2>
              <span className="h-px w-12 bg-[#C89A2B]/70 sm:w-20" aria-hidden="true" />
            </div>
            <p className="mx-auto mt-2.5 max-w-xl text-[15px] text-[#4A564D]">
              {approachPage.processSubtitle}
            </p>
          </div>

          <div className="relative grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {/* Vertical sage connector line on single-column mobile */}
            <div
              className="pointer-events-none absolute top-8 bottom-8 left-1/2 w-0.5 -translate-x-1/2 bg-[#C7D6BA]/80 sm:hidden"
              aria-hidden="true"
            />
            {/* Subtle curved sage connector arcs between the circular icons on desktop */}
            <svg
              className="pointer-events-none absolute top-4 left-[14%] hidden h-10 w-[72%] text-[#C7D6BA] lg:block"
              viewBox="0 0 900 40"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M0 24 Q150 2 300 24 T600 24 T900 24"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>

            {approachPage.steps.map((step) => {
              const Icon = STEP_ICONS[step.icon] || LeafIcon;
              return (
                <div
                  key={step.number}
                  className="relative z-10 flex flex-col items-center rounded-2xl bg-[#F7F6F1]/90 px-3 py-2 text-center sm:bg-transparent sm:p-0"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#E4EBD9] text-[#194426] shadow-xs ring-4 ring-[#F7F6F1]">
                    <Icon className="h-7 w-7" />
                  </div>
                  <span className="mt-4 font-serif-display text-[17px] font-bold tracking-wide text-[#C89A2B]">
                    {step.number}
                  </span>
                  <h3 className="mt-1 text-[17px] font-bold text-[#194426]">{step.title}</h3>
                  <p className="mt-2 max-w-[230px] text-[13.5px] leading-relaxed text-[#4A564D]">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Our Principles (Split Header + 4 Sage Cards) */}
      <section className="pb-14 sm:pb-16">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-8">
            {/* Left Header */}
            <div className="lg:col-span-3">
              <div className="mb-3 flex items-center gap-3">
                <span className="text-[12px] font-bold tracking-[0.2em] text-[#264D2F] uppercase">
                  {approachPage.principlesEyebrow}
                </span>
                <span className="h-[1.5px] w-10 rounded-full bg-[#C89A2B]" aria-hidden="true" />
              </div>

              <h2 className="font-serif-display text-[28px] font-bold leading-[1.18] tracking-[-0.01em] text-[#194426] sm:text-[32px]">
                <span className="block">{approachPage.principlesHeadingLine1}</span>
                <span className="block">
                  {approachPage.principlesHeadingLine2Prefix}
                  <em className="italic text-[#194426]">
                    {approachPage.principlesHeadingLine2Accent}
                  </em>
                </span>
              </h2>
            </div>

            {/* Right 4-Column Sage Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-9 lg:grid-cols-4">
              {approachPage.principles.map((item) => {
                const Icon = PRINCIPLE_ICONS[item.icon] || LeafIcon;
                return (
                  <div
                    key={item.id}
                    className="flex flex-col items-center rounded-2xl border border-[#D9E4CC] bg-[#E4EBD9]/55 px-5 py-6 text-center transition-colors hover:bg-[#E4EBD9]/80"
                  >
                    <div className="text-[#194426]">
                      <Icon className="h-7 w-7" />
                    </div>
                    <h3 className="mt-3.5 text-[15.5px] font-bold leading-snug text-[#194426]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-[#4A564D]">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Our Philosophy Quote Band (Horizontal Split Card) */}
      <section className="pb-10 sm:pb-12">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-2xl border border-[#E2E5DF] bg-[#F2EFE6]/85 shadow-[0_10px_28px_rgba(25,68,38,0.05)]">
            <div className="grid grid-cols-1 items-center lg:grid-cols-12">
              {/* Left Photo */}
              <div className="p-3 sm:p-4 lg:col-span-4">
                <img
                  src={philosophy.imageSrc}
                  alt={philosophy.imageAlt}
                  className="aspect-[16/10] w-full rounded-xl object-cover lg:aspect-[4/3]"
                />
              </div>

              {/* Right Quote */}
              <div className="relative px-6 pt-2 pb-8 sm:px-10 lg:col-span-8 lg:py-10">
                <div className="mb-3 flex items-center gap-3">
                  <span className="text-[12px] font-bold tracking-[0.2em] text-[#264D2F] uppercase">
                    {philosophy.eyebrow}
                  </span>
                  <span className="h-[1.5px] w-10 rounded-full bg-[#C89A2B]" aria-hidden="true" />
                </div>

                <div className="flex items-start gap-4">
                  <span
                    className="font-serif-display shrink-0 text-[54px] leading-none font-bold text-[#C89A2B]"
                    aria-hidden="true"
                  >
                    “
                  </span>
                  <div>
                    <blockquote className="font-serif-display text-[20px] leading-relaxed italic text-[#194426] sm:text-[23px]">
                      {philosophy.quote}
                    </blockquote>
                    <p className="mt-3 text-[14px] font-semibold text-[#194426]">
                      — {philosophy.attribution}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Bottom CTA Banner */}
      <section className="pb-14 sm:pb-16">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl bg-[#194426] px-6 py-8 text-white shadow-[0_14px_36px_rgba(25,68,38,0.14)] sm:px-10 sm:py-10 lg:px-12">
            {/* Subtle decorative botanical leaf on left */}
            <svg
              className="pointer-events-none absolute -bottom-10 -left-8 h-48 w-48 text-[#E4EBD9]/12"
              viewBox="0 0 120 120"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M18 102C20 52 54 18 104 16c-2 50-36 84-86 86Z" />
            </svg>

            <div className="relative z-10 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div className="flex items-start gap-6 lg:pl-10">
                <span className="hidden h-14 w-px bg-white/25 lg:block" aria-hidden="true" />
                <div>
                  <h2 className="font-serif-display text-[26px] font-bold leading-snug text-white sm:text-[32px]">
                    {cta.titleLine1}{' '}
                    <em className="italic text-[#E9D7B1]">{cta.titleAccent}</em>
                  </h2>
                  <p className="mt-1.5 text-[14.5px] text-white/80 sm:text-[15.5px]">
                    {cta.subtitle}
                  </p>
                </div>
              </div>

              <Link
                to={booking.to}
                data-magnetic
                className="group inline-flex shrink-0 items-center gap-2.5 rounded-xl bg-[#E9D7B1] px-6 py-3.5 text-[15px] font-bold text-[#194426] shadow-xs transition-colors hover:bg-[#DFCA9A]"
              >
                <CalendarIcon className="h-4 w-4 text-[#194426]" />
                <span data-magnetic-label>{cta.buttonLabel}</span>
                <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
