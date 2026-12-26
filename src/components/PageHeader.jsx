import React from 'react';

export default function PageHeader({ badge, title, subtitle, children }) {
  return (
    <section className="border-b border-[#E2E5DF]/70 bg-[#F7F6F1] pt-10 pb-12 sm:pt-14 sm:pb-16">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="mb-5 flex items-center gap-4">
            <span className="inline-flex items-center rounded-full bg-[#E4EBD9] px-4 py-1.5 text-[13px] font-medium text-[#264D2F]">
              {badge}
            </span>
            <span className="hidden h-px max-w-[120px] flex-1 bg-[#E2E5DF] sm:block" />
          </div>
          <h1 className="text-[34px] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#194426] sm:text-[44px] lg:text-[48px]">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-[#4A564D] sm:text-[17px]">
              {subtitle}
            </p>
          )}
          {children}
        </div>
      </div>
    </section>
  );
}
