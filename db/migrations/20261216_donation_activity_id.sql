ALTER TABLE public.donations
    ADD COLUMN IF NOT EXISTS activity_id integer;

UPDATE public.donations AS donation
SET activity_id = campaign.id
FROM public.campaigns AS campaign
WHERE donation.activity_id IS NULL
  AND donation.activity_kind = 'campaign'
  AND donation.activity_slug = campaign.slug
  AND (
      SELECT COUNT(*)
      FROM public.campaigns AS matching_campaign
      WHERE matching_campaign.slug = campaign.slug
  ) = 1;

UPDATE public.donations AS donation
SET activity_id = activity.id
FROM public.poyesh AS activity
WHERE donation.activity_id IS NULL
  AND donation.activity_kind = 'poyesh'
  AND donation.activity_slug = activity.slug
  AND (
      SELECT COUNT(*)
      FROM public.poyesh AS matching_activity
      WHERE matching_activity.slug = activity.slug
  ) = 1;

CREATE INDEX IF NOT EXISTS donations_activity_created_idx
    ON public.donations (activity_kind, activity_id, created_at DESC);
