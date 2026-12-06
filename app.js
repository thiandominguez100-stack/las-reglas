const STATES = [
  ["Alabama","AL","Sur","alabama"],["Alaska","AK","Oeste","alaska"],["Arizona","AZ","Oeste","arizona"],["Arkansas","AR","Sur","arkansas"],["California","CA","Oeste","california"],["Colorado","CO","Oeste","colorado"],["Connecticut","CT","Noreste","connecticut"],["Delaware","DE","Sur","delaware"],["Florida","FL","Sur","florida"],["Georgia","GA","Sur","georgia"],["Hawaii","HI","Oeste","hawaii"],["Idaho","ID","Oeste","idaho"],["Illinois","IL","Medio Oeste","illinois"],["Indiana","IN","Medio Oeste","indiana"],["Iowa","IA","Medio Oeste","iowa"],["Kansas","KS","Medio Oeste","kansas"],["Kentucky","KY","Sur","kentucky"],["Louisiana","LA","Sur","louisiana"],["Maine","ME","Noreste","maine"],["Maryland","MD","Sur","maryland"],["Massachusetts","MA","Noreste","massachusetts"],["Michigan","MI","Medio Oeste","michigan"],["Minnesota","MN","Medio Oeste","minnesota"],["Mississippi","MS","Sur","mississippi"],["Missouri","MO","Medio Oeste","missouri"],["Montana","MT","Oeste","montana"],["Nebraska","NE","Medio Oeste","nebraska"],["Nevada","NV","Oeste","nevada"],["New Hampshire","NH","Noreste","new-hampshire"],["New Jersey","NJ","Noreste","new-jersey"],["New Mexico","NM","Oeste","new-mexico"],["New York","NY","Noreste","new-york"],["North Carolina","NC","Sur","north-carolina"],["North Dakota","ND","Medio Oeste","north-dakota"],["Ohio","OH","Medio Oeste","ohio"],["Oklahoma","OK","Sur","oklahoma"],["Oregon","OR","Oeste","oregon"],["Pennsylvania","PA","Noreste","pennsylvania"],["Rhode Island","RI","Noreste","rhode-island"],["South Carolina","SC","Sur","south-carolina"],["South Dakota","SD","Medio Oeste","south-dakota"],["Tennessee","TN","Sur","tennessee"],["Texas","TX","Sur","texas"],["Utah","UT","Oeste","utah"],["Vermont","VT","Noreste","vermont"],["Virginia","VA","Sur","virginia"],["Washington","WA","Oeste","washington"],["West Virginia","WV","Sur","west-virginia"],["Wisconsin","WI","Medio Oeste","wisconsin"],["Wyoming","WY","Oeste","wyoming"]
];

const grid = document.getElementById("states-grid");
const search = document.getElementById("state-search");
const region = document.getElementById("region-filter");
const count = document.getElementById("result-count");
const empty = document.getElementById("empty-state");

function stateCard([name,abbr,area,slug]) {
  const legal = `https://www.law.cornell.edu/states/${slug}`;
  const rules = `https://www.law.cornell.edu/regulations/${slug}`;
  const police = `policia.html#${slug}`;
  return `
    <article class="state-card" data-name="${name.toLowerCase()}" data-abbr="${abbr.toLowerCase()}" data-region="${area}">
      <div class="state-top"><span class="state-abbr">${abbr}</span><span class="state-region">${area.toUpperCase()}</span></div>
      <h3>${name}</h3>
      <p>Constitución · códigos · tribunales · agencias</p>
      <div class="state-links">
        <a href="${legal}" target="_blank" rel="noopener" aria-label="Fuentes jurídicas de ${name}">Fuentes jurídicas ↗</a>
        <a href="${rules}" target="_blank" rel="noopener" aria-label="Reglamentos administrativos de ${name}">Reglamentos ↗</a>
        <a href="${police}" aria-label="Normas policiales de ${name}">Policía ↗</a>
      </div>
    </article>`;
}

function renderStates() {
  const q = search.value.trim().toLowerCase();
  const selectedRegion = region.value;
  const filtered = STATES.filter(([name,abbr,area]) => {
    const matchesText = !q || name.toLowerCase().includes(q) || abbr.toLowerCase().includes(q) || area.toLowerCase().includes(q);
    const matchesRegion = selectedRegion === "all" || area === selectedRegion;
    return matchesText && matchesRegion;
  });
  grid.innerHTML = filtered.map(stateCard).join("");
  count.textContent = `${filtered.length} de 50 estados`;
  empty.hidden = filtered.length !== 0;
  grid.hidden = filtered.length === 0;
}

search.addEventListener("input", renderStates);
region.addEventListener("change", renderStates);
document.addEventListener("keydown", event => {
  if (event.key === "/" && !["INPUT","TEXTAREA","SELECT"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    search.focus();
  }
});
renderStates();