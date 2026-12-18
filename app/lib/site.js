// Single source of truth for business details.
// Update contact info here and it changes everywhere on the site (pages, footer, SEO schema).

export const site = {
  name: 'Arizona Sign Company',
  shortName: 'AZ Sign Co.',
  url: 'https://arizonasignco.com',
  foundedYear: 1945,
  phone: {
    display: '(928) 753-1536',
    href: 'tel:+19287531536',
    e164: '+1-928-753-1536',
  },
  email: 'azsigncomp@citlink.net',
  city: 'Kingman',
  region: 'AZ',
  regionName: 'Arizona',
  statesServed: ['Arizona', 'Nevada', 'California'],
  hours: {
    days: 'Monday – Friday',
    time: '8:00 AM – 5:00 PM',
    note: 'Closed most major holidays',
    // schema.org format
    schema: { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '17:00' },
  },
};

export const yearsInBusiness = () => new Date().getFullYear() - site.foundedYear;

export const navLinks = [
  { href: '/Signs', label: 'Signs' },
  { href: '/Installation', label: 'Installation' },
  { href: '/CraneService', label: 'Crane Service' },
  { href: '/Contact', label: 'Contact' },
];
