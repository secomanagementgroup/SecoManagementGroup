# Project memory

## Product intent & audience

- Single-page marketing/landing site for Seco Management Group, a digital solutions agency (custom websites, AI chatbots, business automation, hosting) targeting small/medium businesses.
- Goals: establish credibility, communicate measurable value, convert visitors into booked consultations.
- Local SEO focus: Rancho Cucamonga, Inland Empire, Southern California; SEO + AEO with Organization/Service/FAQ structured data.
- Site will be shared directly with prospects via a live URL, QR code, or found via web search; user has no terminal workflow — publishes via Bolt/GitHub integrations only.

## Brand personality & voice

- Established, premium consulting-agency tone — trustworthy and results-focused, not a generic AI-startup vibe.
- Copy emphasizes business outcomes, partnership, and transparency. No fabricated claims, reviews, pricing, or timelines.

## Visual design & UX direction

- Palette: midnight navy, charcoal, white, subtle muted gold accents. Modern professional typography; generous premium spacing.
- Subtle animations/smooth scrolling only; avoid heavy gradients, robot imagery, gratuitous motion.
- Sticky nav (Home, Services, Our Work, How It Works, Reviews, Contact) with prominent "Book a Free Consultation" CTA.
- Interactive elements: website/chatbot mockups in hero, chatbot demo (labeled as demo), portfolio previews clearly distinguished from client work.
- Four-step process timeline; expandable FAQ accordion; testimonial cards hidden until real reviews exist (replaced by transparency statement).
- Fully responsive, mobile-first; accessible navigation; lead form with validation and spam protection.
- Supplied brand image used as background; asset paths base-path-aware for subfolder hosting.

## Decisions, constraints & rationale

- Framework: Vite + React, JSX, Tailwind, lucide-react icons; `@/` path alias per `.bolt/prompt`.
- Consultation form wired to server-only intake path (edge function + database); only the server can write leads; form reports connection errors rather than simulating success. Supabase anon key may ship in bundle; service-role key never in frontend or repo.
- Build made repo-name-independent (relative base) so one build works under any GitHub Pages path. Build, type check, lint pass.
- User cannot run terminal commands (`npm run deploy` in Bolt's Code tab only edits files), so no `gh-pages` branch; source serving caused the earlier white screen.
- Hosting direction settled: GitHub Pages via GitHub Actions workflow (build with `VITE_SUPABASE_URL`/`VITE_SUPABASE_ANON_KEY` repo variables, Pages source = "GitHub Actions"). Chosen over Bolt hosting because Bolt-hosted links can be blocked on some Wi-Fi networks and user needs a reliably shareable URL + QR code target.
- Plan includes adding `robots.txt` and sitemap (with final URL) plus Google Search Console submission for search visibility; QR codes to be generated only after the public URL is confirmed, pointing at the permanent URL.
- No fixed pricing/timelines anywhere; proposals are custom. Calendly, contact details, social links, legal pages remain configurable placeholders.

## Open questions & assumptions

- Awaiting from user: GitHub username/organization, repository URL/name, and whether to use the standard github.io URL or a custom domain.
- Real testimonials, photos/logos, review links pending; portfolio demo URLs unknown (buttons appear only when provided).
- Calendly URL, contact info, social links, privacy/terms content not yet supplied; must be filled before sharing live link with prospects.
- CRM/webhook destination beyond current server intake unspecified; Voiceflow/Airtable integrations anticipated but unconnected.
- Assumption: search indexing will lag behind the shareable link/QR availability.