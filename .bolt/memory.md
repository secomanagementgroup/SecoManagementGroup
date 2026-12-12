# Project memory

## Product intent & audience

- Single-page marketing/landing site for Seco Management Group, a digital solutions agency (custom websites, AI chatbots, business automation, hosting) targeting small/medium businesses.
- Goals: establish credibility, communicate measurable value, convert visitors into booked consultations.
- Local SEO focus: Rancho Cucamonga, Inland Empire, Southern California; SEO + AEO with Organization/Service/FAQ structured data.
- Site shared directly with prospects via live URL, QR code, or search; user has no terminal workflow — publishes via Bolt/GitHub integrations only.

## Brand personality & voice

- Established, premium consulting-agency tone — trustworthy and results-focused, not generic AI-startup.
- Copy emphasizes business outcomes, partnership, transparency. No fabricated claims, reviews, or ratings; sample testimonials clearly labeled, never presented as verified reviews.
- Pricing now approved and shown as text on service cards; no invented contract terms, draft limits, or overage language — usage notes read "AI usage allowances are specified in your quote."

## Visual design & UX direction

- Palette: midnight navy, charcoal, cream/white, muted gold accents. Modern professional typography; generous premium spacing.
- Subtle animations/smooth scrolling only; avoid heavy gradients, robot imagery, gratuitous motion.
- Sticky nav (Home, Services, Our Work, How It Works, Reviews, Contact) with prominent "Book a Free Consultation" CTA.
- Hero includes website/chatbot mockups; chatbot demo labeled as demo; portfolio previews clearly distinguished from client work.
- Four-step process timeline; expandable FAQ accordion; fully responsive, mobile-first; accessible nav; lead form with validation and spam protection.
- Supplied brand image as background; asset paths base-path-aware for subfolder hosting.

### Testimonial carousel — implemented

- After portfolio/demos, before final consultation CTA; gold CTA scrolls to inquiry form.
- Cards: gold five-star ratings, 25–50 word testimonial, name, business + industry, service received, navy initials avatar.
- Infinite right-to-left auto-scroll, pause on hover, drag/touch swipe, arrows, fading edges, disabled under `prefers-reduced-motion`; 3/2/1 cards responsive; centralized data array, 10 sample entries.
- Per-card "Sample content" badge visible in Bolt preview; published build auto-hides samples and shows a transparency message until genuine authorized reviews are added (per-entry sample flag).

### Mobile optimization — planned

- Full mobile audit: spacing, hero mockup sizing, single-card swipe feel, tap targets, footer stacking; verify no horizontal overflow at 320/375/414px; re-run build + lint.

## Decisions, constraints & rationale

- Framework: Vite + React, JSX, Tailwind, lucide-react icons; `@/` path alias per `.bolt/prompt`.
- Approved pricing is now live on the page (text-only edits; layout/styling untouched; build, type check, lint pass):
  - Website: managed $399 setup + $79/mo (hosting, maintenance, 30 min routine edits/mo), or $750 one-time client-owned with source code; Seco-built booking from $499 + $49/mo.
  - Chatbot: $349 setup + $99/mo; chatbot + phone receptionist pairing $449 + $149/mo.
  - Phone receptionist: $349 + $119/mo (24/7, transcripts where enabled). Review requests: from $149 + $29/mo (messaging fees separate).
  - Hosting: hosting-only $99 onboarding + $29/mo; hosting + maintenance from $149 + $59/mo (compatibility permitting).
- Booking FAQ offers only Seco-built booking or a link to an existing page — no outside-calendar integrations.
- Structured data (offers + FAQs) kept in sync with on-page pricing/services.
- Consultation form wired to server-only intake path (edge function + database); leads stored in `consultation_leads`; only the server writes leads; browser cannot read leads back (no public "view inquiries" page — intentional privacy design).
- Viewing leads: Supabase dashboard (Table Editor, newest-first, exportable) or asking the assistant to query.
- Form reports connection errors rather than simulating success. Supabase anon key may ship in bundle; service-role key never in frontend or repo.
- Build is repo-name-independent (relative base) for GitHub Pages under any path.
- User cannot run terminal commands; no `gh-pages` branch (source serving caused an earlier white screen).
- Hosting: GitHub Pages via GitHub Actions workflow (build with `VITE_SUPABASE_URL`/`VITE_SUPABASE_ANON_KEY` repo variables; Pages source = "GitHub Actions"). Chosen over Bolt hosting because Bolt links can be blocked on some Wi-Fi.
- Plan includes `robots.txt`, sitemap (with final URL), Google Search Console submission; QR codes only after permanent URL confirmed.

### Email notifications — WORKING (verified end to end)

- Every inquiry emails secomanagementgroup@gmail.com (also the public contact email in contact section + footer) with full inquiry details; subject "New inquiry — Name, Business"; Reply goes directly to inquirer. DB save first, email best-effort — email failure never loses a lead. Hidden-field + server spam validation gates emails.
- Test submission confirmed: lead saved + email delivered to Gmail with correct subject and Reply-To. User asked to mark Gmail "not spam" so future notifications land in inbox.
- Resend API key stored only as a server-side secret on the intake handler — never frontend, repo, or memory.
- Limitation: until a custom domain is verified with Resend, sender shows "onboarding@resend.dev"; replies still reach the inquirer. Brevo noted as alternative provider.

## Open questions & assumptions

- Awaiting: GitHub username/organization, repository URL/name, github.io vs. custom domain.
- Real testimonials, photos/logos, review links pending; portfolio demo URLs unknown (buttons appear only when provided).
- Calendly URL, phone number, social links, privacy/terms content not yet supplied; must be filled before sharing the live link with prospects.
- Gmail is interim; user may move to a professional address (e.g. hello@…) once domain email exists.
- CRM/webhook destination beyond current server intake unspecified; Voiceflow/Airtable integrations anticipated but unconnected.
- Pending cleanup (awaiting user confirmation): delete three automated test lead rows from `consultation_leads` — two "Website Test" rows and one "Email Verification Test" (Test Business) — preserving the genuine inquiry.
- Assumption: search indexing will lag behind the shareable link/QR availability.