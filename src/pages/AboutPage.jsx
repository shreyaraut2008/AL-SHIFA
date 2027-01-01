import React from 'react';
import { Link } from 'react-router-dom';
import { clinicConfig } from '../config/clinicConfig';
import {
  LeafIcon,
  HeartIcon,
  ShieldPlusIcon,
  FamilyIcon,
  CalendarIcon,
  CheckCircleIcon,
  UserHeartIcon,
  HomeCrossIcon,
  ArrowRightIcon,
} from '../components/Icons';

const METRIC_ICONS = {
  calendar: CalendarIcon,
  family: FamilyIcon,
  shield: ShieldPlusIcon,
};

const DOCTOR_PILL_ICONS = {
  userHeart: UserHeartIcon,
  shield: ShieldPlusIcon,
  homeCross: HomeCrossIcon,
};

const PRINCIPLE_ICONS = {
  heart: HeartIcon,
  leaf: LeafIcon,
  family: FamilyIcon,
  shield: ShieldPlusIcon,
};

export default function AboutPage() {
  const { aboutPage, booking, hero } = clinicConfig;
  const { doctor } = aboutPage;

  return (
    <div className="overflow-x-clip bg-[#F7F6F1]">
      {/* 1. Curved Hero Section (2-Column) */}
      <section className="relative overflow-hidden bg-[#F7F6F1]">
        <div className="mx-auto max-w-[1440px] px-5 pt-8 pb-6 sm:px-6 sm:pt-12 lg:px-8 lg:py-0">
          <div className="grid grid-cols-1 items-center gap-8 lg:min-h-[420px] lg:grid-cols-12 lg:gap-0">
            {/* Left Column */}
            <div className="lg:col-span-5 lg:py-14 lg:pr-8">
              <div className="mb-4 flex items-center gap-3.5">
                <span className="text-[12px] font-bold tracking-[0.2em] text-[#264D2F] uppercase">
                  {aboutPage.eyebrow}
                </span>
                <span className="h-[1.5px] w-10 rounded-full bg-[#C89A2B]" aria-hidden="true" />
              </div>

              <h1 className="font-serif-display text-[38px] font-bold leading-[1.08] tracking-[-0.02em] text-[#194426] sm:text-[48px] lg:text-[54px]">
                <span className="block">{aboutPage.titleLine1}</span>
                <span className="block">
                  {aboutPage.titleLine2Prefix}
                  <em className="italic text-[#194426]">{aboutPage.titleLine2Accent}</em>
                </span>
              </h1>

              <p className="mt-5 max-w-md text-[15.5px] leading-relaxed text-[#4A564D] sm:text-[16px]">
                {aboutPage.subtitle}
              </p>

              {/* Inline 3-Item Metric Strip */}
              <div className="mt-8 grid grid-cols-3 divide-x divide-[#E2E5DF]">
                {aboutPage.trustStrip.map((item, idx) => {
                  const Icon = METRIC_ICONS[item.icon] || CalendarIcon;
                  return (
                    <div
                      key={item.id}
                      className={`flex flex-col items-center text-center ${
                        idx === 0 ? 'pr-3 sm:pr-5' : idx === 2 ? 'pl-3 sm:pl-5' : 'px-3 sm:px-5'
                      }`}
                    >
                      <Icon className="h-5 w-5 text-[#194426]" />
                      <span className="mt-2 text-[14px] font-bold text-[#194426] sm:text-[15px]">
                        {item.line1}
                      </span>
                      <span className="text-[12px] text-[#4A564D] sm:text-[12.5px]">
                        {item.line2}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Flush pre-curved signboard image */}
            <div className="relative lg:col-span-7 lg:self-stretch">
              <div className="relative h-full w-full overflow-hidden rounded-2xl lg:-mr-8 lg:w-[calc(100%+2rem)] lg:rounded-none">
                <img
                  src={aboutPage.heroImageSrc}
                  alt={aboutPage.heroImageAlt}
                  className="h-full w-full object-cover object-left lg:object-right"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Full-Width Dark Green Stats Bar */}
      <section className="py-4 sm:py-6">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl bg-[#194426] px-6 py-8 text-white shadow-[0_14px_36px_rgba(25,68,38,0.14)] sm:py-9">
            {/* Subtle leaf accents on both edges */}
            <svg
              className="pointer-events-none absolute -bottom-10 -left-8 h-36 w-36 text-[#E4EBD9]/12"
              viewBox="0 0 120 120"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M18 102C20 52 54 18 104 16c-2 50-36 84-86 86Z" />
            </svg>
            <svg
              className="pointer-events-none absolute -top-10 -right-8 h-36 w-36 rotate-180 text-[#E4EBD9]/12"
              viewBox="0 0 120 120"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M18 102C20 52 54 18 104 16c-2 50-36 84-86 86Z" />
            </svg>

            <div className="relative z-10 grid grid-cols-2 gap-y-7 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-white/20">
              {aboutPage.stats.map((stat) => (
                <div key={stat.label} className="px-4 text-center">
                  <p className="font-serif-display text-[32px] font-bold tracking-tight text-white sm:text-[40px]">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-[13px] font-medium text-[#E4EBD9] sm:text-[14px]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Our Story (3-Part Horizontal Row) */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left: Shelves Photo */}
            <div className="lg:col-span-4">
              <div className="overflow-hidden rounded-2xl bg-white p-2 shadow-[0_12px_32px_rgba(25,68,38,0.06)] ring-1 ring-[#E2E5DF]">
                <img
                  src={aboutPage.storyImageSrc}
                  alt={aboutPage.storyImageAlt}
                  className="aspect-[4/3] w-full rounded-xl object-cover"
                />
              </div>
            </div>

            {/* Center: Our Story Heading & Paragraph */}
            <div className="lg:col-span-5">
              <div className="mb-3 flex items-center gap-3">
                <span className="text-[12px] font-bold tracking-[0.2em] text-[#264D2F] uppercase">
                  {aboutPage.storyEyebrow}
                </span>
                <span className="h-[1.5px] w-10 rounded-full bg-[#C89A2B]" aria-hidden="true" />
              </div>

              <h2 className="font-serif-display text-[28px] font-bold leading-[1.18] tracking-[-0.01em] text-[#194426] sm:text-[32px]">
                <span className="block">{aboutPage.storyHeadingLine1}</span>
                <span className="block">
                  {aboutPage.storyHeadingLine2Prefix}
                  <em className="italic text-[#194426]">{aboutPage.storyHeadingLine2Accent}</em>
                </span>
              </h2>

              <p className="mt-4 text-[14.5px] leading-relaxed text-[#4A564D] sm:text-[15px]">
                {aboutPage.storyParagraph}
              </p>
            </div>

            {/* Right: 3 Stacked Checkmark Items */}
            <div className="border-t border-[#E2E5DF] pt-6 lg:col-span-3 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <ul className="space-y-4">
                {aboutPage.storyPoints.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#194426]" />
                    <span className="text-[14.5px] font-semibold leading-snug text-[#2F3A32]">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Doctor Spotlight Card (Dark Forest Green) */}
      <section className="pb-14 sm:pb-16">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl bg-[#194426] p-6 text-white shadow-[0_16px_40px_rgba(25,68,38,0.14)] sm:p-10 lg:p-12">
            {/* Subtle leaf watermark on right edge */}
            <svg
              className="pointer-events-none absolute -top-12 -right-10 h-60 w-60 rotate-180 text-[#E4EBD9]/12"
              viewBox="0 0 120 120"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M18 102C20 52 54 18 104 16c-2 50-36 84-86 86Z" />
            </svg>

            <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
              {/* Left: Rounded Portrait (object-top so face is never cropped) */}
              <div className="mx-auto w-full max-w-[290px] lg:col-span-4 lg:max-w-none">
                <div className="overflow-hidden rounded-2xl border border-[#E4E2DB] bg-[#F8F7F2] p-2">
                  <img
                    src={hero.panelSrc}
                    alt={hero.panelAlt}
                    className="aspect-[4/4.5] w-full rounded-xl bg-[#FCFBF8] object-cover object-[35%_top]"
                  />
                </div>
              </div>

              {/* Right: Details */}
              <div className="lg:col-span-8">
                <div className="flex items-center gap-3">
                  <span className="h-[1.5px] w-7 rounded-full bg-[#C89A2B]" aria-hidden="true" />
                  <span className="text-[12px] font-bold tracking-[0.18em] text-[#E4EBD9] uppercase">
                    {doctor.eyebrow}
                  </span>
                </div>

                <h2 className="font-serif-display mt-3 text-[32px] font-bold leading-tight text-white sm:text-[40px]">
                  {doctor.name}
                </h2>
                <p className="mt-1.5 text-[15px] font-medium text-[#E4EBD9]">
                  {doctor.credentials}
                </p>

                {/* Quote Callout Box */}
                <div className="mt-6 flex items-start gap-4 rounded-xl border border-white/20 bg-white/5 px-5 py-4 sm:px-6">
                  <span
                    className="font-serif-display shrink-0 text-[42px] leading-none font-bold text-[#C89A2B]"
                    aria-hidden="true"
                  >
                    “
                  </span>
                  <p className="font-serif-display pt-1 text-[17px] leading-relaxed italic text-white/95 sm:text-[18.5px]">
                    {doctor.quote}”
                  </p>
                </div>

                <p className="mt-5 max-w-2xl text-[14.5px] leading-relaxed text-white/80 sm:text-[15px]">
                  {doctor.bio}
                </p>

                {/* Bottom 3-Pill Strip */}
                <div className="mt-7 flex flex-wrap gap-3">
                  {doctor.highlights.map((item) => {
                    const Icon = DOCTOR_PILL_ICONS[item.icon] || ShieldPlusIcon;
                    return (
                      <span
                        key={item.id}
                        className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[13px] font-semibold text-[#E4EBD9]"
                      >
                        <Icon className="h-4 w-4 text-[#E9D7B1]" />
                        {item.label}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Our Principles (4-Column Grid) */}
      <section className="pb-12 sm:pb-14">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-8">
          <div className="mb-8">
            <div className="flex items-center gap-3.5">
              <span className="text-[12px] font-bold tracking-[0.2em] text-[#264D2F] uppercase">
                {aboutPage.principlesEyebrow}
              </span>
              <span className="h-[1.5px] w-10 rounded-full bg-[#C89A2B]" aria-hidden="true" />
            </div>
            <h2 className="font-serif-display mt-2.5 text-[28px] font-bold tracking-[-0.01em] text-[#194426] sm:text-[34px]">
              {aboutPage.principlesHeading}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {aboutPage.principles.map((item) => {
              const Icon = PRINCIPLE_ICONS[item.icon] || LeafIcon;
              return (
                <div
                  key={item.id}
                  className="rounded-2xl border border-[#E2E5DF] bg-white p-6 shadow-[0_10px_28px_rgba(25,68,38,0.05)]"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#E4EBD9]/75 text-[#194426]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 text-[17.5px] font-bold text-[#194426]">{item.title}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#4A564D]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Bottom CTA Banner */}
      <section className="pb-14 sm:pb-16">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl bg-[#194426] px-6 py-8 text-white shadow-[0_14px_36px_rgba(25,68,38,0.14)] sm:px-10 sm:py-10 lg:px-12">
            {/* Subtle decorative leaf accent on left */}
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
                    {aboutPage.cta.titleLine1} {aboutPage.cta.titleLine2Prefix}
                    <em className="italic text-[#E9D7B1]">{aboutPage.cta.titleLine2Accent}</em>
                  </h2>
                  <p className="mt-1.5 text-[14.5px] text-white/80 sm:text-[15.5px]">
                    {aboutPage.cta.subtitle}
                  </p>
                </div>
              </div>

              <Link
                to={booking.to}
                data-magnetic
                className="group inline-flex shrink-0 items-center gap-2.5 rounded-xl bg-[#E9D7B1] px-6 py-3.5 text-[15px] font-bold text-[#194426] shadow-xs transition-colors hover:bg-[#DFCA9A]"
              >
                <CalendarIcon className="h-4 w-4 text-[#194426]" />
                <span data-magnetic-label>{aboutPage.cta.buttonLabel}</span>
                <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
