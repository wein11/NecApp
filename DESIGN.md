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

- Display: **Inter Tight** (variable, 600; 500 en etiquetas), tracking `--track-head` -0.025em en títulos y `--track-display` -0.03em en el titular del hero y en los títulos grandes de ficha y solución. Interlineado 1.02 a 1.08.
- Texto: **Inter** (variable, 400 y 600), cuerpo de 16 a 17px, interlineado 1.6. Sans limpia y moderna; reemplazó a Lexend + Literata en la segunda ronda de feedback (el usuario no quería esa tipografía).
- Escala (`global.css`): `--step-small` 14 a 15px, `--step-body` 16 a 17px, `--step-lead` 18 a 21px, `--step-sub` 22 a 30px, `--step-head` 32 a 52px, `--step-display` 34 a 64px (88px en el nombre de producto).
- Fuentes servidas desde el propio sitio (paquetes `@fontsource-variable/inter-tight` y `@fontsource-variable/inter`, versión 5.3.0 fija).

## Composición

- Primera pantalla dividida, del alto de la pantalla menos el encabezado: a la izquierda (7 de 12 columnas) el titular con la línea rotativa, una frase y un solo botón, "Hablar con un especialista"; a la derecha (5 de 12) una foto grande que alterna el mundo de movimiento (Vicon) y el vestibular (Anna, Thera) al ritmo de la línea del titular, con una etiqueta de papel abajo a la izquierda que nombra la línea. El alto del titular está reservado (copias invisibles de cada línea en la misma celda) para que nada salte al rotar. En el teléfono va primero el texto y después la foto (4:3).
- Debajo del hero, sección propia `#soluciones` con los dos bloques gemelos (foto, título, frase, chips de productos y "Ver la solución"). En movimiento, Nexus y Capture.U + Blue Trident son los chips principales (fondo de papel) y "Todo el catálogo Vicon" es un chip secundario con contorno. En el teléfono los bloques se apilan.
- Después: logos de fabricantes ("Distribuidores oficiales"), "Nuestros productos" (lista de los 4 principales más la fila "Todo el catálogo Vicon" a la izquierda; a la derecha la pila con los 12 productos: Anna, Thera, Capture.U + Blue Trident, Nexus y el resto del catálogo de Vicon), "Para quién" con foto sincronizada con la palabra rotativa, "Cómo trabajamos" (talón impreso sobre azul), Nosotros, Contacto (formulario sobre `--paper-2`) y pie con el logo a todo el ancho.
- Páginas de solución (`/soluciones/vestibular/`, `/soluciones/movimiento/`) con el catálogo de cada línea y "Consultar" (en movimiento, solo Capture.U y Nexus van como tarjetas grandes; Nexus Reports y Polygon son tarjetas del catálogo con enlace a su ficha) que preselecciona el producto en el formulario.
- Márgenes `clamp(16px, 4vw, 56px)`, separación entre secciones `clamp(96px, 12vw, 200px)`.
- Esquinas rectas en todo. Sin sombras en reposo, sin degradados, sin líneas divisorias: los planos se separan por tono.

## Componentes

- **Botón**: rectángulo plano, 56px de alto. Primario turquesa con texto `--navy-deep`; al pasar el mouse pasa a azul marino.
- **Celdas de acción**: pares de rectángulos de 72px (tinta y tono) bajo cada producto.
- **Pestañas**: bloques planos; la activa en azul marino.
- **Fotos y capturas reales** del kit de los fabricantes (`public/img/`, originales en `Necapp/`). Las fotos de Vicon van en duotono azul marino a turquesa claro para unificarlas con la marca; las capturas de software y los renders de producto se muestran sin tocar.
- **Tarjetas de la pila**: foto real con nombre y bajada; las que no tienen foto razonable (Nexus Markerless, Shōgun, Tracker, DataStream SDK, Nexus Reports) son tarjetas de texto sobre azul profundo con el logo de Vicon, la descripción y "Consultar". Las fichas enlazan a su página; el catálogo va al formulario con el producto preseleccionado.
- **Componentes React Bits** (`src/components/react/`): TextType en el título del hero, CardSwap en "Nuestros productos", RotatingText en "Para quién" (cambia la foto activa), ScrollReveal en el primer párrafo de "Quiénes somos" y AnimatedContent para la entrada de los bloques.
- **Formularios**: campos sin borde sobre `#FBFCFD`, foco con borde turquesa de 2px, errores en texto bajo el campo.

## Movimiento

- Scroll suave con Lenis (`src/scripts/scroll.ts`), con `scroll-padding-top` y offset de anclas de 100px (el encabezado mide 84px).
- Foto del hero: cambia con la línea del titular (`hero:line`, `src/scripts/hero.ts`) con fundido de 0.9s y una leve reducción de escala (1.06 a 1); con "reducir movimiento" el cambio es instantáneo.
- Efectos ligados al scroll (GSAP ScrollTrigger): parallax de las fotos de los dos bloques de línea (`data-parallax`, `yPercent` de -6 a 6; la imagen está agrandada 7% arriba y abajo en CSS, ver el comentario en `Home.astro`) y barra de "Cómo trabajamos" que se dibuja (`data-process-line`).
- Título del hero: la segunda línea se escribe sola (TextType) y rota entre las líneas de servicio.
- Entradas de bloques: AnimatedContent (y `[data-enter]` en las páginas de solución), 32px hacia arriba, 0.9s, escalonado 80ms. **Se repiten siempre**: cuando el bloque sale de la pantalla (por arriba o por abajo) vuelve a su estado inicial y al volver a verse entra otra vez con la animación, en las dos direcciones de scroll.
- Productos: pila de tarjetas que se intercambian solas o arrastrándolas (CardSwap).
- "Para quién": la palabra rota sobre un bloque turquesa (RotatingText) y la foto cambia en sincronía (`src/scripts/audience.ts`).
- Todo usa `transform`, `opacity` o `clip-path`. Con "reducir movimiento" no hay Lenis ni desplazamientos. Sin JavaScript todo el contenido es legible.

## Contenido y tono

- Español neutro tratando de **usted** ("Contáctenos", "su institución"), inglés y portugués adaptados (no traducidos literal). El tuteo está prohibido (lo vigila la regla R13 de `scripts/check-site.mjs`).
- Los productos de NeuroEars "asisten" al profesional; nunca "diagnostican" ni "curan".
- No hay "demo" como llamada a la acción: el CTA es "Hablar con un especialista" / "Contáctenos". "Demostración, si la solicita" aparece solo como último paso de "Cómo trabajamos" (regla R03).
- El registro regulatorio (`regulatory` en `src/config.ts`) lo declara solo la ficha de Anna; ningún otro texto lo menciona (regla R05).
- Nunca usar el carácter de raya larga en ningún texto.
