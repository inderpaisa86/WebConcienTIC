# Requisitos: mobile first en concientic.com

Fuente: auditoría del 30 de diciembre de 2026 en 375 × 812 (`docs/auditoria-mobile-first.md`). Prioridad: número 1.

## Requisito 1. Nada cortado (crítica)
1. CUANDO el ancho sea menor a 760 px, EL SISTEMA DEBERÁ mostrar todo el contenido de /laboratorios/academia dentro del ancho de la vista (hoy el H1, el párrafo, «Cómo enseñamos» y las tarjetas `ac-ficha` llegan a 409–449 px).
2. EL SISTEMA DEBERÁ mantener `document.documentElement.scrollWidth` igual al ancho de la vista en todas las páginas.

## Requisito 2. Una sola barra fija arriba (alta)
1. CUANDO el ancho sea menor a 760 px, EL SISTEMA DEBERÁ mostrar como máximo una barra fija arriba de 64 px o menos (hoy: encabezado 76 px + barra del laboratorio 59 px).
2. CUANDO la persona haga scroll hacia abajo en un laboratorio, EL SISTEMA DEBERÁ ocultar la barra del laboratorio o fusionarla con el encabezado.

## Requisito 3. Banner de cookies (alta)
1. EL SISTEMA DEBERÁ mostrar el banner de cookies abajo, con 120 px de alto como máximo y botones de 44 px.
2. EL SISTEMA DEBERÁ dar a «Rechazar» la misma visibilidad que a «Aceptar».
3. CUANDO el banner esté visible, EL SISTEMA DEBERÁ dejar visible el CTA principal de la primera pantalla.

## Requisito 4. Áreas de toque (alta)
1. EL SISTEMA DEBERÁ dar 44 × 44 px como mínimo a todo enlace o botón: «Conocer X →» (hoy 22–23 px), «Era anterior/siguiente» (22 px), «Ir a la Biblioteca →», «Ver programas →» (22 px), «Ver detalle +» (19 px), menú (18 px), «← TutorIA» (20 px), botones de cookies (28 px), pie de página.

## Requisito 5. Texto legible (media)
1. EL SISTEMA DEBERÁ usar 16 px para texto de lectura y no menos de 14 px para etiquetas, fuentes y notas (hoy hay textos de 11–13 px en todas las páginas: DQNexus 74, Siginex 62, Emprendimiento 49, Academia 40, home 33).
2. EL SISTEMA DEBERÁ usar 16 px en inputs, selects y textareas.

## Requisito 6. Primera pantalla y longitud (alta)
1. CUANDO el ancho sea menor a 760 px, EL SISTEMA DEBERÁ mostrar el CTA principal con su parte superior antes de y = 600 px.
2. En los laboratorios con herramienta (TutorIA, Siginex, DQNexus), EL SISTEMA DEBERÁ mostrar la herramienta en la primera o segunda pantalla.
3. EL SISTEMA DEBERÁ reducir la altura en celular a 8 pantallas o menos con acordeones, pestañas o páginas aparte (hoy: home 18,2; DQNexus 21,2; Emprendimiento 19,2; Siginex 17,9; Academia 15,5; TutorIA 12,5). El texto aprobado no se reescribe; solo se reorganiza.

## Requisito 7. Navegación (baja)
1. CUANDO el menú esté abierto, EL SISTEMA DEBERÁ mostrar «Cerrar», atrapar el foco y cerrarse con Escape.
2. EL SISTEMA DEBERÁ incluir en el menú enlaces directos a cada laboratorio.
3. EL SISTEMA DEBERÁ indicar que el carrusel de Guardianes de la home se desliza (puntos o flecha y la siguiente tarjeta asomada).

## Requisito 8. Movimiento (media)
1. EL SISTEMA DEBERÁ limitar las animaciones de aparición a 300 ms sin dejar contenido desvanecido.
2. CUANDO la persona tenga `prefers-reduced-motion: reduce`, EL SISTEMA DEBERÁ mostrar todo sin animación.

## Requisito 9. Escritorio
1. EL SISTEMA DEBERÁ conservar el diseño actual de escritorio (≥ 1024 px) salvo los arreglos de contraste y toque.
