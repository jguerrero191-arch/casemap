const STORAGE_KEY = "consultant-market-map-v2";

const SOURCE_TYPE_LABELS = {
  company_site: "Company site",
  industry_report: "Industry report",
  news: "News",
  expert_call: "Expert call",
  public_filing: "Public filing",
  trade_association: "Trade association",
  user_notes: "User notes",
  working_assumption: "Working assumption",
};

const GENERIC_TERMS = new Set([
  "tech",
  "technology",
  "software",
  "healthcare",
  "market",
  "industry",
  "services",
  "consumer",
  "energy",
  "retail",
  "finance",
]);

const ENTITY_STOPWORDS = new Set([
  "Market",
  "Markets",
  "Industry",
  "Industries",
  "Report",
  "Reports",
  "Study",
  "Studies",
  "Overview",
  "Commentary",
  "Resources",
  "Notes",
  "North",
  "South",
  "East",
  "West",
  "America",
  "Americas",
  "Europe",
  "Asia",
  "Global",
  "Commercial",
  "Public",
  "Industrial",
  "Company",
  "Companies",
  "Customers",
  "Buyers",
  "Vendors",
  "Providers",
  "Demand",
  "Growth",
  "Value",
  "Chain",
  "Customer",
  "Product",
  "Products",
  "Services",
  "Operations",
  "Deployment",
  "Network",
  "Platforms",
  "Platform",
  "Automation",
  "Heat",
  "Pumps",
  "Revenue",
  "Cycle",
  "Charging",
  "Infrastructure",
  "Billing",
  "Claims",
  "Hospitals",
]);

const LOWER_ENTITY_STOPWORDS = new Set(
  Array.from(ENTITY_STOPWORDS, (value) => value.toLowerCase())
);

const TREND_KEYWORDS = [
  "increasing",
  "growing",
  "shift",
  "shifting",
  "demand",
  "pressure",
  "expanding",
  "expansion",
  "consolid",
  "bundl",
  "adoption",
  "automation",
  "regulat",
  "margin",
  "uptime",
  "deployment",
  "integration",
  "workflow",
  "funding",
  "efficiency",
  "procurement",
  "recurring",
];

const LENS_BLUEPRINTS = {
  product: [
    {
      name: "Core Products",
      description: "Primary product vendors and companies selling the core market offer.",
      inclusion_rule: "Companies whose main role is delivering the core product or platform.",
      keywords: ["product", "hardware", "equipment", "device", "platform", "solution", "core", "manufacturer", "vendor"],
    },
    {
      name: "Software and Intelligence",
      description: "Software, analytics, controls, and workflow layers that sit on top of the product.",
      inclusion_rule: "Companies whose role is managing data, software, automation, or control.",
      keywords: ["software", "analytics", "automation", "workflow", "control", "monitoring", "data", "ai", "saas"],
    },
    {
      name: "Service and Delivery",
      description: "Implementation, operations, maintenance, and managed-service providers.",
      inclusion_rule: "Companies whose primary role is implementation, service, support, or operations.",
      keywords: ["service", "support", "maintenance", "operations", "delivery", "deployment", "integration", "managed", "consulting"],
    },
    {
      name: "Channels and Aggregators",
      description: "Distributors, networks, operators, and aggregators that shape access to the market.",
      inclusion_rule: "Companies whose primary role is distribution, aggregation, or go-to-market control.",
      keywords: ["channel", "network", "operator", "distribution", "reseller", "aggregator", "marketplace", "access"],
    },
  ],
  customer: [
    {
      name: "Enterprise and Strategic Accounts",
      description: "Solutions oriented around large organizations, strategic buyers, and complex deployments.",
      inclusion_rule: "Offers built around enterprise, industrial, utility, or multi-site buying needs.",
      keywords: ["enterprise", "fleet", "industrial", "hospital", "utility", "large", "corporate", "strategic"],
    },
    {
      name: "Mid-Market and Local Operators",
      description: "Providers serving smaller operators, regional customers, and less complex deployments.",
      inclusion_rule: "Offers aimed at mid-market buyers, local operators, or lighter-weight deployments.",
      keywords: ["mid-market", "regional", "operator", "commercial", "clinic", "local", "smb", "independent"],
    },
    {
      name: "Public Sector and Regulated Buyers",
      description: "Organizations and vendors shaped by public funding, regulation, or institutional procurement.",
      inclusion_rule: "Buyers or solutions linked to public-sector, municipal, or regulated demand.",
      keywords: ["government", "public", "municipal", "funding", "regulated", "school", "authority", "policy"],
    },
    {
      name: "End Users and Consumers",
      description: "The downstream user experience, access layer, and end-customer-facing propositions.",
      inclusion_rule: "Solutions framed around direct end users, patients, drivers, homeowners, or consumers.",
      keywords: ["consumer", "patient", "driver", "tenant", "resident", "homeowner", "user", "consumer-facing"],
    },
  ],
  value_chain: [
    {
      name: "Inputs and Enablers",
      description: "Critical inputs, upstream technologies, and foundational enablers.",
      inclusion_rule: "Companies supplying key inputs, components, or enabling technologies.",
      keywords: ["component", "supplier", "semiconductor", "input", "materials", "power", "infrastructure", "upstream"],
    },
    {
      name: "Build and Platform Creation",
      description: "Companies building the core product, platform, or system.",
      inclusion_rule: "Companies whose main role is manufacturing, engineering, or platform creation.",
      keywords: ["manufacturing", "build", "engineering", "platform", "development", "product", "equipment", "assembler"],
    },
    {
      name: "Distribution and Deployment",
      description: "Deployment partners, distributors, integrators, and implementation channels.",
      inclusion_rule: "Companies that install, distribute, integrate, or deploy the offer.",
      keywords: ["deployment", "install", "integrator", "distribution", "channel", "partner", "reseller", "go-to-market"],
    },
    {
      name: "Operations and End-Market Delivery",
      description: "Operators and service layers that control the downstream customer relationship.",
      inclusion_rule: "Companies that operate, maintain, or deliver the downstream service.",
      keywords: ["operations", "service", "customer", "operator", "maintenance", "network", "delivery", "recurring"],
    },
  ],
};

const VALUE_CHAIN_STAGES = [
  {
    name: "Inputs and Enablers",
    keywords: ["component", "supplier", "materials", "input", "upstream", "technology", "infrastructure", "power"],
  },
  {
    name: "Core Platform or Product",
    keywords: ["platform", "product", "equipment", "manufacturer", "software", "solution", "system", "build"],
  },
  {
    name: "Distribution and Deployment",
    keywords: ["distribution", "deployment", "integrator", "partner", "installer", "channel", "implementation"],
  },
  {
    name: "Operations and Ongoing Delivery",
    keywords: ["operations", "maintenance", "service", "customer", "support", "network", "managed", "recurring"],
  },
];

