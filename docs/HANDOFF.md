# NecApp landing: guía de traspaso para otro LLM

Este documento resume todo lo necesario para seguir trabajando en el sitio de NecApp sin repetir decisiones ya tomadas. Leelo completo antes de tocar código.

## 1. Reglas del usuario (obligatorias)

- **Prohibido el carácter de raya larga** (U+2014) en cualquier texto, código, comentario, commit o documento. Usar dos puntos, comas o paréntesis. Verificar con `LC_ALL=C.UTF-8 grep -rnP "\x{2014}" src docs scripts *.md` antes de cada commit.
- El usuario habla **español rioplatense** (voseo). Responderle en español.
- Antes de diseñar o animar, el usuario pidió **usar las skills instaladas** en `.claude/skills/` (ver sección 11).
- No inventar datos: clientes, testimonios, cifras, certificaciones, precios. Lo que falta va como placeholder marcado `PENDIENTE` o se omite.
- Lenguaje regulatorio: los productos NeuroEars **asisten** al profesional. Nunca escribir que "diagnostican", "curan" o "tratan".

## 2. El negocio

- **NecApp** es **distribuidor oficial** (con licencia de venta) de software médico en Latinoamérica. Es una empresa de **Necod Argentina SRL**.
- Productos actuales (van a sumar más, así que el mensaje general no debe atarse a estos):
  - **Vicon Nexus**: captura y procesamiento de movimiento 3D (cámaras Vicon, plataformas de fuerza, EMG, video; modelos Plug-in Gait y CGM2). Análisis clínico de marcha, biomecánica, deporte, ergonomía.
  - **Vicon Polygon**: informes clínicos de marcha a partir de datos de Nexus.
  - **NeuroEars Anna**: software médico Clase II de evaluación vestibular con visor VR (HMD) con cámara ocular. Pruebas basales, posicionales, oculomotoras, VVS/HVS, calórica, agudeza visual dinámica y vHIT (prueba de impulso cefálico; confirmado que está en la versión que venden).
  - **NeuroEars Thera**: rehabilitación vestibular con visor VR, ejercicios de estabilidad de la mirada verificados por seguimiento ocular, cuestionarios DHI, VADL y V-Screen 9 con puntaje asistido por IA. Herramienta complementaria, no diagnostica.
- Relato: **Anna evalúa, Thera rehabilita; Vicon mide el movimiento.**
- El registro regulatorio (FDA 510(k) y ANMAT) se declara solo en la ficha de Anna; el resto del sitio no lo menciona.
- Ventas reales: Anna al Hospital Italiano, Thera a un profesional particular. **Sin autorización para nombrarlos**: usar "Ya en uso en hospitales de referencia de Buenos Aires" hasta que la haya.
- Posicionamiento: socio local "llave en mano" (instalación, capacitación, soporte en el idioma del cliente). Sin confirmar: si venden hardware, modelo de licencia, modalidad de demo. No afirmarlos.

Más detalle: `PRODUCT.md` y `docs/brief-landing.md` (resultado de la entrevista inicial con el usuario).

## 3. Público, idiomas y conversión

- Público (los cuatro): hospitales y centros de rehabilitación, universidades e investigación, deporte y alto rendimiento, profesionales independientes.
- Idiomas: **español neutro tratando de usted** (principal, sin prefijo de URL), **inglés** (`/en/`) y **portugués** (`/pt/`). Adaptar, no traducir literal.
- Acciones, en este orden de prioridad: Hablar con un especialista / Contáctenos (principal; no hay "demo" como CTA), WhatsApp flotante, Pedir cotización o Consultar (con el producto preseleccionado), Descargar folleto (a cambio del email).

## 4. Stack y comandos

