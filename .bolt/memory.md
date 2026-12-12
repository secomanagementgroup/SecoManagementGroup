# Project memory

## Product intent & audience

- Single-page marketing/landing site for Seco Management Group, a digital solutions agency (custom websites, AI chatbots, business automation, hosting) targeting small/medium businesses.
- Goals: establish credibility, communicate measurable value, convert visitors into booked consultations.
- Local SEO focus: Rancho Cucamonga, Inland Empire, Southern California; SEO + AEO with Organization/Service/FAQ structured data.
- Site shared directly with prospects via live URL, QR code, or search; user has no terminal workflow — publishes via Bolt/GitHub integrations only.

## Brand personality & voice

- Established, premium consulting-agency tone — trustworthy and results-focused, not generic AI-startup.
- Copy emphasizes business outcomes, partnership, transparency. No fabricated claims, reviews, ratings, pricing, or timelines; sample testimonials must be clearly labeled and never presented as verified reviews.

## Visual design & UX direction

- Palette: midnight navy, charcoal, cream/white, muted gold accents. Modern professional typography; generous premium spacing.
- Subtle animations/smooth scrolling only; avoid heavy gradients, robot imagery, gratuitous motion.
- Sticky nav (Home, Services, Our Work, How It Works, Reviews, Contact) with prominent "Book a Free Consultation" CTA.
- Hero includes website/chatbot mockups; chatbot demo labeled as demo; portfolio previews clearly distinguished from client work.
- Four-step process timeline; expandable FAQ accordion; fully responsive, mobile-first; accessible nav; lead form with validation and spam protection.
- Supplied brand image as background; asset paths base-path-aware for subfolder hosting.

### Testimonial carousel (after portfolio/demos, before final consultation CTA) — implemented

- Header: overline "CLIENT TESTIMONIALS", headline "Trusted by Businesses. Built for Results." + subheadline; below carousel: "Ready to transform your business?" + gold "Book Your Free Consultation" button scrolling to existing inquiry form.
- Cards: gold five-star ratings, 25–50 word testimonial, full name, business + industry, service received, navy initials avatar; rounded corners, subtle borders, soft shadows.
- Carousel: infinite right-to-left auto-scroll, pause on hover, drag/touch swipe, subtle arrows, fading edges, no horizontal overflow, disabled under `prefers-reduced-motion`.
- Responsive: 3 cards desktop, 2 tablet, 1 mobile.
- Centralized testimonials data array; 10 sample entries covering website development, customer experience, appointment scheduling, admin workload reduction, lead capture, personalized service, modernization, AI chatbot, system integration, ongoing support.
- No-fabrication handling: samples visible in Bolt preview with per-card "Sample content" badge; published build auto-hides samples and shows a transparency message until genuine authorized reviews are added (per-entry sample flag toggles them on).
- Build, type check, lint pass; no other sections touched.

### Mobile optimization — planned

- Full mobile audit of all sections: spacing rhythm, hero mockup sizing, single-card testimonial swipe/arrows feel, form/button tap targets, footer stacking.
- Verify no horizontal overflow at 320/375/414px; re-run build + lint.

## Decisions, constraints & rationale

- Framework: Vite + React, JSX, Tailwind, lucide-react icons; `@/` path alias per `.bolt/prompt`.
- Consultation form wired to server-only intake path (edge function + database); leads stored in a `consultation_leads` table; only the server writes leads; the browser cannot read leads back (no public "view inquiries" page — intentional privacy design).
- Viewing leads: Supabase dashboard (Table Editor, `consultation_leads`, newest-first, exportable) or asking the assistant to query the table.
- Form reports connection errors rather than simulating success. Supabase anon key may ship in bundle; service-role key never in frontend or repo.
- Build is repo-name-independent (relative base) so one build works under any GitHub Pages path.
- User cannot run terminal commands; no `gh-pages` branch (source serving caused an earlier white screen).
- Hosting: GitHub Pages via GitHub Actions workflow (build with `VITE_SUPABASE_URL`/`VITE_SUPABASE_ANON_KEY` repo variables, Pages source = "GitHub Actions"). Chosen over Bolt hosting because Bolt links can be blocked on some Wi-Fi networks.
- Plan includes `robots.txt`, sitemap (with final URL), and Google Search Console submission; QR codes only after permanent URL confirmed.
- No fixed pricing/timelines anywhere; proposals are custom. Calendly, phone/social links, legal pages remain placeholders.

### Email notifications — in progress (user confirmed)

- Notification destination confirmed: secomanagementgroup@gmail.com, single recipient for now; this Gmail is also the public contact email on the page (contact section + footer), replacing the prior placeholder.
- Plan: extend server-side form handler to email lead details (name, business, email, phone, service, challenge, message) after each successful inquiry; sending stays server-side; email failure must never lose the saved lead (DB save first, email best-effort).
- Provider: Resend free tier recommended as easiest/cheapest (no domain verification needed since recipient = sender Gmail; ~100 emails/day free allowance). Brevo noted as alternative. User confirmed they have no Resend account yet; needs to sign up free with the Gmail and supply an API key as a secret — awaiting key.
- Fallback if user skips email: dashboard summaries instead of instant emails.
- Pending verification: test submission reaches Gmail, form success message and DB save still work, build + lint pass.

## Open questions & assumptions

- Awaiting: Resend signup/API key from user (no other recipients for now).
- Awaiting: GitHub username/organization, repository URL/name, github.io vs. custom domain.
- Real testimonials, photos/logos, review links pending; portfolio demo URLs unknown (buttons appear only when provided).
- Calendly URL, phone number, social links, privacy/terms content not yet supplied; must be filled before sharing the live link with prospects.
- Gmail is interim; user may move to a professional address (e.g. hello@…) once domain email exists.
- CRM/webhook destination beyond current server intake unspecified; Voiceflow/Airtable integrations anticipated but unconnected.
- Assumption: search indexing will lag behind the shareable link/QR availability.