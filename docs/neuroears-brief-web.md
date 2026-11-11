# Brief para construir la web de NeuroEars Anna y NeuroEars Thera

Este archivo es el contexto completo para que un LLM (o un desarrollador) pueda diseñar y escribir una página web que ofrezca los sistemas **NeuroEars Anna** y **NeuroEars Thera** a profesionales de la salud en Argentina. Leelo entero antes de escribir una sola línea de la web.

---

## 0. Reglas de oro para el LLM

1. **No inventes nada.** Cada dato de este archivo tiene una etiqueta de procedencia. Si algo no está acá, no existe. Precios, plazos de entrega, números de registro, teléfonos, testimonios, casos de éxito, cifras de precisión y datos de Thera son datos que NO tenés. Dejalos como marcadores visibles, por ejemplo `[PENDIENTE: número de registro ANMAT]`.
2. **Es un producto médico.** La web habla con profesionales (otorrinolaringólogos, fonoaudiólogos, neurólogos, kinesiólogos vestibulares, clínicas y sanatorios). Tono sobrio, técnico y claro. Nada de promesas de curación ni de diagnóstico automático.
3. **El software asiste, el médico decide.** Esta idea tiene que verse en toda la web. Anna detecta y propone, el profesional revisa, corrige e interpreta.
4. **Etiquetas de procedencia usadas en este archivo:**
   - `[MANUAL]`: surge del manual de usuario oficial de Anna, versión de software 1.1.00.
   - `[FDA]`: surge de la ficha pública del 510(k) K243709.
   - `[NEGOCIO]`: lo dijo el responsable comercial (Santi) en las conversaciones.
   - `[GENERAL]`: conocimiento clínico habitual, útil para explicar, no es una afirmación del fabricante.
   - `[PENDIENTE]`: no confirmado. No usar como hecho en la web.
5. **Idioma de la web:** español rioplatense profesional (Argentina). Usá "usted" o un "vos" muy sobrio, según el tono que elija el equipo (ver sección 17). Los términos técnicos en inglés van entre paréntesis la primera vez, por ejemplo "velocidad de fase lenta (SPV)".
6. **No uses la raya larga (el guion largo, también llamado em dash) en ningún texto de la web ni de este proyecto.** Es una preferencia estricta del responsable. Usá comas, puntos o paréntesis.

---

## 1. Contexto de negocio `[NEGOCIO]`

- **Quién vende:** Necapp, la unidad de negocio de tecnología de Necod (NECOD Argentina / NCD Biomédicos, distribuidora de equipamiento médico). El responsable comercial es **Santiago Weinbinder**.
- **Contacto comercial:** comercial@necapp.com.ar. No hay otros datos de contacto confirmados.
- **Fabricante:** NeuroEars, Inc., de Corea del Sur (Chuncheon). `[MANUAL]`
- **Qué se ofrece:** NeuroEars Anna (diagnóstico vestibular) y NeuroEars Thera (rehabilitación vestibular con realidad virtual).
- **Registro ANMAT:** Anna ya tiene el registro aprobado. El número de registro no está disponible acá: `[PENDIENTE]`. Thera: estado regulatorio `[PENDIENTE]`.
- **Cómo se vende hoy (embudo de 3 etapas):**
  1. Mensaje profesional de bienvenida ofreciendo el servicio.
  2. Si contestan, se envían folletos y videos, y se hacen preguntas de calificación (empresa, cuántos usuarios, qué necesitan).
  3. Reunión del lead con Santi y sus ejecutivos para cerrar la venta.
- **Canales de captación:** campaña de email marketing sobre una lista de posibles clientes ORL, hecha con Envialo Simple. La campaña presenta Anna y Thera con el objetivo de conseguir reuniones y conocer las necesidades de cada cliente. Los interesados tienen que poder contactar a Necapp. **La web es el destino de esa campaña.**
- **Demos:** hay profesionales que ya probaron una demo de Anna. Santi suele ser intermediario con la representante coreana del fabricante, que habla inglés.
- **Leads actuales (no publicar nunca en la web):** hay ORL de clínicas privadas y sanatorios de Buenos Aires y Córdoba. Son datos internos, no van en la web.

**Implicancia para la web:** el objetivo no es vender online. Es **generar una consulta calificada y una reunión**. Cada decisión de diseño se mide contra eso.

