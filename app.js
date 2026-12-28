// FS25_FarmPlanner — ProductionProfit_HUD + ProductionSupplyInfo + TractorMatchShop + Savegame XML + PRO Licensing

const I18N = {
  hu: {
    subtitle: "Gyártási profit, traktor-illesztés és vetésforgó egyablakos tervező",
    btnXmlLabel: "📂 XML Import",
    secProdTitle: "1. Gyártási Profit & Alapanyag-szükséglet",
    lblRecipe: "Termék / Gyártósor:",
    lblTargetAmount: "Cél mennyiség (L / év):",
    lblYieldBonus: "Hozambónusz:",
    lblSellPrice: "Eladási ár (€/1000L):",
    lblStockLevel: "Jelenlegi készlet (L):",
    secTracTitle: "2. Traktor & Munkagép Illesztő",
    lblTractorHp: "Vontató LE (HP):",
    lblTerrain: "Domborzat:",
    lblImplCat: "Kategória:",
    secFieldTitle: "3. Saját Farm Táblák & Vetésforgó",
    btnAddField: "+ Tábla",
    btnExportJson: "Mentés JSON",
    thName: "Tábla",
    thHa: "Ha",
    thPrev: "Elővetemény",
    thCurr: "Tervezett",
    thSeason: "Vetés / Aratás",
    thBonus: "Hatás",
    kpiProfit1000: "Profit / 1000 L",
    kpiMargin: "Haszonkulcs",
    kpiSupply: "Készlet hatótáv",
    kpiLand: "Földigény",
    tipCompact: "Rövid, fordulékony traktor",
    tipHeavy: "Nehéz traktor / frontsúly",
    tipNormal: "Kiegyensúlyozott vonóerő",
    tipTruck: "Nyerges vontató (kamion)",
    ownedTag: "[SAJÁT] "
  },
  en: {
    subtitle: "Single-Window Production Profit, Tractor Match & Rotation Suite",
    btnXmlLabel: "📂 Import XML",
    secProdTitle: "1. Production Profit & Supply Range",
    lblRecipe: "Product / Production Line:",
    lblTargetAmount: "Target output (L / year):",
    lblYieldBonus: "Yield bonus:",
    lblSellPrice: "Sell price (€/1000L):",
    lblStockLevel: "Current stock (L):",
    secTracTitle: "2. Tractor & Implement Matcher",
    lblTractorHp: "Tractor Power (HP):",
    lblTerrain: "Terrain slope:",
    lblImplCat: "Category:",
    secFieldTitle: "3. Farm Fields & Crop Rotation",
    btnAddField: "+ Field",
    btnExportJson: "Save JSON",
    thName: "Field",
    thHa: "Ha",
    thPrev: "Previous",
    thCurr: "Planned",
    thSeason: "Sow / Harvest",
    thBonus: "Effect",
    kpiProfit1000: "Profit / 1000 L",
    kpiMargin: "Gain Margin",
    kpiSupply: "Supply Range",
    kpiLand: "Land Needed",
    tipCompact: "Agile, short-wheelbase tractor",
    tipHeavy: "Heavy tractor or front weight",
    tipNormal: "Balanced weight and traction",
    tipTruck: "Semi-truck tractor unit",
    ownedTag: "[OWNED] "
  },
  de: {
    subtitle: "Produktionsgewinn-, Traktor- & Fruchtfolge-Planer",
    btnXmlLabel: "📂 XML Import",
    secProdTitle: "1. Produktionsgewinn & Reichweite",
    lblRecipe: "Produkt / Linie:",
    lblTargetAmount: "Zielmenge (L / Jahr):",
    lblYieldBonus: "Ertragsbonus:",
    lblSellPrice: "Verkaufspreis (€/1000L):",
    lblStockLevel: "Aktueller Vorrat (L):",
    secTracTitle: "2. Traktor & Anbaugeräte-Abgleich",
    lblTractorHp: "Traktorleistung (PS):",
    lblTerrain: "Gelände:",
    lblImplCat: "Kategorie:",
    secFieldTitle: "3. Eigene Felder & Fruchtfolge",
    btnAddField: "+ Feld",
    btnExportJson: "JSON Speichern",
    thName: "Feld",
    thHa: "Ha",
    thPrev: "Vorfrucht",
    thCurr: "Geplant",
    thSeason: "Saat / Ernte",
    thBonus: "Effekt",
    kpiProfit1000: "Gewinn / 1000 L",
    kpiMargin: "Marge",
    kpiSupply: "Vorrat reicht",
    kpiLand: "Flächenbedarf",
    tipCompact: "Kompakter, wendiger Traktor",
    tipHeavy: "Schwerer Traktor / Frontgewicht",
    tipNormal: "Ausgewogene Zugkraft",
    tipTruck: "Sattelzugmaschine (LKW)",
    ownedTag: "[EIGENER] "
  },
  pl: {
    subtitle: "Zysk produkcji, dobór ciągnika i płodozmian w jednym oknie",
    btnXmlLabel: "📂 Import XML",
    secProdTitle: "1. Zysk Produkcji i Zapasy",
    lblRecipe: "Produkt / Linia:",
    lblTargetAmount: "Cel roczny (L / rok):",
    lblYieldBonus: "Premia plonu:",
    lblSellPrice: "Cena (€/1000L):",
    lblStockLevel: "Obecny zapas (L):",
    secTracTitle: "2. Dobór Ciągnika i Maszyn",
    lblTractorHp: "Moc ciągnika (KM):",
    lblTerrain: "Teren:",
    lblImplCat: "Kategoria:",
    secFieldTitle: "3. Pola Gospodarstwa i Płodozmian",
    btnAddField: "+ Pole",
    btnExportJson: "Zapisz JSON",
    thName: "Pole",
    thHa: "Ha",
    thPrev: "Przedplon",
    thCurr: "Planowana",
    thSeason: "Siew / Zbiór",
    thBonus: "Efekt",
    kpiProfit1000: "Zysk / 1000 L",
    kpiMargin: "Marża",
    kpiSupply: "Zapas na",
    kpiLand: "Wymagany areał",
    tipCompact: "Zwrotny ciągnik",
    tipHeavy: "Ciężki ciągnik lub obciążnik",
    tipNormal: "Zrównoważona siła uciągu",
    tipTruck: "Ciągnik siodłowy",
    ownedTag: "[WŁASNY] "
  },
  fr: {
    subtitle: "Profit de production, tracteurs et rotation sur un seul écran",
    btnXmlLabel: "📂 Import XML",
    secProdTitle: "1. Profit Production & Autonomie",
    lblRecipe: "Produit / Ligne :",
    lblTargetAmount: "Objectif (L / an) :",
    lblYieldBonus: "Bonus rendement :",
    lblSellPrice: "Prix (€/1000L) :",
    lblStockLevel: "Stock actuel (L) :",
    secTracTitle: "2. Compatibilité Tracteur & Outil",
    lblTractorHp: "Puissance (CH) :",
    lblTerrain: "Terrain :",
    lblImplCat: "Catégorie :",
    secFieldTitle: "3. Parcelles & Rotation des Cultures",
    btnAddField: "+ Parcelle",
    btnExportJson: "Sauver JSON",
    thName: "Parcelle",
    thHa: "Ha",
    thPrev: "Précédent",
    thCurr: "Prévu",
    thSeason: "Semis / Récolte",
    thBonus: "Effet",
    kpiProfit1000: "Profit / 1000 L",
    kpiMargin: "Marge",
    kpiSupply: "Autonomie",
    kpiLand: "Surface requise",
    tipCompact: "Tracteur compact et maniable",
    tipHeavy: "Tracteur lourd ou masse avant",
    tipNormal: "Traction équilibrée",
    tipTruck: "Camion tracteur routier",
    ownedTag: "[POSSÉDÉ] "
  }
};

