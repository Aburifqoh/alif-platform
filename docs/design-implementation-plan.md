# Design implementation plan

Visual direction: supplied homepage mockup. Data rules: standing rules and `/docs/missing-info.md`.

## Preserve vs redesign

| Area | Action |
| --- | --- |
| Hostel, donate, portal, admin, Google Forms | Preserve behaviour |
| Homepage, header, footer | Redesign to cream/terracotta, official logo |
| About / programmes / events pages | Leave routes; restyle after homepage is accepted |
| Impact, reports, resources, empty gallery | Hidden from nav, homepage, sitemap until approved content |

## Design tokens (already in `globals.css`)

Terracotta `#C83B16`, rust `#9F2D12`, cream `#FFF8F0`, ivory `#FFFCF8`, peach `#F8E7DA`, charcoal `#252525`, muted brown `#765447`. Headings: Lora. Body: Inter.

## Homepage composition (this pass)

1. Top bar: email, primary phone, Donate.  
2. Nav: logo.jpg, About, Programmes, Events, Hostel, Contact, Donate. No Gallery/Resources/Impact.  
3. Hero: verified name, motto, short description. CTAs Discover ALIF + Programmes. Right column: official logo on cream, not a stock mosque. No Watch button.  
4. Six pillars as labels linking to existing pages (not claims of six live departments).  
5. About teaser: verified intro only.  
6. Upcoming events: up to three **published** future rows from `events`. If none, hide the block.  
7. Programmes: **active** rows from `alif_programmes`. If none, three established category cards with no fake photos.  
8. Donate CTA, no totals.  
9. Impact and news: hidden unless published DB rows exist.  
10. Footer: rust background, live links only, no RC number.

## Deferred

Arabic UI, Paystack, full programme CMS, approval workflow, volunteer forms, policy library, YouTube gallery, WhatsApp automation.
