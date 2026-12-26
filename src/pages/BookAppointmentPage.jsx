import React, { useState } from 'react';
import { clinicConfig } from '../config/clinicConfig';
import {
  ArrowRightIcon,
  CalendarIcon,
  CheckCircleIcon,
  ClipboardCheckIcon,
  ClockIcon,
  MailIcon,
  PhoneIcon,
  UserIcon,
  VideoIcon,
  WhatsAppIcon,
} from '../components/Icons';

export default function BookAppointmentPage() {
  const { bookingPage, contactInfo } = clinicConfig;
  const { leftPanel } = bookingPage;

  const [visitType, setVisitType] = useState('In-Clinic Visit');
  const [selectedSlot, setSelectedSlot] = useState(bookingPage.timeSlots[0]);
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    date: '',
    notes: '',
  });
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (error) setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.phone.trim() || !form.date) {
      setError('Please enter your full name, phone number, and preferred date.');
      return;
    }
    setConfirmed(true);
  };

  return (
    <div className="overflow-x-clip bg-[#F7F6F1]">
      <section className="mx-auto max-w-[1440px] px-5 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-7">
          {/* LEFT COLUMN: Pre-curved photo with crisp SVG dark-green wave & sharp live HTML text */}
          <div className="order-3 lg:order-1 lg:col-span-4 lg:-my-14 lg:-ml-8 lg:self-stretch">
            <div className="relative h-full min-h-[540px] w-full overflow-hidden rounded-2xl bg-[#F7F6F1] lg:min-h-0 lg:rounded-none">
              <img
                src={leftPanel.imageSrc}
                alt={leftPanel.imageAlt}
                className="h-full w-full object-cover object-left-top"
              />

              {/* Crisp vector dark-green wave + gold arc lining covering the lower raster text */}
              <svg
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[44%] w-full"
                viewBox="0 0 400 320"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M0 18 C130 -6, 305 55, 378 190 C395 224, 385 278, 342 320 L0 320 Z"
                  fill="#194426"
                />
                <path
                  d="M0 18 C130 -6, 305 55, 378 190 C395 224, 385 278, 342 320"
                  fill="none"
                  stroke="#C89A2B"
                  strokeWidth="3.5"
                />
                <path
                  d="M0 302 C110 268, 250 278, 355 316"
                  fill="none"
                  stroke="#C89A2B"
                  strokeWidth="1.5"
                  strokeOpacity="0.65"
                />
              </svg>

              {/* Sharp live HTML text positioned inside the green wave */}
              <div className="absolute inset-x-0 bottom-0 z-10 px-7 pt-4 pb-10 text-white sm:px-9 sm:pb-12">
                <div className="max-w-[270px]">
                  <div className="mb-2.5 flex items-center gap-2.5">
                    <span className="h-[1.5px] w-6 shrink-0 rounded-full bg-[#C89A2B]" aria-hidden="true" />
                    <span className="text-[11px] font-bold tracking-[0.14em] text-[#E4EBD9] uppercase">
                      {leftPanel.eyebrow}
                    </span>
                  </div>

                  <h2 className="font-serif-display text-[30px] font-semibold leading-[1.12] italic text-white sm:text-[34px]">
                    <span className="block">{leftPanel.headingLine1}</span>
                    <span className="block">{leftPanel.headingLine2}</span>
                  </h2>

                  <p className="mt-3 text-[13.5px] leading-relaxed text-white/85 sm:text-[14px]">
                    {leftPanel.subtitle}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* CENTER COLUMN: Heading + Main Booking Form Card */}
          <div className="order-1 lg:order-2 lg:col-span-5">
            {/* Editorial Title with subtle line-art leaf accent */}
            <div className="mb-6">
              <div className="mb-3 flex items-center gap-3.5">
                <span className="h-[1.5px] w-8 rounded-full bg-[#C89A2B]" aria-hidden="true" />
                <span className="text-[12px] font-bold tracking-[0.2em] text-[#264D2F] uppercase">
                  {bookingPage.eyebrow}
                </span>
                <span className="h-[1.5px] w-8 rounded-full bg-[#C89A2B]" aria-hidden="true" />
              </div>

              <div className="flex items-start justify-between gap-4">
                <h1 className="font-serif-display text-[36px] font-bold leading-[1.08] tracking-[-0.02em] text-[#194426] sm:text-[44px]">
                  <span className="block">{bookingPage.titleLine1}</span>
                  <span className="block">{bookingPage.titleLine2}</span>
                </h1>

                {/* Subtle line-art botanical leaf */}
                <svg
                  className="hidden h-14 w-14 shrink-0 text-[#4D734F]/75 sm:block"
                  viewBox="0 0 64 64"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 52C22 36 36 22 52 12" />
                  <path d="M24 39c-2-9 2-17 11-18-1 9-5 16-11 18Z" />
                  <path d="M35 28c-1-7 2-13 9-14-1 7-4 12-9 14Z" />
                  <path d="M27 40c8 2 16-1 19-9-8-2-15 1-19 9Z" />
                </svg>
              </div>
            </div>

            {/* Form Card */}
            <div className="rounded-3xl border border-[#E2E5DF] bg-[#FCFAF5] p-6 shadow-[0_14px_36px_rgba(25,68,38,0.07)] sm:p-7">
              {confirmed ? (
                <div className="py-6 text-center">
                  <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#E4EBD9] text-[#194426]">
                    <CheckCircleIcon className="h-7 w-7" />
                  </div>
                  <h2 className="font-serif-display mt-5 text-[26px] font-bold text-[#194426]">
                    Appointment Confirmed
                  </h2>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-[#4A564D]">
                    Thank you, <span className="font-semibold text-[#194426]">{form.fullName}</span>.
                    We have received your request and will send a confirmation to{' '}
                    <span className="font-medium text-[#2F3A32]">{form.phone}</span>.
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-3.5 rounded-2xl bg-[#F2EFE6] p-5 text-left ring-1 ring-[#E2E5DF] sm:grid-cols-2">
                    <div>
                      <p className="text-[11.5px] font-semibold tracking-wider text-[#4A564D] uppercase">
                        Consultation Type
                      </p>
                      <p className="mt-1 text-[14.5px] font-bold text-[#194426]">{visitType}</p>
                    </div>
                    <div>
                      <p className="text-[11.5px] font-semibold tracking-wider text-[#4A564D] uppercase">
                        Date &amp; Time
                      </p>
                      <p className="mt-1 text-[14.5px] font-bold text-[#194426]">
                        {form.date} • {selectedSlot}
                      </p>
                    </div>
                    {form.notes.trim() && (
                      <div className="sm:col-span-2">
                        <p className="text-[11.5px] font-semibold tracking-wider text-[#4A564D] uppercase">
                          Notes
                        </p>
                        <p className="mt-1 text-[13.5px] text-[#2F3A32]">{form.notes}</p>
                      </div>
                    )}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setConfirmed(false);
                        setForm({ fullName: '', phone: '', email: '', date: '', notes: '' });
                      }}
                      className="rounded-full bg-[#E4EBD9] px-6 py-2.5 text-[14px] font-bold text-[#194426] transition-colors hover:bg-[#d5e0c6]"
                    >
                      Book Another Appointment
                    </button>
                    <a
                      href={contactInfo.whatsappHref}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full border border-[#194426]/35 bg-white px-5 py-2.5 text-[14px] font-semibold text-[#194426] transition-colors hover:bg-[#E4EBD9]/50"
                    >
                      WhatsApp Clinic
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  {error && (
                    <div className="rounded-xl bg-[#F7F6F1] px-4 py-3 text-[13.5px] font-medium text-[#8B2E2E] ring-1 ring-[#8B2E2E]/25">
                      {error}
                    </div>
                  )}

                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="book-name"
                      className="mb-1.5 block text-[13px] font-semibold text-[#194426]"
                    >
                      Full Name *
                    </label>
                    <div className="relative">
                      <UserIcon className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#4A564D]" />
                      <input
                        id="book-name"
                        name="fullName"
                        type="text"
                        value={form.fullName}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        className="w-full rounded-xl border border-[#E2E5DF] bg-white py-2.5 pr-4 pl-10 text-[14px] text-[#2F3A32] placeholder:text-[#4A564D]/60 focus:border-[#194426] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Phone + Email */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="book-phone"
                        className="mb-1.5 block text-[13px] font-semibold text-[#194426]"
                      >
                        Phone Number *
                      </label>
                      <div className="relative">
                        <PhoneIcon className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#4A564D]" />
                        <input
                          id="book-phone"
                          name="phone"
                          type="tel"
                          value={form.phone}
                          onChange={handleChange}
                          placeholder="+91 98207 00000"
                          className="w-full rounded-xl border border-[#E2E5DF] bg-white py-2.5 pr-3 pl-10 text-[14px] text-[#2F3A32] placeholder:text-[#4A564D]/60 focus:border-[#194426] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="book-email"
                        className="mb-1.5 block text-[13px] font-semibold text-[#194426]"
                      >
                        Email Address
                      </label>
                      <div className="relative">
                        <MailIcon className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#4A564D]" />
                        <input
                          id="book-email"
                          name="email"
                          type="email"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="you@example.com"
                          className="w-full rounded-xl border border-[#E2E5DF] bg-white py-2.5 pr-3 pl-10 text-[14px] text-[#2F3A32] placeholder:text-[#4A564D]/60 focus:border-[#194426] focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Consultation Preference Toggle */}
                  <div>
                    <span className="mb-1.5 block text-[13px] font-semibold text-[#194426]">
                      Consultation Preference *
                    </span>
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3">
                      <button
                        type="button"
                        onClick={() => setVisitType('In-Clinic Visit')}
                        className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-3 py-2.5 text-[13.5px] font-semibold transition-colors ${
                          visitType === 'In-Clinic Visit'
                            ? 'bg-[#194426] text-white shadow-xs'
                            : 'border border-[#E2E5DF] bg-[#F2EFE6]/70 text-[#2F3A32] hover:bg-[#E4EBD9]/60'
                        }`}
                      >
                        <CalendarIcon className="h-4 w-4 shrink-0" />
                        <span>In-Clinic Visit</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setVisitType('Online Consultation')}
                        className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-3 py-2.5 text-[13.5px] font-semibold transition-colors ${
                          visitType === 'Online Consultation'
                            ? 'bg-[#194426] text-white shadow-xs'
                            : 'border border-[#E2E5DF] bg-[#F2EFE6]/70 text-[#2F3A32] hover:bg-[#E4EBD9]/60'
                        }`}
                      >
                        <VideoIcon className="h-4 w-4 shrink-0" />
                        <span>Online Consultation</span>
                      </button>
                    </div>
                  </div>

                  {/* Preferred Date */}
                  <div>
                    <label
                      htmlFor="book-date"
                      className="mb-1.5 block text-[13px] font-semibold text-[#194426]"
                    >
                      Preferred Date *
                    </label>
                    <div className="relative">
                      <CalendarIcon className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#4A564D]" />
                      <input
                        id="book-date"
                        name="date"
                        type="date"
                        value={form.date}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-[#E2E5DF] bg-white py-2.5 pr-4 pl-10 text-[14px] text-[#2F3A32] focus:border-[#194426] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Preferred Time Slot (2x3 Grid of Pill Chips) */}
                  <div>
                    <span className="mb-1.5 block text-[13px] font-semibold text-[#194426]">
                      Preferred Time Slot *
                    </span>
                    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                      {bookingPage.timeSlots.map((slot) => {
                        const active = selectedSlot === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setSelectedSlot(slot)}
                            className={`min-h-[44px] rounded-xl px-2 py-2.5 text-[13px] transition-colors ${
                              active
                                ? 'bg-[#D9E4CC] font-bold text-[#194426] ring-1 ring-[#194426]/25'
                                : 'border border-[#E2E5DF] bg-white font-medium text-[#2F3A32] hover:bg-[#E4EBD9]/50'
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Brief Notes */}
                  <div>
                    <label
                      htmlFor="book-notes"
                      className="mb-1.5 block text-[13px] font-semibold text-[#194426]"
                    >
                      Brief Notes (Optional)
                    </label>
                    <textarea
                      id="book-notes"
                      name="notes"
                      rows={3}
                      value={form.notes}
                      onChange={handleChange}
                      placeholder="Share any key symptoms or specific concerns..."
                      className="w-full rounded-xl border border-[#E2E5DF] bg-white px-4 py-2.5 text-[14px] text-[#2F3A32] placeholder:text-[#4A564D]/60 focus:border-[#194426] focus:outline-none"
                    />
                  </div>

                  {/* Confirm CTA */}
                  <button
                    type="submit"
                    className="group flex w-full items-center justify-center gap-2.5 rounded-full bg-[#194426] px-6 py-3.5 text-[15px] font-semibold text-white shadow-xs transition-colors hover:bg-[#12331C]"
                  >
                    <CalendarIcon className="h-4 w-4 text-white/90" />
                    <span>Confirm Appointment</span>
                    <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* RIGHT COLUMN: 3 Stacked Info Cards */}
          <div className="order-2 space-y-5 lg:order-3 lg:col-span-3 lg:pt-20">
            {/* Card 1: Clinic Hours (Soft Sage) */}
            <div className="rounded-2xl border border-[#DCE4D2] bg-[#EBF0E4] p-5 shadow-[0_8px_22px_rgba(25,68,38,0.04)]">
              <div className="flex items-center gap-2.5 text-[#194426]">
                <ClockIcon className="h-5 w-5 shrink-0" />
                <h2 className="text-[17px] font-bold">Clinic Hours</h2>
              </div>

              <div className="mt-4 space-y-3 text-[13.5px]">
                {contactInfo.hours.map((slot) => (
                  <div key={slot.days} className="flex items-start gap-2.5">
                    <CalendarIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#264D2F]" />
                    <div>
                      <p className="font-bold text-[#194426]">{slot.days}</p>
                      <p className="leading-snug text-[#4A564D]">{slot.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Card 2: Preparing for Your First Visit (Warm Cream) */}
            <div className="rounded-2xl border border-[#E6E0D0] bg-[#F5F2E8] p-5 shadow-[0_8px_22px_rgba(25,68,38,0.04)]">
              <div className="flex items-start gap-2.5 text-[#194426]">
                <ClipboardCheckIcon className="mt-0.5 h-5 w-5 shrink-0" />
                <h2 className="text-[16.5px] font-bold leading-snug">
                  Preparing for Your First Visit
                </h2>
              </div>

              <ul className="mt-4 space-y-3">
                {bookingPage.preparationTips.map((tip) => (
                  <li key={tip} className="flex items-start gap-2.5 text-[13px] text-[#4A564D]">
                    <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#194426]" />
                    <span className="leading-relaxed">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Card 3: Need Immediate Help? (Dark Green) */}
            <a
              href={contactInfo.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3.5 rounded-2xl bg-[#194426] px-5 py-5 text-white shadow-[0_12px_28px_rgba(25,68,38,0.14)] transition-colors hover:bg-[#12331C]"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/12 text-[#E9D7B1]">
                <WhatsAppIcon className="h-6 w-6" />
              </div>
              <div>
                <p className="text-[12.5px] font-medium text-[#E4EBD9]">Need Immediate Help?</p>
                <p className="text-[19px] font-bold tracking-tight text-white">
                  {contactInfo.phone}
                </p>
              </div>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