const CROPS = {
  wheat: { name: "Búza / Wheat", yieldHa: 8900, rawPrice: 1050, sow: "Szept-Okt", harv: "Júl-Aug", grp: "cereal" },
  barley: { name: "Árpa / Barley", yieldHa: 9600, rawPrice: 980, sow: "Szept-Okt", harv: "Jún-Júl", grp: "cereal" },
  canola: { name: "Repce / Canola", yieldHa: 5800, rawPrice: 1850, sow: "Aug-Szept", harv: "Júl-Aug", grp: "oil" },
  sunflower: { name: "Napraforgó / Sunflower", yieldHa: 5200, rawPrice: 1950, sow: "Máj-Jún", harv: "Okt-Nov", grp: "oil" },
  corn: { name: "Kukorica / Corn", yieldHa: 9200, rawPrice: 1120, sow: "Ápr-Máj", harv: "Okt-Nov", grp: "row" },
  soybean: { name: "Szója / Soybean", yieldHa: 4500, rawPrice: 2350, sow: "Ápr-Máj", harv: "Okt-Nov", grp: "legume" },
  potato: { name: "Burgonya / Potato", yieldHa: 41300, rawPrice: 540, sow: "Már-Ápr", harv: "Aug-Szept", grp: "root" },
  sugarbeet: { name: "Cukorrépa / Sugar Beet", yieldHa: 57800, rawPrice: 410, sow: "Már-Ápr", harv: "Okt-Nov", grp: "root" }
};