---

## 2. Objetivo y audiencia de la web

### Objetivo único
Que un profesional de la salud entienda en menos de un minuto qué son Anna y Thera, confíe en que es un producto regulado y serio, y deje sus datos o pida una reunión o demo.

### Audiencias
| Audiencia | Qué le importa | Qué necesita ver |
|---|---|---|
| ORL (otorrinolaringólogos), dueños de clínica | Diagnóstico confiable, ahorro de espacio, informes, retorno de la inversión | Pruebas incluidas, informe, requisitos, cómo es el estudio, registro ANMAT |
| Fonoaudiólogos y audiólogos | Operar el equipo con facilidad, protocolos propios | Pasos del estudio, menús personalizables, exportación |
| Neurólogos y neurootólogos | Pruebas oculomotoras, validez clínica | Lista de pruebas, indicaciones, límites |
| Kinesiólogos vestibulares | Rehabilitación con seguimiento | Thera (cuando haya información confirmada) |
| Gerencias y compras de clínicas y sanatorios | Inversión, soporte, garantía, regulación | Garantía, soporte, requisitos de PC, registro, contacto comercial |

El paciente final no es el público. Si llegara a la web, el contenido tiene que dejar claro que el estudio lo indica y lo interpreta un profesional.

---

## 3. Qué es confirmado y qué no

| Tema | Estado |
|---|---|
| Anna: qué es, pruebas, flujo, requisitos de PC, informe, garantía, soporte | Confirmado `[MANUAL]` |
| Anna: autorización FDA 510(k) K243709 | Confirmado `[FDA]` |
| Anna: registro ANMAT aprobado | Confirmado `[NEGOCIO]`, número `[PENDIENTE]` |
| Anna: interfaz e informe en español | `[PENDIENTE]` (el manual y las capturas están en inglés, con algunos textos del visor en coreano) |
| Anna: logo, encabezado y firma propios en el informe | `[PENDIENTE]` |
| Anna: umbral de detección de nistagmo ajustable | `[PENDIENTE]` |
| Anna: estímulos verticales y medición torsional | `[PENDIENTE]`, y el manual indica que los estímulos son solo horizontales |
| Anna: precio, formas de pago, licencia, plazos de entrega, instalación y capacitación | `[PENDIENTE]` |
| Thera: todo (qué es, requisitos, funciones, regulatorio, precio) | `[PENDIENTE]`, salvo que es rehabilitación vestibular con VR `[NEGOCIO]` |
| Diferencia de edad mínima | El manual dice desde 5 años `[MANUAL]`. La FDA autoriza desde 12 años `[FDA]`. Hasta aclararlo, **no pongas una edad en la web**. Decí "según indicación del profesional y del manual de uso". |

---

## 4. Producto 1: NeuroEars Anna (diagnóstico vestibular)

### 4.1 Qué es
- Software de **videonistagmografía (VNG)** que funciona con un **visor de realidad virtual con cámaras infrarrojas** de seguimiento ocular. `[MANUAL]`
- Es **solo software** (producto médico Clase II). El visor y la PC se compran aparte. `[MANUAL]`
- Registra los movimientos de los ojos, detecta nistagmos, muestra gráficos y genera informes. `[MANUAL]`
- Nombre comercial completo: **NeuroEars-Anna**. Versión del manual: software 1.1.00.

### 4.2 Regulatorio
- **FDA:** 510(k) **K243709**, decisión del 25 de agosto de 2025, "Substantially Equivalent". Clase II, 21 CFR 882.1460 (nistagmógrafo), código de producto GWN. `[FDA]`
- **Indicación de uso (FDA):** asistir en la evaluación nistagmográfica, el diagnóstico y la documentación de trastornos vestibulares; lo usa personal capacitado y los resultados los usa un profesional médico para ayudar al diagnóstico. `[FDA]`
- **ANMAT:** registro aprobado `[NEGOCIO]`. Mostrar el número y el titular del registro cuando estén disponibles `[PENDIENTE]`.
- **Uso:** por personal capacitado, bajo supervisión de un profesional con licencia. `[MANUAL]`

