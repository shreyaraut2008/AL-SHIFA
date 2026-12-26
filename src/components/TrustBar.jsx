import React from 'react';
import { clinicConfig } from '../config/clinicConfig';
import { LeafIcon, ShieldPlusIcon, HeartIcon, FamilyIcon } from './Icons';

const ICON_MAP = {
  leaf: LeafIcon,
  shield: ShieldPlusIcon,
  heart: HeartIcon,
  family: FamilyIcon,
};

export default function TrustBar() {
  const { trustBar } = clinicConfig;

  return (
    <div className="relative z-20 mx-auto -mt-4 max-w-[1400px] px-5 sm:-mt-6 sm:px-6 lg:-mt-8 lg:px-8">
      <div className="overflow-hidden rounded-2xl bg-white px-3 py-3 shadow-[0_12px_32px_rgba(25,68,38,0.08)] ring-1 ring-[#E2E5DF]/60 md:px-8 md:py-6">
        <div className="grid grid-cols-2 gap-px bg-[#E2E5DF] md:grid-cols-4 md:gap-0 md:divide-x md:divide-[#E2E5DF] md:bg-transparent">
          {trustBar.map((item) => {
            const IconComponent = ICON_MAP[item.icon] || LeafIcon;
            return (
              <div
                key={item.id}
                className="flex min-h-[88px] items-center justify-start gap-2 bg-white px-2 py-3 sm:justify-center md:min-h-0 md:gap-3 md:bg-transparent md:px-4 md:py-0 lg:px-6"
              >
                <div className="shrink-0 text-[#194426]">
                  <IconComponent className="h-6 w-6 sm:h-7 sm:w-7 md:h-9 md:w-9" />
                </div>
                <div className="flex flex-col text-[12px] font-medium leading-snug text-[#2F3A32] sm:text-[13px] md:text-[15px]">
                  <span>{item.line1}</span>
                  <span>{item.line2}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
