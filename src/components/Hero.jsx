import React from 'react';
import { Link } from 'react-router-dom';
import { clinicConfig } from '../config/clinicConfig';
import {
  ArrowRightIcon,
  CalendarIcon,
  FamilyIcon,
  MortarPestleIcon,
} from './Icons';

function RegistrationIcon({ className = 'h-6 w-6' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <circle cx="8" cy="10" r="2" />
      <path d="M5.5 16c.5-1.7 1.3-2.5 2.5-2.5s2 .8 2.5 2.5M14 9h4M14 13h4M14 17h2" />
    </svg>
  );
}

export default function Hero() {
  const { hero, booking } = clinicConfig;

  const credentials = [
    {
      id: 'qualification',
      label: hero.qualification,
      Icon: MortarPestleIcon,
    },
    {
      id: 'registration',
      label: `Registration No. ${hero.registrationNo}`,
      Icon: RegistrationIcon,
    },
    {
      id: 'practice',
      label: hero.practiceTitle,
      Icon: FamilyIcon,
    },
  ];

  return (
    <section
      id="home"
      className="relative isolate flex flex-col overflow-x-hidden bg-[#F8F7F2] pt-8 pb-16 sm:pt-12 sm:pb-20 md:overflow-hidden lg:min-h-[526px] lg:pt-0 lg:pb-0"
    >
      <div className="relative order-2 mx-auto mt-8 hidden aspect-[849/576] w-full overflow-hidden bg-[#F8F7F2] md:block lg:absolute lg:inset-y-0 lg:right-0 lg:mt-0 lg:aspect-auto lg:h-full lg:w-[53%]">
        <img
          src={hero.panelSrc}
          alt={hero.panelAlt}
          className="absolute inset-0 h-full w-full object-cover object-top"
        />
      </div>

      <div className="relative z-10 order-1 mx-auto grid max-w-[1440px] grid-cols-1 px-5 sm:px-6 lg:min-h-[526px] lg:grid-cols-2 lg:items-center lg:px-8">
        <div className="max-w-[690px] lg:py-12 lg:pr-5">
          <div className="grid grid-cols-[1.05fr_0.95fr] items-end gap-3 md:block">
            <div>
              <div className="mb-5 flex items-center gap-2 md:gap-4">
                <span className="text-[12px] font-bold tracking-[0.22em] text-[#194426] uppercase sm:text-[13px]">
                  {hero.eyebrow}
                </span>
                <span className="h-[2px] w-12 bg-[#C89A2B]" aria-hidden="true" />
              </div>

              <h1 className="font-serif-display text-[24px] font-bold leading-[1.05] tracking-[-0.035em] text-[#17271E] sm:text-[28px] md:text-[54px] lg:text-[clamp(48px,4vw,64px)]">
                <span className="block">{hero.headlineLine1}</span>
                <span className="block text-[#1F6E1E]">{hero.doctorName}</span>
              </h1>

              <p className="mt-5 max-w-[560px] text-[12px] leading-relaxed text-[#26362D] sm:text-[13px] md:text-[18px]">
                {hero.description}
              </p>
            </div>

            <div className="relative mt-5 h-[200px] w-full -mr-4 overflow-hidden rounded-tl-[88px] rounded-bl-2xl border border-[#E4E2DB] bg-[#F8F7F2] sm:-mr-6 sm:h-[225px] md:mr-0 md:mt-0 md:h-auto md:hidden">
              <img
                src={hero.panelSrc}
                alt={hero.panelAlt}
                className="h-full w-full object-cover object-[35%_top]"
              />
            </div>
          </div>

          <div className="mt-7 flex flex-col gap-3 md:flex-row md:flex-wrap md:items-center">
            <Link
              to={booking.to}
              data-magnetic
              className="group inline-flex min-h-[48px] w-full items-center justify-center gap-3 rounded-full bg-[#0C3B1A] px-6 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-[#194426] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#194426] md:w-auto sm:text-[15px]"
            >
              <CalendarIcon className="h-5 w-5 shrink-0" />
              <span data-magnetic-label>{hero.primaryCta}</span>
              <ArrowRightIcon className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
            <Link
              to="/services"
              className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full border border-[#194426] bg-[#F8F7F2]/80 px-6 py-3 text-[14px] font-semibold text-[#194426] transition-colors hover:bg-[#E4EBD9] md:w-auto sm:text-[15px]"
            >
              {hero.secondaryCta}
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 text-[#123F26] md:mt-7 md:flex md:flex-wrap md:items-center md:gap-x-0 md:gap-y-4">
            {credentials.map(({ id, label, Icon }, index) => (
              <div
                key={id}
                className={`flex min-h-10 items-center gap-2 rounded-xl border border-[#E4E2DB] bg-[#FCFBF8] p-3 transition-colors hover:border-[#C9C6BC] md:min-h-8 md:rounded-none md:border-0 md:bg-transparent md:p-0 ${
                  index === 2 ? 'col-span-2 md:col-span-1' : ''
                } ${
                  index === 0
                    ? 'md:pr-4'
                    : 'md:border-l md:border-[#194426]/25 md:px-4'
                }`}
              >
                <Icon className="h-5 w-5 shrink-0 md:h-6 md:w-6" />
                <span className="max-w-[220px] text-[12px] font-medium leading-snug text-[#26362D] md:text-[13px]">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
