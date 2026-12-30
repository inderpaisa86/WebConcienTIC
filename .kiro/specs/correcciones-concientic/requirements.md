# Requisitos: correcciones en concientic.com

## Introducción
Correcciones aprobadas por Jeimy para ejecución directa con Kiro. Aplican en todo el sitio donde aparezcan (home, landing de TutorIA, Academia, línea de tiempo y cualquier otra página).

## Requisito 1. Línea de tiempo de la IA
1. EL SITIO DEBE mostrar siete eras con estos nombres y fechas exactos:
   | # | Era | Años |
   | --- | --- | --- |
   | 1 | Raíces | 1943–1955 |
   | 2 | Nacimiento | 1956–1973 |
   | 3 | Inviernos y sistemas expertos | 1974–1993 |
   | 4 | Aprendizaje | 1993–2016 |
   | 5 | Generativa | 2017–2024 |
   | 6 | Agéntica | 2025–2026 |
   | 7 | Criterio | Desde hoy (cierre) |
2. EL SITIO DEBE reemplazar las eras actuales (Antes de 1950, 1950–1969, 1970–1996, 1997–2016, 2017–2023, 2024–2026).
3. El corte entre Generativa y Agéntica DEBE estar en 2025.
4. El nombre de la tercera era DEBE ser «Inviernos y sistemas expertos».

## Requisito 2. Landing de TutorIA
1. Los roles actuales de la landing DEBEN reemplazarse por las siete familias de oficio: Oficina y administración; Comercio y ventas; Contabilidad, finanzas o derecho; Creatividad o emprendimiento; Oficios, campo o cuidado; Educación; Busco empleo, estoy pensionado o en casa.
2. La landing DEBE usar el estilo claro de laboratorio (como Academia y Siginex), no el del home.
3. El mensaje DEBE describir el foco actual: rutas de cápsulas de máximo 10 minutos sobre qué es la IA, su impacto en el trabajo y las habilidades para adquirir, cambiar y potenciar.

## Requisito 3. Referencias obsoletas
1. EL SITIO NO DEBE describir a TutorIA como chat de preguntas y respuestas ni prometer respuestas en vivo.
2. EL SITIO NO DEBE ofrecer acompañamiento en salud mental. Cualquier texto relacionado DEBE remitir a un profesional de la salud y a las líneas de atención de la ciudad o el país, sin números.

## Requisito 4. Coherencia de marca
1. Los Guardianes DEBEN conservar nombre, color y competencia del manual de marca v2.0 (tabla en `.kiro/steering/product.md`).


## Requisito mobile first
1. CUANDO el ancho sea menor a 760 px, EL SISTEMA DEBERÁ cumplir en cada página corregida las reglas de `.kiro/steering/mobile-first.md` y los criterios de `tools/auditoria-mobile.js`.