// ProductionProfit_HUD logika: input költség, óránkénti fenntartás és kimeneti érték
const RECIPES = [
  {
    id: "bread",
    name: "Kenyér (Pékség ← Malom ← Búza)",
    proOnly: false,
    defaultPrice: 3400,
    upkeepPerMonth: 600,
    inputs: [{ name: "Búza (Liszt)", ratio: 2.5, crop: "wheat", rawCostPer1000: 1050 }]
  },
  {
    id: "canola_oil",
    name: "Repceolaj (Olajmalom)",
    proOnly: false,
    defaultPrice: 3150,
    upkeepPerMonth: 480,
    inputs: [{ name: "Repce", ratio: 2.0, crop: "canola", rawCostPer1000: 1850 }]
  },
  {
    id: "sunflower_oil",
    name: "Napraforgóolaj (Olajmalom)",
    proOnly: false,
    defaultPrice: 3350,
    upkeepPerMonth: 480,
    inputs: [{ name: "Napraforgó", ratio: 2.0, crop: "sunflower", rawCostPer1000: 1950 }]
  },
  {
    id: "sugar",
    name: "Cukor (Cukorgyár)",
    proOnly: false,
    defaultPrice: 1950,
    upkeepPerMonth: 720,
    inputs: [{ name: "Cukorrépa", ratio: 2.0, crop: "sugarbeet", rawCostPer1000: 410 }]
  },
  {
    id: "cake",
    name: "⭐ Torta (Pékség — PRO összetett lánc)",
    proOnly: true,
    defaultPrice: 7900,
    upkeepPerMonth: 1200,
    inputs: [
      { name: "Búza (Liszt)", ratio: 0.5, crop: "wheat", rawCostPer1000: 1050 },
      { name: "Cukorrépa (Cukor)", ratio: 0.8, crop: "sugarbeet", rawCostPer1000: 410 },
      { name: "Tej + Tojás + Vaj + Eper", ratio: 1.6, crop: null, rawCostPer1000: 2100 }
    ]
  },
  {
    id: "chips",
    name: "⭐ Burgonyachips (Chipsgyár — PRO)",
    proOnly: true,
    defaultPrice: 4650,
    upkeepPerMonth: 850,
    inputs: [
      { name: "Burgonya", ratio: 1.6, crop: "potato", rawCostPer1000: 540 },
      { name: "Napraforgó (Olaj)", ratio: 0.4, crop: "sunflower", rawCostPer1000: 1950 }
    ]
  },
  {
    id: "cereal",
    name: "⭐ Gabonapehely (PRO)",
    proOnly: true,
    defaultPrice: 5300,
    upkeepPerMonth: 900,
    inputs: [
      { name: "Kukorica", ratio: 0.5, crop: "corn", rawCostPer1000: 1120 },
      { name: "Mazsola / Méz / Zab", ratio: 0.8, crop: null, rawCostPer1000: 1900 }
    ]
  }
];

