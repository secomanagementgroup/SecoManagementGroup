export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  industry: string;
  service: string;
  initials: string;
  isSample: boolean;
};

export const testimonials: Testimonial[] = [
  {
    id: 'website-development',
    quote: 'Seco took the time to understand how our café actually runs before designing anything. The new site finally feels like us, guests mention it constantly, and reservations come in more organized than ever.',
    name: 'Daniel R.',
    industry: 'Restaurant & hospitality',
    service: 'Custom website development',
    initials: 'DR',
    isSample: true,
  },
  {
    id: 'customer-experience',
    quote: 'Our guests used to wait on hold for simple answers. Now menus, hours, and reservation requests are handled right on the website, and the whole experience feels polished from the first click.',
    name: 'Melanie O.',
    industry: 'Restaurant & hospitality',
    service: 'Custom website development',
    initials: 'MO',
    isSample: true,
  },
  {
    id: 'appointment-scheduling',
    quote: 'Booking used to happen between appointments, usually late at night. Clients now schedule themselves online, confirmations go out automatically, and our calendar stays full without the constant back-and-forth phone tag.',
    name: 'Andrea K.',
    industry: 'Medical & wellness',
    service: 'Business automation',
    initials: 'AK',
    isSample: true,
  },
  {
    id: 'admin-workload',
    quote: 'I used to spend hours every week copying form submissions into spreadsheets. Seco connected everything behind the scenes, so new requests now land where my team already works and nothing slips through.',
    name: 'Marcus L.',
    industry: 'Home services',
    service: 'Business automation',
    initials: 'ML',
    isSample: true,
  },
  {
    id: 'lead-capture',
    quote: 'We knew leads were slipping away after hours. The chatbot greets visitors, answers the common questions, and hands us complete contact details by morning. It quietly became our hardest-working employee.',
    name: 'Priya N.',
    industry: 'Home services',
    service: 'AI chatbot development',
    initials: 'PN',
    isSample: true,
  },
  {
    id: 'personalized-service',
    quote: 'What stood out was how personally Seco treated our project. Every question got a plain-language answer, and the finished website reflects the way our practice genuinely cares for patients.',
    name: 'Elena V.',
    industry: 'Healthcare',
    service: 'Custom website development',
    initials: 'EV',
    isSample: true,
  },
  {
    id: 'website-modernization',
    quote: 'Our old site was built a decade ago and it showed. The redesign keeps what clients loved but feels current, loads quickly, and finally presents our services the way they deserve.',
    name: 'Thomas B.',
    industry: 'Insurance & financial',
    service: 'Website hosting & management',
    initials: 'TB',
    isSample: true,
  },
  {
    id: 'ai-chatbot',
    quote: 'I built DTOX’s AI receptionist through Seco because I needed a way to handle calls while I’m with patients or out on a mobile visit. I wanted it to answer common questions about our services, capture the caller’s information, and forward calls when someone needs to speak with us. The biggest thing for me was making sure it actually reflected how we run DTOX and gave callers a clear next step.',
    name: 'Daniel G.',
    industry: 'Healthcare & wellness',
    service: 'AI receptionist',
    initials: 'DG',
    isSample: false,
  },
  {
    id: 'system-integration',
    quote: 'Seco connected our booking system, email follow-ups, and review requests into one smooth flow. Tasks that once required three separate tools now happen on their own, exactly as promised.',
    name: 'James P.',
    industry: 'Home & outdoor services',
    service: 'Business automation',
    initials: 'JP',
    isSample: true,
  },
  {
    id: 'ongoing-support',
    quote: 'Months after launch, Seco still responds quickly whenever we need an update. Having a real partner watching performance and handling the technical side gives us one less thing to worry about.',
    name: 'Linda C.',
    industry: 'Fitness & wellness',
    service: 'Website hosting & management',
    initials: 'LC',
    isSample: true,
  },
];
