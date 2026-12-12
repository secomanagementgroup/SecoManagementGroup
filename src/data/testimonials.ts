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
    id: 'ai-receptionist',
    quote: 'I built DTOX’s AI receptionist through Seco because I needed a way to handle calls while I’m with patients or out on a mobile visit. I wanted it to answer common questions about our services, capture the caller’s information, and forward calls when someone needs to speak with us. The biggest thing for me was making sure it actually reflected how we run DTOX and gave callers a clear next step.',
    name: 'Daniel G.',
    industry: 'Healthcare & wellness',
    service: 'AI receptionist',
    initials: 'DG',
    isSample: false,
  },
  {
    id: 'common-grounds-ordering',
    quote: 'Seco built an ordering site for Common Grounds that syncs with our Square account. I can update our menu in Square, and those changes show up on the site without me having to update it in two places. Customers can browse our drinks and add what they want to their cart. My favorite part is how simple it is to keep the online menu current when we rotate drinks.',
    name: 'Georgia',
    industry: 'Restaurant & hospitality',
    service: 'Custom website development',
    initials: 'G',
    isSample: false,
  },
];
