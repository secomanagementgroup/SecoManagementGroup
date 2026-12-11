/*
# Tighten consultation lead access

1. Modified Tables
- `consultation_leads` keeps the same columns and stored inquiry data.
- Existing anonymous and authenticated deny policies remain in place.

2. Security Changes
- Revoke all table privileges from `anon` and `authenticated` so the browser cannot reach consultation data through the Data API.
- Preserve the narrow INSERT privilege for `service_role`, which is used only by the validated server-side capture function.

3. Important Notes
- This migration does not remove or alter any consultation inquiries.
- The public form continues to submit through the deployed edge function.
- The server-side function remains responsible for validation before insertion.
*/

REVOKE ALL ON public.consultation_leads FROM anon, authenticated;
GRANT INSERT (name, business_name, email, phone, website, service, challenge, message, source)
  ON public.consultation_leads TO service_role;