// TractorMatchShop.lua pontos képleteire épülő munkagép adatbázis
const IMPLEMENTS = [
  { name: "Kverneland Ecomat (3.0m Eke)", type: "3point", shopHp: 130, weightTons: 1.4, capLiters: 0 },
  { name: "Lemken Titan 18 (4.9m Eke)", type: "trailed", shopHp: 240, weightTons: 4.6, capLiters: 0 },
  { name: "Horsch Terrano 6 FX (6m Kultivátor)", type: "trailed", shopHp: 220, weightTons: 4.8, capLiters: 0 },
  { name: "Väderstad Carrier XL 925 (9m Tárcsa)", type: "trailed", shopHp: 300, weightTons: 8.9, capLiters: 0 },
  { name: "Väderstad Rapid A 600S (6m Vetőgép)", type: "trailed", shopHp: 180, weightTons: 5.5, capLiters: 3100 },
  { name: "Horsch Pronto 9 DC (9m Vetőgép)", type: "trailed", shopHp: 270, weightTons: 8.4, capLiters: 5000 },
  { name: "Amazone ZA-TS 3200 (Műtrágyaszóró)", type: "3point", shopHp: 115, weightTons: 0.9, capLiters: 3200 },
  { name: "Krampe BigBody 750 (34 000 L Pótkocsi)", type: "trailed", shopHp: 210, weightTons: 7.4, capLiters: 34000 },
  { name: "Krampe SKS 30/1050 (59 000 L Félpótkocsi)", type: "semi", shopHp: 0, weightTons: 8.8, capLiters: 59000 }
];

const FREE_FIELD_LIMIT = 3;

let appState = {
  lang: "hu",
  isPro: false,
  licenseKey: "",
  ownedVehicles: [],
  importedFactories: [],
  fields: [
    { id: 1, name: "Tábla #1", ha: 4.5, prev: "canola", curr: "wheat" },
    { id: 2, name: "Tábla #2", ha: 3.2, prev: "wheat", curr: "soybean" },
    { id: 3, name: "Tábla #3", ha: 6.0, prev: "corn", curr: "corn" }
  ]
};

function t(k) {
  return (I18N[appState.lang] && I18N[appState.lang][k]) || I18N.hu[k] || k;
}

// Licenckulcs ellenőrzés (pl. FS25-PRO-2026-FARM vagy bármilyen érvényes FS25-PRO-XXXX-XXXX minta)
function validateLicenseKey(key) {
  const clean = String(key || "").trim().toUpperCase();
  if (clean === "DEMO" || clean === "FS25-PRO-DEMO") return true;
  return /^FS25-PRO-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(clean);
}

function updateProUI() {
  const badge = document.getElementById("planBadge");
  if (appState.isPro) {
    badge.textContent = "PRO";
    badge.className = "plan-badge pro";
  } else {
    badge.textContent = "FREE";
    badge.className = "plan-badge free";
  }
  renderRecipeOptions();
  renderFields();
}

function renderRecipeOptions() {
  const sel = document.getElementById("recipeSelect");
  const prevVal = sel.value;
  sel.innerHTML = RECIPES.map((r) => {
    const locked = r.proOnly && !appState.isPro;
    return `<option value="${r.id}" ${locked ? "disabled" : ""}>${r.name}${locked ? " (PRO szükséges)" : ""}</option>`;
  }).join("");
  if (prevVal && !sel.querySelector(`option[value="${prevVal}"]`)?.disabled) {
    sel.value = prevVal;
  }
}

