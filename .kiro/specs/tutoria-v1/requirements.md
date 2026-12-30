# Requisitos: TutorIA v1

## Introducción
TutorIA v1 lleva a producción el prototipo v12 aprobado por Jeimy (28 de diciembre de 2026) en concientic.com/laboratorios/tutoria. Contenido: 10 cápsulas, 70 retos y diagnóstico en `content/`. Referencia visual y de comportamiento: `referencia/prototipo-v12/index.html`.

## Requisito 1. Landing de TutorIA
**Historia:** Como persona que llega por primera vez, quiero entender qué ofrece TutorIA y empezar sin registrarme.
1. CUANDO la persona abre /laboratorios/tutoria, EL SISTEMA DEBE mostrar el título «Entiende la IA y prepárate para el trabajo que viene», los tres ejes con su Guardián y el diagnóstico en la misma pantalla.
2. EL SISTEMA DEBE usar el estilo claro de las landings de laboratorio (como Academia y Siginex), con el degradado de TutorIA (#00c49a → #00b4d8 → #6c63ff) y no el diseño oscuro del home.
3. EL SISTEMA NO DEBE pedir registro, nombre ni datos personales para empezar.
4. EL SISTEMA DEBE indicar que TutorIA es una IA de ConcienTIC para mayores de 18 años.

## Requisito 2. Diagnóstico
**Historia:** Como persona nueva, quiero armar mi ruta en un minuto.
1. EL SISTEMA DEBE presentar las 4 preguntas de `content/diagnostico.json`, una a la vez, con barra de avance y opción de volver.
2. CUANDO la persona responde la cuarta pregunta, EL SISTEMA DEBE armar la ruta y mostrar el mensaje de Byte con número de cápsulas, semanas y fecha estimada de cierre.
3. EL SISTEMA DEBE permitir «Cambiar respuestas» y reiniciar el diagnóstico.
4. EL SISTEMA DEBE guardar las respuestas solo en el navegador (localStorage).

## Requisito 3. Ruta
**Historia:** Como aprendiz, quiero ver qué sigue y cuándo termino.
1. EL SISTEMA DEBE ordenar los ejes según lo que la persona quiere resolver primero (E, I o H) y, si nunca ha usado la IA, poner «Qué es la IA y qué no es» de primera.
2. SI la persona usa la IA seguido, ENTONCES EL SISTEMA DEBE marcar «Qué es la IA y qué no es» como «Ya lo sabes · opcional».
3. «Tu plan de habilidades» DEBE ir siempre al final.
4. EL SISTEMA DEBE mostrar el plan por semanas (cápsulas por semana según la cuarta respuesta), con fechas, y las cápsulas por eje con estado: Sigue esta, Lista, Hecha, Opcional.
5. CUANDO una cápsula se completa, EL SISTEMA DEBE tacharla en el plan y marcarla como Hecha.

## Requisito 4. Conversación de la cápsula
**Historia:** Como aprendiz, quiero entender con una conversación corta entre dos Guardianes.
1. EL SISTEMA DEBE mostrar cada escena con su título y las intervenciones del experto (izquierda) y de Detective DQ (derecha), con avatar, nombre y color del Guardián.
2. EL SISTEMA DEBE hacer aparecer las intervenciones una por una (indicador de «escribiendo» y luego el texto palabra por palabra) para que la pantalla no sea monótona.
3. CUANDO suena el audio, EL SISTEMA DEBE sincronizar el texto con el avance del audio (proporción tiempo actual / duración) y resaltar la intervención activa.
4. EL SISTEMA DEBE ofrecer «Anterior», «Siguiente», «Ver todo» y «Escuchar»/«Detener voz».
5. SI el usuario tiene `prefers-reduced-motion`, ENTONCES EL SISTEMA DEBE mostrar cada intervención completa sin animación.
6. En la última escena, EL SISTEMA DEBE reemplazar `@` por el ejemplo de la familia de oficio y `{fam}` por el nombre de la familia en minúsculas.
7. EL SISTEMA DEBE mostrar las fuentes de la cápsula con enlace y aviso «(en inglés)» cuando aplique.

## Requisito 5. Voz (solo Azure)
**Historia:** Como aprendiz, quiero escuchar voces naturales y coherentes con cada personaje.
1. EL SISTEMA DEBE reproducir los MP3 de `public/tutoria/audio/` según `manifest.json` y la clave de intervención.
2. EL SISTEMA DEBE usar Gonzalo para Byte, Nexo, Lex, Nova y Locky, y Salome para Detective DQ y Emi.
3. SI no hay audio para una cápsula y el navegador no tiene las voces de Azure (Salome y Gonzalo, es-CO), ENTONCES EL SISTEMA NO DEBE usar ninguna otra voz y DEBE mostrar «Narración con voces de Azure: ábrelo en Microsoft Edge o espera los audios generados».
4. EL SISTEMA DEBE mostrar debajo de cada personaje la voz que usa (por ejemplo, «Voz: Gonzalo · Azure, audio generado»).
5. El ritmo de lectura DEBE ser normal (velocidad 1).

## Requisito 6. Reto práctico guiado
**Historia:** Como aprendiz, quiero practicar con casos reales de mi oficio.
1. EL SISTEMA DEBE presentar en cada cápsula el siguiente reto no hecho de la familia de oficio (`content/retos.json`).
2. Cada reto DEBE tener 3 decisiones (cómo se lo pides a la IA, qué haces con los datos, cómo compruebas), una a la vez, con 3 opciones en orden fijo mezclado por reto.
3. CUANDO la persona elige, EL SISTEMA DEBE marcar la correcta en verde y, si falló, la suya en naranja, y mostrar la explicación del Guardián.
4. AL terminar, EL SISTEMA DEBE mostrar cuántas acertó y guardar el reto como hecho.
5. EL SISTEMA DEBE permitir «Saltar el reto por ahora».

## Requisito 7. Mis retos
1. EL SISTEMA DEBE mostrar los 10 retos de la familia de oficio con estado Hecho / Por hacer y cuántos lleva.
2. CUANDO la persona abre un reto, EL SISTEMA DEBE mostrarlo con Nexo como guía y ofrecer «Siguiente reto» al terminar.

## Requisito 8. Mini evaluación
1. EL SISTEMA DEBE presentar 3 preguntas de selección y habilitar «Comprobar respuestas» cuando las 3 tienen respuesta.
2. CUANDO comprueba, EL SISTEMA DEBE marcar correctas e incorrectas con su explicación.
3. SI acierta 2 o más, ENTONCES EL SISTEMA DEBE marcar la cápsula como hecha y ofrecer la siguiente.
4. SI acierta menos de 2, ENTONCES Emi DEBE proponer repasar el video, con la opción de seguir de todos modos.

## Requisito 9. Salud mental
1. EL SISTEMA NO DEBE ofrecer acompañamiento, conversación ni consejos en temas de salud mental.
2. Cualquier texto relacionado DEBE remitir a un profesional de la salud y a las líneas de atención de la ciudad o el país, sin dar números.

## Requisito 10. Accesibilidad y celular
1. EL SISTEMA DEBE funcionar en celulares de gama baja con datos móviles: primera carga liviana, audios cargados bajo demanda.
2. EL SISTEMA DEBE ofrecer «Letra grande», navegación por teclado, foco visible y contraste AA.
3. Los subtítulos (texto de la conversación) DEBEN estar siempre disponibles.

## Requisito 11. Privacidad y gasto
1. EL SISTEMA NO DEBE enviar a servidores el texto que la persona escriba ni sus respuestas, salvo métricas anónimas autorizadas por Jeimy.
2. Ningún servicio con costo DEBE activarse sin autorización de Jeimy; tope de 100 USD al mes.

## Requisito 12. Ruta y cápsula en celular (mobile first, crítica)
Fuente: auditoría en producción de /laboratorios/tutoria/ruta el 30 de diciembre de 2026 y prototipo v12.
1. CUANDO el ancho sea menor a 760 px y la persona abra una cápsula, EL SISTEMA DEBERÁ mostrarla como vista enfocada a pantalla completa, ocultando la ruta y el resto de la página (no un contenedor fijo con scroll propio), con una barra superior fija con «← Mi ruta» y el título de la cápsula.
2. CUANDO la persona toque «← Mi ruta», pulse Escape o termine con «Ver mi ruta», EL SISTEMA DEBERÁ cerrar la vista, detener la narración y volver a la sección de la ruta.
3. CUANDO el ancho sea menor a 760 px, EL SISTEMA DEBERÁ mostrar las acciones de cada fase en una barra fija abajo (con `env(safe-area-inset-bottom)`): Anterior · Escuchar · Ver todo · Siguiente/Ir al reto en la conversación; las acciones del reto; «Comprobar respuestas» en la evaluación. Cada botón con 50 px de alto como mínimo.
4. EL SISTEMA DEBERÁ mostrar las burbujas con avatar de 32 px y ancho hasta `calc(100% - 40px)`, sin el marco interno de la pantalla de video en celular.
5. CUANDO aparezca una línea nueva de la conversación, EL SISTEMA DEBERÁ desplazar la vista para que no quede detrás de la barra de acciones (respetando `prefers-reduced-motion`).
6. EL SISTEMA DEBERÁ mostrar las pestañas en una línea con etiquetas cortas en celular: «1 Mira», «2 Reto», «3 Comprueba».
7. EL SISTEMA DEBERÁ mostrar el aviso de narración (cuando no haya audios ni voces de Azure) fuera de la barra de acciones, una sola vez.
8. EL SISTEMA DEBERÁ ocultar en celular la tarjeta lateral de Guardianes y la nota del prototipo, y no repetir en /ruta el mensaje de Byte de la landing.
9. CUANDO cambie la escena o la fase, EL SISTEMA DEBERÁ volver al inicio de la vista.
10. En escritorio (≥ 760 px) EL SISTEMA DEBERÁ conservar el comportamiento actual (reproductor junto a la tarjeta de Guardianes).
