import { FormEvent, useState } from 'react';
import {
  ArrowRight,
  Asterisk,
  Bot,
  BriefcaseBusiness,
  CalendarDays,
  Check,
  ChevronDown,
  CircleCheck,
  Clock3,
  Code2,
  Globe2,
  HeartPulse,
  Home,
  LineChart,
  Mail,
  Menu,
  MessageCircle,
  Monitor,
  Phone,
  Quote,
  Send,
  Settings2,
  ShieldCheck,
  Sparkles,
  Store,
  X,
  Zap,
} from 'lucide-react';
import { supabase } from '@/lib/supabase';
import TestimonialCarousel from '@/components/TestimonialCarousel';

type IconComponent = typeof Globe2;
type DemoKey = 'restaurant' | 'wellness' | 'home-services';

type LeadForm = {
  name: string;
  business: string;
  email: string;
  phone: string;
  website: string;
  service: string;
  challenge: string;
  message: string;
  company: string;
};

const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Our Work', href: '#work' },
  { label: 'How It Works', href: '#process' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

const painPoints = [
  {
    number: '01',
    title: 'Missed conversations',
    description: 'Calls go to voicemail, forms go unanswered, and good opportunities disappear after hours.',
    icon: Phone,
  },
  {
    number: '02',
    title: 'A website that stalls growth',
    description: 'If your digital front door feels dated or confusing, visitors move on before they trust you.',
    icon: Monitor,
  },
  {
    number: '03',
    title: 'Information gaps',
    description: 'Customers should not have to hunt for pricing, availability, services, or the next step.',
    icon: MessageCircle,
  },
  {
    number: '04',
    title: 'Repetitive busywork',
    description: 'Manual follow-ups and admin tasks take time away from the work only you can do.',
    icon: Settings2,
  },
  {
    number: '05',
    title: 'Inconsistent follow-up',
    description: 'A warm lead needs a thoughtful response while their interest is still at its peak.',
    icon: Clock3,
  },
  {
    number: '06',
    title: 'Competitors get the yes',
    description: 'The business that responds clearly and quickly often wins the customer first.',
    icon: LineChart,
  },
];

const services: Array<{
  eyebrow: string;
  title: string;
  description: string;
  icon: IconComponent;
  features: string[];
}> = [
  {
    eyebrow: '01 / Digital presence',
    title: 'Custom Website Development',
    description: 'Professional, mobile-first websites designed to establish credibility and turn attention into action.',
    icon: Code2,
    features: ['Custom design', 'Search engine optimization', 'Mobile responsiveness', 'Online booking integration', 'Lead capture forms'],
  },
  {
    eyebrow: '02 / Always-on support',
    title: 'AI Chatbot Development',
    description: 'Intelligent virtual assistants that answer questions, qualify leads, and support customers around the clock.',
    icon: Bot,
    features: ['Answer customer questions', 'Qualify potential leads', 'Capture contact information', 'Assist with appointment scheduling', 'Business-specific information'],
  },
  {
    eyebrow: '03 / Less manual work',
    title: 'Business Automation',
    description: 'Connect the systems behind your business so opportunities move forward without constant manual effort.',
    icon: Zap,
    features: ['Automated customer follow-ups', 'CRM integration', 'Lead management', 'Appointment workflows', 'Administrative automation'],
  },
  {
    eyebrow: '04 / Long-term care',
    title: 'Website Hosting & Management',
    description: 'Ongoing technical support and thoughtful improvements, so your digital presence keeps earning its keep.',
    icon: ShieldCheck,
    features: ['Website hosting', 'Content updates', 'Technical maintenance', 'Performance monitoring', 'Ongoing optimization'],
  },
];

const demos: Array<{
  key: DemoKey;
  label: string;
  title: string;
  description: string;
  icon: IconComponent;
  accent: string;
  stats: string[];
}> = [
  {
    key: 'restaurant',
    label: 'Restaurants & cafés',
    title: 'A digital front door that feels as considered as the menu.',
    description: 'A polished experience for menus, reservations, private events, and the questions guests ask most.',
    icon: Store,
    accent: 'terracotta',
    stats: ['Reservations', 'Menu discovery', 'Private events'],
  },
  {
    key: 'wellness',
    label: 'Medical & wellness',
    title: 'Turn uncertainty into a confident first appointment.',
    description: 'Clear services, thoughtful education, and a direct path from “I have a question” to “I’m booked.”',
    icon: HeartPulse,
    accent: 'sage',
    stats: ['Patient questions', 'Secure forms', 'Appointment requests'],
  },
  {
    key: 'home-services',
    label: 'Home services',
    title: 'Make it easy for the right customer to request help.',
    description: 'Service areas, trust signals, and lead capture work together while you are on the job.',
    icon: Home,
    accent: 'sand',
    stats: ['Service areas', 'Quote requests', 'Fast follow-up'],
  },
];

const faqs = [
  {
    question: 'How much does a custom website cost?',
    answer: 'Every business has a different starting point, so proposals are customized around your goals, pages, integrations, and ongoing support needs. A consultation is the best way to scope the right solution without forcing you into a package that does not fit.',
  },
  {
    question: 'How long does development take?',
    answer: 'The timeline depends on the project scope, content, feedback cycles, and integrations involved. After learning about your business, we will outline a realistic path from kickoff to launch.',
  },
  {
    question: 'Will I own my website?',
    answer: 'Yes. Ownership and management options are discussed clearly in your proposal. We believe the technology supporting your business should be understandable and aligned with your long-term goals.',
  },
  {
    question: 'Can you improve my existing website?',
    answer: 'Absolutely. We can refine the experience you already have, rebuild specific areas, or recommend a new foundation when that will create a better result.',
  },
  {
    question: 'How does an AI chatbot work?',
    answer: 'We train the experience around your business information, services, policies, and preferred tone. It can answer common questions, collect lead details, and guide visitors to the right next step while making it clear when a human should take over.',
  },
  {
    question: 'Can a chatbot integrate with my existing booking system?',
    answer: 'In many cases, yes. We review your current tools and can connect the chatbot to a booking link, form, or workflow where the platform supports it.',
  },
  {
    question: 'Do you offer ongoing maintenance?',
    answer: 'Yes. Hosting, updates, maintenance, performance monitoring, and ongoing optimization can be included so your site remains a cared-for part of the business.',
  },
  {
    question: 'Do I need technical experience?',
    answer: 'Not at all. We translate the technology into practical business decisions and can manage the technical details for you.',
  },
];

const initialForm: LeadForm = {
  name: '',
  business: '',
  email: '',
  phone: '',
  website: '',
  service: '',
  challenge: '',
  message: '',
  company: '',
};

const brandImageUrl = `${import.meta.env.BASE_URL}2df45ac3-a831-4ff9-adaf-0c004c218c8e.webp`;

function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDemo, setActiveDemo] = useState<DemoKey>('restaurant');
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState([
    { from: 'bot', text: 'Welcome. I’m the Seco demo assistant. What would you like to explore?' },
  ]);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [form, setForm] = useState<LeadForm>(initialForm);
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  const selectedDemo = demos.find((demo) => demo.key === activeDemo) ?? demos[0];

  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileOpen(false);
  };

  const updateForm = (field: keyof LeadForm, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
    if (formStatus === 'error') setFormStatus('idle');
  };

  const handleFormSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (form.company) return;
    setFormStatus('submitting');

    const { data, error } = await supabase.functions.invoke('capture-consultation', {
      body: {
        name: form.name.trim(),
        business: form.business.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        website: form.website.trim(),
        service: form.service,
        challenge: form.challenge,
        message: form.message.trim(),
        company: form.company,
      },
    });

    if (error || !data || data.success !== true) {
      setFormStatus('error');
      return;
    }

    setFormStatus('success');
    setForm(initialForm);
  };

  const sendChatMessage = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanInput = chatInput.trim();
    if (!cleanInput) return;

    const reply = cleanInput.toLowerCase().includes('price')
      ? 'Projects are scoped around your goals. The best next step is a complimentary consultation so we can understand what will create the most value.'
      : cleanInput.toLowerCase().includes('book') || cleanInput.toLowerCase().includes('appointment')
        ? 'I can help with that. Share a few details in the consultation form and we’ll create a clear next step for your business.'
        : 'That is exactly the kind of question we design around. Tell us a little about your business and we’ll point you toward the right solution.';

    setChatMessages((messages) => [...messages, { from: 'user', text: cleanInput }, { from: 'bot', text: reply }]);
    setChatInput('');
  };

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="container nav-wrap">
          <button className="brand" onClick={() => scrollTo('#home')} aria-label="Go to Seco Management Group home">
            <span className="brand-mark"><Sparkles size={17} strokeWidth={2.5} /></span>
            <span className="brand-copy"><strong>SECO</strong><small>MANAGEMENT GROUP</small></span>
          </button>

          <nav className={`desktop-nav ${mobileOpen ? 'is-open' : ''}`} aria-label="Primary navigation">
            {navigation.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setMobileOpen(false)}>{item.label}</a>
            ))}
          </nav>

          <div className="nav-actions">
            <button className="button button-dark button-small nav-cta" onClick={() => scrollTo('#contact')}>Book a Free Consultation <ArrowRight size={15} /></button>
            <button className="menu-toggle" aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'} onClick={() => setMobileOpen((open) => !open)}>
              {mobileOpen ? <X size={23} /> : <Menu size={23} />}
            </button>
          </div>
        </div>
      </header>

      <main>
        <section id="home" className="hero-section">
          <div className="container hero-grid">
            <div className="hero-copy reveal-up">
              <div className="eyebrow"><span className="eyebrow-line" /> Digital systems for the real world</div>
              <h1>Your Business Deserves <em>More</em> Than Just a Website.</h1>
              <p className="hero-lede">We build intelligent websites and AI-powered automation systems that attract customers, capture leads, and help your business operate more efficiently.</p>
              <div className="hero-actions">
                <button className="button button-gold" onClick={() => scrollTo('#contact')}>Book a Free Consultation <ArrowRight size={17} /></button>
                <button className="text-button" onClick={() => scrollTo('#services')}>Explore Our Solutions <ArrowRight size={16} /></button>
              </div>
              <div className="hero-note"><CircleCheck size={15} /> Complimentary discovery call · Rancho Cucamonga & Southern California</div>
            </div>

            <div className="hero-visual reveal-up reveal-delay">
              <div className="visual-glow" />
              <div className="browser-card">
                <div className="browser-topbar"><div className="browser-dots"><i /><i /><i /></div><span>theoakandolive.com</span><MoreDots /></div>
                <div className="browser-body">
                  <div className="mock-nav"><span className="mock-logo">OAK & OLIVE</span><div><span>Menu</span><span>Visit</span><span>About</span></div><span className="mock-reserve">Reserve a table</span></div>
                  <div className="mock-hero" style={{ backgroundImage: `linear-gradient(90deg, rgba(67, 49, 33, .74), rgba(67, 49, 33, .12)), url(${brandImageUrl})` }}><span className="mock-kicker">Seasonal dining · since 2014</span><strong>Good food.<br /><i>Good company.</i></strong><span className="mock-description">A neighborhood table for slow mornings and long evenings.</span><button>Explore the menu <ArrowRight size={12} /></button></div>
                  <div className="mock-bottom"><span>Open today <b>8am — 10pm</b></span><span>Ontario, California</span></div>
                </div>
              </div>
              <div className="chat-card">
                <div className="chat-header"><span className="chat-avatar"><Bot size={15} /></span><div><strong>Oak & Olive assistant</strong><small><span className="online-dot" /> Online now</small></div><MoreDots /></div>
                <div className="chat-content"><div className="chat-bubble">Hi there. Looking for a table or have a question about our menu?</div><div className="chat-bubble user-bubble">Do you have patio seating this weekend?</div><div className="chat-bubble">We do. I can help you find a time that works.</div></div>
                <div className="chat-input"><span>Ask a question...</span><Send size={14} /></div>
              </div>
              <div className="float-pill"><span className="float-icon"><Zap size={13} /></span><span><strong>24/7</strong> lead capture</span></div>
            </div>
          </div>
          <div className="container credibility-strip"><span>Built for better business</span><div><span><Check size={14} /> Custom-built solutions</span><span><Check size={14} /> Intelligent automation</span><span><Check size={14} /> Dedicated support</span><span><Check size={14} /> Around your business</span></div></div>
        </section>

        <section className="statement-section">
          <div className="container statement-grid">
            <div className="section-kicker">01 / The opportunity</div>
            <div><h2>How much business are you leaving <em>on the table?</em></h2><p>Most small businesses do not need more technology for technology’s sake. They need a clear digital experience that works hard when they are busy doing the work that built the business.</p><p>Seco brings your website, conversations, and workflows together into one thoughtful system built around how your business actually operates.</p><button className="arrow-link" onClick={() => scrollTo('#services')}>See how we help <span><ArrowRight size={16} /></span></button></div>
          </div>
        </section>

        <section className="pain-section section-pad">
          <div className="container"><div className="section-heading centered"><div className="eyebrow"><span className="eyebrow-line" /> When growth gets stuck</div><h2>The little gaps become <em>big costs.</em></h2><p>We find the friction in the customer journey and replace it with a better way forward.</p></div><div className="pain-grid">{painPoints.map((point) => { const Icon = point.icon; return <article className="pain-card" key={point.number}><div className="pain-top"><span>{point.number}</span><Icon size={21} /></div><h3>{point.title}</h3><p>{point.description}</p></article>; })}</div></div>
        </section>

        <section id="services" className="services-section section-pad dark-section">
          <div className="container"><div className="services-heading"><div><div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> What we do</div><h2>Everything your business needs to <em>compete digitally.</em></h2></div><p>One partner for the front door, the follow-up, and the systems behind the scenes.</p></div><div className="services-grid">{services.map((service) => { const Icon = service.icon; return <article className="service-card" key={service.title}><div className="service-icon"><Icon size={22} /></div><div className="service-eyebrow">{service.eyebrow}</div><h3>{service.title}</h3><p>{service.description}</p><ul>{service.features.map((feature) => <li key={feature}><Check size={14} /> {feature}</li>)}</ul><button className="service-link" onClick={() => scrollTo('#contact')}>Talk through your project <ArrowUpRightIcon /></button></article>; })}</div></div>
        </section>

        <section id="work" className="work-section section-pad">
          <div className="container"><div className="section-heading"><div className="eyebrow"><span className="eyebrow-line" /> A closer look</div><h2>See what we can build <em>for your business.</em></h2><p>Explore a few examples of how a sharper digital experience can make the next step feel obvious.</p></div><div className="work-tabs" role="tablist">{demos.map((demo) => { const Icon = demo.icon; return <button className={activeDemo === demo.key ? 'active' : ''} key={demo.key} onClick={() => setActiveDemo(demo.key)} role="tab" aria-selected={activeDemo === demo.key}><Icon size={17} /> {demo.label}</button>; })}</div><div className="demo-stage"><div className={`demo-preview ${selectedDemo.accent}`}><div className="demo-browser"><div className="browser-topbar"><div className="browser-dots"><i /><i /><i /></div><span>yourbusiness.com</span><MoreDots /></div><div className="demo-browser-body"><div className="demo-nav"><span className="demo-wordmark">{selectedDemo.key === 'restaurant' ? 'OAK & OLIVE' : selectedDemo.key === 'wellness' ? 'MORA WELLNESS' : 'HOMESTEAD CO.'}</span><div><span>Services</span><span>About</span><span>Contact</span></div><span className="demo-nav-button">Get started</span></div><div className="demo-content" style={selectedDemo.key === 'restaurant' ? { backgroundImage: `linear-gradient(90deg, rgba(57, 72, 63, .61), rgba(57, 72, 63, .08)), url(${brandImageUrl})` } : undefined}><span className="demo-overline">{selectedDemo.label} · Welcome in</span><h3>{selectedDemo.title}</h3><p>{selectedDemo.description}</p><button>Take the next step <ArrowRight size={13} /></button></div><div className="demo-stats">{selectedDemo.stats.map((stat) => <span key={stat}><Check size={12} /> {stat}</span>)}</div></div></div><div className="phone-preview"><div className="phone-notch" /><div className="phone-screen"><div className="phone-mini-nav"><span className="demo-wordmark">{selectedDemo.key === 'restaurant' ? 'O&O' : selectedDemo.key === 'wellness' ? 'MW' : 'HC'}</span><Menu size={14} /></div><span className="demo-overline">Your next step</span><h4>{selectedDemo.key === 'restaurant' ? 'Make a reservation.' : selectedDemo.key === 'wellness' ? 'Feel better, sooner.' : 'Get it taken care of.'}</h4><div className="phone-line" /><div className="phone-line short" /><span className="phone-cta">Get started <ArrowRight size={11} /></span></div></div></div><div className="demo-details"><span className="demo-tag"><Asterisk size={13} /> Demonstration project</span><h3>{selectedDemo.title}</h3><p>{selectedDemo.description}</p><div className="demo-details-footer"><span><Monitor size={15} /> Desktop + mobile preview</span><button className="text-button" onClick={() => scrollTo('#contact')}>Build something like this <ArrowRight size={15} /></button></div></div></div><p className="disclaimer">These are demonstration concepts created to show what is possible. They are not presented as client work or endorsements.</p></div>
        </section>

        <section id="chat-demo" className="chat-demo-section dark-section section-pad"><div className="container chat-demo-grid"><div className="chat-demo-copy"><div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> A conversation worth having</div><h2>What if your website could <em>answer back?</em></h2><p>Give customers a helpful first response, collect the details your team needs, and make the handoff feel human. Try the demonstration assistant to see the experience in action.</p><div className="chat-demo-points"><span><CircleCheck size={16} /> Answers common questions</span><span><CircleCheck size={16} /> Captures qualified leads</span><span><CircleCheck size={16} /> Guides appointment requests</span></div></div><div className="live-chat-window"><div className="live-chat-head"><div className="chat-avatar"><Bot size={16} /></div><div><strong>Seco demo assistant</strong><small><span className="online-dot" /> Demonstration only</small></div><span className="chat-close-dot" /></div><div className="live-chat-messages">{chatMessages.map((message, index) => <div className={`live-message ${message.from === 'user' ? 'from-user' : ''}`} key={`${message.text}-${index}`}>{message.text}</div>)}<span className="suggestion-chip" onClick={() => setChatInput('What can you help with?')}>What can you help with?</span></div><form className="live-chat-form" onSubmit={sendChatMessage}><input value={chatInput} onChange={(event) => setChatInput(event.target.value)} placeholder="Ask the demo assistant..." aria-label="Ask the demo assistant" /><button aria-label="Send message"><Send size={16} /></button></form></div></div></section>

        <section className="why-section section-pad"><div className="container why-grid"><div className="why-visual"><div className="why-orbit orbit-one" /><div className="why-orbit orbit-two" /><div className="why-center"><Sparkles size={25} /><span>Built<br />around<br /><em>you.</em></span></div><div className="orbit-label label-one"><Globe2 size={16} /> Website</div><div className="orbit-label label-two"><Bot size={16} /> Automation</div><div className="orbit-label label-three"><BriefcaseBusiness size={16} /> Strategy</div></div><div className="why-copy"><div className="eyebrow"><span className="eyebrow-line" /> The Seco difference</div><h2>More than a website. <em>A better way to run your business.</em></h2><p>We are not here to sell you a stack of tools. We are here to understand the business behind the screen and build a system that earns its place there.</p><div className="difference-list"><span><Check size={16} /><b>Tailored, not templated.</b> Every solution starts with your customers and your goals.</span><span><Check size={16} /><b>Technology with a job to do.</b> We connect the pieces to solve real business challenges.</span><span><Check size={16} /><b>A partner for the long term.</b> Direct communication and support as your business evolves.</span><span><Check size={16} /><b>Built to grow with you.</b> Start with what matters most, then expand when the time is right.</span></div></div></div></section>

        <section id="process" className="process-section section-pad"><div className="container"><div className="section-heading centered"><div className="eyebrow"><span className="eyebrow-line" /> A clear path forward</div><h2>Simple in process. <em>Thoughtful in practice.</em></h2><p>From first conversation to continuous improvement, you always know what comes next.</p></div><div className="process-grid">{[{ n: '01', title: 'Discover', text: 'We learn about your business, customers, challenges, and goals.' }, { n: '02', title: 'Design', text: 'We develop a customized solution aligned with your brand and operations.' }, { n: '03', title: 'Build & Launch', text: 'We develop, test, and deploy your website and automation systems.' }, { n: '04', title: 'Support & Optimize', text: 'We provide optional ongoing management and improvements as your business evolves.' }].map((step, index) => <article className="process-step" key={step.n}><div className="process-number">{step.n}</div><div className="process-connector">{index < 3 && <ArrowRight size={16} />}</div><h3>{step.title}</h3><p>{step.text}</p></article>)}</div></div></section>

        <section id="testimonials" className="testimonials-section section-pad"><div className="container"><div className="section-heading centered"><div className="eyebrow"><span className="eyebrow-line" /> Client testimonials</div><h2>Trusted by Businesses. <em>Built for Results.</em></h2><p>Discover how businesses are improving their digital presence, simplifying operations, and creating better customer experiences with Seco Management Group.</p></div>{import.meta.env.DEV && <p className="testimonials-dev-note">Preview only: the cards below are sample content. Only genuine, authorized reviews will appear here on the published site.</p>}<TestimonialCarousel /><div className="testimonial-cta"><h3>Ready to transform your business?</h3><button className="button button-gold" onClick={() => scrollTo('#contact')}>Book Your Free Consultation <ArrowRight size={16} /></button></div></div></section>

        <section id="reviews" className="reviews-section section-pad"><div className="container"><div className="review-empty"><div className="quote-mark"><Quote size={28} /></div><div className="eyebrow"><span className="eyebrow-line" /> Built on trust</div><h2>Focused on results. <em>Honest about the work.</em></h2><p>We believe genuine feedback should come from genuine clients. As we grow, this is where verified customer experiences will live — clearly, thoughtfully, and without invented endorsements.</p><div className="trust-badges"><span><ShieldCheck size={16} /> Verified feedback only</span><span><HeartPulse size={16} /> Quality over volume</span><span><Sparkles size={16} /> Your success matters</span></div></div></div></section>

        <section className="faq-section section-pad"><div className="container faq-grid"><div className="faq-intro"><div className="eyebrow"><span className="eyebrow-line" /> Good questions</div><h2>Clarity before <em>commitment.</em></h2><p>Technology should make your business feel more confident, not more complicated.</p><button className="arrow-link" onClick={() => scrollTo('#contact')}>Ask us anything <span><ArrowRight size={16} /></span></button></div><div className="faq-list">{faqs.map((faq, index) => <div className={`faq-item ${openFaq === index ? 'open' : ''}`} key={faq.question}><button onClick={() => setOpenFaq(openFaq === index ? null : index)} aria-expanded={openFaq === index}><span>{faq.question}</span><ChevronDown size={18} /></button><div className="faq-answer"><p>{faq.answer}</p></div></div>)}</div></div></section>

        <section id="contact" className="contact-section section-pad"><div className="container contact-grid"><div className="contact-copy"><div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> Your next move</div><h2>Let’s build something that <em>works for your business.</em></h2><p>Schedule a complimentary consultation to discover where better technology can improve your business, save time, and create new opportunities.</p><div className="contact-details"><span><Mail size={17} /> hello@secomanagementgroup.com</span><span><MapPinIcon /> Rancho Cucamonga, CA · Serving Southern California</span></div><div className="consultation-note"><CalendarDays size={21} /><div><strong>Prefer to choose a time?</strong><span>Our scheduling calendar can connect here when your preferred booking link is ready.</span></div></div></div><div className="contact-form-card">{formStatus === 'success' ? <div className="form-success"><div className="success-icon"><Check size={25} /></div><h3>Your note is on its way.</h3><p>Thank you for reaching out. We’ll review the details and follow up with a thoughtful next step.</p><button className="button button-dark" onClick={() => setFormStatus('idle')}>Send another inquiry <ArrowRight size={16} /></button></div> : <form onSubmit={handleFormSubmit}><div className="form-heading"><span>Start a conversation</span><small>Required fields are marked *</small></div><div className="form-row"><label>Full name *<input required value={form.name} onChange={(event) => updateForm('name', event.target.value)} placeholder="Your name" /></label><label>Business name *<input required value={form.business} onChange={(event) => updateForm('business', event.target.value)} placeholder="Your business" /></label></div><div className="form-row"><label>Email address *<input required type="email" value={form.email} onChange={(event) => updateForm('email', event.target.value)} placeholder="you@business.com" /></label><label>Phone number *<input required type="tel" value={form.phone} onChange={(event) => updateForm('phone', event.target.value)} placeholder="(909) 000-0000" /></label></div><label>Current website <span>(optional)</span><input type="url" value={form.website} onChange={(event) => updateForm('website', event.target.value)} placeholder="https://yourwebsite.com" /></label><label>Services of interest *<select required value={form.service} onChange={(event) => updateForm('service', event.target.value)}><option value="">Select a service</option><option>Custom website development</option><option>AI chatbot development</option><option>Business automation</option><option>Website hosting & management</option><option>Not sure yet</option></select></label><label>What is your primary business challenge? *<select required value={form.challenge} onChange={(event) => updateForm('challenge', event.target.value)}><option value="">Choose the closest fit</option><option>My website is not converting</option><option>I am missing leads or calls</option><option>My team spends too much time on admin</option><option>Customers need answers after hours</option><option>I need a better digital foundation</option><option>Something else</option></select></label><label>Anything else you would like us to know?<textarea rows={3} value={form.message} onChange={(event) => updateForm('message', event.target.value)} placeholder="Tell us where you are today and where you would like to go..." /></label><input className="honeypot" tabIndex={-1} autoComplete="off" aria-hidden="true" value={form.company} onChange={(event) => updateForm('company', event.target.value)} /><button className="button button-gold form-submit" disabled={formStatus === 'submitting'}>{formStatus === 'submitting' ? 'Sending your inquiry...' : 'Schedule My Free Consultation'} <ArrowRight size={17} /></button>{formStatus === 'error' && <p className="form-error" role="alert">We couldn’t connect your inquiry right now. Please try again, or email us directly so we can help.</p>}<p className="form-privacy"><ShieldCheck size={13} /> Your details are used only to respond to this inquiry.</p></form>}</div></div></section>
      </main>

      <footer className="site-footer"><div className="container footer-grid"><div className="footer-brand"><button className="brand brand-footer" onClick={() => scrollTo('#home')}><span className="brand-mark"><Sparkles size={17} strokeWidth={2.5} /></span><span className="brand-copy"><strong>SECO</strong><small>MANAGEMENT GROUP</small></span></button><p>Digital solutions for the businesses that keep Southern California moving.</p><div className="footer-socials"><button onClick={() => scrollTo('#contact')}>LinkedIn</button><button onClick={() => scrollTo('#contact')}>Instagram</button><button onClick={() => scrollTo('#contact')}>Facebook</button></div></div><div><span className="footer-label">Explore</span><div className="footer-links">{navigation.slice(1, 5).map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}</div></div><div><span className="footer-label">Connect</span><div className="footer-links"><a href="mailto:hello@secomanagementgroup.com">hello@secomanagementgroup.com</a><a href="tel:+19090000000">(909) 000-0000</a><button onClick={() => scrollTo('#contact')}>Schedule a conversation <ArrowUpRightIcon /></button></div></div></div><div className="container footer-bottom"><span>© 2026 Seco Management Group. All rights reserved.</span><div><button onClick={() => setLegalModal('privacy')}>Privacy policy</button><button onClick={() => setLegalModal('terms')}>Terms of service</button></div><span>Rancho Cucamonga · Inland Empire · Southern California</span></div></footer>

      <button className={`chat-launcher ${chatOpen ? 'is-hidden' : ''}`} onClick={() => setChatOpen(true)} aria-label="Open chat demonstration"><span><MessageCircle size={21} /></span><strong>Try the demo assistant</strong></button>
      {chatOpen && <div className="floating-chat"><div className="floating-chat-head"><span><Bot size={16} /></span><strong>Seco demo assistant</strong><button onClick={() => setChatOpen(false)} aria-label="Close chat"><X size={16} /></button></div><div className="floating-chat-body"><div className="live-message">Hi. I can show you how a business chatbot can help. What are you curious about?</div><div className="floating-options"><button onClick={() => { setChatInput('How does it capture leads?'); setChatOpen(false); scrollTo('#chat-demo'); }}>Lead capture</button><button onClick={() => { setChatInput('Can it help with appointments?'); setChatOpen(false); scrollTo('#chat-demo'); }}>Appointments</button></div></div></div>}
      {legalModal && <div className="modal-backdrop" onClick={() => setLegalModal(null)}><div className="legal-modal" onClick={(event) => event.stopPropagation()}><button className="modal-close" onClick={() => setLegalModal(null)} aria-label="Close"><X size={18} /></button><div className="eyebrow"><span className="eyebrow-line" /> {legalModal === 'privacy' ? 'Privacy policy' : 'Terms of service'}</div><h2>{legalModal === 'privacy' ? 'Your information stays in context.' : 'Clear expectations build better partnerships.'}</h2><p>{legalModal === 'privacy' ? 'This page is a concise placeholder for the final privacy policy. Seco Management Group uses consultation details to respond to inquiries, plan requested services, and provide follow-up connected to your request. We do not sell personal information.' : 'This page is a concise placeholder for the final terms of service. Project scope, ownership, timelines, payment terms, support, and third-party services will be documented in the agreement for each engagement.'}</p><p>Contact us directly if you have a question about how information or services are handled.</p><button className="button button-dark" onClick={() => { setLegalModal(null); scrollTo('#contact'); }}>Contact Seco <ArrowRight size={16} /></button></div></div>}
    </div>
  );
}

function MoreDots() {
  return <span className="more-dots"><i /><i /><i /></span>;
}

function ArrowUpRightIcon() {
  return <ArrowRight size={15} />;
}

function MapPinIcon() {
  return <span className="map-pin-icon"><Globe2 size={17} /></span>;
}

export default App;
