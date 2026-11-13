# Surface brief: landing (home, solution pages and product fiches)

Mode: Persuade.

## Direction contract

THESIS: NecApp is the local, official distributor that advises, supplies, installs, trains and supports. The home shows two service lines in parity (vestibular analysis, motion and gait analysis), each with a real photo, and one path: talk to a specialist. Refuses the category default of hero + logo strip + equal product cards. The earlier fixed-monitor idea (a teal trace that changed with each product) was removed in v3.

OWN-WORLD: Cool paper ground `#F3F6F8`, navy ink `#032A5F` for text and dark sections, teal `#039E8A` reserved for the primary action, deep teal `#00705F` for text links. Display Inter Tight, text Inter (clean modern sans; replaced Lexend + Literata in the second feedback round). Square corners, flat fields, no rules, no shadows at rest.

STORY: A clinician or lab head sees that NecApp covers their field (vestibular or motion), follows the link to the solution and the product that fits, and writes to a specialist. The tone is formal ("usted").

FIRST VIEWPORT: Split, viewport height minus the header. Left: h1 "Soluciones tecnológicas a la medida de su institución" (second line typed and rotating, height reserved so nothing shifts), one lead sentence and one CTA, "Hablar con un especialista" (no secondary button). Right: a large photo that alternates motion (Vicon) and vestibular (Anna, Thera) in sync with the rotating line, with a paper caption naming the line. On a phone: text first, photo after. The hero must fit the viewport at 1366x768 and 1440x900.

FORM: Full-width reading flow, no sticky side panel. Section order on the home: split hero, twin blocks section (`#soluciones`), "Distribuidores oficiales" logos, product stack, "Para quién" (`#para-quien`) with audience photo synced to the rotating word, "Cómo trabajamos" (`#como-trabajamos`), "Nosotros" (`#nosotros`), "Contacto" (`#contacto`).

## Routes

| Page | es | en | pt |
|---|---|---|---|
| Home | `/` | `/en/` | `/pt/` |
| Solution: vestibular | `/soluciones/vestibular/` | `/en/solutions/vestibular/` | `/pt/solucoes/vestibular/` |
| Solution: motion | `/soluciones/movimiento/` | `/en/solutions/motion/` | `/pt/solucoes/movimento/` |
| Fiche | `/productos/<slug>/` | `/en/products/<slug>/` | `/pt/produtos/<slug>/` |

Fiche slugs (`ProductSlug`): `anna`, `thera`, `captureu`, `nexus`, `reports`, `polygon`. Solution ids (`SolutionId`): `vestibular`, `motion`. Vicon catalog lines (`catalogIds`): `markerless`, `shogun`, `tracker`, `cameras`, `sync`, `sdk`; each has a "Consultar" button that preselects the product in the contact form (`src/scripts/consult.ts`).

Motion positioning: Nexus and Capture.U + Blue Trident lead (motion twin block chips, `featured` cards on the motion solution page); the third chip "Todo el catálogo Vicon" links to the solution. Nexus Reports is not a headline offering: it is a catalog card (with a link to its fiche) in the "more" grid, next to Polygon. The home products section has no separate catalog block: the animated stack holds all 12 items (Anna, Thera, Capture.U + Blue Trident, Nexus, then Markerless, Shōgun, Tracker, cameras, sync, SDK, Nexus Reports, Polygon); fiches link to their page, catalog-only cards go to `#contacto` with `data-consult`. The left list keeps the 4 main products plus a "Todo el catálogo Vicon" row to the motion solution.

## Rules

- Tone: "usted" in Spanish. No tuteo (R13).
- No "demo" as a call to action. "Demostración, si la solicita" only as the last step of "Cómo trabajamos" (R03).
- `regulatory` (in `src/config.ts`) replaces the old `anmat` config. Only the Anna fiche shows it (FDA 510(k) and ANMAT); footer, about and trust strip do not (R05).
- No signal monitor, `Stage` component or signal list anywhere (R04, R14).
- Scroll: Lenis plus GSAP ScrollTrigger (`src/scripts/scroll.ts`): parallax on the two line photos, process bar drawing. Reduced motion disables both.
- Entrance animations always replay (AnimatedContent `once` defaults to false, `[data-enter]` batch has enter/leave/enterBack/leaveBack): leaving the viewport resets the element, coming back plays it again. Reduced motion and JS off: everything visible and static.
- Verification entry point: `npm run build && node scripts/check-site.mjs` (rules R01 to R14).

## Redraws and translations

- taste-skill type redraw: dealt Rokkitt (slab) was first replaced by Lexend + Literata; in the second feedback round the user rejected that pairing and it became Inter Tight + Inter.
- The approved hero kicker "HEALTH SOLUTION · SOFTWARE & APPLICATION" lives inside the logo lockup, not as an eyebrow label (both skills ban eyebrows).
- Contact keeps a form (brief requirement) although the dealt blueprint has none.
