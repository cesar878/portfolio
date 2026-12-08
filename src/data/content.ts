// All page copy lives here. Edit text in this file; components only read from it.
import { yearsOfExperience } from './profile';

const y = yearsOfExperience;

export const content = {
  meta: {
    title: 'César Vele · Drupal Developer & Web Analytics Specialist',
    description: `Web developer with ${y}+ years of Drupal experience: custom sites, Drupal 7 migrations, GA4/GTM analytics and full-service SEO. Working remotely from Ecuador.`,
  },
  nav: { services: 'Services', projects: 'Projects', experience: 'Experience', contact: 'Contact', cta: 'Book a call' },
  hero: {
    badge: 'Available for remote work',
    title: 'Drupal sites that get <em>measured</em>, ranked and converted.',
    intro: `I'm César, a web developer based in Cuenca, Ecuador, with ${y}+ years building and maintaining Drupal platforms. Beyond the code, I set up tracking (GA4, Tag Manager, Looker Studio) and SEO, so your site doesn't just work: you can see the results it brings.`,
    ctaPrimary: 'Book a call',
    ctaSecondary: 'See projects',
    meta: [
      ['Experience', `${y}+ years in Drupal`],
      ['Location', 'Cuenca, Ecuador (GMT-5)'],
      ['Languages', 'Spanish (native) · English (B2)'],
      ['Status', 'Available · remote'],
    ],
  },
  stats: [
    [`${y}+`, 'years building with Drupal'],
    ['D7 → D8+', 'institutional site migrations'],
    ['GA4 · GTM', 'event and conversion tracking'],
  ],
  services: {
    label: 'What I do',
    title: 'Four ways I can help you',
    items: [
      {
        title: 'Drupal sites & platforms',
        desc: 'Custom development: bespoke modules, Twig themes, content types and REST API integrations.',
        tags: ['Drupal', 'PHP', 'Twig', 'Composer'],
      },
      {
        title: 'Drupal 7 migration',
        desc: 'Drupal 7 no longer gets security support. I move your site to a current version while keeping content, URLs and rankings.',
        tags: ['Drupal 7 → 10/11', 'Drush', 'Redirects'],
      },
      {
        title: 'Analytics & tracking',
        desc: 'I set up GA4 and Google Tag Manager, define events and conversions, and build Looker Studio reports people actually read.',
        tags: ['GA4', 'GTM', 'Looker Studio'],
      },
      {
        title: 'SEO & Google Ads',
        desc: 'End-to-end SEO: keyword research, on-page and content optimization, technical SEO, link building and domain authority. Plus Google Ads campaigns tied to real conversions.',
        tags: ['On-page', 'Off-page', 'Technical SEO', 'Google Ads'],
      },
    ],
  },
  projects: {
    label: 'Projects',
    title: 'Selected work',
    items: [
      // TODO: add your projects. "url" and "image" are optional (put images in /public).
      {
        title: 'uazuay.edu.ec institutional portal',
        desc: 'Migrated institutional subdomains from Drupal 7 to Drupal 8, with custom Twig themes and an SEO strategy across several subdomains.',
        tags: ['Drupal 8', 'Twig', 'SEO'],
        url: 'https://www.uazuay.edu.ec',
        image: '',
      },
      {
        title: 'Institutional tracking & reporting',
        desc: 'Implemented and monitored events and conversions with GA4 and Google Tag Manager, with Looker Studio reports for the uazuay.edu.ec domain.',
        tags: ['GA4', 'GTM', 'Looker Studio'],
        url: '',
        image: '',
      },
      {
        title: 'Campaigns & domain authority',
        desc: 'Built and maintained institutional Google Ads campaigns, and restructured backlinks to improve domain authority.',
        tags: ['Google Ads', 'SEO', 'Backlinks'],
        url: '',
        image: '',
      },
    ],
  },
  experience: {
    label: 'Experience',
    title: 'Career',
    items: [
      {
        role: 'Software Analyst',
        company: 'Universidad del Azuay',
        period: 'Apr 2018 – Present',
        place: 'Cuenca, Ecuador',
        points: [
          'Migrated institutional subdomains from Drupal 7 to Drupal 8.',
          'Built custom Twig themes and bespoke modules.',
          'RESTful API integrations, Composer and Drush workflows.',
          'SEO strategy and Google Ads campaign management.',
          'Tracking with GA4, GTM and Looker Studio reports.',
          'Container setup and management with Podman.',
        ],
      },
    ],
    education: {
      title: 'B.Eng. in Computer Science',
      place: 'Universidad del Azuay · 2009 – 2015',
    },
  },
  process: {
    label: 'How I work',
    title: 'A simple, transparent process',
    steps: [
      ['Understand', 'A call to learn your goal, review what you have and agree on scope with a fixed quote.'],
      ['Build', 'Weekly progress you can review. No weeks of silence.'],
      ['Launch', 'Go-live, redirects, tracking in place and everything documented.'],
      ['Measure & improve', 'We review GA4 data and decide next steps with numbers, not guesses.'],
    ],
  },
  stack: { label: 'Stack', title: 'Tools I work with' },
  contact: {
    label: 'Contact',
    title: 'Have a project in mind?',
    text: 'Tell me what you need. I reply within 24 hours.',
    copy: 'Copy email',
    copied: 'Copied!',
    whatsappMsg: "Hi César, I saw your portfolio and I'd like to talk about a project.",
  },
  footer: { built: 'Built in Cuenca, Ecuador.' },
};
