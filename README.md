# FixandSell — deployment candidate
This revised Next.js project is derived from the uploaded 3d fix.zip (original stays unchanged). It is a lightweight, repair-first public experience with five dedicated service pages, direct calling and WhatsApp enquiries, responsive navigation, real business registration details, and working policy/feedback sections. The original supplied appliance images are treated as illustrations, not as actual inventory or team evidence.

## Run locally
Requires Node.js 20.9+ (Node.js 22 LTS recommended) and npm.
1. `npm ci`
2. Copy `.env.example` to `.env.local` and keep the confirmed business phone (+91 8809164703) and WhatsApp digits (918809164703), optionally fill support email (optional), service coverage, hours, and verified Google Business Profile/review URLs (optional).
3. `npm run dev` → http://localhost:3000
4. `npm run typecheck` and `npm run build`

## Deploy
Push this folder to your own GitHub repository. Import it into Vercel as a Next.js project; set the same public environment variables. The confirmed phone and WhatsApp number are defaults; Vercel production builds reject invalid phone or configured WhatsApp settings. Connect fixandsell.in to the deployed project only after checking the Preview URL and exact business details. Keep the previous deployment for rollback. Use HTTPS and verify each landing page after changing domains.

## Functional scope
- Service pages: /ac-repair, /fridge-repair, /washing-machine-repair, /microwave-repair, /ro-repair.
- Older /services/* URLs are mapped to the appropriate service where supported.
- Call and WhatsApp links use the confirmed number. The enquiry form opens a WhatsApp message, not a confirmed booking.
- Rentals and refurbished stock are enquiry-only until actual inventory, condition, terms, and payment processing are connected.
- The original demo cart, fake booking/payment responses, admin, product catalog, 3D/motion-heavy showcase and sample coverage are removed from this deployable variant. Your original ZIP contains them if you later choose to develop those features with real data.
- No tracking or cookies are loaded by this code. Set up consent/measurement and update the privacy disclosure before adding Google Ads tags.
- Google review/profile buttons appear only if real verified URLs are configured. No stars, fabricated reviews or incentives are included.

## Before production
Test the confirmed contact number, confirm business authorization, email if available, actual Delhi NCR service coverage, operating hours, fee schedule, invoice and warranty process, and photo rights. Review draft policy text against actual practices and applicable law. Do not publish inaccurate claims. Confirm the website and Google Ads payment profile represent the same actual business or disclose the real relationship.
