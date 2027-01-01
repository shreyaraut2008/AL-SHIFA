import React from 'react';
import { Link } from 'react-router-dom';
import { reviewsData } from '../data/reviews';
import { clinicConfig } from '../config/clinicConfig';
import {
  FamilyIcon,
  MessageBubbleIcon,
  HeartIcon,
  GoogleGIcon,
  StarIcon,
  CalendarIcon,
  ArrowRightIcon,
} from '../components/Icons';

const HIGHLIGHT_ICONS = {
  family: FamilyIcon,
  message: MessageBubbleIcon,
  heart: HeartIcon,
};

function SectionDivider({ label }) {
  return (
    <div className="mb-8 flex items-center justify-center gap-4">
      <span className="h-px w-10 bg-[#C89A2B]/70 sm:w-20" aria-hidden="true" />
      <h2 className="font-serif-display text-center text-[26px] font-bold tracking-[-0.01em] text-[#194426] sm:text-[32px]">
        {label}
      </h2>
      <span className="h-px w-10 bg-[#C89A2B]/70 sm:w-20" aria-hidden="true" />
    </div>
  );
}

export default function TestimonialsPage() {
  const { booking } = clinicConfig;
  const { summary, highlights, reviews, cta } = reviewsData;

  return (
    <div className="overflow-x-clip bg-[#F7F6F1]">
      {/* 1. Hero / Page Header (2-Column Split) */}
      <section className="relative overflow-hidden bg-[#F7F6F1] pt-8 pb-16 sm:pt-12 sm:pb-20 lg:pt-14 lg:pb-24">
        {/* Right-side botanical card photo softly blended into #F7F6F1 */}
        <div className="pointer-events-none relative mx-auto mb-8 h-56 w-full sm:h-72 lg:absolute lg:inset-y-0 lg:right-0 lg:mb-0 lg:h-full lg:w-[52%]">
          <img
            src={reviewsData.heroImageSrc}
            alt={reviewsData.heroImageAlt}
            className="hero-image-blend h-full w-full object-cover object-center"
          />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#F7F6F1] via-[#F7F6F1]/60 to-transparent"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-8">
          <div className="max-w-xl">
            <div className="mb-4 flex items-center gap-3.5">
              <span className="text-[12px] font-bold tracking-[0.2em] text-[#264D2F] uppercase">
                {reviewsData.eyebrow}
              </span>
              <span className="h-[1.5px] w-10 rounded-full bg-[#C89A2B]" aria-hidden="true" />
            </div>

            <h1 className="font-serif-display text-[36px] font-bold leading-[1.1] tracking-[-0.02em] text-[#194426] sm:text-[48px] lg:text-[52px]">
              <span className="block">{reviewsData.titleLine1}</span>
              <span className="block">
                {reviewsData.titleLine2Prefix}
                <em className="italic text-[#194426]">{reviewsData.titleLine2Accent}</em>
              </span>
            </h1>

            <p className="mt-4 max-w-md text-[15.5px] leading-relaxed text-[#4A564D] sm:text-[16px]">
              {reviewsData.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* 2. Google Reviews Summary Strip (Centered Rounded Card) */}
      <div className="relative z-20 mx-auto -mt-10 max-w-4xl px-5 sm:-mt-12 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-5 rounded-2xl border border-[#E2E5DF] bg-white px-7 py-6 shadow-[0_12px_32px_rgba(25,68,38,0.07)] sm:flex-row sm:px-10">
          {/* Left: Google G + divider + platform */}
          <div className="flex items-center gap-4">
            <GoogleGIcon className="h-9 w-9 shrink-0" />
            <span className="h-8 w-px bg-[#E2E5DF]" aria-hidden="true" />
            <span className="text-[16px] font-bold text-[#194426] sm:text-[17px]">
              {summary.platform}
            </span>
          </div>

          {/* Center: Bold 5.0 / 5 */}
          <div className="flex items-baseline gap-1">
            <span className="font-serif-display text-[40px] font-bold leading-none text-[#194426] sm:text-[46px]">
              {summary.rating}
            </span>
            <span className="text-[22px] font-semibold text-[#4A564D]">/ {summary.outOf}</span>
          </div>

          {/* Right: 5 Gold Stars + count */}
          <div className="flex flex-col items-center sm:items-end">
            <div className="flex items-center gap-1 text-[#E3A92B]" aria-label="5 out of 5 stars">
              {[0, 1, 2, 3, 4].map((idx) => (
                <StarIcon key={idx} className="h-5 w-5" />
              ))}
            </div>
            <p className="mt-1 text-[13.5px] font-medium text-[#4A564D]">{summary.reviewCount}</p>
          </div>
        </div>
      </div>

      {/* 3. What Patients Appreciate (3-Column Highlights) */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-8">
          <SectionDivider label={reviewsData.highlightsHeading} />

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {highlights.map((item) => {
              const Icon = HIGHLIGHT_ICONS[item.icon] || HeartIcon;
              return (
                <div
                  key={item.id}
                  className="flex items-start gap-4 rounded-2xl border border-[#E2E5DF] bg-[#FCFAF5] p-6 shadow-[0_8px_22px_rgba(25,68,38,0.04)]"
                >
                  <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#E4EBD9] text-[#194426]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-[16.5px] font-bold text-[#194426]">{item.title}</h3>
                    <p className="mt-1 text-[13.5px] leading-relaxed text-[#4A564D]">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Patient Feedback (2x2 Quote Grid) */}
      <section className="pb-10 sm:pb-12">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-8">
          <SectionDivider label={reviewsData.feedbackHeading} />

          {Array.isArray(reviews) && reviews.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {reviews.map((review) => (
                <article
                  key={review.id}
                  className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E2E5DF] bg-[#FCFAF5] p-7 shadow-[0_10px_26px_rgba(25,68,38,0.05)] sm:p-8"
                >
                  {/* Subtle botanical corner tint */}
                  <svg
                    className="pointer-events-none absolute -right-5 -bottom-5 h-28 w-28 rotate-180 text-[#E4EBD9]/75"
                    viewBox="0 0 120 120"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M18 102C20 52 54 18 104 16c-2 50-36 84-86 86Z" />
                  </svg>

                  <div className="relative z-10 flex items-start gap-4">
                    <span
                      className="font-serif-display shrink-0 text-[48px] leading-none font-bold text-[#264D2F]"
                      aria-hidden="true"
                    >
                      “
                    </span>
                    <div>
                      <p className="text-[16px] leading-relaxed font-medium italic text-[#194426] sm:text-[17px]">
                        “{review.quote}”
                      </p>
                      {review.note && (
                        <p className="mt-2 text-[12.5px] text-[#4A564D]">{review.note}</p>
                      )}
                    </div>
                  </div>

                  <div className="relative z-10 mt-6 flex items-center gap-2.5 pl-12">
                    <GoogleGIcon className="h-4 w-4 shrink-0" />
                    <span className="text-[13px] font-medium text-[#4A564D]">
                      {review.attribution}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-[#E2E5DF] bg-white p-10 text-center text-[15px] text-[#4A564D]">
              {reviewsData.emptyFallback}
            </div>
          )}

          {/* 5. External Reviews Pill CTA */}
          <div className="mt-9 text-center">
            <a
              href={summary.googleUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full border border-[#194426]/35 bg-white px-6 py-3 text-[14px] font-semibold text-[#194426] shadow-xs transition-colors hover:border-[#194426] hover:bg-[#E4EBD9]/50"
            >
              <GoogleGIcon className="h-4 w-4 shrink-0" />
              <span>{reviewsData.externalCtaLabel} ↗</span>
            </a>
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
                    {cta.title}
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
