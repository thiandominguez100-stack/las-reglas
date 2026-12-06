/* 
  LAS REGLAS — Police law state-by-state digest.
  Spanish-language adaptation of official state law references and the
  USCLI Officer Ledger (Edition 1; source checks 2026-10-19; state-page
  compilation 2026-11-25; CC BY 4.0). USCLI is an independent association,
  not a government authority. Summaries are not verbatim statutory text.
*/
const POLICE_STATES = [
{
name:"Alabama",abbr:"AL",region:"Sur",slug:"alabama",authority:"Alabama Peace Officers’ Standards and Training Commission (APOSTC)",
law:"Code of Alabama, título 36, capítulo 21, especialmente §§36-21-40 a 36-21-55.5; Alabama Administrative Code, capítulo 650-X.",
entry:"La APOSTC fija estándares estatales de certificación. El esquema legal contempla edad mínima de 19 años, educación secundaria o GED, evaluación de aptitud y carácter, verificación de antecedentes y finalización de formación aprobada. La comisión puede rechazar o retirar la certificación cuando concurren causas legales.",
training:"Mínimo registrado: 12 horas de capacitación continua por año. Además, se exige una hora sobre necesidades sensoriales cada dos años. Los jefes de policía tienen un requisito ejecutivo anual separado de 20 horas.",
discipline:"La certificación puede revocarse por condenas y otras causas disciplinarias establecidas en el capítulo 21. La legislación de contratación y separación obliga a las agencias a comunicar determinados datos a la comisión. La Ley 36-21-55.5 exige informes anuales agregados y desidentificados de quejas relacionadas con uso de fuerza; esta ficha no sustituye los procedimientos internos de cada organismo.",
publicity:"La base estatal de empleo está protegida por confidencialidad legal; no se identificó una lista pública general de agentes descertificados ni una obligación legal estatal de reportar al National Decertification Index (NDI).",
note:"La comisión estatal es el centro de certificación. La confidencialidad de su base de empleo no debe confundirse con ausencia de disciplina: sí existen comunicaciones obligatorias entre empleadores y APOSTC.",
},
{
name:"Alaska",abbr:"AK",region:"Oeste",slug:"alaska",authority:"Alaska Police Standards Council (APSC)",
law:"Alaska Statutes §§18.65.130–18.65.290; 13 Alaska Administrative Code, capítulo 85.",
entry:"El APSC administra los estándares de policía. Para la certificación se exige formación aprobada y condiciones de edad, educación y carácter; el marco incluye evaluaciones médicas y psicológicas. La formación inicial contempla preparación específica sobre violencia doméstica y agresión sexual, además de contenidos culturales sobre personas indígenas desaparecidas y asesinadas incorporados por cambios recientes.",
training:"La matriz estatal consultada no registra un número periódico uniforme de horas de capacitación continua. La certificación puede caducar si la persona permanece 12 meses sin empleo policial. El consejo puede determinar requisitos de actualización o readmisión según el caso.",
discipline:"La certificación puede ser revocada por determinadas condenas, delitos de violencia doméstica, conductas graves, falsedad o incumplimiento de estándares. Las agencias deben notificar determinadas separaciones y eventos de empleo al consejo dentro de los plazos establecidos.",
publicity:"No hay una lista pública general establecida por ley, pero el APSC publica órdenes de revocación y renuncia identificadas por nombre. La ley no establece un deber estatal general de reportar al NDI; la guía administrativa del consejo recomienda comprobar el registro al contratar.",
note:"Alaska utiliza la continuidad del empleo como condición relevante para conservar la certificación; no debe interpretarse la ausencia de un mínimo de horas anuales como ausencia de requisitos de formación.",
},
{
name:"Arizona",abbr:"AZ",region:"Oeste",slug:"arizona",authority:"Arizona Peace Officer Standards and Training Board (AZPOST)",
law:"Arizona Revised Statutes §§41-1821–41-1828.02; Arizona Law Enforcement Officers’ Bill of Rights, A.R.S. §§38-1101–38-1121; Arizona Administrative Code, reglas R13-4-101–R13-4-208.",
entry:"AZPOST define los estándares de formación y certificación. Los organismos empleadores deben comprobar que la persona cumple los requisitos legales y formativos antes de ejercer funciones de agente certificado. La ley estatal contiene además garantías procesales específicas para investigaciones disciplinarias de agentes.",
training:"Mínimo registrado: 12 horas de capacitación continua cada año. Los requisitos adicionales de calificación profesional se regulan separadamente; esta síntesis no describe técnicas ni procedimientos operativos.",
discipline:"AZPOST puede iniciar procedimientos y adoptar medidas sobre certificación cuando se acredita una causa prevista en la ley o en sus reglas. Las decisiones pueden estar sujetas a procedimientos administrativos y revisión conforme al derecho estatal.",
publicity:"No se identificó una lista pública nominativa exigida por estatuto. AZPOST difunde acciones de su junta sin identificar necesariamente al agente. No se encontró un mandato estatal general de reporte al NDI.",
note:"La legislación de 2026 prevé consecuencias económicas para ciertos empleadores que no reincorporan a un agente después de que una terminación se declara injustificada en las instancias de revisión descritas por la ley.",
},
{
name:"Arkansas",abbr:"AR",region:"Sur",slug:"arkansas",authority:"Arkansas Commission on Law Enforcement Standards and Training (CLEST)",
law:"Arkansas Code, título 12, capítulo 9; subcapítulos sobre la comisión y la academia, más §§12-9-601–12-9-603 sobre empleo y notificaciones de separación; 12 CAR, parte 1.",
entry:"CLEST establece los estándares mínimos y administra la certificación de agentes. La habilitación depende de completar una academia reconocida y satisfacer las condiciones de selección y antecedentes fijadas por el código y las reglas de la comisión. Los empleadores deben remitir las notificaciones de empleo y separación exigidas por ley.",
training:"Mínimo estatal registrado: 24 horas de capacitación continua por año. La comisión determina qué cursos cuentan para el cumplimiento y puede establecer temas obligatorios adicionales.",
discipline:"CLEST puede suspender o revocar la certificación por las causas previstas en el capítulo 9 y sus reglas. Sus actas reflejan votaciones de descertificación identificadas por nombre, aunque no se encontró una lista pública general impuesta por estatuto.",
publicity:"Las actas de CLEST permiten rastrear decisiones disciplinarias; no se encontró una ley que obligue a mantener una base pública integral de agentes descertificados. No se identificó obligación estatal de reporte al NDI.",
note:"Conviene distinguir los registros de contratación y separación exigidos a las agencias de una lista pública general de descertificaciones: son instrumentos jurídicos diferentes.",
},
{
name:"California",abbr:"CA",region:"Oeste",slug:"california",authority:"Commission on Peace Officer Standards and Training (POST)",
law:"California Penal Code, capítulo 4.5 y disposiciones de POST, especialmente §13510.85; Government Code §§3300–3313 (Public Safety Officers Procedural Bill of Rights); reglamentos de POST, incluido el Reglamento 1003.",
entry:"POST fija estándares de selección, formación, certificación y mantenimiento de la elegibilidad profesional. Las agencias deben documentar la contratación, el estado de certificación y las separaciones conforme a las reglas. La ley exige mecanismos para revisar conductas que afectan la aptitud profesional y la elegibilidad.",
training:"Mínimo registrado: 24 horas cada dos años. A ello se suman cursos específicos periódicos, según la materia y la categoría del agente. Los temas adicionales pueden incluir derechos, diversidad, crisis y estándares profesionales.",
discipline:"La ley estatal establece causas para negar, suspender o revocar la certificación, incluidas determinadas faltas graves, condenas y conductas incompatibles con el ejercicio profesional. Las decisiones administrativas siguen el procedimiento de POST y las garantías estatales aplicables.",
publicity:"El Penal Code §13510.85 establece una lista pública de agentes cuya certificación fue revocada o suspendida conforme a la ley. California exige además reportes al NDI. El detalle de expedientes y los datos personales no incluidos en la publicación se rigen por sus normas de acceso y privacidad.",
note:"California cuenta con un marco estatal explícito de publicación y reporte nacional. Los derechos procesales de agentes y la obligación de transparencia deben leerse conjuntamente, no como reglas excluyentes.",
},
{
name:"Colorado",abbr:"CO",region:"Oeste",slug:"colorado",authority:"Colorado Peace Officers Standards and Training (P.O.S.T.) Board",
law:"Colorado Revised Statutes §§24-31-301–24-31-322 (POST), especialmente §24-31-321; §§24-31-901–24-31-908 (Law Enforcement Integrity); §18-8-802 sobre deber de informar e intervenir; reglas 4 CCR 901-1.",
entry:"La junta POST fija requisitos de certificación, formación y elegibilidad. La ley de integridad policial incorpora deberes profesionales y mecanismos para abordar determinadas conductas. La certificación estatal es distinta del nombramiento laboral que realiza cada agencia.",
training:"Mínimo registrado: 24 horas por año; al menos 12 horas deben corresponder a formación de habilidades que requieren actualización periódica. Las agencias pueden añadir programas internos de capacitación.",
discipline:"La junta puede adoptar medidas de certificación según las causas estatutarias, incluidas determinadas conductas graves e incumplimientos de estándares. La ley de integridad dispone obligaciones profesionales para intervenir ante conductas ilícitas y reportarlas por los canales establecidos.",
publicity:"C.R.S. §24-31-321 dispone una lista pública de certificaciones revocadas. No se identificó un mandato estatal general de reporte al NDI; ciertas reglas POST se refieren a anotaciones del índice para supuestos específicos.",
note:"Colorado combina regulación de la licencia profesional con una ley separada de integridad policial. Los dos marcos deben consultarse juntos.",
},
{
name:"Connecticut",abbr:"CT",region:"Noreste",slug:"connecticut",authority:"Police Officer Standards and Training Council (POSTC)",
law:"Connecticut General Statutes §§7-294a y siguientes; §7-291c sobre contratación de agentes con antecedentes de separación por conducta grave; §7-282e sobre deber de intervenir e informar; §29-6d sobre cámaras corporales; Regulations of Connecticut State Agencies.",
entry:"POSTC adopta estándares de formación y certificación y supervisa la preparación profesional. La ley restringe la contratación de determinadas personas que fueron despedidas o se retiraron durante una investigación de conducta grave. Los departamentos deben considerar el historial profesional que la legislación exige consultar.",
training:"Mínimo registrado: 40 horas cada tres años. La autoridad estatal y los empleadores pueden determinar cursos y materias adicionales para mantener la competencia profesional.",
discipline:"POSTC puede investigar y adoptar medidas de certificación. El marco incluye la obligación legal de intervenir e informar en los supuestos previstos, además de las reglas de investigación y disciplina del empleo público.",
publicity:"POSTC publica información sobre acciones disciplinarias, pero la matriz consultada no encontró una norma que exija una lista pública general. No se identificó obligación estatal general de reportar al NDI.",
note:"La restricción de recontratación de §7-291c hace especialmente importantes las verificaciones de empleo previo y las razones documentadas de separación.",
},
{
name:"Delaware",abbr:"DE",region:"Sur",slug:"delaware",authority:"Delaware Police Officer Standards and Training Commission (POST)",
law:"Delaware Code, título 11, capítulo 84; capítulo 92 (Police Officers’ Due Process, Accountability, Transparency Act); Delaware Administrative Code, título 1, §§801–803.",
entry:"La comisión establece los estándares profesionales, formación inicial y continuidad de la certificación. El marco legal se complementa con una ley específica de debido proceso, responsabilidad y transparencia para agentes. Las condiciones de contratación y las obligaciones de cada agencia deben respetar las normas de la comisión.",
training:"Mínimo reglamentario registrado: 16 horas por año. El contenido válido y la acreditación dependen de las reglas de la comisión; los departamentos pueden exigir más formación.",
discipline:"El régimen establece procedimientos de investigación, audiencia y decisión para determinados casos. La comisión puede adoptar medidas de certificación cuando se acreditan causales previstas por la ley o el reglamento.",
publicity:"11 Del. C. §8404A(5) dispone la publicación de resúmenes de decisiones que identifican a los agentes en los supuestos contemplados. La regulación aconseja consultar el NDI, pero la matriz no identifica un mandato estatutario general de reporte. Un cambio adicional estaba anunciado para el 20 de febrero de 2027 y todavía no debía tratarse como vigente al 6 de diciembre de 2026.",
note:"Delaware combina una comisión estatal de estándares con un estatuto particular de garantías procesales, transparencia y rendición de cuentas.",
},
{
name:"Florida",abbr:"FL",region:"Sur",slug:"florida",authority:"Criminal Justice Standards and Training Commission (CJSTC)",
law:"Florida Statutes §§943.085–943.255; §943.13 (requisitos de elegibilidad); §943.1395 (certificación y disciplina); §943.135 (formación continua); Florida Administrative Code, capítulos 11B-27 y 11B-35.",
entry:"La CJSTC fija los mínimos de selección y formación. La ley establece condiciones como edad mínima de 19 años, ciudadanía, educación secundaria o equivalente y requisitos de antecedentes y conducta. La certificación se vincula con la formación aprobada y la evaluación de elegibilidad.",
training:"Mínimo registrado: 40 horas cada cuatro años. Las reglas definen cómo se acredita la formación y qué cursos cuentan. La agencia empleadora puede imponer requisitos adicionales.",
discipline:"La comisión puede denegar, suspender o revocar certificaciones por las causas de §943.1395 y sus reglas, incluidas determinadas condenas, falsedades y faltas graves. La medida profesional es distinta de una sanción laboral o penal.",
publicity:"La matriz comparativa no identificó una obligación estatutaria de publicar una lista general de agentes descertificados ni un mandato general de reporte al NDI. Esto no elimina los registros disciplinarios o las reglas de acceso que puedan aplicarse a documentos concretos.",
note:"Florida regula la certificación mediante la CJSTC y distingue las condiciones de elegibilidad inicial de las causas posteriores para perder la certificación.",
},
{
name:"Georgia",abbr:"GA",region:"Sur",slug:"georgia",authority:"Georgia Peace Officer Standards and Training Council (POST)",
law:"Official Code of Georgia Annotated §§35-8-1 y siguientes; en particular §§35-8-8, 35-8-8.1, 35-8-9, 35-8-7.1, 35-8-7.2, 35-8-14 y 35-8-21; Georgia Comp. Rules, capítulo 464.",
entry:"POST regula las condiciones de certificación, la formación inicial y las obligaciones de los empleadores. Las agencias deben consultar y compartir determinados antecedentes profesionales durante la contratación. La ley prevé procedimientos disciplinarios y audiencias ante el consejo.",
training:"Mínimo registrado: 20 horas por año. El consejo puede reconocer cursos y fijar estándares de actualización o formación adicional.",
discipline:"El consejo puede suspender o revocar la certificación de acuerdo con las causales legales. La ley establece además obligaciones de registro y tratamiento de antecedentes profesionales, y reglas para determinados casos de información exculpatoria que pueden afectar la credibilidad de un agente.",
publicity:"No se identificó una lista pública estatutaria ni una consulta pública en línea general de descertificación. La matriz consultada tampoco encontró una obligación estatal de reporte al NDI.",
note:"Georgia dispone de reglas de intercambio de antecedentes para contratación y de mecanismos formales de disciplina, aunque no de una lista pública general nominativa según la matriz consultada.",
},
{
name:"Hawaii",abbr:"HI",region:"Oeste",slug:"hawaii",authority:"Hawaii Law Enforcement Standards Board (LESB)",
law:"Hawaii Revised Statutes, capítulo 139, especialmente §§139-1–139-13 y §139-8.5; §139-13(m) sobre estándares de formación periódica.",
entry:"Hawái está en transición hacia un sistema estatal de estándares y certificación. La LESB fue creada por ley, pero el programa de certificación de agentes está previsto para comenzar el 1 de julio de 2028. Por eso, al 6 de diciembre de 2026, todavía no existe un programa plenamente operativo de certificación estatal comparable al de otros estados.",
training:"No hay todavía un programa estatal de horas de capacitación continua en funcionamiento. La ley encomienda a la junta adoptar requisitos periódicos, incluido un curso cada dos años sobre el tema específico previsto en §139-13(m).",
discipline:"La ley establece funciones de revisión, comprobación de antecedentes e intercambio de información para la futura certificación. Desde el 1 de julio de 2026 se activan obligaciones legales de comprobación y comunicación previstas en §139-8.5, aunque la certificación general comienza en 2028.",
publicity:"No se encontró una lista pública de la LESB. Los informes de las policías de los condados al legislativo identifican determinadas suspensiones y despidos. Las normas sobre reporte al NDI se implementan en conexión con el nuevo sistema.",
note:"Hawái no debe describirse como si el sistema de certificación ya estuviera en pleno funcionamiento: la fecha legal de inicio es 1 de julio de 2028.",
},
{
name:"Idaho",abbr:"ID",region:"Oeste",slug:"idaho",authority:"Idaho Peace Officer Standards and Training (POST) Council",
law:"Idaho Code §§19-5101–19-5119; Idaho Administrative Procedures Act rules, IDAPA 11.11.01, incluidas las disposiciones sobre certificación y publicidad de acciones.",
entry:"El consejo POST fija los estándares de formación, certificación y mantenimiento de elegibilidad. La certificación depende de completar formación aceptada y cumplir requisitos de carácter e idoneidad. Las agencias deben utilizar los procedimientos estatales para documentar el estado profesional del agente.",
training:"Mínimo registrado: 40 horas cada dos años. El consejo determina cursos y condiciones de acreditación dentro de las reglas administrativas.",
discipline:"El consejo puede suspender o revocar certificaciones conforme a las causas legales y administrativas. La regla contempla supuestos de pérdida o restricción de certificación y el registro de las decisiones correspondientes.",
publicity:"IDAPA 11.11.01.112.07 dispone la publicación de una lista o información de agentes con certificación revocada. No se identificó un mandato estatutario general de reporte al NDI.",
note:"La publicación deriva de una regla administrativa identificable, no de una ley que deba citarse como si fuera un estatuto legislativo.",
},
{
name:"Illinois",abbr:"IL",region:"Medio Oeste",slug:"illinois",authority:"Illinois Law Enforcement Training and Standards Board (ILETSB)",
law:"50 Illinois Compiled Statutes 705 (Police Training Act), especialmente §§6.1, 6.3, 6.5 y 9.2; 20 Illinois Administrative Code, partes 1720, 1770 y 1790.",
entry:"ILETSB administra la certificación estatal. La ley diferencia acreditación de agentes a tiempo completo y parcial, establece estándares de contratación y permite verificar antecedentes de empleo previo. §6.5 regula el intercambio de información de contratación y separación.",
training:"Mínimo general registrado: 30 horas cada tres años, con materias adicionales que pueden tener periodicidad propia, incluidas obligaciones anuales o cursos específicos por ciclo. La cifra de 30 horas no sustituye esos módulos particulares.",
discipline:"50 ILCS 705 §6.1 contempla supuestos de descertificación automática y §6.3 permite actuaciones discrecionales por causas legalmente previstas. El órgano puede revisar conductas graves, inhabilidades y datos informados por los empleadores.",
publicity:"§9.2(d) crea una base pública de conducta profesional con información de agentes bajo los criterios legales. La utilización del NDI ocurre en la práctica de agencias, pero la ley estatal no nombra expresamente ese índice como obligación general.",
note:"Illinois tiene una distinción legal explícita entre descertificación automática y discrecional, además de una base pública prevista por ley.",
},
{
name:"Indiana",abbr:"IN",region:"Medio Oeste",slug:"indiana",authority:"Indiana Law Enforcement Training Board, con la Indiana Law Enforcement Academy (ILEA)",
law:"Indiana Code §5-2-1 y disposiciones conexas; §5-2-1-12.5(m) sobre información pública de descertificación; §36-8-2-2 sobre antecedentes de contratación; §33-39-12 sobre listas de información exculpatoria.",
entry:"El consejo estatal establece la formación y elegibilidad. La academia administra cursos básicos y el sistema de credenciales. La formación inicial de referencia se sitúa en 600 horas, sin perjuicio de los requisitos de ingreso y los módulos que la ley añada. Desde julio de 2026 las agencias deben solicitar a empleadores anteriores información completa sobre investigaciones y disciplina de los candidatos conforme a la regla aplicable.",
training:"Mínimo registrado: 24 horas cada año. La ley y el programa estatal contemplan materias profesionales como desescalada, trato con personas con enfermedades mentales o discapacidades, trata de personas y bienestar del agente.",
discipline:"El consejo puede adoptar medidas sobre la certificación por causas legales. Las agencias conservan obligaciones de revisar el historial de empleo y la información sobre conducta profesional antes de contratar.",
publicity:"§5-2-1-12.5(m) exige publicar nombres de agentes descertificados. Indiana también impone por ley obligaciones de reporte al NDI. La publicidad de otros expedientes se rige por las leyes estatales de acceso y privacidad.",
note:"Indiana destaca por combinar consulta de antecedentes laborales previos, lista pública legal y reporte nacional obligatorio.",
},
{
name:"Iowa",abbr:"IA",region:"Medio Oeste",slug:"iowa",authority:"Iowa Law Enforcement Academy Council",
law:"Iowa Code, capítulo 80B (consejo, formación, certificación y revocación); capítulo 80F (Peace Officer Bill of Rights y antecedentes de empleo); capítulo 80D para reservas; Iowa Administrative Code, capítulo 501.",
entry:"El consejo de la academia fija los requisitos de formación y certificación para agentes. La ley establece condiciones para la contratación, la continuidad de la licencia y la actuación disciplinaria. El capítulo 80F contiene garantías procesales de agentes y disposiciones sobre información de credibilidad.",
training:"Mínimo estatal registrado: 12 horas por año. El consejo establece el contenido y la acreditación dentro del programa de capacitación continua.",
discipline:"El consejo puede suspender o revocar la certificación mediante los procedimientos previstos. Las órdenes finales del consejo son registros públicos conforme a la regla administrativa aplicable.",
publicity:"No se encontró una lista pública integral de descertificaciones. Las decisiones finales sí pueden consultarse como registros públicos conforme al reglamento. No se identificó un mandato general al NDI.",
note:"En Iowa, la publicidad de órdenes definitivas no equivale a una base de datos nominal de todos los agentes cuya licencia fue retirada.",
},
{
name:"Kansas",abbr:"KS",region:"Medio Oeste",slug:"kansas",authority:"Kansas Commission on Peace Officers’ Standards and Training (KSCPOST)",
law:"Kansas Statutes Annotated §§74-5601–74-5623, especialmente §§74-5605, 74-5607a, 74-5611a y 74-5616; Kansas Administrative Regulations, capítulo 106.",
entry:"KSCPOST establece los requisitos de ingreso, formación y certificación. La ley regula las condiciones mínimas de los candidatos, el mantenimiento de estándares y las facultades de disciplina. §74-5611a establece un registro central relacionado con la elegibilidad profesional.",
training:"Mínimo registrado: 40 horas cada año. La comisión define la formación que se acredita y los cursos complementarios que deben realizarse para mantener la habilitación.",
discipline:"§74-5616 regula medidas disciplinarias y las causas que pueden afectar la certificación. El consejo puede publicar información de decisiones y aplicar los procedimientos de revisión establecidos.",
publicity:"KSCPOST publica información de agentes con certificación afectada, pero la matriz consultada no identificó una ley que ordene una lista pública general. No se encontró obligación legal general de reporte al NDI.",
note:"El registro central y las decisiones de certificación son instrumentos distintos: el registro no debe interpretarse como una lista pública general de sancionados.",
},
{
name:"Kentucky",abbr:"KY",region:"Sur",slug:"kentucky",authority:"Kentucky Law Enforcement Council (KLEC)",
law:"Kentucky Revised Statutes §§15.310–15.404; §§15.405–15.406 sobre verificaciones de agencias anteriores y otros estados; §§15.408–15.409; reglas 503 KAR, capítulos 1, 3 y 5.",
entry:"KLEC regula la certificación profesional. La legislación establece requisitos de edad, antecedentes, integridad y formación; la edad mínima de reclutamiento indicada por la ley es 20 años. También prevé controles de antecedentes y herramientas de bienestar o intervención temprana.",
training:"Mínimo registrado: 40 horas cada año. Los cursos deben cumplir las condiciones fijadas por KLEC y las reglas administrativas.",
discipline:"El consejo puede adoptar medidas sobre la certificación en las causales previstas por ley. Las verificaciones de empleadores y de otras jurisdicciones sirven para evaluar la idoneidad y antecedentes de una persona que solicita ingresar.",
publicity:"No se encontró una lista pública general de agentes descertificados. La información de estado profesional se comunica a las agencias empleadoras o puede obtenerse mediante solicitudes de acceso a registros públicos, según la ley aplicable. No se identificó mandato general al NDI.",
note:"Kentucky limita la disponibilidad pública de parte de la información de certificación; la consulta por una agencia empleadora no es lo mismo que acceso irrestricto del público.",
},
{
name:"Louisiana",abbr:"LA",region:"Sur",slug:"louisiana",authority:"Council on Peace Officer Standards and Training (POST Council), dentro de la Louisiana Commission on Law Enforcement",
law:"Louisiana Revised Statutes §§40:2401–40:2405.10 (estándares y formación); §§40:2531–40:2535 (Law Enforcement Officers’ Bill of Rights); §44:3 (registros de aplicación de la ley); Louisiana Administrative Code, título 22, parte III, capítulo 47.",
entry:"El consejo POST establece los mínimos de formación y certificación para las categorías de agentes cubiertas por la ley. Las academias y agencias deben cumplir las normas de formación aprobadas para que la persona pueda ejercer dentro del marco de certificación correspondiente.",
training:"Mínimo registrado: 20 horas por año. La comisión determina los cursos y requisitos administrativos que cuentan para el cumplimiento.",
discipline:"La ley establece un régimen de derechos y procedimientos para investigaciones de agentes y regula determinadas medidas disciplinarias. La certificación puede verse afectada por causales contempladas en la legislación y las reglas del consejo.",
publicity:"La matriz consultada no identificó una lista pública estatal de agentes descertificados ni un mandato general de reporte al NDI. Los registros de investigaciones y personal están sujetos a las excepciones de §44:3 y otras normas de acceso.",
note:"El Law Enforcement Officers’ Bill of Rights de Louisiana es una fuente procesal relevante; no debe confundirse con un catálogo completo de todas las políticas internas de una agencia.",
},
{
name:"Maine",abbr:"ME",region:"Noreste",slug:"maine",authority:"Board of Trustees of the Maine Criminal Justice Academy (MCJA)",
law:"25 Maine Revised Statutes, capítulo 341, §§2801–2809; reglas 16-227 C.M.R., capítulos 1, 3, 5, 7, 11, 13 y 15.",
entry:"La academia y su junta establecen la formación y certificación estatal. Las certificaciones se revisan anualmente y los registros deben renovarse o confirmarse conforme a las fechas y procedimientos fijados por la junta.",
training:"El número y el contenido de las horas de formación continua son fijados por la junta. La matriz comparativa no confirma un mínimo uniforme de horas para todos los agentes; la revisión anual de la certificación se realiza antes del 31 de marzo.",
discipline:"La junta conoce asuntos disciplinarios relacionados con certificación y puede imponer medidas cuando se acreditan las causas previstas en la ley y sus reglas.",
publicity:"MCJA publica una lista denominada Board Cases Public List, con nombres en los casos divulgados. La matriz no encontró una ley que exija una lista pública general ni obligación estatal general de reporte al NDI.",
note:"Maine tiene un mecanismo de publicación de casos decidido por la junta, aunque no equivale a una base legal exhaustiva que incluya todas las separaciones o investigaciones.",
},
{
name:"Maryland",abbr:"MD",region:"Sur",slug:"maryland",authority:"Maryland Police Training and Standards Commission (MPTSC)",
law:"Maryland Public Safety §§3-101–3-114 (accountability boards y disciplina); §§3-201–3-218 (formación y estándares); §3-511 (cámaras corporales); §3-524 (estándares de incidentes); General Provisions §§4-311 y 4-351.",
entry:"MPTSC establece los estándares de formación, selección y certificación. La estructura de accountability boards y los procedimientos de disciplina determinan cómo se investigan y revisan determinadas conductas. La ley también contiene reglas de identificación y transparencia de los agentes.",
training:"Mínimo registrado: 18 horas cada año. La comisión puede requerir formación adicional y las agencias pueden imponer módulos complementarios.",
discipline:"El marco establece juntas de rendición de cuentas, matrices disciplinarias y procedimientos de revisión. Existe una base de datos de descertificaciones relacionadas con determinados supuestos, aunque la ley no declara que sea de acceso público general.",
publicity:"No se identificó una lista pública estatutaria general ni obligación estatal de reporte al NDI. Las leyes de registros públicos y las excepciones de privacidad determinan qué información puede divulgarse. Desde el 1 de octubre de 2026 rigen restricciones estatales sobre el uso de cubiertas faciales en servicio y exigencias de identificación visible con excepciones definidas por política de comisión.",
note:"Maryland tiene una estructura de revisión disciplinaria y rendición de cuentas más detallada que una simple lista de licencias; los derechos de acceso dependen de reglas de privacidad y expediente.",
},
{
name:"Massachusetts",abbr:"MA",region:"Noreste",slug:"massachusetts",authority:"Massachusetts Peace Officer Standards and Training (POST) Commission",
law:"Massachusetts General Laws, capítulo 6E, especialmente §13(a), además de las normas y reglamentos de la comisión POST.",
entry:"La comisión POST mantiene el sistema de certificación y recertificación. Los organismos deben comprobar el estado de certificación, comunicar los hechos relevantes y respetar los procedimientos de la comisión. La certificación debe renovarse cada tres años.",
training:"La recertificación se produce cada tres años. La matriz consultada no confirmó un número único de horas de formación continua aplicable a todos los agentes, por lo que no se asigna una cifra inventada.",
discipline:"POST puede revisar la conducta profesional y adoptar medidas de certificación conforme al capítulo 6E. La comisión debe evaluar los antecedentes pertinentes y puede suspender o revocar la habilitación si se acreditan las causales legales.",
publicity:"M.G.L. c.6E §13(a) prevé una base pública de datos estadísticos sobre acciones de certificación y la ley exige informar al NDI en los supuestos establecidos. La publicación de estadísticas y decisiones no supone que todos los expedientes de investigación sean públicos.",
note:"La diferencia clave es entre recertificación trienal —confirmada— y un número de horas de formación continua que la fuente comparativa no pudo confirmar.",
},
{
name:"Michigan",abbr:"MI",region:"Medio Oeste",slug:"michigan",authority:"Michigan Commission on Law Enforcement Standards (MCOLES)",
law:"Michigan Compiled Laws §§28.601–28.616 (MCOLES Act); Separation of Employment Record Act, 2017 PA 128, MCL §§28.561 y siguientes; Michigan Administrative Code, reglas R28.14101–R28.14702.",
entry:"MCOLES establece estándares para selección, formación y licenciamiento. La ley de registros de separación de empleo exige conservar y tratar de modo regulado cierta información sobre la salida de agentes de sus puestos, útil para futuras contrataciones.",
training:"No se encontró un mínimo anual de horas establecido directamente por estatuto. MCOLES mantuvo un programa de 24 horas por año para el período 2025–2027; se trata de un programa de la comisión, no de una cifra estatutaria permanente.",
discipline:"MCOLES puede suspender o revocar credenciales dentro de las causales y procedimientos de la ley y las reglas. La información de separación puede ser relevante para la elegibilidad y el empleo posterior.",
publicity:"La matriz consultada no encontró lista pública general de descertificación ni mandato general de reporte al NDI. La ley sobre registros de separación no convierte automáticamente todo expediente laboral en público.",
note:"Para Michigan debe diferenciarse el mínimo legal del programa periódico de MCOLES, que puede variar entre períodos.",
},
{
name:"Minnesota",abbr:"MN",region:"Medio Oeste",slug:"minnesota",authority:"Minnesota Board of Peace Officer Standards and Training (POST Board)",
law:"Minnesota Statutes §§626.84–626.863; en particular §§626.8431, 626.8432, 626.8457, 626.8475, 626.87 y 626.89; Minnesota Rules del POST Board.",
entry:"El POST Board administra la licencia profesional. El código establece requisitos de elegibilidad y antecedentes, además de obligaciones de las agencias sobre políticas de conducta y notificación de determinadas faltas. La licencia estatal y el empleo en un departamento son decisiones jurídicas separadas.",
training:"Mínimo registrado: 48 horas cada tres años. Las reglas de renovación y los contenidos obligatorios se aplican al período de recertificación.",
discipline:"La ley contempla revocación automática para determinadas condenas y otras causales de inhabilidad. §626.8457 aborda políticas y notificación de mala conducta. §626.8475 impone deberes de intervención y comunicación en los supuestos legales.",
publicity:"Minn. Stat. §13.41 hace públicos determinados datos del estado de licencia, pero la matriz no encontró una lista estatutaria separada y completa de descertificaciones. Existe una barrera de contratación en reglas POST respecto de determinados registros nacionales; no se identificó mandato legal directo de reporte al NDI.",
note:"Minnesota ofrece datos públicos del estado de licencia, lo que no equivale a publicación completa de investigaciones, quejas o motivos disciplinarios.",
},
{
name:"Mississippi",abbr:"MS",region:"Sur",slug:"mississippi",authority:"Board on Law Enforcement Officer Standards and Training (BLEOST)",
law:"Mississippi Code §§45-6-1 y siguientes; en particular §§45-6-5, 45-6-7, 45-6-11, 45-6-16, 45-6-17 y 45-6-19; Mississippi Administrative Code, título 31, parte 301.",
entry:"BLEOST fija la formación y certificación de agentes y debe mantener información sobre personas sancionadas. La selección y continuidad de la certificación dependen de cumplir requisitos estatales y de las notificaciones de las agencias empleadoras.",
training:"Mínimo registrado: 24 horas por año. Los cursos deben ser reconocidos por el sistema estatal de estándares y formación.",
discipline:"La junta puede suspender o revocar la certificación. Una modificación de 2026 permite al director declarar administrativamente la inelegibilidad o revocar la certificación cuando el titular es acusado de un delito grave, sujeto al marco legal y a los mecanismos de impugnación aplicables. Una renuncia voluntaria puede implicar renuncia a una audiencia ante la junta.",
publicity:"§45-6-7(d) exige mantener una lista de agentes sancionados, pero la matriz no encontró que esa lista se publique al público. No se identificó un mandato general de reporte al NDI.",
note:"La reforma de 2026 introduce una consecuencia administrativa vinculada a la acusación de delito grave; no debe confundirse una acusación con una condena penal.",
},
{
name:"Missouri",abbr:"MO",region:"Medio Oeste",slug:"missouri",authority:"Director del Department of Public Safety; la POST Commission establece los estándares de formación",
law:"Revised Statutes of Missouri, capítulo 590, especialmente §§590.010–590.192, §590.180 sobre estado de licencia; §§590.502, 590.650, 590.653 y 590.1265; 11 CSR 75, capítulos 13–15.",
entry:"El Department of Public Safety administra el sistema de licencias y la comisión POST define la formación mínima. La preparación inicial de referencia exige al menos 600 horas. La ley regula requisitos, antecedentes, deberes de las agencias y sistemas de revisión.",
training:"Mínimo registrado: 24 horas anuales. Una reforma aprobada en 2025 añade, desde el 28 de agosto de 2027, seis horas de formación inicial relacionadas con perfiles raciales, sesgo implícito y desescalada para las categorías previstas por la ley.",
discipline:"La licencia puede suspenderse o revocarse por causas que incluyen condenas o conductas ilegales, falsedad de credenciales, infracciones graves de estándares, decisiones de otra jurisdicción o conducta incompatible con el servicio. Existen además garantías legales para agentes y mecanismos de revisión civil de determinadas quejas.",
publicity:"§590.180 hace público el estado de la licencia, pero otros registros disciplinarios pueden ser confidenciales. No se encontró una lista pública general de descertificaciones ni obligación general de reporte al NDI.",
note:"En Missouri, “estado de licencia público” no significa que todo el expediente de disciplina o investigación quede abierto al público.",
},
{
name:"Montana",abbr:"MT",region:"Oeste",slug:"montana",authority:"Public Safety Officer Standards and Training (POST) Council",
law:"Montana Code Annotated §2-15-2029 y título 44, capítulo 4, parte 4; MCA §7-32-303; Administrative Rules of Montana, capítulo 23.13.",
entry:"El POST Council fija estándares y administra la certificación y formación de los profesionales de seguridad pública cubiertos. Las agencias deben respetar los requisitos de nombramiento y certificación que establece la ley y el código administrativo.",
training:"Mínimo registrado: 20 horas cada dos años. La autoridad determina qué cursos sirven para mantener la certificación.",
discipline:"El consejo puede revisar conductas y adoptar decisiones sobre la certificación dentro de las causales y procedimientos legales. Los informes de integridad del organismo documentan actuaciones y resultados relevantes.",
publicity:"No se identificó una lista pública de descertificaciones exigida por estatuto. POST publica un Integrity Report. No se encontró mandato general de reporte al NDI.",
note:"El informe de integridad es un instrumento público de rendición de cuentas, pero no sustituye una base de datos nominal completa de descertificaciones.",
},
{
name:"Nebraska",abbr:"NE",region:"Medio Oeste",slug:"nebraska",authority:"Police Standards Advisory Council (PSAC), con la Nebraska Commission on Law Enforcement and Criminal Justice",
law:"Nebraska Revised Statutes §§81-1401 y siguientes, especialmente §§81-1414.07 y 81-1414.19; reglas administrativas del título 79 NAC.",
entry:"PSAC y la comisión estatal administran los estándares de formación, elegibilidad y certificación. Las agencias deben cumplir los criterios de selección y registrar los eventos que pueden afectar la habilitación profesional.",
training:"Mínimo registrado: 32 horas por año para las agencias comprendidas por la regla general. Una ley de 2026 fija un mínimo de 24 horas para agencias con menos de 25 agentes, con vigencia a partir del 1 de enero de 2027. La diferencia debe conservarse según el tamaño de la agencia y la fecha.",
discipline:"El organismo puede imponer medidas sobre certificación por las causas establecidas en el régimen. La ley regula la documentación de la disciplina y la publicación del registro.",
publicity:"§81-1414.19 establece una lista pública de agentes con certificación revocada o sancionada en los supuestos legales. No se identificó obligación estatal general de reporte al NDI.",
note:"La reducción a 24 horas para agencias pequeñas todavía no estaba vigente al 6 de diciembre de 2026; entra en vigor el 1 de enero de 2027.",
},
{
name:"Nevada",abbr:"NV",region:"Oeste",slug:"nevada",authority:"Nevada Commission on Peace Officers’ Standards and Training (POST)",
law:"Nevada Revised Statutes, capítulo 289, especialmente §§289.010–289.120 y §§289.450–289.680; Nevada Administrative Code, capítulo 289.",
entry:"POST fija los estándares estatales de elegibilidad, formación y certificación. El capítulo 289 establece condiciones de descalificación y mecanismos para comprobar antecedentes profesionales antes de certificar o contratar a un agente.",
training:"Mínimo registrado: 12 horas por año. Los cursos y la documentación deben cumplir las reglas de POST.",
discipline:"El consejo puede suspender o revocar credenciales en las causas enumeradas por la ley. Las agencias tienen obligaciones de notificar determinados cambios de situación y cooperar con las comprobaciones previas.",
publicity:"La ley exige búsquedas y comunicaciones relativas al registro nacional en los supuestos establecidos, pero la matriz no identificó una lista pública estatal general de descertificaciones. El acceso a otros registros depende de las reglas de Nevada.",
note:"Nevada dispone deberes legales de búsqueda y notificación relacionados con el registro de certificación; esto no equivale a que todos los datos disciplinarios estén publicados al público.",
},
{
name:"New Hampshire",abbr:"NH",region:"Noreste",slug:"new-hampshire",authority:"New Hampshire Police Standards and Training Council (PSTC)",
law:"New Hampshire Revised Statutes Annotated, capítulo 106-L, especialmente §§106-L:3, :5 y :17–:23; §§105:13-b, 105:13-d y 105:19; reglas administrativas POL 100–800.",
entry:"PSTC administra la formación y los estándares profesionales. La ley establece un sistema de revisión de conducta, investigaciones internas y mecanismos para reportar información relevante. Los agentes y agencias deben cumplir los requisitos de certificación y las reglas de conducta.",
training:"Desde 2025 se exige un mínimo de 24 horas anuales conforme a la regla administrativa; seis horas corresponden a temas obligatorios específicos. El organismo determina las materias y cómo acreditarlas.",
discipline:"El capítulo 106-L crea un marco de revisión de conducta y procedimientos para quejas, investigaciones internas y deberes de notificación. La certificación puede verse afectada por las decisiones del sistema de estándares.",
publicity:"RSA 106-L:22(III) exige un registro de quejas sin nombres de agentes; la matriz no identificó una lista pública nominal general. No se encontró mandato general de reporte al NDI. Las leyes de información exculpatoria de §§105:13-b y 105:13-d se relacionan con deberes de divulgación en procesos penales.",
note:"El registro sin nombres permite contabilizar o revisar quejas, pero no equivale a un índice público que identifique a cada agente.",
},
{
name:"New Jersey",abbr:"NJ",region:"Noreste",slug:"new-jersey",authority:"New Jersey Police Training Commission (PTC)",
law:"New Jersey Statutes Annotated, capítulo 52:17B, incluidas disposiciones de licencia de agentes, P.L.2022, capítulo 65; §§52:17B-67.1, 71a–71h y 77.16a; §§52:17B-4.14–4.16; §§52:17B-236.9–236.13.",
entry:"PTC administra los estándares y la formación para obtener y mantener la certificación. El régimen exige renovación trienal de licencias y educación continua conforme a reglamentos. La contratación y disciplina se complementan con directivas estatales y obligaciones de reporte de las agencias.",
training:"La licencia se renueva cada tres años y la educación continua se define por reglamento. La matriz consultada no asigna una cifra anual uniforme de horas, por lo que no se indica un número inventado.",
discipline:"La ley habilita medidas sobre licencias y regula procesos de disciplina. El fiscal general publica informes de disciplina grave con nombres en los casos cubiertos. Las reformas recientes también establecen reglas estatales de identificación del personal policial en servicio.",
publicity:"No se identificó una ley que exija una lista pública integral de todas las descertificaciones, aunque se publican informes de disciplina grave que pueden identificar a los agentes. El reporte al NDI está previsto por ley.",
note:"Debe distinguirse la renovación trienal de la licencia, la formación continua reglamentaria y los informes de disciplina grave publicados por la fiscalía general.",
},
{
name:"New Mexico",abbr:"NM",region:"Oeste",slug:"new-mexico",authority:"New Mexico Law Enforcement Certification Board (LECB); el Law Enforcement Standards and Training Council fija la formación",
law:"New Mexico Statutes Annotated, capítulo 29, artículo 7, especialmente §29-7-16; normas de la Law Enforcement Academy y reglamentos de estándares y entrenamiento.",
entry:"La junta LECB administra el estado de certificación y el consejo fija estándares de formación. El marco legal exige completar formación aprobada y cumplir requisitos de idoneidad y conducta para obtener y mantener la credencial.",
training:"Mínimo registrado: 40 horas cada dos años. El consejo determina cómo se computan y documentan los créditos.",
discipline:"La junta puede adoptar medidas de certificación conforme a las causas estatutarias. Las agencias deben informar los hechos profesionales relevantes y cumplir las reglas de investigación y separación.",
publicity:"NMSA §29-7-16 establece una lista pública de agentes descertificados en los supuestos regulados. No se identificó un mandato general de reporte al NDI.",
note:"El marco separa la función de certificación de la función de establecer estándares formativos; ambas intervienen en la situación profesional del agente.",
},
{
name:"New York",abbr:"NY",region:"Noreste",slug:"new-york",authority:"Municipal Police Training Council (MPTC), dentro de la Division of Criminal Justice Services (DCJS)",
law:"New York Executive Law, artículo 35, §§839, 840 y 845; General Municipal Law §209-q; Civil Service Law §58; 9 NYCRR Part 6056 y Part 6000.",
entry:"MPTC establece estándares de formación para policías municipales y otras categorías cubiertas. DCJS administra datos y recursos de formación. Las agencias deben cumplir requisitos legales de selección, formación y mantenimiento de registros.",
training:"La matriz consultada no encontró un mínimo general de horas anuales aplicable a todos los agentes. Sí se identifica formación estatutaria específica sobre crisis de salud mental y otros temas concretos cuando corresponden.",
discipline:"La estructura estatal permite revisar credenciales y mantener información sobre agentes que no cumplen los estándares. La certificación y la disciplina laboral de una agencia no son la misma decisión.",
publicity:"DCJS publica información de determinados agentes y acciones, pero la matriz no encontró que un estatuto exija una lista pública general. La regulación de DCJS permite remitir nombres al índice nacional en determinadas circunstancias, sin un mandato legal general que nombre el NDI.",
note:"New York se diferencia por la falta de un mínimo universal de horas anuales confirmado en la matriz; sí existen cursos obligatorios de materias específicas.",
},
{
name:"North Carolina",abbr:"NC",region:"Sur",slug:"north-carolina",authority:"Criminal Justice Education and Training Standards Commission y Sheriffs’ Education and Training Standards Commission",
law:"North Carolina General Statutes, capítulos 17C y 17E; §§17C-14 y 17E-14 sobre registros públicos de certificación; reglamentos 12 NCAC, capítulos 9 y 10.",
entry:"El sistema tiene dos comisiones: una para agentes de justicia penal y otra para sheriffs y sus oficiales. Ambas administran estándares, formación, certificación y medidas sobre credenciales. La contratación debe cumplir los requisitos de las comisiones aplicables.",
training:"La comisión de justicia penal registra 24 créditos de educación continua por año. Las exigencias exactas para sheriffs y categorías especiales deben consultarse en el reglamento correspondiente, por lo que no se generaliza automáticamente la misma cifra a toda persona empleada por una oficina del sheriff.",
discipline:"Las comisiones pueden suspender o revocar certificaciones por causas previstas en los capítulos 17C y 17E y sus reglas. Los procedimientos y registros se rigen por la comisión competente para cada categoría.",
publicity:"§§17C-14 y 17E-14 prevén listas públicas para los agentes alcanzados por cada comisión. No se identificó mandato estatal general de reporte al NDI.",
note:"North Carolina requiere leer por separado el régimen de agentes policiales y el de sheriffs: existen dos comisiones y referencias legales distintas.",
},
{
name:"North Dakota",abbr:"ND",region:"Medio Oeste",slug:"north-dakota",authority:"North Dakota Peace Officer Standards and Training (POST) Board",
law:"North Dakota Century Code, capítulo 12-63; North Dakota Administrative Code, artículo 109-02 y demás reglas del título 109.",
entry:"POST Board establece la formación, licencia y estándares de conducta de los agentes comprendidos. Las reglas administrativas precisan requisitos de academia, instructores, renovación y responsabilidad profesional.",
training:"Mínimo registrado: 60 horas cada tres años. La junta determina los cursos que satisfacen el ciclo y puede exigir formación adicional para categorías concretas.",
discipline:"El consejo puede investigar y adoptar medidas adversas sobre certificación. Las reglas incluyen un código de conducta y procedimientos para revisar la idoneidad profesional.",
publicity:"No se encontró una lista pública general establecida por estatuto. La junta publica actas de reuniones que pueden incluir medidas adversas. No se identificó obligación estatal general de reporte al NDI.",
note:"La fuente administrativa central es el título 109 del North Dakota Administrative Code; sus reglas desarrollan la ley estatal del capítulo 12-63.",
},
{
name:"Ohio",abbr:"OH",region:"Medio Oeste",slug:"ohio",authority:"Ohio Peace Officer Training Commission (OPOTC)",
law:"Ohio Revised Code §§109.71–109.804; Ohio Administrative Code, capítulos 109:2-1 y 109:2-18.",
entry:"OPOTC regula estándares de academia, formación y certificación. La ley determina requisitos de formación inicial y facultades de la comisión sobre la habilitación de agentes y academias. Las agencias empleadoras deben cumplir las reglas estatales de formación y mantenimiento de la elegibilidad.",
training:"Mínimo registrado: 24 horas por año. La comisión reconoce y organiza cursos obligatorios o de actualización, con contenidos que pueden variar según la cohorte y la función profesional.",
discipline:"La comisión puede imponer medidas sobre certificación por causas legales y administrativas, incluidas conductas que demuestren que una persona ya no cumple las condiciones profesionales requeridas.",
publicity:"No se identificó una lista pública estatutaria general de agentes descertificados ni un mandato estatal general de reporte al NDI. Las audiencias y decisiones concretas se rigen por las reglas de la comisión y las leyes de registros públicos.",
note:"La formación de actualización y los requisitos de formación inicial pueden modificarse por cohortes; la ficha indica el mínimo anual comparativo y no todas las reglas de cada academia.",
},
{
name:"Oklahoma",abbr:"OK",region:"Sur",slug:"oklahoma",authority:"Council on Law Enforcement Education and Training (CLEET)",
law:"70 Oklahoma Statutes §§3311–3318; 19 O.S. §510; Oklahoma Administrative Code, título 390.",
entry:"CLEET administra la formación y los estándares de certificación de agentes. La ley define la organización del consejo, las academias reconocidas y las condiciones para obtener y mantener la certificación.",
training:"Mínimo registrado: 25 horas por año, incluidas dos horas sobre salud mental. La autoridad estatal define los cursos aceptados y el registro de cumplimiento.",
discipline:"CLEET puede revisar la certificación y celebrar audiencias disciplinarias. Los procesos y decisiones están sujetos a las reglas estatales; las audiencias disciplinarias son públicas en los supuestos informados.",
publicity:"La matriz no encontró una lista pública general de descertificaciones ni mandato general de reporte al NDI. La publicidad de una audiencia no implica que todos los expedientes o datos estén abiertos.",
note:"Oklahoma sí registra un módulo anual específico de salud mental dentro de su mínimo de 25 horas.",
},
{
name:"Oregon",abbr:"OR",region:"Oeste",slug:"oregon",authority:"Oregon Department of Public Safety Standards and Training (DPSST)",
law:"Oregon Revised Statutes §§181A.355–181A.690, incluido §181A.667 sobre registros de personal y §181A.681 sobre deberes de intervención e información; §§243.706, 243.808–243.812 y 131.915–131.945; Oregon Administrative Rules 259-008.",
entry:"DPSST administra la certificación y los estándares profesionales. El régimen establece requisitos de formación, condiciones de elegibilidad, deberes de intervención y comunicación y reglas sobre registros personales relevantes para certificación.",
training:"Mínimo registrado: 84 horas cada tres años. La formación incluye, entre otros temas no operativos, ética anual, salud mental y respuesta a crisis, equidad, primeros auxilios y actualización de liderazgo para supervisores, con periodicidades específicas.",
discipline:"La ley permite denegar, suspender o revocar la certificación ante determinadas condenas y conductas graves. §181A.681 establece deberes de intervención y reporte en los casos que cubre la norma. Los expedientes de personal se tratan conforme a §181A.667 y las leyes de acceso.",
publicity:"La matriz no identificó una lista pública general de descertificaciones ni un mandato estatal general de reporte al NDI. La publicación de decisiones o datos se rige por la ley y las políticas estatales.",
note:"Oregon tiene uno de los ciclos de formación más extensos en horas acumuladas: 84 horas por ciclo trienal. La cifra no debe confundirse con 84 horas anuales.",
},
{
name:"Pennsylvania",abbr:"PA",region:"Noreste",slug:"pennsylvania",authority:"Municipal Police Officers’ Education and Training Commission (MPOETC); existe un órgano distinto para sheriffs y deputies",
law:"53 Pennsylvania Consolidated Statutes, capítulo 21, subcapítulo sobre municipal police training; para sheriffs, 44 Pa.C.S. §§7423 y siguientes; reglamentos y avisos MPOETC.",
entry:"MPOETC establece estándares de educación, formación y certificación para policías municipales cubiertos. Los sheriffs y deputies tienen una estructura separada, por lo que no debe atribuirse a MPOETC toda la regulación de esas oficinas.",
training:"Se requieren al menos 12 horas académicas de actualización por año para las categorías cubiertas. La certificación puede tener una vigencia de hasta dos años, según el marco y el cumplimiento de las condiciones reglamentarias.",
discipline:"La autoridad puede suspender o retirar certificaciones por incumplimientos y causas previstas. La disciplina laboral de un municipio o condado se rige además por sus propias reglas y acuerdos aplicables.",
publicity:"La matriz consultada no identificó una lista estatutaria pública general de descertificaciones ni obligación de reporte al NDI. La información debe obtenerse conforme a las reglas de acceso correspondientes.",
note:"La separación entre la comisión municipal y la junta de sheriffs es esencial para identificar correctamente qué norma se aplica a cada cargo.",
},
{
name:"Rhode Island",abbr:"RI",region:"Noreste",slug:"rhode-island",authority:"Police Officers Commission on Standards and Training (POST)",
law:"Rhode Island General Laws, capítulo 42-28.2 (estándares y formación); capítulo 42-28.6 (Law Enforcement Officers’ Due Process, Accountability and Transparency Act); 270-RICR-30-00-2.",
entry:"La comisión puede certificar academias o escuelas de formación, pero no expide una licencia individual estatal de agente equivalente al modelo de otros estados. Por ello, no existe un sistema general de descertificación individual en los mismos términos.",
training:"La matriz comparativa no identificó un mínimo estatal universal de horas de formación continua para todos los agentes. Los programas de academia y las condiciones de los empleadores pueden añadir preparación y cursos.",
discipline:"El capítulo 42-28.6 crea un marco de debido proceso, responsabilidad y transparencia para procedimientos de quejas y disciplina. La comisión de estándares de formación no debe confundirse con una junta estatal que retire licencias individuales.",
publicity:"R.I. Gen. Laws §42-28.6-11(g) exige publicar con el nombre del agente determinados hallazgos de culpabilidad. La matriz identifica obligación estatutaria de reporte al NDI, aunque no existe una lista de descertificación individual al no existir ese sistema estatal de licencia.",
note:"Rhode Island es una excepción institucional: regula las academias y la disciplina, pero la comisión no certifica individualmente a los agentes.",
},
{
name:"South Carolina",abbr:"SC",region:"Sur",slug:"south-carolina",authority:"South Carolina Law Enforcement Training Council (LETC), con la Criminal Justice Academy",
law:"South Carolina Code §§23-23-10–23-23-160; §23-23-57 sobre formación específica; §§30-2-500–30-2-515 sobre privacidad y protección de información; South Carolina Regulations, capítulo 37.",
entry:"LETC y la academia establecen los estándares estatales de formación y certificación. Los candidatos deben completar los cursos de formación reconocidos y satisfacer los requisitos de elegibilidad. Las agencias deben informar cambios profesionales de acuerdo con las reglas.",
training:"Mínimo registrado: 40 horas cada tres años. La comisión puede fijar contenido obligatorio, cursos de actualización y estándares de acreditación.",
discipline:"El consejo tiene atribuciones para revisar la certificación y adoptar medidas por causas de inelegibilidad o conducta profesional. La regulación incluye deberes de información y seguimiento de ciertas decisiones.",
publicity:"La matriz no encontró una lista pública general de descertificaciones; los hallazgos sobre ciertos incidentes no se publican por mandato estatutario general. La regulación 37-112 establece obligaciones de reporte al NDI.",
note:"La existencia de un deber de reporte nacional no significa que la identidad y todo el expediente disciplinario estén abiertos al público en Carolina del Sur.",
},
{
name:"South Dakota",abbr:"SD",region:"Medio Oeste",slug:"south-dakota",authority:"South Dakota Law Enforcement Officers Standards and Training Commission",
law:"South Dakota Codified Laws §§23-3-26–23-3-47; Administrative Rules of South Dakota, artículo 2:01.",
entry:"La comisión estatal establece requisitos de formación y certificación de agentes. Las reglas administrativas desarrollan condiciones de elegibilidad, formación reconocida y procedimientos de la comisión.",
training:"Mínimo registrado: 40 horas cada dos años. La comisión determina cómo se documentan y reconocen los cursos.",
discipline:"La comisión puede revisar y modificar la certificación por causas estatutarias o administrativas. Las agencias deben cumplir las reglas de notificación y cooperación en los procesos de estándares.",
publicity:"No se identificó una lista pública general de descertificación. ARSD 2:01:11:01 exige reportes al registro nacional en los supuestos establecidos por la norma administrativa.",
note:"La obligación de reporte al NDI deriva de una regla administrativa, no de una referencia estatutaria que deba citarse de forma distinta.",
},
{
name:"Tennessee",abbr:"TN",region:"Sur",slug:"tennessee",authority:"Tennessee Peace Officer Standards and Training (POST) Commission",
law:"Tennessee Code Annotated, título 38, capítulo 8, incluidas §§38-8-102, 38-8-104 y 38-8-105–107; Tennessee Comp. Rules & Regulations 1110-01 a 1110-10.",
entry:"La comisión POST regula la certificación, selección y formación. Antes de certificar, el sistema exige comprobaciones de antecedentes profesionales y registros nacionales en los supuestos legales. Las reglas también prevén vías específicas para oficiales que buscan reconocimiento de formación o experiencia obtenida fuera del estado.",
training:"Mínimo registrado: 40 horas cada año. Los módulos, cursos y documentación son fijados por la comisión y pueden diferir según el tipo de agente o sus funciones.",
discipline:"La comisión decide medidas sobre certificaciones y publica decisiones en sus reuniones. Las agencias tienen deberes de consulta y notificación antes de contratar o certificar a personas con antecedentes profesionales relevantes.",
publicity:"No existe una lista pública estatal general según la matriz, pero las decisiones mensuales de la comisión identifican a agentes en determinados casos. La ley exige revisar el registro nacional antes de certificar. Una regla de 2026 contempla un sistema de puntos de formación, experiencia y educación para agentes provenientes de otros estados, junto con un curso de transición.",
note:"Las decisiones mensuales publicadas son una fuente de información nominal, aunque no constituyen un registro único de todos los agentes descertificados.",
},
{
name:"Texas",abbr:"TX",region:"Sur",slug:"texas",authority:"Texas Commission on Law Enforcement (TCOLE)",
law:"Texas Occupations Code, capítulo 1701; reglas administrativas de TCOLE y disposiciones conexas sobre contratación, formación, certificación y disciplina.",
entry:"TCOLE administra la licencia profesional y los estándares de formación. La comisión mantiene registros de credenciales, revisa la elegibilidad y determina las condiciones para obtener y mantener la licencia conforme al capítulo 1701.",
training:"Mínimo registrado: 40 horas cada dos años para las categorías cubiertas. Existen cursos adicionales obligatorios que dependen de la función, la fecha de formación y los cambios normativos; la cifra no significa que todos los módulos sean idénticos para cada agente.",
discipline:"TCOLE puede suspender, revocar o denegar licencias en las causas del capítulo 1701 y las reglas. Las agencias deben enviar información pertinente y cumplir las obligaciones de registro y notificación.",
publicity:"La base de datos disciplinaria no es de acceso público general y está sujeta a confidencialidad. Las revocaciones se comunican al registro nacional que TCOLE designe; la ley no necesariamente nombra un único índice por su nombre.",
note:"Texas mantiene una diferencia importante entre el expediente disciplinario confidencial y la comunicación de revocaciones al registro nacional designado.",
},
{
name:"Utah",abbr:"UT",region:"Oeste",slug:"utah",authority:"Utah Peace Officer Standards and Training (POST) Division and Council",
law:"Utah Code §§53-6-103, 53-6-106, 53-6-202, 53-6-203, 53-6-210.5 y 53-6-211; capítulos 53-14 y 53-25; reglas administrativas R728.",
entry:"POST administra la formación inicial, certificación y requisitos de elegibilidad. El capítulo 53-14 regula comprobaciones previas a la contratación y mecanismos de intervención temprana. Las agencias deben cumplir deberes de información y estándares de aptitud.",
training:"Mínimo registrado: 40 horas cada año. La autoridad determina la acreditación de los cursos y puede exigir formación especializada en categorías o funciones concretas.",
discipline:"§53-6-211 contempla suspensión y revocación de certificaciones. §53-6-210.5 establece deberes profesionales de intervención y reporte en las circunstancias que cubre la ley. Los mecanismos de supervisión y credibilidad profesional también están contemplados por la legislación estatal.",
publicity:"No se encontró una lista pública general de descertificación. Una regla POST exige incorporar información al NDI, aunque la matriz no encontró que el deber esté establecido directamente por estatuto.",
note:"Utah impone obligaciones de intervención y notificación; la publicación de una lista de licencias y el reporte nacional son cuestiones separadas.",
},
{
name:"Vermont",abbr:"VT",region:"Noreste",slug:"vermont",authority:"Vermont Criminal Justice Council (VCJC)",
law:"20 Vermont Statutes §§2351 y siguientes, especialmente §2358; capítulo 151; reglas del VCJC, incluidas reglas 20 (capacitación anual), 21 (recertificación), 25 (suspensión o revocación), 26 (regulación profesional) y 28 (código de conducta); §2409(c) sobre el registro público de quejas.",
entry:"VCJC fija formación básica, estándares profesionales y capacitación continua. La ley requiere que los agentes cumplan la formación básica y la capacitación anual, salvo exenciones autorizadas. El consejo mantiene un código de conducta profesional y recibe quejas.",
training:"Para 2026 el mínimo publicado es 30 horas de capacitación anual. La regla del consejo fija cómo se acredita el curso y qué obligaciones corresponden al ciclo de recertificación.",
discipline:"La regla 25 contempla suspensión o revocación por condenas graves, incumplimiento de formación, fraude o error en certificación y otras causas legales. La recertificación puede verse afectada tras períodos prolongados sin empleo policial; la regla 21 regula la expiración y renovación.",
publicity:"20 V.S.A. §2409(c) dispone un registro público de quejas. Los nombres se incluyen cuando hay cargos o disciplina conforme a la regla. No se identificó un deber general de reporte al NDI.",
note:"Vermont posee un consejo con funciones de estándares profesionales, recepción y seguimiento de quejas y adjudicación de determinadas cuestiones de conducta.",
},
{
name:"Virginia",abbr:"VA",region:"Sur",slug:"virginia",authority:"Virginia Criminal Justice Services Board y Department of Criminal Justice Services (DCJS)",
law:"Code of Virginia §§15.2-1705–15.2-1708; §§9.1-102 y 9.1-116.01; §§19.2-83.3–19.2-83.7; reglamentos de DCJS sobre estándares y formación.",
entry:"DCJS y la junta establecen requisitos de formación, certificación y elegibilidad. Los organismos empleadores deben verificar que los agentes cumplen los estándares y mantener la documentación profesional requerida.",
training:"Mínimo registrado: 40 horas cada dos años. La autoridad determina los cursos reconocidos y las áreas de actualización obligatorias.",
discipline:"Las autoridades estatales pueden revisar la certificación y la elegibilidad conforme a la ley y a los reglamentos. La disciplina laboral también se gestiona por la agencia empleadora, dentro de los procedimientos aplicables.",
publicity:"Los registros de descertificación están cerrados al acceso público bajo las reglas identificadas por la matriz; no se encontró una lista pública general ni obligación estatal de reporte al NDI.",
note:"Virginia presenta límites fuertes a la divulgación pública de datos de descertificación. La ausencia de una lista pública no significa que no existan registros administrativos internos.",
},
{
name:"Washington",abbr:"WA",region:"Oeste",slug:"washington",authority:"Washington State Criminal Justice Training Commission (CJTC)",
law:"Revised Code of Washington, capítulo 43.101, especialmente §43.101.400(4); reglas administrativas de la CJTC y normas relacionadas con estándares y rendición de cuentas.",
entry:"CJTC establece estándares de formación, certificación y continuidad profesional para agentes. La ley regula notificaciones, revisión de conductas y la información que debe compartir la comisión con organismos empleadores y otras autoridades.",
training:"Mínimo registrado: 24 horas cada año. Los cursos de formación continua y las condiciones para acreditar su cumplimiento son fijados por la comisión.",
discipline:"La comisión puede suspender o revocar certificaciones por causales estatales, y debe procesar la información de separaciones y conductas profesionales que la ley exige reportar.",
publicity:"RCW §43.101.400(4) establece una lista pública de agentes cuyas certificaciones fueron revocadas. La ley exige además reportes al NDI en los supuestos contemplados.",
note:"Washington cuenta con una de las reglas más claras de publicación estatutaria de la lista de revocaciones y de reporte nacional.",
},
{
name:"West Virginia",abbr:"WV",region:"Sur",slug:"west-virginia",authority:"West Virginia Law-Enforcement Professional Standards (LEPS) Subcommittee",
law:"West Virginia Code, capítulo 30, artículo 29; reglas legislativas 149 CSR 2.",
entry:"El subcomité LEPS administra estándares de formación y certificación de agentes. Las academias y agencias deben cumplir las condiciones estatales de educación, elegibilidad y mantenimiento de la certificación.",
training:"Mínimo registrado: 16 horas cada año. Las normas también pueden establecer verificaciones profesionales adicionales por período o función, que no se detallan aquí cuando implican procedimientos operativos.",
discipline:"El organismo puede adoptar medidas sobre certificación de acuerdo con la ley y las reglas. La documentación de personal y las decisiones de separación se sujetan a excepciones específicas de acceso público.",
publicity:"No se encontró una lista pública general de descertificación. Los registros de personal que no terminan en condena están exentos de determinadas obligaciones de divulgación pública. No se identificó mandato general al NDI.",
note:"West Virginia mantiene una protección amplia sobre registros de personal no vinculados a una condena; eso limita la transparencia pública de algunos procesos.",
},
{
name:"Wisconsin",abbr:"WI",region:"Medio Oeste",slug:"wisconsin",authority:"Wisconsin Law Enforcement Standards Board (LESB), con apoyo del Department of Justice",
law:"Wisconsin Statutes §165.85; Wisconsin Administrative Code, capítulos LES 1–9 y manuales de recertificación de LESB.",
entry:"LESB establece estándares mínimos de empleo, educación, formación y certificación para agentes comprendidos. La ley dispone un curso preparatorio de al menos 600 horas y define las condiciones para mantener la elegibilidad profesional.",
training:"Mínimo del programa de recertificación registrado: 24 horas por año fiscal, que va del 1 de julio al 30 de junio. El manual anual de LESB determina los cursos y la documentación aceptada.",
discipline:"La junta puede denegar, suspender o retirar certificaciones por causas previstas en §165.85 y sus reglas, relacionadas con incumplimientos de formación, falsedad, antecedentes o conducta profesional incompatible con la certificación.",
publicity:"No se identificó una lista pública estatal general de agentes descertificados ni obligación general de reporte al NDI. El estado de certificación y los registros de personal deben revisarse bajo las reglas de acceso aplicables.",
note:"La obligación de 24 horas se formula por año fiscal, no por año calendario; las horas deben computarse en el período correcto.",
},
{
name:"Wyoming",abbr:"WY",region:"Oeste",slug:"wyoming",authority:"Wyoming Peace Officer Standards and Training (POST) Commission",
law:"Wyoming Statutes §§9-1-701–9-1-711; reglas POST Commission, capítulos 1–5, 7–11 y 14.",
entry:"POST establece certificación básica y profesional. La certificación básica tiene vigencia de dos años bajo las condiciones previstas; la certificación profesional exige capacitación continua y otros requisitos de mantenimiento. Las agencias deben notificar nombramientos y separaciones dentro del plazo legal.",
training:"Para la certificación profesional se exigen 40 horas cada dos años conforme a la regla POST. Debe distinguirse este requisito de la certificación básica y de cualquier capacitación adicional de la agencia.",
discipline:"Una condena por delito grave posterior al nombramiento produce la revocación automática en el supuesto legal. La comisión puede solicitar registros de personal relacionados con la certificación y la agencia debe remitir notificaciones de nombramiento, despido, renuncia o fallecimiento dentro de 15 días.",
publicity:"La matriz no identificó una lista pública general de agentes descertificados ni obligación general de reporte al NDI. La comisión puede recibir documentación pertinente, aunque el público no obtiene por ello acceso irrestricto a todos los archivos de personal.",
note:"Wyoming especifica plazos breves de notificación de cambios de empleo y un ciclo de 40 horas por dos años para la certificación profesional.",
}
];

