# Solicitudes de Kiro al desarrollador

Kiro debe enviar estas solicitudes al desarrollador que administra la licencia de Kiro y no publicar TutorIA hasta que estén resueltas. Ningún gasto sin autorización de Jeimy.

| # | Solicitud | Entregable | Bloquea |
| --- | --- | --- | --- |
| 1 | Crear el recurso **Speech** en Microsoft Azure con el plan gratuito F0 | Recurso creado; clave y región guardadas como variables de entorno `AZURE_SPEECH_KEY` y `AZURE_SPEECH_REGION`, nunca en el repositorio ni en el chat | Tarea 9 |
| 2 | Ejecutar `python azure/generar_audios_azure.py` (usa `guion-locucion.json`: 316 intervenciones, unos 23.000 caracteres; cabe en el plan gratuito) | Carpeta `azure/audio/` con 316 MP3 y `manifest.json`, copiada a `public/tutoria/audio/` | Tarea 9 |
| 3 | Escuchar una muestra por cápsula | Confirmación de que el texto es el aprobado y la voz corresponde: Gonzalo (Byte, Nexo, Lex, Nova, Locky) y Salome (Detective DQ, Emi) | Publicación |
| 4 | Confirmar la ubicación de TutorIA en concientic.com/laboratorios/tutoria y el hosting | Ruta y entorno de publicación | Tarea 1 |
| 5 | Configurar alertas de gasto en Azure y en el hosting | Alertas activas; tope de 100 USD al mes | Publicación |
| 6 | Nombrar una persona de respaldo para publicar | Nombre y accesos documentados | Publicación |
| 8 | Dar acceso a un Android de gama baja real (o a un servicio de pruebas en dispositivos ya incluido en las licencias actuales, sin costo nuevo) y a un iPhone con Safari | Capturas del flujo de TutorIA y de cada página en ambos equipos | Publicación de mobile first |
| 9 | Confirmar dónde se definen el encabezado, la barra de laboratorio y el banner de cookies (componentes compartidos) | Rutas de archivo para la tarea 3 de `mobile-first-concientic` | Tarea 3 |
| 7 | (Opcional) Si se usan métricas anónimas del piloto, proponer el servicio | Propuesta para autorización de Jeimy | Ninguna |

**Nota:** si el contenido de una cápsula cambia, se regenera solo el audio de esa intervención: el programa omite los archivos que ya existen, así que basta borrar los afectados y volver a ejecutarlo.
