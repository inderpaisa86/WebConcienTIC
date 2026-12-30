# Tareas: mobile first en concientic.com

Ejecución directa con Kiro. No se reescribe texto aprobado. No se publica sin la aprobación de Jeimy.

- [ ] 1. Medición inicial: correr `tools/auditoria-mobile.js` en 375 × 812 en cada página de `docs/auditoria-mobile-first.md` y guardar el resultado y una captura.
- [ ] 2. Academia (crítica)
  - [ ] 2.1 Encontrar el grid/flex que desborda y aplicar `minmax(0,1fr)` y `min-width:0`.
  - [ ] 2.2 Verificar que `cortados` queda vacío y `anchoScroll` = 375.
  - _Requisito: 1_
- [ ] 3. Componentes compartidos
  - [ ] 3.1 Encabezado ≤ 64 px y menú («Cerrar», foco, Escape, enlaces a laboratorios).
  - [ ] 3.2 Barra del laboratorio que se oculta al bajar o se integra al encabezado.
  - [ ] 3.3 Banner de cookies abajo, ≤ 120 px, botones iguales de 44 px.
  - [ ] 3.4 Enlace con flecha y botones pequeños a 44 px.
  - [ ] 3.5 Tokens de texto: mínimo 14 px, cuerpo 16 px, inputs 16 px.
  - [ ] 3.6 Animación de aparición ≤ 300 ms y `prefers-reduced-motion`.
  - _Requisitos: 2, 3, 4, 5, 7, 8_
- [ ] 4. Primera pantalla y longitud
  - [ ] 4.1 Home: CTA antes de y = 600 con banner visible; acortar a ≤ 8 pantallas.
  - [ ] 4.2 Laboratorios: subir el primer CTA.
  - [ ] 4.3 TutorIA, Siginex, DQNexus, Emprendimiento: herramienta arriba y acordeones.
  - [ ] 4.4 Carrusel de Guardianes con indicador.
  - _Requisitos: 6, 7_
- [ ] 5. Verificación final (obligatoria)
  - [ ] 5.1 Correr `tools/auditoria-mobile.js` en 375 × 812 y 360 × 740 en todas las páginas; cumplir los criterios de `.kiro/steering/mobile-first.md`.
  - [ ] 5.2 Revisar escritorio a 1200 px.
  - [ ] 5.3 Probar en un Android de gama baja real y en Safari de iPhone.
  - [ ] 5.4 Entregar a Jeimy tabla antes/después con capturas y pedir su aprobación antes de publicar.
  - _Requisito: 9_