### 4.3 Cómo funciona (explicalo así en la web)
1. El **visor VR** cubre los ojos del paciente. Genera la oscuridad que necesita el estudio y muestra los estímulos. Las cámaras infrarrojas filman ambos ojos. `[MANUAL]`
2. El **software** detecta la pupila y calcula la posición del ojo, horizontal y vertical. `[MANUAL]`
3. El **algoritmo** marca los nistagmos con triángulos y calcula la velocidad de fase lenta pico y promedio. `[MANUAL]`
4. El **profesional** revisa, agrega o borra nistagmos, comenta y guarda. `[MANUAL]`
5. El **informe** se exporta a PDF, Excel o imagen, eligiendo el ojo y las pruebas. `[MANUAL]`

**Beneficio práctico:** no hace falta un cuarto oscuro. El manual indica que la sala puede estar bien iluminada porque el visor crea la oscuridad. `[MANUAL]`

### 4.4 Pruebas incluidas `[MANUAL]`
| Grupo | Pruebas |
|---|---|
| Base | Nistagmo espontáneo (SN), nistagmo evocado por la mirada (GEN), nistagmo post sacudida de cabeza (HSN), prueba de fístula |
| Oculomotoras | Seguimiento lento (smooth pursuit), sacadas (saccades), optoquinético y posoptoquinético (OKN/OKAN) |
| Sentido de la vertical | Vertical y horizontal visual subjetiva (SVV/SVH) |
| Posicionales | Head Right y Head Left, Lean, Bow, Dix-Hallpike en cuatro variantes (derecha e izquierda, colgado y sentado) |
| Calórico | Cuatro estímulos (Right Cool, Left Cool, Right Warm, Left Warm), con punto de fijación. Resultados de debilidad unilateral (UW) y preponderancia direccional (DP). Requiere equipo de estimulación térmica que se compra aparte. |

Parámetros configurables en el menú personalizado (ejemplos, `[MANUAL]`):
- Nistagmo espontáneo, head shaking, fístula y posicionales: duración de 10 a 120 s.
- Mirada (GEN): duración de 12 a 130 s, ángulo objetivo de ±5° a ±30°.
- Seguimiento: frecuencia de 0,1 a 0,8 Hz, 2 a 10 ciclos, ángulo de ±5° a ±30°.
- Sacadas: duración de 20 a 90 s, amplitud máxima de ±5° a ±15°.
- Optoquinético: duración de 32 a 130 s, velocidad objetivo de 10 a 50.
- Calórico: duración de 30 a 180 s.

### 4.5 Flujo de un estudio `[MANUAL]`
1. Registro del hospital en la web del fabricante y login (se necesita internet para iniciar sesión).
2. Alta del paciente (nº de ficha, nombre, sexo, fecha de nacimiento).
3. Alta del test (examinador, menú, comentario).
4. Colocación del visor y calibración en dos pasos (alinear el visor y seguir un punto verde solo con los ojos).
5. Elección de la prueba y grabación con Start Record (también se puede usar un pedal).
6. Revisión en la pestaña Result: agregar, borrar o releer nistagmos.
7. Comentario, exportación (PDF, Excel o imagen) e impresión.

### 4.6 El informe `[MANUAL]`
- Primera página con resumen de todas las pruebas, con SPV pico y promedio. El propio manual dice que es solo de referencia.
- Informe por ojo, con gráficos horizontal y vertical y los nistagmos marcados.
- Campo de comentarios y línea "Reviewed by".
- Hasta **5 menús personalizados** para armar protocolos propios (categorías, orden, tiempos y ángulos).
- Nombre de archivo automático con fecha de nacimiento, sexo, ficha y fecha del estudio.
- Fórmulas de ganancia, fase, asimetría y pureza espectral definidas en el manual para seguimiento y optoquinético.

### 4.7 Requisitos técnicos `[MANUAL]`
| Componente | Requisito mínimo |
|---|---|
| Sistema operativo | Windows 10 de 64 bits o superior |
| CPU | Intel Core i7 de 12.ª generación (12700) o equivalente |
| Placa de video | NVIDIA GeForce RTX 3060 |
| RAM | 16 GB |
| Disco | SSD de 500 GB |
| Puertos | HDMI 1.4, USB 3.0, 4 x USB 2.0, teclado y mouse USB |
| Visor VR | HP Reverb G2 Omnicept Edition o FOVE 0 |
| Software del visor | HP VR Mixed Reality Portal y HP Omnicept Runtime 1.14.0 o posterior, o FOVE VR Runtime 1.2.1 o posterior |
| Webcam | HD 720p a 30 fps (cámara de observación) |
| Monitor | FHD |

