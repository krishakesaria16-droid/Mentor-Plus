export const BRAND = {
  name: 'MENTOR+',
  fullName: 'MENTOR+ Tuition Classes',
  tagline: "Adds '+' to your ambitions.",
  founder: 'Amee Kesariya',
  founderRole: 'Founder & Head Educator',
  phoneDisplay: '+91 79903 30033',
  phoneHref: 'tel:+917990330033',
  whatsappNumber: '917990330033',
  whatsappMessage:
    'Hello Mentor+, I would like to know more about your tuition classes and book a demo lecture.',
  instagramHandle: '@Mentorplus.rajkot',
  instagramUrl: 'https://www.instagram.com/Mentorplus.rajkot/',
  googleBusinessUrl: 'https://share.google/igyUi5no6c50JzrFI',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Mentor%2B+Tuition+Class,+Anmol+308,+Sadhu+Vasvani+Road,+Yogi+Nagar,+Rajkot,+Gujarat+360005&output=embed',
  mapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Mentor%2B+Tuition+Class,+Anmol+308,+Sadhu+Vasvani+Road,+Yogi+Nagar,+Rajkot,+Gujarat+360005',
  addressLines: [
    'Anmol, 308, Sadhu Vasvani Road,',
    'Yogi Nagar, Rajkot,',
    'Gujarat 360005, India.',
  ],
  addressSingleLine:
    'Anmol, 308, Sadhu Vasvani Road, Yogi Nagar, Rajkot, Gujarat 360005, India',
};

export function getWhatsAppUrl(customMessage?: string): string {
  const msg = encodeURIComponent(customMessage ?? BRAND.whatsappMessage);
  return `https://wa.me/${BRAND.whatsappNumber}?text=${msg}`;
}

export const IMAGES = {
  heroMentoring: '/assets/aistudio/image_737014b4.png',
  founderPortrait: '/assets/aistudio/WhatsApp_Image_2026-12-11_at_8.04.34_PM_263ae852.jpeg',
  programFoundation: '/src/assets/images/program_foundation_1796998489818.jpg',
  programMiddle: '/src/assets/images/program_middle_school_1796998489162.jpg',
  programBoard: '/src/assets/images/program_board_prep_1796998490241.jpg',
  homeTutoring: '/src/assets/images/home_tutoring_1796998492284.jpg',
};

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'programs', label: 'Programs' },
  { id: 'home-tutoring', label: 'Home Tutoring' },
  { id: 'approach', label: 'Our Approach' },
  { id: 'results', label: 'Results' },
  { id: 'testimonials', label: 'Testimonials' },
  { id: 'contact', label: 'Contact' },
] as const;

export interface WhyChooseItem {
  number: string;
  title: string;
  description: string;
  emphasis?: 'wide' | 'standard';
  iconName:
    | 'users'
    | 'heart'
    | 'award'
    | 'lightbulb'
    | 'clipboard'
    | 'message'
    | 'book'
    | 'trending';
}

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    number: '01',
    title: 'One-to-One & Small Group Tuition',
    description:
      'Focused teaching and individual attention in carefully managed groups so no student is overlooked in a crowded classroom.',
    emphasis: 'wide',
    iconName: 'users',
  },
  {
    number: '02',
    title: 'Personal Attention',
    description:
      'Every student’s learning pace, strengths, and classroom needs are understood and guided with patience.',
    emphasis: 'standard',
    iconName: 'heart',
  },
  {
    number: '03',
    title: 'Experienced Educators',
    description:
      'Steady mentorship from experienced and trained tutors committed to academic clarity and student confidence.',
    emphasis: 'standard',
    iconName: 'award',
  },
  {
    number: '04',
    title: 'Concept-Based Learning',
    description:
      'Strong academic fundamentals built through clear, step-by-step explanations rather than short-term memorisation.',
    emphasis: 'wide',
    iconName: 'lightbulb',
  },
  {
    number: '05',
    title: 'Regular Tests',
    description:
      'Consistent chapter and unit assessments designed to build exam readiness and measure steady academic progress.',
    emphasis: 'standard',
    iconName: 'clipboard',
  },
  {
    number: '06',
    title: 'Doubt-Solving Sessions',
    description:
      'Dedicated opportunities to ask questions openly and resolve conceptual gaps before moving ahead.',
    emphasis: 'standard',
    iconName: 'message',
  },
  {
    number: '07',
    title: 'Homework Support',
    description:
      'Structured daily practice and guided study habits that turn school assignments into meaningful revision.',
    emphasis: 'standard',
    iconName: 'book',
  },
  {
    number: '08',
    title: 'Performance Tracking',
    description:
      'Regular academic progress evaluation so students and parents have a clear picture of improvement throughout the year.',
    emphasis: 'standard',
    iconName: 'trending',
  },
];

