# Auditoría mobile first · concientic.com y TutorIA

Fecha: 30 de diciembre de 2026. Vista de 375 × 812 (celular), cookies opcionales rechazadas. Script: `tools/auditoria-mobile.js`. Reglas: `.kiro/steering/mobile-first.md`.

## Resumen

| Prioridad | Hallazgo | Dónde | Spec y tarea |
|---|---|---|---|
| Crítica | El contenido se corta a la derecha (llega a 449 px en una vista de 375) | /laboratorios/academia | mobile-first-concientic · 2 |
| Crítica | El reproductor de cápsulas aparece debajo de toda la ruta (y ≈ 3549) y los botones quedan bajo el borde: hay que hacer scroll en medio de la conversación | /laboratorios/tutoria/ruta | tutoria-v1 · 11 |
| Alta | Hasta 281 px fijos de 812: encabezado 76 + barra del laboratorio 59 + cookies 146, que tapan el CTA | laboratorios y home | mobile-first-concientic · 3.1–3.3 |
| Alta | Áreas de toque de 18–23 px: menú, «Conocer X →», «Era anterior/siguiente», «Ver detalle +», «← TutorIA» | todo el sitio | mobile-first-concientic · 3.4 |
| Alta | Páginas muy largas: home 18,2 pantallas, DQNexus 21,2, Emprendimiento 19,2, Siginex 17,9, Academia 15,5, TutorIA 12,5 | todo el sitio | mobile-first-concientic · 4 |
| Media | Texto de 11–13 px: DQNexus 74 casos, Siginex 62, Emprendimiento 49, Academia 40, home 33 | todo el sitio | mobile-first-concientic · 3.5 |
| Media | Burbujas de conversación estrechas (avatar + 80 %) y pestañas en dos líneas | /ruta | tutoria-v1 · 11.3–11.4 |
| Media | Animaciones de aparición dejan contenido desvanecido al hacer scroll | TutorIA y laboratorios | mobile-first-concientic · 3.6 |
| Media | Carrusel de Guardianes sin indicación de que se desliza | / | mobile-first-concientic · 4.4 |
| Baja | El botón del menú dice «Menú» aun abierto; el menú no lista los laboratorios | encabezado | mobile-first-concientic · 3.1 |
| Baja | Mensaje de Byte repetido entre la landing y /ruta | TutorIA | tutoria-v1 · 11.4 |

## Por página

**Home (/)**. 18,2 pantallas. CTA en y = 648, tapado por el banner de cookies (146 px, botones de 28 px). Enlaces «Conocer Siginex/DQNexus/TutorIA/la Academia →» de 23 px. 33 textos de 12–13 px. Carrusel `.v14-squad` con scroll horizontal y snap, sin puntos ni flecha.

**Laboratorios (/laboratorios)**. 5,9 pantallas (bien). Primer CTA en y = 777. «Conocer X →» de 22 px. 20 textos de 12 px.

**TutorIA (/laboratorios/tutoria)**. 12,5 pantallas. El diagnóstico funciona en celular. Tres barras fijas (135 px más las cookies). «Ir a la Biblioteca →», «Ver programas →», «← Era anterior», «Era siguiente →» de 22 px. 7 textos de 11 px y 11 de 12 px.

**Ruta (/laboratorios/tutoria/ruta)**. 8,7 pantallas. La cápsula se abre al final de la lista. Controles dispersos («Anterior» en y 4307, aviso de Azure, «Ver todo/Siguiente» en 4461). Pestañas en dos líneas. «← TutorIA» de 20 px.

**Academia (/laboratorios/academia)**. Crítico: H1, párrafo, «Cómo enseñamos» y tarjetas `ac-ficha` miden 434 px y salen por la derecha. Causa probable: un hijo de grid o flex con `min-width:auto`. 15,5 pantallas; 40 textos de 12 px.

**Siginex**. 17,9 pantallas; 62 textos de 11–13 px; sin cortes.

**DQNexus**. 21,2 pantallas; 74 textos de 11–13 px; botones de 40 px (subir a 44).

**Emprendimiento creativo**. 19,2 pantallas; 15 toques pequeños («Ver detalle +» de 19 px); 49 textos de 12–13 px.

**DQUILIBRIO (atención y plantilla compartida)**. Bien: 10,6 pantallas, sin cortes, viewport correcto; logo de inicio de 36 px y 20 textos de 11–13 px.

## Lo que ya resuelve el prototipo v12 (referencia para producción)

- La cápsula se abre como vista enfocada a pantalla completa en celular, con «← Mi ruta» y el título arriba.
- Barra fija abajo con Anterior / Escuchar / Ver todo / Siguiente, también en el reto y en la evaluación.
- Burbujas a todo el ancho (avatar de 32 px), sin marco interno.
- Pestañas cortas en una línea: «1 Mira · 2 Reto · 3 Comprueba».
- Aviso de Azure fuera de la barra de botones.
- La conversación sigue el texto nuevo sin quedar detrás de la barra.
- Opciones del diagnóstico y botones de 48 px; inputs a 16 px.
- Escritorio sin cambios.
