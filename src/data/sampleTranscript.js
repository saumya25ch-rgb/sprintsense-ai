export const SAMPLE_TRANSCRIPT = `Sprint Standup — Day 7 of Sprint 24
Attendees: Priya (PM), Rahul (Backend), Aman (Backend), Neha (Frontend), Karan (QA)

Priya: Quick standup — let's go around. Rahul, payment API?
Rahul: Still blocked. Stripe sandbox is returning 502s intermittently. I opened a support ticket yesterday but no response yet. I can't merge the checkout endpoint until I confirm the webhook signature flow works. This is day 3 of the same block.
Priya: That's the second sprint in a row this has slipped. Aman, can you pair on it?
Aman: I'm finishing the auth timeout fix — there's a race condition when the refresh token call overlaps with a stale session. I should be done by EOD. Tomorrow I can jump on payments with Rahul.
Neha: Checkout UI is done but I can't wire it to anything until backend is unblocked. I started on the order history page in the meantime, but it's also waiting on the same APIs.
Karan: I've got 6 regression bugs from the last sprint still open. Most are minor but two are blocking the release candidate — the cart total calculation is off when promo codes are applied, and the email confirmation is going to spam for new users. I'll send the list after this.
Priya: OK so to summarize: payments is the critical path, auth fix lands today, frontend is idle until payments unblocks, QA has 2 release-blocking bugs. Anyone seeing scope creep risk?
Rahul: Honestly if Stripe support doesn't respond by tomorrow we should consider an alternate provider or descope the new payment flow from this sprint.
Aman: Agreed. We're 7 days into a 10-day sprint and we have zero merged payment code.
Priya: Let's set a hard call: if no response by tomorrow 5pm, we descope. Karan, can you prioritize the promo code bug and the email deliverability one?
Karan: Yes, on it today.
Priya: Action items — Rahul ping Stripe support again and propose alternate provider, Aman finish auth fix today and pair with Rahul tomorrow, Neha take on order history page in the meantime, Karan fix promo code bug and email deliverability today. We sync again tomorrow standup. Sprint risk is high — flag this to engineering leadership.
`;