// ProductionProfit_HUD + ProductionSupplyInfo képletek
function updateProduction() {
  const recId = document.getElementById("recipeSelect").value;
  const recipe = RECIPES.find((r) => r.id === recId) || RECIPES[0];
  const targetLiters = Math.max(100, Number(document.getElementById("targetAmount").value) || 1000);
  const bonusPct = Number(document.getElementById("yieldBonus").value) || 0;
  const sellPrice = Math.max(1, Number(document.getElementById("sellPrice").value) || recipe.defaultPrice);
  const stockLevel = Math.max(0, Number(document.getElementById("stockLevel").value) || 0);

  let totalRawCostForTarget = 0;
  let totalInputLitersForTarget = 0;
  let totalHa = 0;

  const breakdownHtml = recipe.inputs.map((inp) => {
    const neededL = Math.round(targetLiters * inp.ratio);
    totalInputLitersForTarget += neededL;
    totalRawCostForTarget += (neededL / 1000) * inp.rawCostPer1000;

    if (inp.crop && CROPS[inp.crop]) {
      const c = CROPS[inp.crop];
      const effYield = c.yieldHa * (1 + bonusPct / 100);
      const ha = neededL / effYield;
      totalHa += ha;
      return `
        <div class="stack-row">
          <div>
            <strong>${inp.name}</strong>
            <div class="muted">${neededL.toLocaleString()} L / év (${c.sow} → ${c.harv})</div>
          </div>
          <span class="tag ok">${ha.toFixed(2)} ha</span>
        </div>
      `;
    }
    return `
      <div class="stack-row">
        <div>
          <strong>${inp.name}</strong>
          <div class="muted">${neededL.toLocaleString()} L / év</div>
        </div>
        <span class="tag warn">Állat / Üvegház</span>
      </div>
    `;
  }).join("");

  // ProductionProfit_HUD skálázott profit / 1000 L késztermékre
  const yearlyUpkeep = recipe.upkeepPerMonth * 12;
  const rawCostPer1000Out = (totalRawCostForTarget / targetLiters) * 1000;
  const upkeepPer1000Out = (yearlyUpkeep / targetLiters) * 1000;
  const profitPer1000Out = Math.round(sellPrice - rawCostPer1000Out - upkeepPer1000Out);
  const marginPct = rawCostPer1000Out > 0 ? Math.round(((sellPrice - rawCostPer1000Out) / rawCostPer1000Out) * 100) : 100;

  // ProductionSupplyInfo készlet hatótáv (hónap és óra, 1 nap/hó = 24 óra/hó alapértelmezéssel)
  const monthlyInputNeed = totalInputLitersForTarget / 12;
  const monthsLeft = monthlyInputNeed > 0 ? stockLevel / monthlyInputNeed : 0;
  const hoursLeft = monthsLeft * 24;

  const profitCls = profitPer1000Out < 0 ? "bad" : marginPct < 15 ? "warn" : "";
  const supplyCls = hoursLeft < 12 ? "bad" : monthsLeft < 1 ? "warn" : "";

  document.getElementById("prodKpis").innerHTML = `
    <div class="kpi-box">
      <div class="kpi-lbl">${t("kpiProfit1000")}</div>
      <div class="kpi-val ${profitCls}">${profitPer1000Out >= 0 ? "+" : ""}${profitPer1000Out.toLocaleString()} €</div>
    </div>
    <div class="kpi-box">
      <div class="kpi-lbl">${t("kpiMargin")}</div>
      <div class="kpi-val ${profitCls}">${marginPct >= 0 ? "+" : ""}${marginPct}%</div>
    </div>
    <div class="kpi-box">
      <div class="kpi-lbl">${t("kpiSupply")}</div>
      <div class="kpi-val ${supplyCls}">${monthsLeft.toFixed(1)} hó (${Math.round(hoursLeft)} ó)</div>
    </div>
    <div class="kpi-box">
      <div class="kpi-lbl">${t("kpiLand")}</div>
      <div class="kpi-val">${totalHa.toFixed(2)} ha</div>
    </div>
  `;
  document.getElementById("prodDetails").innerHTML = breakdownHtml;
}