const SAMPLE_PACKS = {
  ev_charging: {
    label: "EV charging",
    query: {
      industry: "EV charging infrastructure",
      geography: "North America",
      focus: "Commercial and fleet",
      segmentation_lens: "value_chain",
    },
    clientQuestion:
      "Where in the stack should a client focus if they want defensible growth and recurring value capture?",
    rawNotes:
      "- Fleet buyers increasingly prefer bundled hardware, software, and maintenance contracts over one-off charger procurement.\n- Utilities and public funding programs still shape project economics, especially for corridor and fleet deployments.\n- Site uptime and remote load management are becoming purchase criteria, not nice-to-have features.\n- Deployment remains bottlenecked by utility coordination, site design, and field service complexity.",
    sources: [
      {
        id: "src_ev_1",
        title: "ABB E-mobility company overview",
        url: "https://new.abb.com/ev-charging",
        type: "company_site",
        snippet:
          "ABB E-mobility highlights DC fast charging equipment, charging management software, and large-scale deployment support for fleets and public charging operators.",
      },
      {
        id: "src_ev_2",
        title: "ChargePoint fleet solutions",
        url: "https://www.chargepoint.com/solutions/fleet",
        type: "company_site",
        snippet:
          "ChargePoint positions fleet charging around software visibility, depot management, and managed services rather than hardware alone.",
      },
      {
        id: "src_ev_3",
        title: "NREL charging infrastructure resources",
        url: "https://www.nrel.gov/transportation/electric-vehicle-charging.html",
        type: "industry_report",
        snippet:
          "NREL materials emphasize site design, utility interconnection, and uptime management as central constraints on charging deployment at scale.",
      },
      {
        id: "src_ev_4",
        title: "Electrification Coalition charging resources",
        url: "https://www.electrificationcoalition.org",
        type: "trade_association",
        snippet:
          "Public incentives, corridor buildout programs, and commercial fleet electrification continue to influence deployment priorities and capital availability.",
      },
    ],
  },
  industrial_heat_pumps: {
    label: "Industrial heat pumps",
    query: {
      industry: "Industrial heat pumps",
      geography: "Europe",
      focus: "Process heat decarbonization",
      segmentation_lens: "product",
    },
    clientQuestion:
      "How should a client think about the competitive map and where adoption is most likely to accelerate first?",
    rawNotes:
      "- Adoption is strongest where regulation and energy prices push industrial sites toward electrified process heat.\n- Customers often need engineering support and integration, not just equipment supply.\n- Project economics depend on site-specific temperature requirements and retrofit complexity.\n- Buyers want proof of uptime and operating-cost savings before scaling across multiple plants.",
    sources: [
      {
        id: "src_hp_1",
        title: "MAN Energy Solutions industrial heat pump overview",
        url: "https://www.man-es.com",
        type: "company_site",
        snippet:
          "MAN Energy Solutions frames industrial heat pumps as integrated engineering systems requiring design support, installation, and long-term service.",
      },
      {
        id: "src_hp_2",
        title: "Siemens process heat decarbonization notes",
        url: "https://www.siemens.com",
        type: "company_site",
        snippet:
          "Siemens positions electrification and controls as part of a broader process-optimization workflow for industrial customers.",
      },
      {
        id: "src_hp_3",
        title: "IEA industrial heat decarbonization report",
        url: "https://www.iea.org",
        type: "industry_report",
        snippet:
          "Industrial heat decarbonization depends on energy prices, policy support, retrofit feasibility, and sector-specific temperature needs.",
      },
      {
        id: "src_hp_4",
        title: "European Heat Pump Association resources",
        url: "https://www.ehpa.org",
        type: "trade_association",
        snippet:
          "The European Heat Pump Association highlights policy support, supply-chain capacity, and installer capability as major adoption constraints.",
      },
    ],
  },
  ai_rcm: {
    label: "AI revenue cycle",
    query: {
      industry: "AI revenue cycle automation",
      geography: "United States",
      focus: "Provider workflows and hospital systems",
      segmentation_lens: "customer",
    },
    clientQuestion:
      "Which parts of the market are most strategic if a client wants to own high-value workflow rather than point automation?",
    rawNotes:
      "- Hospitals want measurable lift in denials prevention, prior authorization speed, and coder productivity.\n- Buyers are skeptical of stand-alone AI tools without workflow integration or system-of-record connectivity.\n- Credibility depends on reference customers, domain expertise, and measurable ROI.\n- Vendors that move from point solutions into end-to-end workflow ownership may capture more recurring value.",
    sources: [
      {
        id: "src_rcm_1",
        title: "Waystar automation platform overview",
        url: "https://www.waystar.com",
        type: "company_site",
        snippet:
          "Waystar emphasizes end-to-end revenue cycle workflows, analytics, and automation embedded within provider operations.",
      },
      {
        id: "src_rcm_2",
        title: "AKASA revenue cycle automation overview",
        url: "https://www.akasa.com",
        type: "company_site",
        snippet:
          "AKASA focuses on AI automation across denials management, coding support, and hospital back-office workflows.",
      },
      {
        id: "src_rcm_3",
        title: "HFMA automation commentary",
        url: "https://www.hfma.org",
        type: "trade_association",
        snippet:
          "HFMA commentary points to staffing pressure, denials complexity, and ROI scrutiny as major drivers for automation investment.",
      },
      {
        id: "src_rcm_4",
        title: "Healthcare provider technology market note",
        url: "https://example.com/healthcare-market-note",
        type: "industry_report",
        snippet:
          "Provider buyers increasingly prefer automation that plugs into existing revenue cycle systems rather than isolated tools with narrow use cases.",
      },
    ],
  },
};

const appState = {
  query: {
    industry: "",
    geography: "",
    focus: "",
    segmentation_lens: "product",
  },
  clientQuestion: "",
  rawNotes: "",
  sources: [],
  marketMap: null,
  validation: [],
  dirty: false,
};

const form = document.querySelector("#marketForm");
const industryInput = document.querySelector("#industry");
const geographyInput = document.querySelector("#geography");
const focusInput = document.querySelector("#focus");
const clientQuestionInput = document.querySelector("#clientQuestion");
const rawNotesInput = document.querySelector("#rawNotes");
const sourceTitleInput = document.querySelector("#sourceTitle");
const sourceUrlInput = document.querySelector("#sourceUrl");
const sourceTypeInput = document.querySelector("#sourceType");
const sourceSnippetInput = document.querySelector("#sourceSnippet");
const sourceWorkbenchEl = document.querySelector("#sourceWorkbench");
const sourceCountBadgeEl = document.querySelector("#sourceCountBadge");
const autosaveStatusEl = document.querySelector("#autosaveStatus");
const inputFeedbackEl = document.querySelector("#inputFeedback");
const resultsEl = document.querySelector("#results");
const emptyStateEl = document.querySelector("#emptyState");
const dirtyBannerEl = document.querySelector("#dirtyBanner");
const marketTitleEl = document.querySelector("#marketTitle");
const marketDescriptionEl = document.querySelector("#marketDescription");
const marketHeadlineEl = document.querySelector("#marketHeadline");
const marketImplicationEl = document.querySelector("#marketImplication");
const marketLensEl = document.querySelector("#marketLens");
const confidenceBadgeEl = document.querySelector("#confidenceBadge");
const evidenceCoverageEl = document.querySelector("#evidenceCoverage");
const generatedAtEl = document.querySelector("#generatedAt");
const validationListEl = document.querySelector("#validationList");
const sourceListEl = document.querySelector("#sourceList");
const segmentsGridEl = document.querySelector("#segmentsGrid");
const valueChainListEl = document.querySelector("#valueChainList");
const trendsListEl = document.querySelector("#trendsList");
const implicationsListEl = document.querySelector("#implicationsList");
const openQuestionsListEl = document.querySelector("#openQuestionsList");
const slideOutlineListEl = document.querySelector("#slideOutlineList");

init();

function init() {
  bindStaticEvents();

  const restored = loadSession();
  if (restored) {
    hydrateState(restored);
    populateFormFromState();
    renderAll();
    updateAutosaveStatus("Restored previous local session.");
    return;
  }

  loadPack("ev_charging");
}

function bindStaticEvents() {
  document.querySelectorAll(".sample-chip").forEach((button) => {
    button.addEventListener("click", () => {
      loadPack(button.dataset.pack);
    });
  });

  document.querySelector("#resetSessionBtn").addEventListener("click", resetSession);
  document.querySelector("#addSourceBtn").addEventListener("click", addSourceFromBuilder);
  document.querySelector("#copyBriefBtn").addEventListener("click", copyBriefToClipboard);
  document.querySelector("#exportBriefBtn").addEventListener("click", exportBrief);
  document.querySelector("#exportMarkdownBtn").addEventListener("click", exportMarkdown);
  document.querySelector("#exportJsonBtn").addEventListener("click", exportJson);
  document.querySelector("#addSegmentBtn").addEventListener("click", addSegment);
  document.querySelector("#addStageBtn").addEventListener("click", addStage);
  document.querySelector("#addTrendBtn").addEventListener("click", addTrend);
  document.querySelector("#addImplicationBtn").addEventListener("click", addImplication);
  document.querySelector("#addQuestionBtn").addEventListener("click", addOpenQuestion);

  form.addEventListener("submit", handleGenerate);
  form.addEventListener("change", () => {
    readFormIntoState();
    markDirty();
  });

  sourceWorkbenchEl.addEventListener("click", handleSourceWorkbenchClick);
  sourceWorkbenchEl.addEventListener("change", handleSourceWorkbenchChange);
  segmentsGridEl.addEventListener("click", handleSegmentClick);
  segmentsGridEl.addEventListener("change", handleSegmentChange);
  valueChainListEl.addEventListener("click", handleValueChainClick);
  valueChainListEl.addEventListener("change", handleValueChainChange);
  trendsListEl.addEventListener("click", handleTrendClick);
  trendsListEl.addEventListener("change", handleTrendChange);
  implicationsListEl.addEventListener("click", handleImplicationClick);
  implicationsListEl.addEventListener("change", handleImplicationChange);
  openQuestionsListEl.addEventListener("click", handleQuestionClick);
  openQuestionsListEl.addEventListener("change", handleQuestionChange);

  marketDescriptionEl.addEventListener("input", (event) => {
    if (!appState.marketMap) return;
    appState.marketMap.market_summary.description = event.target.value;
  });

  marketDescriptionEl.addEventListener("change", persistOutputEdits);
  marketHeadlineEl.addEventListener("input", (event) => {
    if (!appState.marketMap) return;
    appState.marketMap.market_summary.headline = event.target.value;
  });
  marketHeadlineEl.addEventListener("change", persistOutputEdits);
  marketImplicationEl.addEventListener("input", (event) => {
    if (!appState.marketMap) return;
    appState.marketMap.market_summary.implication = event.target.value;
  });
  marketImplicationEl.addEventListener("change", persistOutputEdits);
}

