import tictactoeIcon from './assets/tictactoe_icon.jpg';
import cleansnapIcon from './assets/cleansnap_icon.jpg';
import spendlyIcon from './assets/spendly_icon.jpg';
import photorecoveryIcon from './assets/photorecovery_icon.jpg';
import rentworthyIcon from './assets/rentworthy_icon.png';
import dreamcatcherIcon from './assets/dreamcatcher_icon.png';

export const PROFILE = {
  name: 'Aarsh Patel',
  role: 'Flutter Developer',
  studioName: 'Aarsh Tech',
  location: 'Surat, Gujarat, India',
  experienceYears: '3.5+',
  hiringEmail: 'patelaarsh1474@gmail.com',
  supportEmail: 'aarsh.official.dev@gmail.com',
  resumeUrl: './AarshPatelCV.pdf',
  resumeFileName: 'AarshPatelCV.pdf',
  linkedinUrl: 'https://www.linkedin.com/in/aarsh-patel-023b13241',
  githubUrl: 'https://github.com/aarshpatel1474',
  playStoreProfileUrl:
    'https://play.google.com/store/apps/developer?id=Aarsh+Tech&hl=en_IN',
  heroSummary:
    'Flutter Developer with 3.5+ years of experience building and maintaining cross-platform mobile applications with Flutter and Dart across e-commerce, travel booking, event companion, and rental marketplace domains.',
  aboutParagraphs: [
    'I am a Flutter Developer focused on clean architecture, responsive UI, and smooth cross-platform mobile experiences using Flutter and Dart. Over 3.5+ years across product teams and independent releases, I have delivered production features with Riverpod and GetX state management, REST APIs, Firebase, and offline-first local storage—plus published personal Android apps under Aarsh Tech on Google Play.',
  ],
};

export const STATS = [
  { value: '3.5+', label: 'Years Experience' },
  { value: '3', label: 'Companies' },
  { value: '4', label: 'Company Projects' },
  { value: '3+', label: 'Live Play Apps' },
];

export const SKILLS = [
  'Flutter',
  'Dart',
  'Riverpod',
  'GetX',
  'REST API Integration',
  'Firebase Integration',
  'Local Database & Storage',
  'Responsive UI',
  'Reusable Components',
  'Clean Code Architecture',
  'Git & GitHub',
  'Google Play Deployment',
];

export const EXPERIENCES = [
  {
    id: 'coding-bee',
    company: 'Coding Bee Infotech',
    role: 'Flutter Developer',
    duration: 'Feb 2025 – Nov 2026',
    isLatest: true,
    responsibilities: [
      'Developed and maintained cross-platform mobile applications using Flutter and Dart.',
      'Implemented Riverpod for efficient state management and scalable application architecture.',
      'Contributed to feature development, UI enhancements, bug fixing, and performance optimization.',
      'Built reusable components while maintaining clean, maintainable code.',
    ],
    projects: [
      { id: 'rentworthy', name: 'Rentworthy – Supplier & Renter Applications' },
      { id: 'dreamcatcher', name: 'Dreamcatcher Events' },
    ],
  },
  {
    id: 'coding-house',
    company: 'Coding House',
    role: 'Flutter Developer',
    duration: 'Feb 2023 – Feb 2025',
    isLatest: false,
    responsibilities: [
      'Worked on multiple cross-platform mobile application projects using Flutter and Dart.',
      'Developed responsive user interfaces and reusable UI components.',
      'Implemented GetX for state management and application navigation.',
      'Contributed to feature development, application maintenance, and debugging.',
    ],
    projects: [{ id: 'ui-holidays', name: 'U & I Holidays' }],
  },
  {
    id: 'forefront',
    company: 'Forefront Infotech',
    role: 'Flutter Developer Intern',
    duration: 'Internship',
    isLatest: false,
    responsibilities: [
      'Gained hands-on experience in cross-platform mobile application development using Flutter and Dart.',
      'Assisted in developing mobile application features, UI screens, and debugging workflows.',
    ],
    projects: [{ id: 'nopcommerce', name: 'nopCommerce – E-commerce Application' }],
  },
];

