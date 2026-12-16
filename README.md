# Despega · Rumbo Atenea

**Demostración independiente para la Agencia Atenea.** Despega ayuda a estudiantes de colegio y universidad a organizar una sesión, analizar apuntes, crear preguntas y volver a repasarlas. La versión estática funciona sin cuenta y conserva el avance en el navegador cuando el almacenamiento local está disponible.

## Probar el proyecto

1. Abre **Estudiar** y usa el ejemplo integrado o sube un archivo ficticio.
2. Usa **Analizar el documento** para encontrar pistas sobre propósito, idea central, evidencia y límites. Comprueba los fragmentos en el texto original.
3. Prepara preguntas, inicia **Focus** y revisa las preguntas de tu materia en **Repaso**.
4. Completa una sesión y revisa **Mi avance**. En **Repaso → Paquetes docentes** puedes intercambiar preguntas, explicaciones, pistas y fuentes por JSON o CSV.

El enfoque usa recuperación activa y práctica distribuida. La demo registra actividad de estudio. La medición de aprendizaje, accesibilidad en dispositivos reales e impacto en permanencia requiere evaluación adicional. [Guía del Institute of Education Sciences](https://ies.ed.gov/ncee/WWC/PracticeGuide/1/Published)

## Qué se publica

La carpeta `docs/` contiene `index.html`, `styles.css`, `app.js`, `lectores.js`, `lectores-ocr.js` y los archivos de la aplicación sin conexión: `sw.js`, `manifest.webmanifest` e `icon.svg`. Los lectores se descargan al usar PDF u OCR. Conserva las rutas relativas y el archivo `.nojekyll` para GitHub Pages. El tutor opcional con Ollama y la entrega autónoma de un solo HTML se distribuyen por separado en el proyecto Despega.

En la raíz están las herramientas de estilo y compilación: `tema-despega.json` y `tema-despega.css` definen el tema «Horizonte», `generar-tema.mjs` lo regenera dentro de `docs/styles.css` (desde el marcador `/* Tema Despega generado */`) y `compilar-html.mjs` produce el HTML autónomo `Despega.html` (no se versiona). `REVISION.md` documenta la revisión de rendimiento y estabilidad del 16-dic-2026.

## Datos, respaldo y sin conexión

- **Importar paquete.** En *Privacidad y datos*, «Importar paquete» restaura un `.json` exportado desde Despega y reemplaza los datos del navegador (con confirmación previa).
- **Calibración de confianza.** Cada respuesta guarda la marca Baja / Media / Alta antes de comparar; en *Mi avance*, el bloque «Tu confianza» muestra cuánto acertaste según cada marca. Los registros se limitan a 300 y se validan al cargar.
- **Sin conexión (PWA).** `sw.js` guarda el sitio en el navegador al servirlo por HTTPS. Si cambias `app.js`, `styles.css`, `index.html` o los lectores, sube la versión de `CACHE` en `docs/sw.js` (hoy `despega-v3`) para que los visitantes descarguen la versión nueva. El precargado ignora la caché HTTP (`fetch` con `cache: 'reload'`), el navegador comprueba `sw.js` sin caché (`updateViaCache: 'none'`) y al activarse una versión nueva el service worker recarga las pestañas abiertas; si aun así se ve una versión anterior, recarga una vez (Ctrl+Shift+R) o cierra las pestañas del sitio.

El directorio de la demo tiene 63 registros, incluidos 9 públicos, 47 privados y 7 de educación para el trabajo y el desarrollo humano. Los resultados provienen del catálogo incorporado y orientan a canales publicados. La vigencia de cada servicio se debe confirmar con la institución.

## Publicar desde GitHub Pages

1. Crea un repositorio público si usas GitHub Free. Antes del primer envío, revisa los permisos de difusión y los avisos de licencias del paquete. Conserva los avisos de terceros.
2. Sube este `README.md` y la carpeta `docs/`.
3. En **Settings → Pages → Build and deployment**, selecciona **Deploy from a branch**, la rama **main** y la carpeta **/docs**.
4. Copia el enlace publicado desde **Pages**. Para un repositorio de proyecto, la forma habitual es `https://<usuario>.github.io/<repositorio>/`. Comprueba HTTPS y las cargas de archivos desde el enlace publicado.

[Crear un sitio de GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site) · [Configurar la fuente de publicación](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) · [Activar HTTPS](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https)

Para un despliegue manual en **Netlify Drop** o **Cloudflare Pages**, carga el contenido de `docs/` como raíz del sitio. Si Cloudflare va a publicar cada actualización de Git automáticamente, crea el proyecto con integración Git desde el inicio. [Despliegues en Netlify](https://docs.netlify.com/deploy/create-deploys/) · [Carga directa en Cloudflare Pages](https://developers.cloudflare.com/pages/get-started/direct-upload/)

## Integración con Atenea

- **Enlace desde Bienestar o Academia Atenea.** Es el camino recomendado para una demostración. Abre Despega en una página propia con una URL estable.
- **Alojamiento institucional.** Sirve los cuatro archivos estáticos desde una ruta o un subdominio HTTPS acordado con Tecnología. Comprueba PDF, OCR y guardado con las políticas de contenido del servidor.
- **Incrustación.** Coordina el permiso de marcos mediante la política de seguridad del servidor y prueba el almacenamiento, la descarga de paquetes y la selección de archivos dentro del portal. Los navegadores pueden separar el almacenamiento de una aplicación incrustada del que tiene al abrirla en una pestaña. [Almacenamiento y particiones del navegador](https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria) · [Política de seguridad de contenido](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP)

## Datos y verificación en destino

Publicar los archivos expone el código y el catálogo al público. Incluye únicamente los archivos estáticos del paquete y material autorizado de demostración. El alojamiento puede registrar solicitudes de visitas según su configuración. Las búsquedas externas y los enlaces públicos abren otros sitios. El navegador puede borrar, limitar o bloquear el almacenamiento. Cambiar del archivo local al sitio, o cambiar de dominio, no recupera automáticamente el avance anterior. [Almacenamiento local en el navegador](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)

Prueba en teléfonos reales con datos móviles, recarga y reapertura en el mismo dominio. Verifica la búsqueda institucional, la importación de un PDF ficticio y la exportación de un paquete docente. Mide la carga inicial y la carga diferida de lectores en el entorno publicado antes de afirmar tiempos o capacidad.


**Comprobado en local:** Chrome con un ancho de 390 px y la ruta /rumbo-atenea/. Las cinco vistas se abrieron sin errores de JavaScript. El buscador encontró la Universidad Distrital y mostró el aviso de acceso por confirmar para Cafam. La importación de un PDF ficticio cargó lectores.js bajo demanda. La carga inicial suma 0,52 MB en archivos originales y aproximadamente 0,15 MB al comprimirlos con gzip. Los lectores suman 10,53 MB originales y aproximadamente 4,95 MB con gzip. Son tamaños medidos en local, no tiempos de descarga en el sitio público.

**Comprobado en la fusión (16-dic-2026):** axe-core (WCAG 2.2 AA + buenas prácticas) con 0 violaciones en 11 estados (inicio, Focus, Repaso, Avance con «Tu confianza», Estudiar, Privacidad; a 1366, 390, 320 px y zoom al 200 %), sin desborde horizontal y sin errores de consola. Ida y vuelta de importación probada (archivo → estado → `localStorage` → mensaje), registro de confianza en `rate()` y bloque de calibración en Avance. Service worker verificado con recarga sin servidor (caparazón y lectores desde la caché). **Limitaciones:** no se probaron lectores de pantalla reales, Safari, Firefox ni Android. **No hay evidencia de impacto en permanencia ni en aprendizaje**: son mejoras de funcionamiento, accesibilidad y usabilidad.