Notas:
- El manual habla de "PC". Si funciona en notebook es `[PENDIENTE]`.
- La PC, el visor, la camilla, el pedal opcional y el equipo calórico se compran por separado. Para la web, decí "El sistema se integra con el hardware que la clínica ya tiene o que Necapp puede asesorar", solo si Necapp confirma que asesora. `[PENDIENTE]`

### 4.8 Garantía y soporte `[MANUAL]`
- Garantía de servicio gratuita de **2 años** desde la compra.
- Soporte remoto del software por el fabricante (en inglés, según el manual).
- Soporte local, capacitación e instalación a cargo de Necapp: `[PENDIENTE]`. No prometas.

### 4.9 Diferenciales que sí podés destacar `[MANUAL]`
- Estudio con visor VR, sin cuarto oscuro dedicado.
- Edición manual de nistagmos: el algoritmo propone y el profesional corrige.
- Menús de pruebas personalizables.
- Exportación a PDF, Excel e imagen.
- Registro de los dos ojos, con video de ojos guardado.
- Autorización FDA 510(k) y registro ANMAT.
- Garantía de 2 años.

### 4.10 Limitaciones que NO hay que ocultar ni desmentir
- Los estímulos de mirada, seguimiento y sacadas se mueven **solo en horizontal**. El eje vertical se registra, pero no se estimula con pruebas verticales. `[MANUAL]`
- El manual no menciona medición **torsional**. `[MANUAL]`
- En pacientes operados de cataratas puede ser difícil registrar por reflejos de luz. No se recomiendan anteojos ni lentes de contacto. `[MANUAL]`
- No apto para personas con claustrofobia o mareo excesivo con visor. Puede haber mareo leve, náuseas o vómitos pasajeros. `[MANUAL]`
- Necesita internet para iniciar sesión (la licencia se verifica en el servidor del fabricante). `[MANUAL]`
- La web no tiene que listar las limitaciones como un cartel de alarma, pero sí tiene que ser coherente con ellas. Nunca digas "evaluación vertical completa" ni "mide torsión".

---

## 5. Producto 2: NeuroEars Thera (rehabilitación vestibular)

**Estado de la información: casi nula.** Lo único confirmado es que NeuroEars Thera es un sistema de **rehabilitación vestibular con realidad virtual** que se ofrece junto a Anna. `[NEGOCIO]`

No se encontró una ficha pública, ni requisitos técnicos, ni estado regulatorio, ni manual. Por eso:

1. **La página o sección de Thera se construye como estructura con marcadores**, no con texto inventado.
2. **Prohibido** afirmar: ejercicios concretos, protocolos, resultados clínicos, estudios, tiempos de rehabilitación, compatibilidad con Anna, uso en domicilio, uso por el paciente solo, registro ANMAT o FDA, requisitos de hardware.
3. Podés escribir con seguridad solo esto, de forma general: "La rehabilitación vestibular es un tratamiento basado en ejercicios, indicado y supervisado por un profesional, que ayuda a compensar trastornos del equilibrio." `[GENERAL]`
4. Estructura sugerida para la sección de Thera (completar cuando llegue la información):
   - Qué es Thera `[PENDIENTE]`
   - Para quién (indicaciones) `[PENDIENTE]`
   - Cómo funciona una sesión `[PENDIENTE]`
   - Requisitos técnicos `[PENDIENTE]`
   - Cómo se complementa con Anna (diagnóstico y luego rehabilitación) `[PENDIENTE]`, es un buen relato comercial pero solo si el fabricante lo confirma
   - Estado regulatorio `[PENDIENTE]`
   - Garantía y soporte `[PENDIENTE]`

