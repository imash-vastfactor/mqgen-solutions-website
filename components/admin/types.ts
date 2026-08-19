export type DB = {
  careers: any[];
  blogs: any[];
  events: any[];
  trainings: any[];
  testimonials: any[];
  success_stories: any[];
  event_registrations?: any[];
  training_applications?: any[];
  contact_settings?: any[];
  contact_submissions?: any[];
  consultation_requests?: any[];
  admin_users?: any[];
  [key: string]: any;
};

export type TabKey = keyof DB;

export type TabConfig = {
  key: TabKey;
  label: string;
  group?: string;
};

export const TABS: TabConfig[] = [
  { key: 'careers',               label: 'Careers',               group: 'Content' },
  { key: 'blogs',                 label: 'Blogs',                 group: 'Content' },
  { key: 'events',                label: 'Events',                group: 'Content' },
  { key: 'trainings',             label: 'Courses',               group: 'Content' },
  { key: 'testimonials',          label: 'Testimonials',          group: 'Content' },
  { key: 'success_stories',       label: 'Success Stories',       group: 'Content' },
  { key: 'event_registrations',   label: 'Event Registrations',   group: 'Inbox' },
  { key: 'training_applications', label: 'Course Registrations',  group: 'Inbox' },
  { key: 'contact_submissions',   label: 'Contact Inquiries',     group: 'Inbox' },
  { key: 'consultation_requests', label: 'Consultation Bookings', group: 'Inbox' },
  { key: 'admin_users',           label: 'Admin Users',           group: 'Settings' },
  { key: 'navbar_settings',       label: 'Navbar Config',         group: 'Settings' },
  { key: 'contact_settings',      label: 'Contact Page Info',     group: 'Settings' },
  { key: 'footer_settings',       label: 'Footer Info',           group: 'Settings' },
];

export const READ_ONLY_TABS: TabKey[] = [
  'event_registrations',
  'training_applications',
  'contact_submissions',
  'consultation_requests',
];