| Pieza | Versión |
|---|---|
| Astro | 5.18 (salida estática, i18n nativo) |
| @astrojs/react | **4.x** (la 7.x no funciona con Astro 5: rompe el render con "React is not defined") |
| React / React DOM | 18.3 |
| GSAP (+ ScrollTrigger) | 3.15 |
| motion | 14.6 (lo usa RotatingText) |
| @astrojs/sitemap | 3.7 |
| Fuentes | @fontsource-variable/inter-tight y /inter 5.3.0 (servidas localmente) |

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/
npm run preview  # sirve dist/
```

`tsconfig.json` tiene `"jsx": "react-jsx"` y `"jsxImportSource": "react"`; sin eso falla el build de los .jsx.

## 5. Estructura

```
src/
  config.ts              WhatsApp, email, clave Web3Forms, GA4, píxeles, `regulatory` (registro por producto, solo Anna), catálogo (`catalogIds`), datos de Necod (casi todo PENDIENTE)
  i18n/es.ts en.ts pt.ts Todos los textos. en/pt tipan contra es (type Dict). Cambiar los 3 siempre.
  i18n/index.ts          langs, rutas (homePath, productPath, solutionPath), solutionIds, productSlugs, htmlLang
  data/media.ts          Qué imagen va en cada lugar (fotos, galerías, pila, logos, audiencePhotos, linePhoto)
  data/clientes.ts       Testimonios: vacío; la sección no se muestra mientras esté vacío
  layouts/Base.astro     <head> (SEO, hreflang, OG, JSON-LD), header, footer, WhatsApp flotante, aviso de cookies
  views/Home.astro       La home (se usa desde las 3 páginas de idioma)
  views/Solution.astro   Página de solución (vestibular, movimiento) con su catálogo
  views/Product.astro    Ficha de producto (se usa desde las 3 rutas [slug])
  pages/                 index, en/index, pt/index, productos|en/products|pt/produtos/[slug], soluciones|en/solutions|pt/solucoes/[id], 404
  components/            Header, Footer, LeadForm (Astro)
  components/react/      Componentes React Bits y sus envoltorios (sin monitor ni Stage)
  scripts/scroll.ts      Lenis + GSAP ScrollTrigger: parallax de fotos y barra de proceso
  scripts/audience.ts    Foto activa de "Para quién" sincronizada con la palabra rotativa
  scripts/consult.ts     "Consultar" del catálogo preselecciona el producto en el formulario
  scripts/forms.ts       Validación y envío a Web3Forms, eventos GA4
  scripts/consent.ts     Banner de cookies; GA4 solo carga si se acepta
  scripts/main.ts        Inicializa forms, consent, scroll, audience, consult y el menú del teléfono
  styles/global.css      Tokens de color y tipografía, botones, utilidades
scripts/check-site.mjs   Verificación del sitio (reglas R01 a R14 sobre dist/ y src/)
public/
  brand/                 Logos NecApp (webp), logos Vicon (svg blanco y azul), og.png, favicon
  img/                   Fotos y capturas optimizadas (ver sección 8)
  .htaccess              404, caché y cabeceras para el hosting Apache de DonWeb
Necapp/                  Originales que subió el usuario (no se sirven)
docs/brand/              Logo original y PNG maestros
docs/fotos-faltantes.md  Fotos que faltan o son provisorias
```

Rutas generadas: `/`, `/en/`, `/pt/`; soluciones `/soluciones/{vestibular,movimiento}/`, `/en/solutions/{vestibular,motion}/`, `/pt/solucoes/{vestibular,movimento}/`; fichas `/productos|/en/products|/pt/produtos` + `anna|thera|captureu|nexus|reports|polygon`. Las anclas de la home son iguales en todos los idiomas: `#soluciones`, `#para-quien`, `#como-trabajamos`, `#nosotros`, `#contacto`.

## 6. Diseño (no cambiar sin pedirlo)

Fuente de verdad: `DESIGN.md` y `docs/surfaces/landing.md`.