function loadPack(packKey) {
  const pack = SAMPLE_PACKS[packKey];
  if (!pack) return;

  appState.query = cloneData(pack.query);
  appState.clientQuestion = pack.clientQuestion;
  appState.rawNotes = pack.rawNotes;
  appState.sources = cloneData(pack.sources);
  appState.marketMap = generateMarketMap(appState);
  appState.validation = validateMarketMap(appState.marketMap);
  appState.dirty = false;

  populateFormFromState();
  renderAll();
  saveSession();
  updateAutosaveStatus(`Loaded ${pack.label} sample and saved locally.`);
  clearFeedback();
  updateSampleButtonState(packKey);
}

function resetSession() {
  appState.query = {
    industry: "",
    geography: "",
    focus: "",
    segmentation_lens: "product",
  };
  appState.clientQuestion = "";
  appState.rawNotes = "";
  appState.sources = [];
  appState.marketMap = null;
  appState.validation = [];
  appState.dirty = false;

  populateFormFromState();
  renderAll();
  saveSession();
  updateAutosaveStatus("Cleared session. Ready for a fresh market map.");
  clearFeedback();
  updateSampleButtonState(null);
}

function handleGenerate(event) {
  event.preventDefault();
  readFormIntoState();

  const blocker = getInputBlocker();
  if (blocker) {
    showFeedback(blocker);
    return;
  }

  clearFeedback();
  appState.marketMap = generateMarketMap(appState);
  appState.validation = validateMarketMap(appState.marketMap);
  appState.dirty = false;

  renderAll();
  saveSession();
  updateAutosaveStatus("Generated new consultant brief and saved locally.");
}

function getInputBlocker() {
  const industry = appState.query.industry.trim();
  if (!industry) {
    return "Add an industry before generating.";
  }

  if (GENERIC_TERMS.has(industry.toLowerCase()) && !appState.rawNotes.trim() && appState.sources.length === 0) {
    return "That industry framing is too broad on its own. Narrow the market or add evidence before generating.";
  }

  return "";
}

function addSourceFromBuilder() {
  const title = sourceTitleInput.value.trim();
  const url = sourceUrlInput.value.trim();
  const type = sourceTypeInput.value;
  const snippet = sourceSnippetInput.value.trim();

  if (!title && !snippet) {
    showFeedback("Add at least a source title or an evidence snippet before saving a source.");
    return;
  }

  clearFeedback();
  appState.sources.push({
    id: makeId("src"),
    title: title || "Untitled source",
    url,
    type,
    snippet,
  });

  sourceTitleInput.value = "";
  sourceUrlInput.value = "";
  sourceSnippetInput.value = "";
  sourceTypeInput.value = "company_site";

  readFormIntoState();
  markDirty();
  renderSourceWorkbench();
  saveSession();
  updateAutosaveStatus("Added source and saved locally.");
}

function readFormIntoState() {
  const lens = new FormData(form).get("lens");
  appState.query = {
    industry: industryInput.value.trim(),
    geography: geographyInput.value.trim(),
    focus: focusInput.value.trim(),
    segmentation_lens: lens || "product",
  };
  appState.clientQuestion = clientQuestionInput.value.trim();
  appState.rawNotes = rawNotesInput.value.trim();
}

function populateFormFromState() {
  industryInput.value = appState.query.industry || "";
  geographyInput.value = appState.query.geography || "";
  focusInput.value = appState.query.focus || "";
  clientQuestionInput.value = appState.clientQuestion || "";
  rawNotesInput.value = appState.rawNotes || "";
  const radio = document.querySelector(`input[name="lens"][value="${appState.query.segmentation_lens}"]`);
  if (radio) radio.checked = true;
  renderSourceWorkbench();
}

function renderAll() {
  renderSourceWorkbench();
  renderDirtyBanner();

  if (!appState.marketMap) {
    resultsEl.classList.add("hidden");
    emptyStateEl.classList.remove("hidden");
    return;
  }

  resultsEl.classList.remove("hidden");
  emptyStateEl.classList.add("hidden");
  renderSummary();
  renderValidation();
  renderSourceSummary();
  renderSegments();
  renderValueChain();
  renderTrends();
  renderImplications();
  renderOpenQuestions();
  renderSlideOutline();
}

function renderDirtyBanner() {
  if (appState.dirty && appState.marketMap) {
    dirtyBannerEl.classList.remove("hidden");
  } else {
    dirtyBannerEl.classList.add("hidden");
  }
}

function renderSourceWorkbench() {
  sourceCountBadgeEl.textContent = `${appState.sources.length} source${appState.sources.length === 1 ? "" : "s"}`;
  sourceWorkbenchEl.innerHTML = "";

  if (appState.sources.length === 0) {
    sourceWorkbenchEl.innerHTML = `
      <div class="source-card">
        <p>No sources added yet. Paste research notes or add curated source snippets to improve the map quality.</p>
      </div>
    `;
    return;
  }

  appState.sources.forEach((source, index) => {
    const card = document.createElement("article");
    card.className = "source-card";
    card.innerHTML = `
      <div class="source-card-header">
        <span class="source-chip">${escapeHtml(humanizeSourceType(source.type))}</span>
        <button class="mini-btn" type="button" data-action="remove-source" data-index="${index}">
          Remove
        </button>
      </div>
      <div class="input-row">
        <label>Title</label>
        <input data-action="source-field" data-index="${index}" data-field="title" value="${escapeAttribute(source.title)}" />
      </div>
      <div class="input-row">
        <label>URL</label>
        <input data-action="source-field" data-index="${index}" data-field="url" value="${escapeAttribute(source.url)}" />
      </div>
      <div class="input-row">
        <label>Source type</label>
        <select data-action="source-field" data-index="${index}" data-field="type">
          ${renderSourceTypeOptions(source.type)}
        </select>
      </div>
      <div class="input-row">
        <label>Snippet</label>
        <textarea data-action="source-field" data-index="${index}" data-field="snippet">${escapeHtml(source.snippet)}</textarea>
      </div>
    `;
    sourceWorkbenchEl.appendChild(card);
  });
}

function renderSummary() {
  marketTitleEl.textContent = appState.marketMap.market_summary.title;
  marketDescriptionEl.value = appState.marketMap.market_summary.description;
  marketHeadlineEl.value = appState.marketMap.market_summary.headline;
  marketImplicationEl.value = appState.marketMap.market_summary.implication;
  marketLensEl.textContent = formatLens(appState.marketMap.query.segmentation_lens);
  confidenceBadgeEl.textContent = `${computeConfidence(appState.validation)} / 100`;
  evidenceCoverageEl.textContent = formatEvidenceCoverage(appState.marketMap.evidence_overview);
  generatedAtEl.textContent = humanizeDate(appState.marketMap.generated_at);
}

function renderValidation() {
  validationListEl.innerHTML = "";
  appState.validation.forEach((item) => {
    const li = document.createElement("li");
    li.className = `status-${item.level}`;
    li.textContent = item.message;
    validationListEl.appendChild(li);
  });
}

function renderSourceSummary() {
  sourceListEl.innerHTML = "";
  appState.marketMap.sources.forEach((source) => {
    const card = document.createElement("article");
    card.className = "source-summary-card";
    const urlMarkup = source.url
      ? `<a href="${escapeAttribute(source.url)}" target="_blank" rel="noreferrer">${escapeHtml(source.title)}</a>`
      : `<strong>${escapeHtml(source.title)}</strong>`;
    card.innerHTML = `
      <div class="source-chip-row">
        <span class="source-chip">${escapeHtml(humanizeSourceType(source.type))}</span>
        <span class="source-chip">${escapeHtml(source.id)}</span>
      </div>
      ${urlMarkup}
      <p>${escapeHtml(source.snippet || "No snippet added.")}</p>
    `;
    sourceListEl.appendChild(card);
  });
}

function renderSegments() {
  segmentsGridEl.innerHTML = "";
  appState.marketMap.segments.forEach((segment, index) => {
    const card = document.createElement("article");
    card.className = "segment-card";
    card.innerHTML = `
      <div class="input-row">
        <label>Name</label>
        <input data-action="segment-field" data-index="${index}" data-field="name" value="${escapeAttribute(segment.name)}" />
      </div>
      <div class="input-row">
        <label>Description</label>
        <textarea data-action="segment-field" data-index="${index}" data-field="description">${escapeHtml(segment.description)}</textarea>
      </div>
      <div class="input-row">
        <label>Inclusion rule</label>
        <textarea data-action="segment-field" data-index="${index}" data-field="inclusion_rule">${escapeHtml(segment.inclusion_rule)}</textarea>
      </div>
      <div class="input-row">
        <label>Add company</label>
        <div class="panel-header">
          <input data-action="segment-company-input" data-index="${index}" placeholder="Add a company name" />
          <button class="mini-btn" type="button" data-action="segment-company-add" data-index="${index}">
            Add
          </button>
        </div>
      </div>
      <div class="chip-list">
        ${segment.companies
          .map(
            (company, companyIndex) => `
              <span class="chip">
                ${escapeHtml(company.name)}
                <button
                  type="button"
                  data-action="segment-company-remove"
                  data-index="${index}"
                  data-company-index="${companyIndex}"
                >
                  x
                </button>
              </span>
            `
          )
          .join("")}
      </div>
      <div class="source-ref-list">${renderSourceRefs(segment.source_ids)}</div>
      <div class="inline-actions">
        <button class="mini-btn" type="button" data-action="remove-segment" data-index="${index}">
          Remove segment
        </button>
      </div>
    `;
    segmentsGridEl.appendChild(card);
  });
}

