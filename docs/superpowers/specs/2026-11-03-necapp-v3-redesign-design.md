# NecApp v3: rediseño por feedback del jefe

Fecha: 2026-11-03. Fuentes: conversación con Santiago (responsable comercial), `docs/HANDOFF.md`, `docs/09-contexto-llm-vicon.md`, `docs/neuroears-brief-web.md`, código actual en la rama `claude/jolly-goldberg-uwfys2`.

Leer antes `docs/HANDOFF.md`: sus reglas siguen vigentes (sin raya larga U+2014, no inventar datos, lenguaje regulatorio "asiste", usar las skills de `.claude/skills/`, cambiar siempre es/en/pt).

## 1. Intención

El jefe vio la v2 y le gustó la estética, pero no el mensaje ni la estructura. La web se le va a mandar a **cualquier persona que quiera conocer lo que ofrece NecApp**, sin contexto previo. En los primeros 5 segundos tiene que entender:

> NecApp es una empresa que brinda **soluciones tecnológicas según la necesidad del cliente**: lo asesora, le vende el software y el hardware si hace falta, lo instala, lo acompaña después de la instalación y va a ayudarlo cuando tiene dudas. Todo lo que el cliente necesite.

El protagonista es el acompañamiento. Los productos son el medio.

Ofrecen **dos servicios con el mismo peso**:
- **Análisis vestibular**: NeuroEars Anna (evaluación) y NeuroEars Thera (rehabilitación).
- **Análisis de movimiento y marcha**: Vicon, "para lo que necesites".

El proceso comercial real es: **asesoramiento con un especialista → entender la necesidad → propuesta a medida → recién ahí, si el cliente lo pide, una demo**. NecApp no "manda demos" de entrada.

## 2. Objetivos, no objetivos y anti objetivos

Objetivos
- Mensaje de empresa de soluciones a medida, no de catálogo.
- Las dos líneas de servicio, visibles juntas y con el mismo peso visual, sin que ninguna aparezca "primero".
- Todo el catálogo Vicon visible, con los productos recomendados destacados.
- Llamadas a la acción de contacto o asesoramiento, nunca "Solicitar demo".
- Mantener la estética actual (colores, tipografías, esquinas rectas) y las animaciones de React Bits, más las que sumen.
- Sumar un comportamiento de scroll cuidado.

No objetivos
- No cambiar la paleta, la tipografía ni el sistema visual de `DESIGN.md` salvo lo que implique sacar el monitor.
- No completar los pendientes del HANDOFF (WhatsApp, Web3Forms, dominio, FTP), excepto el email (ver 6.8).
- No hacer deploy.

Anti objetivos (sería un fracaso aunque funcione)
- Que el visitante lea el sitio como "software médico de NeuroEars" o como "sitio de Vicon".
- Que una línea se vea más importante que la otra en la home (por tamaño, orden o altura).
- Que haya un texto que afirme algo no respaldado por los briefs (sección 5).
- Que se rompan las animaciones que ya le gustaron al jefe.

## 3. Decisiones tomadas con Santiago

| Tema | Decisión |
|---|---|
| Gráficos de la derecha (`Stage`, monitor de señales) | Se sacan de la home. Le roban protagonismo al mensaje. |
| Primer pantallazo | Opción A del mockup: texto arriba (titular + bajada + 2 botones) y **dos bloques gemelos** debajo, uno por línea, mismo ancho y alto, cada uno con foto, título, subtítulo, chips de productos y link "Ver la solución". Visible sin scroll en una notebook (1366x768 como referencia). |
| Catálogo Vicon | Se muestran **todos** los productos. Destacados: **Capture.U + Blue Trident**, **Nexus + cámaras**, **Nexus Reports**. El resto en segundo nivel. |
| Dónde vive el catálogo | Opción A: la home muestra 2 productos por línea; cada línea tiene **su página de solución**. La de movimiento: 3 destacados arriba y el resto del catálogo en tarjetas chicas debajo. |
| Thera | Se recorta a lo que se ve en las capturas oficiales (`thera_en_1..5`): RV, ejercicios con seguimiento ocular, cuestionarios como el VADL, historial del paciente, VVS/HVS. Se saca lo que no se ve (por ejemplo "puntaje asistido por IA", edad). |
| Tono | **"Usted"** en toda la web. EN neutro profesional. PT: "você" en registro formal. |
| Fotos faltantes | Santiago ya pidió el kit a Vicon. Construir con fotos existentes como provisorias y entregar al final una lista de fotos faltantes (ver 6.9). |