- **Colores del logo**: azul marino `#032A5F` (tinta, secciones oscuras) y turquesa `#039E8A` (acción principal). Papel `#F3F6F8`, escalón de tono `#E4EBF1`, turquesa para links sobre papel `#00705F`, turquesa claro sobre azul `#4CC9B4`. Sobre el turquesa de marca el texto va en `#021E45`, nunca blanco (no llega a AA).
- **Tipografía**: Inter Tight (títulos, 600, tracking -0.025 a -0.03em) e Inter (texto, 16 a 17px). Escala en `global.css`: 14-15 / 16-17 / 18-21 / 22-30 / 32-52 / 34-64 px. Reemplazó a Lexend + Literata en la segunda ronda de feedback.
- **Composición v3 (segunda ronda)**: **hero dividido** del alto de la pantalla: titular rotativo, frase y un solo botón ("Hablar con un especialista"; se quitó "Ver soluciones") a la izquierda; foto grande a la derecha que alterna movimiento y vestibular sincronizada con la línea del titular (`heroShots` en `media.ts`, `scripts/hero.ts`). Debajo, sección `#soluciones` con los **dos bloques gemelos** (análisis vestibular, análisis de movimiento y marcha), cada uno con foto, título, frase, chips de productos y "Ver la solución" (movimiento destaca Nexus y Capture.U y cierra con el chip paraguas "Todo el catálogo Vicon"). Después logos de fabricantes, "Nuestros productos" (lista de los 4 principales más "Todo el catálogo Vicon"; la pila animada tiene los 12 productos, sin bloque de catálogo aparte), "Para quién", "Cómo trabajamos", Nosotros y Contacto. Se eliminó el monitor fijo, `Stage` y la lista de señales.
- **Páginas de solución** (`Solution.astro`): una por línea, con el catálogo de Vicon y botones "Consultar". En movimiento, solo Capture.U y Nexus son tarjetas grandes; Nexus Reports y Polygon viven en la grilla del catálogo con enlace a su ficha.
- **Tono**: español de **usted** ("Contáctenos"). Sin "demo" como CTA: la demostración aparece solo como último paso de "Cómo trabajamos" ("Demostración, si la solicita").
- **Registro regulatorio**: `regulatory` en `config.ts` reemplazó a `anmat`; solo la ficha de Anna lo muestra (FDA 510(k) K243709 y ANMAT).
- Esquinas rectas, sin degradados, sin sombras en reposo (salvo elementos flotantes), sin etiquetas pequeñas sobre los títulos, sin numeración 01/02/03.
- Las fotos de Vicon se muestran en **duotono azul a turquesa claro** (generadas desde los originales naranjas). El usuario no lo pidió explícitamente; si quiere el naranja original, regenerarlas desde `Necapp/`.

## 7. Animaciones

Feedback del usuario: no le gustaron las animaciones anteriores de la columna izquierda (se eliminaron) y el monitor ya no existe. Pidió usar estos componentes de **React Bits** (código provisto por el usuario, en `src/components/react/`):

| Componente | Dónde | Envoltorio |
|---|---|---|
| TextType | Título del hero: prefijo fijo + segunda línea que se escribe y rota | `HeroTitle.jsx` |
| CardSwap | Pila de productos: tarjetas con capturas reales | `ProductStack.jsx` |
| RotatingText | Título de "Para quién" (emite `audience:change`, que cambia la foto) | `AudienceTitle.jsx` |
| ScrollReveal | Primer párrafo de "Quiénes somos" | `RevealText.jsx` |
| AnimatedContent | Entrada de bloques (32px, 0.9s, escalonado 80ms); se repite siempre: sale al dejar de verse y vuelve a entrar | se usa directo desde Astro |

Scroll (`src/scripts/scroll.ts`): **Lenis** (scroll suave, offset de anclas -100) más **GSAP ScrollTrigger**: parallax de las fotos `[data-parallax] img` (`yPercent` de -6 a 6) y barra `[data-process-line]` de "Cómo trabajamos". Solo con `prefers-reduced-motion: no-preference`. Acoplamiento: en `Home.astro` la imagen de `.line-photo` está agrandada 7% arriba y abajo (alto 114%), lo que exige `|yPercent| <= 6.14`; si se cambia un valor, cambiar el otro.

Modificaciones hechas al código original de React Bits (mantenerlas):

- El documento de Google Docs del usuario rompió algunos template strings (`${...}` sin llaves). Se corrigieron en CardSwap (key y transform) y ScrollReveal (translateY).
- **CardSwap**: se quitó `@hugeicons`, se agregó el tema `necapp` (tarjetas azul marino) y la prop `ariaLabel`.
- **ScrollReveal**: prop `as` (default `h2`); se usa como `p`.
- **AnimatedContent**: ya no pone `visibility: hidden` inline (el contenido sería invisible sin JavaScript). Usa `data-ac` y la regla `.js [data-ac] { visibility: hidden }` de `global.css`; la clase `js` la agrega un script inline en `Base.astro`. Además, como Astro envuelve los hijos de una isla en `<astro-slot>`, anima los hijos reales de ese elemento. `once` es `false` por defecto: el ScrollTrigger revierte la entrada al salir (`onLeave`, `onLeaveBack`, con `end: 'bottom 10%'`) y la vuelve a reproducir al entrar (`onEnter`, `onEnterBack`).
- Desde Astro, a un componente React se le pasa `className`, no `class`.
- Los componentes que parten texto (ScrollReveal) necesitan recibir un string: por eso existen los envoltorios con prop `text`.
- El lint de taste-skill marca degradados, sombras y violeta dentro del código de React Bits: son opciones que no se usan o se sobrescriben. No "arreglar" el código de terceros sin motivo.