function renderValueChain() {
  valueChainListEl.innerHTML = "";
  appState.marketMap.value_chain.forEach((stage, index) => {
    const card = document.createElement("article");
    card.className = "stage-card";
    card.innerHTML = `
      <div class="input-row">
        <label>Stage</label>
        <input data-action="stage-field" data-index="${index}" data-field="stage" value="${escapeAttribute(stage.stage)}" />
      </div>
      <div class="input-row">
        <label>Players</label>
        <textarea data-action="stage-field" data-index="${index}" data-field="players">${escapeHtml(stage.players.join(", "))}</textarea>
      </div>
      <div class="source-ref-list">${renderSourceRefs(stage.source_ids)}</div>
      <div class="inline-actions">
        <button class="mini-btn" type="button" data-action="remove-stage" data-index="${index}">
          Remove stage
        </button>
      </div>
    `;
    valueChainListEl.appendChild(card);
  });
}

function renderTrends() {
  trendsListEl.innerHTML = "";
  appState.marketMap.trends.forEach((trend, index) => {
    const card = document.createElement("article");
    card.className = "trend-card";
    card.innerHTML = `
      <div class="input-row">
        <label>Trend statement</label>
        <textarea data-action="trend-field" data-index="${index}" data-field="statement">${escapeHtml(trend.statement)}</textarea>
      </div>
      <div class="source-ref-list">${renderSourceRefs(trend.source_ids)}</div>
      <div class="inline-actions">
        <button class="mini-btn" type="button" data-action="remove-trend" data-index="${index}">
          Remove trend
        </button>
      </div>
    `;
    trendsListEl.appendChild(card);
  });
}

function renderImplications() {
  implicationsListEl.innerHTML = "";
  appState.marketMap.implications.forEach((item, index) => {
    const card = document.createElement("article");
    card.className = "editable-item";
    card.innerHTML = `
      <div class="input-row">
        <label>Implication</label>
        <textarea data-action="implication-field" data-index="${index}" data-field="statement">${escapeHtml(item.statement)}</textarea>
      </div>
      <div class="source-ref-list">${renderSourceRefs(item.source_ids)}</div>
      <div class="inline-actions">
        <button class="mini-btn" type="button" data-action="remove-implication" data-index="${index}">
          Remove implication
        </button>
      </div>
    `;
    implicationsListEl.appendChild(card);
  });
}

function renderOpenQuestions() {
  openQuestionsListEl.innerHTML = "";
  appState.marketMap.open_questions.forEach((question, index) => {
    const card = document.createElement("article");
    card.className = "editable-item";
    card.innerHTML = `
      <div class="input-row">
        <label>Question</label>
        <textarea data-action="question-field" data-index="${index}" data-field="question">${escapeHtml(question)}</textarea>
      </div>
      <div class="inline-actions">
        <button class="mini-btn" type="button" data-action="remove-question" data-index="${index}">
          Remove question
        </button>
      </div>
    `;
    openQuestionsListEl.appendChild(card);
  });
}

function renderSlideOutline() {
  slideOutlineListEl.innerHTML = "";
  refreshSlideOutline();
  appState.marketMap.slide_outline.forEach((slide) => {
    const card = document.createElement("article");
    card.className = "slide-card";
    card.innerHTML = `
      <p class="section-label">${escapeHtml(slide.label)}</p>
      <h4>${escapeHtml(slide.title)}</h4>
      <ul>
        ${slide.bullets.map((bullet) => `<li>${escapeHtml(bullet)}</li>`).join("")}
      </ul>
    `;
    slideOutlineListEl.appendChild(card);
  });
}

function handleSourceWorkbenchClick(event) {
  const action = event.target.dataset.action;
  if (action !== "remove-source") return;
  const index = Number(event.target.dataset.index);
  appState.sources.splice(index, 1);
  markDirty();
  renderSourceWorkbench();
  saveSession();
  updateAutosaveStatus("Removed source and saved locally.");
}

function handleSourceWorkbenchChange(event) {
  const action = event.target.dataset.action;
  if (action !== "source-field") return;
  const index = Number(event.target.dataset.index);
  const field = event.target.dataset.field;
  appState.sources[index][field] = event.target.value;
  markDirty();
  renderSourceWorkbench();
  saveSession();
  updateAutosaveStatus("Updated source and saved locally.");
}

function handleSegmentClick(event) {
  const action = event.target.dataset.action;
  if (!action || !appState.marketMap) return;

  if (action === "segment-company-add") {
    const index = Number(event.target.dataset.index);
    const input = segmentsGridEl.querySelector(`[data-action="segment-company-input"][data-index="${index}"]`);
    const value = input.value.trim();
    if (!value) return;
    appState.marketMap.segments[index].companies.push({
      name: value,
      description: `${value} appears in this segment based on the current draft and should be pressure-tested with evidence.`,
      source_ids: [],
    });
    syncSegmentSourceIds();
    appState.validation = validateMarketMap(appState.marketMap);
    renderAll();
    saveSession();
    return;
  }

  if (action === "segment-company-remove") {
    const index = Number(event.target.dataset.index);
    const companyIndex = Number(event.target.dataset.companyIndex);
    appState.marketMap.segments[index].companies.splice(companyIndex, 1);
    syncSegmentSourceIds();
    appState.validation = validateMarketMap(appState.marketMap);
    renderAll();
    saveSession();
    return;
  }

  if (action === "remove-segment") {
    const index = Number(event.target.dataset.index);
    appState.marketMap.segments.splice(index, 1);
    appState.validation = validateMarketMap(appState.marketMap);
    renderAll();
    saveSession();
  }
}

function handleSegmentChange(event) {
  const action = event.target.dataset.action;
  if (action !== "segment-field" || !appState.marketMap) return;
  const index = Number(event.target.dataset.index);
  const field = event.target.dataset.field;
  appState.marketMap.segments[index][field] = event.target.value;
  appState.validation = validateMarketMap(appState.marketMap);
  renderAll();
  saveSession();
}

function handleValueChainClick(event) {
  const action = event.target.dataset.action;
  if (action !== "remove-stage" || !appState.marketMap) return;
  const index = Number(event.target.dataset.index);
  appState.marketMap.value_chain.splice(index, 1);
  appState.validation = validateMarketMap(appState.marketMap);
  renderAll();
  saveSession();
}

function handleValueChainChange(event) {
  const action = event.target.dataset.action;
  if (action !== "stage-field" || !appState.marketMap) return;
  const index = Number(event.target.dataset.index);
  const field = event.target.dataset.field;
  if (field === "players") {
    appState.marketMap.value_chain[index].players = parseCommaList(event.target.value);
  } else {
    appState.marketMap.value_chain[index][field] = event.target.value;
  }
  appState.validation = validateMarketMap(appState.marketMap);
  renderAll();
  saveSession();
}

function handleTrendClick(event) {
  const action = event.target.dataset.action;
  if (action !== "remove-trend" || !appState.marketMap) return;
  const index = Number(event.target.dataset.index);
  appState.marketMap.trends.splice(index, 1);
  appState.validation = validateMarketMap(appState.marketMap);
  renderAll();
  saveSession();
}

function handleTrendChange(event) {
  const action = event.target.dataset.action;
  if (action !== "trend-field" || !appState.marketMap) return;
  const index = Number(event.target.dataset.index);
  appState.marketMap.trends[index].statement = event.target.value;
  appState.validation = validateMarketMap(appState.marketMap);
  renderAll();
  saveSession();
}

function handleImplicationClick(event) {
  const action = event.target.dataset.action;
  if (action !== "remove-implication" || !appState.marketMap) return;
  const index = Number(event.target.dataset.index);
  appState.marketMap.implications.splice(index, 1);
  appState.validation = validateMarketMap(appState.marketMap);
  renderAll();
  saveSession();
}

function handleImplicationChange(event) {
  const action = event.target.dataset.action;
  if (action !== "implication-field" || !appState.marketMap) return;
  const index = Number(event.target.dataset.index);
  appState.marketMap.implications[index].statement = event.target.value;
  renderAll();
  saveSession();
}

function handleQuestionClick(event) {
  const action = event.target.dataset.action;
  if (action !== "remove-question" || !appState.marketMap) return;
  const index = Number(event.target.dataset.index);
  appState.marketMap.open_questions.splice(index, 1);
  appState.validation = validateMarketMap(appState.marketMap);
  renderAll();
  saveSession();
}

