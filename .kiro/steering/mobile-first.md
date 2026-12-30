---
inclusion: always
---
# Mobile first (prioridad número 1)

El celular es la pantalla principal de quienes usan ConcienTIC. Todo cambio, componente o página se diseña primero para 375 × 812 y después se amplía a escritorio. Ninguna tarea se da por terminada sin pasar la lista de verificación de este archivo.

## Reglas
### Estructura y lectura
1. Diseña a 375 × 812 primero. Prueba también 360 × 740 (Android de gama baja) y 414 × 896.
2. Nada se corta ni sale por la derecha. En grids y flex usa `minmax(0,1fr)` y `min-width:0` en los hijos; `overflow-wrap:anywhere` en textos largos (URLs, palabras largas).
3. Texto de lectura ≥ 16 px; nada menor a 14 px (etiquetas y fuentes incluidas). Interlineado 1.45–1.6.
4. Inputs, selects y textareas a 16 px como mínimo (evita el zoom automático de iOS).
5. Una sola columna en celular. Las tarjetas laterales (aside) van abajo o se ocultan si repiten información.
6. Páginas cortas: meta ≤ 8 pantallas de alto en celular. Lo largo va en acordeones, pestañas o páginas aparte.
7. Contraste AA (4.5:1 texto normal, 3:1 texto grande). Los degradados se revisan en su punto más claro.

### Toque y navegación
8. Áreas de toque ≥ 44 × 44 px (meta 48), con 8 px de separación. Aplica a enlaces «Conocer X →», «Ver detalle», «Era anterior/siguiente», menú y pie de página.
9. Máximo una barra fija arriba, de ≤ 64 px. Si un laboratorio necesita su propia barra, se fusiona con el encabezado o se oculta al hacer scroll hacia abajo.
10. Las acciones principales de un flujo (Anterior / Escuchar / Siguiente, Enviar, Continuar) van en una barra fija abajo, en la zona del pulgar, con `env(safe-area-inset-bottom)`.
11. El menú abierto cambia su etiqueta a «Cerrar», atrapa el foco y se cierra con Escape. Incluye enlaces directos a cada laboratorio.
12. Pestañas en una sola línea: etiquetas cortas en celular («1 Mira · 2 Reto · 3 Comprueba») o scroll horizontal con indicador.

### Primera pantalla
13. El CTA principal se ve sin hacer scroll (y < 600 px en 375 × 812), con el banner de cookies visible.
14. El banner de cookies no tapa el CTA: va abajo, ≤ 120 px de alto, botones de 44 px, y «Rechazar» tan visible como «Aceptar».
15. En un laboratorio, la herramienta (diagnóstico, autodiagnóstico) aparece en la primera o segunda pantalla, no después de todo el contenido.

### Flujos tipo app (cápsulas, retos, diagnósticos)
16. En celular, abrir una cápsula o un reto es una vista enfocada a pantalla completa: barra superior con «← Volver» y título, contenido y barra de acciones abajo. Nunca se abre debajo de una lista larga. Se implementa ocultando el resto de la página (no con un contenedor fijo con scroll propio).
17. Burbujas de conversación: avatar de 32 px y burbuja de hasta `calc(100% - 40px)`. Sin marcos internos que roben ancho.
18. Cuando aparece texto nuevo, la vista lo sigue sin quedar detrás de la barra de acciones.
19. Avisos (como «Narración con voces de Azure…») van fuera de la barra de acciones y no se repiten.

### Rendimiento y movimiento
20. Imágenes con `srcset`/tamaño adecuado y `loading="lazy"` fuera de la primera pantalla; ninguna imagen > 2× su ancho mostrado.
21. Animaciones de aparición al hacer scroll: cortas (≤ 300 ms), que no dejen contenido desvanecido y desactivadas con `prefers-reduced-motion`.
22. `<meta name="viewport" content="width=device-width,initial-scale=1">` y nunca `user-scalable=no`.

## Cómo verificar
1. Abrir la página en 375 × 812 (y 360 × 740), rechazar cookies opcionales.
2. Ejecutar `tools/auditoria-mobile.js` en la consola.
3. Criterios para aprobar: `anchoScroll` = ancho de la vista, `cortados` vacío, `toquesPequenos` = 0 en el contenido (los del pie se corrigen también), `textoMenor14` vacío, `inputsMenor16` = 0, suma de `fijos` ≤ 64 px arriba + barra de acciones abajo, `ctaY` < 600, `pantallas` ≤ 8.
4. Tomar capturas de la primera pantalla con cookies, del menú abierto y del flujo principal completo.

## Lista obligatoria antes de cerrar una tarea
- [ ] Revisado en 375 × 812 y 360 × 740, con capturas.
- [ ] Script de auditoría sin fallas, o cada falla anotada con su arreglo.
- [ ] Primera pantalla: CTA visible con el banner de cookies.
- [ ] Una barra fija arriba ≤ 64 px; acciones del flujo abajo.
- [ ] Toques ≥ 44 px; texto ≥ 16 px (mínimo 14); inputs 16 px.
- [ ] Nada cortado a la derecha.
- [ ] Flujos tipo app en vista enfocada en celular.
- [ ] `prefers-reduced-motion` respetado.
- [ ] Escritorio sigue funcionando (revisión rápida a 1200 px).
