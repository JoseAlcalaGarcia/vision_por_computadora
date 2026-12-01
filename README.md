# Laboratorio CV — Fase 2: Seguimiento de manos

Prototipo web local de detección de hasta dos manos usando MediaPipe Tasks Vision Hand Landmarker.

## Seguridad y alcance
- No conecta a REST, WebSocket, AWS, RDS ni hardware.
- No graba ni transmite video.
- La cámara solo se abre tras pulsar **Iniciar cámara** y conceder permiso.
- La cámara se cierra al pulsar Cerrar cámara o al ocultarse la página.

## Requisitos
- Navegador moderno con cámara.
- Contexto seguro: `localhost` o HTTPS.
- Conexión a Internet para cargar la librería, WASM y modelo desde CDN.
- Se recomienda GPU WebGL disponible. El código usa delegado GPU.

## Ejecutar localmente
Desde la carpeta del proyecto:

### Python
```bash
python -m http.server 5500
```
Abre `http://localhost:5500`.

### VS Code
Usa Live Server y abre la raíz del proyecto.

## Archivos
- `src/camera.js`: permisos, stream y liberación de tracks.
- `src/hand-tracker.js`: carga de MediaPipe y detección VIDEO.
- `src/drawing.js`: dibujo de conexiones/landmarks y tamaño Canvas.
- `src/ui.js`: actualizaciones de interfaz.
- `src/main.js`: ciclo requestAnimationFrame y coordinación.
- `src/config.js`: versiones y parámetros del modelo.

## Ajustes iniciales
- `numHands`: 2
- `runningMode`: VIDEO
- Detección: 0.55
- Presencia: 0.55
- Seguimiento: 0.50
- Delegado: GPU
- Canvas espejo horizontal para coincidir con la vista selfie.

## Nota sobre lateralidad
El video se presenta en espejo. La etiqueta de lateralidad de MediaPipe puede depender de la convención de entrada. Valida izquierda y derecha frente a la cámara antes de usar esa información en el motor de gestos. Esta fase solo muestra etiquetas y no las usa para controlar nada.

## Pruebas manuales
1. Iniciar cámara y aceptar permiso.
2. Mostrar una mano: debe dibujar 21 landmarks.
3. Mostrar ambas manos: debe dibujar ambas.
4. Retirar las manos: el conteo vuelve a cero.
5. Cerrar cámara: el indicador cambia, se limpian overlays y el stream se libera.
6. Ocultar la pestaña: se detiene cámara y seguimiento.
7. Bloquear permiso: se muestra un error sin simular detección.

## Limitaciones
- No se ejecutaron pruebas de navegador en este entregable.
- La carga del modelo requiere Internet.
- En dispositivos sin soporte GPU, el inicializador puede fallar; en una siguiente iteración se puede agregar fallback CPU.
- El FPS mostrado estima ciclos de detección por segundo y puede fluctuar.

## Fase 3: simulación
Tabla de ocho movimientos con códigos históricos 1–8 (no IDs de BD). Direcciones respecto a la vista espejo. Extiende exclusivamente el índice o pulgar indicado; pliega los demás dedos. Mantén 250 ms. Un gesto incompatible detiene el anterior; pérdida durante 200 ms detiene. DETENER deshabilita gestos hasta habilitarlos manualmente. No hay REST, WSS ni control físico. Umbrales iniciales pendientes de ajuste con cámara real.