## 4. Decisiones del diseñador (calls míos, revisables)

- Anna: se saca la edad mínima ("desde 5 años") y se agrega **autorización FDA 510(k) K243709** (confirmada en el brief de NeuroEars).
- El resto del catálogo Vicon **no lleva ficha propia**: tarjeta con nombre, 1 o 2 líneas y botón "Consultar" que lleva al formulario con el producto preseleccionado. Polygon conserva su ficha actual pero sin destacar.
- Fichas nuevas: **Capture.U + Blue Trident** (una sola ficha, se venden juntos) y **Nexus Reports**.
- La página de solución vestibular existe aunque sea corta, por simetría con la de movimiento.
- Orden de las líneas: en la home van lado a lado (izquierda vestibular, derecha movimiento, como en la v2). En teléfono se apilan; para no fijar un orden, se mantiene el mismo (no aleatorio: el orden aleatorio rompe el cacheo estático y confunde si el jefe lo muestra dos veces).
- Comportamiento de scroll: ver 6.6.

## 5. Restricciones de contenido

- Todo dato de producto sale de `docs/09-contexto-llm-vicon.md` (Vicon) y `docs/neuroears-brief-web.md` (NeuroEars), más lo que ya está en la web y es coherente con ellos. Lo que no está, no se escribe.
- Vicon: no prometer precisión ni resultados; Capture.U **no** es herramienta de diagnóstico clínico; Nexus Reports **no** es dispositivo médico. Sin precios, plazos, garantías locales ni stock.
- NeuroEars: "asiste", nunca "diagnostica" ni "trata". Lista completa de frases prohibidas en la sección 7 del brief de NeuroEars (no "informe en español", no "evaluación vertical", no "mide torsión", etc.).
- Los combos de la sección 6 del documento de Vicon son **internos**: no se publican como paquetes.
- No nombrar clientes (Hospital Italiano, Nike como cliente propio, etc.). Las referencias de Vicon (Nike, NASA) se pueden mencionar solo como "referencias de Vicon", y es opcional.
- Sin raya larga en ningún texto ni comentario.

## 6. Qué cambia, sección por sección

### 6.1 Home: hero
- Sacar `Stage` y el layout `.split` (dos columnas con el monitor sticky). El hero pasa a ancho completo.
- Titular con el componente actual `HeroTitle` (TextType): parte fija "Soluciones tecnológicas" + segunda línea que rota. Propuesta de líneas: "a la medida de su institución", "para el análisis vestibular", "para el análisis de movimiento", "con acompañamiento local". El texto final lo pule el builder respetando el mensaje de la sección 1.
- Bajada (1 o 2 frases): asesoramiento, sistema completo (software y equipos), instalación, capacitación, soporte y visitas después.
- Botones: primario **"Hablar con un especialista"** (lleva a `#contacto`), secundario "Ver soluciones" (`#soluciones`).
- Debajo, los **dos bloques gemelos** (sección 3). Chips: vestibular "Anna" y "Thera"; movimiento "Capture.U + Blue Trident", "Nexus" y "+ todo el catálogo Vicon".
- La franja "Distribuidores oficiales" (logos Vicon y NeuroEars) se mantiene debajo, con los dos logos del mismo tamaño visual.

### 6.2 Home: "Nuestros productos" (CardSwap)
Se mantiene la pila de tarjetas. Ítems, **alternando líneas**: Anna, Capture.U + Blue Trident, Thera, Nexus. La lista de texto al lado lleva los mismos 4 y un link a cada página de solución. Texto de la sección reescrito con el mensaje de soluciones.

### 6.3 Home: "Para quién"
- El título rotativo (`AudienceTitle` / RotatingText) se mantiene.
- **La foto de la derecha cambia en sincronía con la palabra que rota** (hospitales, universidades, alto rendimiento, consultorios): crossfade suave. Fotos provisorias del kit actual; el builder elige la más adecuada para cada público y la documenta en `media.ts`. Con `prefers-reduced-motion`, la foto cambia sin transición.
- Las filas de cada grupo se actualizan con el catálogo nuevo (por ejemplo, Capture.U para kinesiología en consultorio y para deporte; Nexus + cámaras para laboratorios; Anna y Thera para ORL, neurología, fonoaudiología y kinesiología vestibular).