export interface ProgramItem {
  number: string;
  key: 'foundation' | 'middle' | 'board';
  title: string;
  classRange: string;
  defaultStandard:
    | 'Standard 1'
    | 'Standard 3'
    | 'Standard 6'
    | 'Standard 7'
    | 'Standard 9'
    | 'Standard 10';
  description: string;
  outcomes: string[];
  image: string;
  imageAlt: string;
}

export const ACADEMIC_PROGRAMS: ProgramItem[] = [
  {
    number: '01',
    key: 'foundation',
    title: 'Foundation',
    classRange: 'Classes 1–5',
    defaultStandard: 'Standard 3',
    description:
      'Building joyful curiosity alongside strong core habits. We focus on clear reading, expressive writing, early numeracy, and steady study discipline in a calm, supportive setting.',
    outcomes: [
      'Academic fundamentals',
      'Reading and writing skills',
      'Concept clarity',
      'Learning discipline',
      'Personalised attention',
    ],
    image: IMAGES.programFoundation,
    imageAlt:
      'Primary school student writing in a notebook with a patient Mentor+ educator guiding beside them',
  },
  {
    number: '02',
    key: 'middle',
    title: 'Middle School',
    classRange: 'Classes 6–8',
    defaultStandard: 'Standard 7',
    description:
      'Bridging foundational skills into deeper subject mastery. Students strengthen analytical reasoning, structured problem solving, and independent confidence across school subjects.',
    outcomes: [
      'Subject understanding',
      'Analytical thinking',
      'Concept development',
      'Regular practice',
      'Academic confidence',
    ],
    image: IMAGES.programMiddle,
    imageAlt:
      'Small group of middle school students studying mathematics and science with an educator at Mentor+',
  },
  {
    number: '03',
    key: 'board',
    title: 'Board Preparation',
    classRange: 'Classes 9–10',
    defaultStandard: 'Standard 10',
    description:
      'Structured, disciplined preparation for crucial secondary and board examination years—combining thorough syllabus clarity, timed practice papers, and targeted doubt resolution.',
    outcomes: [
      'Board examination preparation',
      'Structured revision',
      'Mock board examinations',
      'Practice papers',
      'Doubt-solving sessions',
      'Performance evaluation',
    ],
    image: IMAGES.programBoard,
    imageAlt:
      'Class 10 students working on board preparation practice papers under mentor supervision',
  },
];

export const HOME_TUTORING_HIGHLIGHTS = [
  'Personalised teaching tailored to the student’s pace',
  'One-to-one academic guidance in a focused setting',
  'Convenient, comfortable learning at home',
  'Experienced educators aligned with school syllabi',
  'Deep concept clarity across core subjects',
  'Dedicated homework and examination support',
  'Flexible arrangements subject to availability',
];

export const METHODOLOGY_STAGES = [
  {
    step: '01',
    title: 'Student Assessment',
    description: 'Understand the student’s current academic level and classroom comfort.',
  },
  {
    step: '02',
    title: 'Understanding the Learner',
    description: 'Identify individual strengths, learning style, and improvement areas.',
  },
  {
    step: '03',
    title: 'Personal Learning Strategy',
    description: 'Develop a clear, appropriate learning approach tailored to the child.',
  },
  {
    step: '04',
    title: 'Concept-Based Teaching',
    description: 'Explain subjects through simple, structured methods that build true clarity.',
  },
  {
    step: '05',
    title: 'Practice & Homework',
    description: 'Reinforce concepts steadily through regular guided practice.',
  },
  {
    step: '06',
    title: 'Regular Assessments',
    description: 'Evaluate progress consistently through chapter tests and assignments.',
  },
  {
    step: '07',
    title: 'Performance Tracking',
    description: 'Identify conceptual gaps early and monitor steady improvement.',
  },
  {
    step: '08',
    title: 'Academic Confidence',
    description: 'Build stronger understanding, exam composure, and learning independence.',
  },
] as const;