const grid = document.getElementById("police-grid");
const search = document.getElementById("police-search");
const region = document.getElementById("police-region");
const count = document.getElementById("police-count");
const empty = document.getElementById("police-empty");

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, ch => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  }[ch]));
}

function policeCard(s) {
  const searchable = [s.name,s.abbr,s.authority,s.law,s.entry,s.training,s.discipline,s.publicity,s.note].join(" ").toLowerCase();
  return `
  <details class="police-state" id="${escapeHtml(s.slug)}" data-region="${escapeHtml(s.region)}" data-search="${escapeHtml(searchable)}">
    <summary class="police-state-summary">
      <span class="state-abbr">${escapeHtml(s.abbr)}</span>
      <span class="police-state-title"><strong>${escapeHtml(s.name)}</strong><small>${escapeHtml(s.authority)}</small></span>
      <span class="state-region">${escapeHtml(s.region.toUpperCase())}</span>
      <span class="expand-mark" aria-hidden="true">＋</span>
    </summary>
    <div class="police-state-content">
      <div class="police-rule-block"><span>01 · AUTORIDAD CERTIFICADORA</span><p>${escapeHtml(s.authority)}. Este organismo establece o administra los estándares estatales de formación, certificación o elegibilidad dentro de su competencia.</p></div>
      <div class="police-rule-block"><span>02 · BASE NORMATIVA ESCRITA</span><p>${escapeHtml(s.law)}</p></div>
      <div class="police-rule-block"><span>03 · INGRESO Y HABILITACIÓN</span><p>${escapeHtml(s.entry)}</p></div>
      <div class="police-rule-block"><span>04 · FORMACIÓN CONTINUA</span><p>${escapeHtml(s.training)}</p></div>
      <div class="police-rule-block"><span>05 · DISCIPLINA, SUSPENSIÓN Y REVOCACIÓN</span><p>${escapeHtml(s.discipline)}</p></div>
      <div class="police-rule-block"><span>06 · REGISTROS Y TRANSPARENCIA</span><p>${escapeHtml(s.publicity)}</p></div>
      <div class="police-state-note"><strong>Observación jurídica:</strong> ${escapeHtml(s.note)}</div>
      <div class="police-source-line">Referencia estatal registrada en el compendio · Vigencia debe comprobarse en la edición oficial correspondiente.</div>
    </div>
  </details>`;
}

function renderPolice() {
  const q = search.value.trim().toLowerCase();
  const selectedRegion = region.value;
  const filtered = POLICE_STATES.filter(s =>
    (!q || [s.name,s.abbr,s.authority,s.law,s.entry,s.training,s.discipline,s.publicity,s.note].join(" ").toLowerCase().includes(q)) &&
    (selectedRegion === "all" || s.region === selectedRegion)
  );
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
    if (target && target.tagName === "DETAILS") target.open = true;
    if (target) target.scrollIntoView({behavior:"smooth",block:"center"});
  });
}