Preguntas que hay que hacerle al fabricante sobre Thera (para completar la web):
- ¿Qué ejercicios y protocolos incluye? ¿Se pueden personalizar?
- ¿Usa el mismo visor y la misma PC que Anna? ¿Pueden convivir en un mismo equipo?
- ¿Cómo se registra el progreso del paciente y cómo se informa?
- ¿Se usa en consultorio, en domicilio o ambos?
- ¿Tiene FDA, ANMAT u otro registro? ¿Con qué indicación?
- ¿Hay estudios o evidencia clínica publicada?
- ¿Cuál es el modelo de licencia, la garantía y el soporte?

Sugerencia de arquitectura: una web con **dos productos** pero **un solo embudo de contacto**, de modo que Thera pueda "activarse" en la web apenas haya contenido confirmado, sin rediseñar.

---

## 6. Glosario mínimo (para escribir con precisión)

| Término | Significado |
|---|---|
| VNG (videonistagmografía) | Registro de los movimientos de los ojos con cámaras, para estudiar el sistema vestibular |
| Nistagmo | Movimiento rítmico e involuntario de los ojos, con una fase lenta y una rápida |
| SPV | Velocidad de fase lenta, en °/s. Mide la intensidad del nistagmo |
| Fase rápida | Parte del nistagmo que da nombre a su dirección (RB, LB, UB, DB) |
| VPPB | Vértigo posicional paroxístico benigno, por cristales sueltos en un conducto semicircular |
| Dix-Hallpike | Maniobra posicional para el conducto posterior |
| Calórico | Prueba con estímulo térmico en cada oído |
| UW, DP | Debilidad unilateral y preponderancia direccional (resultados del calórico) |
| SVV, SVH | Vertical y horizontal visual subjetiva (función de los otolitos) |
| OKN, OKAN | Nistagmo optoquinético y posoptoquinético |
| HMD | Visor de realidad virtual (head mounted display) |
| Falso positivo | Nistagmo marcado por el software donde no lo hay |

---

## 7. Qué se puede y qué no se puede decir

### Se puede decir
- "Sistema de videonistagmografía con realidad virtual para el estudio de trastornos vestibulares."
- "Cuenta con autorización FDA 510(k) y registro ANMAT." (poner el número de ANMAT apenas esté)
- "El algoritmo detecta nistagmos y el profesional los revisa, edita y confirma."
- "Estudio sin cuarto oscuro."
- "Más de una docena de pruebas en un mismo sistema."
- "Informes exportables en PDF, Excel e imagen."
- "Garantía de 2 años."

### No se puede decir (o solo con confirmación escrita)
- "Diagnostica", "detecta enfermedades" o "reemplaza al médico". Usá "asiste", "colabora" y "documenta".
- "El más preciso", "el mejor", "líder", "único", sin evidencia.
- Cifras de sensibilidad, especificidad o precisión.
- "Informe en español", "con su logo", "umbral ajustable", "evaluación vertical", "mide torsión", "funciona en notebook".
- Precios, financiación, plazos de entrega, instalación y capacitación.
- Nada sobre Thera más allá de lo permitido en la sección 5.
- Nombres de clientes, testimonios o casos, a menos que existan y estén autorizados.
- Comparaciones con competidores por nombre.
- Imágenes de pacientes reales o fotos de stock que sugieran un estudio real con el equipo si no corresponden.

### Imágenes
- Las capturas del manual son material del fabricante. **Pedí autorización por escrito a NeuroEars** antes de usarlas en la web, o usá renders y fotos oficiales que el fabricante entregue para distribuidores.
- Si no hay material oficial, usá ilustraciones propias y abstractas (por ejemplo un trazo de nistagmo con fase lenta y rápida, un visor genérico).

---

## 8. Estructura de la web propuesta

Una página principal larga (one page) con anclas, más páginas internas para cada producto y una de contacto. Para el primer lanzamiento alcanza con la **home + Anna + Contacto**, con Thera como sección "Próximamente" hasta tener datos.

