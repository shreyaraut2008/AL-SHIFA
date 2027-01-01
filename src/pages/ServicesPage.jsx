import React from 'react';
import { Link } from 'react-router-dom';
import { clinicConfig } from '../config/clinicConfig';
import {
  LeafIcon,
  ShieldPlusIcon,
  FamilyIcon,
  CalendarIcon,
  ArrowRightIcon,
  MapPinIcon,
  StethoscopeIcon,
  MortarPestleIcon,
  HomeCrossIcon,
  LungsIcon,
  StomachIcon,
  SkinCareIcon,
  ScaleBalanceIcon,
  ChildFaceIcon,
  JointBoneIcon,
  LotusIcon,
  FemaleIcon,
  HeartPulseIcon,
} from '../components/Icons';

const HERO_BADGE_ICONS = {
  leaf: LeafIcon,
  shield: ShieldPlusIcon,
  family: FamilyIcon,
};

const PACKAGE_ICONS = {
  stethoscope: StethoscopeIcon,
  calendar: CalendarIcon,
  mortar: MortarPestleIcon,
  homeCross: HomeCrossIcon,
};

const CONDITION_ICONS = {
  lungs: LungsIcon,
  stomach: StomachIcon,
  skin: SkinCareIcon,
  scale: ScaleBalanceIcon,
  child: ChildFaceIcon,
  shield: ShieldPlusIcon,
  joint: JointBoneIcon,
  lotus: LotusIcon,
  female: FemaleIcon,
  heartPulse: HeartPulseIcon,
};

const TRUST_ICONS = {
  family: FamilyIcon,
  leaf: LeafIcon,
  shield: ShieldPlusIcon,
  mapPin: MapPinIcon,
};

function SectionDivider({ label }) {
  return (
    <div className="mb-9 flex items-center justify-center gap-4">
      <span className="h-px w-12 bg-[#C89A2B]/70 sm:w-20" aria-hidden="true" />
      <span className="text-center text-[12px] font-bold tracking-[0.2em] text-[#194426] uppercase sm:text-[13px]">
        {label}
      </span>
      <span className="h-px w-12 bg-[#C89A2B]/70 sm:w-20" aria-hidden="true" />
    </div>
  );
}

