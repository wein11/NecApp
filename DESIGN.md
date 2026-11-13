# NecApp: sistema visual

Documenta el mundo visual construido para la landing (ver `docs/surfaces/landing.md` para la dirección).

## Idea

Un sitio de distribuidor: dos líneas de servicio (análisis vestibular, análisis de movimiento y marcha) presentadas en paridad, con foto real, y un camino claro hacia hablar con un especialista. El pulso de la "A" del logo sigue siendo la marca, pero ya no hay monitor ni señal animada: el protagonismo es de las fotos y de los textos.

## Color

| Token | Valor | Uso |
|---|---|---|
| `--navy` | `#032A5F` | Tinta principal, secciones oscuras, botones secundarios activos |
| `--navy-deep` | `#021E45` | Texto sobre turquesa, fondo de las fotos mientras cargan |
| `--navy-2` | `#0B3A75` | Escalón de tono sobre azul marino |
| `--teal` | `#039E8A` | Acción principal, bandas normativas, selección |
| `--teal-ink` | `#00705F` | Links y textos turquesa sobre papel (contraste AA) |
| `--teal-light` | `#4CC9B4` | Trazos y textos turquesa sobre azul marino |
| `--paper` | `#F3F6F8` | Fondo |
| `--paper-2` | `#E4EBF1` | Escalón de tono: celdas, listas, contacto |
| `--ink-soft` | `#3B5679` | Texto secundario sobre papel |
| `--on-navy-soft` | `#B9C8DC` | Texto secundario sobre azul marino |

Reglas: un fondo, una tinta, un acento. El turquesa de marca nunca lleva texto blanco encima (no llega a AA); lleva `--navy-deep`.

## Tipografía

- Display: **Lexend** (variable, 500 a 600), tracking -0.02 a -0.04em. Elegida por su parentesco geométrico con el logotipo.
- Texto: **Literata** (variable, 400 y 600), interlineado 1.6. Serif de lectura con aire de publicación clínica.
- Escala: `--step-small` 15px, `--step-body` 20px, `--step-lead` 24px, `--step-sub` 32px, `--step-head` 52px, `--step-display` 56px (88px en el nombre de producto).
- Fuentes servidas desde el propio sitio (paquetes `@fontsource-variable`).

## Composición

- Primera pantalla a todo el ancho: encabezado, titular y dos bloques gemelos lado a lado (uno por línea de servicio: foto, título, una frase, enlaces a los productos y "Ver la solución"). En movimiento, Nexus y Capture.U + Blue Trident son los dos chips principales (fondo de papel) y "Todo el catálogo Vicon" es un chip secundario con contorno que lleva a la solución. En el teléfono los bloques se apilan.
- Después: logos de fabricantes ("Distribuidores oficiales"), pila de productos (4 tarjetas) con debajo el bloque "Catálogo completo de Vicon" (los 10 ítems: fichas enlazadas, el resto con "Consultar"), "Para quién" con foto sincronizada con la palabra rotativa, "Cómo trabajamos" (talón impreso sobre azul), Nosotros, Contacto (formulario sobre `--paper-2`) y pie con el logo a todo el ancho.
- Páginas de solución (`/soluciones/vestibular/`, `/soluciones/movimiento/`) con el catálogo de cada línea y "Consultar" (en movimiento, solo Capture.U y Nexus van como tarjetas grandes; Nexus Reports y Polygon son tarjetas del catálogo con enlace a su ficha) que preselecciona el producto en el formulario.
- Márgenes `clamp(16px, 4vw, 56px)`, separación entre secciones `clamp(96px, 12vw, 200px)`.
- Esquinas rectas en todo. Sin sombras en reposo, sin degradados, sin líneas divisorias: los planos se separan por tono.

## Componentes

- **Botón**: rectángulo plano, 56px de alto. Primario turquesa con texto `--navy-deep`; al pasar el mouse pasa a azul marino.
- **Celdas de acción**: pares de rectángulos de 72px (tinta y tono) bajo cada producto.
- **Pestañas**: bloques planos; la activa en azul marino.
- **Fotos y capturas reales** del kit de los fabricantes (`public/img/`, originales en `Necapp/`). Las fotos de Vicon van en duotono azul marino a turquesa claro para unificarlas con la marca; las capturas de software y los renders de producto se muestran sin tocar.
- **Componentes React Bits** (`src/components/react/`): TextType en el título del hero, CardSwap en "Nuestros productos", RotatingText en "Para quién" (cambia la foto activa), ScrollReveal en el primer párrafo de "Quiénes somos" y AnimatedContent para la entrada de los bloques.
- **Formularios**: campos sin borde sobre `#FBFCFD`, foco con borde turquesa de 2px, errores en texto bajo el campo.

## Movimiento

- Scroll suave con Lenis (`src/scripts/scroll.ts`), con `scroll-padding-top` y offset de anclas de 100px (el encabezado mide 84px).
- Efectos ligados al scroll (GSAP ScrollTrigger): parallax de las fotos de los dos bloques de línea (`data-parallax`, `yPercent` de -6 a 6; la imagen está agrandada 7% arriba y abajo en CSS, ver el comentario en `Home.astro`) y barra de "Cómo trabajamos" que se dibuja (`data-process-line`).
- Título del hero: la segunda línea se escribe sola (TextType) y rota entre las líneas de servicio.
- Entradas de bloques: AnimatedContent, 32px hacia arriba, 0.9s, escalonado 80ms, una sola vez.
- Productos: pila de tarjetas que se intercambian solas o arrastrándolas (CardSwap).
- "Para quién": la palabra rota sobre un bloque turquesa (RotatingText) y la foto cambia en sincronía (`src/scripts/audience.ts`).
- Todo usa `transform`, `opacity` o `clip-path`. Con "reducir movimiento" no hay Lenis ni desplazamientos. Sin JavaScript todo el contenido es legible.

## Contenido y tono

- Español neutro tratando de **usted** ("Contáctenos", "su institución"), inglés y portugués adaptados (no traducidos literal). El tuteo está prohibido (lo vigila la regla R13 de `scripts/check-site.mjs`).
- Los productos de NeuroEars "asisten" al profesional; nunca "diagnostican" ni "curan".
- No hay "demo" como llamada a la acción: el CTA es "Hablar con un especialista" / "Contáctenos". "Demostración, si la solicita" aparece solo como último paso de "Cómo trabajamos" (regla R03).
- El registro regulatorio (`regulatory` en `src/config.ts`) lo declara solo la ficha de Anna; ningún otro texto lo menciona (regla R05).
- Nunca usar el carácter de raya larga en ningún texto.
