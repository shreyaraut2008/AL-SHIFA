import React from 'react';
import { Link } from 'react-router-dom';
import { clinicConfig } from '../config/clinicConfig';
import {
  MapPinIcon,
  PhoneIcon,
  ClockIcon,
  CalendarIcon,
  ArrowRightIcon,
} from './Icons';

export default function Footer() {
  const { brand, navigation, contactInfo, booking, footer } = clinicConfig;
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#194426] text-white">
      <div className="mx-auto max-w-[1440px] px-5 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Column 1: Logo + Tagline */}
          <div className="space-y-3 lg:col-span-3">
            <Link to="/" className="inline-flex items-center gap-3 focus:outline-none">
              <div className="h-11 w-11 shrink-0 rounded-xl bg-white/95 p-1">
                <img
                  src={brand.logoSrc}
                  alt={brand.logoAlt}
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-lg font-extrabold tracking-tight text-white">
                  {brand.name}
                </span>
                <span className="mt-1 text-[10px] font-semibold tracking-[0.22em] text-[#E4EBD9]">
                  {brand.subtitle}
                </span>
              </div>
            </Link>
            <p className="text-[13px] text-white/75">{brand.tagline}</p>
          </div>

          {/* Column 2: Quick Links (2-column grid matching reference) */}
          <div className="lg:col-span-3 lg:border-l lg:border-white/15 lg:pl-8">
            <h3 className="text-[13px] font-semibold tracking-wider text-[#E4EBD9]">
              Quick Links
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5">
              {navigation.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-[13.5px] text-white/80 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact & Hours */}
          <div className="lg:col-span-4 lg:border-l lg:border-white/15 lg:pl-8">
            <h3 className="text-[13px] font-semibold tracking-wider text-[#E4EBD9]">
              Contact &amp; Hours
            </h3>
            <ul className="mt-4 space-y-2.5 text-[13px] text-white/80">
              <li className="flex items-start gap-2.5">
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#E4EBD9]" />
                <span>
                  {contactInfo.addressLine1}, {contactInfo.addressLine2}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <PhoneIcon className="h-4 w-4 shrink-0 text-[#E4EBD9]" />
                <a href={contactInfo.phoneHref} className="hover:text-white">
                  {contactInfo.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <ClockIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#E4EBD9]" />
                <span>{contactInfo.shortHours}</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Right-aligned Book Appointment CTA */}
          <div className="flex items-center lg:col-span-2 lg:justify-end lg:self-center">
            <Link
              to={booking.to}
              data-magnetic
              className="group inline-flex items-center gap-2 rounded-xl bg-[#D9E4CC] px-5 py-3 text-[13.5px] font-bold text-[#194426] shadow-xs transition-colors hover:bg-[#c9dab7]"
            >
              <CalendarIcon className="h-4 w-4 text-[#194426]" />
              <span className="whitespace-nowrap" data-magnetic-label>
                {booking.navLabel}
              </span>
              <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-5 text-[12.5px] text-white/65 sm:flex-row">
          <p>
            © {year} {footer.copyright}
          </p>
          <div className="flex items-center gap-4">
            <Link to="/contact" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <span className="text-white/30">|</span>
            <Link to="/contact" className="transition-colors hover:text-white">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