export default function ServicesPage() {
  const { servicesPage, booking } = clinicConfig;

  return (
    <div className="relative overflow-x-clip bg-[#F7F6F1]">
      {/* Section 1: Hero Header Banner */}
      <section className="w-full overflow-hidden border-b border-[#E5E9E2] bg-[#194426]">
        <img
          src={servicesPage.heroImageSrc}
          alt={servicesPage.heroImageAlt}
          className="block h-auto w-full object-cover"
        />
      </section>

      {/* Section 2: Consultation & Care Services */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-8">
          <SectionDivider label={servicesPage.packagesHeading} />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {servicesPage.packages.map((pkg) => {
              const Icon = PACKAGE_ICONS[pkg.icon] || StethoscopeIcon;
              return (
                <div
                  key={pkg.id}
                  className="flex flex-col rounded-2xl border border-[#E5E9E2] bg-white p-6 shadow-[0_10px_28px_rgba(25,68,38,0.05)] transition-shadow hover:shadow-[0_14px_34px_rgba(25,68,38,0.09)]"
                >
                  {/* Top row: dark green icon badge + title */}
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#194426] text-white">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h2 className="text-[16.5px] font-bold leading-snug text-[#194426]">
                      {pkg.title}
                    </h2>
                  </div>

                  {/* Price Pill */}
                  <div className="mt-5">
                    <span className="inline-flex w-full items-center justify-center rounded-lg bg-[#E4EBD9]/75 px-4 py-2 text-[17px] font-bold tracking-tight text-[#194426]">
                      {pkg.price}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="mt-4 text-[13.5px] leading-relaxed text-[#4A564D]">
                    {pkg.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 3: Areas of Care (Conditions We Commonly Treat) */}
      <section className="relative pb-14 sm:pb-16">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-8">
          <div className="mb-9 text-center">
            <div className="mb-4 flex items-center justify-center gap-4">
              <span className="h-px w-12 bg-[#C89A2B]/70 sm:w-20" aria-hidden="true" />
              <span className="text-[12px] font-bold tracking-[0.2em] text-[#194426] uppercase sm:text-[13px]">
                {servicesPage.areasEyebrow}
              </span>
              <span className="h-px w-12 bg-[#C89A2B]/70 sm:w-20" aria-hidden="true" />
            </div>

            <h2 className="font-serif-display text-[30px] font-bold tracking-[-0.01em] text-[#194426] sm:text-[36px]">
              {servicesPage.areasHeading}
            </h2>
            <p className="mx-auto mt-2.5 max-w-xl text-[15px] text-[#4A564D]">
              {servicesPage.areasSubtitle}
            </p>
          </div>

          {/* 5x2 Grid on Desktop / 2 Columns on Mobile */}
          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
            {servicesPage.conditions.map((condition) => {
              const Icon = CONDITION_ICONS[condition.icon] || LeafIcon;
              return (
                <div
                  key={condition.id}
                  className="flex items-center gap-3 rounded-xl border border-[#E5E9E2] bg-white px-4 py-3.5 shadow-[0_6px_18px_rgba(25,68,38,0.04)] transition-colors hover:border-[#194426]/30 hover:bg-[#E4EBD9]/30"
                >
                  <div className="shrink-0 text-[#194426]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="text-[13.5px] font-semibold leading-snug text-[#194426] sm:text-[14px]">
                    {condition.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 4: Call to Action Banner */}
      <section className="pb-12 sm:pb-14">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl bg-[#194426] px-7 py-9 text-white shadow-[0_14px_36px_rgba(25,68,38,0.14)] sm:px-12 sm:py-10">
            {/* Subtle decorative botanical leaf outline on the left */}
            <svg
              className="pointer-events-none absolute -bottom-10 -left-8 h-52 w-52 text-[#E4EBD9]/12"
              viewBox="0 0 120 120"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M18 102C20 52 54 18 104 16c-2 50-36 84-86 86Z" />
            </svg>
            <svg
              className="pointer-events-none absolute top-4 left-24 hidden h-28 w-28 rotate-12 text-[#E4EBD9]/8 lg:block"
              viewBox="0 0 120 120"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M18 102C20 52 54 18 104 16c-2 50-36 84-86 86Z" />
            </svg>

            <div className="relative z-10 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div className="flex items-start gap-6">
                <span className="hidden h-14 w-px bg-white/25 lg:block" aria-hidden="true" />
                <div>
                  <h2 className="font-serif-display text-[26px] font-bold tracking-tight text-white sm:text-[32px]">
                    {servicesPage.cta.title}
                  </h2>
                  <p className="mt-1.5 text-[14.5px] text-white/85 sm:text-[15.5px]">
                    {servicesPage.cta.subtitle}
                  </p>
                </div>
              </div>

              <Link
                to={booking.to}
                data-magnetic
                className="group inline-flex shrink-0 items-center gap-2.5 rounded-xl bg-[#E9D7B1] px-6 py-3.5 text-[15px] font-bold text-[#194426] shadow-xs transition-colors hover:bg-[#DFCA9A]"
              >
                <CalendarIcon className="h-4 w-4 text-[#194426]" />
                <span data-magnetic-label>{servicesPage.cta.buttonLabel}</span>
                <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Trust / Info Bar */}
      <section className="border-t border-[#E5E9E2] bg-[#F7F6F1] py-8 sm:py-10">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-[#E2E5DF]">
            {servicesPage.trustItems.map((item, idx) => {
              const Icon = TRUST_ICONS[item.icon] || LeafIcon;
              return (
                <div
                  key={item.id}
                  className={`flex items-center gap-3.5 ${
                    idx > 0 ? 'lg:justify-center lg:px-6' : 'lg:pr-6'
                  }`}
                >
                  <div className="shrink-0 text-[#194426]">
                    <Icon className="h-7 w-7" />
                  </div>
                  <div>
                    <p className="text-[14.5px] font-bold text-[#194426]">{item.title}</p>
                    <p className="text-[13px] text-[#4A564D]">{item.subtitle}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