## 8. Imágenes (kit de los fabricantes)

Asignación en `src/data/media.ts`; originales en `Necapp/`; optimizadas a webp en `public/img/`.

- `anna.webp`, `thera.webp`: foto de producto con paciente (se les recortó arriba la franja con el logo).
- `anna_en_1..5`, `thera_en_1..5`: capturas reales del software. Sus leyendas están en `i18n` (`product.pages[slug].gallery`, mismo orden).
- `vicon1, 4, 6, 7, 8, 10, 11`: fotos Vicon en duotono. `vicon2` (cámara Valkyrie) y `vicon3` (render de hardware, sin uso) sin tocar. `polygon1`: captura de Polygon.
- Fotos que faltan o son provisorias (Capture.U, Blue Trident, Nexus Reports, catálogo, selector de audiencia): `docs/fotos-faltantes.md`.
- Logos: `brand/vicon-navy.svg`, `brand/vicon-white.svg`, `img/neuroears.webp`, `img/neuroearsannalogo.webp`, `img/neurearstheralogo.webp`.
- El logo de NecApp es raster (pendiente de vectorizar). `logo-mark` es la versión sin el slogan; `logo-light` es la versión clara para fondos azul marino.

## 9. Formularios, analítica y SEO

- Formularios (`LeadForm.astro`, variantes `contact`, `quote`, `brochure`) envían por POST/JSON a **Web3Forms**. Mientras `web3formsKey` sea `PENDIENTE`, muestran un aviso para escribir por WhatsApp o email. Honeypot `botcheck`.
- GA4: solo con consentimiento. Eventos `generate_lead` (formulario enviado) y `contact_whatsapp`. Píxeles de Meta y LinkedIn preparados pero vacíos.
- Selector de producto del formulario: incluye los productos y las líneas del catálogo (mismos valores que usa `consult.ts`); el motivo de contacto se elige con `reasons` (asesoramiento, propuesta o cotización, folleto).
- SEO: un H1 por página, canonical, hreflang (es, en, pt-BR, x-default) en home, fichas y páginas de solución, sitemap con todas las rutas, JSON-LD Organization, SoftwareApplication y BreadcrumbList, meta descripciones de 160 caracteres o menos, `og.png` 1200x630. El `site` en `astro.config.mjs` es `https://necapp.com.ar` (dominio aún no comprado).

## 10. Publicación

- **Repo**: `wein11/NecApp`. Rama de trabajo y por defecto: `claude/jolly-goldberg-uwfys2` (no hay `main` todavía).
- **Revisión**: Vercel importando el repo (detecta Astro solo). Se le explicó al usuario cómo hacerlo; no confirmó si ya lo hizo.
- **Producción**: hosting de **DonWeb** (donde tienen sus otros sitios). Workflow `.github/workflows/deploy-donweb.yml`: build y subida de `dist/` por FTPS con `SamKirkland/FTP-Deploy-Action`, en push a `main`. Necesita los secrets `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`, `FTP_SERVER_DIR`; sin ellos compila pero no publica. Nunca pedir credenciales por chat.

## 11. Skills instaladas (`.claude/skills/`)

claude-webkit (frontend-design, ui-ux-pro-max, apple-design, emil-design-eng, web-design-guidelines, building-components, shadcn-ui, animate, animation-vocabulary, improve-animations, review-animations, find-animation-opportunities, prototype, seo-audit, vercel-deploy, vercel-react-best-practices, playwright-cli, chrome-bridge-automation, deep-research, humanizer, web-reader), impeccable, taste-skill, gsap-* (core, timeline, scrolltrigger, react, frameworks, plugins, utils, performance) y grill-me.

- `grill-me`, `review-animations` y `prototype` tienen `disable-model-invocation`: solo los puede lanzar el usuario con `/nombre`.
- **taste-skill**: dirección elegida "split-stage" (semilla 1305817764). Su `direction.json` quedó con otra tipografía en el sorteo: el aviso `font-not-dealt` es esperado (primero Lexend + Literata, después Inter Tight + Inter por pedido del usuario, documentado en `docs/surfaces/landing.md`).
- **impeccable**: `PRODUCT.md` y `DESIGN.md` existen; el sorteo de dirección corrió sin red (sin desafiantes).

## 12. Cómo verificar

