# Project memory

## Product intent & audience

- Single-page marketing/landing site for Seco Management Group, a digital solutions agency (custom websites, AI chatbots, business automation, hosting) targeting small/medium businesses.
- Goals: establish credibility, communicate measurable value, convert visitors into booked consultations.
- Local SEO focus: Rancho Cucamonga, Inland Empire, Southern California; SEO + AEO with Organization/Service/FAQ structured data.
- Shared with prospects via live URL, QR code, or search; user has no terminal workflow — publishes via Bolt/GitHub integrations only.

## Brand personality & voice

- Established, premium consulting-agency tone — trustworthy, results-focused, not generic AI-startup.
- Copy emphasizes outcomes, partnership, transparency. No fabricated claims; sample testimonials stay gated off the published site until replaced (see below).
- Pricing shown as text on service cards; no invented contract terms or usage limits — notes read "AI usage allowances are specified in your quote."

## Visual design & UX direction

- Palette: midnight navy, charcoal, cream/white, muted gold accents. Modern professional typography; generous premium spacing.
- Subtle animations/smooth scrolling only; avoid heavy gradients, robot imagery, gratuitous motion.
- Sticky nav (Home, Services, Our Work, How It Works, Reviews, Contact) with prominent "Book a Free Consultation" CTA.
- Hero includes website/chatbot mockups; chatbot demo labeled as demo; portfolio previews distinguished from client work.
- Four-step process timeline; FAQ accordion; responsive, mobile-first; accessible nav; lead form with validation and spam protection.
- Supplied brand image as background; asset paths base-path-aware for subfolder hosting.

### Testimonial carousel — implemented

- After portfolio/demos, before final CTA; gold CTA scrolls to inquiry form.
- Cards: gold five-star ratings, 25–50 word testimonial, name, business + industry, service, navy initials avatar.
- Infinite auto-scroll, pause on hover, drag/swipe, arrows, fading edges, disabled under `prefers-reduced-motion`; 3/2/1 responsive; centralized data array, 10 sample entries.
- Names shortened to first name + last initial (e.g., "Daniel G.") for anonymity; per-card "Sample content" badges removed per user request.
- Genuine-review flag per entry: sample cards hidden on the published site behind a transparency message until the user replaces them and flips the flag; Bolt preview shows cards as they'll look.
- First genuine review added (user-authorized): Daniel G., Healthcare & wellness, service "AI receptionist" — his own account of building DTOX's AI receptionist (call handling during patient/mobile visits, FAQ answering, caller info capture, call forwarding, reflecting DTOX's operations). Business name omitted for anonymity; flagged genuine so it displays on the published site.

### Mobile optimization — planned

- Full mobile audit: spacing, hero mockup sizing, single-card swipe feel, tap targets, footer stacking; no horizontal overflow at 320/375/414px; re-run build + lint.

## Decisions, constraints & rationale

- Vite + React, JSX, Tailwind, lucide-react; `@/` path alias per `.bolt/prompt`.
- Approved pricing (text-only edits, layout untouched; build/typecheck/lint pass):
  - Website: managed $399 setup + $79/mo (hosting, maintenance, 30 min edits/mo), or $750 one-time client-owned; Seco-built booking from $499 + $49/mo.
  - Chatbot: $349 + $99/mo; + phone receptionist $449 + $149/mo.
  - Phone receptionist: $349 + $119/mo (24/7, transcripts where enabled). Review requests: from $149 + $29/mo (messaging fees separate).
  - Hosting-only $99 onboarding + $29/mo; hosting + maintenance from $149 + $59/mo.
- Booking FAQ offers only Seco-built booking or link to an existing page — no outside-calendar integrations.
- Structured data (offers + FAQs) kept in sync with on-page pricing/services.
- Consultation form wired to server-only intake path (edge function + database); leads stored in `consultation_leads`; only server writes; browser cannot read leads back (no public "view inquiries" page — intentional privacy design).
- Viewing leads: Supabase dashboard (Table Editor, newest-first, exportable) or asking the assistant.
- Form reports connection errors rather than simulating success. Supabase anon key may ship in bundle; service-role key never in frontend or repo.
- Build is repo-name-independent (relative base) for GitHub Pages under any path; no `gh-pages` branch (source serving caused a white screen earlier).
- Hosting: GitHub Actions workflow building with `VITE_SUPABASE_URL`/`VITE_SUPABASE_ANON_KEY` repo variables; Pages source = "GitHub Actions" (Bolt links can be blocked on some Wi-Fi).
- Plan includes `robots.txt`, sitemap (with final URL), Search Console submission; QR codes only after permanent URL confirmed.

### Email notifications — WORKING (verified end to end)

- Every inquiry emails secomanagementgroup@gmail.com (also public contact email in contact section + footer) with full details; subject "New inquiry — Name, Business"; Reply-To is the inquirer. DB save first, email best-effort — email failure never loses a lead. Hidden-field + server spam validation gates emails.
- Test submission confirmed end to end (lead saved + email delivered). User asked to mark Gmail "not spam" for future notifications.
- Resend API key stored only as a server-side secret on the intake handler — never frontend, repo, or memory.
- Limitation: until a custom domain is verified with Resend, sender shows "onboarding@resend.dev"; replies still reach the inquirer. Brevo noted as alternative.
- Lead database cleaned: automated test rows deleted; only the genuine inquiry remains (Daniel Paul Gamboa, DTOX Health & Wellness — also the source of the first real testimonial).

## Open questions & assumptions

- Awaiting: GitHub username/organization, repository URL/name, github.io vs. custom domain.
- Remaining testimonials, photos/logos, review links pending; user will manually convert each remaining anonymized sample card into a real review and flip its flag; portfolio demo URLs unknown (buttons appear only when provided).
- Calendly URL, phone number, social links, privacy/terms content not yet supplied; needed before sharing the live link.
- Gmail is interim; may move to a professional address (e.g. hello@…) once domain email exists.
- CRM/webhook destination beyond current server intake unspecified; Voiceflow/Airtable integrations anticipated but unconnected.
- Assumption: search indexing will lag behind the shareable link/QR availability.