function handleQuestionChange(event) {
  const action = event.target.dataset.action;
  if (action !== "question-field" || !appState.marketMap) return;
  const index = Number(event.target.dataset.index);
  appState.marketMap.open_questions[index] = event.target.value;
  appState.validation = validateMarketMap(appState.marketMap);
  renderAll();
  saveSession();
}

function addSegment() {
  if (!appState.marketMap) return;
  appState.marketMap.segments.push({
    id: makeId("seg"),
    name: "New Segment",
    description: "Describe what belongs in this segment and why it should be standalone.",
    inclusion_rule: "State the inclusion rule clearly enough to avoid overlap.",
    companies: [],
    source_ids: [],
  });
  appState.validation = validateMarketMap(appState.marketMap);
  renderAll();
  saveSession();
}

function addStage() {
  if (!appState.marketMap) return;
  appState.marketMap.value_chain.push({
    stage: "New Stage",
    players: [],
    source_ids: [],
  });
  appState.validation = validateMarketMap(appState.marketMap);
  renderAll();
  saveSession();
}

function addTrend() {
  if (!appState.marketMap) return;
  appState.marketMap.trends.push({
    statement: "Describe a concrete market movement and why it matters.",
    source_ids: [],
  });
  appState.validation = validateMarketMap(appState.marketMap);
  renderAll();
  saveSession();
}

function addImplication() {
  if (!appState.marketMap) return;
  appState.marketMap.implications.push({
    statement: "Add a client-facing implication or decision hook.",
    source_ids: [],
  });
  renderAll();
  saveSession();
}

function addOpenQuestion() {
  if (!appState.marketMap) return;
  appState.marketMap.open_questions.push("Add a question that still needs evidence.");
  appState.validation = validateMarketMap(appState.marketMap);
  renderAll();
  saveSession();
}

function persistOutputEdits() {
  if (!appState.marketMap) return;
  refreshSlideOutline();
  saveSession();
  updateAutosaveStatus("Saved output edits locally.");
}

function markDirty() {
  if (appState.marketMap) {
    appState.dirty = true;
    renderDirtyBanner();
  }
  saveSession();
}

function saveSession() {
  const payload = {
    query: appState.query,
    clientQuestion: appState.clientQuestion,
    rawNotes: appState.rawNotes,
    sources: appState.sources,
    marketMap: appState.marketMap,
    dirty: appState.dirty,
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
}

function loadSession() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (_error) {
    return null;
  }
}

function hydrateState(saved) {
  appState.query = saved.query || appState.query;
  appState.clientQuestion = saved.clientQuestion || "";
  appState.rawNotes = saved.rawNotes || "";
  appState.sources = Array.isArray(saved.sources) ? saved.sources : [];
  appState.marketMap = saved.marketMap || null;
  appState.dirty = Boolean(saved.dirty);
  appState.validation = appState.marketMap ? validateMarketMap(appState.marketMap) : [];
}

function generateMarketMap(session) {
  const query = normalizeQuery(session.query);
  const sources = buildEvidenceSources(session.sources, session.rawNotes, query);
  const evidenceLines = extractEvidenceLines(sources);
  const companySignals = extractCompanySignals(sources, evidenceLines);
  const segments = buildSegments(query, companySignals, evidenceLines);
  const valueChain = buildValueChain(query, companySignals, segments);
  const trends = buildTrends(query, evidenceLines, sources);
  const implications = buildImplications(query, session.clientQuestion, segments, trends, sources);
  const openQuestions = buildOpenQuestions(query, session.clientQuestion, segments, sources);

  const marketMap = {
    query,
    client_question: session.clientQuestion.trim(),
    generated_at: new Date().toISOString(),
    market_summary: {
      title: buildTitle(query.industry, query.geography),
      description: buildMarketDescription(query, sources, segments),
      headline: buildHeadline(query, segments, trends),
      implication: buildPrimaryImplication(query, segments, trends, session.clientQuestion),
    },
    evidence_overview: {
      source_count: sources.length,
      source_types: Array.from(new Set(sources.map((source) => source.type))),
      evidence_lines: evidenceLines.length,
      mode: sources.some((source) => source.type !== "working_assumption") ? "source_backed" : "low_confidence",
    },
    segments,
    value_chain: valueChain,
    trends,
    implications,
    open_questions: openQuestions,
    slide_outline: [],
    sources,
  };

  marketMap.slide_outline = buildSlideOutline(marketMap);
  return marketMap;
}

function normalizeQuery(query) {
  return {
    industry: capitalizeWords(query.industry || "Unknown market"),
    geography: query.geography || "Global",
    focus: query.focus || "",
    segmentation_lens: query.segmentation_lens || "product",
  };
}

function buildEvidenceSources(sources, rawNotes, query) {
  const normalizedSources = sources
    .filter((source) => source.title || source.snippet || source.url)
    .map((source, index) => ({
      id: source.id || `src_${index + 1}`,
      title: source.title || "Untitled source",
      url: source.url || "",
      type: source.type || "company_site",
      snippet: source.snippet || "",
    }));

  if (rawNotes.trim()) {
    normalizedSources.unshift({
      id: "src_notes",
      title: "User research notes",
      url: "",
      type: "user_notes",
      snippet: rawNotes.trim(),
    });
  }

  if (normalizedSources.length === 0) {
    normalizedSources.push({
      id: "src_working_assumption",
      title: "Working assumptions",
      url: "",
      type: "working_assumption",
      snippet: `No source-backed evidence was added. Produce a low-confidence first-pass map for ${query.industry}.`,
    });
  }

  return normalizedSources;
}

function extractEvidenceLines(sources) {
  const lines = [];
  const seen = new Set();

  sources.forEach((source) => {
    const parts = source.snippet
      .replace(/\r/g, "")
      .split(/\n|•|;/)
      .flatMap((chunk) => chunk.split(/(?<=[.!?])\s+(?=[A-Z])/));

    parts.forEach((part) => {
      const cleaned = cleanEvidenceLine(part);
      if (!cleaned) return;
      const key = cleaned.toLowerCase();
      if (seen.has(key)) return;
      seen.add(key);
      lines.push({
        text: cleaned,
        source_ids: [source.id],
      });
    });
  });

  return lines;
}

function cleanEvidenceLine(line) {
  const cleaned = line.replace(/^\s*[-*]\s*/, "").trim();
  if (cleaned.length < 24) return "";
  return cleaned;
}

function extractCompanySignals(sources, evidenceLines) {
  const signals = new Map();

  sources.forEach((source) => {
    const titleCandidate = cleanEntityTitle(source.title);
    if (["company_site", "public_filing", "expert_call"].includes(source.type) && looksLikeEntity(titleCandidate)) {
      addCompanySignal(signals, titleCandidate, source.id, source.snippet || source.title);
    }
  });

  evidenceLines.forEach((line) => {
    extractListedEntities(line.text).forEach((entity) => {
      addCompanySignal(signals, entity, line.source_ids[0], line.text);
    });

    if (isCompanyContextLine(line.text)) {
      extractCapitalizedEntities(line.text).forEach((entity) => {
        addCompanySignal(signals, entity, line.source_ids[0], line.text);
      });
    }
  });

  return Array.from(signals.values()).sort((left, right) => {
    if (right.source_ids.length !== left.source_ids.length) {
      return right.source_ids.length - left.source_ids.length;
    }
    return left.name.localeCompare(right.name);
  });
}

function cleanEntityTitle(title) {
  const trimmed = title
    .replace(/\b(company overview|company site|market note|market commentary|resources|overview|report|study|commentary)\b/gi, "")
    .replace(/[-|:].*$/, "")
    .trim();

  const tokens = trimmed.split(/\s+/);
  const kept = [];
  for (const token of tokens) {
    const cleaned = token.replace(/[^A-Za-z0-9&.-]/g, "");
    if (!cleaned) continue;
    if (kept.length > 0 && cleaned === cleaned.toLowerCase()) break;
    kept.push(cleaned);
  }
  return kept.join(" ");
}

function addCompanySignal(store, name, sourceId, relatedText) {
  const cleanedName = normalizeEntityName(name);
  if (!looksLikeEntity(cleanedName)) return;

  if (!store.has(cleanedName)) {
    store.set(cleanedName, {
      name: cleanedName,
      source_ids: [],
      related_lines: [],
    });
  }

  const signal = store.get(cleanedName);
  if (!signal.source_ids.includes(sourceId)) {
    signal.source_ids.push(sourceId);
  }
  if (relatedText && !signal.related_lines.includes(relatedText)) {
    signal.related_lines.push(relatedText);
  }
}

function normalizeEntityName(name) {
  return name.replace(/\s+/g, " ").trim();
}

