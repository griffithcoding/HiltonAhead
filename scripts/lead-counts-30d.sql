-- Business leads in the last 30 days, one row per source.
--
-- Read-only. Run it in the Supabase SQL editor (it needs the service role
-- or an admin session, because these tables are not readable by the public).
-- Run it once before the photo-glass redesign goes live and again 30 days
-- after, and compare the two results.
--
--   business_claim_requests  owners asking to claim a listing that exists
--   business_applications    owners asking to be added to the directory
--   business_inquiries       the pricing enquiry form (featured, ads, sponsorships)

select source, leads_30d
from (
  select 1 as position,
         'business_claim_requests' as source,
         count(*) as leads_30d
  from public.business_claim_requests
  where created_at >= now() - interval '30 days'

  union all

  select 2,
         'business_applications',
         count(*)
  from public.business_applications
  where created_at >= now() - interval '30 days'

  union all

  select 3,
         'business_inquiries',
         count(*)
  from public.business_inquiries
  where created_at >= now() - interval '30 days'
) as counts
order by position;
