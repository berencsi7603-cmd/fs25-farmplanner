const RECIPES = [
  { id: 'flour_wheat', name: { hu: 'Liszt (Búza)', en: 'Flour (Wheat)', de: 'Mehl (Weizen)', pl: 'Mąka (Pszenica)', fr: 'Farine (Blé)' }, ratio: 0.8, inputCost: 340, upkeep: 25, cyclesPerMonth: 24, defaultPrice: 920, baseYield: 8900 },
  { id: 'bread', name: { hu: 'Kenyér (Liszt)', en: 'Bread (Flour)', de: 'Brot (Mehl)', pl: 'Chleb (Mąka)', fr: 'Pain (Farine)' }, ratio: 0.5, inputCost: 920, upkeep: 45, cyclesPerMonth: 24, defaultPrice: 2850, baseYield: 7120 },
  { id: 'canola_oil', name: { hu: 'Repceolaj', en: 'Canola Oil', de: 'Rapsöl', pl: 'Olej rzepakowy', fr: 'Huile de colza' }, ratio: 0.5, inputCost: 580, upkeep: 30, cyclesPerMonth: 24, defaultPrice: 1750, baseYield: 5800 },
  { id: 'sunflower_oil', name: { hu: 'Napraforgóolaj', en: 'Sunflower Oil', de: 'Sonnenblumenöl', pl: 'Olej słonecznikowy', fr: 'Huile de tournesol' }, ratio: 0.5, inputCost: 620, upkeep: 30, cyclesPerMonth: 24, defaultPrice: 1850, baseYield: 5200 },
  { id: 'sugar', name: { hu: 'Cukor (Cukorrépa)', en: 'Sugar (Sugar Beet)', de: 'Zucker (Zuckerrüben)', pl: 'Cukier (Buraki)', fr: 'Sucre (Betterave)' }, ratio: 0.5, inputCost: 140, upkeep: 40, cyclesPerMonth: 24, defaultPrice: 780, baseYield: 57800 },
  { id: 'fabric', name: { hu: 'Szövet (Gyapjú)', en: 'Fabric (Wool)', de: 'Stoff (Wolle)', pl: 'Tkanina (Wełna)', fr: 'Tissu (Laine)' }, ratio: 0.5, inputCost: 1100, upkeep: 35, cyclesPerMonth: 24, defaultPrice: 3400, baseYield: 4000 },
  { id: 'clothes', name: { hu: 'Ruha (Szövet)', en: 'Clothes (Fabric)', de: 'Kleidung (Stoff)', pl: 'Ubrania (Tkanina)', fr: 'Vêtements (Tissu)' }, ratio: 0.5, inputCost: 3400, upkeep: 60, cyclesPerMonth: 12, defaultPrice: 9800, baseYield: 2000 }
];

const IMPLEMENTS = [
  { name: { hu: 'Eke 3.5m (3-pont)', en: 'Plow 3.5m (3-pt)', de: 'Pflug 3.5m (3-Pkt)', pl: 'Pług 3.5m (3-pkt)', fr: 'Charrue 3.5m (3-pts)' }, shopHp: 180, type: '3pt' },
  { name: { hu: 'Kultivátor 6m', en: 'Cultivator 6m', de: 'Grubber 6m', pl: 'Kultywator 6m', fr: 'Cultivateur 6m' }, shopHp: 240, type: 'heavy' },
  { name: { hu: 'Direktvető 6m', en: 'Direct Seeder 6m', de: 'Direktsaat 6m', pl: 'Siewnik 6m', fr: 'Semoir direct 6m' }, shopHp: 220, type: 'heavy' },
  { name: { hu: 'Direktvető 9m', en: 'Direct Seeder 9m', de: 'Direktsaat 9m', pl: 'Siewnik 9m', fr: 'Semoir direct 9m' }, shopHp: 320, type: 'semi' }
];

const CROPS = ['WHEAT', 'BARLEY', 'CANOLA', 'SUNFLOWER', 'SOYBEAN', 'CORN', 'OAT', 'SUGARBEET', 'POTATO'];

