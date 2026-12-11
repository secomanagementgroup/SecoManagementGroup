# Project memory

## Product intent & audience

- Single-page marketing/landing site for Seco Management Group, a digital solutions agency (custom websites, AI chatbots, business automation, hosting) targeting small/medium businesses.
- Goals: establish credibility, communicate measurable value, convert visitors into booked consultations.
- Local SEO focus: Rancho Cucamonga, Inland Empire, Southern California; SEO + AEO with Organization/Service/FAQ structured data.
- GitHub Pages is the intended channel for sharing the live site with prospects.

## Brand personality & voice

- Established, premium consulting-agency tone — trustworthy and results-focused, not a generic AI-startup vibe.
- Copy emphasizes business outcomes, partnership ("long-term technology partner"), and transparency. No fabricated claims, reviews, pricing, or timelines.

## Visual design & UX direction

- Palette: midnight navy, charcoal, white, subtle muted gold accents. Modern professional typography; generous premium spacing.
- Subtle animations/smooth scrolling only; avoid heavy gradients, robot imagery, gratuitous motion.
- Sticky nav (Home, Services, Our Work, How It Works, Reviews, Contact) with prominent "Book a Free Consultation" CTA.
- Interactive elements: website/chatbot mockups in hero, chatbot demo (labeled as demo), portfolio previews (desktop + mobile) clearly distinguished from client work.
- Four-step process timeline; expandable FAQ accordion; premium testimonial layout (cards hidden until real reviews exist — replaced by transparency statement).
- Fully responsive, mobile-first; accessible navigation; lead form with validation and spam protection.
- Supplied brand image used as background; asset path is base-path-aware for subfolder hosting (GitHub Pages project URLs).

## Decisions, constraints & rationale

- Framework: Vite + React, JSX, Tailwind, lucide-react icons; `@/` path alias per `.bolt/prompt`.
- Consultation form wired to a server-only intake path (edge function + database) — browser/table access revoked so only the server can write leads; form reports connection errors rather than simulating success. Public keys may ship in the bundle; secret keys never appear in frontend or repo. Supabase handles form submissions independently of static hosting.
- GitHub Pages publishing implemented: `gh-pages` dev dependency, `predeploy`/`deploy` scripts (`gh-pages -d dist`).
- Build made repo-name-independent: earlier build hardcoded `/seco-management-group/`, which caused white screens when the repo URL differed. Production build now uses a relative base, so one build works under any GitHub Pages repository path. Build, type check, and lint all pass.
- Remaining deploy steps (user-side): connect project to GitHub via Bolt, run `npm run deploy` to create the `gh-pages` branch, then in GitHub Settings → Pages select `gh-pages` + `/ (root)`, and open the `https://USERNAME.github.io/REPO/` URL. Do not manually create an empty `gh-pages` branch; if the Pages dropdown doesn't appear, the repo isn't connected or deploy errored.
- No fixed pricing/timelines promised anywhere; proposals are custom.
- Calendly, contact details, social links, legal pages left as configurable placeholders (no invented data).

## Open questions & assumptions

- Real client testimonials, photos/logos, and review links pending — testimonial cards stay hidden until provided.
- Calendly URL, contact info, social links, and privacy/terms content not yet supplied; must be filled in before sharing the live link with prospects.
- Portfolio demo URLs unknown; "explore live demo" buttons appear only when URLs are provided.
- CRM/webhook integration destination beyond the current server intake not yet specified.
- Voiceflow/Airtable integrations anticipated but not yet connected.
- Custom domain usage not yet decided; user to confirm repo/username and complete deploy steps.