function looksLikeEntity(name) {
  if (!name) return false;
  const words = name.split(/\s+/);
  if (words.length > 4) return false;
  if (words.every((word) => LOWER_ENTITY_STOPWORDS.has(word.toLowerCase()))) return false;
  if (LOWER_ENTITY_STOPWORDS.has(name.toLowerCase())) return false;
  if (!/[A-Z]/.test(name)) return false;
  if (/^(The|This|That)\b/.test(name)) return false;
  return true;
}

function isCompanyContextLine(line) {
  const lowered = line.toLowerCase();
  return /(positions|highlights|emphasizes|focuses|offers|provides|frames|supports|serves|operates|builds|installs|deploys|wins|manages)/.test(lowered);
}

function extractListedEntities(line) {
  const lowered = line.toLowerCase();
  const anchorPattern = /(players|companies|vendors|operators|suppliers|manufacturers|providers|include|including)/;
  if (!anchorPattern.test(lowered) && !line.includes(":")) {
    return [];
  }

  const trailing = line.includes(":") ? line.split(":").slice(-1)[0] : line;
  return trailing
    .split(/,| and /)
    .map((part) => part.replace(/\(.*?\)/g, "").trim())
    .filter((part) => part.length >= 2)
    .filter(looksLikeEntity);
}

function extractCapitalizedEntities(line) {
  const matches = line.match(/\b(?:[A-Z][A-Za-z0-9&.-]+(?:\s+[A-Z][A-Za-z0-9&.-]+){0,2}|[A-Z]{2,}(?:\s+[A-Z][A-Za-z0-9&.-]+){0,2})\b/g) || [];
  return matches.filter(looksLikeEntity);
}

function buildSegments(query, companySignals, evidenceLines) {
  const blueprint = cloneData(LENS_BLUEPRINTS[query.segmentation_lens] || LENS_BLUEPRINTS.product);
  const buckets = blueprint.map((item) => ({
    id: makeId("seg"),
    name: item.name,
    description: item.description,
    inclusion_rule: item.inclusion_rule,
    keywords: item.keywords,
    companies: [],
    source_ids: [],
  }));

  companySignals.forEach((signal, index) => {
    const rankedBuckets = buckets
      .map((bucket, bucketIndex) => ({
        bucketIndex,
        score: scoreKeywords(signal.related_lines.join(" ").toLowerCase(), bucket.keywords),
        load: bucket.companies.length,
      }))
      .sort((left, right) => {
        if (right.score !== left.score) return right.score - left.score;
        return left.load - right.load;
      });

    const chosen = rankedBuckets[0].score > 0 ? rankedBuckets[0].bucketIndex : index % buckets.length;
    const target = buckets[chosen];
    target.companies.push({
      name: signal.name,
      description: describeCompany(signal, target.name),
      source_ids: cloneData(signal.source_ids),
    });
    target.source_ids = uniqueList(target.source_ids.concat(signal.source_ids));
  });

  let segments = buckets.filter((bucket) => bucket.companies.length > 0);
  if (segments.length < 3) {
    const fallbacks = buckets.filter((bucket) => bucket.companies.length === 0).slice(0, 3 - segments.length);
    segments = segments.concat(fallbacks);
  }
  if (segments.length > 6) {
    segments = segments.slice(0, 6);
  }

  if (segments.every((segment) => segment.companies.length === 0) && evidenceLines.length > 0) {
    const genericSignals = buildGenericSignalsFromEvidence(evidenceLines);
    genericSignals.forEach((signal, index) => {
      segments[index % segments.length].companies.push(signal);
    });
  }

  return segments.map((segment) => ({
    id: segment.id,
    name: segment.name,
    description: segment.description,
    inclusion_rule: segment.inclusion_rule,
    companies: segment.companies.slice(0, 6),
    source_ids: uniqueList(segment.source_ids),
  }));
}

function buildGenericSignalsFromEvidence(evidenceLines) {
  return evidenceLines.slice(0, 4).map((line, index) => ({
    name: `Priority Player ${index + 1}`,
    description: line.text,
    source_ids: cloneData(line.source_ids),
  }));
}

function describeCompany(signal, segmentName) {
  const supportingLine = signal.related_lines[0];
  if (supportingLine) {
    return truncateText(supportingLine, 140);
  }
  return `${signal.name} appears to align with the ${segmentName.toLowerCase()} bucket based on the current evidence set.`;
}

function buildValueChain(query, companySignals, segments) {
  if (query.segmentation_lens === "value_chain") {
    return segments.map((segment) => ({
      stage: segment.name,
      players: segment.companies.map((company) => company.name).slice(0, 5),
      source_ids: cloneData(segment.source_ids),
    }));
  }

  const stages = VALUE_CHAIN_STAGES.map((stage) => ({
    stage: stage.name,
    players: [],
    source_ids: [],
    keywords: stage.keywords,
  }));

  companySignals.forEach((signal, index) => {
    const rankedStages = stages
      .map((stage, stageIndex) => ({
        stageIndex,
        score: scoreKeywords(signal.related_lines.join(" ").toLowerCase(), stage.keywords),
        load: stage.players.length,
      }))
      .sort((left, right) => {
        if (right.score !== left.score) return right.score - left.score;
        return left.load - right.load;
      });

    const chosen = rankedStages[0].score > 0 ? rankedStages[0].stageIndex : index % stages.length;
    const target = stages[chosen];
    if (!target.players.includes(signal.name)) {
      target.players.push(signal.name);
    }
    target.source_ids = uniqueList(target.source_ids.concat(signal.source_ids));
  });

  return stages.map((stage, index) => ({
    stage: stage.stage,
    players: stage.players.length > 0
      ? stage.players.slice(0, 5)
      : segments.length > 0
        ? segments[index % segments.length].companies.map((company) => company.name).slice(0, 4)
        : [],
    source_ids: uniqueList(stage.source_ids),
  }));
}

function buildTrends(query, evidenceLines, sources) {
  const candidates = evidenceLines
    .map((line) => ({
      statement: normalizeSentence(line.text),
      source_ids: cloneData(line.source_ids),
      score: scoreTrend(line.text),
    }))
    .filter((line) => line.score > 0)
    .sort((left, right) => right.score - left.score);

  const trends = [];
  const seen = new Set();
  candidates.forEach((candidate) => {
    const key = candidate.statement.toLowerCase();
    if (seen.has(key)) return;
    if (trends.length >= 5) return;
    seen.add(key);
    trends.push({
      statement: candidate.statement,
      source_ids: cloneData(candidate.source_ids),
    });
  });

  const fallbackStatements = [
    `${query.industry} buyers are placing more weight on integrated delivery and operational fit than on stand-alone product specs.`,
    `Value is likely to shift toward providers that own recurring workflow, data visibility, or service relationships.`,
    `Deployment complexity and proof of ROI remain gating factors for broader market adoption.`,
  ];

  while (trends.length < 3) {
    const fallback = fallbackStatements[trends.length - candidates.length] || fallbackStatements[trends.length % fallbackStatements.length];
    trends.push({
      statement: fallback,
      source_ids: sources.slice(0, 1).map((source) => source.id),
    });
  }

  return trends.slice(0, 5);
}

function scoreTrend(text) {
  const lowered = text.toLowerCase();
  const keywordHits = TREND_KEYWORDS.reduce((score, keyword) => score + (lowered.includes(keyword) ? 2 : 0), 0);
  const lengthBonus = text.trim().split(/\s+/).length >= 10 ? 1 : 0;
  return keywordHits + lengthBonus;
}

function buildImplications(query, clientQuestion, segments, trends, sources) {
  const topSegment = segments
    .slice()
    .sort((left, right) => right.companies.length - left.companies.length)[0];
  const firstTrend = trends[0];

  const implications = [
    {
      statement: topSegment
        ? `Current evidence clusters most heavily around ${topSegment.name.toLowerCase()}, so that is the cleanest starting point for market sizing and competitive pressure testing.`
        : `The first priority should be pressure-testing the current segmentation logic before any deeper sizing work.`,
      source_ids: topSegment ? cloneData(topSegment.source_ids) : sources.slice(0, 1).map((source) => source.id),
    },
    {
      statement: firstTrend
        ? `The market story is not just who is present, but how the market is moving: ${lowercaseFirst(firstTrend.statement)}`
        : `The market structure suggests that recurring workflow ownership and service depth may matter more than one-off transactions.`,
      source_ids: firstTrend ? cloneData(firstTrend.source_ids) : sources.slice(0, 1).map((source) => source.id),
    },
    {
      statement: clientQuestion
        ? `Use the current map to answer the client question directly: ${truncateText(clientQuestion, 140)}`
        : `The next step should connect this structure to a decision, not more generic research.`,
      source_ids: sources.slice(0, 1).map((source) => source.id),
    },
  ];

  return implications;
}

