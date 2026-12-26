/**
 * Centralized Google reviews and Testimonials page data.
 * Swap rating, count, external share link, reviews, or image paths here.
 */
export const reviewsData = {
  eyebrow: 'TESTIMONIALS',
  titleLine1: 'Patient Experiences,',
  titleLine2Prefix: 'Shared ',
  titleLine2Accent: 'With Care',
  subtitle: 'Real feedback from our patients on their experience at AL-SHIFA Clinic.',
  heroImageSrc: '/images/testimonials-card.jpg',
  heroImageAlt: 'Patient Testimonials handwritten card with fresh green leaves',

  summary: {
    platform: 'Google Reviews',
    rating: '5.0',
    outOf: '5',
    reviewCount: '38 Google reviews',
    googleUrl: 'https://share.google/GOAkWnlGCNkglNGiZ',
  },

  highlightsHeading: 'What Patients Appreciate',
  highlights: [
    {
      id: 'friendly',
      icon: 'family',
      title: 'Friendly & approachable',
      description: 'A comfortable and supportive consultation experience.',
    },
    {
      id: 'clear',
      icon: 'message',
      title: 'Clear explanations',
      description: 'Patients value the time taken to explain their condition and care.',
    },
    {
      id: 'trusted',
      icon: 'heart',
      title: 'A trusted family doctor',
      description: 'Chosen by many families for consistent and long-term care.',
    },
  ],

  feedbackHeading: 'Patient Feedback',
  reviews: [
    {
      id: 'r1',
      quote: 'Very friendly... gives efficient medicine. Also gives good moral advice.',
      note: '',
      attribution: 'Google reviewer',
    },
    {
      id: 'r2',
      quote: 'Kind and friendly... explained everything... in a very clear manner.',
      note: '',
      attribution: 'Google reviewer',
    },
    {
      id: 'r3',
      quote: 'He is my family doctor... simple yet very well experienced.',
      note: '',
      attribution: 'Google reviewer',
    },
    {
      id: 'r4',
      quote: 'Was suffering with abdominal pain and indigestion... for almost 20 years...',
      note: 'Reviewer described improvement after a longer course of care.',
      attribution: 'Google reviewer',
    },
  ],

  externalCtaLabel: 'Read more patient reviews on Google',
  emptyFallback: 'Patient reviews are currently being updated. Please visit our Google profile to read verified feedback.',

  cta: {
    title: 'Book Your Consultation Today',
    subtitle: 'Experience personalised homeopathic care at AL-SHIFA Clinic.',
    buttonLabel: 'Book Appointment',
  },
};
