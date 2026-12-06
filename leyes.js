import * as duckdb from "https://cdn.jsdelivr.net/npm/@duckdb/duckdb-wasm@1.31.0/+esm";

const MANIFEST_URL = "https://oss-data-us.vaquill.ai/index.json";
const PAGE_SIZE = 20;

const STATES = [
  ["Alabama","AL"],["Alaska","AK"],["Arizona","AZ"],["Arkansas","AR"],["California","CA"],
  ["Colorado","CO"],["Connecticut","CT"],["Delaware","DE"],["Florida","FL"],["Georgia","GA"],
  ["Hawaii","HI"],["Idaho","ID"],["Illinois","IL"],["Indiana","IN"],["Iowa","IA"],
  ["Kansas","KS"],["Kentucky","KY"],["Louisiana","LA"],["Maine","ME"],["Maryland","MD"],
  ["Massachusetts","MA"],["Michigan","MI"],["Minnesota","MN"],["Mississippi","MS"],["Missouri","MO"],
  ["Montana","MT"],["Nebraska","NE"],["Nevada","NV"],["New Hampshire","NH"],["New Jersey","NJ"],
  ["New Mexico","NM"],["New York","NY"],["North Carolina","NC"],["North Dakota","ND"],["Ohio","OH"],
  ["Oklahoma","OK"],["Oregon","OR"],["Pennsylvania","PA"],["Rhode Island","RI"],["South Carolina","SC"],
  ["South Dakota","SD"],["Tennessee","TN"],["Texas","TX"],["Utah","UT"],["Vermont","VT"],
  ["Virginia","VA"],["Washington","WA"],["West Virginia","WV"],["Wisconsin","WI"],["Wyoming","WY"]
];

const $ = id => document.getElementById(id);
const stateSelect = $("law-state");
const corpusSelect = $("law-corpus");
const statusSelect = $("law-status");
const queryInput = $("law-query");
const statusLine = $("law-state-line");
const resultsNode = $("law-results");
const resultsCount = $("law-results-count");
const searchButton = $("law-search-button");
const allButton = $("law-all-button");
const nextButton = $("law-next-button");

let manifest = null;
let database = null;
let connection = null;
let currentOffset = 0;
let lastSearch = "";
let lastFileKey = "";
let currentColumns = [];
let currentMetadata = null;
const registeredFiles = new Set();

for (const [name, code] of STATES) {
  const option = document.createElement("option");
  option.value = code.toLowerCase();
  option.textContent = name;
  stateSelect.append(option);
}
const VALID_CORPORA = new Set(["statutes","constitutions","regulations","court_rules","ag_opinion","guidance"]);
const initialParams = new URLSearchParams(window.location.search);
const requestedState = (initialParams.get("state") || "ca").toLowerCase();
stateSelect.value = STATES.some(([, code]) => code.toLowerCase() === requestedState) ? requestedState : "ca";
const requestedCorpus = initialParams.get("corpus");
if (requestedCorpus && VALID_CORPORA.has(requestedCorpus)) corpusSelect.value = requestedCorpus;

