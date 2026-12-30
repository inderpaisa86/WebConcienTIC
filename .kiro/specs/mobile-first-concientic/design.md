# Diseño: mobile first en concientic.com

## Enfoque
- Estilos base para celular; `@media (min-width: 760px)` y `(min-width: 1024px)` amplían. No se crean componentes nuevos salvo el acordeón si no existe.
- Primero se arreglan los componentes compartidos (encabezado, barra de laboratorio, banner de cookies, botón y enlace con flecha, tarjetas), porque corrigen todas las páginas a la vez.

## Componentes compartidos
| Componente | Cambio en celular |
|---|---|
| Encabezado | Alto ≤ 64 px. Botón «Menú» de 44 px que cambia a «Cerrar»; menú con enlaces a cada laboratorio; foco atrapado; Escape cierra. |
| Barra del laboratorio | Se oculta al bajar y reaparece al subir, o se integra al encabezado. Enlace «← TutorIA» y similares con 44 px. |
| Banner de cookies | Abajo, ≤ 120 px, botones «Rechazar» y «Aceptar» del mismo tamaño (44 px). |
| Enlace con flecha («Conocer X →», «Ir a…», «Ver programas →») | `display:inline-flex; align-items:center; min-height:44px; padding-block:10px`. |
| Botones «Era anterior/siguiente», «Ver detalle +» | `min-height:44px`; separación de 8 px. |
| Tokens de texto | Cuerpo 16 px; etiqueta mínima 14 px (reemplazar 11, 12 y 13 px). |
| Grids | `grid-template-columns: minmax(0,1fr)` en celular; hijos con `min-width:0`; `overflow-wrap:anywhere` en títulos largos. |
| Animación de aparición | ≤ 300 ms, opacidad inicial nunca menor a 1 sin JS; `prefers-reduced-motion` la desactiva. |
| Carrusel de Guardianes (`.v14-squad`) | Mantener scroll con snap; añadir puntos o flecha y `scroll-padding` para que asome la siguiente tarjeta. |

## Por página
- **Academia:** causa del corte: hijo de grid/flex con `min-width:auto`. Aplicar el patrón de grids arriba; verificar H1, párrafo, «Cómo enseñamos» y `ac-ficha`.
- **Home:** acortar con acordeones o con «Ver más»; CTA «Explora los laboratorios» antes de y = 600 con el banner visible.
- **Laboratorios:** subir el primer CTA (hoy y = 777).
- **TutorIA landing:** diagnóstico en la primera o segunda pantalla; secciones de eras y biblioteca en acordeón.
- **Siginex, DQNexus, Emprendimiento creativo:** herramienta o índice arriba; bloques largos en acordeón; textos de 11–13 px a 14–16 px.
- **DQUILIBRIO:** solo texto de 11–13 px y logo de inicio de 36 px → 44 px.
- **/laboratorios/tutoria/ruta:** ver spec `tutoria-v1`, Requisito 12 (vista enfocada de la cápsula).