export const PROFESSIONAL_PROJECTS = [
  {
    id: 'rentworthy',
    name: 'RentWorthy – Supplier & Renter Applications',
    icon: rentworthyIcon,
    company: 'Coding Bee Infotech',
    category: 'Rental Marketplace',
    platform: 'Android & iOS (Flutter)',
    role: 'Flutter Developer',
    contributionType: 'Core Feature Development',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.rentworthy.app',
    featured: true,
    techStack: ['Flutter', 'Dart', 'Riverpod'],
    summary:
      'Peer-to-peer and B2C rental marketplace connecting local suppliers and renters across tools, electronics, event gear, and everyday items with pickup or delivery.',
    contributions: [
      'Developed supplier-side workflows for listing, organizing, and managing rental inventory.',
      'Implemented renter-side flows for browsing, discovering, and renting available items.',
      'Structured scalable state management and reactive UI updates with Riverpod.',
    ],
  },
  {
    id: 'dreamcatcher',
    name: 'Dreamcatcher Events',
    icon: dreamcatcherIcon,
    company: 'Coding Bee Infotech',
    category: 'Events & Attendee Companion',
    platform: 'Android & iOS (Flutter)',
    role: 'Flutter Developer',
    contributionType: 'App Updates & New Features',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.dream.catcher.events',
    featured: true,
    techStack: ['Flutter', 'Dart', 'GetX'],
    summary:
      'Official event program guide and companion app for registered music camp attendees, providing artist lineups, detailed schedules, venue maps, FAQs, and camper support.',
    contributions: [
      'Updated and enhanced screens in an existing production app to improve UI polish and attendee UX.',
      'Implemented and integrated the new Companion feature using GetX state management.',
      'Maintained smooth navigation across artist listings, schedules, venue maps, and attendee support.',
    ],
  },
  {
    id: 'ui-holidays',
    name: 'U & I Holidays',
    company: 'Coding House',
    category: 'Travel & Holiday Booking',
    platform: 'Cross-Platform Mobile (Flutter)',
    role: 'Flutter Developer',
    featured: true,
    techStack: ['Flutter', 'Dart', 'GetX'],
    summary:
      'Travel and holiday booking application enabling users to browse and book curated holiday packages.',
    contributions: [
      'Contributed to core mobile UI development and package browsing workflows.',
      'Implemented GetX state management and structured application navigation.',
      'Built reusable UI widgets for consistent screens across the booking flow.',
    ],
  },
  {
    id: 'nopcommerce',
    name: 'nopCommerce – E-commerce Application',
    company: 'Forefront Infotech',
    category: 'E-commerce',
    platform: 'Cross-Platform Mobile (Flutter)',
    role: 'Flutter Developer Intern',
    featured: false,
    techStack: ['Flutter', 'Dart'],
    summary:
      'E-commerce mobile application built on top of the nopCommerce platform.',
    contributions: [
      'Contributed to mobile shopping features and UI screen refinements.',
      'Assisted with debugging, testing, and development workflows alongside the team.',
    ],
  },
];

export const PERSONAL_APPS = [
  {
    id: 'tictactoe',
    name: 'Tic Tac Toe : 2 Player XO & AI',
    icon: tictactoeIcon,
    categoryLabel: 'Board & Strategy',
    status: 'Live on Google Play',
    techTags: ['Android', 'Game Logic / AI', 'Offline 2P'],
    playStoreUrl:
      'https://play.google.com/store/apps/details?id=com.aarsh.tictactoe&hl=en_IN',
    privacyPolicyUrl:
      'https://sites.google.com/view/tictactoeglow2playerxo/home',
    shortDesc:
      'Neon Tic Tac Toe with Infinity Mode, 3×3 to 6×6 boards, smart AI, and offline 2-player battles.',
  },
  {
    id: 'cleansnap',
    name: 'Duplicate Photos Find & Remove',
    icon: cleansnapIcon,
    categoryLabel: 'Gallery Cleaner',
    status: 'Live on Google Play',
    techTags: ['On-Device Scan', 'MediaStore', 'Privacy-First'],
    playStoreUrl:
      'https://play.google.com/store/apps/details?id=com.aarsh.duplicatephotofinder&hl=en_IN',
    privacyPolicyUrl:
      'https://sites.google.com/view/duplicate-photo-finder-policy/home',
    shortDesc:
      'Private on-device cleaner to find exact duplicates, similar shots, blurry photos, and old screenshots.',
  },
  {
    id: 'spendly',
    name: 'Expense Tracker : Spendly',
    icon: spendlyIcon,
    categoryLabel: 'Finance & Budget',
    status: 'Live on Google Play',
    techTags: ['Offline Storage', 'Charts', 'Excel Export'],
    playStoreUrl:
      'https://play.google.com/store/apps/details?id=com.aarsh.spendly&hl=en_IN',
    privacyPolicyUrl:
      'https://sites.google.com/view/aarsh-spendly-privacy-policy/home',
    shortDesc:
      '100% offline expense and budget tracker with daily logs, visual spending charts, and Excel export.',
  },
  {
    id: 'photorecovery',
    name: 'Photo Recovery',
    icon: photorecoveryIcon,
    categoryLabel: 'Recovery Utility',
    status: 'Testing on Play Store',
    techTags: ['Storage Scan', 'On-Device', 'Android'],
    playStoreUrl:
      'https://play.google.com/store/apps/details?id=com.aarsh.photorecovery&hl=en_IN',
    privacyPolicyUrl:
      'https://sites.google.com/view/privacypolicyforphotorecovery/home',
    playStoreLabel: 'Play Store (Testing)',
    shortDesc:
      'Private on-device recovery tool to scan storage and restore deleted photos. Coming soon to Google Play.',
  },
];

export const EDUCATION = {
  degree: 'Bachelor of Computer Applications (BCA)',
  college: 'Vivekanand College, Jahangirpura, Surat',
  university: 'Veer Narmad South Gujarat University (VNSGU)',
  graduationYear: '2022',
};

