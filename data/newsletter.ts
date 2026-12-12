/**
 * What the newsletter promises a subscriber. One wording, used by every
 * signup form, the welcome email and the footer of each issue, so the site
 * never promises one thing in one place and another elsewhere.
 *
 * `cadence` is a ceiling, not a schedule: the draft job runs weekly and every
 * issue is approved by hand before it sends, so some weeks have no issue.
 * If the schedule changes, change it here only.
 */
export const newsletter = {
  name: 'The Insider Letter',
  headline: 'Hilton Head news, by email.',
  promise:
    'This month’s events, new local guides and what Hilton Head is like right now, written by someone who lives here.',
  cadence: 'Never more than one email a week.',
  privacy: 'No spam. Unsubscribe in one click.',
  success: {
    heading: 'You are on the list.',
    body: 'A welcome email is on its way. Check spam if you do not see it.',
  },
} as const;
