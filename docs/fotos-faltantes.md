# Fotos faltantes o provisorias

Lista de imágenes que el sitio necesita y hoy no tiene (o usa una foto provisoria). Se asignan en `src/data/media.ts`; los originales van en `Necapp/` y las optimizadas en `public/img/`.

| Dónde se usa | Qué debe mostrar | Foto provisoria | Prioridad |
|---|---|---|---|
| Capture.U (ficha, pila de productos, galería) | La app de Capture.U corriendo en un iPad, con la captura en curso | `vicon7` (foto genérica de Vicon) | alta |
| Blue Trident (ficha de Capture.U + Blue Trident) | El sensor puesto en el cuerpo de una persona | ninguna (comparte `vicon7` con Capture.U) | alta |
| Nexus Reports (ficha y tarjeta del catálogo en la solución de movimiento; ya no es tarjeta destacada) | Un informe real generado (páginas con gráficos de marcha) | `polygon1` (captura de Polygon) | media |
| Nexus Markerless (catálogo en la solución de movimiento) | Captura sin marcadores: persona en movimiento con el esqueleto superpuesto | ninguna (tarjeta de solo texto) | media |
| Vanguard (catálogo) | El sistema Vanguard (cámara o arreglo de cámaras) | ninguna (tarjeta de solo texto) | media |
| Shōgun (catálogo) | Pantalla de Shōgun con una captura en curso | ninguna (tarjeta de solo texto) | media |
| Tracker (catálogo) | Cámaras y software de Tracker en uso | ninguna (tarjeta de solo texto) | media |
| Cámaras Valkyrie, Vero y Viper (catálogo y galería de Nexus) | Una foto limpia de cada cámara, para distinguirlas | `vicon2` (solo Valkyrie, en la galería de Nexus) | media |
| Selector "Para quién": universidades (`audiencePhotos[1]`) | Un laboratorio universitario con investigadores y captura de movimiento | `vicon10` (corredora; sirve para ciencias del movimiento pero no es un laboratorio) | media |
| Selector "Para quién": alto rendimiento (`audiencePhotos[2]`) | Un deportista de élite en una prueba de rendimiento | `vicon6` (atleta con marcadores; encaja, mejorable) | baja |
| Selector "Para quién": hospitales (`audiencePhotos[0]`) | Evaluación vestibular en un hospital | `anna` (profesional con paciente y visor; encaja) | baja |
| Selector "Para quién": consultorios (`audiencePhotos[3]`) | Rehabilitación en un consultorio | `thera` (profesional con paciente; encaja) | baja |
| Bloque "Análisis de movimiento" de la home (`linePhoto.motion`) | Marcha o deporte medidos con captura de movimiento | `vicon6` (se repite en el selector de audiencia) | baja |

Notas:

- Las fotos de Vicon provisorias están en duotono azul a turquesa claro. Las nuevas pueden ir al mismo tratamiento para unificarlas con la marca, o sin tocar si son capturas de software.
- Las fotos con personas necesitan autorización de imagen del fabricante o de quien aparece.