### 6.4 Home: "Cómo trabajamos"
Texto más formal, en "usted". Tres etapas:
1. **Antes de decidir**: Asesoramiento con un especialista · Relevamiento de su necesidad · Propuesta a medida · Demostración, si la solicita.
2. **Implementación**: Provisión de software y equipos · Instalación y configuración · Capacitación del equipo.
3. **Después**: Soporte técnico local · Visitas y respuesta a consultas · Seguimiento, ampliaciones y renovaciones.

Se mantiene el formato de "slip" (filas con línea de puntos y valor a la derecha). Los valores de la derecha se reescriben formales.

### 6.5 Botones, formulario y contacto
- Nav: "Solicitar demo" → **"Contáctenos"**.
- Título de contacto: "Solicita una demo" → algo como **"Hable con un especialista"**; texto: cuéntenos qué necesita evaluar, rehabilitar o medir y le armamos una propuesta.
- Formulario: el selector "¿Qué necesita?" pasa a **Asesoramiento / Una propuesta o cotización / El folleto**. Se saca "Una demo". "Producto de interés" incluye los productos nuevos y "Todavía no lo sé".
- "Pedir cotización" en las fichas se mantiene.
- Todos los textos de botones y del formulario, en los 3 idiomas.

### 6.6 Animaciones y comportamiento de scroll
- Se conservan: TextType (hero), CardSwap, RotatingText, ScrollReveal (Nosotros), AnimatedContent (entradas).
- Nuevo: **scroll suave** de toda la página (por ejemplo Lenis integrado con ScrollTrigger, o ScrollSmoother de GSAP). La elección la hace el builder; requisitos: no rompe `position: sticky` del header, las anclas del nav llegan con scroll suave y compensan la altura del header, se desactiva con `prefers-reduced-motion`, sin efecto en teclado/lector de pantalla.
- Nuevo: animaciones ligadas al scroll donde sumen, por ejemplo: los dos bloques gemelos entran juntos (nunca uno antes que otro); la línea de etapas de "Cómo trabajamos" se dibuja con el scroll (scrub); leve parallax en las fotos de los bloques. El builder usa las skills `animate`, `gsap-scrolltrigger` y `emil-design-eng` para decidir; cualquier animación nueva respeta reduced motion.
- Prohibido: animaciones que hagan aparecer una línea de servicio antes que la otra.

### 6.7 Páginas nuevas y fichas
Rutas nuevas (las 3 lenguas, generadas como las fichas actuales):
- `/soluciones/vestibular/`, `/soluciones/movimiento/`
- `/en/solutions/vestibular/`, `/en/solutions/motion/`
- `/pt/solucoes/vestibular/`, `/pt/solucoes/movimento/`

**Página de solución** (plantilla única, `views/Solution.astro`): título, bajada, cómo encara NecApp esa necesidad (asesoramiento, propuesta, implementación), productos destacados (tarjetas grandes con foto y link a la ficha) y, en movimiento, la grilla del resto del catálogo. Cierra con el bloque de contacto.

Catálogo de segundo nivel (tarjeta chica, texto de la sección 4 y 5 del documento de Vicon): Nexus Markerless, Polygon (con link a su ficha), Shōgun, Tracker, cámaras (Valkyrie, Vero, Vanguard, Viper), sincronización y accesorios (Lock Lab, Beacon, marcadores), DataStream SDK y plugins.

Fichas (`views/Product.astro`):
- Nuevas: `captureu` (Capture.U + Blue Trident) y `reports` (Nexus Reports). Contenido del documento de Vicon (4.1, 5.1, 4.4).
- Nexus: actualizar con el documento de Vicon (modelos, integraciones, Windows, mención de Markerless y de Reports).
- Anna: sección 4 del brief de NeuroEars; sin edad; con FDA 510(k).
- Thera: recortada (sección 3).
- Polygon: queda igual.
- Las fichas hoy también muestran el monitor `Stage` a la derecha: **ver pregunta abierta 8.1**.
- Agregar los slugs nuevos a `ProductSlug`, `productSlugs`, `anmat`, `media.ts`, el selector del formulario y el sitemap/JSON-LD.