function setStatus(message, kind = "info") {
  statusLine.textContent = message;
  statusLine.dataset.kind = kind;
}
function setBusy(button, busy, label) {
  button.disabled = busy;
  if (busy) button.dataset.originalLabel = button.textContent;
  button.textContent = busy ? label : (button.dataset.originalLabel || label);
  if (!busy) delete button.dataset.originalLabel;
}
function escapeSql(value) {
  return String(value).replace(/'/g, "''");
}
function quoteIdentifier(value) {
  return '"' + String(value).replace(/"/g, '""') + '"';
}
function field(columns, names) {
  const normalized = new Map(columns.map(name => [name.toLowerCase(), name]));
  for (const candidate of names) {
    const found = normalized.get(candidate.toLowerCase());
    if (found) return found;
  }
  return null;
}
function resultRows(table) {
  return table.toArray().map(row => typeof row.toJSON === "function" ? row.toJSON() : row);
}
function addMetaFlag(parent, value) {
  if (value === null || value === undefined || String(value).trim() === "") return;
  const tag = document.createElement("span");
  tag.textContent = String(value);
  parent.append(tag);
}
function addTextElement(parent, tagName, className, text) {
  const node = document.createElement(tagName);
  if (className) node.className = className;
  node.textContent = text ?? "";
  parent.append(node);
  return node;
}

const COVERAGE_CORPORA = [
  ["statutes","Leyes"],["constitutions","Constitución"],["regulations","Reglamentos"],
  ["court_rules","Tribunales"],["ag_opinion","Opiniones AG"],["guidance","Guías"]
];

function renderCoverage() {
  const body = $("law-coverage-body");
  const summary = $("law-coverage-summary");
  if (!body || !summary || !manifest) return;
  const fileNames = new Set(manifest.files.map(file => file.file));
  body.replaceChildren();
  const counts = new Map(COVERAGE_CORPORA.map(([key]) => [key, 0]));
  for (const [name, code] of STATES) {
    const row = document.createElement("tr");
    const stateCell = document.createElement("td");
    stateCell.textContent = name;
    row.append(stateCell);
    for (const [corpus, label] of COVERAGE_CORPORA) {
      const cell = document.createElement("td");
      const available = fileNames.has("us_" + code.toLowerCase() + "_" + corpus + ".parquet");
      if (available) {
        counts.set(corpus, counts.get(corpus) + 1);
        const button = document.createElement("button");
        button.type = "button";
        button.className = "coverage-cell";
        button.textContent = "Archivo";
        button.title = "Abrir textos de " + name + " · " + label;
        button.dataset.state = code.toLowerCase();
        button.dataset.corpus = corpus;
        cell.append(button);
      } else {
        const missing = document.createElement("span");
        missing.className = "coverage-missing";
        missing.textContent = "Pendiente";
        cell.append(missing);
      }
      row.append(cell);
    }
    body.append(row);
  }
  summary.replaceChildren();
  for (const [corpus, label] of COVERAGE_CORPORA) {
    const tag = document.createElement("span");
    tag.textContent = label + ": " + counts.get(corpus) + "/50 con archivo";
    summary.append(tag);
  }
}

async function loadManifest() {
  const response = await fetch(MANIFEST_URL, { cache: "no-store" });
  if (!response.ok) throw new Error("No se pudo leer el índice de datos (" + response.status + ").");
  manifest = await response.json();
  if (!manifest || !Array.isArray(manifest.files)) throw new Error("El catálogo recibido no tiene el formato esperado.");
  const date = manifest.snapshot_date || "fecha no indicada";
  const count = manifest.parquet_files || manifest.files.length;
  renderCoverage();
  setStatus("Catálogo de datos listo: " + count + " archivos; versión " + (manifest.version || "no indicada") + "; corte " + date + ". Elegí una categoría y buscá una disposición.", "ok");
}

async function startDatabase() {
  if (database && connection) return;
  setStatus("Iniciando el lector de texto legal en este navegador…");
  const bundles = duckdb.getJsDelivrBundles();
  const bundle = await duckdb.selectBundle(bundles);
  const workerUrl = URL.createObjectURL(
    new Blob([ 'importScripts("' + bundle.mainWorker + '");' ], { type: "text/javascript" })
  );
  const worker = new Worker(workerUrl);
  database = new duckdb.AsyncDuckDB(new duckdb.ConsoleLogger(), worker);
  await database.instantiate(bundle.mainModule, bundle.pthreadWorker);
  URL.revokeObjectURL(workerUrl);
  connection = await database.connect();
}

function selectedFile() {
  const state = stateSelect.value;
  const corpus = corpusSelect.value;
  const fileName = "us_" + state + "_" + corpus + ".parquet";
  return manifest.files.find(file => file.file === fileName) || null;
}

async function prepareSelectedFile() {
  const file = selectedFile();
  const stateName = STATES.find(([, code]) => code.toLowerCase() === stateSelect.value)?.[0] || stateSelect.value.toUpperCase();
  const corpusLabel = corpusSelect.options[corpusSelect.selectedIndex].textContent;
  if (!file) {
    const msg = "Sin archivo para " + stateName + " · " + corpusLabel + " en la versión " + manifest.version + ". Este hueco está pendiente de recopilación; no se reemplaza con un resumen ni con un enlace.";
    setStatus(msg, "error");
    resultsNode.replaceChildren();
    addTextElement(resultsNode, "div", "law-empty", msg);
    resultsCount.textContent = "Documento no disponible en este corte";
    nextButton.hidden = true;
    return null;
  }

  const key = file.file;
  const localName = "source_" + key.replace(/[^a-z0-9_]/gi, "_");
  if (!registeredFiles.has(key)) {
    await database.registerFileURL(localName, file.url, duckdb.DuckDBDataProtocol.HTTP, false);
    registeredFiles.add(key);
  }

  if (lastFileKey !== key) {
    const schemaTable = await connection.query("DESCRIBE SELECT * FROM read_parquet('" + localName + "')");
    currentColumns = resultRows(schemaTable).map(row => row.column_name).filter(Boolean);
    lastFileKey = key;
    currentMetadata = {
      stateName,
      corpusLabel,
      fileName: file.file,
      bytes: file.bytes,
      sha256: file.sha256
    };
  }
  return { file, localName, columns: currentColumns, metadata: currentMetadata };
}

function renderLawRecord(row, columns) {
  const cite = field(columns, ["citation", "cite", "legal_citation"]);
  const title = field(columns, ["section_title", "node_name", "title", "heading", "name"]);
  const body = field(columns, ["text", "node_text", "full_text", "content", "body"]);
  const status = field(columns, ["act_status", "status"]);
  const official = field(columns, ["official_status"]);
  const currency = field(columns, ["currency_note"]);
  const source = field(columns, ["source_url", "link", "url"]);
  const hierarchy = field(columns, ["hierarchy", "parent_title", "chapter_title"]);

  const card = document.createElement("article");
  card.className = "law-result";
  const head = document.createElement("div");
  head.className = "law-result-head";
  addTextElement(head, "span", "law-result-cite", cite ? row[cite] : "Cita no indicada");
  addTextElement(head, "h3", "", title ? row[title] : (cite ? row[cite] : "Disposición sin título"));
  const flags = document.createElement("div");
  flags.className = "law-result-flags";
  if (status) addMetaFlag(flags, "Estado: " + (row[status] ?? "no indicado"));
  if (official) addMetaFlag(flags, "Publicación: " + (row[official] ?? "no indicada"));
  if (hierarchy) addMetaFlag(flags, row[hierarchy]);
  if (flags.childElementCount) head.append(flags);
  card.append(head);

  const content = document.createElement("div");
  content.className = "law-result-body";
  addTextElement(content, "pre", "law-result-text", body ? row[body] : "No se encontró un campo de texto íntegro para esta entrada.");
  card.append(content);

  const meta = document.createElement("div");
  meta.className = "law-result-meta";
  if (currency && row[currency]) addTextElement(meta, "div", "", "Nota de actualización: " + row[currency]);
  if (source && row[source]) {
    const sourceUrl = String(row[source]);
    if (/^https:\/\//i.test(sourceUrl)) {
      const line = document.createElement("div");
      line.append(document.createTextNode("Fuente de publicación: "));
      const link = document.createElement("a");
      link.href = sourceUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "organismo emisor";
      line.append(link);
      meta.append(line);
    } else {
      addTextElement(meta, "div", "", "Fuente registrada: " + sourceUrl);
    }
  }
  addTextElement(meta, "div", "", "Texto presentado en idioma original; comprobá siempre la última versión oficial antes de depender jurídicamente de él.");
  card.append(meta);
  resultsNode.append(card);
}

async function runSearch(reset = true) {
  if (!manifest) return;
  if (reset) currentOffset = 0;
  const rawQuery = queryInput.value.trim();
  lastSearch = rawQuery;
  setBusy(searchButton, true, "Consultando…");
  setBusy(allButton, true, "Cargando…");
  nextButton.disabled = true;

  try {
    if (!database) await startDatabase();
    const selected = await prepareSelectedFile();
    if (!selected) return;

    const { localName, columns, metadata } = selected;
    const textCol = field(columns, ["text", "node_text", "full_text", "content", "body"]);
    const citeCol = field(columns, ["citation", "cite", "legal_citation"]);
    const titleCol = field(columns, ["section_title", "node_name", "title", "heading", "name"]);
    const statusCol = field(columns, ["act_status", "status"]);

    if (!textCol) {
      throw new Error("El archivo existe, pero no contiene una columna de texto reconocible. No se mostrará una ficha inventada.");
    }

    const conditions = [quoteIdentifier(textCol) + " IS NOT NULL"];
    if (statusSelect.value === "current" && statusCol) {
      conditions.push("lower(CAST(" + quoteIdentifier(statusCol) + " AS VARCHAR)) = 'in_force'");
    }
    if (rawQuery) {
      const phrase = escapeSql(rawQuery);
      const searchable = [textCol, citeCol, titleCol].filter(Boolean);
      conditions.push("(" + searchable.map(name => "CAST(" + quoteIdentifier(name) + " AS VARCHAR) ILIKE '%" + phrase + "%'").join(" OR ") + ")");
    }
    const conditionSql = conditions.join(" AND ");
    const orderField = citeCol || titleCol || textCol;
    const query = "SELECT * FROM read_parquet('" + localName + "') WHERE " + conditionSql +
      " ORDER BY " + quoteIdentifier(orderField) +
      " LIMIT " + PAGE_SIZE + " OFFSET " + currentOffset;

    setStatus("Leyendo " + metadata.fileName + " y preparando secciones completas…");
    const table = await connection.query(query);
    const rows = resultRows(table);
    resultsNode.replaceChildren();
    if (!rows.length) {
      addTextElement(resultsNode, "div", "law-empty", rawQuery
        ? "No se encontraron disposiciones con esa búsqueda y esos filtros."
        : "El archivo no devolvió secciones para esta consulta.");
    } else {
      for (const row of rows) renderLawRecord(row, columns);
    }
    resultsCount.textContent = rows.length + " secciones mostradas · desde el registro " + (currentOffset + 1);
    nextButton.hidden = rows.length < PAGE_SIZE;
    nextButton.disabled = false;
    const mb = (metadata.bytes / 1024 / 1024).toFixed(1);
    setStatus(metadata.stateName + " · " + metadata.corpusLabel + " · archivo de " + mb + " MB · " + rows.length + " textos en esta página. El contenido aparece aquí mismo.", "ok");
  } catch (error) {
    console.error(error);
    setStatus("No se pudo cargar el texto: " + (error?.message || String(error)) + ". Puede deberse a una restricción de lectura entre dominios, al archivo de origen o a un problema del navegador.", "error");
    resultsNode.replaceChildren();
    addTextElement(resultsNode, "div", "law-empty", "El contenido no se pudo recuperar. No voy a reemplazar el texto literal por una explicación resumida.");
    resultsCount.textContent = "Error de lectura";
    nextButton.hidden = true;
  } finally {
    setBusy(searchButton, false, "Buscar texto");
    setBusy(allButton, false, "Ver índice");
    nextButton.disabled = false;
  }
}

$("law-coverage-body").addEventListener("click", event => {
  const button = event.target.closest("button.coverage-cell");
  if (!button) return;
  stateSelect.value = button.dataset.state;
  corpusSelect.value = button.dataset.corpus;
  queryInput.value = "";
  currentOffset = 0;
  const resultsHeading = document.querySelector(".law-results-head");
  resultsHeading?.scrollIntoView({ behavior: "smooth", block: "start" });
  runSearch(true);
});

searchButton.addEventListener("click", () => runSearch(true));
allButton.addEventListener("click", () => {
  queryInput.value = "";
  runSearch(true);
});
nextButton.addEventListener("click", () => {
  currentOffset += PAGE_SIZE;
  runSearch(false);
});
queryInput.addEventListener("keydown", event => {
  if (event.key === "Enter") runSearch(true);
});
stateSelect.addEventListener("change", () => {
  currentOffset = 0;
  setStatus("Estado cambiado. Pulsá “Ver índice” para cargar sus textos.");
  resultsNode.replaceChildren();
  resultsCount.textContent = "Esperando selección";
  nextButton.hidden = true;
});
corpusSelect.addEventListener("change", () => {
  currentOffset = 0;
  setStatus("Categoría cambiada. Se comprobará si existe un archivo de ese tipo para el estado elegido.");
  resultsNode.replaceChildren();
  resultsCount.textContent = "Esperando selección";
  nextButton.hidden = true;
});
statusSelect.addEventListener("change", () => {
  currentOffset = 0;
});

(async function init() {
  const params = new URLSearchParams(window.location.search);
  const policeMode = params.get("topic") === "police";
  const directStateView = params.has("state") || params.has("corpus");
  if (policeMode) queryInput.value = "police";
  try {
    await loadManifest();
    $("law-search-button").disabled = false;
    if (policeMode || directStateView) runSearch(true);
  } catch (error) {
    console.error(error);
    setStatus("No se pudo cargar el catálogo de documentos. " + (error?.message || String(error)) + " El lector necesita acceso al índice de datos para conocer qué archivos están disponibles.", "error");
    resultsNode.replaceChildren();
    addTextElement(resultsNode, "div", "law-empty", "No se pudo verificar la disponibilidad de documentos. No se muestran resúmenes como si fueran textos legales.");
    resultsCount.textContent = "Catálogo no disponible";
  }
})();