// TractorMatchShop.lua képleteinek pontos átültetése
function updateTractorMatch() {
  const tractorHp = Math.max(20, Number(document.getElementById("tractorHp").value) || 150);
  const slopeMult = Number(document.getElementById("terrainSlope").value) || 1.0;
  const catFilter = document.getElementById("implCategory").value;
  const effectiveHp = tractorHp / slopeMult;

  const list = IMPLEMENTS.filter((i) => catFilter === "all" || i.type === catFilter);

  const rows = list.map((imp) => {
    const isSemi = imp.type === "semi";
    // TractorMatchShop képlet: realisticPower = isSemiTrailer ? 440 : floor(shopNeededPower * 1.25 + 0.5)
    const realisticHp = isSemi ? 440 : Math.floor(imp.shopHp * 1.25 + 0.5);
    // minAcceptablePower = isSemiTrailer ? 380 : (shopNeededPower * 1.12)
    const minAcceptHp = isSemi ? 380 : Math.round(imp.shopHp * 1.12);

    let tip = t("tipNormal");
    if (isSemi) tip = t("tipTruck");
    else if (imp.type === "3point" && imp.weightTons >= 2.2) tip = t("tipHeavy");
    else if (imp.type === "3point") tip = t("tipCompact");
    else if (imp.weightTons >= 8.0 || imp.capLiters >= 16000) tip = t("tipHeavy");

    let statusBadge = `<span class="tag ok">Ideális (~${realisticHp} LE)</span>`;
    if (effectiveHp < minAcceptHp * 0.9) {
      statusBadge = `<span class="tag bad">Gyenge (min. ${minAcceptHp} LE)</span>`;
    } else if (effectiveHp < realisticHp) {
      statusBadge = `<span class="tag warn">Határeset (~${realisticHp} LE)</span>`;
    }

    return `
      <tr>
        <td>
          <strong>${imp.name}</strong>
          <div class="muted">${tip}</div>
        </td>
        <td>~${realisticHp} LE</td>
        <td>${statusBadge}</td>
      </tr>
    `;
  }).join("");

  document.getElementById("tractorMatchList").innerHTML = `
    <table class="compact-table">
      <thead>
        <tr>
          <th>Munkagép & Karakterisztika</th>
          <th>Reális igény</th>
          <th>Illeszkedés</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
  `;
}

function getRotationEffect(prev, curr) {
  if (prev === curr) return { mult: 0.85, text: "-15% Mono", cls: "bad" };
  if (CROPS[prev]?.grp !== CROPS[curr]?.grp) return { mult: 1.1, text: "+10% Jó", cls: "ok" };
  return { mult: 1.0, text: "0% Semleges", cls: "warn" };
}