const I18N = {
  hu: {
    modsBtn: '🧩 FS25 Mods',
    xmlImport: '📂 XML Import',
    waitlist: '⭐ PRO Várólista',
    sec1: '1. PRODUCTION PROFIT & SUPPLY (PROFITHUD + SUPPLYINFO)',
    sec2: '2. TRACTOR & IMPLEMENT MATCHER (TRACTORMATCHSHOP)',
    sec3: '3. FIELDS, CROP ROTATION & SAVEGAME SYNC',
    lblRecipe: 'Termék / Gyártósor',
    lblStock: 'Jelenlegi alapanyag-készlet (L)',
    lblYield: 'Tábla hozambónusz (%)',
    lblPrice: 'Eladási ár (€ / 1000L)',
    lblProfit: 'Nettó profit / 1000L',
    lblMargin: 'Haszonkulcs',
    lblDuration: 'Készlet hatótáv',
    lblAcreage: 'Szükséges terület',
    lblHp: 'Vontató LE',
    lblTerrain: 'Terepviszonyok',
    optFlat: 'Sík terep (1.0x)',
    optHilly: 'Dombvidék (1.15x)',
    optSteep: 'Meredek lejtők (1.30x)',
    shopLbl: 'Bolt',
    realLbl: 'Reális igény',
    hpUnit: 'LE',
    stIdeal: 'IDEÁLIS',
    stOk: 'HATÁRESET',
    stLow: 'GYENGE VONTATÓ',
    profLight: 'Ajánlott profil: Kompakt / könnyű univerzális traktor',
    profMed: 'Ajánlott profil: Univerzális közép-/nagytraktor',
    profHeavy: 'Ajánlott profil: Nehéz vontató (front- és keréksúly ajánlott)',
    profSemi: 'Ajánlott profil: Nehéz nagytraktor vagy nyerges vontató (440+ LE)',
    addField: '+ Tábla',
    saveJson: '💾 Mentés (JSON)',
    loadJson: '📂 Betöltés',
    tip: 'Tipp: Kattints az XML Import gombra, vagy húzd rá az FS25_FarmPlanner_Export.xml fájlt bárhová az ablakra!',
    rotGood: '+10% jó vetésforgó',
    rotBad: '-15% monokultúra',
    rotNeutral: '0% semleges',
    moUnit: 'hó',
    hrUnit: 'óra',
    dropMsg: '📂 Engedd el az XML vagy JSON fájlt a betöltéshez!',
    modalTitle: '⭐ FS25_FarmPlanner PRO — Várólista & Funkciószavazás',
    modalDesc: 'Szavazz, melyik PRO funkciót várod a legjobban! A szavazás után azonnal kipróbálhatod a PRO előnézetet is.',
    v1: 'Tömeges Savegame XML szinkron + Élő telemetria',
    v2: 'Összetett gyárláncok (Pékség, Konzervgyár, Tejház)',
    v3: 'Állattenyésztési & Üvegházi kalkulátor',
    v4: 'Többéves vetésforgó és szezonális ár-előrejelzés',
    lblContact: 'Opcionális elérhetőség (Email vagy Discord név az értesítéshez):',
    submitVote: '🗳️ Szavazok & PRO Előnézet'
  },
  en: {
    modsBtn: '🧩 FS25 Mods',
    xmlImport: '📂 XML Import',
    waitlist: '⭐ PRO Waitlist',
    sec1: '1. PRODUCTION PROFIT & SUPPLY (PROFITHUD + SUPPLYINFO)',
    sec2: '2. TRACTOR & IMPLEMENT MATCHER (TRACTORMATCHSHOP)',
    sec3: '3. FIELDS, CROP ROTATION & SAVEGAME SYNC',
    lblRecipe: 'Product / Production Line',
    lblStock: 'Current Input Stock (L)',
    lblYield: 'Field Yield Bonus (%)',
    lblPrice: 'Sell Price (€ / 1000L)',
    lblProfit: 'Net Profit / 1000L',
    lblMargin: 'Profit Margin',
    lblDuration: 'Supply Duration',
    lblAcreage: 'Required Acreage',
    lblHp: 'Tractor Power (HP)',
    lblTerrain: 'Terrain Conditions',
    optFlat: 'Flat terrain (1.0x)',
    optHilly: 'Hilly terrain (1.15x)',
    optSteep: 'Steep slopes (1.30x)',
    shopLbl: 'Shop',
    realLbl: 'Real requirement',
    hpUnit: 'HP',
    stIdeal: 'IDEAL',
    stOk: 'BORDERLINE',
    stLow: 'UNDERPOWERED',
    profLight: 'Recommended profile: Compact / light all-round tractor',
    profMed: 'Recommended profile: All-round medium/large tractor',
    profHeavy: 'Recommended profile: Heavy tractor (front & wheel weights advised)',
    profSemi: 'Recommended profile: Heavy large tractor or semi-truck (440+ HP)',
    addField: '+ Field',
    saveJson: '💾 Save (JSON)',
    loadJson: '📂 Load',
    tip: 'Tip: Click XML Import or drag & drop your FS25_FarmPlanner_Export.xml file anywhere onto this window!',
    rotGood: '+10% good rotation',
    rotBad: '-15% monoculture',
    rotNeutral: '0% neutral',
    moUnit: 'mo',
    hrUnit: 'hrs',
    dropMsg: '📂 Drop your XML or JSON file to import!',
    modalTitle: '⭐ FS25_FarmPlanner PRO — Waitlist & Feature Vote',
    modalDesc: 'Vote for the PRO feature you want most! You will unlock the PRO preview right after voting.',
    v1: 'Bulk Savegame XML Sync + Live Telemetry',
    v2: 'Complex Production Chains (Bakery, Cannery, Dairy)',
    v3: 'Livestock & Greenhouse Calculator',
    v4: 'Multi-year Crop Rotation & Seasonal Price Forecast',
    lblContact: 'Optional contact (Email or Discord tag for launch notification):',
    submitVote: '🗳️ Vote & Unlock PRO Preview'
  },
  de: {
    modsBtn: '🧩 FS25 Mods',
    xmlImport: '📂 XML Import',
    waitlist: '⭐ PRO Warteliste',
    sec1: '1. PRODUKTIONSGEWINN & VORRAT (PROFITHUD + SUPPLYINFO)',
    sec2: '2. TRAKTOR & ANBAUGERÄT-CHECK (TRACTORMATCHSHOP)',
    sec3: '3. FELDER, FRUCHTFOLGE & SAVEGAME SYNC',
    lblRecipe: 'Produkt / Produktionslinie',
    lblStock: 'Aktueller Rohstoffvorrat (L)',
    lblYield: 'Feldertragsbonus (%)',
    lblPrice: 'Verkaufspreis (€ / 1000L)',
    lblProfit: 'Nettogewinn / 1000L',
    lblMargin: 'Gewinnmarge',
    lblDuration: 'Vorratsreichweite',
    lblAcreage: 'Benötigte Fläche',
    lblHp: 'Traktorleistung (PS)',
    lblTerrain: 'Geländebedingungen',
    optFlat: 'Flaches Gelände (1.0x)',
    optHilly: 'Hügeliges Gelände (1.15x)',
    optSteep: 'Steile Hänge (1.30x)',
    shopLbl: 'Shop',
    realLbl: 'Realer Bedarf',
    hpUnit: 'PS',
    stIdeal: 'IDEAL',
    stOk: 'GRENZWERTIG',
    stLow: 'ZU SCHWACH',
    profLight: 'Empfohlenes Profil: Kompakter Allround-Traktor',
    profMed: 'Empfohlenes Profil: Mittelgroßer/großer Allround-Traktor',
    profHeavy: 'Empfohlenes Profil: Schwerer Traktor (Frontgewicht empfohlen)',
    profSemi: 'Empfohlenes Profil: Großtraktor oder Sattelzugmaschine (440+ PS)',
    addField: '+ Feld',
    saveJson: '💾 Speichern (JSON)',
    loadJson: '📂 Laden',
    tip: 'Tipp: Klicke auf XML Import oder ziehe deine FS25_FarmPlanner_Export.xml direkt in dieses Fenster!',
    rotGood: '+10% gute Fruchtfolge',
    rotBad: '-15% Monokultur',
    rotNeutral: '0% neutral',
    moUnit: 'Mon.',
    hrUnit: 'Std.',
    dropMsg: '📂 XML- oder JSON-Datei zum Laden ablegen!',
    modalTitle: '⭐ FS25_FarmPlanner PRO — Warteliste & Abstimmung',
    modalDesc: 'Stimme für dein gewünschtes PRO-Feature ab und teste sofort die PRO-Vorschau.',
    v1: 'Massen-Savegame XML Sync + Live-Telemetrie',
    v2: 'Komplexe Produktionsketten (Bäckerei, Konserven, Molkerei)',
    v3: 'Tierhaltungs- & Gewächshaus-Rechner',
    v4: 'Mehrjährige Fruchtfolge & Saisonpreis-Prognose',
    lblContact: 'Optionaler Kontakt (E-Mail oder Discord für Benachrichtigung):',
    submitVote: '🗳️ Abstimmen & PRO-Vorschau'
  },
  pl: {
    modsBtn: '🧩 FS25 Mods',
    xmlImport: '📂 Import XML',
    waitlist: '⭐ Lista PRO',
    sec1: '1. ZYSK Z PRODUKCJI I ZAPASY (PROFITHUD + SUPPLYINFO)',
    sec2: '2. DOPASOWANIE CIĄGNIKA (TRACTORMATCHSHOP)',
    sec3: '3. POLA, PŁODOZMIAN I SYNCHRONIZACJA XML',
    lblRecipe: 'Produkt / Linia produkcyjna',
    lblStock: 'Obecny zapas surowca (L)',
    lblYield: 'Premia do plonów (%)',
    lblPrice: 'Cena sprzedaży (€ / 1000L)',
    lblProfit: 'Zysk netto / 1000L',
    lblMargin: 'Marża zysku',
    lblDuration: 'Czas trwania zapasów',
    lblAcreage: 'Wymagana powierzchnia',
    lblHp: 'Moc ciągnika (KM)',
    lblTerrain: 'Warunki terenowe',
    optFlat: 'Teren płaski (1.0x)',
    optHilly: 'Teren pagórkowaty (1.15x)',
    optSteep: 'Strome zbocza (1.30x)',
    shopLbl: 'Sklep',
    realLbl: 'Realne zapotrzebowanie',
    hpUnit: 'KM',
    stIdeal: 'IDEALNY',
    stOk: 'NA STYK',
    stLow: 'ZA SŁABY',
    profLight: 'Zalecany profil: Kompaktowy ciągnik uniwersalny',
    profMed: 'Zalecany profil: Średni/duży ciągnik uniwersalny',
    profHeavy: 'Zalecany profil: Ciężki ciągnik (zalecane obciążniki)',
    profSemi: 'Zalecany profil: Ciężki ciągnik lub ciągnik siodłowy (440+ KM)',
    addField: '+ Pole',
    saveJson: '💾 Zapisz (JSON)',
    loadJson: '📂 Wczytaj',
    tip: 'Wskazówka: Kliknij Import XML lub przeciągnij plik FS25_FarmPlanner_Export.xml w dowolne miejsce okna!',
    rotGood: '+10% dobry płodozmian',
    rotBad: '-15% monokultura',
    rotNeutral: '0% neutralny',
    moUnit: 'mies.',
    hrUnit: 'godz.',
    dropMsg: '📂 Upuść plik XML lub JSON, aby wczytać!',
    modalTitle: '⭐ FS25_FarmPlanner PRO — Lista oczekujących',
    modalDesc: 'Zagłosuj na funkcję PRO, na którą czekasz najbardziej, i odblokuj podgląd PRO.',
    v1: 'Masowa synchronizacja XML + Telemetria na żywo',
    v2: 'Złożone łańcuchy produkcji (Piekarnia, Konserwy, Mleczarnia)',
    v3: 'Kalkulator hodowli zwierząt i szklarni',
    v4: 'Wieloletni płodozmian i prognoza cen sezonowych',
    lblContact: 'Opcjonalny kontakt (Email lub Discord):',
    submitVote: '🗳️ Głosuj i odblokuj podgląd PRO'
  },
  fr: {
    modsBtn: '🧩 FS25 Mods',
    xmlImport: '📂 Import XML',
    waitlist: '⭐ Liste PRO',
    sec1: '1. PROFIT DE PRODUCTION & STOCK (PROFITHUD + SUPPLYINFO)',
    sec2: '2. COMPATIBILITÉ TRACTEUR (TRACTORMATCHSHOP)',
    sec3: '3. CHAMPS, ROTATION & SYNCHRO XML',
    lblRecipe: 'Produit / Ligne de production',
    lblStock: 'Stock actuel d’intrants (L)',
    lblYield: 'Bonus de rendement (%)',
    lblPrice: 'Prix de vente (€ / 1000L)',
    lblProfit: 'Profit net / 1000L',
    lblMargin: 'Marge bénéficiaire',
    lblDuration: 'Autonomie du stock',
    lblAcreage: 'Surface requise',
    lblHp: 'Puissance tracteur (CH)',
    lblTerrain: 'Conditions du terrain',
    optFlat: 'Terrain plat (1.0x)',
    optHilly: 'Terrain vallonné (1.15x)',
    optSteep: 'Pentes raides (1.30x)',
    shopLbl: 'Magasin',
    realLbl: 'Besoin réel',
    hpUnit: 'CH',
    stIdeal: 'IDÉAL',
    stOk: 'LIMITE',
    stLow: 'SOUS-MOTORISÉ',
    profLight: 'Profil conseillé : Tracteur polyvalent compact',
    profMed: 'Profil conseillé : Tracteur polyvalent moyen/grand',
    profHeavy: 'Profil conseillé : Tracteur lourd (masses conseillées)',
    profSemi: 'Profil conseillé : Gros tracteur ou camion semi-remorque (440+ CH)',
    addField: '+ Champ',
    saveJson: '💾 Sauver (JSON)',
    loadJson: '📂 Charger',
    tip: 'Astuce : Cliquez sur Import XML ou glissez-déposez votre fichier FS25_FarmPlanner_Export.xml ici !',
    rotGood: '+10% bonne rotation',
    rotBad: '-15% monoculture',
    rotNeutral: '0% neutre',
    moUnit: 'mois',
    hrUnit: 'h',
    dropMsg: '📂 Déposez votre fichier XML ou JSON ici !',
    modalTitle: '⭐ FS25_FarmPlanner PRO — Liste d’attente & Vote',
    modalDesc: 'Votez pour votre fonctionnalité PRO préférée et débloquez l’aperçu PRO immédiatement.',
    v1: 'Synchro XML complète + Télémétrie en direct',
    v2: 'Chaînes complexes (Boulangerie, Conserverie, Laiterie)',
    v3: 'Calculateur Élevage & Serres',
    v4: 'Rotation pluriannuelle & Prévisions de prix',
    lblContact: 'Contact optionnel (Email ou Discord) :',
    submitVote: '🗳️ Voter & Aperçu PRO'
  }
};

