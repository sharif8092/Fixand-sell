export const business = {
  name: 'FixandSell',
  phone: process.env.NEXT_PUBLIC_BUSINESS_PHONE || '+918809164703',
  whatsapp: process.env.NEXT_PUBLIC_BUSINESS_WHATSAPP || '918809164703',
  email: process.env.NEXT_PUBLIC_BUSINESS_EMAIL || '',
  area: process.env.NEXT_PUBLIC_SERVICE_AREA || 'Delhi NCR',
  hours: process.env.NEXT_PUBLIC_SERVICE_HOURS || 'Daily, 8 AM–8 PM',
  gst: '07CTCPA1067J1ZY',
  address: 'Ground Floor, H. No. 4, Hari Nagar Part-2, near Pratham Garden, New Delhi 110044',
  reviewUrl: process.env.NEXT_PUBLIC_GOOGLE_REVIEW_URL || '',
  profileUrl: process.env.NEXT_PUBLIC_GOOGLE_PROFILE_URL || '',
  site: 'https://fixandsell.in',
};

export const contactReady = /^\+91[6-9]\d{9}$/.test(business.phone.replace(/[^+\d]/g, ''));
export const whatsappReady = /^91[6-9]\d{9}$/.test(business.whatsapp.replace(/\D/g, ''));
export const phoneHref = `tel:${business.phone.replace(/[^+\d]/g, '')}`;

export function formatPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return `+91 ${digits.slice(2, 7)} ${digits.slice(7)}`;
  }
  return raw;
}

export const displayPhone = formatPhone(business.phone);

export function whatsappHref(message: string) {
  return `https://wa.me/${business.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
}

export const appliances = [
  {
    slug: 'ac-repair',
    title: 'AC repair',
    short: 'Cooling drop, leaks & seasonal servicing',
    image: '/images/ac-split.jpg',
    description: 'Doorstep check-ups, servicing, installation and repairs for split and window ACs.',
    issues: ['Low or no cooling', 'Indoor water dripping', 'Loud fan or compressor noise', 'Servicing & shifting'],
  },
  {
    slug: 'fridge-repair',
    title: 'Fridge repair',
    short: 'Cooling faults, frost & door seal issues',
    image: '/images/refrigerator.jpg',
    description: 'Repairs for single-door, double-door and side-by-side home refrigerators.',
    issues: ['Not cooling properly', 'Heavy frost in freezer', 'Water pooling inside', 'Unusual humming or clicking'],
  },
  {
    slug: 'washing-machine-repair',
    title: 'Washing machine repair',
    short: 'Spin, drainage, noise & power issues',
    image: '/images/washing-machine.jpg',
    description: 'Service for top-load, front-load and semi-automatic washing machines.',
    issues: ['Drum not spinning', 'Water not draining out', 'Leaking during wash cycle', 'Won’t start or stops midway'],
  },
  {
    slug: 'microwave-repair',
    title: 'Microwave repair',
    short: 'Heating trouble & panel faults',
    image: '/images/microwave.jpg',
    description: 'Inspection and repair for solo, grill and convection microwave ovens.',
    issues: ['Running but not heating', 'Buttons or display dead', 'Sparking or odd smell', 'Power or turntable fault'],
  },
  {
    slug: 'ro-repair',
    title: 'RO purifier service',
    short: 'Filter changes, slow flow & leaks',
    image: '/images/water-purifier.jpg',
    description: 'Routine filter servicing, membrane checks and repairs for home RO purifiers.',
    issues: ['Slow or no water flow', 'Body or pipe leakage', 'Filter & membrane change', 'Pump or adapter issue'],
  },
] as const;

export type Appliance = (typeof appliances)[number];

export const disclaimer =
  'Independent appliance repair provider. We are not affiliated with or authorized by any appliance manufacturer.';
