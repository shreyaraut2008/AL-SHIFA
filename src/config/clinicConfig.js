/**
 * Central configuration for the clinic website.
 * Swap out the logo, clinic name, copy, contact details, services, and testimonials here.
 */
export const clinicConfig = {
  brand: {
    name: 'AL-SHIFA',
    subtitle: 'CLINIC',
    tagline: 'Family Physician & Consulting Homeopath',
    footerTagline:
      'Gentle, individualized classical homeopathic care for acute and chronic conditions across all ages.',
    logoSrc: '/logo.png',
    logoAlt: 'Al-Shifa Clinic Logo',
  },

  navigation: [
    { label: 'Home', to: '/' },
    { label: 'About', to: '/about' },
    { label: 'Services', to: '/services' },
    { label: 'Our Approach', to: '/our-approach' },
    { label: 'Testimonials', to: '/testimonials' },
    { label: 'Contact', to: '/contact' },
  ],

  booking: {
    navLabel: 'Book Appointment',
    heroLabel: 'Book an Appointment',
    to: '/book-appointment',
  },

  contactInfo: {
    regdNo: '22154',
    addressLine1: 'Transit Camp No.1, Shop No.13, Nehru Nagar, Golibar',
    addressLine2: 'Santacruz (E), Mumbai – 400 055',
    phone: '+91 98207 66901',
    phoneHref: 'tel:+919820766901',
    whatsappHref: 'https://wa.me/919820766901',
    email: 'care@alshifaclinic.com',
    emailHref: 'mailto:care@alshifaclinic.com',
    googleMapsUrl: 'https://maps.app.goo.gl/UrJ1g1x3wSBTBT2aA',
    googleMapsEmbedUrl:
      'https://maps.google.com/maps?q=Al-Shifa+Clinic,+Transit+Camp+No.1,+Shop+No.13,+Nehru+Nagar,+Golibar,+Santacruz+East,+Mumbai+400055&t=&z=16&ie=UTF8&iwloc=&output=embed',
    hours: [
      { days: 'Monday – Saturday', time: '9:30 AM – 1:30 PM & 4:30 PM – 8:00 PM' },
      { days: 'Sunday', time: 'Closed' },
    ],
    shortHours: 'Mon – Sat: 9:30 AM – 1:30 PM & 4:30 PM – 8:00 PM',
  },

  hero: {
    eyebrow: 'CLASSICAL HOMEOPATHY',
    headlineLine1: 'Consult with',
    doctorName: 'Dr. Azhar Asif R. Ansari',
    qualification: 'D.H.M.S. (Bom)',
    registrationNo: '22154',
    practiceTitle: 'Family Physician & Consulting Homeopath',
    description: 'Gentle, natural and personalised homeopathic care for you and your family.',
    primaryCta: 'Book an Appointment',
    secondaryCta: 'View Our Services',
    panelSrc: '/images/hero-doctor-panel.png',
    panelAlt: 'Dr. Azhar Asif R. Ansari with a homeopathy backdrop of green foliage, remedies, mortar and pestle, and flowers',
  },

  trustBar: [
    { id: 'natural-safe', icon: 'leaf', line1: 'Natural & Safe', line2: 'Treatment' },
    { id: 'all-ages', icon: 'family', line1: 'Care for', line2: 'All Age Groups' },
    { id: 'individualised', icon: 'shield', line1: 'Individualised', line2: 'Remedies' },
    { id: 'holistic', icon: 'heart', line1: 'Holistic', line2: 'Well-being' },
  ],

  homePage: {
    aboutPreview: {
      eyebrow: 'ABOUT AL-SHIFA CLINIC',
      heading: "A Trusted Homeopathy Clinic for Your Family's Health",
      description:
        'AL-SHIFA CLINIC offers classical, gentle and effective homeopathic care for a wide range of acute and chronic health concerns, with personalised attention for every patient.',
      imageSrc: '/images/our-approach-hero.jpg',
      imageAlt: 'Al-Shifa Clinic sunlit consultation desk with amber homeopathic remedies, case notes, and botanicals',
      badges: [
        { id: 'est-trust', icon: 'calendar', label: 'Est. Care with Trust' },
        { id: 'family-centred', icon: 'family', label: 'Family-Centred' },
        { id: 'natural-healing', icon: 'leaf', label: 'Natural Healing' },
      ],
    },
    approachStrip: {
      eyebrow: 'OUR APPROACH',
      heading: 'Healing the Individual, Not Just the Disease',
      steps: [
        {
          id: 'understand',
          icon: 'lotus',
          title: 'Understand',
          description: 'A detailed discussion of your symptoms and history.',
        },
        {
          id: 'treat',
          icon: 'mortar',
          title: 'Treat',
          description: 'Individualised, classical homeopathic remedies.',
        },
        {
          id: 'follow-up',
          icon: 'refresh',
          title: 'Follow Up',
          description: 'Regular review for lasting and better results.',
        },
      ],
    },
    doctorBand: {
      eyebrow: 'MEET YOUR DOCTOR',
      name: 'Dr. Azhar Asif R. Ansari',
      credentials: 'D.H.M.S. (Bom)',
      regBadge: 'Reg. No. 22154',
      experienceBadge: '20+ Years Experience',
      quote: 'Listening deeply is the first step toward gentle, lasting healing.',
      bio: 'A dedicated homeopathic physician committed to providing safe, effective and personalised care for patients of all age groups across Santacruz East and Mumbai.',
      portraitSrc: '/images/doctor-portrait.jpg',
      portraitAlt: 'Dr. Azhar Asif R. Ansari, Consulting Homeopath',
      highlights: [
        {
          id: 'classical',
          icon: 'stethoscope',
          line1: 'Classical',
          line2: 'Homeopathy',
          detail: 'Root-cause constitutional care tailored to each patient.',
        },
        {
          id: 'personalised',
          icon: 'family',
          line1: 'Personalised',
          line2: 'Consultation',
          detail: 'Unhurried evaluation covering history and lifestyle.',
        },
        {
          id: 'safe-gentle',
          icon: 'shield',
          line1: 'Safe &',
          line2: 'Gentle Care',
          detail: 'Non-habit-forming remedies for infants to seniors.',
        },
      ],
    },
    servicesPreview: {
      eyebrow: 'OUR SERVICES',
      heading: 'Homeopathic Care for Everyday & Long-Term Health Needs',
      description:
        'A wide range of consultations and treatment options for individuals and families.',
      ctaLabel: 'Explore All Services',
      items: [
        {
          id: 'consultation',
          icon: 'stethoscope',
          title: 'Consultation',
          subtitle: '(with medicine)',
          price: '₹1,200 – 1,500',
        },
        {
          id: 'follow-up',
          icon: 'calendar',
          title: 'Follow-up',
          subtitle: '(with medicine)',
          price: '₹800 – 1,000',
        },
        {
          id: 'special-medicines',
          icon: 'mortar',
          title: 'Special',
          subtitle: 'Medicines',
          price: '₹500 – 800',
        },
        {
          id: 'home-visit',
          icon: 'homeCross',
          title: 'Home / Hospital',
          subtitle: 'Visit',
          price: '₹2,000',
        },
      ],
    },
    testimonialsBand: {
      eyebrow: 'TESTIMONIALS',
      heading: 'What Our Patients Say',
      items: [
        {
          quote:
            'Very satisfied with the treatment. The approach is calm, detailed and effective. I saw a noticeable improvement in my health.',
          attribution: 'Patient, Santacruz (E)',
        },
        {
          quote:
            'Dr. Azhar Asif R. Ansari took time to listen to every detail about my child’s recurring allergies. Within months, the relief was truly lasting.',
          attribution: 'Parent, Golibar, Mumbai',
        },
        {
          quote:
            'Gentle remedies and thoughtful follow-ups made all the difference for my chronic migraines. I recommend Al-Shifa Clinic to my whole family.',
          attribution: 'Patient, Vakola, Mumbai',
        },
      ],
    },
    bottomCta: {
      heading: 'Book Your Consultation Today',
      description:
        'Experience the benefits of classical homeopathy with personalised care and trusted guidance.',
      buttonLabel: 'Book an Appointment',
    },
  },

  aboutPage: {
    eyebrow: 'ABOUT AL-SHIFA CLINIC',
    titleLine1: 'A Legacy of',
    titleLine2Prefix: 'Natural ',
    titleLine2Accent: 'Healing',
    subtitle:
      'Trusted homeopathic care in Santacruz East, Mumbai, focused on gentle, safe and long-term healing.',
    trustStrip: [
      { id: 'since', icon: 'calendar', line1: 'Since', line2: '2008' },
      { id: 'patients', icon: 'family', line1: '12,000+', line2: 'Happy Patients' },
      { id: 'years', icon: 'shield', line1: '15+', line2: 'Years of Care' },
    ],
    heroImageSrc: '/images/clinic-signboard.jpg',
    heroImageAlt: 'Al-Shifa Clinic signboard and welcoming exterior in Santacruz East, Mumbai',
    // Swap to '/images/our-story-shelves.jpg' if you replace the existing shelves photo
    storyImageSrc: '/images/clinic-interior.jpg',
    storyImageAlt: 'Homeopathic amber bottles and white globule vials on wooden shelves',
    storyEyebrow: 'OUR STORY',
    storyHeadingLine1: 'Healing the Individual,',
    storyHeadingLine2Prefix: 'Not Just ',
    storyHeadingLine2Accent: 'the Disease',
    storyParagraph:
      'Established in 2008, Al-Shifa Clinic has been a quiet sanctuary for families across Santacruz East and Mumbai seeking compassionate, classical homeopathy. We believe lasting wellness begins by listening deeply—understanding each patient’s constitution, medical history, and daily rhythms rather than treating symptoms in isolation.',
    storyPoints: [
      'Individualized constitutional treatments',
      'Gentle remedies safe for infants, adults & seniors',
      'Focus on root-cause healing and immune vitality',
    ],
    doctor: {
      eyebrow: 'FOUNDER & CHIEF CONSULTANT',
      name: 'Dr. Azhar Asif R. Ansari',
      credentials: 'D.H.M.S. (Bom) | Family Physician & Consulting Homeopath',
      portraitSrc: '/images/doctor-portrait.jpg',
      portraitAlt: 'Dr. Azhar Asif R. Ansari, Founder and Chief Consultant at Al-Shifa Clinic',
      quote:
        'True healing is gentle, unhurried, and deeply personal—restoring balance so the body can thrive naturally.',
      bio: 'With over two decades of clinical practice, Dr. Azhar Asif R. Ansari combines classical homeopathic training with a calm, attentive bedside manner. He is trusted by generations of families for chronic respiratory, dermatological, digestive, pediatric, and constitutional care.',
      highlights: [
        { id: 'exp', icon: 'userHeart', label: '20+ Years Experience' },
        { id: 'regd', icon: 'shield', label: 'Regd No: 22154' },
        { id: 'qual', icon: 'homeCross', label: 'D.H.M.S. (Bom)' },
      ],
    },
    principlesEyebrow: 'OUR PRINCIPLES',
    principlesHeading: 'Care Built on Trust & Integrity',
    principles: [
      {
        id: 'patient-first',
        icon: 'heart',
        title: 'Patient-First Care',
        description:
          'Unhurried consultations centered on listening closely to your story, comfort, and health goals.',
      },
      {
        id: 'safe-natural',
        icon: 'leaf',
        title: 'Safe & Natural',
        description:
          'Pure, non-habit-forming remedies selected in gentle potencies suitable for every stage of life.',
      },
      {
        id: 'holistic-approach',
        icon: 'family',
        title: 'Holistic Approach',
        description:
          'Addressing physical symptoms, immunity, and lifestyle patterns together for enduring balance.',
      },
      {
        id: 'clinical-excellence',
        icon: 'shield',
        title: 'Clinical Excellence',
        description:
          'Thoughtful case-taking, structured follow-ups, and ethical guidance backed by years of practice.',
      },
    ],
    stats: [
      { value: '15+', label: 'Years of Dedicated Care' },
      { value: '12,000+', label: 'Patients Treated' },
      { value: '98%', label: 'Patient Satisfaction' },
      { value: '20+', label: 'Specialized Treatment Areas' },
    ],
    cta: {
      titleLine1: 'Experience Personalised',
      titleLine2Prefix: 'Homeopathic ',
      titleLine2Accent: 'Care',
      subtitle: 'Book a consultation with Dr. Azhar Asif R. Ansari today.',
      buttonLabel: 'Book Appointment',
    },
  },

  servicesPage: {
    eyebrow: 'OUR SERVICES',
    titleLine1: 'Homeopathic Care',
    titleLine2: 'for Your Wellbeing',
    subtitle:
      'Gentle, safe and personalized homeopathic care for a wide range of acute and chronic conditions.',
    heroImageSrc: '/images/services-hero-banner.jpg',
    heroImageAlt:
      'Our Homeopathic Care Services — corked glass globule vials and Homeopathy book beside fresh green leaves',
    heroBadges: [
      { id: 'natural-care', icon: 'leaf', label: 'Natural Care' },
      { id: 'safe-gentle', icon: 'shield', label: 'Safe & Gentle' },
      { id: 'personalized', icon: 'family', label: 'Personalized Treatment' },
    ],
    packagesHeading: 'CONSULTATION & CARE SERVICES',
    packages: [
      {
        id: 'consultation',
        icon: 'stethoscope',
        title: 'Consultation with medicine',
        price: '₹ 1,200 – 1,500',
        description: 'Initial consultation, detailed case analysis and prescribed medicine.',
      },
      {
        id: 'follow-up',
        icon: 'calendar',
        title: 'Follow-up with medicine',
        price: '₹ 800 – 1,000',
        description: 'Review of progress, necessary adjustments and medicines.',
      },
      {
        id: 'special-medicines',
        icon: 'mortar',
        title: 'Special medicines',
        price: '₹ 500 – 800',
        description: 'Condition-specific or advanced homeopathic formulations.',
      },
      {
        id: 'home-visit',
        icon: 'homeCross',
        title: 'Home / Hospital visit',
        price: '₹ 2,000',
        description: 'Consultation and treatment at your home or hospital.',
      },
    ],
    areasEyebrow: 'AREAS OF CARE',
    areasHeading: 'Conditions We Commonly Treat',
    areasSubtitle:
      'Comprehensive homeopathic care for everyday and long-term health concerns.',
    conditions: [
      { id: 'respiratory', icon: 'lungs', label: 'Respiratory Care' },
      { id: 'digestive', icon: 'stomach', label: 'Digestive Health' },
      { id: 'skin', icon: 'skin', label: 'Skin & Allergies' },
      { id: 'hormonal', icon: 'scale', label: 'Hormonal Balance' },
      { id: 'child', icon: 'child', label: 'Child Health' },
      { id: 'immunity', icon: 'shield', label: 'Immunity Support' },
      { id: 'joint', icon: 'joint', label: 'Joint & Muscle Care' },
      { id: 'stress', icon: 'lotus', label: 'Stress & Sleep' },
      { id: 'womens', icon: 'female', label: "Women's Health" },
      { id: 'wellbeing', icon: 'heartPulse', label: 'General Wellbeing' },
    ],
    cta: {
      title: 'Book Your Consultation Today',
      subtitle: 'Get personalized, holistic homeopathic care from AL-SHIFA CLINIC.',
      buttonLabel: 'Book Appointment',
    },
    trustItems: [
      {
        id: 'personalized',
        icon: 'family',
        title: 'Personalized Care',
        subtitle: 'Treatment designed for you',
      },
      {
        id: 'gentle-safe',
        icon: 'leaf',
        title: 'Gentle & Safe',
        subtitle: 'No harmful side effects',
      },
      {
        id: 'trusted',
        icon: 'shield',
        title: 'Trusted Practice',
        subtitle: 'Years of clinical experience',
      },
      {
        id: 'location',
        icon: 'mapPin',
        title: 'Convenient Location',
        subtitle: 'Santacruz East, Mumbai',
      },
    ],
  },

  approachPage: {
    eyebrow: 'OUR APPROACH',
    titleLine1: 'A Thoughtful &',
    titleLine2: 'Holistic Approach',
    titleLine3Prefix: 'to ',
    titleLine3Accent: 'Healing',
    subtitle:
      'We follow the classical principles of homeopathy with a deep focus on understanding you as a whole — not just the symptoms.',
    heroImageSrc: '/images/approach-hero.jpg',
    heroImageAlt:
      'Homeopathy bottles, white globules, foliage, and consultation notebook in soft morning light',
    processHeading: 'Our Treatment Process',
    processSubtitle:
      'A systematic and personalised journey towards long-term wellness.',
    steps: [
      {
        number: '01',
        icon: 'clipboard',
        title: 'Detailed Consultation',
        description:
          'We take time to understand your symptoms, medical history, lifestyle and constitution.',
      },
      {
        number: '02',
        icon: 'leaf',
        title: 'Individualised Prescription',
        description:
          'A carefully selected homeopathic remedy tailored to your unique needs.',
      },
      {
        number: '03',
        icon: 'refresh',
        title: 'Regular Follow-Up',
        description:
          'We monitor your progress and make timely adjustments for better, lasting results.',
      },
      {
        number: '04',
        icon: 'lotus',
        title: 'Long-Term Wellness',
        description:
          'Aiming not just for relief, but for overall balance, immunity and better quality of life.',
      },
    ],
    principlesEyebrow: 'OUR PRINCIPLES',
    principlesHeadingLine1: 'The Foundation',
    principlesHeadingLine2Prefix: 'of ',
    principlesHeadingLine2Accent: 'Our Care',
    principles: [
      {
        id: 'safe-gentle',
        icon: 'shield',
        title: 'Safe & Gentle',
        description: 'Non-habit-forming and suitable for all age groups.',
      },
      {
        id: 'individualised',
        icon: 'family',
        title: 'Individualised Care',
        description: 'Treatment designed for your unique constitution.',
      },
      {
        id: 'holistic',
        icon: 'leaf',
        title: 'Holistic Healing',
        description: 'Addresses the root cause, not just the symptoms.',
      },
      {
        id: 'long-term',
        icon: 'clock',
        title: 'Long-Term Wellness',
        description: 'Focus on lasting balance, immunity and overall health.',
      },
    ],
    philosophy: {
      eyebrow: 'OUR PHILOSOPHY',
      quote:
        'True healing begins with listening, understanding, and treating the person as a whole.',
      attribution: 'Dr. Azhar Asif R. Ansari',
      // Swap to '/images/approach-philosophy.jpg' if you add a separate photo in public/images/
      imageSrc: '/images/about-hero.jpg',
      imageAlt: 'Stone mortar and pestle with amber homeopathic bottles, white globules, and botanical leaves',
    },
    cta: {
      titleLine1: 'Start Your',
      titleAccent: 'Healing Journey',
      subtitle:
        'Book a consultation and experience our personalised approach to care.',
      buttonLabel: 'Book Appointment',
    },
  },

  testimonialsPage: {
    badge: 'Patient Stories',
    title: 'Trusted by Families',
    subtitle:
      'Real experiences from patients and parents who chose gentle, individualized homeopathic care.',
    ratingSummary: {
      score: '4.9 / 5.0',
      label: 'Average Patient Satisfaction',
      count: '350+ Families Cared For',
    },
    featured: {
      tag: 'Featured Recovery Story',
      condition: 'Pediatric Allergies & Recurrent Sinusitis',
      quote:
        '“After two years of monthly antibiotics for our six-year-old son’s recurring sinus infections and wheezing, we decided to try classical homeopathy at Al-Shifa Clinic. Within three months, his night coughing settled completely, and he hasn’t missed a single week of school this year.”',
      author: 'Farhan & Nadia K.',
      location: 'Santacruz East, Mumbai',
    },
    items: [
      {
        id: 't1',
        condition: 'Chronic Eczema',
        quote:
          'My daughter’s eczema flare-ups kept us awake most nights. Dr. Azhar Asif R. Ansari listened to every detail and within weeks her skin began calming naturally without steroid creams.',
        author: 'Meera R.',
        city: 'Golibar, Santacruz East',
      },
      {
        id: 't2',
        condition: 'Migraine Relief',
        quote:
          'I used to lose two days every week to severe migraines. Six months into treatment, both the frequency and intensity have dropped dramatically.',
        author: 'Arjun S.',
        city: 'Vakola, Mumbai',
      },
      {
        id: 't3',
        condition: 'Hormonal Balance',
        quote:
          'The unhurried consultations made me feel truly heard. My cycles regularized naturally and my energy levels feel steady again.',
        author: 'Zainab M.',
        city: 'Kalina, Mumbai',
      },
      {
        id: 't4',
        condition: 'Digestive Health',
        quote:
          'Years of persistent acidity and bloating improved steadily after starting my constitutional remedy. Simple, gentle, and effective.',
        author: 'Rohan D.',
        city: 'Bandra East',
      },
      {
        id: 't5',
        condition: 'Senior Joint Care',
        quote:
          'My mother’s knee stiffness made morning walks difficult. Gentle homeopathic care alongside light physiotherapy has given her mobility back.',
        author: 'Priya V.',
        city: 'Nehru Nagar',
      },
      {
        id: 't6',
        condition: 'Allergic Rhinitis',
        quote:
          'Every spring meant constant sneezing and fatigue. This is the first season in ten years I’ve enjoyed outdoors comfortably.',
        author: 'Tariq A.',
        city: 'Khar East',
      },
    ],
    cta: {
      title: 'Begin Your Own Healing Journey',
      description:
        'Have questions about whether homeopathy is right for your concern? Book an initial consultation today.',
      buttonLabel: 'Book an Appointment',
    },
  },

  contactPage: {
    eyebrow: 'GET IN TOUCH',
    titleLine1: 'We’re Here',
    titleLine2Prefix: 'for ',
    titleLine2Accent: 'Your Health',
    subtitle:
      'Book a consultation, ask a query, or visit the clinic. Our team will be glad to assist you.',
    ctaLabel: 'Book an Appointment',
    heroImageSrc: '/images/contact-hero.jpg',
    heroImageAlt:
      'Contact Us folded card with dark green fountain pen, amber homeopathic bottle, and white globules',
    formHeading: 'Book an Appointment',
    formSubtitle: "Fill in your details and we'll confirm your appointment.",
    timeOptions: [
      '9:30 AM – 11:00 AM',
      '11:00 AM – 12:30 PM',
      '12:30 PM – 1:30 PM',
      '4:30 PM – 6:00 PM',
      '6:00 PM – 7:00 PM',
      '7:00 PM – 8:00 PM',
    ],
    mapHeading: 'Find Us Here',
    mapArea: 'Santacruz East, Mumbai',
    trustStrip: [
      {
        id: 'easy-appointment',
        icon: 'calendar',
        title: 'Easy Appointment',
        subtitle: 'Book online or call us',
      },
      {
        id: 'walk-ins',
        icon: 'shield',
        title: 'Walk-Ins Welcome',
        subtitle: 'Visit during clinic hours',
      },
      {
        id: 'personalized',
        icon: 'heart',
        title: 'Personalized Care',
        subtitle: 'Dedicated health support',
      },
    ],
  },

  bookingPage: {
    eyebrow: 'APPOINTMENT',
    titleLine1: 'Book Your',
    titleLine2: 'Consultation',
    leftPanel: {
      eyebrow: 'CONSULT WITH DR. AZHAR ASIF R. ANSARI',
      headingLine1: 'Personalised',
      headingLine2: 'Homeopathic Care',
      subtitle:
        'Book your consultation for a safe, gentle and holistic approach to your health.',
      imageSrc: '/images/consultation-left-panel.jpg',
      imageAlt:
        'Amber homeopathic dropper bottles, white globules, mortar and pestle with Personalised Homeopathic Care panel',
    },
    timeSlots: [
      '10:00 AM',
      '11:15 AM',
      '12:30 PM',
      '04:30 PM',
      '06:15 PM',
      '07:30 PM',
    ],
    preparationTips: [
      'Bring a list of your current medications, supplements, or recent lab reports.',
      'Note when your primary symptoms started and what tends to make them better or worse.',
      'Arrive 10 minutes early for in-clinic visits, or test your audio/video link beforehand for online care.',
    ],
  },

  footer: {
    topServices: [
      { label: 'Respiratory & Allergies', to: '/services' },
      { label: 'Skin & Hair Care', to: '/services' },
      { label: 'Child & Pediatric Care', to: '/services' },
      { label: "Women's Health", to: '/services' },
      { label: 'Digestive & Gut Health', to: '/services' },
    ],
    copyright: 'Al-Shifa Clinic. All rights reserved.',
  },
};