let state = {
  lang: localStorage.getItem('fp_lang') || 'hu',
  proPreview: localStorage.getItem('fp_pro_preview') === '1',
  waitlistCount: 0,
  fields: [
    { name: 'Tábla #1', ha: 4.5, prev: 'CANOLA', curr: 'WHEAT' },
    { name: 'Tábla #2', ha: 6.2, prev: 'WHEAT', curr: 'SOYBEAN' }
  ],
  tractors: []
};

const COUNTER_NS = 'berencsi7603-fs25-farmplanner';
const COUNTER_KEY = 'pro-waitlist-votes';

async function fetchGlobalVotes() {
  try {
    const res = await fetch(`https://api.counterapi.dev/v1/${COUNTER_NS}/${COUNTER_KEY}`);
    if (res.ok) {
      const data = await res.json();
      state.waitlistCount = Number(data.count) || 0;
      updateWaitlistLabel();
    }
  } catch (e) {
    // Fallback silently if offline
  }
}

async function incrementGlobalVotes() {
  if (localStorage.getItem('fp_global_voted_v1') === '1') return;
  try {
    const res = await fetch(`https://api.counterapi.dev/v1/${COUNTER_NS}/${COUNTER_KEY}/up`);
    if (res.ok) {
      const data = await res.json();
      state.waitlistCount = Number(data.count) || (state.waitlistCount + 1);
      localStorage.setItem('fp_global_voted_v1', '1');
      updateWaitlistLabel();
    }
  } catch (e) {
    state.waitlistCount += 1;
    updateWaitlistLabel();
  }
}

