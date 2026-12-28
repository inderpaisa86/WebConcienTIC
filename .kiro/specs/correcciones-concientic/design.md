# Diseño: correcciones en concientic.com

## Enfoque
1. Buscar en el repositorio todas las apariciones antes de editar: textos de eras («Antes de 1950», «1950–1969», «1970–1996», «1997–2016», «2017–2023», «2024–2026», «Inviernos»), la lista de roles de TutorIA, frases como «pregúntale», «chat», «respuestas en vivo» asociadas a TutorIA, y textos de bienestar o salud mental.
2. Si las eras están en un archivo de datos, cambiar el dato una vez; si están repetidas en componentes, unificarlas en un solo archivo de datos `eras` y usarlo en todos.
3. La landing de TutorIA se rehace con los componentes del spec `tutoria-v1` (hero y ejes); esta corrección solo asegura que no queden roles ni textos antiguos.

## Datos de las eras
```json
[
 {"id":"raices","nombre":"Raíces","anios":"1943–1955"},
 {"id":"nacimiento","nombre":"Nacimiento","anios":"1956–1973"},
 {"id":"inviernos","nombre":"Inviernos y sistemas expertos","anios":"1974–1993"},
 {"id":"aprendizaje","nombre":"Aprendizaje","anios":"1993–2016"},
 {"id":"generativa","nombre":"Generativa","anios":"2017–2024"},
 {"id":"agentica","nombre":"Agéntica","anios":"2025–2026"},
 {"id":"criterio","nombre":"Criterio","anios":"Desde hoy"}
]
```

## Verificación
- Captura antes y después de cada página afectada.
- Búsqueda final en el repositorio: cero apariciones de las fechas antiguas y de los roles antiguos de TutorIA.