function renderFields() {
  const tbody = document.getElementById("fieldsTbody");
  const cropOpts = (sel) =>
    Object.entries(CROPS)
      .map(([k, v]) => `<option value="${k}" ${k === sel ? "selected" : ""}>${v.name}</option>`)
      .join("");

  let totalHa = 0;
  let totalEstYield = 0;

  tbody.innerHTML = appState.fields.map((f, idx) => {
    const rot = getRotationEffect(f.prev, f.curr);
    const crop = CROPS[f.curr] || CROPS.wheat;
    const estYield = Math.round(f.ha * crop.yieldHa * 1.5 * rot.mult);
    totalHa += Number(f.ha) || 0;
    totalEstYield += estYield;

    return `
      <tr>
        <td><input type="text" value="${f.name}" data-i="${idx}" data-k="name" /></td>
        <td><input type="number" step="0.1" min="0.1" value="${f.ha}" data-i="${idx}" data-k="ha" style="width:65px" /></td>
        <td><select data-i="${idx}" data-k="prev">${cropOpts(f.prev)}</select></td>
        <td><select data-i="${idx}" data-k="curr">${cropOpts(f.curr)}</select></td>
        <td class="muted">${crop.sow} / ${crop.harv}</td>
        <td><span class="tag ${rot.cls}">${rot.text}</span></td>
        <td><button class="icon-del" data-del="${idx}">✕</button></td>
      </tr>
    `;
  }).join("");

  document.getElementById("fieldTotals").innerHTML = `
    <div><strong>Összes föld:</strong> ${totalHa.toFixed(2)} ha (${appState.fields.length}${appState.isPro ? "" : "/" + FREE_FIELD_LIMIT} tábla)</div>
    <div><strong>Becsült összhozam:</strong> ${totalEstYield.toLocaleString()} L</div>
    ${appState.ownedVehicles.length ? `<div><span class="tag owned">${t("ownedTag")}${appState.ownedVehicles.length} jármű betöltve</span></div>` : ""}
  `;

  if (appState.importedFactories.length > 0) {
    document.getElementById("importedFactoriesBox").innerHTML =
      `<div class="muted"><strong>Savegame XML-ből betöltött üzemek:</strong></div>` +
      appState.importedFactories.map((fac) => `<div class="stack-row"><span>${fac.name}</span><span class="tag ok">${fac.info}</span></div>`).join("");
  }

  tbody.querySelectorAll("input, select").forEach((el) => {
    el.addEventListener("change", (e) => {
      const i = Number(e.target.dataset.i);
      const k = e.target.dataset.k;
      appState.fields[i][k] = k === "ha" ? Number(e.target.value) : e.target.value;
      renderFields();
    });
  });

  tbody.querySelectorAll("[data-del]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      appState.fields.splice(Number(e.target.dataset.del), 1);
      renderFields();
    });
  });
}

// FS25 Savegame XML beolvasó (farmland.xml, placeables.xml, vehicles.xml)
function parseFs25XmlFiles(fileList) {
  const files = Array.from(fileList || []);
  if (!files.length) return;

  if (!appState.isPro && files.length > 1) {
    alert("Több XML fájl egyidejű beolvasásához PRO verzió szükséges! A Free verzió egyesével olvas be.");
    files.splice(1);
  }

  files.forEach((file) => {
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parser = new DOMParser();
        const xmlDoc = parser.parseFromString(ev.target.result, "text/xml");

        // 1. farmland.xml -> játékos tulajdonában lévő földek (farmId="1")
        const farmlands = xmlDoc.querySelectorAll("farmland");
        if (farmlands.length > 0) {
          const ownedFields = [];
          farmlands.forEach((fl) => {
            if (fl.getAttribute("farmId") === "1") {
              const id = fl.getAttribute("id") || "?";
              const areaHa = Number(fl.getAttribute("area") || 2.5);
              ownedFields.push({
                id: Date.now() + Math.random(),
                name: `FS25 Tábla #${id}`,
                ha: Number(areaHa.toFixed(2)),
                prev: "wheat",
                curr: "canola"
              });
            }
          });
          if (ownedFields.length > 0) {
            appState.fields = appState.isPro ? ownedFields : ownedFields.slice(0, FREE_FIELD_LIMIT);
          }
        }

        // 2. placeables.xml -> gyártóüzemek (productionPoint)
        const placeables = xmlDoc.querySelectorAll("placeable");
        if (placeables.length > 0) {
          const foundFactories = [];
          placeables.forEach((pl) => {
            if (pl.getAttribute("farmId") === "1" && pl.querySelector("productionPoint")) {
              const fn = pl.getAttribute("filename") || "Gyártóüzem";
              const shortName = fn.split("/").pop().replace(".xml", "");
              foundFactories.push({ name: shortName, info: "Aktív üzem (Farm #1)" });
            }
          });
          if (foundFactories.length > 0) {
            appState.importedFactories = foundFactories;
          }
        }

        // 3. vehicles.xml -> saját járművek (TractorMatchShop [SAJÁT] jelöléshez)
        const vehicles = xmlDoc.querySelectorAll("vehicle");
        if (vehicles.length > 0) {
          const ownedVeh = [];
          vehicles.forEach((v) => {
            if (v.getAttribute("farmId") === "1") {
              const fn = v.getAttribute("filename") || "";
              const shortName = fn.split("/").pop().replace(".xml", "");
              if (shortName) ownedVeh.push(shortName);
            }
          });
          if (ownedVeh.length > 0) {
            appState.ownedVehicles = ownedVeh;
          }
        }

        document.getElementById("savegameBanner").innerHTML =
          `✅ <strong>${file.name}</strong> sikeresen feldolgozva! (${appState.fields.length} tábla, ${appState.importedFactories.length} üzem, ${appState.ownedVehicles.length} saját jármű)`;
        renderFields();
      } catch (err) {
        alert("Nem sikerült beolvasni az XML fájlt: " + file.name);
      }
    };
    reader.readAsText(file);
  });
}