function updateWaitlistLabel() {
  const t = I18N[state.lang] || I18N.hu;
  document.getElementById('proModalBtn').textContent = `${t.waitlist} (${state.waitlistCount})`;
}

function populateSelects() {
  const recipeSel = document.getElementById('recipeSelect');
  const currentRecipe = recipeSel.value || 'flour_wheat';
  recipeSel.innerHTML = '';
  RECIPES.forEach(r => {
    const opt = document.createElement('option');
    opt.value = r.id;
    opt.textContent = r.name[state.lang] || r.name.en;
    recipeSel.appendChild(opt);
  });
  recipeSel.value = currentRecipe;

  const prevSel = document.getElementById('prevCropSelect');
  const currSel = document.getElementById('currCropSelect');
  if (!prevSel.options.length) {
    CROPS.forEach(c => {
      const o1 = document.createElement('option');
      o1.value = c;
      o1.textContent = c;
      prevSel.appendChild(o1);

      const o2 = document.createElement('option');
      o2.value = c;
      o2.textContent = c;
      currSel.appendChild(o2);
    });
    prevSel.value = 'CANOLA';
    currSel.value = 'WHEAT';
  }
}

function applyLanguage() {
  const t = I18N[state.lang] || I18N.hu;
  document.getElementById('modsLink').textContent = t.modsBtn;
  document.getElementById('xmlImportBtn').textContent = t.xmlImport;
  updateWaitlistLabel();
  document.getElementById('sec1Title').textContent = t.sec1;
  document.getElementById('sec2Title').textContent = t.sec2;
  document.getElementById('sec3Title').textContent = t.sec3;
  document.getElementById('lblRecipe').textContent = t.lblRecipe;
  document.getElementById('lblStock').textContent = t.lblStock;
  document.getElementById('lblYieldBonus').textContent = t.lblYield;
  document.getElementById('lblSellPrice').textContent = t.lblPrice;
  document.getElementById('lblNetProfit').textContent = t.lblProfit;
  document.getElementById('lblMargin').textContent = t.lblMargin;
  document.getElementById('lblDuration').textContent = t.lblDuration;
  document.getElementById('lblAcreage').textContent = t.lblAcreage;
  document.getElementById('lblTractorHp').textContent = t.lblHp;
  document.getElementById('lblTerrain').textContent = t.lblTerrain;
  document.getElementById('optFlat').textContent = t.optFlat;
  document.getElementById('optHilly').textContent = t.optHilly;
  document.getElementById('optSteep').textContent = t.optSteep;
  document.getElementById('addFieldBtn').textContent = t.addField;
  document.getElementById('saveJsonBtn').textContent = t.saveJson;
  document.getElementById('loadJsonBtn').textContent = t.loadJson;
  document.getElementById('footerTip').textContent = t.tip;
  document.getElementById('dropText').textContent = t.dropMsg;
  document.getElementById('modalTitle').textContent = t.modalTitle;
  document.getElementById('modalDesc').textContent = t.modalDesc;
  document.getElementById('vOpt1').textContent = t.v1;
  document.getElementById('vOpt2').textContent = t.v2;
  document.getElementById('vOpt3').textContent = t.v3;
  document.getElementById('vOpt4').textContent = t.v4;
  document.getElementById('lblContact').textContent = t.lblContact;
  document.getElementById('submitVoteBtn').textContent = t.submitVote;

  const badge = document.getElementById('planBadge');
  if (state.proPreview) {
    badge.textContent = 'PRO PREVIEW';
    badge.className = 'badge badge-pro';
  } else {
    badge.textContent = 'BETA';
    badge.className = 'badge badge-beta';
  }

  populateSelects();
  recalcProduction();
  recalcImplements();
  renderFields();
}

