// Contact and profile data.
// Leave a field as '' to hide that button on the page.
export const profile = {
  name: 'César Vele',
  fullName: 'César Augusto Vele Zhingri',
  location: 'Cuenca, Ecuador',
  timezone: 'GMT-5',
  startYear: 2018, // used to compute years of experience

  email: 'augustocesar878@hotmail.com',
  linkedin: 'https://www.linkedin.com/in/c%C3%A9sar-augusto-vele-zhingri-4439483b8/',
  github: 'https://github.com/cesar878',
  whatsapp: '593983879508', // digits only, with country code
  calendar: '', // TODO: e.g. 'https://cal.com/tu-usuario/30min'
};

export const yearsOfExperience = new Date().getFullYear() - profile.startYear;

// Technologies shown as chips. Add or remove freely.
export const stack = [
  'Drupal 10 / 11',
  'Custom modules',
  'PHP',
  'Twig',
  'Composer',
  'Drush',
  'REST APIs',
  'T3 Stack',
  'Docker',
  'Podman',
  'GitLab CI/CD',
  'Terraform',
  'Ansible',
  'AWS',
  'Google Analytics 4',
  'Google Tag Manager',
  'Looker Studio',
  'Google Ads',
  'SEO (on-page, off-page, technical)',
];
