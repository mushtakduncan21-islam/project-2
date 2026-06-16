/**
 * Edit this file to update site content — contact info, services, projects, and copy.
 */

export const projectCategories = [
  'Residential',
  'Commercial',
  'Civil & Infrastructure',
  'Electrical',
  'Roads & Bridges',
] as const;

export type ProjectCategory = (typeof projectCategories)[number];

export type ProjectTestimonial = {
  quote: string;
  clientName: string;
  clientRole?: string;
};

export type Project = {
  /** Unique ID — keep stable when editing */
  id: string;
  title: string;
  category: ProjectCategory;
  /** Short text shown on the project card */
  summary: string;
  /** Full project write-up — shown in the detail view */
  detailedDescription: string;
  /**
   * Project photo — replace placeholder URL with your own:
   * save to public/projects/ then use '/projects/your-photo.jpg'
   */
  image: string;
  year?: string;
  /** Client feedback — replace placeholder text when available */
  testimonial?: ProjectTestimonial | null;
  /** Set to false once real project details and photos are added */
  isPlaceholder?: boolean;
};

export type Service = {
  title: string;
  description: string;
};

export const siteConfig = {
  companyName: 'TD General Construction',
  tagline: 'Building Tomorrow, Today.',
  experienceYears: '20+',

  contact: {
    phone: '+592 617-0384',
    phoneTel: '+5926170384',
    email: 'tariqangus@gmail.com',
    whatsappUrl:
      "https://wa.me/5926809650?text=Hello,%20I'm%20interested%20in%20getting%20a%20construction%20quote.",
    /** Contact form submissions are emailed here */
    notificationEmail: 'tariqangus@gmail.com',
    address: {
      line1: 'Lot 40 C Field Sophia',
      line2: 'Turkeyen, Georgetown, Guyana',
    },
  },

  hero: {
    badge: '20+ Years in Construction',
    headline: 'Building Tomorrow,',
    headlineAccent: 'Today.',
    description:
      'From foundation to roof, TD General Construction delivers reliable building, electrical, and civil work across Guyana. Over two decades of experience — and a name people know and trust.',
  },

  stats: [
    { value: '20+', label: 'Years Experience' },
    { value: 'Trusted', label: 'Well-Known Locally' },
    { value: 'Full-Service', label: 'Foundation to Roof' },
    { value: 'Quality', label: 'Work You Can Count On' },
  ],

  services: [
    {
      title: 'Foundation to Roof',
      description:
        'Complete building services from the ground up — foundations, framing, roofing, and everything in between, handled by one experienced team.',
    },
    {
      title: 'Electrical Services',
      description:
        'Safe, reliable electrical installation and wiring for residential, commercial, and industrial projects.',
    },
    {
      title: 'Concrete Roads',
      description:
        'Durable concrete road construction and surfacing built to handle daily traffic and local conditions.',
    },
    {
      title: 'Bridges & Civil Structures',
      description:
        'Bridges, culverts, and civil infrastructure engineered for strength, safety, and long-term use.',
    },
    {
      title: 'Commercial Construction',
      description:
        'From office buildings to retail centres, we deliver large-scale commercial projects on time and within budget.',
    },
    {
      title: 'Residential Builds',
      description:
        'Custom homes and multi-family developments crafted with precision and an unwavering eye for detail.',
    },
    {
      title: 'Renovation & Remodeling',
      description:
        'Modernize and expand existing structures while respecting the original vision and architectural integrity.',
    },
    {
      title: 'Infrastructure & Civil',
      description:
        'Roads, utilities, and site development executed with experienced crews and proper equipment.',
    },
    {
      title: 'Project Management',
      description:
        'End-to-end oversight from planning through completion, keeping you informed every step of the way.',
    },
    {
      title: 'Design-Build',
      description:
        'A single-source approach that aligns design and construction to streamline delivery and reduce hassle.',
    },
  ] satisfies Service[],

  /**
   * PORTFOLIO — edit projects below as you complete work.
   *
   * For each real project:
   * 1. Set isPlaceholder to false
   * 2. Replace title, summary, detailedDescription, and year
   * 3. Save your photo to public/projects/ and update image path
   * 4. Replace testimonial with the client's real quote (or set to null)
   */
  projects: [
    {
      id: 'residential-01',
      title: 'Residential Build',
      category: 'Residential',
      summary:
        'Replace with a short overview — e.g. foundation-to-roof home construction in Turkeyen.',
      detailedDescription:
        'Add the full project story here: location, scope of work (foundation, framing, roofing, finishes), timeline, challenges solved, and final outcome. This section is for visitors who want to read the complete details of the job.',
      image:
        'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=1200',
      year: 'Year',
      isPlaceholder: true,
      testimonial: {
        quote:
          'Replace with the homeowner\'s words about the quality of work, communication, and results.',
        clientName: 'Client Name',
        clientRole: 'Homeowner',
      },
    },
    {
      id: 'commercial-01',
      title: 'Commercial Project',
      category: 'Commercial',
      summary:
        'Replace with a short overview — e.g. retail unit or office build-out.',
      detailedDescription:
        'Describe the commercial scope: building type, square footage, trades involved, schedule, and how the space was delivered for the client\'s business needs.',
      image:
        'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=1200',
      year: 'Year',
      isPlaceholder: true,
      testimonial: {
        quote:
          'Replace with feedback from the business owner or project manager.',
        clientName: 'Client Name',
        clientRole: 'Business Owner',
      },
    },
    {
      id: 'civil-01',
      title: 'Civil & Infrastructure Project',
      category: 'Civil & Infrastructure',
      summary:
        'Replace with a short overview — e.g. site works, retaining walls, or structural civil job.',
      detailedDescription:
        'Outline the civil engineering scope: earthworks, foundations, structural elements, safety measures, and how the infrastructure serves the community or site long-term.',
      image:
        'https://images.pexels.com/photos/159306/construction-site-build-construction-work-159306.jpeg?auto=compress&cs=tinysrgb&w=1200',
      year: 'Year',
      isPlaceholder: true,
      testimonial: {
        quote:
          'Replace with client or stakeholder feedback on reliability and workmanship.',
        clientName: 'Client Name',
        clientRole: 'Project Stakeholder',
      },
    },
    {
      id: 'electrical-01',
      title: 'Electrical Installation',
      category: 'Electrical',
      summary:
        'Replace with a short overview — e.g. full wiring for a new build or commercial fit-out.',
      detailedDescription:
        'Detail the electrical work: new installation or upgrade, panel work, lighting, safety compliance, and how the system supports the property\'s needs.',
      image:
        'https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg?auto=compress&cs=tinysrgb&w=1200',
      year: 'Year',
      isPlaceholder: true,
      testimonial: {
        quote:
          'Replace with the client\'s comments on safety, neatness, and reliability of the electrical work.',
        clientName: 'Client Name',
        clientRole: 'Property Owner',
      },
    },
    {
      id: 'roads-01',
      title: 'Roads & Bridges Project',
      category: 'Roads & Bridges',
      summary:
        'Replace with a short overview — e.g. concrete road surfacing or bridge structure.',
      detailedDescription:
        'Explain the civil transport scope: road length or bridge type, concrete works, drainage, durability considerations, and completion standards met.',
      image:
        'https://images.pexels.com/photos/1078884/pexels-photo-1078884.jpeg?auto=compress&cs=tinysrgb&w=1200',
      year: 'Year',
      isPlaceholder: true,
      testimonial: {
        quote:
          'Replace with feedback from the client or community representative.',
        clientName: 'Client Name',
        clientRole: 'Client',
      },
    },
  ] satisfies Project[],

  about: {
    headline: 'Honest Work. Lasting Results.',
    paragraphs: [
      'TD General Construction is a Guyana-based company with over 20 years of experience in the building trade. From our base in Turkeyen, we take on projects of all sizes — homes, commercial buildings, roads, bridges, and electrical work.',
      'We are known locally for showing up, communicating straight, and doing the job properly. No shortcuts, no empty promises — just solid construction and a team that stands behind its work.',
    ],
    highlights: [
      'Over 20 years of hands-on construction experience',
      'Foundation to roof — complete build capability',
      'Electrical, concrete roads, bridges & civil work',
      'Straightforward communication and honest approach',
    ],
  },

  whyUs: [
    'Over 20 years serving communities across Guyana',
    'Full-service — foundation, electrical, roads, bridges & more',
    'A well-known, trusted name in the local construction industry',
    'We tell you what we can do, and we deliver on our word',
  ],

  servicesIntro:
    'From residential builds to roads and bridges, we offer the full range of construction services our clients need — backed by over two decades of field experience.',

  projectsIntro:
    'Browse our work by category. Sample entries below are ready for you to replace with real project photos, descriptions, and client testimonials as you complete jobs.',
};