function recalcProduction() {
  const t = I18N[state.lang] || I18N.hu;
  const recipeId = document.getElementById('recipeSelect').value;
  const r = RECIPES.find(x => x.id === recipeId) || RECIPES[0];
  const stock = Math.max(0, Number(document.getElementById('stockInput').value) || 0);
  const yieldBonus = Math.max(0, Number(document.getElementById('yieldBonusInput').value) || 0);
  const sellPrice = Math.max(1, Number(document.getElementById('sellPriceInput').value) || r.defaultPrice);

  const rawCostPer1000Out = r.inputCost / r.ratio;
  const upkeepPer1000Out = (r.upkeep * 24) / (r.cyclesPerMonth * 10 * r.ratio);
  const netProfit = Math.round(sellPrice - rawCostPer1000Out - upkeepPer1000Out);
  const margin = ((netProfit / sellPrice) * 100).toFixed(1);

  const inputPerHour = 625;
  const hoursLeft = stock / inputPerHour;
  const monthsLeft = (hoursLeft / 24).toFixed(1);

  const annualInputNeeded = inputPerHour * 24 * 12;
  const effectiveYield = r.baseYield * (1 + yieldBonus / 100);
  const requiredHa = (annualInputNeeded / effectiveYield).toFixed(1);

  const profitEl = document.getElementById('valNetProfit');
  profitEl.textContent = `${netProfit >= 0 ? '+' : ''}${netProfit} €`;
  profitEl.className = `kpi-value ${netProfit >= 0 ? 'text-green' : 'text-red'}`;

  document.getElementById('valMargin').textContent = `${margin}%`;
  document.getElementById('valDuration').textContent = `${monthsLeft} ${t.moUnit} (${Math.round(hoursLeft)} ${t.hrUnit})`;
  document.getElementById('valAcreage').textContent = `${requiredHa} ha`;
}

