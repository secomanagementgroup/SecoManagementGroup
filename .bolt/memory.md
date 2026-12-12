# Project memory

## Product intent & audience

- Single-page marketing/landing site for Seco Management Group, a digital solutions agency (custom websites, AI chatbots, business automation, hosting) targeting small/medium businesses.
- Goals: establish credibility, communicate measurable value, convert visitors into booked consultations.
- Local SEO focus: Rancho Cucamonga, Inland Empire, Southern California; SEO + AEO with Organization/Service/FAQ structured data.
- Site shared directly with prospects via live URL, QR code, or search; user has no terminal workflow — publishes via Bolt/GitHub integrations only.

## Brand personality & voice

- Established, premium consulting-agency tone — trustworthy and results-focused, not generic AI-startup.
- Copy emphasizes business outcomes, partnership, transparency. No fabricated claims, reviews, ratings, pricing, or timelines; sample testimonials clearly labeled, never presented as verified reviews.

## Visual design & UX direction

- Palette: midnight navy, charcoal, cream/white, muted gold accents. Modern professional typography; generous premium spacing.
- Subtle animations/smooth scrolling only; avoid heavy gradients, robot imagery, gratuitous motion.
- Sticky nav (Home, Services, Our Work, How It Works, Reviews, Contact) with prominent "Book a Free Consultation" CTA.
- Hero includes website/chatbot mockups; chatbot demo labeled as demo; portfolio previews clearly distinguished from client work.
- Four-step process timeline; expandable FAQ accordion; fully responsive, mobile-first; accessible nav; lead form with validation and spam protection.
- Supplied brand image as background; asset paths base-path-aware for subfolder hosting.

### Testimonial carousel — implemented

- Positioned after portfolio/demos, before final consultation CTA. Header overline "CLIENT TESTIMONIALS", headline "Trusted by Businesses. Built for Results." + subheadline; below carousel: "Ready to transform your business?" + gold CTA scrolling to inquiry form.
- Cards: gold five-star ratings, 25–50 word testimonial, full name, business + industry, service received, navy initials avatar; rounded corners, subtle borders, soft shadows.
- Carousel: infinite right-to-left auto-scroll, pause on hover, drag/touch swipe, arrows, fading edges, no horizontal overflow, disabled under `prefers-reduced-motion`. Responsive: 3/2/1 cards. Centralized testimonials data array; 10 sample entries.
- No-fabrication handling: per-card "Sample content" badge visible in Bolt preview; published build auto-hides samples and shows a transparency message until genuine authorized reviews are added (per-entry sample flag).

### Mobile optimization — planned

- Full mobile audit of all sections: spacing, hero mockup sizing, single-card swipe feel, tap targets, footer stacking; verify no horizontal overflow at 320/375/414px; re-run build + lint.

## Decisions, constraints & rationale

- Framework: Vite + React, JSX, Tailwind, lucide-react icons; `@/` path alias per `.bolt/prompt`.
- Consultation form wired to server-only intake path (edge function + database); leads stored in `consultation_leads`; only the server writes leads; browser cannot read leads back (no public "view inquiries" page — intentional privacy design).
- Viewing leads: Supabase dashboard (Table Editor, newest-first, exportable) or asking the assistant to query.
- Form reports connection errors rather than simulating success. Supabase anon key may ship in bundle; service-role key never in frontend or repo.
- Build is repo-name-independent (relative base) for GitHub Pages under any path.
- User cannot run terminal commands; no `gh-pages` branch (source serving caused an earlier white screen).
- Hosting: GitHub Pages via GitHub Actions workflow (build with `VITE_SUPABASE_URL`/`VITE_SUPABASE_ANON_KEY` repo variables; Pages source = "GitHub Actions"). Chosen over Bolt hosting because Bolt links can be blocked on some Wi-Fi.
- Plan includes `robots.txt`, sitemap (with final URL), Google Search Console submission; QR codes only after permanent URL confirmed.
- No fixed pricing/timelines; proposals are custom. Calendly, phone/social links, legal pages remain placeholders.

### Email notifications — status: NOT fully armed (as of latest check)

- Every inquiry should email secomanagementgroup@gmail.com (also the public contact email in contact section + footer) with full inquiry details; subject "New inquiry — Name, Business"; Reply goes directly to inquirer. DB save first, email best-effort — email failure never loses a lead. Hidden-field + server spam validation gates emails.
- **Current issue**: the deployed form handler's private settings only show built-in Supabase entries — the Resend key and `NOTIFICATION_EMAIL` are not registered on the deployed handler; they live only in the project's local environment settings. Resend sent-log shows zero emails, so the test submission's email silently skipped (the lead itself saved correctly).
- Agreed fix plan: (1) redeploy/re-sync the form handler so local env secrets register server-side, then re-verify the secret list; (2) end-to-end retest — lead saves + email appears in Resend log and Gmail; (3) manual fallback only if needed: user adds `RESEND_API_KEY` and `NOTIFICATION_EMAIL` via Supabase dashboard → Edge Functions → Secrets with click-by-click guidance; (4) with user's OK, delete the two "Website Test / Test Business" lead rows.
- Resend API key stored only as a server-side secret on the intake handler — never frontend, repo, or memory.
- Limitation: until a custom domain is verified with Resend, sender shows "onboarding@resend.dev"; replies still reach the inquirer. Brevo noted as alternative provider.
- User asked to check Gmail (incl. spam) and mark "not spam" if needed. Fallback if email skipped: dashboard summaries instead of instant emails.

## Open questions & assumptions

- Awaiting: GitHub username/organization, repository URL/name, github.io vs. custom domain.
- Real testimonials, photos/logos, review links pending; portfolio demo URLs unknown (buttons appear only when provided).
- Calendly URL, phone number, social links, privacy/terms content not yet supplied; must be filled before sharing the live link with prospects.
- Gmail is interim; user may move to a professional address (e.g. hello@…) once domain email exists.
- CRM/webhook destination beyond current server intake unspecified; Voiceflow/Airtable integrations anticipated but unconnected.
- Pending cleanup: delete automated "Website Test / Test Business" lead rows from `consultation_leads` (user not yet confirmed deletion; awaiting email-fix retest).
- Assumption: search indexing will lag behind the shareable link/QR availability.