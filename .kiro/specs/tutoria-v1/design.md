# Diseño: TutorIA v1

## Arquitectura
- Página `/laboratorios/tutoria` en el sitio Next.js existente. Todo el contenido es estático (JSON importado en tiempo de compilación) y el estado vive en el cliente.
- Sin backend en v1. Métricas del piloto opcionales y anónimas (ver Requisito 11).

```
/laboratorios/tutoria
 ├─ Encabezado (marca, «Letra grande»)
 ├─ Hero + Diagnóstico           ← content/diagnostico.json
 ├─ Ruta (plan por semanas + ejes) ← content/capsulas.json, ejes.json
 ├─ Mis retos                    ← content/retos.json
 └─ Reproductor de cápsula
     ├─ 1. Mira y escucha (conversación + audio)
     ├─ 2. Reto práctico
     └─ 3. Comprueba (mini evaluación)
```

## Modelo de datos (content/)
- `capsulas.json`: `id`, `eje` (E/I/H), `titulo`, `minutos`, `experto`, `curioso` (siempre `dq`), `fuentes` (claves de `fuentes.json`), `escenas[{titulo, lineas[{habla: experto|curioso, texto}]}]`, `ejemplos_por_familia{of,co,pr,cr,mo,ed,ot}`, `evaluacion[{pregunta, opciones[3], correcta, explicacion}]`. En `texto`, `@` = ejemplo de la familia; `{fam}` = nombre de la familia en minúsculas.
- `retos.json`: `por_familia{familia: [{id, titulo, situacion, decisiones[3]{pregunta, opciones[3], correcta: 0, explicacion}}]}`. Mezclar opciones con una permutación fija por `id` y decisión (el prototipo usa un generador lineal con semilla del hash de `familia+indice-decision`).
- `guardianes.json`, `fuentes.json`, `familias.json`, `ejes.json`, `diagnostico.json`.

## Estado en el navegador (localStorage, clave `tutoria.v1`)
```json
{ "diag": ["of","1","E","3"], "hechas": ["c1"], "retos": {"of": [0,3]}, "letraGrande": false }
```
Lectura y escritura dentro de `try/catch`; si falla, la sesión funciona en memoria.

## Reglas de la ruta
1. Orden de ejes según la tercera respuesta: E→[E,I,H], I→[I,E,H], H→[H,E,I].
2. Si nunca ha usado la IA y el primer eje no es E, «c1» va de primera.
3. Si la usa seguido, «c1» queda como opcional.
4. «c10» siempre al final.
5. Semanas = ceil(cápsulas no opcionales / cápsulas por semana). Fecha de cierre = hoy + semanas×7 − 1.

## Reproductor y audio
- Por intervención: crear `Audio` con la ruta del manifest (`/tutoria/` + valor). `timeupdate` → mostrar `texto.length × currentTime/duration` caracteres, cortando en el último espacio. `ended` → texto completo, pausa de 350 ms, siguiente intervención. Al terminar la escena, pausa de 700 ms y siguiente escena.
- Si falla un audio, intentar con las voces de Azure del navegador (solo Salome/Gonzalo es-CO); si no hay, mostrar el texto completo y el aviso del Requisito 5.3.
- Sin audio, la aparición automática del texto usa ~110 ms por palabra y 900 ms entre intervenciones.
- Un token de reproducción cancela animaciones y audio al cambiar de escena o detener.

## Componentes
| Componente | Responsabilidad |
| --- | --- |
| `Diagnostico` | 4 preguntas, barra, volver, mensaje de Byte |
| `Ruta` | Plan por semanas, ejes, estados |
| `Capsula` | Pestañas 1-2-3, cabecera, fuentes |
| `Conversacion` | Escenas, burbujas, animación, audio, «Ver todo» |
| `TarjetaGuardianes` | Experto y curioso, voz usada, aviso de Azure |
| `Reto` | 3 decisiones, retroalimentación, resumen |
| `MisRetos` | Grilla de 10 retos y reto abierto |
| `Evaluacion` | 3 preguntas, comprobar, siguiente o repasar |

## Diseño visual
- Fondo claro `#fbfcfd` con resplandores radiales verde y violeta; H1 con degradado oscuro (#008f70 → #0087a3 → #5a52e0); píldora «Laboratorio 04 · En entrenamiento» en #ddf7ef / #00785f.
- Radios 12 / 18 / 24 / 30 px; botones píldora con degradado de TutorIA y texto #0d1b2a.
- Cada Guardián con su color en avatar, burbuja y etiquetas (tabla en `product.md`).
- Ver `referencia/prototipo-v11/index.html` para medidas y estados exactos.

## Manejo de errores
- Sin internet o audio que no carga: texto completo y aviso; nunca pantalla vacía.
- localStorage bloqueado: funciona en memoria y avisa que el avance no se guardará.
