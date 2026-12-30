# FixandSell — Launch and trust checklist
## Google Ads
Account 537-766-1986. Existing Washing and Fridge campaigns were paused after approval; previous PMax was already paused. Proposed new structure: 5 Search campaigns (AC, fridge, washing machine, microwave, RO), ₹400/day each, ₹2,000 combined average daily budget. Do not start ads before website deployment, owner approval, policy review and advertiser verification. Search partners and Display initially off. Delhi NCR only: include actual covered cities/regions and use presence targeting. Schedule daily 08:00–20:00 IST. Hindi and English. Dedicated landing page for each service. Responsive Search Ads + call assets (new call-only ads deprecated); website clicks remain possible. Use the owner-provided business phone +91 8809164703 and qualified phone-call conversion tracking; test call reporting and conversion action before optimizing. Do not count clicks from the website as confirmed calls.
Use the ad asset draft CSV as a planning file, not a direct live import. Review individual claims. Actual spend can vary against average daily budget. Start with a small measured test if approved.
No setting can guarantee against suspension. Review Google's third-party consumer technical support restrictions; do not obscure the actual repair service or use unsupported manufacturer affiliation. If Google restricts the services, seek official clarification/review rather than changing names to evade policy.
## Business identity
Use the exact legal/trade information from the GST certificate and genuine supporting documentation. The certificate itself should be submitted in Google's secure official verification flow only by the authorized person. Verification status, GST portal status, Udyam and any trade licenses must be checked separately. Do not use the certificate for unrelated advertisers.
## Google Business Profile
Search for existing verified listing before creating one: avoid duplicate profiles. Actual trading name FixandSell, actual direct business phone, website https://fixandsell.in, confirmed hours and truthful service area. Choose the closest available primary category (e.g., appliance repair service); add accurate secondary categories if offered. If customers do not visit the premises, use a service-area profile and hide the street address on Google. Verify via the method Google offers, using real equipment, sign, address or business documents as requested. An authorized owner must complete identity/verification steps.
After verification, get the real "Ask for reviews" link from the profile. Put that URL into NEXT_PUBLIC_GOOGLE_REVIEW_URL and the real listing URL into NEXT_PUBLIC_GOOGLE_PROFILE_URL. Ask every genuine completed-service customer for impartial feedback, regardless of satisfaction. Never buy reviews, offer discounts for reviews, ask employees to impersonate customers, selectively ask only happy customers, or create fake review accounts. Reply politely to both positive and negative reviews without exposing private customer details.
Suggested customer message: Thank you for choosing FixandSell. If you used our service, we’d appreciate your honest feedback about your experience: [official review link]. Your feedback helps us improve. No incentive or positive rating is required.
## Additional trust
- Real photos of technicians/workshop with permission, actual business identity, published inspection fees if fixed, invoice and itemized quotes.
- Genuine business support email, direct phone, responsive complaints process, real coverage and opening hours.
- Search Console ownership verification and sitemap after live deployment; no invented back-links.
- Review privacy/terms/warranty against actual operations. Use actual business email and review link only after verification.
- Any future refurbished/rental checkout must use real inventory, transaction/security controls, realistic grading, terms, and written warranty.
Official guidance:
https://support.google.com/adspolicy/answer/6020955
https://support.google.com/adspolicy/answer/13527027
https://support.google.com/adspolicy/answer/9872280
https://support.google.com/business/answer/3038177
https://support.google.com/business/answer/3474122
https://support.google.com/google-ads/answer/16619010

## Build validation (local)
Production build and type checking passed on Next.js 16.5.3. npm audit --omit=dev returned zero reported vulnerabilities at test time. Local HTTP smoke test returned 200 for home, all 5 repair routes, rentals, refurbished/contact, 4 policy routes, sitemap and robots; 3 old service aliases redirected successfully, demo checkout redirected to contact, payment API returned 404. Visual/browser rendering and real phone, WhatsApp, deployment and ad conversion tests still need to be completed. Phone +91 8809164703 is configured as the default. The business confirmed WhatsApp on the same number; it is enabled by default.
