// All page copy lives here. Edit text in this file; components only read from it.
import { yearsOfExperience } from './profile';

const y = yearsOfExperience;

export const content = {
  meta: {
    title: 'César Vele · Drupal Developer & DevOps Engineer',
    description: `Web developer with ${y}+ years of Drupal experience: custom sites, Drupal 7 migrations, containerized CI/CD deployments, GA4/GTM analytics and full-service SEO. Working remotely from Ecuador.`,
  },
  nav: { services: 'Services', projects: 'Projects', experience: 'Experience', contact: 'Contact', cta: 'Book a call' },
  hero: {
    badge: 'Available for remote work',
    title: 'Drupal sites that get <em>measured</em>, ranked and converted.',
    intro: `I'm César, a web developer based in Cuenca, Ecuador, with ${y}+ years building and maintaining Drupal platforms, with an MSc in DevOps. I ship them in containers through automated GitLab CI pipelines, then set up tracking (GA4, Tag Manager, Looker Studio) and SEO, so your site doesn't just work: you can see the results it brings.`,
    ctaPrimary: 'Book a call',
    ctaSecondary: 'See projects',
    meta: [
      ['Experience', `${y}+ years · MSc DevOps`],
      ['Location', 'Cuenca, Ecuador (GMT-5)'],
      ['Languages', 'Spanish (native) · English (B2)'],
      ['Status', 'Available · remote'],
    ],
  },
  stats: [
    [`${y}+`, 'years building with Drupal'],
    ['D7 → D8+', 'institutional site migrations'],
    ['CI/CD', 'containerized deploys with GitLab, Docker & Podman'],
    ['GA4 · GTM', 'event and conversion tracking'],
  ],
  services: {
    label: 'What I do',
    title: 'Five ways I can help you',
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
        title: 'DevOps & deployment',
        desc: 'I containerize your app, automate builds and deploys with GitLab CI, and provision infrastructure on AWS as code. Fewer manual steps, safer releases.',
        tags: ['Docker', 'Podman', 'GitLab CI', 'Terraform', 'Ansible', 'AWS'],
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
        title: 'PHP to T3 Stack migration',
        desc: 'Migrated legacy PHP sites to the T3 Stack, packaged them in Podman containers and deployed them through an automated GitLab CI pipeline.',
        tags: ['T3 Stack', 'Podman', 'GitLab CI'],
        url: '',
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
          'Migrated legacy PHP sites to the T3 Stack, containerized with Podman.',
          'Automated build and deploy pipelines with GitLab CI.',
        ],
      },
    ],
    education: [
      {
        title: 'MSc in Development and Operations (DevOps)',
        place: 'Universidad Internacional de La Rioja (UNIR) · 2026',
      },
      {
        title: 'B.Eng. in Computer Science',
        place: 'Universidad del Azuay · 2009 – 2015',
      },
    ],
  },
  process: {
    label: 'How I work',
    title: 'A simple, transparent process',
    steps: [
      ['Understand', 'A call to learn your goal, review what you have and agree on scope with a fixed quote.'],
      ['Build', 'Weekly progress you can review. No weeks of silence.'],
      ['Launch', 'Automated deploy pipeline, redirects, tracking in place and everything documented.'],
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
