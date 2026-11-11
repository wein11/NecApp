# NecApp v3 Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the NecApp landing so it reads as "custom technology solutions with accompaniment" (two equal service lines, no signal monitor, no "demo" CTAs), adds two solution pages and two product fichas, and gets smooth scroll plus scroll-linked motion.

**Architecture:** Astro 5 static site with React islands, three languages generated from one dictionary (`es.ts`, `en.ts` and `pt.ts` typed against `Dict`). The v2 split layout (reading column plus sticky `Stage` monitor) is removed. Home becomes a full-width hero with two twin line blocks. A new `views/Solution.astro` template serves `/soluciones/*`, `/en/solutions/*` and `/pt/solucoes/*`. A dependency-free Node script (`scripts/check-site.mjs`) asserts the spec's content rules against `dist/` and plays the role of the failing test in each task, because the repo has no test runner.

**Tech Stack:** Astro 5.18, @astrojs/react 4.x, React 18.3, GSAP 3.15 (+ ScrollTrigger), `motion` 14.6, new dependency `lenis` (smooth scroll), TypeScript checked with `npx tsc --noEmit -p .` (clean at baseline).

**Spec:** `docs/superpowers/specs/2026-11-03-necapp-v3-redesign-design.md` (read it and `docs/HANDOFF.md` first; sources of product facts: `docs/09-contexto-llm-vicon.md`, `docs/neuroears-brief-web.md`).

## Global Constraints

