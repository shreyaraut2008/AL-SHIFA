import React, { useState } from 'react';
import { clinicConfig } from '../config/clinicConfig';
import {
  MapPinIcon,
  PhoneIcon,
  MailIcon,
  ClockIcon,
  CalendarIcon,
  ArrowRightIcon,
  ShieldPlusIcon,
  HeartIcon,
  CheckCircleIcon,
} from '../components/Icons';

const TRUST_ICONS = {
  calendar: CalendarIcon,
  shield: ShieldPlusIcon,
  heart: HeartIcon,
};

export default function ContactPage() {
  const { contactPage, contactInfo, brand } = clinicConfig;

  const [form, setForm] = useState({
    name: '',
    mobile: '',
    date: '',
    time: '',
    message: '',
  });
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (error) setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.mobile.trim() || !form.date || !form.time) {
      setError('Please complete your name, mobile number, preferred date, and time.');
      return;
    }
    setSubmitted(true);
  };

  return (
    <div className="overflow-x-clip bg-[#F7F6F1]">
      {/* 1. Curved Hero Banner */}
      <section className="relative overflow-hidden bg-[#194426]">
        {/* Right-side hero image (visible behind the curved left green panel on desktop) */}
        <div className="relative h-60 w-full sm:h-72 lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[58%]">
          <img
            src={contactPage.heroImageSrc}
            alt={contactPage.heroImageAlt}
            className="h-full w-full object-cover object-center"
          />
          {/* Curved green + thin gold divider separating left panel and right photo */}
          <svg
            className="pointer-events-none absolute inset-y-0 -left-1 hidden h-full w-36 lg:block"
            viewBox="0 0 140 500"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M0 0 H100 Q10 250 100 500 H0 Z" fill="#194426" />
            <path
              d="M100 0 Q10 250 100 500"
              fill="none"
              stroke="#C89A2B"
              strokeWidth="4"
            />
          </svg>
        </div>

        {/* Left Content Panel */}
        <div className="relative z-10 mx-auto max-w-[1440px] px-5 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="max-w-lg">
            <div className="mb-4 flex items-center gap-3.5">
              <span className="text-[12px] font-bold tracking-[0.2em] text-[#E4EBD9] uppercase">
                {contactPage.eyebrow}
              </span>
              <span className="h-[1.5px] w-12 rounded-full bg-[#C89A2B]" aria-hidden="true" />
            </div>

            <h1 className="font-serif-display text-[38px] font-bold leading-[1.08] tracking-[-0.015em] text-white sm:text-[50px] lg:text-[56px]">
              <span className="block">{contactPage.titleLine1}</span>
              <span className="block">
                {contactPage.titleLine2Prefix}
                <em className="italic text-[#E9D7B1]">{contactPage.titleLine2Accent}</em>
              </span>
            </h1>

            <p className="mt-5 max-w-md text-[15.5px] leading-relaxed text-white/85 sm:text-[16px]">
              {contactPage.subtitle}
            </p>

            <div className="mt-8">
              <a
                href="#contact-booking-form"
                data-magnetic
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#D9E4CC] px-6 py-3.5 text-[14.5px] font-bold text-[#194426] shadow-xs transition-colors hover:bg-[#c9dab7]"
              >
                <CalendarIcon className="h-4 w-4 text-[#194426]" />
                <span data-magnetic-label>{contactPage.ctaLabel}</span>
                <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Main 2-Column Content Area */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Column: 2 Large White Rounded Cards */}
            <div className="flex flex-col gap-8 lg:col-span-6">
              {/* Card 1: Clinic Location & Hours */}
              <div className="flex-1 rounded-2xl border border-[#E2E5DF] bg-white p-8 shadow-[0_12px_32px_rgba(25,68,38,0.06)] sm:p-10">
                <h2 className="font-serif-display text-[28px] font-bold tracking-[-0.01em] text-[#194426] sm:text-[32px]">
                  Clinic Location &amp; Hours
                </h2>

                <div className="mt-7 space-y-7">
                  <div className="flex items-start gap-5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#194426] text-white">
                      <MapPinIcon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-[13.5px] font-medium text-[#4A564D]">Clinic Address</p>
                      <p className="mt-1 text-[16px] font-semibold leading-relaxed text-[#194426]">
                        {contactInfo.addressLine1},
                        <br />
                        {contactInfo.addressLine2}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#194426] text-white">
                      <ClockIcon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-[13.5px] font-medium text-[#4A564D]">Clinic Timings</p>
                      <div className="mt-1 space-y-1 text-[15.5px] font-semibold leading-relaxed text-[#194426]">
                        {contactInfo.hours.map((slot) => (
                          <p key={slot.days}>
                            {slot.days}: {slot.time}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 2: Direct Contact */}
              <div className="rounded-2xl border border-[#E2E5DF] bg-white p-8 shadow-[0_12px_32px_rgba(25,68,38,0.06)] sm:p-10">
                <h2 className="font-serif-display text-[28px] font-bold tracking-[-0.01em] text-[#194426] sm:text-[32px]">
                  Direct Contact
                </h2>

                <div className="mt-7 space-y-7">
                  <div className="flex items-start gap-5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#194426] text-white">
                      <PhoneIcon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-[13.5px] font-medium text-[#4A564D]">Phone Number</p>
                      <a
                        href={contactInfo.phoneHref}
                        className="mt-0.5 block text-[22px] font-bold tracking-tight text-[#194426] hover:underline"
                      >
                        {contactInfo.phone}
                      </a>
                      <p className="mt-1 text-[13.5px] text-[#4A564D]">
                        Call or WhatsApp for enquiries
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#194426] text-white">
                      <MailIcon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-[13.5px] font-medium text-[#4A564D]">Email Address</p>
                      <a
                        href={contactInfo.emailHref}
                        className="mt-0.5 block text-[19px] font-bold text-[#194426] hover:underline sm:text-[21px]"
                      >
                        {contactInfo.email}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Tall Dark Green Booking Form Card */}
            <div className="lg:col-span-6">
              <div
                id="contact-booking-form"
                className="relative h-full scroll-mt-24 overflow-hidden rounded-2xl bg-[#194426] p-8 text-white shadow-[0_16px_40px_rgba(25,68,38,0.14)] sm:p-10"
              >
                {/* Subtle leaf watermark in top-right */}
                <svg
                  className="pointer-events-none absolute -top-10 -right-10 h-52 w-52 rotate-180 text-[#E4EBD9]/12"
                  viewBox="0 0 120 120"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M18 102C20 52 54 18 104 16c-2 50-36 84-86 86Z" />
                </svg>

                <div className="relative z-10">
                  <div className="flex items-center gap-3">
                    <CalendarIcon className="h-7 w-7 text-[#E9D7B1]" />
                    <h2 className="font-serif-display text-[28px] font-bold tracking-tight text-white sm:text-[32px]">
                      {contactPage.formHeading}
                    </h2>
                  </div>
                  <p className="mt-2 text-[14.5px] text-white/80">{contactPage.formSubtitle}</p>

                  {submitted ? (
                    <div className="confirmation-reveal mt-10 rounded-2xl bg-white/10 p-8 text-center ring-1 ring-white/15">
                      <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#D9E4CC] text-[#194426]">
                        <CheckCircleIcon className="h-7 w-7" />
                      </div>
                      <h3 className="font-serif-display mt-5 text-[24px] font-bold text-white">
                        Appointment Request Received
                      </h3>
                      <p className="mt-2 text-[14.5px] leading-relaxed text-white/85">
                        Thank you, <span className="font-semibold text-white">{form.name}</span>.
                        Our team will confirm your slot for{' '}
                        <span className="font-semibold text-[#E9D7B1]">
                          {form.date} ({form.time})
                        </span>{' '}
                        at <span className="font-semibold text-white">{form.mobile}</span>.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setForm({ name: '', mobile: '', date: '', time: '', message: '' });
                        }}
                        className="mt-6 rounded-full bg-[#D9E4CC] px-6 py-2.5 text-[14px] font-bold text-[#194426] transition-colors hover:bg-[#c9dab7]"
                      >
                        Send Another Request
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                      {error && (
                        <div className="rounded-xl bg-[#E9D7B1]/20 px-4 py-3 text-[13.5px] font-medium text-[#F7F6F1] ring-1 ring-[#E9D7B1]/50">
                          {error}
                        </div>
                      )}

                      {/* Your Name */}
                      <div>
                        <label
                          htmlFor="c-name"
                          className="mb-1.5 block text-[13.5px] font-medium text-[#E4EBD9]"
                        >
                          Your Name *
                        </label>
                        <input
                          id="c-name"
                          name="name"
                          type="text"
                          value={form.name}
                          onChange={handleChange}
                          placeholder="Enter your full name"
                          className="w-full rounded-xl bg-white px-4 py-3.5 text-[14.5px] text-[#2F3A32] placeholder:text-[#4A564D]/60 focus:outline-2 focus:outline-offset-0 focus:outline-[#C89A2B]"
                        />
                      </div>

                      {/* Mobile Number */}
                      <div>
                        <label
                          htmlFor="c-mobile"
                          className="mb-1.5 block text-[13.5px] font-medium text-[#E4EBD9]"
                        >
                          Mobile Number *
                        </label>
                        <input
                          id="c-mobile"
                          name="mobile"
                          type="tel"
                          value={form.mobile}
                          onChange={handleChange}
                          placeholder="Enter 10-digit number"
                          className="w-full rounded-xl bg-white px-4 py-3.5 text-[14.5px] text-[#2F3A32] placeholder:text-[#4A564D]/60 focus:outline-2 focus:outline-offset-0 focus:outline-[#C89A2B]"
                        />
                      </div>

                      {/* Preferred Date & Time */}
                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="c-date"
                            className="mb-1.5 block text-[13.5px] font-medium text-[#E4EBD9]"
                          >
                            Preferred Date *
                          </label>
                          <input
                            id="c-date"
                            name="date"
                            type="date"
                            value={form.date}
                            onChange={handleChange}
                            className="w-full rounded-xl bg-white px-4 py-3.5 text-[14.5px] text-[#2F3A32] focus:outline-2 focus:outline-offset-0 focus:outline-[#C89A2B]"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="c-time"
                            className="mb-1.5 block text-[13.5px] font-medium text-[#E4EBD9]"
                          >
                            Preferred Time *
                          </label>
                          <select
                            id="c-time"
                            name="time"
                            value={form.time}
                            onChange={handleChange}
                            className="w-full rounded-xl bg-white px-4 py-3.5 text-[14.5px] text-[#2F3A32] focus:outline-2 focus:outline-offset-0 focus:outline-[#C89A2B]"
                          >
                            <option value="">Select time</option>
                            {contactPage.timeOptions.map((slot) => (
                              <option key={slot} value={slot}>
                                {slot}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {/* Message */}
                      <div>
                        <label
                          htmlFor="c-message"
                          className="mb-1.5 block text-[13.5px] font-medium text-[#E4EBD9]"
                        >
                          Your Message (Optional)
                        </label>
                        <textarea
                          id="c-message"
                          name="message"
                          rows={5}
                          value={form.message}
                          onChange={handleChange}
                          placeholder="Any specific concern or query?"
                          className="w-full rounded-xl bg-white px-4 py-3.5 text-[14.5px] text-[#2F3A32] placeholder:text-[#4A564D]/60 focus:outline-2 focus:outline-offset-0 focus:outline-[#C89A2B]"
                        />
                      </div>

                      {/* Submit Button */}
                      <button
                        type="submit"
                        data-magnetic
                        className="group flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#D9E4CC] px-6 py-4 text-[15px] font-bold text-[#194426] shadow-xs transition-colors hover:bg-[#c9dab7]"
                      >
                        <span data-magnetic-label>Request Appointment</span>
                        <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Find Us Here (Wide Map Card) */}
      <section className="pb-10 sm:pb-12">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl border border-[#E2E5DF] bg-white shadow-[0_12px_32px_rgba(25,68,38,0.06)]">
            <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
              {/* Left Content with full-height botanical wash */}
              <div className="relative flex flex-col justify-center overflow-hidden bg-gradient-to-br from-[#E4EBD9]/85 via-[#F2F5EC] to-white p-8 sm:p-10 lg:col-span-5">
                {/* Subtle leaf watermark */}
                <svg
                  className="pointer-events-none absolute -bottom-10 -left-10 h-40 w-40 text-[#194426]/8"
                  viewBox="0 0 120 120"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M18 102C20 52 54 18 104 16c-2 50-36 84-86 86Z" />
                </svg>

                <div className="relative z-10">
                  <div className="mb-2.5 flex items-center gap-3">
                    <span className="text-[11.5px] font-bold tracking-[0.2em] text-[#264D2F] uppercase">
                      Visit the Clinic
                    </span>
                    <span className="h-[1.5px] w-8 rounded-full bg-[#C89A2B]" aria-hidden="true" />
                  </div>

                  <h2 className="font-serif-display text-[30px] font-bold text-[#194426] sm:text-[34px]">
                    {contactPage.mapHeading}
                  </h2>

                  <p className="mt-3 text-[13.5px] font-bold tracking-wider text-[#194426] uppercase">
                    {brand.name} {brand.subtitle}
                  </p>
                  <p className="mt-1 max-w-sm text-[14.5px] leading-relaxed text-[#4A564D]">
                    {contactInfo.addressLine1}, {contactInfo.addressLine2}
                  </p>

                  <p className="mt-3 flex items-center gap-2 text-[13.5px] font-medium text-[#264D2F]">
                    <ClockIcon className="h-4 w-4 shrink-0 text-[#194426]" />
                    <span>{contactInfo.shortHours}</span>
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href={contactInfo.googleMapsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#194426] px-5 py-2.5 text-[13.5px] font-semibold text-white shadow-xs transition-colors hover:bg-[#12331C]"
                    >
                      <MapPinIcon className="h-4 w-4" />
                      <span>Open in Google Maps ↗</span>
                    </a>
                    <a
                      href={contactInfo.phoneHref}
                      className="inline-flex items-center gap-2 rounded-full border border-[#194426]/35 bg-white px-5 py-2.5 text-[13.5px] font-semibold text-[#194426] transition-colors hover:bg-[#E4EBD9]/60"
                    >
                      <PhoneIcon className="h-4 w-4" />
                      <span>Call Clinic</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Right Interactive Google Maps Embed */}
              <div className="relative h-72 w-full border-t border-[#E2E5DF] bg-[#ECEEE8] sm:h-80 lg:col-span-7 lg:h-full lg:min-h-[320px] lg:border-t-0 lg:border-l">
                <iframe
                  title="Al-Shifa Clinic Location Map"
                  src={contactInfo.googleMapsEmbedUrl}
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. 3-Column Trust Strip */}
      <section className="border-t border-[#E2E5DF] bg-[#F7F6F1] py-10 sm:py-12">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-[#E2E5DF]">
            {contactPage.trustStrip.map((item) => {
              const Icon = TRUST_ICONS[item.icon] || CalendarIcon;
              return (
                <div
                  key={item.id}
                  className="flex items-center justify-start gap-4 px-4 sm:justify-center"
                >
                  <div className="shrink-0 text-[#194426]">
                    <Icon className="h-7 w-7" />
                  </div>
                  <div>
                    <p className="text-[15px] font-bold text-[#194426]">{item.title}</p>
                    <p className="text-[13.5px] text-[#4A564D]">{item.subtitle}</p>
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