1. **Encabezado fijo:** logo de Necapp, enlaces (Anna, Thera, Cómo funciona, Preguntas, Contacto), botón "Solicitar reunión".
2. **Hero:** una frase clara sobre qué hace, subtítulo, dos botones ("Solicitar demo o reunión" y "Ver pruebas incluidas"), imagen o ilustración del sistema.
3. **Sello de confianza:** FDA 510(k), registro ANMAT, garantía de 2 años, fabricante coreano.
4. **Qué es Anna y para quién.**
5. **Cómo funciona** (5 pasos con ilustración).
6. **Pruebas incluidas** (tarjetas por grupo con explicación corta).
7. **Informe y personalización** (qué sale, qué se puede configurar, exportación).
8. **Requisitos técnicos** (tabla simple y nota "asesoramiento de Necapp" solo si se confirma).
9. **Thera** (estructura con "Próximamente" o contenido confirmado).
10. **Anna + Thera: el ciclo completo** (solo si el fabricante lo confirma).
11. **Preguntas frecuentes.**
12. **Quiénes somos** (Necapp, unidad de tecnología de Necod; trayectoria en equipamiento médico `[PENDIENTE]` datos reales).
13. **Contacto y formulario.**
14. **Pie:** datos legales, razón social, aviso para profesionales de la salud, política de privacidad.

---

## 9. Copy base (puede ajustarse, respetando las reglas)

**Titular:** "Videonistagmografía con realidad virtual, sin cuarto oscuro."
**Subtítulo:** "NeuroEars Anna registra los movimientos oculares, detecta nistagmos y genera informes. Usted revisa, corrige y decide."
**Botón principal:** "Solicitar reunión"
**Botón secundario:** "Ver pruebas incluidas"

**Bloque "Para el profesional":**
"El estudio vestibular, simplificado. El visor crea la oscuridad que necesita el estudio, de modo que el consultorio no necesita una sala especial. El algoritmo propone los nistagmos y usted los confirma, los edita o los descarta."

**Bloque "Confianza":**
"Autorización FDA 510(k). Registro ANMAT [PENDIENTE: número]. Garantía de 2 años del fabricante."

**Bloque Thera (si no hay datos):**
"NeuroEars Thera: rehabilitación vestibular con realidad virtual. Estamos preparando la información técnica y regulatoria. Déjenos sus datos y le avisamos primero."

**Cierre:**
"Coordine una reunión con nuestro equipo. Le mostramos el sistema, resolvemos sus dudas y conocemos las necesidades de su servicio."

Evitá frases grandilocuentes. El público es técnico y escéptico.

---

## 10. Preguntas frecuentes sugeridas (respuestas seguras)

1. **¿Qué es NeuroEars Anna?** Software de videonistagmografía que usa un visor de realidad virtual con cámaras infrarrojas. `[MANUAL]`
2. **¿Necesito un cuarto oscuro?** No. El visor genera la oscuridad y la sala puede estar iluminada. `[MANUAL]`
3. **¿Qué pruebas incluye?** (listar la tabla de la sección 4.4)
4. **¿Puedo corregir lo que detecta el software?** Sí. Se pueden agregar, borrar y releer nistagmos. `[MANUAL]`
5. **¿Qué equipo necesito?** (tabla de la sección 4.7). La PC y el visor se adquieren aparte. `[MANUAL]`
6. **¿Qué formatos de informe genera?** PDF, Excel e imagen. `[MANUAL]`
7. **¿Puedo personalizar el estudio?** Sí, con hasta 5 menús personalizados (tiempos, ángulos y orden de pruebas). `[MANUAL]`
8. **¿Puedo poner el logo de mi clínica en el informe?** Responder: "Consúltenos, le informamos las opciones disponibles." No afirmar `[PENDIENTE]`.
9. **¿El informe está en español?** Responder: "Consúltenos." No afirmar `[PENDIENTE]`.
10. **¿Está aprobado?** FDA 510(k) y ANMAT (con el número cuando esté).
11. **¿Qué garantía tiene?** 2 años de garantía de servicio del fabricante, con soporte remoto del software. `[MANUAL]`
12. **¿Necesita internet?** Para iniciar sesión, sí. `[MANUAL]`
13. **¿Quién puede usarlo?** Personal capacitado, bajo supervisión de un profesional con licencia. `[MANUAL]`
14. **¿Cuánto cuesta?** "Depende de la configuración. Solicite una cotización." `[PENDIENTE]`
15. **¿Hacen demo?** "Sí, coordinamos una demostración." Confirmar con Necapp la modalidad y los plazos `[PENDIENTE]`.
16. **¿Qué es Thera?** Responder con la frase general de la sección 5 y "estamos preparando la información".

---

## 11. Objeciones esperables y cómo encararlas en la web