function recalcImplements() {
  const t = I18N[state.lang] || I18N.hu;
  const hp = Math.max(20, Number(document.getElementById('tractorHpInput').value) || 240);
  const terrainMult = Number(document.getElementById('terrainSelect').value) || 1.0;

  const list = document.getElementById('implementList');
  list.innerHTML = '';

  IMPLEMENTS.forEach(imp => {
    const realNeeded = Math.round(imp.shopHp * 1.25 * terrainMult);
    const minThreshold = Math.round(imp.shopHp * 1.12 * terrainMult);

    let statusText = t.stIdeal;
    let statusClass = 'status-ideal';
    if (hp < minThreshold) {
      statusText = t.stLow;
      statusClass = 'status-low';
    } else if (hp < realNeeded) {
      statusText = t.stOk;
      statusClass = 'status-ok';
    }

    const row = document.createElement('div');
    row.className = 'imp-row';
    row.innerHTML = `
      <div>
        <div class="imp-name">${imp.name[state.lang] || imp.name.en}</div>
        <div class="imp-sub">${t.shopLbl}: ${imp.shopHp} ${t.hpUnit} | ${t.realLbl}: ${realNeeded} ${t.hpUnit}</div>
      </div>
      <span class="status-pill ${statusClass}">${statusText}</span>
    `;
    list.appendChild(row);
  });

  const note = document.getElementById('profileNote');
  if (hp >= 440) note.textContent = t.profSemi;
  else if (hp >= 300) note.textContent = t.profHeavy;
  else if (hp >= 180) note.textContent = t.profMed;
  else note.textContent = t.profLight;
}

