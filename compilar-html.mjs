import './generar-tema.mjs';
import { readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';

const file = name => new URL(name, import.meta.url);
const read = async name => (await readFile(file('docs/'+name), 'utf8')).replace(/^\uFEFF/, '');
const [html, css, app, pdf, ocr] = await Promise.all(['index.html','styles.css','app.js','lectores.js','lectores-ocr.js'].map(read));
const styleTag = '<link rel="stylesheet" href="./styles.css">';
const scriptTag = '<script src="./app.js"></script>';
if (!html.includes(styleTag) || !html.includes(scriptTag)) {
  throw new Error('No se encontraron las referencias a CSS y JavaScript en index.html.');
}
if (/<\/script/i.test(app + pdf + ocr) || /<\/style/i.test(css)) {
  throw new Error('Los recursos contienen un cierre HTML incompatible con la compilación directa.');
}
const embeddedReaders = '<script type="application/octet-stream" id="embedded-reader-pdf">'+pdf+'</script>'+ '<script type="application/octet-stream" id="embedded-reader-ocr">'+ocr+'</script>';
// El navegador convierte CRLF y CR antes de verificar el hash del script.
const inlineApp = app.replace(/\r\n?/g, '\n');
const appHash = createHash('sha256').update(inlineApp).digest('base64');
await writeFile(file('Despega.html'), html
  .replace("script-src 'self'", () => "script-src 'self' 'sha256-"+appHash+"'")
  .replace(styleTag, () => '<style>'+css+'</style>')
  .replace(scriptTag, () => embeddedReaders+'<script>'+inlineApp+'</script>'));

