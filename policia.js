const POLICE_AUTHORITIES = [
["Alabama","AL","Sur","alabama","Alabama Peace Officers’ Standards and Training Commission (APOSTC)","https://www.apostc.alabama.gov/"],
["Alaska","AK","Oeste","alaska","Alaska Police Standards Council (APSC)","https://dps.alaska.gov/apsc/"],
["Arizona","AZ","Oeste","arizona","Arizona Peace Officer Standards and Training Board (AZPOST)","https://post.az.gov/"],
["Arkansas","AR","Sur","arkansas","Commission on Law Enforcement Standards and Training (CLEST)","https://dps.arkansas.gov/law-enforcement/clest/"],
["California","CA","Oeste","california","Commission on Peace Officer Standards and Training (POST)","https://post.ca.gov/"],
["Colorado","CO","Oeste","colorado","Colorado Peace Officer Standards and Training (POST) Board","https://post.colorado.gov/"],
["Connecticut","CT","Noreste","connecticut","Police Officer Standards and Training Council (POST)","https://portal.ct.gov/despp/services/post"],
["Delaware","DE","Sur","delaware","Police Officer Standards and Training Commission","https://post.delaware.gov/"],
["Florida","FL","Sur","florida","Criminal Justice Standards and Training Commission","https://www.fdle.state.fl.us/about-fdle/boards-commissions/criminal-justice-standards-training-commission-cjstc"],
["Georgia","GA","Sur","georgia","Georgia Peace Officer Standards and Training Council","https://gapost.org/"],
["Hawaii","HI","Oeste","hawaii","Law Enforcement Standards Board","https://ag.hawaii.gov/law-enforcement-standards-board/"],
["Idaho","ID","Oeste","idaho","Idaho Peace Officer Standards and Training (POST)","https://post.idaho.gov/"],
["Illinois","IL","Medio Oeste","illinois","Illinois Law Enforcement Training and Standards Board (ILETSB)","https://www.ptb.illinois.gov/"],
["Indiana","IN","Medio Oeste","indiana","Indiana Law Enforcement Academy (ILEA)","https://www.in.gov/ilea/"],
["Iowa","IA","Medio Oeste","iowa","Iowa Law Enforcement Academy (ILEA)","https://ilea.iowa.gov/"],
["Kansas","KS","Medio Oeste","kansas","Kansas Commission on Peace Officers’ Standards and Training (CPOST)","https://kscpost.gov/"],
["Kentucky","KY","Sur","kentucky","Kentucky Department of Criminal Justice Training (DOCJT)","https://www.docjt.ky.gov/"],
["Louisiana","LA","Sur","louisiana","Louisiana Peace Officer Standards and Training (POST) Council","https://lcle.la.gov/programs/post/"],
["Maine","ME","Noreste","maine","Maine Criminal Justice Academy","https://www.maine.gov/dps/mcja/"],
["Maryland","MD","Sur","maryland","Maryland Police Training and Standards Commission (PTSC)","https://mpctc.dpscs.maryland.gov/ptsc.htm"],
["Massachusetts","MA","Noreste","massachusetts","Massachusetts Peace Officer Standards and Training (POST) Commission","https://mapostcommission.gov/"],
["Michigan","MI","Medio Oeste","michigan","Michigan Commission on Law Enforcement Standards (MCOLES)","https://www.michigan.gov/mcoles"],
["Minnesota","MN","Medio Oeste","minnesota","Minnesota Board of Peace Officer Standards and Training (POST Board)","https://mn.gov/post/"],
["Mississippi","MS","Sur","mississippi","Mississippi Department of Public Safety — Office of Standards and Training","https://www.dps.ms.gov/public-safety-planning/standards-and-training"],
["Missouri","MO","Medio Oeste","missouri","Missouri Peace Officer Standards and Training (POST) Program","https://dps.mo.gov/dir/programs/post/"],
["Montana","MT","Oeste","montana","Public Safety Officer Standards and Training (POST) Council","https://dojmt.gov/post/"],
["Nebraska","NE","Medio Oeste","nebraska","Nebraska Law Enforcement Training Center (NLETC)","https://ncc.nebraska.gov/nletc"],
["Nevada","NV","Oeste","nevada","Nevada Commission on Peace Officers’ Standards and Training (POST)","https://www.post.nv.gov/"],
["New Hampshire","NH","Noreste","new-hampshire","New Hampshire Police Standards and Training Council (PSTC)","https://www.pstc.nh.gov/"],
["New Jersey","NJ","Noreste","new-jersey","New Jersey Police Training Commission","https://www.njoag.gov/about/divisions-and-offices/office-of-public-integrity-and-accountability-home/police-training-commission/"],
["New Mexico","NM","Oeste","new-mexico","New Mexico Law Enforcement Academy","https://www.lea.nm.gov/"],
["New York","NY","Noreste","new-york","New York Division of Criminal Justice Services — Police and Peace Officer Resources","https://criminaljustice.ny.gov/police-peace-officer-resources"],
["North Carolina","NC","Sur","north-carolina","North Carolina Criminal Justice Education and Training Standards Commission","https://ncdoj.gov/law-enforcement-training/criminal-justice/"],
["North Dakota","ND","Medio Oeste","north-dakota","North Dakota Peace Officer Standards and Training (POST) Board","https://post.nd.gov/"],
["Ohio","OH","Medio Oeste","ohio","Ohio Peace Officer Training Commission (OPOTC)","https://www.ohioattorneygeneral.gov/Law-Enforcement/Ohio-Peace-Officer-Training-Academy/Ohio-Peace-Officer-Training-Commission"],
["Oklahoma","OK","Sur","oklahoma","Council on Law Enforcement Education and Training (CLEET)","https://oklahoma.gov/cleet.html"],
["Oregon","OR","Oeste","oregon","Department of Public Safety Standards and Training (DPSST)","https://www.oregon.gov/dpsst/Pages/default.aspx"],
["Pennsylvania","PA","Noreste","pennsylvania","Municipal Police Officers’ Education and Training Commission (MPOETC)","https://www.pa.gov/agencies/mpoetc"],
["Rhode Island","RI","Noreste","rhode-island","Rhode Island Municipal Police Training Academy","https://dps.ri.gov/department-public-safety-agencies/municipal-police-training-academy"],
["South Carolina","SC","Sur","south-carolina","South Carolina Criminal Justice Academy","https://sccja.sc.gov/"],
["South Dakota","SD","Medio Oeste","south-dakota","Law Enforcement Officers Standards and Training Commission","https://atg.sd.gov/LawEnforcement/training/commission.aspx"],
["Tennessee","TN","Sur","tennessee","Tennessee Peace Officer Standards and Training (POST) Commission","https://www.tn.gov/commerce/post.html"],
["Texas","TX","Sur","texas","Texas Commission on Law Enforcement (TCOLE)","https://www.tcole.texas.gov/"],
["Utah","UT","Oeste","utah","Utah Peace Officer Standards and Training (POST)","https://post.utah.gov/"],
["Vermont","VT","Noreste","vermont","Vermont Criminal Justice Council","https://vcjc.vermont.gov/"],
["Virginia","VA","Sur","virginia","Virginia Department of Criminal Justice Services (DCJS), Division of Law Enforcement","https://www.dcjs.virginia.gov/division-law-enforcement"],
["Washington","WA","Oeste","washington","Washington State Criminal Justice Training Commission","https://cjtc.wa.gov/"],
["West Virginia","WV","Sur","west-virginia","West Virginia Law Enforcement Professional Standards (LEPS) Program","https://das.wv.gov/JCS/law-enforcement/Pages/default.aspx"],
["Wisconsin","WI","Medio Oeste","wisconsin","Wisconsin DOJ — Training and Standards Bureau (WILENET)","https://wilenet.widoj.gov/"],
["Wyoming","WY","Oeste","wyoming","Wyoming Peace Officer Standards and Training (POST) Commission","https://post.wyo.gov/"]
];

