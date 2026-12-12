-- Hilton Ahead: let the /contact form store its messages in lead_inquiries.
--
-- Adds a fourth flavor to the table from 016:
--   - 'contact': a general message from the form on /contact (question,
--     correction, or a business that should be listed). The message is in
--     `notes`; `details` stays null.
--
-- Until this is applied the insert is rejected by the old check constraint.
-- /api/leads treats the insert as best-effort, so the message still reaches
-- the owner by email; only the stored row is missing.
--
-- No new table or view, so RLS is unchanged (anon insert, no public read).
--
-- Idempotent.

alter table public.lead_inquiries
  drop constraint if exists lead_inquiries_lead_type_check;

alter table public.lead_inquiries
  add constraint lead_inquiries_lead_type_check
  check (lead_type in ('relocation', 'owner', 'wedding', 'contact'));