- Branch: work on `feat/necapp-v3`, created from `claude/jolly-goldberg-uwfys2` (there is no `main`). Never commit to `claude/jolly-goldberg-uwfys2` directly. Do not stage the stray `package-lock.json` diff unless Task 9 installs `lenis`.
- No U+2014 (long dash) in any text, code, comment, commit or doc. Check: `LC_ALL=C.UTF-8 grep -rnP "\x{2014}" src docs scripts *.md` must print nothing.
- Change `es.ts`, `en.ts` and `pt.ts` together in every task that touches copy. `en`/`pt` are typed `Dict` (from `es`), so `npx tsc --noEmit -p .` fails if keys drift.
- Tone: ES "usted" everywhere (no tuteo: no "tu/tus/te/tienes/necesitas/puedes/cuéntanos/escríbenos/revisa/completa/inténtalo/nos permites"). EN neutral professional. PT "você" in formal register. Pass new ES copy through the `humanizer` skill; write EN and PT after it.
- Content rules: product facts only from the two brief docs plus what the site already says and is consistent with them. NeuroEars: "asiste", never "diagnostica" or "trata"; none of the phrases forbidden in `neuroears-brief-web.md` section 7. Vicon: no precision or result promises (do not copy Tracker's "0,017 mm"), Capture.U is not a clinical diagnostic tool, Nexus Reports is not a medical device, no prices, lead times, local warranties or stock. The Vicon "combos" (section 6 of its doc) are internal: never publish them. Do not name clients.
- Regulatory: only Anna shows "Autorización FDA 510(k) K243709 · Registrado en ANMAT". No other product, page, footer, about text or trust strip mentions ANMAT or FDA, in any language.
- CTAs never say "demo" ("Contáctenos", "Hable con un especialista", "Ver soluciones"). "Demostración, si la solicita" may appear only as the last step of the process list.
- Visual system unchanged (`DESIGN.md`): square corners, no gradients, no resting shadows, no new colors. The v2 rule "monitor on the right" is what changes.
- Every new animation and the smooth scroll must be disabled under `prefers-reduced-motion: reduce`, and no content may depend on JS to be present in the HTML.
- Never animate one service line before the other.
- Commits: English messages, one per task, ending with the attribution trailer the session provides.
- No deploy. No work on WhatsApp, Web3Forms, domain or FTP pendings. `site.email` becomes `comercial@necapp.com.ar`.

## Review Focus

Inputs and conditions the spec implies but does not test; each has its pinning test in the named task.

1. Visitor has `prefers-reduced-motion: reduce`: no Lenis, no ScrollTrigger scrub/parallax, audience photo changes without a crossfade (Task 9, Task 8).
2. JS disabled or slow: both line blocks, all four audience photos' markup and every section are present and readable in the static HTML (Tasks 6 and 8, rules R08 and R12; manual check in Task 11).
3. "Consultar" on a catalog card must preselect a product that actually exists in the form selector, with option values equal to the displayed names in that language (Task 5, rule R10).
4. Arriving from another page at `/#contacto` or a product page "Contáctenos" link with Lenis running: the section lands below the sticky header, not under it and not at scroll 0 (Task 9).
5. Switching language on a solution page or a new fiche lands on the same page in the other language, never on the home (Task 5, rule R11).

## File Structure

Create:
- `scripts/check-site.mjs`: rule runner over `dist/` and `src/` (Task 1).
- `src/views/Solution.astro`: solution page template (Task 5).
- `src/pages/soluciones/[id].astro`, `src/pages/en/solutions/[id].astro`, `src/pages/pt/solucoes/[id].astro`: routes (Task 5).
- `src/scripts/consult.ts`: preselects the contact form product from a catalog card (Task 5).
- `src/scripts/audience.ts`: swaps the audience photo on `audience:change` events (Task 8).
- `src/scripts/scroll.ts`: Lenis plus scroll-linked effects (Task 9).
- `docs/fotos-faltantes.md` (Task 11).

Modify: `src/config.ts`, `src/i18n/{index,es,en,pt}.ts`, `src/data/media.ts`, `src/views/Home.astro`, `src/views/Product.astro`, `src/components/{LeadForm,Header,Footer}.astro`, `src/components/react/AudienceTitle.jsx`, `src/scripts/main.ts`, `src/styles/global.css`, `src/pages/404.astro` if it holds literal copy, `package.json`, `.gitignore`, `DESIGN.md`, `docs/surfaces/landing.md`, `docs/HANDOFF.md`.

Delete (Task 10): `src/components/react/Stage.jsx`, `Stage.css`, `src/i18n/stage.ts`, `src/scripts/signals.ts`, and the `stage` and `signal` keys in the three dictionaries. `CardSwap.jsx` contains an unrelated `writeStage`; do not touch it.

---

### Task 1: Branch, housekeeping and the site check script

**Files:**
- Create: `scripts/check-site.mjs`
- Modify: `.gitignore`

**Interfaces:**
- Produces: `node scripts/check-site.mjs [--rule R05,R08]`. Reads `dist/` (after `npm run build`) and `src/`. Prints one line per rule (`PASS R05 regulatory` or `FAIL R05 regulatory: <what and where>`). Exit code 1 if any selected rule fails. Languages and expected paths are hard-coded constants at the top of the script.

Rules (ids are referenced by later tasks):
- R01 no U+2014 in `src`, `docs/**/*.md`, `scripts`, root `*.md`.
- R02 every route exists in `dist`: home x3 (`/`, `/en/`, `/pt/`); fichas `anna thera captureu nexus reports polygon` under `/productos/`, `/en/products/`, `/pt/produtos/`; solutions `/soluciones/{vestibular,movimiento}/`, `/en/solutions/{vestibular,motion}/`, `/pt/solucoes/{vestibular,movimento}/`.
- R03 no `/demo/i` in the visible text of `.btn`, `.cta`, `<button>`, `<option>` and radio labels of any HTML in `dist`.
- R04 no HTML in `dist` contains `data-signal-section`, `data-show-signal`, or an `astro-island` whose `component-url` matches `/Stage\./`.
- R05 "ANMAT" and "K243709" appear in the 3 Anna pages; "ANMAT" and "FDA" appear in no other HTML in `dist` (including home, 404, solutions).
- R06 the 3 home pages have the same ordered list of `<section` `id` or `class` values.
- R07 each home contains `mailto:comercial@necapp.com.ar` and no `PENDIENTE@`.
- R08 each home contains exactly two `[data-line]` elements, in order `vestibular` then `motion`, with identical `class` attributes.
- R09 `dist/sitemap-0.xml` lists all route URLs of R02 (use `https://necapp.com.ar` as origin).
- R10 in each solution page every `data-consult="X"` has a matching `<option value="X">` in the same page.
- R11 each solution page has `hreflang` alternates equal to the other two solution page URLs, and the header language links (`.langs a`) equal them.
- R12 each home has four `img[data-aud]`, exactly the first marked `data-active="true"`.
- R13 in the 3 ES pages (home, 404, each ficha, each solution) none of the tuteo words in Global Constraints appears as a whole word in visible text.
- R14 the files listed under "Delete" do not exist and `es.ts`, `en.ts`, `pt.ts` contain no `stage:` or `signal` key.

- [ ] **Step 1: Create the branch and housekeeping**

Run: `git switch -c feat/necapp-v3 claude/jolly-goldberg-uwfys2`. Append `.superpowers/` to `.gitignore`.

- [ ] **Step 2: Write `scripts/check-site.mjs` with all 14 rules (no dependencies, Node 24, regex over HTML files)**

Walk `dist/` with `fs.readdirSync(..., {recursive:true})`. Strip tags for "visible text" checks. Keep each rule a small named function returning `string[]` of failures.

- [ ] **Step 3: Run baseline and confirm it fails where expected**

Run: `npm run build && node scripts/check-site.mjs`
Expected: build succeeds; R01 and R06 PASS (if either fails at baseline, note it and treat it as a pre-existing failure to fix in the task that owns that area); R02, R03, R04, R05, R07, R08, R09, R10, R11, R12, R13, R14 FAIL (v2 still in place). Record the baseline output in the commit body.

- [ ] **Step 4: Commit**

```bash
git add .gitignore scripts/check-site.mjs docs/HANDOFF.md docs/09-contexto-llm-vicon.md docs/neuroears-brief-web.md docs/superpowers
git commit -m "chore: add v3 spec, plan, context docs and site check script"
```

---

### Task 2: Regulatory model, email, catalog copy and unclaiming ANMAT

**Files:**
- Modify: `src/config.ts`, `src/i18n/index.ts`, `src/i18n/{es,en,pt}.ts`, `src/views/Product.astro` (lines 9, 23, 64-73 and the SoftwareApplication JSON-LD only)

**Interfaces:**
- Produces in `config.ts`:
  - `site.email = 'comercial@necapp.com.ar'`.
  - `export interface Regulatory { fda510k?: string; anmat?: boolean }` and `export const regulatory: Partial<Record<ProductSlug, Regulatory>> = { anna: { fda510k: 'K243709', anmat: true } }` (replaces `anmat`).
  - `export const catalogIds = ['markerless','shogun','tracker','cameras','sync','sdk'] as const; export type CatalogId = (typeof catalogIds)[number];`
- Produces in `i18n/index.ts`: `export type SolutionId = 'vestibular' | 'motion'`, `export const solutionIds: SolutionId[]`, `export const solutionSlug: Record<Lang, Record<SolutionId, string>>` (es: vestibular/movimiento; en: vestibular/motion; pt: vestibular/movimento), `export const solutionPath = (lang: Lang, id: SolutionId) => string` returning `/soluciones/vestibular/`, `/en/solutions/motion/`, `/pt/solucoes/movimento/` etc.
- Produces in each dictionary: `catalog: Record<CatalogId, { name: string; text: string }>` (name for markerless "Nexus Markerless", shogun "Shōgun", tracker "Tracker", cameras "Cámaras" naming Valkyrie, Vero, Vanguard and Viper, sync "Sincronización y accesorios" (Lock Lab, Beacon, marcadores), sdk "DataStream SDK y plugins"; `text` 1 or 2 lines from sections 4.3, 4.5 to 4.7, 5.2, 5.3 of the Vicon doc, no figures of precision); `product.type` ("Tipo"), `product.regulatory` ("Registro"), `product.fda: (n: string) => string` ("Autorización FDA 510(k) n"), `product.anmat` kept as "Registrado en ANMAT".

- [ ] **Step 1: Add the failing check**

Run: `npm run build && node scripts/check-site.mjs --rule R05,R07`
Expected: FAIL (home still says "Registro ANMAT", email is PENDIENTE).

- [ ] **Step 2: Implement `config.ts` and `i18n/index.ts` changes above**

Remove the `anmat` export. `Record<ProductSlug, ...>` is not used for `regulatory` so adding slugs in Task 4 needs no change here.

- [ ] **Step 3: Update `Product.astro` to the new model**

Facts block: `by -> maker`, `type -> p.class`, and a third fact `regulatory` rendered only when `regulatory[slug]` exists: line one `d.product.fda(reg.fda510k)` when present, line two `d.product.anmat` when `reg.anmat`. In the SoftwareApplication JSON-LD add `additionalProperty: [{ '@type': 'PropertyValue', name: 'FDA 510(k)', value: reg.fda510k }]` only when `reg?.fda510k`.

- [ ] **Step 4: Remove the general ANMAT claims in the 3 dictionaries**

`footer.legal` (drop "Todos los productos cuentan con registro ANMAT"), `about.paragraphs[1]` (drop "cada producto cuenta con registro ANMAT"), `proof.groups[2].items` (drop "Registro ANMAT"). Remove Anna's `audience` row "Pacientes desde los 5 años..." from `product.pages.anna` and `product.pages.thera`. Add the `catalog` and new `product.*` keys.

- [ ] **Step 5: Verify and commit**

Run: `npx tsc --noEmit -p . && npm run build && node scripts/check-site.mjs --rule R05,R07`
Expected: tsc clean; R05 and R07 PASS (Anna's fact line shows K243709; no other page mentions ANMAT). Confirm `grep -c ANMAT dist/productos/thera/index.html` prints 0.

```bash
git add -A src && git commit -m "feat: regulatory model per product, commercial email, catalog copy"
```

---

### Task 3: Form, nav, contact copy and the ES tone pass

**Files:**
- Modify: `src/components/LeadForm.astro`, `src/components/Footer.astro`, `src/i18n/{es,en,pt}.ts` (`nav`, `contact`, `form`, `cookies`, `whatsappFloat`, `footer`), `src/pages/404.astro` if it has literal copy

**Interfaces:**
- Consumes: `catalogIds`, `CatalogId`, `d.catalog` (Task 2).
- Produces: `form.reasons` keys become `advice | quote | brochure` (`advice`: "Asesoramiento", `quote`: "Una propuesta o cotización", `brochure`: "El folleto"). The `contact` variant defaults to `advice`. The "Producto de interés" `<select name="producto">` options are, in order: fichas (`productSlugs` names), catalog category names, then `form.productUnknown` ("Todavía no lo sé", `selected`). Each option's `value` equals its visible text.

- [ ] **Step 1: Failing check**

Run: `node scripts/check-site.mjs --rule R03,R13`
Expected: FAIL (CTA says "Solicitar demo", copy uses tuteo).

- [ ] **Step 2: Implement**

`nav.cta` "Contáctenos"; `contact.title` "Hable con un especialista"; `contact.statement` "Cuéntenos qué necesita evaluar, rehabilitar o medir y le armamos una propuesta." (finalize via humanizer, EN and PT equivalent). In `LeadForm.astro` replace the `'demo'` reason logic (lines 17 and 110-112), the subject builder and the select as above. `Footer.astro` keeps using `d.nav.cta` for its contact link (no code change); its solution links come in Task 5. Tone pass: every ES string in `form`, `cookies`, `whatsappFloat`, `footer`, `about`, `proof` and `product` keys goes to "usted"; EN and PT matched.

- [ ] **Step 3: Verify and commit**

Run: `npx tsc --noEmit -p . && npm run build && node scripts/check-site.mjs --rule R03,R13`
Expected: R03 PASS. R13 may still fail on Home/product copy that later tasks rewrite: list what remains in the commit body and confirm only Home hero, solutions, audience, process, products and fiche strings are left.

```bash
git add -A src && git commit -m "feat: advice-first contact form, product selector with catalog, formal tone"
```

---

### Task 4: Product fiches without the monitor, plus Capture.U and Nexus Reports

**Files:**
- Modify: `src/config.ts` (`ProductSlug`), `src/i18n/index.ts` (`productSlugs`), `src/data/media.ts`, `src/i18n/{es,en,pt}.ts` (`product.pages`, `solutions.photos`), `src/views/Product.astro`
- Routes need no change: the three `[slug].astro` files read `productSlugs`.

**Interfaces:**
- Produces: `ProductSlug = 'anna' | 'thera' | 'captureu' | 'nexus' | 'reports' | 'polygon'`; `productSlugs` in that order. `product.pages[slug]` shape: `{ name, maker, tagline, class, lead, features: string[], audience: string[], needs: string[], note, gallery: string[], related: ProductSlug }` (the `signal` field is deleted). `solutions.photos[slug]` gets entries for `captureu` and `reports`. `media.ts` records `productPhoto`, `gallery`, `stack` gain both slugs.
- Fiche content (from the docs, section numbers in parentheses): `captureu` named "Capture.U + Blue Trident", maker Vicon (Vicon 4.1 and 5.1: iOS app, free, modes, 20 sensors, Blue Trident specs; honest limits: iOS only; never "diagnostic"). `reports` named "Nexus Reports" (4.4: PDF reports inside Nexus; not a medical device). Update `nexus` (4.2: models, integrations, Windows, mention Markerless 4.3 and Reports; `related: 'reports'`). `anna` from NeuroEars section 4 (no age, no forbidden phrases). `thera` trimmed to what `thera_en_1..5` show: VR, eye-tracking exercises, questionnaires like VADL, patient history, VVS/HVS; remove "puntaje asistido por inteligencia artificial". `polygon` unchanged. `related`: anna to thera, thera to anna, captureu to nexus, reports to nexus, polygon to nexus.
- Provisional photos (all go to `docs/fotos-faltantes.md` in Task 11): `captureu` uses `vicon7` for photo, gallery `[vicon7]`, caption "Análisis de movimiento con tableta"; `reports` uses `polygon1` for photo and gallery. Captions must describe what is literally in the photo, never "Capture.U app" or "Nexus Reports screen".
- `Product.astro` layout: delete the `Stage` import and usage, `stageText`, `signal`, `data-signal-section`. The `.split` grid keeps text on the left and puts `productPhoto[slug]` (the current `.photo` figure) in the right cell, `position: sticky; top: var(--header-h)`, `object-fit: cover`. Remove the duplicate `.photo` figure from the left column. On mobile the photo sits above the text.

- [ ] **Step 1: Failing check**

Run: `node scripts/check-site.mjs --rule R02,R04`
Expected: FAIL (`captureu`/`reports` pages missing, `data-signal-section` present).

- [ ] **Step 2: Implement the types, media, copy (ES first, then humanizer, then EN and PT) and the `Product.astro` layout**

- [ ] **Step 3: Verify and commit**

Run: `npx tsc --noEmit -p . && npm run build && node scripts/check-site.mjs --rule R02,R05`
Expected: tsc clean; the 18 fiche pages exist; R05 PASS (only Anna mentions ANMAT). R02 may still fail on solution routes until Task 5; confirm only those remain. Open `/productos/captureu/` in `npm run preview` at 1366x768 and confirm the photo is large and no empty monitor column remains.

```bash
git add -A src && git commit -m "feat: fiches without monitor, add Capture.U + Blue Trident and Nexus Reports"
```

---

### Task 5: Solution pages and catalog cards

**Files:**
- Create: `src/views/Solution.astro`, `src/pages/soluciones/[id].astro`, `src/pages/en/solutions/[id].astro`, `src/pages/pt/solucoes/[id].astro`, `src/scripts/consult.ts`
- Modify: `src/scripts/main.ts` (call `initConsult()`), `src/components/Footer.astro` (links to both solution pages), `src/i18n/{es,en,pt}.ts`

**Interfaces:**
- Consumes: `solutionIds`, `solutionSlug`, `solutionPath`, `catalogIds`, `d.catalog`, `productPath`, `productSlugs`, `LeadForm` (variant `contact`).
- Produces in dictionaries: `solutions.pages: Record<SolutionId, { title: string; lead: string; stepsTitle: string; steps: [string, string][]; featuredTitle: string; featured: ProductSlug[]; moreTitle?: string }>`. `vestibular`: featured `['anna','thera']`, no grid. `motion`: featured `['captureu','nexus','reports']` and `moreTitle` for the grid. `steps` are the three moves "Asesoramiento", "Propuesta a medida", "Implementación y acompañamiento".
- Produces in `consult.ts`: `export function initConsult(): void`. On click of any `[data-consult]` element it sets `select[name="producto"]` inside `form[data-lead-form="contact"]` to the option whose `value` equals the element's `data-consult`, then lets the `#contacto` anchor scroll proceed. No match changes nothing and throws nothing.
- Route files: `getStaticPaths` returns `solutionIds.map(id => ({ params: { id: solutionSlug[lang][id] }, props: { id } }))` and renders `<Solution lang="es|en|pt" id={id} />`.
- `Solution.astro`: `Base` with `alternates = langs -> solutionPath(l, id)`; BreadcrumbList JSON-LD (home, solution); `<h1>` title and lead; steps list; featured products as large cards (photo from `productPhoto`, name, tagline, link to `productPath`); in `motion` only, a grid of small cards in this order: `markerless`, `polygon` (a product card linking to its fiche, no "Consultar"), `shogun`, `tracker`, `cameras`, `sync`, `sdk`; each catalog card shows `d.catalog[id].name`, `.text` and a "Consultar" link `href="#contacto" data-consult={name}`; closing `<section id="contacto">` with `LeadForm`. No `Stage`, no signals.

- [ ] **Step 1: Failing check**

Run: `node scripts/check-site.mjs --rule R02,R09,R10,R11`
Expected: FAIL (no solution pages).

- [ ] **Step 2: Implement routes, template, `consult.ts`, footer links, copy (ES, humanizer, EN, PT)**

- [ ] **Step 3: Verify and commit**

Run: `npx tsc --noEmit -p . && npm run build && node scripts/check-site.mjs --rule R02,R05,R09,R10,R11`
Expected: all PASS. In `npm run preview`, click "Consultar" on the "Cámaras" card and confirm the selector shows "Cámaras"; on `/en/solutions/motion/` confirm it shows the EN name.

```bash
git add -A src && git commit -m "feat: add vestibular and motion solution pages with catalog cards"
```

---

### Task 6: Home hero with the two twin line blocks

**Files:**
- Modify: `src/views/Home.astro` (frontmatter, hero and proof markup, `.split` and `.column` styles, mobile rules), `src/i18n/{es,en,pt}.ts` (`meta`, `hero`, `home.lines`, `proof`, `nav`), `src/data/media.ts` (`linePhoto`)

**Interfaces:**
- Consumes: `solutionPath`, `productPath`, `d.solutions.pages` (Task 5), `HeroTitle` (`prefix`, `lines`, `id`), `AnimatedContent`.
- Produces: `media.linePhoto: Record<SolutionId, Shot>` (vestibular `anna`, motion `vicon6`). Dictionary `home.lines: Record<SolutionId, { title: string; subtitle: string; photoAlt: string; chips: { label: string; to: ProductSlug | 'solution' }[]; cta: string }>`; chips: vestibular Anna, Thera; motion "Capture.U + Blue Trident", "Nexus", "+ todo el catálogo Vicon" (`to: 'solution'`). `hero`: `prefix` "Soluciones tecnológicas", `lines` rotating (ES proposal: "a la medida de su institución", "para el análisis vestibular", "para el análisis de movimiento", "con acompañamiento local"; finalize per spec 6.1), `lead` in 1 or 2 sentences (asesoramiento, software y equipos, instalación, capacitación, soporte, visitas), `primary` "Hablar con un especialista" to `#contacto`, `secondary` "Ver soluciones" to `#soluciones`. `meta.title` and `meta.description` use the solutions message.
- Markup contract (tests rely on it): `<div class="lines" id="soluciones">` containing exactly two `<article class="line" data-line="vestibular">` and `<article class="line" data-line="motion">`, same classes, each with a photo wrapper `<div class="line-photo" data-parallax>`, title, subtitle, chip links, and a "Ver la solución" link to `solutionPath`. The `.lines` wrapper is wrapped by one `<AnimatedContent client:load distance={32} duration={0.9} stagger={0}>` so both enter together. Order: vestibular left, motion right; on mobile stacked in the same order.
- Layout: hero is full width (no `.split`, no `Stage`, no `data-signal-section`). Text block, then the two blocks, side by side with equal width and equal height. Proof strip below: both logos inside the same fixed box (`width: 180px; height: 48px; object-fit: contain; object-position: left`).
- Delete `solutions.areas` and the old `solutions` area rendering from `Home.astro`; the twin blocks replace them.

- [ ] **Step 1: Failing check**

Run: `node scripts/check-site.mjs --rule R04,R06,R08`
Expected: FAIL.

- [ ] **Step 2: Implement the markup, styles and copy (ES, humanizer, EN, PT)**

- [ ] **Step 3: Verify and commit**

Run: `npx tsc --noEmit -p . && npm run build && node scripts/check-site.mjs --rule R04,R06,R07,R08`
Expected: PASS. Then run `npx astro preview --port 4321` and with the `playwright-cli` skill at viewport 1366x768 evaluate `[...document.querySelectorAll('.line')].map(e => e.getBoundingClientRect())`: both rects share the same `width` and `height`, and each `bottom <= window.innerHeight`. If not, tighten hero spacing and block height (photo left, text right inside each block) until true. Repeat at 390x844: blocks stacked, no horizontal scroll.

```bash
git add -A src && git commit -m "feat: full-width hero with twin solution blocks"
```

---

### Task 7: Home products stack, process and about copy

**Files:**
- Modify: `src/views/Home.astro` (`stackItems`, product list, process markup), `src/i18n/{es,en,pt}.ts` (`products`, `process`, `about`, `contact`), `src/data/media.ts` (`stack`)

**Interfaces:**
- Consumes: `stack` and `productPath` from Task 4, `solutionPath` from Task 2.
- Produces: `Home.astro` `slugs` for the stack and list is `['anna','captureu','thera','nexus']` (alternating lines); each item links to its fiche. Under the list one link per solution page (`solutions.pages[id].title`). `process.stages` has exactly three stages with rows from spec 6.4: "Antes de decidir" (Asesoramiento con un especialista, Relevamiento de su necesidad, Propuesta a medida, Demostración si la solicita), "Implementación" (Provisión de software y equipos, Instalación y configuración, Capacitación del equipo), "Después" (Soporte técnico local, Visitas y respuesta a consultas, Seguimiento, ampliaciones y renovaciones). The right-hand values are formal and short.

- [ ] **Step 1: Failing check**

Run: `node scripts/check-site.mjs --rule R13`
Expected: FAIL while old tuteo strings remain in `products` and `process`.

- [ ] **Step 2: Implement markup and copy (ES, humanizer, EN, PT)**

- [ ] **Step 3: Verify and commit**

Run: `npx tsc --noEmit -p . && npm run build && node scripts/check-site.mjs --rule R03,R05,R13`
Expected: PASS for R03 and R05. R13 passes except for `audience` strings (Task 8): list leftovers.

```bash
git add -A src && git commit -m "feat: solutions-oriented products, process and about copy"
```

---

### Task 8: Audience photos synced with the rotating word

**Files:**
- Create: `src/scripts/audience.ts`
- Modify: `src/components/react/AudienceTitle.jsx`, `src/views/Home.astro` (audience figure and rows), `src/data/media.ts`, `src/scripts/main.ts`, `src/i18n/{es,en,pt}.ts` (`audience`)

**Interfaces:**
- Produces: `media.audiencePhotos: Shot[]` (replaces `audiencePhoto`), ordered like `audience.words`: hospitales `anna`, universidades `vicon10`, alto rendimiento `vicon6`, consultorios `thera`. Document the chosen pairing with a short comment in `media.ts`. Dictionary `audience.photoAlts: string[]` (4, same order) replaces `photoAlt`.
- `AudienceTitle.jsx`: pass `onNext` to `RotatingText` so that on each change it runs `window.dispatchEvent(new CustomEvent('audience:change', { detail: index }))` where `index` is the position in `words`. Before wiring, read `RotatingText.jsx` and confirm what `onNext` receives and whether the initial word fires it; adapt, do not change what the visitor sees.
- Markup: `<figure class="audience-photo">` holds four `<img data-aud data-index={i}>` stacked with `position: absolute` in an `aspect-ratio: 1` box; the first has `data-active="true"`. CSS: inactive `opacity: 0`, active `opacity: 1`, `transition: opacity 0.6s var(--ease-out)`; under `prefers-reduced-motion: reduce` the transition is `none`.
- `audience.ts` exports `initAudience(): void`: listens for `audience:change` and moves `data-active` to the image with that index. Called from `main.ts`.
- Rows (`audience.groups`) updated with the new catalog: Capture.U for kinesiology in the clinic and for sport; Nexus + cameras for laboratories; Anna and Thera for ENT, neurology, speech and audiology, vestibular kinesiology. The `familyOf` dot rule in `Home.astro` still maps Anna and Thera to teal and everything else to navy.

- [ ] **Step 1: Failing check**

Run: `node scripts/check-site.mjs --rule R12,R13`
Expected: FAIL (one photo only).

- [ ] **Step 2: Implement**

- [ ] **Step 3: Verify and commit**

Run: `npx tsc --noEmit -p . && npm run build && node scripts/check-site.mjs --rule R12,R13`
Expected: PASS. In preview, watch the section for 10 seconds: the photo changes with each word and returns to the first. With the browser emulating `prefers-reduced-motion: reduce` it changes without fading.

```bash
git add -A src && git commit -m "feat: audience photo follows the rotating word"
```

---

### Task 9: Smooth scroll and scroll-linked motion

**Files:**
- Create: `src/scripts/scroll.ts`
- Modify: `package.json` (+ `package-lock.json`), `src/scripts/main.ts`, `src/styles/global.css`, `src/views/Home.astro` (`data-process-line`)

**Interfaces:**
- Produces: `export function initScroll(): void` in `scroll.ts`, called from `main.ts` after the other inits.
- Behaviour:
  - Install `lenis` (`npm install lenis`). Create `new Lenis({ anchors: { offset: -100 }, lerp: 0.1 })` only when `matchMedia('(prefers-reduced-motion: no-preference)').matches`. Check the `anchors` option against the installed version's docs (context7 `lenis`) and fall back to `lenis.scrollTo(target, { offset: -100 })` on anchor clicks if it does not exist. The offset must equal `--header-h` (84px) plus 16px.
  - Sync with GSAP: `lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add((t) => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0)`.
  - CSS: remove the `scroll-behavior: smooth` media block in `global.css` (lines 52-56) and add `html.lenis, html.lenis body { height: auto } .lenis.lenis-smooth { scroll-behavior: auto !important }` (Lenis's recommended rules). Keep `scroll-padding-top` for the no-Lenis case.
  - Header stays `position: sticky`; keyboard and screen-reader scroll stay native (Lenis does not hijack them).
  - Effects, all inside `gsap.matchMedia()` under `(prefers-reduced-motion: no-preference)`: (a) one ScrollTrigger on `.lines` moves both `[data-parallax] img` by the same `yPercent` range (-6 to 6, `scrub: 0.5`); (b) a `[data-process-line]` element in the `.slip` (a plain vertical bar, no gradient) scales from `scaleY: 0` to `1` with `scrub: 0.6`, `transform-origin: top`, ending when the "Después" stage is reached.
  - With JS off or reduced motion the bar is fully drawn and the images static.
- [ ] **Step 1: Define the failing behaviour check (Playwright via the `playwright-cli` skill, against `npx astro preview --port 4321`)**

With `reducedMotion: 'reduce'`: after load `document.documentElement.classList.contains('lenis')` is `false` and `getComputedStyle(document.querySelector('[data-process-line]')).transform` is `none` or identity. With default motion: `classList.contains('lenis')` is `true`. Run both now; the default-motion one FAILs.

- [ ] **Step 2: Implement**

- [ ] **Step 3: Hash arrival test**

Load `http://localhost:4321/#contacto` and `http://localhost:4321/productos/anna/` then click the nav "Contáctenos" (`/#contacto`): after 1.5 seconds `document.querySelector('#contacto').getBoundingClientRect().top` is between 84 and 130 and `window.scrollY > 0`. Also click "Cómo trabajamos" in the nav from the top of home and measure the same.

- [ ] **Step 4: Verify and commit**

Run: `npx tsc --noEmit -p . && npm run build && node scripts/check-site.mjs`
Expected: R01 to R13 PASS (R14 still FAIL until Task 10). Re-run steps 1 and 3 and confirm green. Confirm the sticky header still sticks while scrolling and the page has no horizontal scroll at 390px.

```bash
git add -A package.json package-lock.json src && git commit -m "feat: smooth scroll with Lenis and scroll-linked motion"
```

---

### Task 10: Remove the monitor orphans

**Files:**
- Delete: `src/components/react/Stage.jsx`, `src/components/react/Stage.css`, `src/i18n/stage.ts`, `src/scripts/signals.ts`
- Modify: `src/i18n/{es,en,pt}.ts` (remove `stage` and any `signal` key)

- [ ] **Step 1: Confirm nothing uses them**

Run: `grep -rnE "Stage|stageText|i18n/stage|scripts/signals|SignalId|\.signal\b" src --include=*.astro --include=*.ts --include=*.jsx`
Expected: only the files to be deleted and the unrelated `writeStage` in `CardSwap.jsx`. If anything else matches, fix that usage first.

- [ ] **Step 2: Delete and clean the dictionaries; verify**

Run: `npx tsc --noEmit -p . && npm run build && node scripts/check-site.mjs`
Expected: all 14 rules PASS.

- [ ] **Step 3: Commit**

```bash
git add -A src && git commit -m "refactor: remove signal monitor and its i18n and scripts"
```

---

### Task 11: Docs, missing-photo list and final verification

**Files:**
- Create: `docs/fotos-faltantes.md`
- Modify: `DESIGN.md`, `docs/surfaces/landing.md`, `docs/HANDOFF.md`

**Interfaces:**
- `docs/fotos-faltantes.md`: one table row per missing or provisional photo with columns `Dónde se usa | Qué debe mostrar | Foto provisoria | Prioridad`. Minimum rows: Capture.U (app on iPad; today `vicon7`, alta), Blue Trident (sensor on the body; today none or `vicon7`, alta), Nexus Reports (a report; today `polygon1`, media), Nexus Markerless and Vanguard, Shōgun, Tracker, cameras (Valkyrie, Vero, Viper), and each audience photo in `media.audiencePhotos` that does not fit its audience.

- [ ] **Step 1: Update `DESIGN.md`, `docs/surfaces/landing.md` and `docs/HANDOFF.md`**

Remove the monitor idea, `Stage` composition and signal list; describe the full-width hero with twin blocks, solution pages, Lenis plus scroll effects, `check-site.mjs` as the verification entry, the new routes, `regulatory` replacing `anmat`, the usted tone and the "no demo" rule. In `HANDOFF.md` update sections 5, 6, 7, 9, 12 and 13 to match.

- [ ] **Step 2: Full verification**

Run: `LC_ALL=C.UTF-8 grep -rnP "\x{2014}" src docs scripts *.md` (empty), `npx tsc --noEmit -p .`, `npm run build`, `node scripts/check-site.mjs` (all PASS). Then, against `npx astro preview --port 4321`:
1. 1366x768 and 390x844 on `/`, `/en/`, `/pt/`: first screen shows headline, both blocks fully (Task 6 measurement) and no horizontal scroll.
2. JavaScript disabled on `/`: every section readable, both blocks and the first audience photo visible, form visible.
3. Run the taste-skill inspector (HANDOFF section 12, adapted to macOS Chrome): `node .claude/skills/taste-skill/scripts/inspect.mjs http://localhost:4321/` and the same on one fiche and one solution page: no new FAIL versus the baseline in HANDOFF ("0 FAIL; accepted: no video, `font-not-dealt`, `hero-words`").
4. Visit `/productos/captureu/`, `/en/solutions/motion/` and `/pt/solucoes/movimento/` and confirm each language shows its own copy.

- [ ] **Step 3: Commit**

```bash
git add -A docs DESIGN.md && git commit -m "docs: update design docs for v3 and list missing photos"
```

---

## Self-Review

**Spec coverage:**
- 6.1 hero, twin blocks, proof logos: Task 6. 6.2 products stack: Task 7. 6.3 audience sync: Task 8. 6.4 process: Task 7. 6.5 nav, form, contact: Task 3 (nav "Contáctenos", reasons, selector, tone). 6.6 animations and scroll: Task 9 (hero entrance in Task 6). 6.7 solution pages, fiches, catalog, slugs in `ProductSlug`, `productSlugs`, `media.ts`, selector, sitemap and JSON-LD: Tasks 2, 4, 5. The `anmat` replacement and its removal from footer, about and trust strip: Task 2. 6.8 email and meta: Tasks 2 and 6. 6.9 photos list: Task 11. Orphan removal and doc updates: Tasks 10 and 11. 8.1 monitor in fiches: Task 4. 8.2 regulatory: Task 2.
- Confirmed by Santiago on 2026-11-11: (1) NecApp does installation and training for all products, NeuroEars included, so the NeuroEars brief's caution on "instalación y capacitación" does not apply; (2) vHIT is in the version of Anna they sell, so the fiche keeps the vHIT line.

**Type consistency:** `ProductSlug`, `CatalogId`, `SolutionId` are defined in Tasks 2 and 4 and used unchanged in Tasks 3 to 8. `solutionPath`, `solutionSlug`, `solutionIds` are produced in Task 2 and consumed in Tasks 5, 6, 7. `data-line`, `data-consult`, `data-aud`, `data-parallax` and `data-process-line` are defined in the task that creates them and in the check script rules R08, R10, R12.

**Proportion:** the plan is about three times the spec's length because the spec leaves interfaces to the builder; code bodies are omitted on purpose (signatures, markup contracts and test assertions only).