const grid = document.getElementById("police-grid");
const search = document.getElementById("police-search");
const region = document.getElementById("police-region");
const count = document.getElementById("police-count");
const empty = document.getElementById("police-empty");

function policeCard([name,abbr,area,slug,authority,url]) {
  const laws = `https://www.law.cornell.edu/states/${slug}`;
  const regs = `https://www.law.cornell.edu/regulations/${slug}`;
  return `
    <article class="police-card" id="${slug}" data-name="${name.toLowerCase()}" data-abbr="${abbr.toLowerCase()}" data-region="${area}">
      <div class="police-card-top"><span class="state-abbr">${abbr}</span><span class="state-region">${area.toUpperCase()}</span></div>
      <h3>${name}</h3>
      <p class="police-authority">${authority}</p>
      <div class="police-card-links">
        <a class="primary-source" href="${url}" target="_blank" rel="noopener">Autoridad estatal ↗</a>
        <a href="${laws}" target="_blank" rel="noopener">Leyes y códigos ↗</a>
        <a href="${regs}" target="_blank" rel="noopener">Reglamentos ↗</a>
      </div>
      <div class="police-card-note">POST o entidad estatal equivalente</div>
    </article>`;
}

function renderPolice() {
  const q = search.value.trim().toLowerCase();
  const selectedRegion = region.value;
  const filtered = POLICE_AUTHORITIES.filter(([name,abbr,area,slug,authority]) => {
    const matchesText = !q || name.toLowerCase().includes(q) || abbr.toLowerCase().includes(q) || authority.toLowerCase().includes(q);
    const matchesRegion = selectedRegion === "all" || area === selectedRegion;
    return matchesText && matchesRegion;
  });
  grid.innerHTML = filtered.map(policeCard).join("");
  count.textContent = `${filtered.length} de 50 estados`;
  empty.hidden = filtered.length !== 0;
  grid.hidden = filtered.length === 0;
}
search.addEventListener("input", renderPolice);
region.addEventListener("change", renderPolice);
document.addEventListener("keydown", event => {
  if (event.key === "/" && !["INPUT","TEXTAREA","SELECT"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    search.focus();
  }
});
renderPolice();

if (location.hash) {
  requestAnimationFrame(() => {
    const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (target) target.scrollIntoView({behavior:"smooth",block:"center"});
  });
}