# Despega · revisión de rendimiento y estabilidad

## Entrega

- **Publicación estática:** usa el directorio completo `docs/` con HTTPS. Incluye el HTML, CSS, JavaScript y lectores diferidos. `docs/index.html` es la entrada web.
- **Archivo autónomo:** abre `Despega.html` desde la misma ubicación y perfil de navegador para conservar la continuidad local. Los lectores de documentos y OCR están incluidos.
- **Edición:** modifica las fuentes en `docs/` y, para la sección de tema, `tema-despega.css` y `tema-despega.json`. Ejecuta `node compilar-html.mjs` desde este directorio para regenerar el estilo final y el HTML autónomo.

## Cambios

| Recurso | Antes (bytes) | Después (bytes) | Cambio |
| --- | ---: | ---: | ---: |
| HTML web | 34.785 | 34.842 | +57 |
| CSS | 83.073 | 81.923 | −1.150 |
| JavaScript | 448.918 | 433.584 | −15.334 |
| Total web inicial sin caché y sin lectores | 566.776 | 550.349 | −16.427 (2,90 %) |
| Total de los tres archivos con gzip nivel 9 | 167.354 | 162.713 | −4.641 (2,77 %) |

- Eliminadas tres funciones sin llamadas, cuatro clases huérfanas y comentarios repetidos de iconos. Reducidos los ejemplos y comentarios de desarrollo de la copia incluida de FSRS, con la misma versión, exportaciones y resultado de prueba del motor. Conservados los avisos de licencia.
- Una sola sección `:root`. Las animaciones usan transformación u opacidad. El anillo del reloj representa el avance directamente y cesa sus actualizaciones cuando el reloj está detenido.
- Las vistas se construyen en un `DocumentFragment` con elementos permitidos y nodos de texto, sin asignar datos a `innerHTML`. Los enlaces dinámicos HTTPS con pestaña nueva llevan `noopener noreferrer` y política sin referente. Se verifica la integridad del script del HTML autónomo con la política de seguridad, incluidos los finales de línea de Windows.
- Un temporizador activo por pantalla y un contexto de audio reutilizado al repetir la misma selección. Al abandonar Focus se pausa el reloj y se cierra el audio. Los controles se actualizan al volver a la pestaña.
- Guardado exclusivo de una pestaña cuando la API de bloqueo está disponible. Si el navegador impide persistir, la app usa almacenamiento temporal o memoria y muestra un aviso. El guardado temporal puede recuperarse al recargar la misma pestaña.

## Verificación

Las pruebas automatizadas usan Chrome y perfiles aislados. Cubren cinco casos académicos, archivos y OCR, guía de lectura, exportación e importación JSON y CSV, fechas de repaso FSRS, cierre, Retomar, lectura tras recargar, cierre y reapertura de Chrome, concurrencia de dos pestañas, cuota agotada y almacenamiento bloqueado. La prueba de audio comprobó el ciclo de vida del contexto de audio en Chrome con el arranque controlado por la prueba. El HTML autónomo abrió sin solicitudes HTTP durante la prueba de lectura de PDF.

A 360 px se comprobaron seis vistas, teclado, ausencia de desplazamiento horizontal y área táctil mínima de 44 × 44 px en los controles visibles auditados. axe no reportó infracciones. La prueba visual midió por separado el contraste de la portada con degradado en cinco anchos. La mínima de esa muestra fue 8,53:1. También se verificó la preferencia de movimiento reducido. Queda fuera de esta verificación la certificación WCAG completa, el uso con lectores de pantalla y la validación física en teléfonos.

Los apuntes y el avance se procesan en el navegador durante el recorrido probado. Al usar las búsquedas externas, el navegador abre el proveedor elegido con los términos de búsqueda. La institución debe revisar sus obligaciones de privacidad y el alojamiento antes de integrar el sitio.

## Referencias

- [WCAG 2.2 · W3C](https://www.w3.org/TR/WCAG22/)
- [Prevención de XSS basado en DOM · OWASP](https://cheatsheetseries.owasp.org/cheatsheets/DOM_based_XSS_Prevention_Cheat_Sheet.html)
- [Ley 1581 de 2012 · Gestor Normativo](https://www1.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=49981)

## Integración (16-dic-2026)

Esta revisión de rendimiento se integró sobre el repositorio publicado, conservando las utilidades añadidas el mismo día: **importar paquete** (Privacidad y datos), informe **«Tu confianza»** en Mi avance y **PWA sin conexión** (sw.js, manifest.webmanifest, icon.svg). Las reglas de `.calib` e `#importMsg` quedan antes del marcador `/* Tema Despega generado */` para que `generar-tema.mjs` no las elimine al regenerar el tema.

Verificación repetida tras la fusión: axe-core con 0 violaciones en 11 estados (1366, 390 y 320 px, y zoom al 200 %), sin desborde horizontal ni errores de consola; importación (ida y vuelta hasta `localStorage`), bloque de calibración, registro de confianza en `rate()`, saneador de plantillas (`data-onchange` conservado) y recarga sin servidor desde la caché del service worker, todo comprobado en Chrome. `node compilar-html.mjs` regenera `Despega.html` desde las fuentes integradas.
