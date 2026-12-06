# Las Reglas — biblioteca jurídica de Estados Unidos

Sitio estático publicado con GitHub Pages. El proyecto está centrado en textos jurídicos de Estados Unidos, con navegación para los 50 estados y una sección específica de normativa policial.

## Lectura de textos normativos

- `leyes.html` y `leyes.js`: lector integrado de textos estatales. Permite seleccionar jurisdicción y corpus, buscar por palabras o citas, y leer el texto normativo original dentro de la página.
- `policia.html` y `policia.js`: fichas comparativas de estándares profesionales policiales por estado. **No son** una transcripción completa de todas las leyes que regulan a la policía.
- `index.html` y `app.js`: índice general de jurisdicciones y fuentes.

## Procedencia y estado de la recopilación

El lector usa el conjunto público **Open US Law**, edición `v2026.09.1`, snapshot de 2026-09-30. Contiene archivos Parquet normalizados con secciones, citas, textos, estados de vigencia cuando están disponibles, notas de actualidad y URL de procedencia gubernamental. El conjunto de datos está publicado bajo **CC BY-NC 4.0**; este proyecto lo atribuye en el lector. Se usa exclusivamente con fines no comerciales.

El archivo combinado publicado por el proveedor ocupa aproximadamente 6.9 GB. Por eso el sitio no intenta copiar ese archivo completo al repositorio Git ni al paquete de GitHub Pages. El navegador lee bajo demanda el archivo del estado y categoría seleccionados y presenta el texto en la propia página. La web no redirige al usuario a una base externa para leer cada disposición: el texto se muestra en Las Reglas. El almacén de datos sí sigue siendo un servicio externo, por lo que se requiere conexión a internet.

## Limitaciones que deben permanecer visibles

La fuente declara diferencias de cobertura entre estados y categorías; no todos tienen reglamentos administrativos, reglas judiciales u opiniones del Attorney General en el mismo conjunto. Algunos códigos también tienen lagunas declaradas. Un snapshot no garantiza que una sección siga vigente hoy. El lector debe mostrar los textos tal como están recopilados y mantener su cita, estado registrado, nota de actualización y fuente oficial de origen.

No afirmar que el proyecto contiene **todas** las leyes hasta que se hayan cotejado e importado: constituciones, códigos estatales completos, leyes de sesión, reglamentos administrativos de cada agencia, reglas judiciales, decisiones relevantes, y ordenanzas de cada condado y municipio. Las ordenanzas locales son una recopilación separada y no están cubiertas por este lector.

## Publicación

GitHub Pages:
https://thiandominguez100-stack.github.io/las-reglas/

Workflow de publicación:
`.github/workflows/deploy.yml`

## Atribución

Open US Law, Vaquill-AI, versión `v2026.09.1`, snapshot de 2026-09-30, conjunto de datos CC BY-NC 4.0. Los textos normativos originales se atribuyen a sus organismos gubernamentales publicadores cuando el registro contiene esa procedencia. DuckDB-Wasm se distribuye bajo MIT y se carga desde jsDelivr.
