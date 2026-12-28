---
inclusion: always
---
# Tecnología

## Base
- TutorIA vive en **concientic.com/laboratorios/tutoria**. El sitio actual usa Next.js (sirve imágenes por `/_next/image`). Sigue las convenciones del repositorio existente (enrutador, estilos, componentes); si hay diferencias con este documento, manda el repositorio y se anota la decisión.
- TutorIA v1 es **contenido estático**: todo sale de los JSON de `content/` y de los audios en `public/tutoria/audio/`. No hay llamadas a modelos de IA, ni base de datos obligatoria, ni registro de usuarios.
- **Progreso** (diagnóstico, cápsulas hechas, retos hechos) en `localStorage` del navegador, con lectura y escritura dentro de `try/catch`. Sin datos personales.
- **Métricas del piloto (opcional, requiere autorización de Jeimy):** eventos anónimos agregados (cápsula completada, aciertos, reto hecho, familia de oficio). Nunca texto escrito por la persona. Si se usa un servicio externo, solo con autorización previa y plan gratuito.

## Voz
- Audios MP3 generados una sola vez con Azure AI Speech (`azure/generar_audios_azure.py`) y servidos como archivos estáticos. `public/tutoria/audio/manifest.json` mapea clave → archivo.
- Clave de intervención: `{capsula}-{escena}-{linea}`; si la línea depende de la familia de oficio, se agrega `-{familia}` (ej. `c1-4-1-co`).
- Si el navegador expone voces de Azure (Microsoft Edge, nombres con «Salome» o «Gonzalo» y `lang` es-CO) se pueden usar con `speechSynthesis` como respaldo. Cualquier otra voz está prohibida.
- Secretos: `AZURE_SPEECH_KEY` y `AZURE_SPEECH_REGION` solo como variables de entorno en la máquina que genera los audios. Nunca en el repositorio ni en el cliente.

## Calidad
- Diseño primero para celular, imágenes livianas (webp), sin dependencias pesadas.
- Accesibilidad: contraste AA, navegación por teclado, `aria-live` para la conversación, respeta `prefers-reduced-motion`, botón de letra grande, subtítulos siempre visibles.
- Tipografías del sistema de diseño: Poppins (títulos) e Inter (texto).
