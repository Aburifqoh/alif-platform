# ALIF repository audit (Phase 1)

Inspected 5 November 2026. No rebuild of working modules.

## What exists and works (preserve)

- pnpm/Turbo monorepo: `apps/web` (public, Next 16), `apps/admin` (port 3001).
- Shared packages: `@alif/database`, `@alif/types`, `@alif/validation`, `@alif/notifications`.
- Supabase auth: login, register, member `/portal`, hostel apply/payments/maintenance/visitors, marketplace, articles submit.
- Hostel V1: public `/hostel`, notices, Google Form URLs in settings, admin applications/rooms/payments/procedure.
- Donate: campaigns + Jaiz transfer UI. Do not add a gateway.
- Admin: hostel, donations, programmes, articles, gallery, users, audit (hostel).
- Official logo file: `apps/web/public/logo.jpg`.

## Content inventory

**A — confirmed (publish after routine check)**  
Legal name, motto, No. 17 Orisunbare (Ilorin), email `ibaanah.fdn@gmail.com`, phones +234 810 001 5106 and +234 810 015 8195, patron Sheikh Abdulqaffar Oniwiridi, Sky Villa and Al-Abraar, established programme *categories*: Da'wah and Enlightenment, Ramadan Programmes, Rural Da'wah.

**B — proposed (draft / hidden)**  
Other programme categories, named core values, policy library, impact metrics, volunteer/partnership programmes as established work, calendar items pending confirmation.

**C — missing (ask management)**  
See `/docs/missing-info.md`.

## Corrections required on public pages

- Homepage still hardcodes invented events, “thousands of Muslims”, mission/vision as if adopted, and a newsletter TODO.
- Footer still prints `RC 7913296`. Keep unpublished until CAC check.
- Layout JSON-LD still had `foundingDate: "2010"` — remove.
- Nav still points at Gallery while photos are unverified.
- Navbar still requested `/logo.png` (file is `logo.jpg`).

## Roadmap

**Homepage (this pass)**  
`page.tsx`, `Navbar.tsx`, `Footer.tsx`, `layout.tsx`, `org.ts`, new `BrandLogo`. Cream/terracotta from existing tokens. Mockup *layout* only.

**1A after homepage approval in browser**  
Hostel copy accuracy, contact form spam protection, donate Super-Admin bank edit + audit, seed calendar as drafts.

**1B later**  
About drafts, programme CMS statuses, events from DB only, requires-approval flag.