function getRotationBadge(prev, curr) {
  const t = I18N[state.lang] || I18N.hu;
  if (prev === curr) return { text: t.rotBad, cls: 'status-low' };
  const oilOrLegume = ['CANOLA', 'SUNFLOWER', 'SOYBEAN'];
  const cereal = ['WHEAT', 'BARLEY', 'OAT', 'CORN'];
  if ((oilOrLegume.includes(prev) && cereal.includes(curr)) || (cereal.includes(prev) && oilOrLegume.includes(curr))) {
    return { text: t.rotGood, cls: 'status-ideal' };
  }
  return { text: t.rotNeutral, cls: 'status-ok' };
}

function renderFields() {
  const list = document.getElementById('fieldList');
  list.innerHTML = '';
  let totalHa = 0;

  state.fields.forEach((f, idx) => {
    totalHa += Number(f.ha) || 0;
    const rot = getRotationBadge(f.prev, f.curr);
    const row = document.createElement('div');
    row.className = 'field-row';
    row.innerHTML = `
      <div>
        <div class="imp-name">${f.name} (${Number(f.ha).toFixed(2)} ha)</div>
        <div class="imp-sub">${f.prev} → ${f.curr}</div>
      </div>
      <div class="field-actions">
        <span class="status-pill ${rot.cls}">${rot.text}</span>
        <button class="btn-del" data-idx="${idx}" aria-label="Remove">✕</button>
      </div>
    `;
    list.appendChild(row);
  });

  document.getElementById('totalHaBadge').textContent = `${totalHa.toFixed(1)} ha`;

  list.querySelectorAll('.btn-del').forEach(btn => {
    btn.addEventListener('click', () => {
      const i = Number(btn.getAttribute('data-idx'));
      state.fields.splice(i, 1);
      renderFields();
    });
  });
}

function parseImportedXml(xmlText) {
  const parser = new DOMParser();
  const doc = parser.parseFromString(xmlText, 'application/xml');

  // 1. Custom FS25_FarmPlanner_Export.xml format
  const exportRoot = doc.querySelector('farmPlannerExport');
  if (exportRoot) {
    const importedFields = [];
    exportRoot.querySelectorAll('fields > field').forEach(el => {
      const id = el.getAttribute('id') || '?';
      const ha = parseFloat(el.getAttribute('ha')) || 1.0;
      const crop = (el.getAttribute('crop') || 'WHEAT').toUpperCase();
      importedFields.push({
        name: `Field #${id}`,
        ha,
        prev: crop === 'CANOLA' ? 'WHEAT' : 'CANOLA',
        curr: CROPS.includes(crop) ? crop : 'WHEAT'
      });
    });
    if (importedFields.length) state.fields = importedFields;

    const importedTractors = [];
    exportRoot.querySelectorAll('vehicles > vehicle').forEach(el => {
      const name = el.getAttribute('name') || 'Tractor';
      const hp = parseInt(el.getAttribute('hp'), 10) || 0;
      if (hp > 0) importedTractors.push({ name, hp });
    });
    if (importedTractors.length) {
      state.tractors = importedTractors;
      const sel = document.getElementById('myTractorSelect');
      sel.innerHTML = '';
      importedTractors.sort((a, b) => b.hp - a.hp).forEach(tr => {
        const opt = document.createElement('option');
        opt.value = tr.hp;
        opt.textContent = `${tr.name} (${tr.hp} HP)`;
        sel.appendChild(opt);
      });
      sel.classList.remove('hidden');
      document.getElementById('tractorHpInput').value = importedTractors[0].hp;
    }

    let maxStock = 0;
    exportRoot.querySelectorAll('productions > production input').forEach(inp => {
      const amt = parseFloat(inp.getAttribute('amount')) || 0;
      if (amt > maxStock) maxStock = amt;
    });
    if (maxStock > 0) {
      document.getElementById('stockInput').value = Math.round(maxStock);
    }

    renderFields();
    recalcProduction();
    recalcImplements();
    return;
  }

  // 2. Fallback: raw farmland.xml from FS25 savegame
  const farmlands = doc.querySelectorAll('farmland[farmId="1"]');
  if (farmlands.length) {
    const imported = [];
    farmlands.forEach(fl => {
      const id = fl.getAttribute('id') || '?';
      const area = parseFloat(fl.getAttribute('areaInHa')) || 2.5;
      imported.push({ name: `Field #${id}`, ha: area, prev: 'CANOLA', curr: 'WHEAT' });
    });
    state.fields = imported;
    renderFields();
  }
}