function applyLang() {
  Object.keys(I18N.hu).forEach((k) => {
    const el = document.getElementById(k);
    if (el) el.textContent = t(k);
  });
  updateProduction();
  updateTractorMatch();
  renderFields();
}

document.addEventListener("DOMContentLoaded", () => {
  const savedPro = localStorage.getItem("fs25_fp_pro");
  if (savedPro === "true") appState.isPro = true;

  updateProUI();

  document.getElementById("recipeSelect").addEventListener("change", (e) => {
    const rec = RECIPES.find((r) => r.id === e.target.value);
    if (rec) document.getElementById("sellPrice").value = rec.defaultPrice;
    updateProduction();
  });

  ["targetAmount", "yieldBonus", "sellPrice", "stockLevel"].forEach((id) => {
    document.getElementById(id).addEventListener("input", updateProduction);
  });

  ["tractorHp", "terrainSlope", "implCategory"].forEach((id) => {
    document.getElementById(id).addEventListener("input", updateTractorMatch);
  });

  document.getElementById("btnAddField").addEventListener("click", () => {
    if (!appState.isPro && appState.fields.length >= FREE_FIELD_LIMIT) {
      document.getElementById("proModal").classList.remove("hidden");
      return;
    }
    appState.fields.push({
      id: Date.now(),
      name: `Tábla #${appState.fields.length + 1}`,
      ha: 3.0,
      prev: "wheat",
      curr: "canola"
    });
    renderFields();
  });

  document.getElementById("xmlImportInput").addEventListener("change", (e) => {
    parseFs25XmlFiles(e.target.files);
  });

  document.getElementById("btnExportJson").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(appState, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "fs25_farmplanner_backup.json";
    a.click();
  });

  document.getElementById("langSelect").addEventListener("change", (e) => {
    appState.lang = e.target.value;
    applyLang();
  });

  // PRO Modal vezérlés
  const modal = document.getElementById("proModal");
  document.getElementById("btnOpenProModal").addEventListener("click", () => modal.classList.remove("hidden"));
  document.getElementById("btnCloseModal").addEventListener("click", () => modal.classList.add("hidden"));

  document.getElementById("btnActivatePro").addEventListener("click", () => {
    const keyVal = document.getElementById("licenseInput").value;
    const msg = document.getElementById("licenseMsg");
    if (validateLicenseKey(keyVal)) {
      appState.isPro = true;
      appState.licenseKey = keyVal.trim().toUpperCase();
      localStorage.setItem("fs25_fp_pro", "true");
      msg.style.color = "#6bbf47";
      msg.textContent = "Sikeres PRO aktiválás!";
      updateProUI();
      setTimeout(() => modal.classList.add("hidden"), 700);
    } else {
      msg.style.color = "#e05252";
      msg.textContent = "Érvénytelen kulcs formátum! (Pl. FS25-PRO-XXXX-XXXX)";
    }
  });

  document.getElementById("btnDemoPro").addEventListener("click", () => {
    appState.isPro = true;
    localStorage.setItem("fs25_fp_pro", "true");
    updateProUI();
    modal.classList.add("hidden");
  });

  applyLang();
});
