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
    <div className="relative z-20 mx-auto -mt-10 max-w-[1400px] px-5 sm:-mt-12 sm:px-6 lg:-mt-14 lg:px-8">
      <div className="rounded-2xl bg-white px-4 py-5 shadow-[0_12px_32px_rgba(25,68,38,0.08)] ring-1 ring-[#E2E5DF]/60 sm:px-8 sm:py-6">
        <div className="grid grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-4 md:gap-0 md:divide-x md:divide-[#E2E5DF]">
          {trustBar.map((item) => {
            const IconComponent = ICON_MAP[item.icon] || LeafIcon;
            return (
              <div
                key={item.id}
                className="flex items-center justify-start gap-3 px-2 sm:justify-center md:px-4 lg:px-6"
              >
                <div className="shrink-0 text-[#194426]">
                  <IconComponent className="h-8 w-8 sm:h-9 sm:w-9" />
                </div>
                <div className="flex flex-col text-[14px] font-medium leading-snug text-[#2F3A32] sm:text-[15px]">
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