function buildOpenQuestions(query, clientQuestion, segments, sources) {
  const questions = [];

  if (!query.focus) {
    questions.push("Which subsegment or use case matters most for the client decision?");
  }

  if (query.geography === "Global") {
    questions.push("How do these segment boundaries change once the market is narrowed to a specific geography?");
  }

  if (new Set(sources.map((source) => source.type)).size < 2) {
    questions.push("Which non-vendor sources should be added to pressure-test the current map?");
  }

  const thinnestSegment = segments
    .slice()
    .sort((left, right) => left.companies.length - right.companies.length)[0];
  if (thinnestSegment) {
    questions.push(`Does ${thinnestSegment.name.toLowerCase()} deserve its own segment, or should it be folded into an adjacent bucket?`);
  }

  if (clientQuestion) {
    questions.push(`What evidence would be sufficient to answer the client question with high confidence?`);
  }

  return uniqueList(questions).slice(0, 4);
}

function buildMarketDescription(query, sources, segments) {
  const leadingSegments = segments
    .slice(0, 2)
    .map((segment) => segment.name.toLowerCase())
    .join(" and ");
  return `This map organizes ${query.industry} in ${query.geography} using a ${formatLens(query.segmentation_lens).toLowerCase()} lens. It is grounded in ${sources.length} curated source${sources.length === 1 ? "" : "s"} and highlights ${leadingSegments || "the main market buckets"} as the primary starting points for analysis.`;
}

function buildHeadline(query, segments, trends) {
  const topSegment = segments
    .slice()
    .sort((left, right) => right.companies.length - left.companies.length)[0];
  const firstTrend = trends[0];

  if (topSegment && firstTrend) {
    return `${query.industry} is becoming easier to frame around ${topSegment.name.toLowerCase()}, while evidence also suggests that ${lowercaseFirst(firstTrend.statement)}`;
  }

  if (topSegment) {
    return `${query.industry} currently looks most concentrated around ${topSegment.name.toLowerCase()}, which makes it the best place to start the story.`;
  }

  return `${query.industry} can be structured into a clearer first-pass market model, but it still needs deeper evidence to become fully defensible.`;
}

function buildPrimaryImplication(query, segments, trends, clientQuestion) {
  const topSegment = segments
    .slice()
    .sort((left, right) => right.companies.length - left.companies.length)[0];

  if (clientQuestion && topSegment) {
    return `If the client needs an immediate angle, start with ${topSegment.name.toLowerCase()} and test whether that part of the market has the strongest path to recurring value capture.`;
  }

  if (trends[0]) {
    return `Near-term advantage is likely to come from aligning with the market movement described here: ${lowercaseFirst(trends[0].statement)}`;
  }

  return `Use this map to decide where to go deeper, not as the final answer.`;
}

function buildSlideOutline(marketMap) {
  const segmentBullets = marketMap.segments.map((segment) => {
    const companies = segment.companies.map((company) => company.name).slice(0, 3).join(", ");
    return `${segment.name}: ${companies || "Needs more evidence"}`;
  });

  return [
    {
      label: "Slide 1",
      title: "Executive take",
      bullets: [
        marketMap.market_summary.headline,
        marketMap.market_summary.implication,
      ],
    },
    {
      label: "Slide 2",
      title: "How the market is segmented",
      bullets: segmentBullets,
    },
    {
      label: "Slide 3",
      title: "Value chain and where players sit",
      bullets: marketMap.value_chain.map((stage) => `${stage.stage}: ${stage.players.join(", ") || "Needs refinement"}`),
    },
    {
      label: "Slide 4",
      title: "What is changing",
      bullets: marketMap.trends.map((trend) => trend.statement),
    },
    {
      label: "Slide 5",
      title: "Implications and open questions",
      bullets: [
        ...marketMap.implications.map((item) => item.statement),
        ...marketMap.open_questions.slice(0, 2),
      ].slice(0, 5),
    },
  ];
}

function refreshSlideOutline() {
  if (!appState.marketMap) return;
  appState.marketMap.slide_outline = buildSlideOutline(appState.marketMap);
}

function validateMarketMap(marketMap) {
  const validations = [];
  const segmentCount = marketMap.segments.length;
  const sourceCount = marketMap.sources.filter((source) => source.type !== "working_assumption").length;
  const sourceTypeCount = new Set(marketMap.sources.map((source) => source.type)).size;

  validations.push({
    level: segmentCount >= 3 && segmentCount <= 6 ? "pass" : "warn",
    message: segmentCount >= 3 && segmentCount <= 6
      ? `Segment count is within the target range (${segmentCount}).`
      : `Segment count is ${segmentCount}; target remains 3 to 6.`,
  });

  validations.push({
    level: sourceCount >= 3 ? "pass" : "warn",
    message: sourceCount >= 3
      ? `Source depth is solid for a first-pass draft (${sourceCount} source-backed items).`
      : `Only ${sourceCount} source-backed item(s) are included. Add more evidence before treating this as defensible.`,
  });

  validations.push({
    level: sourceTypeCount >= 2 ? "pass" : "warn",
    message: sourceTypeCount >= 2
      ? `Evidence comes from multiple source types (${sourceTypeCount}).`
      : `Source diversity is thin. Add at least one more source type to reduce vendor bias.`,
  });

  validations.push({
    level: marketMap.evidence_overview.evidence_lines >= 6 ? "pass" : "warn",
    message: marketMap.evidence_overview.evidence_lines >= 6
      ? `Evidence coverage is broad enough for synthesis (${marketMap.evidence_overview.evidence_lines} evidence lines).`
      : `Evidence coverage is still light (${marketMap.evidence_overview.evidence_lines} evidence lines).`,
  });

  const emptySegments = marketMap.segments.filter((segment) => segment.companies.length === 0);
  validations.push({
    level: emptySegments.length === 0 ? "pass" : "warn",
    message: emptySegments.length === 0
      ? "Every segment has at least one named player."
      : `Empty segments detected: ${emptySegments.map((segment) => segment.name).join(", ")}.`,
  });

  const duplicates = findDuplicateCompanies(marketMap.segments);
  validations.push({
    level: duplicates.length === 0 ? "pass" : "fail",
    message: duplicates.length === 0
      ? "No duplicate companies appear across primary segments."
      : `Companies appear in multiple segments: ${duplicates.join(", ")}.`,
  });

  const vagueTrends = marketMap.trends.filter((trend) => trend.statement.trim().split(/\s+/).length < 8);
  validations.push({
    level: vagueTrends.length === 0 ? "pass" : "warn",
    message: vagueTrends.length === 0
      ? "Trend statements are concrete enough for review."
      : `${vagueTrends.length} trend statement(s) still read as too generic.`,
  });

  const sourceCoverageGap = hasMissingSourceCoverage(marketMap);
  validations.push({
    level: sourceCoverageGap ? "warn" : "pass",
    message: sourceCoverageGap
      ? "Some visible items are missing explicit source references."
      : "Visible items include source references throughout the map.",
  });

  validations.push({
    level: marketMap.open_questions.length >= 2 ? "pass" : "warn",
    message: marketMap.open_questions.length >= 2
      ? "The map includes pressure-test questions, not just output."
      : "Add more open questions so the map points toward the next decision.",
  });

  return validations;
}

function findDuplicateCompanies(segments) {
  const seen = new Set();
  const duplicates = new Set();

  segments.forEach((segment) => {
    segment.companies.forEach((company) => {
      const key = company.name.toLowerCase();
      if (seen.has(key)) duplicates.add(company.name);
      seen.add(key);
    });
  });

  return Array.from(duplicates);
}

function hasMissingSourceCoverage(marketMap) {
  return marketMap.trends.some((trend) => trend.source_ids.length === 0)
    || marketMap.value_chain.some((stage) => stage.source_ids.length === 0)
    || marketMap.implications.some((item) => item.source_ids.length === 0)
    || marketMap.segments.some((segment) => segment.source_ids.length === 0);
}

function computeConfidence(validations) {
  let score = 58;
  validations.forEach((item) => {
    if (item.level === "pass") score += 5;
    if (item.level === "warn") score -= 6;
    if (item.level === "fail") score -= 14;
  });
  return Math.max(35, Math.min(96, score));
}

function exportJson() {
  if (!appState.marketMap) return;
  downloadFile(
    `${slugify(appState.marketMap.market_summary.title)}.json`,
    JSON.stringify(appState.marketMap, null, 2),
    "application/json"
  );
}

function exportMarkdown() {
  if (!appState.marketMap) return;
  downloadFile(
    `${slugify(appState.marketMap.market_summary.title)}.md`,
    buildMarkdown(appState.marketMap, appState.validation),
    "text/markdown"
  );
}

function exportBrief() {
  if (!appState.marketMap) return;
  downloadFile(
    `${slugify(appState.marketMap.market_summary.title)}-consulting-brief.md`,
    buildConsultingBrief(appState.marketMap, appState.validation),
    "text/markdown"
  );
}