| Objeción | Enfoque |
|---|---|
| "Ya tengo un videonistagmógrafo con antiparras" | Destacar la ventaja del visor VR (sala iluminada), la edición manual y los informes. No atacar al equipo existente. |
| "Detecta nistagmos de más" | Explicar que el algoritmo propone y el profesional corrige. Mostrar las herramientas de edición. No prometer un umbral ajustable hasta confirmarlo. |
| "No evalúa la vertical" | Ser honesto: los estímulos son horizontales y se registra el eje vertical. Pedir confirmación del plan de producto antes de hablar de futuro. |
| "No sé si mi PC sirve" | Mostrar la tabla de requisitos y ofrecer asesoramiento (si Necapp lo confirma). |
| "¿Está registrado en Argentina?" | Mostrar el registro ANMAT con número. Es clave tener ese dato. |
| "¿Y el soporte local?" | Decir qué hace el fabricante (soporte remoto) y qué hace Necapp, solo con información confirmada. |

---

## 12. Captación de leads y llamadas a la acción

- **CTA principal en toda la web:** "Solicitar reunión" (y "Solicitar demo" si Necapp la ofrece).
- **Formulario corto** (máximo 6 campos): nombre y apellido, profesión o especialidad, institución, correo, teléfono o WhatsApp, y mensaje. Agregar un selector "Me interesa: Anna / Thera / Ambos" y "Cantidad de usuarios" (el embudo de ventas ya pregunta esto en la etapa 2).
- **Destino del formulario:** comercial@necapp.com.ar. Mostrar el correo como texto seleccionable y con botón de copiar, porque los enlaces `mailto:` pueden fallar según el visor.
- **Botón de WhatsApp:** solo si Necapp confirma un número. `[PENDIENTE]`.
- **Confirmación:** mensaje claro de que se recibió la consulta y un plazo de respuesta `[PENDIENTE: plazo real]`.
- **Trazabilidad:** parámetros UTM para distinguir las visitas que vienen de la campaña de Envialo Simple. La campaña tiene que apuntar a una URL con UTM.
- **Descargables:** un PDF o folleto de Anna y Thera (el mismo que se envía en la etapa 2 del embudo) como incentivo opcional. Si se pide por formulario, mejor aún para calificar.

---

## 13. Diseño y aspectos técnicos

### Identidad
- Estética clínica, sobria, confiable. Evitá el aspecto de "gadget gamer" a pesar de la realidad virtual.
- Sugerencia de paleta: base clara con un acento teal o azul petróleo, grises con ligero tinte azul y un color de alerta solo para avisos. Modo oscuro opcional.
- Tipografía legible, con una familia para títulos y otra para texto. Tablas y datos técnicos con una fuente de ancho fijo opcional.
- Usá la identidad visual de **Necapp** como marca de la web. NeuroEars es marca del fabricante: usar su logo requiere permiso `[PENDIENTE]`.

### Contenido visual
- Un diagrama simple del nistagmo (fase lenta y rápida) ayuda a explicar el SPV.
- Un diagrama del flujo en 5 pasos (visor, PC, algoritmo, profesional, informe).
- Íconos o dibujos de cada prueba (el visor oscuro con un punto rojo, las barras optoquinéticas, la camilla para posicionales).
- Si se usa video, pedir el material oficial al fabricante.

### Técnica
- Sitio estático, rápido y liviano. Cualquier hosting estático sirve (por ejemplo Vercel).
- Responsive, con foco en móvil (los profesionales abren la campaña desde el celular).
- Accesibilidad: contraste suficiente, navegación por teclado, textos alternativos.
- Rendimiento: imágenes optimizadas, fuentes con respaldo.
- Formulario con validación en el cliente y envío a un servicio de formularios o a una función serverless. No pongas credenciales ni claves en el código del front.
- Analítica sencilla y respetuosa (por ejemplo una herramienta sin cookies, o con aviso de consentimiento).
- Dominio: el que defina Necapp `[PENDIENTE]`. Evitá usar el dominio o la marca del fabricante como si fuera el sitio oficial de NeuroEars.

