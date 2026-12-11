# Project memory

## Product intent & audience

- Single-page marketing/landing site for Seco Management Group, a digital solutions agency (custom websites, AI chatbots, business automation, hosting) targeting small/medium businesses.
- Goals: establish credibility, communicate measurable value, convert visitors into booked consultations.
- Local SEO focus: Rancho Cucamonga, Inland Empire, Southern California; SEO + AEO with Organization/Service/FAQ structured data.
- Site shared directly with prospects via live URL, QR code, or search; user has no terminal workflow — publishes via Bolt/GitHub integrations only.

## Brand personality & voice

- Established, premium consulting-agency tone — trustworthy and results-focused, not generic AI-startup.
- Copy emphasizes business outcomes, partnership, transparency. No fabricated claims, reviews, ratings, pricing, or timelines — sample testimonials must be clearly labeled and replaced with only genuine, authorized reviews before publishing.

## Visual design & UX direction

- Palette: midnight navy, charcoal, cream/white, muted gold accents. Modern professional typography; generous premium spacing.
- Subtle animations/smooth scrolling only; avoid heavy gradients, robot imagery, gratuitous motion.
- Sticky nav (Home, Services, Our Work, How It Works, Reviews, Contact) with prominent "Book a Free Consultation" CTA.
- Hero includes website/chatbot mockups; chatbot demo labeled as demo; portfolio previews clearly distinguished from client work.
- Four-step process timeline; expandable FAQ accordion; fully responsive, mobile-first; accessible nav; lead form with validation and spam protection.
- Supplied brand image as background; asset paths base-path-aware for subfolder hosting.

### Testimonial carousel (latest addition, after portfolio/demos, before final consultation CTA)

- Header: overline "CLIENT TESTIMONIALS", headline "Trusted by Businesses. Built for Results." plus subheadline; below carousel: "Ready to transform your business?" + "Book Your Free Consultation" button wired to the existing consultation workflow.
- Cards: gold five-star ratings, 25–50 word testimonial, full name, business + industry, service received, initials avatar or authentic image; rounded corners, subtle borders, soft shadows, generous spacing.
- Carousel: horizontal right-to-left auto-scroll, seamless infinite loop, slow consistent speed, pause on hover, drag/touch swipe, subtle left/right arrows, fading edges, no page horizontal overflow, honors `prefers-reduced-motion` (disables auto-scroll).
- Responsive: ~3 cards desktop, 2 tablet, 1 mobile.
- Testimonials stored in a centralized data array (separate from the carousel component) for easy add/edit/remove; 10 placeholder entries covering: website development, customer experience, appointment scheduling, admin workload reduction, lead capture, personalized service, modernization, AI chatbot, system integration, ongoing support.
- Sample entries must be visibly labeled as sample content and hidden/replaced on the published site; do not present as verified reviews or aggregate ratings. Open clarification to user: show labeled samples in preview vs. transparency message until real reviews arrive.

## Decisions, constraints & rationale

- Framework: Vite + React, JSX, Tailwind, lucide-react icons; `@/` path alias per `.bolt/prompt`.
- Consultation form wired to server-only intake path (edge function + database); only the server writes leads; form reports connection errors rather than simulating success. Supabase anon key may ship in bundle; service-role key never in frontend or repo.
- Build is repo-name-independent (relative base) so one build works under any GitHub Pages path. Build, type check, lint pass.
- User cannot run terminal commands, so no `gh-pages` branch; source serving caused an earlier white screen.
- Hosting: GitHub Pages via GitHub Actions workflow (build with `VITE_SUPABASE_URL`/`VITE_SUPABASE_ANON_KEY` repo variables, Pages source = "GitHub Actions"). Chosen over Bolt hosting because Bolt links can be blocked on some Wi-Fi networks and user needs a reliably shareable URL + QR target.
- Plan includes `robots.txt`, sitemap (with final URL), and Google Search Console submission; QR codes generated only after the permanent public URL is confirmed.
- No fixed pricing/timelines anywhere; proposals are custom. Calendly, contact details, social links, legal pages remain configurable placeholders.
- New testimonial section must not modify other sections or the existing consultation functionality.

## Open questions & assumptions

- Awaiting: GitHub username/organization, repository URL/name, standard github.io vs. custom domain.
- Real testimonials, photos/logos, review links pending; portfolio demo URLs unknown (buttons appear only when provided).
- Calendly URL, contact info, social links, privacy/terms content not yet supplied; must be filled before sharing the live link with prospects.
- CRM/webhook destination beyond current server intake unspecified; Voiceflow/Airtable integrations anticipated but unconnected.
- Unresolved: whether sample testimonial cards should appear (labeled) in the Bolt preview or be replaced by the transparency message until genuine authorized reviews are provided.
- Assumption: search indexing will lag behind the shareable link/QR availability.