async function copyBriefToClipboard() {
  if (!appState.marketMap) return;
  const content = buildConsultingBrief(appState.marketMap, appState.validation);

  if (!navigator.clipboard || !navigator.clipboard.writeText) {
    downloadFile(
      `${slugify(appState.marketMap.market_summary.title)}-consulting-brief.md`,
      content,
      "text/markdown"
    );
    updateAutosaveStatus("Clipboard is unavailable here, so the brief was downloaded instead.");
    return;
  }

  try {
    await navigator.clipboard.writeText(content);
    updateAutosaveStatus("Copied consulting brief to clipboard.");
  } catch (_error) {
    downloadFile(
      `${slugify(appState.marketMap.market_summary.title)}-consulting-brief.md`,
      content,
      "text/markdown"
    );
    updateAutosaveStatus("Clipboard copy failed, so the brief was downloaded instead.");
  }
}

function buildMarkdown(marketMap, validations) {
  const lines = [
    `# ${marketMap.market_summary.title}`,
    "",
    marketMap.market_summary.description,
    "",
    `- Lens: ${formatLens(marketMap.query.segmentation_lens)}`,
    `- Confidence: ${computeConfidence(validations)} / 100`,
    `- Evidence coverage: ${formatEvidenceCoverage(marketMap.evidence_overview)}`,
    "",
    "## Executive readout",
    `- Headline: ${marketMap.market_summary.headline}`,
    `- Client implication: ${marketMap.market_summary.implication}`,
    "",
    "## Segments",
  ];

  marketMap.segments.forEach((segment) => {
    lines.push(`### ${segment.name}`);
    lines.push(segment.description);
    lines.push(`Inclusion rule: ${segment.inclusion_rule}`);
    segment.companies.forEach((company) => {
      lines.push(`- ${company.name}`);
    });
    lines.push("");
  });

  lines.push("## Value chain");
  marketMap.value_chain.forEach((stage) => {
    lines.push(`- ${stage.stage}: ${stage.players.join(", ")}`);
  });
  lines.push("");

  lines.push("## Trends");
  marketMap.trends.forEach((trend) => {
    lines.push(`- ${trend.statement}`);
  });
  lines.push("");

  lines.push("## Implications");
  marketMap.implications.forEach((item) => {
    lines.push(`- ${item.statement}`);
  });
  lines.push("");

  lines.push("## Open questions");
  marketMap.open_questions.forEach((question) => {
    lines.push(`- ${question}`);
  });
  lines.push("");

  lines.push("## Validation");
  validations.forEach((item) => {
    lines.push(`- [${item.level.toUpperCase()}] ${item.message}`);
  });
  lines.push("");

  lines.push("## Sources");
  marketMap.sources.forEach((source) => {
    lines.push(`- ${source.title}: ${source.url || "No URL provided"}`);
  });
  lines.push("");

  return lines.join("\n");
}

function buildConsultingBrief(marketMap, validations) {
  const lines = [
    `# ${marketMap.market_summary.title}`,
    "",
    "## Executive summary",
    marketMap.market_summary.headline,
    "",
    marketMap.market_summary.description,
    "",
    `Client implication: ${marketMap.market_summary.implication}`,
    "",
    `Confidence: ${computeConfidence(validations)} / 100`,
    `Evidence coverage: ${formatEvidenceCoverage(marketMap.evidence_overview)}`,
    marketMap.client_question ? `Client question: ${marketMap.client_question}` : "",
    "",
    "## Segment view",
  ].filter(Boolean);

  marketMap.segments.forEach((segment) => {
    lines.push(`### ${segment.name}`);
    lines.push(segment.description);
    lines.push(`Inclusion rule: ${segment.inclusion_rule}`);
    lines.push(`Key players: ${segment.companies.map((company) => company.name).join(", ") || "Needs more evidence"}`);
    lines.push(`Source trace: ${segment.source_ids.join(", ") || "None"}`);
    lines.push("");
  });

  lines.push("## Value chain");
  marketMap.value_chain.forEach((stage) => {
    lines.push(`- ${stage.stage}: ${stage.players.join(", ") || "Needs more evidence"} (${stage.source_ids.join(", ") || "No source tags"})`);
  });
  lines.push("");

  lines.push("## Trends to call out");
  marketMap.trends.forEach((trend) => {
    lines.push(`- ${trend.statement} (${trend.source_ids.join(", ") || "No source tags"})`);
  });
  lines.push("");

  lines.push("## Consultant implications");
  marketMap.implications.forEach((item) => {
    lines.push(`- ${item.statement}`);
  });
  lines.push("");

  lines.push("## Questions still open");
  marketMap.open_questions.forEach((question) => {
    lines.push(`- ${question}`);
  });
  lines.push("");

  lines.push("## Deck storyline");
  marketMap.slide_outline.forEach((slide) => {
    lines.push(`### ${slide.label}: ${slide.title}`);
    slide.bullets.forEach((bullet) => {
      lines.push(`- ${bullet}`);
    });
    lines.push("");
  });

  lines.push("## Validation readout");
  validations.forEach((item) => {
    lines.push(`- [${item.level.toUpperCase()}] ${item.message}`);
  });
  lines.push("");

  lines.push("## Sources");
  marketMap.sources.forEach((source) => {
    lines.push(`- ${source.id} | ${source.title} | ${humanizeSourceType(source.type)} | ${source.url || "No URL provided"}`);
  });
  lines.push("");

  return lines.join("\n");
}

function renderSourceRefs(sourceIds) {
  if (!sourceIds || sourceIds.length === 0) {
    return `<span class="source-ref">Needs source tag</span>`;
  }

  const sourceMap = appState.marketMap
    ? Object.fromEntries(appState.marketMap.sources.map((source) => [source.id, source]))
    : {};

  return uniqueList(sourceIds)
    .map((sourceId) => {
      const source = sourceMap[sourceId];
      const label = source ? truncateText(source.title, 26) : sourceId;
      return `<span class="source-ref" title="${escapeAttribute(source ? source.title : sourceId)}">${escapeHtml(label)}</span>`;
    })
    .join("");
}

function renderSourceTypeOptions(selectedValue) {
  return Object.keys(SOURCE_TYPE_LABELS)
    .filter((key) => key !== "user_notes" && key !== "working_assumption")
    .map((key) => `<option value="${key}" ${key === selectedValue ? "selected" : ""}>${escapeHtml(SOURCE_TYPE_LABELS[key])}</option>`)
    .join("");
}

function humanizeSourceType(type) {
  return SOURCE_TYPE_LABELS[type] || type.replace(/_/g, " ");
}

function formatLens(lens) {
  if (lens === "value_chain") return "By value chain";
  if (lens === "customer") return "By customer";
  return "By product";
}

function formatEvidenceCoverage(overview) {
  return `${overview.source_count} sources / ${overview.source_types.length} source types / ${overview.evidence_lines} evidence lines`;
}

function buildTitle(industry, geography) {
  if (!geography || geography === "Global") {
    return `${industry} Market Map`;
  }
  return `${industry} Market Map (${geography})`;
}

function scoreKeywords(text, keywords) {
  return keywords.reduce((score, keyword) => score + (text.includes(keyword) ? 2 : 0), 0);
}

function parseCommaList(value) {
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function uniqueList(list) {
  return Array.from(new Set(list));
}

function syncSegmentSourceIds() {
  appState.marketMap.segments.forEach((segment) => {
    segment.source_ids = uniqueList(
      segment.companies.flatMap((company) => company.source_ids || [])
    );
  });
}

function showFeedback(message) {
  inputFeedbackEl.textContent = message;
  inputFeedbackEl.classList.remove("hidden");
}

function clearFeedback() {
  inputFeedbackEl.textContent = "";
  inputFeedbackEl.classList.add("hidden");
}

function updateAutosaveStatus(message) {
  autosaveStatusEl.textContent = message;
}

function updateSampleButtonState(activePackKey) {
  document.querySelectorAll(".sample-chip").forEach((button) => {
    button.classList.toggle("active", button.dataset.pack === activePackKey);
  });
}

function makeId(prefix) {
  return `${prefix}_${Math.random().toString(36).slice(2, 9)}`;
}

function cloneData(value) {
  return JSON.parse(JSON.stringify(value));
}

function slugify(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function downloadFile(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

function humanizeDate(isoDate) {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return "Unknown";
  return parsed.toLocaleString();
}

function truncateText(text, maxLength) {
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength - 1).trim()}...`;
}

function normalizeSentence(text) {
  const trimmed = text.trim();
  if (!trimmed) return "";
  const sentence = trimmed.endsWith(".") ? trimmed : `${trimmed}.`;
  return sentence[0].toUpperCase() + sentence.slice(1);
}

function capitalizeWords(value) {
  return value.replace(/\b\w/g, (char) => char.toUpperCase());
}

function lowercaseFirst(value) {
  if (!value) return value;
  return value.charAt(0).toLowerCase() + value.slice(1);
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function escapeAttribute(value) {
  return escapeHtml(value);
}
