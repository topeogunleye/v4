export const site = {
  name: 'Temitope Ogunleye',
  shortName: 'Tope',
  title: 'Full-stack Engineer (Fintech)',
  tagline:
    'I build secure, reliable money-moving systems: ledgers, identity checks and payments APIs in TypeScript.',
  url: 'https://topeloba.netlify.app',
  email: 'topeogunleye1@gmail.com',
  location: 'Lagos, Nigeria (GMT+1)',
  resume: '/resume.pdf',
  // TODO(tope): add a booking link (Calendly / Google Calendar) to show a "Book a call" button.
  bookingUrl: '' as string,
  socials: [
    { name: 'GitHub', url: 'https://github.com/topeogunleye', icon: 'github' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/ogunleye', icon: 'linkedin' },
    { name: 'X', url: 'https://twitter.com/topeogunleye21', icon: 'x' },
    { name: 'Email', url: 'mailto:topeogunleye1@gmail.com', icon: 'mail' },
  ],
  nav: [
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'case-studies', label: 'Case studies' },
    { id: 'projects', label: 'Projects' },
    { id: 'process', label: 'How I work' },
    { id: 'writing', label: 'Writing' },
    { id: 'faq', label: 'FAQ' },
  ],
} as const;
