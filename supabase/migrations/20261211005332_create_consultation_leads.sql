/*
# Create consultation lead intake storage

1. New Tables
- `consultation_leads` stores inquiries submitted through the public Seco Management Group consultation form.
- `id` is a generated UUID used to identify each inquiry.
- `name` stores the prospective client's full name.
- `business_name` stores the business name supplied by the prospective client.
- `email` stores the prospective client's email address.
- `phone` stores the prospective client's phone number.
- `website` stores an optional current website URL.
- `service` stores the selected service area.
- `challenge` stores the selected primary business challenge.
- `message` stores optional additional context.
- `source` identifies the origin of the inquiry and defaults to `website`.
- `created_at` records when the inquiry was received.

2. Security
- Row Level Security is enabled on `consultation_leads`.
- The table is not exposed to anonymous or authenticated browser clients.
- Anonymous and authenticated CRUD policies explicitly deny direct Data API access.
- The server-side capture function uses the service role to insert validated inquiries.
- The service role receives only the INSERT privilege required by the capture function.

3. Important Notes
- No sign-in is required for the consultation form.
- The public form never receives permission to read submitted personal information.
- The edge function validates the submitted fields before writing a record.
*/

CREATE TABLE IF NOT EXISTS public.consultation_leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  business_name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  website text,
  service text NOT NULL,
  challenge text NOT NULL,
  message text,
  source text NOT NULL DEFAULT 'website',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.consultation_leads ENABLE ROW LEVEL SECURITY;

GRANT INSERT (name, business_name, email, phone, website, service, challenge, message, source)
  ON public.consultation_leads TO service_role;

DROP POLICY IF EXISTS "Deny anonymous consultation reads" ON public.consultation_leads;
CREATE POLICY "Deny anonymous consultation reads"
  ON public.consultation_leads FOR SELECT
  TO anon, authenticated
  USING (false);

DROP POLICY IF EXISTS "Deny anonymous consultation inserts" ON public.consultation_leads;
CREATE POLICY "Deny anonymous consultation inserts"
  ON public.consultation_leads FOR INSERT
  TO anon, authenticated
  WITH CHECK (false);

DROP POLICY IF EXISTS "Deny anonymous consultation updates" ON public.consultation_leads;
CREATE POLICY "Deny anonymous consultation updates"
  ON public.consultation_leads FOR UPDATE
  TO anon, authenticated
  USING (false)
  WITH CHECK (false);

DROP POLICY IF EXISTS "Deny anonymous consultation deletes" ON public.consultation_leads;
CREATE POLICY "Deny anonymous consultation deletes"
  ON public.consultation_leads FOR DELETE
  TO anon, authenticated
  USING (false);