function handleFile(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    const content = e.target.result;
    if (file.name.toLowerCase().endsWith('.json')) {
      try {
        const parsed = JSON.parse(content);
        if (Array.isArray(parsed.fields)) state.fields = parsed.fields;
        if (parsed.tractorHp) document.getElementById('tractorHpInput').value = parsed.tractorHp;
        if (parsed.stock) document.getElementById('stockInput').value = parsed.stock;
        renderFields();
        recalcProduction();
        recalcImplements();
      } catch (err) {}
    } else {
      parseImportedXml(content);
    }
  };
  reader.readAsText(file);
}

// Event bindings
document.getElementById('langSelect').value = state.lang;
document.getElementById('langSelect').addEventListener('change', e => {
  state.lang = e.target.value;
  localStorage.setItem('fp_lang', state.lang);
  applyLanguage();
});

document.getElementById('recipeSelect').addEventListener('change', e => {
  const r = RECIPES.find(x => x.id === e.target.value);
  if (r) document.getElementById('sellPriceInput').value = r.defaultPrice;
  recalcProduction();
});

['stockInput', 'yieldBonusInput', 'sellPriceInput'].forEach(id => {
  document.getElementById(id).addEventListener('input', recalcProduction);
});

document.getElementById('tractorHpInput').addEventListener('input', recalcImplements);
document.getElementById('terrainSelect').addEventListener('change', recalcImplements);
document.getElementById('myTractorSelect').addEventListener('change', e => {
  document.getElementById('tractorHpInput').value = e.target.value;
  recalcImplements();
});

document.getElementById('addFieldBtn').addEventListener('click', () => {
  const nameInput = document.getElementById('fieldNameInput');
  const ha = Math.max(0.1, parseFloat(document.getElementById('fieldHaInput').value) || 1.0);
  const prev = document.getElementById('prevCropSelect').value;
  const curr = document.getElementById('currCropSelect').value;
  const name = nameInput.value.trim() || `Field #${state.fields.length + 1}`;
  state.fields.push({ name, ha, prev, curr });
  nameInput.value = '';
  renderFields();
});

document.getElementById('xmlFileInput').addEventListener('change', e => {
  handleFile(e.target.files[0]);
  e.target.value = '';
});

document.getElementById('jsonFileInput').addEventListener('change', e => {
  handleFile(e.target.files[0]);
  e.target.value = '';
});

document.getElementById('saveJsonBtn').addEventListener('click', () => {
  const payload = {
    fields: state.fields,
    tractorHp: Number(document.getElementById('tractorHpInput').value),
    stock: Number(document.getElementById('stockInput').value)
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'fs25_farmplanner_backup.json';
  a.click();
});

// Full-window Drag & Drop
const overlay = document.getElementById('dropOverlay');
let dragCounter = 0;

window.addEventListener('dragenter', e => {
  e.preventDefault();
  dragCounter++;
  overlay.classList.remove('hidden');
});

window.addEventListener('dragleave', e => {
  e.preventDefault();
  dragCounter--;
  if (dragCounter <= 0) {
    dragCounter = 0;
    overlay.classList.add('hidden');
  }
});

window.addEventListener('dragover', e => {
  e.preventDefault();
});

window.addEventListener('drop', e => {
  e.preventDefault();
  dragCounter = 0;
  overlay.classList.add('hidden');
  if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length) {
    handleFile(e.dataTransfer.files[0]);
  }
});

// PRO Waitlist Modal
const proModal = document.getElementById('proModal');
document.getElementById('proModalBtn').addEventListener('click', () => {
  proModal.classList.remove('hidden');
  fetchGlobalVotes();
});
document.getElementById('closeModalBtn').addEventListener('click', () => {
  proModal.classList.add('hidden');
});
document.getElementById('submitVoteBtn').addEventListener('click', async () => {
  await incrementGlobalVotes();
  state.proPreview = true;
  localStorage.setItem('fp_pro_preview', '1');
  proModal.classList.add('hidden');
  applyLanguage();
});

// Init
applyLanguage();
fetchGlobalVotes();