### SEO
- Palabras clave: videonistagmografía, VNG, vértigo, mareo, estudio vestibular, nistagmo, equilibrio, VPPB, prueba calórica, realidad virtual vestibular, rehabilitación vestibular.
- Título y descripción únicos por página. Datos estructurados `Organization` y `Product` solo con datos verificados (sin precios inventados).
- Contenido educativo (artículos cortos sobre qué es el nistagmo, qué es la VNG) que atraiga a profesionales y no prometa curas.

---

## 14. Legal y cumplimiento (a validar con el área regulatoria de Necod)

- **Publicidad de productos médicos en Argentina:** está regulada por ANMAT. Antes de publicar, confirmar con el responsable regulatorio qué leyendas son obligatorias (por ejemplo, la mención del registro, el titular y la leyenda de uso por profesionales) y cómo se puede publicitar. `[PENDIENTE]`
- **Destinatarios:** la web es para profesionales de la salud. Incluir un aviso visible: "Contenido destinado a profesionales de la salud. Este producto debe ser utilizado por personal capacitado y bajo supervisión de un profesional con licencia."
- **Datos personales:** el formulario recolecta datos. Incluir política de privacidad, finalidad del tratamiento y datos del responsable de la base, conforme a la normativa argentina de protección de datos personales (Ley 25.326). Confirmar el texto exacto con Necod. `[PENDIENTE]`
- **Marca y derechos:** NeuroEars, Anna y Thera son marcas del fabricante. Confirmar la autorización de distribución y de uso de marca, y si Necapp es distribuidor exclusivo o autorizado. `[PENDIENTE]`
- **Evidencia:** toda afirmación clínica necesita respaldo escrito del fabricante.
- **Emails de la campaña:** respetar la opción de baja en los envíos de Envialo Simple y la coherencia entre el mensaje del email y la web.

---

## 15. Checklist antes de publicar

- [ ] Número de registro ANMAT y titular, visibles en la web.
- [ ] Aviso para profesionales y leyendas regulatorias aprobadas.
- [ ] Autorización escrita de uso de marcas e imágenes del fabricante.
- [ ] Respuesta del fabricante sobre idioma del informe, logo, umbral de detección, estímulos verticales y torsión.
- [ ] Aclaración de la edad mínima de uso (5 años en el manual y 12 años en la FDA).
- [ ] Información de Thera (o sección "Próximamente").
- [ ] Datos de contacto reales (correo, teléfono o WhatsApp), razón social y domicilio.
- [ ] Política de privacidad y consentimiento del formulario.
- [ ] Prueba del formulario de punta a punta (que el correo llegue a comercial@necapp.com.ar).
- [ ] Prueba en móvil y en modo claro y oscuro.
- [ ] Revisión de todo el texto: sin raya larga, sin cifras inventadas, sin afirmaciones de la lista prohibida.

---

## 16. Material de apoyo que puede pedir el LLM al equipo

- Manual de usuario completo (versión 1.1.00 o posterior) y el de Thera.
- Folleto y videos que se envían en la etapa 2 del embudo.
- Logo y manual de marca de Necapp y de Necod.
- Fotos y renders oficiales del fabricante.
- Documento de registro ANMAT.
- Lista de precios o rangos (si se decide mostrarlos) y condiciones comerciales.
- Casos o testimonios autorizados (solo si existen).

---

## 17. Decisiones abiertas para el responsable comercial

1. ¿Tono de la web: "usted" formal o un "vos" profesional? (Sugerido: "usted" para un público médico.)
2. ¿Se muestra el precio o solo "solicitar cotización"? (Sugerido: solicitar cotización.)
3. ¿Se ofrece demo presencial, remota o ambas? ¿Con qué plazo?
4. ¿Necapp brinda instalación, capacitación y soporte local? ¿Qué incluye?
5. ¿Qué dominio y qué nombre comercial usa la web?
6. ¿La web presenta Anna y Thera con igual jerarquía o Anna primero y Thera como complemento?
7. ¿Hay un número de WhatsApp comercial para el botón de contacto?
8. ¿Se muestra el nombre del responsable comercial en la web?

---

## 18. Fuentes

- Manual de usuario NeuroEars-Anna, versión de software 1.1.00 (archivo "User Manual_Final.pdf").
- FDA 510(k) K243709, NeuroEars-Anna: https://fda.innolitics.com/device/K243709
- Información comercial aportada por el responsable de ventas de Necapp.
