---
inclusion: always
---
# Estructura del paquete

| Ruta | Contenido |
| --- | --- |
| `.kiro/specs/tutoria-v1/` | Requisitos, diseño y tareas de TutorIA v1 |
| `.kiro/specs/correcciones-concientic/` | Correcciones del sitio para ejecución directa |
| `content/` | Contenido aprobado en JSON: cápsulas, retos, diagnóstico, guardianes, fuentes, familias, ejes |
| `public/tutoria/guardianes/` | Avatares de los 7 Guardianes (webp) |
| `azure/` | Programa de generación de audios y guion de locución (316 intervenciones) |
| `referencia/prototipo-v11/` | Prototipo aprobado por Jeimy: es la referencia de comportamiento y textos |
| `docs/solicitudes-al-desarrollador.md` | Lo que Kiro debe pedir al desarrollador antes de publicar |

## Reglas para Kiro
- El texto de `content/` está aprobado: no se reescribe ni se resume. Cualquier cambio de texto lo aprueba Jeimy.
- El prototipo en `referencia/` define el comportamiento esperado; el código de producción puede ser distinto, pero el resultado visible debe coincidir.
- Ubicar los componentes de TutorIA dentro de la sección de laboratorios del sitio, con nombres en español cuando el repositorio lo permita.
