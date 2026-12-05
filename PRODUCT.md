# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two audiences, weighted equally (confirmed 5/12/2026):

- Directors, presidents and secretaries of Italian amateur football clubs (Eccellenza, Promozione, Serie D, multi-team youth sectors). Volunteers or part-timers who run the club at night after work, today on WhatsApp groups, Excel and paper.
- People who run a scuola calcio (youth academy): enrolments, monthly fees, medical certificates and parents.

Secondary: scouts, agents and sporting directors (DM Scout).

## Product Purpose

DM Football Services sells two products:

- ClubIS (clubis.it): management software for football clubs. Each of 11 roles (president, secretary, sporting director, coach, scout, doctor, team manager, player, family, press officer, groundsman) logs in to its own dashboard.
- DM Scout (dmscout.it): scouting database with reports, radar, comparisons and a map.

Success on this site is a started 7-day free trial (clubis.it/registrati, dmscout.it), a demo request, or a WhatsApp conversation.

## Positioning

Built by someone who coaches at a scuola calcio and sees the admin problems every week. ClubIS reads the FIGC documents a club already downloads (calendar PDF, comunicato ufficiale text) and turns them into suspensions, availability and match sheets. It is not an official FIGC integration.

## Capabilities and Constraints

- Medical certificate alerts at 30 / 7 / 0 days.
- Paste the FIGC C.U.: suspensions and cautions are applied to the squad; an availability page shows who can play.
- Match sheets, calendar import from FIGC PDF.
- Fees with instalment plans (2–12), reminders, payment from phone; receipts for the 730 deduction generated per payment.
- Prima nota, registro IVA, SEPA XML batch, 36-template document library.
- Squad import from CSV; staff invited by link; families get their own app.
- Prices (VAT excluded): ClubIS €50/month per club, Multi-club €100, 5+ club €179, 15% off yearly; Scuole calcio €30/month or €300/season; DM Scout €49/month. 7-day trial, no card, no activation fee.
- Contacts: info@dmfootballservices.it, WhatsApp/phone +39 351 080 0258.
- Stack: Vite + React + Tailwind on Vercel. Forms: DemoRequestForm (Web3Forms + /api/brevo-lead).

## Brand Commitments

- ClubIS and DM Scout logos (src/assets/logo-clubis.webp, logo-dmscout.webp) stay.
- Palette pinned by the user (5/12/2026): black, intense lime, white, taken from the logos. DM Scout keeps its gold only where the DM Scout product is shown. Type and layout are free.
- Italian, direct, no hype. No personal name in public legal text.

## Evidence on Hand

- Real product screenshots of both products in src/assets (clubis-*.webp, dmscout-*.webp), showing a demo club.
- Role walkthrough videos in public/videos/*.mp4.
- Customer evidence: one paying club and about ten trials. No testimonials, logos or numbers may be invented or implied.

## Product Principles

1. Show the real product before claiming anything about it.
2. Lead with the club's problem (a lost match, an expired certificate, unpaid fees), then the fix.
3. Every page ends at a free trial or a human on WhatsApp.
4. Honest about limits: no official FIGC link, small customer base.