- **Entrada principal**: `npx tsc --noEmit -p . && npm run build && node scripts/check-site.mjs`. Las reglas R01 a R14 (raya larga, rutas, sin "demo", sin monitor, regulatorio, secciones iguales en los 3 idiomas, email, bloques gemelos, sitemap, consultar, hreflang, audiencia, usted, archivos borrados) deben dar PASS.
- Navegador: `npm run build && npx astro preview --port 4322` (si el 4321 lo ocupa el servidor de desarrollo, el preview toma otro puerto: mirar la salida). Con Playwright (Python o Node, Chromium instalado en `~/Library/Caches/ms-playwright`) medir en 1366x768, 1440x900 y 390x844: sin scroll horizontal, el hero entra entero en la primera pantalla de escritorio, el alto del titular no cambia al rotar (390px), la pila tiene los 12 productos, las entradas se repiten al bajar y volver a subir, bordes del parallax cubiertos, anclas debajo del encabezado (84px), foto de audiencia sincronizada, y con JavaScript desactivado todo legible.
- Inspector de taste-skill (tarda más de 2 minutos por página): `node .claude/skills/taste-skill/scripts/inspect.mjs http://localhost:4322/`. Baseline previo a v3: 0 FAIL con avisos aceptados (sin video, `font-not-dealt`, `hero-words`). Estado tras la ronda final de v3: ficha de Anna 0 FAIL; `/soluciones/movimiento/` 0 FAIL; home 1 FAIL, `headline-lines` del hero a 390px (3 líneas), que es una **excepción aceptada**: "para el análisis de movimiento" no entra en 358px a tamaño display y bajar el tamaño empeoraría la jerarquía; `/soluciones/vestibular/` 1 FAIL, `few-pictures` (solo 3 fotos), pendiente de las fotos que faltan (sección 13). Los FAIL anteriores de `edge-text`, `still-page` y `body-size` quedaron resueltos.
- Detector de impeccable: `.claude/skills/impeccable/scripts/impeccable detect --json src`.
- La red del entorno en la nube bloqueaba vicon.com y neuroears.co.kr; la búsqueda de imágenes de taste-skill (`assets.mjs`) no tenía salida.

## 13. Pendientes

Del usuario (bloquean la publicación):
- Número de WhatsApp y email comercial (`src/config.ts`).
- Clave de Web3Forms (`src/config.ts`).
- Dominio (comprar en DonWeb; recomendado necapp.com.ar y necapp.com) y actualizar `astro.config.mjs` y `public/robots.txt`.
- Secrets de FTP en GitHub.

Del usuario (no bloquean):
- Logo vectorizado (SVG).
- Número de registro ANMAT de Anna (`regulatory.anna` en `src/config.ts`; hoy solo `anmat: true` y FDA 510(k) K243709).
- Datos de Necod: actividad, año, ciudad (`company` en `src/config.ts`).
- Folletos PDF (hoy el formulario de folleto promete enviarlo por email).
- ID de GA4.
- Autorizaciones para testimonios (`src/data/clientes.ts`).
- Confirmar: "PC con Windows" en Polygon, alcance real de "Cómo trabajamos", y si prefiere las fotos de Vicon en naranja original. (Confirmado el 2026-11-11: NecApp instala y capacita todos los productos, NeuroEars incluido; vHIT está en la versión de Anna que venden.)
- Fotos faltantes o provisorias: ver `docs/fotos-faltantes.md`.

Técnicos sugeridos:
- La isla de RotatingText pesa unos 160 KB por `motion`; si importa el peso, reescribirla con GSAP.
- No hay video en el sitio; si el kit trae uno, sumarlo como loop silencioso.

## 14. Historial de decisiones

1. Entrevista inicial (grill-me) con el usuario: todo lo de las secciones 2 y 3.
2. Primera versión en Astro puro con ilustraciones propias de interfaz.
3. Feedback: "se siente rara" por **falta de fotos**; no le gustaron las animaciones de la izquierda; sí las del monitor. Pidió React y los componentes de React Bits.
4. Versión 2: Astro + islas React, componentes React Bits, imágenes reales del kit, monitor fijo con señales.
5. Versión 3 (actual): rediseño a distribuidor: héroe a todo el ancho con dos bloques gemelos, páginas de solución, catálogo Vicon con "Consultar", tono de usted, `regulatory` en lugar de `anmat`, Lenis y efectos de scroll, sin monitor ni Stage. Verificación con `scripts/check-site.mjs`.
