# Las Reglas — biblioteca jurídica de Estados Unidos

Sitio estático publicado con GitHub Pages. La navegación contiene fichas internas para los 50 estados y un lector que muestra los textos normativos recuperados dentro de la propia página.

## Qué contiene el sitio

- `index.html` y `app.js`: índice de los 50 estados. Cada ficha abre directamente el lector interno para leyes, constitución o reglamentos del estado elegido; también abre la sección policial correspondiente.
- `leyes.html` y `leyes.js`: lector de textos originales en inglés. Permite buscar por estado, tipo documental, cita o palabras; muestra secciones, texto, estado registrado, notas de actualización y procedencia cuando esos campos existen.
- `policia.html` y `policia.js`: fichas comparativas de certificación, formación, disciplina y transparencia policial. Son resúmenes de orientación, **no** una transcripción exhaustiva de las leyes policiales.

## Fuente documental y límites verificables

El lector usa el snapshot público **Open US Law v2026.09.1**, fechado el 30 de septiembre de 2026. El manifiesto declara 308 archivos Parquet y 6.905.906.062 bytes en total. El lector consulta bajo demanda el archivo correspondiente al estado y categoría y presenta las disposiciones en Las Reglas; no sustituye la lectura por una redirección a otra página.

La cobertura no equivale a “todas las reglas de los 50 estados”. La disponibilidad cambia según el tipo de documento y el estado. La matriz de la página `leyes.html` se calcula leyendo el manifiesto de esa versión: “Archivo” significa que existe un archivo de esa categoría, no que el código esté completo, actualizado o verificado sección por sección. “Pendiente” significa que ese archivo no está incluido en el snapshot consultado.

**Fuera de la cobertura acreditada de este lector:** ordenanzas de condados y municipios; manuales y políticas internas de cada departamento policial; leyes de sesión y proyectos históricos no incluidos; jurisprudencia estatal completa; y cualquier código o reglamento que el manifiesto no enumere. Tampoco se debe interpretar una etiqueta de vigencia como dictamen jurídico: la fecha de corte es 30-09-2026 y puede haber reformas posteriores.

## Cómo se presenta cada disposición

Cuando la fuente incluye los campos, el lector muestra: cita jurídica, título, texto íntegro disponible, estado registrado (por ejemplo, en vigor o derogado), etiqueta de publicación oficial/no oficial, nota de actualidad y URL de procedencia gubernamental. Los textos se mantienen en su idioma de publicación (principalmente inglés); no se presenta una traducción como si fuera el original.

## Licencia y uso

La compilación estructurada Open US Law v2026.09.1 está publicada bajo **CC BY-NC 4.0**. Este proyecto debe mantenerse dentro del uso no comercial y conservar la atribución. El texto legal gubernamental puede tener un régimen distinto de la compilación y sus metadatos.

El lector depende de conexión a internet para descargar el manifiesto, DuckDB-Wasm y el archivo de datos seleccionado. El repositorio no contiene los 6,9 GB del conjunto completo.

## Publicación

GitHub Pages: https://thiandominguez100-stack.github.io/las-reglas/

Workflow: `.github/workflows/deploy.yml`

## Regla de integridad del proyecto

No declarar un estado “completo” hasta verificar cada categoría contra la publicación oficial, comprobar la actualidad de las secciones, registrar las lagunas y agregar las ordenanzas locales por separado. Una tarjeta, un índice o un resumen nunca cuentan como sustituto del texto normativo.