export const RESULT_STATS = [
  {
    value: 20,
    suffix: '+',
    label: 'Years of Teaching Experience',
    note: 'Institute-provided academic record',
  },
  {
    value: 100,
    suffix: '%',
    label: 'Board Results*',
    note: 'Institute-stated historical track record',
  },
  {
    display: '1–10',
    label: 'Classes Covered',
    note: 'English Medium · GSEB, ICSE & CBSE',
  },
  {
    display: '5.0 / 5',
    label: 'Google Business Rating',
    note: 'Subject to current profile verification',
  },
  {
    value: 36,
    suffix: '',
    label: 'Google Reviews',
    note: 'Subject to current profile verification',
  },
] as const;

// Authentic Google Business review themes verified from the institute's supplied profile summary.
// Reviewer identities are intentionally not fabricated.
export const AUTHENTIC_REVIEW_THEMES = [
  {
    theme: 'Experienced & Supportive Teachers',
    summary:
      'Parents on Google consistently highlight the dedication of experienced, approachable teachers who patiently guide students through difficult topics and encourage steady academic progress.',
    attribution: 'Verified Google Business Review Theme',
  },
  {
    theme: 'Simple, Clear Explanations',
    summary:
      'Families appreciate how complex concepts are broken down into simple, understandable steps—helping students move away from rote memorisation toward genuine clarity.',
    attribution: 'Verified Google Business Review Theme',
  },
  {
    theme: "Amee Ma'am's Personal Mentorship",
    summary:
      'Reviews specifically commend Amee Ma’am’s teaching approach, individual attention to each child, and consistent commitment to building student confidence.',
    attribution: 'Verified Google Business Review Theme',
  },
  {
    theme: 'Friendly & Supportive Learning Environment',
    summary:
      'Parents note the welcoming, disciplined, and encouraging classroom atmosphere where students feel comfortable asking doubts and developing regular study habits.',
    attribution: 'Verified Google Business Review Theme',
  },
] as const;

export const FAQ_ITEMS = [
  {
    question: 'Which classes does Mentor+ teach?',
    answer:
      'Mentor+ provides academic tuition and mentoring for school students from Standard 1 to Standard 10, structured across Foundation (Classes 1–5), Middle School (Classes 6–8), and Board Preparation (Classes 9–10).',
  },
  {
    question: 'Which educational boards are supported?',
    answer:
      'Our established tuition programs support State Board / GSEB, ICSE, and CBSE curricula. Parents whose children study in the IB curriculum may also select IB in the inquiry form so our team can discuss specific academic requirements directly.',
  },
  {
    question: 'Are classes conducted in English medium?',
    answer:
      'Yes. All tuition classes and home tutoring sessions at Mentor+ are conducted in English medium only.',
  },
  {
    question: 'Does Mentor+ offer one-to-one tuition?',
    answer:
      'Yes. Mentor+ offers both one-to-one tuition and small-group tuition so that every learner receives genuine individual attention suited to their pace.',
  },
  {
    question: 'Are home tutoring services available?',
    answer:
      'Yes. Mentor+ offers Home Tutoring Services for families seeking personalised one-to-one academic guidance at home, with arrangements subject to educator availability and location within Rajkot.',
  },
  {
    question: 'Are regular tests conducted?',
    answer:
      'Yes. Regular chapter assessments, practice tests, and performance tracking are built into our teaching methodology so students and parents can monitor progress steadily.',
  },
  {
    question: 'Do you provide board examination preparation?',
    answer:
      'Yes. Our Board Preparation program for Classes 9 and 10 focuses on structured revision, practice papers, mock board examinations, dedicated doubt-solving sessions, and continuous performance evaluation.',
  },
  {
    question: 'Can parents book a demo lecture?',
    answer:
      'Yes. Parents and students can book a free demo lecture by submitting the inquiry form on this website, calling +91 79903 30033, or reaching out via WhatsApp.',
  },
  {
    question: 'How can parents contact the institute?',
    answer:
      'You can reach Amee Kesariya and the Mentor+ team directly by phone or WhatsApp at +91 79903 30033, via Instagram at @Mentorplus.rajkot, or by submitting the inquiry form above.',
  },
  {
    question: 'Where is Mentor+ located?',
    answer:
      'Mentor+ Tuition Class is located at Anmol, 308, Sadhu Vasvani Road, Yogi Nagar, Rajkot, Gujarat 360005, India.',
  },
] as const;
