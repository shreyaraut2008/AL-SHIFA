import React from 'react';
import { Link } from 'react-router-dom';
import { clinicConfig } from '../config/clinicConfig';
import { ArrowRightIcon } from './Icons';

export default function Hero() {
  const { hero, booking } = clinicConfig;

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#F7F6F1] pt-6 pb-20 sm:pt-10 sm:pb-24 lg:pt-12 lg:pb-28"
    >
      {/* Right-column Hero Image Layer (Desktop: occupies right ~54% and fades seamlessly left) */}
      <div className="pointer-events-none relative mx-auto mb-8 h-64 w-full sm:h-80 lg:pointer-events-auto lg:absolute lg:inset-y-0 lg:right-0 lg:mb-0 lg:h-full lg:w-[56%]">
        <img
          src={hero.imageSrc}
          alt={hero.imageAlt}
          className="hero-image-blend h-full w-full object-cover object-center lg:object-right"
        />
        {/* Subtle bottom cream fade so the floating trust bar sits cleanly over the transition */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#F7F6F1] via-[#F7F6F1]/50 to-transparent lg:h-24"
          aria-hidden="true"
        />
        {/* Subtle top cream fade on desktop to integrate with navbar */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 hidden h-16 bg-gradient-to-b from-[#F7F6F1]/80 to-transparent lg:block"
          aria-hidden="true"
        />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-8">
        <div className="max-w-xl lg:py-10">
          {/* Soft Sage Pill Badge + Subtle Hairline */}
          <div className="mb-6 flex items-center gap-4">
            <span className="inline-flex items-center rounded-full bg-[#E4EBD9] px-4 py-1.5 text-[13px] font-medium text-[#264D2F]">
              {hero.badge}
            </span>
            <span className="hidden h-px flex-1 max-w-[140px] bg-[#E2E5DF] sm:block" />
          </div>

          {/* Main H1 Headline */}
          <h1 className="text-[40px] font-extrabold leading-[1.08] tracking-[-0.025em] text-[#194426] sm:text-[52px] lg:text-[58px]">
            <span className="block">{hero.headlineLine1}</span>
            <span className="block">
              {hero.headlineLine2Prefix}
              <span className="text-[#4D8B31]">{hero.headlineLine2Accent}</span>
            </span>
          </h1>

          {/* Subheading & Supporting Copy */}
          <p className="mt-6 text-[18px] font-semibold text-[#2F3A32] sm:text-[20px]">
            {hero.subheading}
          </p>
          <p className="mt-2 max-w-md text-[15px] leading-relaxed text-[#4A564D] sm:text-[16px]">
            {hero.description}
          </p>

          {/* Primary CTA */}
          <div className="mt-8">
            <Link
              to={booking.to}
              className="group inline-flex items-center gap-3 rounded-full bg-[#194426] px-7 py-3.5 text-[15px] font-medium text-white shadow-sm transition-all duration-200 hover:bg-[#12331C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#194426]"
            >
              <span>{booking.heroLabel}</span>
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