### 6.8 Datos
- `site.email` en `src/config.ts` pasa a **comercial@necapp.com.ar** (confirmado en el brief de NeuroEars).
- Meta título y descripción de la home con el mensaje de soluciones.

### 6.9 Entregable extra: lista de fotos faltantes
Archivo `docs/fotos-faltantes.md`: una fila por foto que falta o es provisoria, con: dónde se usa, qué tiene que mostrar, qué foto provisoria está puesta y prioridad. Como mínimo: Capture.U (app en iPad), Blue Trident (sensor puesto en el cuerpo), Nexus Reports (captura de un informe), Nexus Markerless / Vanguard, Shōgun, Tracker, cámaras (Valkyrie, Vero, Viper), y las fotos de "Para quién" que no encajen bien con el público.

## 7. Qué queda para el builder

- Copy final dentro de las reglas (sección 5 y tono "usted"); pasar los textos por la skill `humanizer`.
- Elección de librería de scroll suave y detalle de cada animación nueva.
- Qué foto provisoria va en cada lugar.
- Estructura interna de los componentes nuevos.
- Eliminar los huérfanos que deja sacar el monitor (`Stage.jsx`, `Stage.css`, `i18n/stage.ts`, `scripts/signals.ts`, claves `stage` y `signal` en i18n) **solo si** ya no los usa nada después de resolver 8.1.
- Actualizar `DESIGN.md`, `docs/surfaces/landing.md` y `docs/HANDOFF.md` para que reflejen la v3 (sin monitor).

Verificación mínima: `npm run build` sin errores; las 3 lenguas con las mismas secciones; grep de U+2014 vacío; grep de "demo" en botones y CTAs vacío (solo puede aparecer como último paso del proceso); revisión en navegador del primer pantallazo a 1366x768 y en teléfono; inspector de taste-skill sin FAIL nuevos.

## 8. Preguntas abiertas

### Resueltas tras la revisión del builder (calls del diseñador)
- **Catálogo de segundo nivel:** cada tarjeta es una **categoría**, no un producto con ficha. Tarjetas: Nexus Markerless, Polygon, Shōgun, Tracker, Cámaras (una sola tarjeta que nombra Valkyrie, Vero, Vanguard y Viper), Sincronización y accesorios, DataStream SDK y plugins. Se modelan aparte de `ProductSlug` (por ejemplo `CatalogId`). El selector "Producto de interés" del formulario lista las fichas + estas categorías + "Todavía no lo sé".
- **Links de productos en la home:** cada producto (chip, tarjeta de CardSwap, ítem de lista) va a **su ficha**. El link "Ver la solución" de cada bloque gemelo va a la página de solución.
- **Tono en EN y PT:** no hay copy que conservar; se reescribe todo con el registro formal definido en la sección 3.
- **Foto de Capture.U + Blue Trident:** confirmado que `Necapp/` no tiene ninguna foto de Capture.U ni de Blue Trident. Provisoria: `vicon7` (análisis de movimiento con tableta). Va a `docs/fotos-faltantes.md` con prioridad alta.

### Decididas con Santiago
- **8.1 Monitor en las fichas:** se saca también de todas las fichas. En su lugar, la foto o galería del producto en grande. Con eso `Stage.jsx`, `Stage.css`, `i18n/stage.ts`, `scripts/signals.ts` y las claves `stage`/`signal` quedan huérfanos y se borran.
- **8.2 Regulatorio:**
  - Anna: "Autorización FDA 510(k) K243709 · Registrado en ANMAT" (ficha y JSON-LD).
  - Thera, Nexus, Polygon, Capture.U + Blue Trident, Nexus Reports y el catálogo: **sin mención de registro** hasta que Santiago lo confirme con número. `anmat` en `config.ts` se reemplaza por un dato que permita "sin registro que mostrar" por producto.
  - Se quitan las afirmaciones generales: footer ("Todos los productos cuentan con registro ANMAT"), `about.paragraphs` ("cada producto cuenta con registro ANMAT") y la franja de confianza ("Registro ANMAT" como ítem general), en los 3 idiomas.
