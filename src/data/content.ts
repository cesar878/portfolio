// All page copy lives here. Edit text in this file; components only read from it.
import { yearsOfExperience } from './profile';

const y = yearsOfExperience;

export const content = {
  meta: {
    title: 'César Vele · Drupal Developer & DevOps Engineer',
    description: `Web developer with ${y}+ years of Drupal experience: custom Drupal 11 modules and themes, containerized CI/CD deployments, GA4/GTM analytics and full-service SEO. Working remotely from Ecuador.`,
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
    ['CI/CD', 'containerized deploys with GitLab, Docker & Podman'],
    ['GA4 · GTM', 'event and conversion tracking'],
  ],
  services: {
    label: 'What I do',
    title: 'Four ways I can help you',
    items: [
      {
        title: 'Drupal 10/11 development',
        desc: 'Custom modules built to your business rules, Twig themes from your design, content architecture and REST API integrations, on current Drupal.',
        tags: ['Drupal 11', 'Custom modules', 'Twig', 'PHP', 'Composer'],
      },
      {
        title: 'DevOps & deployment',
        desc: 'I containerize your app, automate builds and deploys with GitLab CI, and provision infrastructure on AWS as code, including automated disaster recovery. Fewer manual steps, safer releases.',
        tags: ['Docker', 'Podman', 'GitLab CI', 'Jenkins', 'Terraform', 'Ansible', 'AWS'],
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
      // Add your projects here. "url", "repo" and "image" are optional (put images in /public).
      {
        title: 'Herbario Azuay specimen explorer',
        desc: 'Custom Drupal module (8 to 11) that powers the public herbarium catalog: Vue.js search over a REST API, Twig detail pages with photos and maps, SEO-friendly slug URLs with 301 redirects, and dynamic meta, Open Graph and Twitter tags for every specimen.',
        tags: ['Drupal 11', 'Custom module', 'Twig', 'Vue.js', 'REST API', 'SEO'],
        url: 'https://herbario.uazuay.edu.ec',
        repo: 'https://github.com/cesar878/muestras-plantas',
        image: '',
      },
      {
        title: 'uazuay.edu.ec institutional portal',
        desc: 'Custom modules and Twig themes for the university web platform and its subdomains, with an SEO strategy across the domain.',
        tags: ['Drupal', 'Custom modules', 'Twig', 'SEO'],
        url: 'https://www.uazuay.edu.ec',
        repo: '',
        image: '',
      },
      {
        title: 'Drupal Disaster Recovery Plan (DRP)',
        desc: 'Automated disaster recovery for a Drupal site: a Jenkins pipeline validates and applies Terraform to provision a fresh AlmaLinux server, then Ansible playbooks install Nginx, MySQL, PHP 8.1 and Drupal 10 and restore the database and files.',
        tags: ['Jenkins', 'Terraform', 'Ansible', 'Nginx', 'AlmaLinux', 'Drupal 10'],
        url: '',
        repo: 'https://github.com/cesar878/drp',
        image: '',
      },
      {
        title: 'PHP to T3 Stack migration',
        desc: 'Migrated legacy PHP sites to the T3 Stack, packaged them in Podman containers and deployed them through an automated GitLab CI pipeline.',
        tags: ['T3 Stack', 'Podman', 'GitLab CI'],
        url: '',
        repo: '',
        image: '',
      },
      {
        title: 'Institutional tracking & reporting',
        desc: 'Implemented and monitored events and conversions with GA4 and Google Tag Manager, with Looker Studio reports for the uazuay.edu.ec domain.',
        tags: ['GA4', 'GTM', 'Looker Studio'],
        url: '',
        repo: '',
        image: '',
      },
      {
        title: 'Campaigns & domain authority',
        desc: 'Built and maintained institutional Google Ads campaigns, and restructured backlinks to improve domain authority.',
        tags: ['Google Ads', 'SEO', 'Backlinks'],
        url: '',
        repo: '',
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
          'Built several custom Drupal modules and Twig themes, up to Drupal 11.',
          'Upgraded institutional subdomains across Drupal versions.',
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
