// FS25_FarmPlanner - Single-Window Dark Console WebApp
// Integrates ProductionProfit_HUD, ProductionSupplyInfo, TractorMatchShop, Savegame XML, FarmPlannerExporter XML sync & Real Global Vote Counter

const I18N = {
  hu: {
    xmlImport: "📂 XML Import",
    proBtn: "⭐ PRO Várólista",
    proActiveBadge: "PRO PREVIEW",
    p1Title: "1. Gyártási Profit & Készlet (ProfitHUD + SupplyInfo)",
    lblRecipe: "Termék / Gyártósor",
    lblStock: "Jelenlegi alapanyag (L)",
    lblYieldBonus: "Tábla hozambónusz (%)",
    lblPriceOverride: "Eladási ár (€ / 1000L)",
    statNetProfit: "Nettó profit / 1000L",
    statMargin: "Haszonkulcs",
    statSupplyDuration: "Készlet hatótáv",
    statReqHa: "Szükséges terület",
    p2Title: "2. Traktor & Munkagép Párosító (TractorMatchShop)",
    lblTractorHp: "Vontató teljesítmény (LE)",
    lblTerrain: "Terepviszonyok",
    terrFlat: "Sík terep (1.0x)",
    terrHilly: "Dombos terep (1.15x)",
    terrSteep: "Meredek lejtő (1.28x)",
    lblCustomTractor: "Saját gép választása (XML)",
    optManualHp: "-- Kézi LE megadás --",
    matchProfileNote: "Ajánlott karakterisztika: ",
    p3Title: "3. Táblák, Vetésforgó & Savegame Szinkron",
    lblFieldName: "Tábla neve",
    lblFieldHa: "Terület (ha)",
    lblPrevCrop: "Elővetemény",
    lblCurrCrop: "Tervezett növény",
    btnAddField: "+ Tábla",
    btnExportJson: "💾 Mentés (JSON)",
    btnImportJson: "📥 Betöltés",
    xmlHint: "Tipp: Kattints a 📂 XML Import gombra, vagy húzd be bárhová az ablakba az FS25_FarmPlanner_Export.xml fájlt!",
    dropBanner: "📂 Engedd el az XML vagy JSON fájlt a betöltéshez!",
    proTitle: "⭐ FS25_FarmPlanner PRO — Várólista & Szavazás",
    proDesc: "A nyilvános béta alatt ingyen kipróbálhatod a PRO funkciókat! Szavazz, melyik funkciót várod a legjobban:",
    proFeat1: "Korlátlan táblaszám és teljes modSettings / savegame XML szinkron",
    proFeat2: "Összetett gyártási láncok (Torta, Chips, Gabonapehely, Tejüzem)",
    proFeat3: "Állattenyésztési takarmány- és üvegház-kalkulátor",
    proFeat4: "Többéves vetésforgó optimalizáló & PDF/Excel export",
    proVotePrompt: "Melyik funkció a legfontosabb számodra?",
    proEmailPlaceholder: "Opcionális email / Discord név (értesítéshez)",
    btnUnlockPro: "Szavazok & PRO Előnézet megnyitása",
    proUnlockedMsg: "Köszönjük a szavazatot! A PRO előnézet aktiválva lett ebben a böngészőben.",
    proLimitAlert: "A Free bétában maximum 3 tábla adható hozzá kézzel. Kattints a ⭐ PRO Várólista gombra az ingyenes PRO előnézet feloldásához!",
    voteCounterLabel: "Valós globális szavazatok:",
    voteOpt1: "XML / Savegame szinkron",
    voteOpt2: "Összetett gyárláncok",
    voteOpt3: "Állattenyésztés & Üvegház",
    voteOpt4: "Vetésforgó & Export",
    monthsUnit: "hó",
    hoursUnit: "óra",
    fitIdeal: "IDEÁLIS",
    fitTight: "HATÁRESET",
    fitWeak: "GYENGE",
    profSemi: "Félpótkocsis vontató / Kamion (440+ LE ajánlott)",
    profHeavy: "Nehéz vontató + orrsúly / ikerkerék",
    profAgile: "Kompakt / fordulékony 3-pontos függesztéshez",
    profBalanced: "Univerzális középkategóriás vontató",
    rotGood: "+10% jó vetésforgó",
    rotMono: "-15% monokultúra",
    rotNeutral: "0% semleges",
    xmlLoadedMsg: "XML sikeresen betöltve: "
  },
  en: {
    xmlImport: "📂 XML Import",
    proBtn: "⭐ PRO Waitlist",
    proActiveBadge: "PRO PREVIEW",
    p1Title: "1. Production Profit & Supply (ProfitHUD + SupplyInfo)",
    lblRecipe: "Product / Production Line",
    lblStock: "Current Input Stock (L)",
    lblYieldBonus: "Field Yield Bonus (%)",
    lblPriceOverride: "Sell Price (€ / 1000L)",
    statNetProfit: "Net Profit / 1000L",
    statMargin: "Profit Margin",
    statSupplyDuration: "Supply Duration",
    statReqHa: "Required Acreage",
    p2Title: "2. Tractor & Implement Matcher (TractorMatchShop)",
    lblTractorHp: "Tractor Power (HP)",
    lblTerrain: "Terrain Conditions",
    terrFlat: "Flat terrain (1.0x)",
    terrHilly: "Hilly terrain (1.15x)",
    terrSteep: "Steep slopes (1.28x)",
    lblCustomTractor: "Select Owned Tractor (XML)",
    optManualHp: "-- Manual HP Input --",
    matchProfileNote: "Recommended profile: ",
    p3Title: "3. Fields, Crop Rotation & Savegame Sync",
    lblFieldName: "Field Name",
    lblFieldHa: "Area (ha)",
    lblPrevCrop: "Previous Crop",
    lblCurrCrop: "Planned Crop",
    btnAddField: "+ Field",
    btnExportJson: "💾 Save (JSON)",
    btnImportJson: "📥 Load",
    xmlHint: "Tip: Click 📂 XML Import or drag & drop your FS25_FarmPlanner_Export.xml file anywhere onto this window!",
    dropBanner: "📂 Drop your XML or JSON file here to load!",
    proTitle: "⭐ FS25_FarmPlanner PRO — Waitlist & Feature Vote",
    proDesc: "Try all PRO features for free during the Public Beta! Vote for the feature you want most:",
    proFeat1: "Unlimited fields & full modSettings / savegame XML sync",
    proFeat2: "Complex production chains (Cake, Potato Chips, Cereal, Dairy)",
    proFeat3: "Livestock TMR feed & greenhouse water calculator",
    proFeat4: "Multi-year crop rotation optimizer & Excel/PDF export",
    proVotePrompt: "Which feature matters most to you?",
    proEmailPlaceholder: "Optional email / Discord handle (for launch alert)",
    btnUnlockPro: "Vote & Unlock PRO Preview",
    proUnlockedMsg: "Thanks for voting! PRO Preview is now unlocked in this browser.",
    proLimitAlert: "Free Beta is limited to 3 manual fields. Click ⭐ PRO Waitlist to unlock the free PRO Preview!",
    voteCounterLabel: "Live Global Votes:",
    voteOpt1: "XML / Savegame Sync",
    voteOpt2: "Complex Chains",
    voteOpt3: "Livestock & Greenhouse",
    voteOpt4: "Rotation & Export",
    monthsUnit: "mo",
    hoursUnit: "hrs",
    fitIdeal: "IDEAL",
    fitTight: "TIGHT",
    fitWeak: "UNDERPOWERED",
    profSemi: "Semi-truck / Heavy hauler (440+ HP recommended)",
    profHeavy: "Heavy tractor + front weight / duals",
    profAgile: "Agile / compact tractor for 3-point hitch",
    profBalanced: "All-round medium/large tractor",
    rotGood: "+10% good rotation",
    rotMono: "-15% monoculture",
    rotNeutral: "0% neutral",
    xmlLoadedMsg: "XML loaded successfully: "
  },
  de: {
    xmlImport: "📂 XML Import",
    proBtn: "⭐ PRO Warteliste",
    proActiveBadge: "PRO VORSCHAU",
    p1Title: "1. Produktionsgewinn & Vorrat (ProfitHUD + SupplyInfo)",
    lblRecipe: "Produkt / Produktionslinie",
    lblStock: "Aktueller Vorrat (L)",
    lblYieldBonus: "Ertragsbonus (%)",
    lblPriceOverride: "Verkaufspreis (€ / 1000L)",
    statNetProfit: "Nettogewinn / 1000L",
    statMargin: "Gewinnmarge",
    statSupplyDuration: "Vorratsdauer",
    statReqHa: "Benötigte Fläche",
    p2Title: "2. Traktor & Geräte-Matcher (TractorMatchShop)",
    lblTractorHp: "Traktorleistung (PS)",
    lblTerrain: "Geländeprofil",
    terrFlat: "Flaches Gelände (1.0x)",
    terrHilly: "Hügeliges Gelände (1.15x)",
    terrSteep: "Steile Hänge (1.28x)",
    lblCustomTractor: "Eigener Traktor (XML)",
    optManualHp: "-- Manuelle PS-Eingabe --",
    matchProfileNote: "Empfohlenes Profil: ",
    p3Title: "3. Felder, Fruchtfolge & Savegame-Sync",
    lblFieldName: "Feldname",
    lblFieldHa: "Fläche (ha)",
    lblPrevCrop: "Vorfrucht",
    lblCurrCrop: "Geplante Frucht",
    btnAddField: "+ Feld",
    btnExportJson: "💾 Speichern",
    btnImportJson: "📥 Laden",
    xmlHint: "Tipp: Klicke auf 📂 XML Import oder ziehe die Datei FS25_FarmPlanner_Export.xml direkt in dieses Fenster!",
    dropBanner: "📂 XML- oder JSON-Datei hier ablegen!",
    proTitle: "⭐ FS25_FarmPlanner PRO — Warteliste & Abstimmung",
    proDesc: "Teste alle PRO-Funktionen während der Public Beta kostenlos! Stimme ab:",
    proFeat1: "Unbegrenzte Felder & kompletter XML-Sync",
    proFeat2: "Komplexe Produktionsketten (Kuchen, Chips, Müsli, Molkerei)",
    proFeat3: "Tierfutter- (TMR) & Gewächshaus-Rechner",
    proFeat4: "Mehrjährige Fruchtfolge & Excel/PDF-Export",
    proVotePrompt: "Welche Funktion ist dir am wichtigsten?",
    proEmailPlaceholder: "Optionale E-Mail / Discord (für Benachrichtigung)",
    btnUnlockPro: "Abstimmen & PRO-Vorschau starten",
    proUnlockedMsg: "Danke für deine Stimme! Die PRO-Vorschau ist jetzt freigeschaltet.",
    proLimitAlert: "In der Free-Beta sind maximal 3 Felder manuell möglich. Klicke auf ⭐ PRO Warteliste!",
    voteCounterLabel: "Globale Stimmen:",
    voteOpt1: "XML / Savegame-Sync",
    voteOpt2: "Komplexe Ketten",
    voteOpt3: "Tierfutter & Gewächshaus",
    voteOpt4: "Fruchtfolge & Export",
    monthsUnit: "Mon.",
    hoursUnit: "Std.",
    fitIdeal: "IDEAL",
    fitTight: "KNAPP",
    fitWeak: "ZU SCHWACH",
    profSemi: "Sattelzugmaschine (440+ PS empfohlen)",
    profHeavy: "Schwerer Traktor + Frontgewicht",
    profAgile: "Wendiger Traktor für 3-Punkt-Anbau",
    profBalanced: "Allround-Traktor",
    rotGood: "+10% gute Fruchtfolge",
    rotMono: "-15% Monokultur",
    rotNeutral: "0% neutral",
    xmlLoadedMsg: "XML erfolgreich geladen: "
  },
  pl: {
    xmlImport: "📂 Import XML",
    proBtn: "⭐ Lista PRO",
    proActiveBadge: "PODGLĄD PRO",
    p1Title: "1. Zysk Produkcji i Zapasy (ProfitHUD + SupplyInfo)",
    lblRecipe: "Produkt / Linia produkcyjna",
    lblStock: "Obecny zapas surowca (L)",
    lblYieldBonus: "Premia do plonów (%)",
    lblPriceOverride: "Cena sprzedaży (€ / 1000L)",
    statNetProfit: "Zysk netto / 1000L",
    statMargin: "Marża zysku",
    statSupplyDuration: "Wystarczy na",
    statReqHa: "Wymagany areał",
    p2Title: "2. Dopasowanie Ciągnika (TractorMatchShop)",
    lblTractorHp: "Moc ciągnika (KM)",
    lblTerrain: "Ukształtowanie terenu",
    terrFlat: "Teren płaski (1.0x)",
    terrHilly: "Teren pagórkowaty (1.15x)",
    terrSteep: "Strome zbocza (1.28x)",
    lblCustomTractor: "Wybierz własny ciągnik (XML)",
    optManualHp: "-- Ręczne wpisanie KM --",
    matchProfileNote: "Zalecany profil: ",
    p3Title: "3. Pola, Płodozmian i Synchronizacja XML",
    lblFieldName: "Nazwa pola",
    lblFieldHa: "Powierzchnia (ha)",
    lblPrevCrop: "Przedplon",
    lblCurrCrop: "Planowana uprawa",
    btnAddField: "+ Pole",
    btnExportJson: "💾 Zapisz",
    btnImportJson: "📥 Wczytaj",
    xmlHint: "Wskazówka: Kliknij 📂 Import XML lub przeciągnij plik FS25_FarmPlanner_Export.xml w dowolne miejsce okna!",
    dropBanner: "📂 Upuść plik XML lub JSON tutaj!",
    proTitle: "⭐ FS25_FarmPlanner PRO — Lista oczekujących",
    proDesc: "Wypróbuj funkcje PRO za darmo w wersji Beta! Zagłosuj na najważniejszą funkcję:",
    proFeat1: "Nieograniczona liczba pól i pełny import XML",
    proFeat2: "Złożone łańcuchy (Ciasto, Chipsy, Płatki, Mleczarnia)",
    proFeat3: "Kalkulator pasz TMR i szklarni",
    proFeat4: "Wieloletni płodozmian i eksport Excel/PDF",
    proVotePrompt: "Która funkcja jest dla Ciebie najważniejsza?",
    proEmailPlaceholder: "Opcjonalny e-mail / Discord",
    btnUnlockPro: "Głosuj i odblokuj podgląd PRO",
    proUnlockedMsg: "Dziękujemy za głos! Podgląd PRO został odblokowany.",
    proLimitAlert: "Darmowa Beta obsługuje maks. 3 pola ręcznie. Kliknij ⭐ Lista PRO!",
    voteCounterLabel: "Głosy społeczności:",
    voteOpt1: "Synchronizacja XML",
    voteOpt2: "Złożone łańcuchy",
    voteOpt3: "Hodowla i Szklarnie",
    voteOpt4: "Płodozmian i Eksport",
    monthsUnit: "mies.",
    hoursUnit: "godz.",
    fitIdeal: "IDEALNY",
    fitTight: "NA STYK",
    fitWeak: "ZA SŁABY",
    profSemi: "Ciągnik siodłowy (zalecane 440+ KM)",
    profHeavy: "Ciężki ciągnik + obciążnik przedni",
    profAgile: "Zwrotny ciągnik do TUZ 3-punktowego",
    profBalanced: "Uniwersalny ciągnik",
    rotGood: "+10% dobry płodozmian",
    rotMono: "-15% monokultura",
    rotNeutral: "0% neutralny",
    xmlLoadedMsg: "Pomyślnie wczytano XML: "
  },
  fr: {
    xmlImport: "📂 Import XML",
    proBtn: "⭐ Liste PRO",
    proActiveBadge: "APERÇU PRO",
    p1Title: "1. Profit & Stocks (ProfitHUD + SupplyInfo)",
    lblRecipe: "Produit / Chaîne de production",
    lblStock: "Stock actuel (L)",
    lblYieldBonus: "Bonus de rendement (%)",
    lblPriceOverride: "Prix de vente (€ / 1000L)",
    statNetProfit: "Profit net / 1000L",
    statMargin: "Marge bénéficiaire",
    statSupplyDuration: "Autonomie du stock",
    statReqHa: "Surface requise",
    p2Title: "2. Compatibilité Tracteur (TractorMatchShop)",
    lblTractorHp: "Puissance tracteur (CH)",
    lblTerrain: "Relief du terrain",
    terrFlat: "Terrain plat (1.0x)",
    terrHilly: "Terrain vallonné (1.15x)",
    terrSteep: "Pentes raides (1.28x)",
    lblCustomTractor: "Tracteur possédé (XML)",
    optManualHp: "-- Saisie manuelle CH --",
    matchProfileNote: "Profil recommandé : ",
    p3Title: "3. Champs, Rotation & Synchro XML",
    lblFieldName: "Nom du champ",
    lblFieldHa: "Surface (ha)",
    lblPrevCrop: "Culture précédente",
    lblCurrCrop: "Culture prévue",
    btnAddField: "+ Champ",
    btnExportJson: "💾 Sauver",
    btnImportJson: "📥 Charger",
    xmlHint: "Astuce : Cliquez sur 📂 Import XML ou glissez-déposez FS25_FarmPlanner_Export.xml n'importe où sur cette fenêtre !",
    dropBanner: "📂 Déposez votre fichier XML ou JSON ici !",
    proTitle: "⭐ FS25_FarmPlanner PRO — Liste d'attente",
    proDesc: "Testez gratuitement les fonctions PRO pendant la Bêta ! Votez pour votre priorité :",
    proFeat1: "Champs illimités et synchro XML complète",
    proFeat2: "Chaînes complexes (Gâteau, Chips, Céréales, Laiterie)",
    proFeat3: "Calculateur d'alimentation TMR et serres",
    proFeat4: "Rotation pluriannuelle et export Excel/PDF",
    proVotePrompt: "Quelle fonctionnalité attendez-vous le plus ?",
    proEmailPlaceholder: "E-mail / Discord optionnel",
    btnUnlockPro: "Voter et activer l'aperçu PRO",
    proUnlockedMsg: "Merci pour votre vote ! L'aperçu PRO est activé.",
    proLimitAlert: "La Bêta gratuite est limitée à 3 champs manuels. Cliquez sur ⭐ Liste PRO !",
    voteCounterLabel: "Votes globaux :",
    voteOpt1: "Synchro XML / Savegame",
    voteOpt2: "Chaînes complexes",
    voteOpt3: "Élevage & Serres",
    voteOpt4: "Rotation & Export",
    monthsUnit: "mois",
    hoursUnit: "h",
    fitIdeal: "IDÉAL",
    fitTight: "JUSTE",
    fitWeak: "TROP FAIBLE",
    profSemi: "Camion semi-remorque (440+ CH recommandés)",
    profHeavy: "Tracteur lourd + masse avant",
    profAgile: "Tracteur agile pour attelage 3 points",
    profBalanced: "Tracteur polyvalent",
    rotGood: "+10% bonne rotation",
    rotMono: "-15% monoculture",
    rotNeutral: "0% neutre",
    xmlLoadedMsg: "XML chargé avec succès : "
  }
};

const RECIPES = [
  { id: "flour_wheat", name: "Liszt (Búza) / Flour (Wheat)", crop: "WHEAT", ratio: 0.80, inputPerMonth: 15000, inputCostPer1k: 330, upkeepMonth: 120, defaultPrice: 920, baseYieldHa: 8900, pro: false },
  { id: "bread", name: "Kenyér / Bread", crop: "WHEAT", ratio: 0.50, inputPerMonth: 9000, inputCostPer1k: 920, upkeepMonth: 180, defaultPrice: 2850, baseYieldHa: 7120, pro: false },
  { id: "canola_oil", name: "Repceolaj / Canola Oil", crop: "CANOLA", ratio: 0.50, inputPerMonth: 12000, inputCostPer1k: 580, upkeepMonth: 150, defaultPrice: 1890, baseYieldHa: 5800, pro: false },
  { id: "sunflower_oil", name: "Napraforgóolaj / Sunflower Oil", crop: "SUNFLOWER", ratio: 0.50, inputPerMonth: 12000, inputCostPer1k: 620, upkeepMonth: 150, defaultPrice: 1980, baseYieldHa: 5200, pro: false },
  { id: "sugar_beet", name: "Cukor (Cukorrépa) / Sugar", crop: "SUGARBEET", ratio: 0.50, inputPerMonth: 18000, inputCostPer1k: 160, upkeepMonth: 160, defaultPrice: 1180, baseYieldHa: 57800, pro: false },
  { id: "fabric_wool", name: "Szövet (Gyapjú) / Fabric", crop: "WOOL", ratio: 0.50, inputPerMonth: 6000, inputCostPer1k: 950, upkeepMonth: 140, defaultPrice: 3400, baseYieldHa: 4500, pro: false },
  { id: "planks", name: "Deszka (Fa) / Planks", crop: "WOOD", ratio: 0.80, inputPerMonth: 14000, inputCostPer1k: 450, upkeepMonth: 160, defaultPrice: 1450, baseYieldHa: 18000, pro: false },
  { id: "cake", name: "⭐ Torta / Cake (PRO)", crop: "WHEAT", ratio: 0.45, inputPerMonth: 6000, inputCostPer1k: 1650, upkeepMonth: 280, defaultPrice: 5400, baseYieldHa: 6500, pro: true },
  { id: "potato_chips", name: "⭐ Burgonyachips / Potato Chips (PRO)", crop: "POTATO", ratio: 0.40, inputPerMonth: 10000, inputCostPer1k: 260, upkeepMonth: 240, defaultPrice: 2450, baseYieldHa: 41300, pro: true },
  { id: "cereal", name: "⭐ Gabonapehely / Cereal (PRO)", crop: "OAT", ratio: 0.45, inputPerMonth: 7200, inputCostPer1k: 1100, upkeepMonth: 260, defaultPrice: 4300, baseYieldHa: 5700, pro: true },
  { id: "cheese", name: "⭐ Sajt (Tejüzem) / Cheese (PRO)", crop: "MILK", ratio: 0.60, inputPerMonth: 10000, inputCostPer1k: 720, upkeepMonth: 220, defaultPrice: 2650, baseYieldHa: 12000, pro: true }
];

const IMPLEMENTS = [
  { name: "Eke 3.5m / Plow 3.5m (3-pt)", shopHp: 180, type: "3pt" },
  { name: "Kultivátor 6m / Cultivator 6m", shopHp: 240, type: "heavy" },
  { name: "Direktvető 6m / Direct Seeder 6m", shopHp: 220, type: "balanced" },
  { name: "Direktvető 9m / Direct Seeder 9m", shopHp: 320, type: "heavy" },
  { name: "Műtrágyaszóró / Spreader (3-pt)", shopHp: 110, type: "3pt" },
  { name: "Fűkasza kombináció / Mower Combo", shopHp: 190, type: "3pt" },
  { name: "Körbálázó / Round Baler", shopHp: 140, type: "balanced" },
  { name: "Hígtrágya tartálykocsi 18m³", shopHp: 260, type: "heavy" },
  { name: "Félpótkocsi 55,000L / Semi-Trailer", shopHp: 380, type: "semi" }
];

const CROPS = ["WHEAT", "BARLEY", "CANOLA", "SUNFLOWER", "SOYBEAN", "MAIZE", "POTATO", "SUGARBEET", "OAT", "GRASS"];

// Global CounterAPI namespace (starts from 0, shared across all users worldwide)
const COUNTER_NS = "berencsi7603-fs25-farmplanner-beta";
const VOTE_KEYS = ["xml", "chains", "livestock", "rotation"];

let state = {
  lang: localStorage.getItem("fp_lang") || "hu",
  proUnlocked: localStorage.getItem("fp_pro_preview") === "1",
  selectedRecipe: "flour_wheat",
  stockL: 30000,
  yieldBonus: 70,
  priceOverride: 920,
  tractorHp: 240,
  terrainMult: 1.0,
  fields: [
    { name: "Tábla #1", ha: 4.5, prev: "CANOLA", curr: "WHEAT" },
    { name: "Tábla #2", ha: 6.2, prev: "WHEAT", curr: "SOYBEAN" }
  ],
  xmlTractors: [],
  xmlFactories: [],
  votes: JSON.parse(localStorage.getItem("fp_global_votes_cache") || "null") || { xml: 0, chains: 0, livestock: 0, rotation: 0 }
};

function t(key) {
  return (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
}

function getTotalVotes() {
  return VOTE_KEYS.reduce((sum, k) => sum + (Number(state.votes[k]) || 0), 0);
}

async function fetchGlobalVotes() {
  try {
    const results = await Promise.all(
      VOTE_KEYS.map(async key => {
        const res = await fetch(`https://counterapi.com/api/${COUNTER_NS}/vote/${key}?readOnly=true`);
        if (!res.ok) return null;
        const data = await res.json();
        return { key, val: Number(data.value) || 0 };
      })
    );
    let updated = false;
    results.forEach(item => {
      if (item !== null) {
        state.votes[item.key] = item.val;
        updated = true;
      }
    });
    if (updated) {
      localStorage.setItem("fp_global_votes_cache", JSON.stringify(state.votes));
      renderVoteCounter();
    }
  } catch (e) {
    // Keep cached values if offline or blocked
  }
}

async function submitGlobalVote(choiceKey) {
  if (!VOTE_KEYS.includes(choiceKey)) return;
  try {
    const res = await fetch(`https://counterapi.com/api/${COUNTER_NS}/vote/${choiceKey}`);
    if (res.ok) {
      const data = await res.json();
      state.votes[choiceKey] = Number(data.value) || ((state.votes[choiceKey] || 0) + 1);
      localStorage.setItem("fp_global_votes_cache", JSON.stringify(state.votes));
      renderVoteCounter();
      return;
    }
  } catch (e) {
    // Fallback below
  }
  state.votes[choiceKey] = (state.votes[choiceKey] || 0) + 1;
  localStorage.setItem("fp_global_votes_cache", JSON.stringify(state.votes));
  renderVoteCounter();
}

function renderVoteCounter() {
  const total = getTotalVotes();

  const proBtn = document.getElementById("proBtn");
  if (proBtn) {
    proBtn.textContent = `${t("proBtn")} (${total})`;
  }

  let box = document.getElementById("voteCounterBox");
  if (!box) {
    const statusMsg = document.getElementById("proStatusMsg");
    if (!statusMsg) return;
    box = document.createElement("div");
    box.id = "voteCounterBox";
    Object.assign(box.style, {
      marginTop: "0.85rem",
      padding: "0.75rem",
      background: "#080b11",
      border: "1px solid #1e293b",
      borderRadius: "8px",
      fontSize: "0.8rem"
    });
    statusMsg.parentNode.insertBefore(box, statusMsg.nextSibling);
  }

  const items = [
    { key: "xml", label: t("voteOpt1"), count: state.votes.xml || 0 },
    { key: "chains", label: t("voteOpt2"), count: state.votes.chains || 0 },
    { key: "livestock", label: t("voteOpt3"), count: state.votes.livestock || 0 },
    { key: "rotation", label: t("voteOpt4"), count: state.votes.rotation || 0 }
  ];

  box.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.5rem;">
      <strong style="color:#4ade80;">🌐 ${t("voteCounterLabel")}</strong>
      <span style="background:rgba(74,222,128,0.15);color:#4ade80;padding:0.1rem 0.45rem;border-radius:4px;font-weight:700;">${total}</span>
    </div>
    ${items.map(it => {
      const pct = total > 0 ? Math.round((it.count / total) * 100) : 0;
      return `
        <div style="margin-bottom:0.4rem;">
          <div style="display:flex;justify-content:space-between;font-size:0.75rem;margin-bottom:0.15rem;">
            <span>${it.label}</span>
            <span style="color:#94a3b8;">${it.count} (${pct}%)</span>
          </div>
          <div style="height:6px;background:#1e293b;border-radius:99px;overflow:hidden;">
            <div style="height:100%;width:${pct}%;background:#4ade80;border-radius:99px;"></div>
          </div>
        </div>
      `;
    }).join("")}
  `;
}

function applyTranslations() {
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (key) el.textContent = t(key);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (key) el.placeholder = t(key);
  });

  const badge = document.getElementById("modeBadge");
  if (badge) {
    badge.textContent = state.proUnlocked ? t("proActiveBadge") : "BETA";
    badge.className = state.proUnlocked ? "badge badge-pro" : "badge";
  }

  const dropOverlay = document.getElementById("fpDropOverlay");
  if (dropOverlay) {
    dropOverlay.textContent = t("dropBanner");
  }

  renderVoteCounter();
}

function populateSelects() {
  const recipeSel = document.getElementById("recipeSelect");
  const prevVal = recipeSel.value || state.selectedRecipe;
  recipeSel.innerHTML = "";
  RECIPES.forEach(r => {
    if (r.pro && !state.proUnlocked) return;
    const opt = document.createElement("option");
    opt.value = r.id;
    opt.textContent = r.name;
    recipeSel.appendChild(opt);
  });
  if ([...recipeSel.options].some(o => o.value === prevVal)) {
    recipeSel.value = prevVal;
  } else {
    state.selectedRecipe = recipeSel.value;
  }

  const prevCropSel = document.getElementById("prevCrop");
  const currCropSel = document.getElementById("currCrop");
  prevCropSel.innerHTML = "";
  currCropSel.innerHTML = "";
  CROPS.forEach(c => {
    const o1 = document.createElement("option");
    o1.value = c;
    o1.textContent = c;
    prevCropSel.appendChild(o1);

    const o2 = document.createElement("option");
    o2.value = c;
    o2.textContent = c;
    currCropSel.appendChild(o2);
  });
  prevCropSel.value = "CANOLA";
  currCropSel.value = "WHEAT";
}

function calculateProduction() {
  const recipe = RECIPES.find(r => r.id === state.selectedRecipe) || RECIPES[0];
  const stockL = Math.max(0, parseFloat(document.getElementById("stockInput").value) || 0);
  const yieldBonus = Math.max(0, parseFloat(document.getElementById("yieldBonus").value) || 0);
  const sellPrice = Math.max(0, parseFloat(document.getElementById("priceOverride").value) || recipe.defaultPrice);

  state.stockL = stockL;
  state.yieldBonus = yieldBonus;
  state.priceOverride = sellPrice;

  const inputNeededFor1kOut = 1000 / recipe.ratio;
  const rawCostFor1kOut = (inputNeededFor1kOut / 1000) * recipe.inputCostPer1k;
  const monthlyOutK = (recipe.inputPerMonth * recipe.ratio) / 1000;
  const upkeepPer1kOut = monthlyOutK > 0 ? recipe.upkeepMonth / monthlyOutK : 0;
  const netProfit1k = sellPrice - rawCostFor1kOut - upkeepPer1kOut;
  const marginPct = sellPrice > 0 ? (netProfit1k / sellPrice) * 100 : 0;

  const monthsLeft = recipe.inputPerMonth > 0 ? stockL / recipe.inputPerMonth : 0;
  const hoursLeft = monthsLeft * 24;

  const annualInputNeeded = recipe.inputPerMonth * 12;
  const effectiveYieldPerHa = recipe.baseYieldHa * (1 + yieldBonus / 100);
  const reqHa = effectiveYieldPerHa > 0 ? annualInputNeeded / effectiveYieldPerHa : 0;

  const profitEl = document.getElementById("netProfitVal");
  profitEl.textContent = `${netProfit1k >= 0 ? "+" : ""}${Math.round(netProfit1k)} €`;
  profitEl.style.color = netProfit1k >= 0 ? "var(--accent)" : "var(--danger)";

  document.getElementById("marginVal").textContent = `${marginPct.toFixed(1)}%`;
  document.getElementById("supplyDurationVal").textContent = `${monthsLeft.toFixed(1)} ${t("monthsUnit")} (${Math.round(hoursLeft)} ${t("hoursUnit")})`;
  document.getElementById("reqHaVal").textContent = `${reqHa.toFixed(1)} ha`;
}

function calculateTractorMatch() {
  const hp = Math.max(20, parseFloat(document.getElementById("tractorHp").value) || 200);
  const terrain = parseFloat(document.getElementById("terrainSelect").value) || 1.0;
  state.tractorHp = hp;
  state.terrainMult = terrain;

  const list = document.getElementById("matchList");
  list.innerHTML = "";

  let recommendedProfile = t("profBalanced");
  if (hp >= 440) recommendedProfile = t("profSemi");
  else if (hp >= 260) recommendedProfile = t("profHeavy");
  else if (hp <= 170) recommendedProfile = t("profAgile");

  IMPLEMENTS.forEach(imp => {
    const idealHp = Math.round(imp.shopHp * 1.25 * terrain);
    const minHp = Math.round(imp.shopHp * 1.12 * terrain);

    let statusClass = "ok";
    let statusText = t("fitIdeal");
    if (imp.type === "semi" && hp < 440) {
      statusClass = hp >= minHp ? "warn" : "bad";
      statusText = hp >= minHp ? `${t("fitTight")} (<440 LE)` : t("fitWeak");
    } else if (hp < minHp) {
      statusClass = "bad";
      statusText = t("fitWeak");
    } else if (hp < idealHp) {
      statusClass = "warn";
      statusText = t("fitTight");
    }

    const row = document.createElement("div");
    row.className = "match-item";
    row.innerHTML = `
      <div>
        <strong>${imp.name}</strong>
        <div class="muted" style="font-size:0.75rem;">Bolt: ${imp.shopHp} LE | Reális igény: ${idealHp} LE</div>
      </div>
      <span class="tag ${statusClass}">${statusText}</span>
    `;
    list.appendChild(row);
  });

  document.getElementById("matchProfileNote").textContent = `${t("matchProfileNote")}${recommendedProfile}`;
}

function getRotationEval(prev, curr) {
  if (!prev || !curr || prev === "NONE" || curr === "NONE") {
    return { cls: "warn", label: t("rotNeutral") };
  }
  if (prev === curr) {
    return { cls: "bad", label: t("rotMono") };
  }
  return { cls: "ok", label: t("rotGood") };
}

function renderFields() {
  const list = document.getElementById("fieldsList");
  list.innerHTML = "";
  let totalHa = 0;

  state.fields.forEach((f, idx) => {
    totalHa += f.ha;
    const rot = getRotationEval(f.prev, f.curr);
    const row = document.createElement("div");
    row.className = "field-item";
    row.innerHTML = `
      <div>
        <strong>${f.name}</strong> (${f.ha.toFixed(2)} ha)
        <div class="muted" style="font-size:0.75rem;">${f.prev} → ${f.curr}</div>
      </div>
      <div style="display:flex;align-items:center;gap:0.4rem;">
        <span class="tag ${rot.cls}">${rot.label}</span>
        <button class="btn-del" data-idx="${idx}" title="Törlés">✕</button>
      </div>
    `;
    list.appendChild(row);
  });

  document.getElementById("totalHaBadge").textContent = `${totalHa.toFixed(1)} ha`;

  list.querySelectorAll(".btn-del").forEach(btn => {
    btn.addEventListener("click", () => {
      const i = parseInt(btn.getAttribute("data-idx"), 10);
      state.fields.splice(i, 1);
      renderFields();
    });
  });
}

function renderXmlBadges() {
  const box = document.getElementById("xmlSummaryBadges");
  box.innerHTML = "";
  if (state.xmlFactories.length > 0) {
    state.xmlFactories.forEach(fac => {
      const b = document.createElement("span");
      b.className = "tag ok";
      b.textContent = `🏭 ${fac}`;
      box.appendChild(b);
    });
  }
}

function updateCustomTractorSelect() {
  const wrap = document.getElementById("customTractorWrap");
  const sel = document.getElementById("customTractorSelect");
  if (state.xmlTractors.length === 0) {
    wrap.style.display = "none";
    return;
  }
  wrap.style.display = "block";
  sel.innerHTML = `<option value="">${t("optManualHp")}</option>`;
  state.xmlTractors.forEach((tr, idx) => {
    const opt = document.createElement("option");
    opt.value = String(idx);
    opt.textContent = `[SAJÁT] ${tr.name} (${tr.hp} LE)`;
    sel.appendChild(opt);
  });
}

function matchBestRecipeForFillType(fillType) {
  const ft = (fillType || "").toUpperCase();
  if (ft.includes("WHEAT") || ft.includes("BARLEY") || ft.includes("OAT") || ft.includes("SORGHUM")) return "flour_wheat";
  if (ft.includes("FLOUR")) return "bread";
  if (ft.includes("CANOLA")) return "canola_oil";
  if (ft.includes("SUNFLOWER")) return "sunflower_oil";
  if (ft.includes("SUGARBEET")) return "sugar_beet";
  if (ft.includes("WOOL") || ft.includes("COTTON")) return "fabric_wool";
  if (ft.includes("WOOD")) return "planks";
  if (ft.includes("POTATO") && state.proUnlocked) return "potato_chips";
  if (ft.includes("MILK") && state.proUnlocked) return "cheese";
  return null;
}

function handleJsonContent(jsonText) {
  try {
    const loaded = JSON.parse(jsonText);
    if (loaded && Array.isArray(loaded.fields)) {
      const savedVotes = state.votes;
      state = { ...state, ...loaded, votes: savedVotes };
      populateSelects();
      document.getElementById("stockInput").value = state.stockL;
      document.getElementById("yieldBonus").value = state.yieldBonus;
      document.getElementById("priceOverride").value = state.priceOverride;
      document.getElementById("tractorHp").value = state.tractorHp;
      calculateProduction();
      calculateTractorMatch();
      renderFields();
      renderXmlBadges();
      updateCustomTractorSelect();
    }
  } catch (err) {
    alert("Hibás JSON fájl.");
  }
}

function handleXmlContent(xmlText, fileName) {
  const parser = new DOMParser();
  const doc = parser.parseFromString(xmlText, "application/xml");
  if (doc.querySelector("parsererror")) {
    alert("Érvénytelen XML fájl / Invalid XML file.");
    return;
  }

  let summaryParts = [];

  const exportRoot = doc.querySelector("farmPlannerExport");
  if (exportRoot) {
    const newFields = [];
    doc.querySelectorAll("farmPlannerExport > fields > field").forEach(fNode => {
      const id = fNode.getAttribute("id") || "?";
      const ha = parseFloat(fNode.getAttribute("areaHa")) || 0;
      const crop = (fNode.getAttribute("crop") || "NONE").toUpperCase();
      if (ha > 0) {
        newFields.push({
          name: `Tábla #${id}`,
          ha: ha,
          prev: "NONE",
          curr: crop
        });
      }
    });
    if (newFields.length > 0) {
      state.fields = state.proUnlocked ? newFields : newFields.slice(0, 6);
      renderFields();
      summaryParts.push(`${newFields.length} tábla`);
    }

    const factories = [];
    let bestStock = null;
    let bestRecipeId = null;

    doc.querySelectorAll("farmPlannerExport > productions > production").forEach(pNode => {
      const pName = pNode.getAttribute("name") || "Gyár";
      let storageDetails = [];
      pNode.querySelectorAll("storage").forEach(sNode => {
        const ft = sNode.getAttribute("fillType") || "";
        const amt = Math.round(parseFloat(sNode.getAttribute("amount")) || 0);
        if (amt > 0) {
          storageDetails.push(`${ft}: ${amt}L`);
          const matchedRecipe = matchBestRecipeForFillType(ft);
          if (matchedRecipe && (bestStock === null || amt > bestStock)) {
            bestStock = amt;
            bestRecipeId = matchedRecipe;
          }
        }
      });
      factories.push(storageDetails.length > 0 ? `${pName} (${storageDetails.slice(0, 2).join(", ")})` : pName);
    });

    if (factories.length > 0) {
      state.xmlFactories = factories;
      renderXmlBadges();
      summaryParts.push(`${factories.length} üzem`);
    }

    if (bestRecipeId && bestStock !== null) {
      state.selectedRecipe = bestRecipeId;
      const recipeObj = RECIPES.find(r => r.id === bestRecipeId);
      document.getElementById("recipeSelect").value = bestRecipeId;
      document.getElementById("stockInput").value = bestStock;
      if (recipeObj) {
        document.getElementById("priceOverride").value = recipeObj.defaultPrice;
      }
      calculateProduction();
    }

    const tractors = [];
    doc.querySelectorAll("farmPlannerExport > vehicles > vehicle").forEach(vNode => {
      const vName = vNode.getAttribute("name") || "Jármű";
      const hp = parseInt(vNode.getAttribute("hp"), 10) || 0;
      if (hp > 0) {
        tractors.push({ name: vName, hp: hp });
      }
    });

    if (tractors.length > 0) {
      state.xmlTractors = tractors;
      updateCustomTractorSelect();
      const strongest = tractors.reduce((a, b) => (b.hp > a.hp ? b : a), tractors[0]);
      document.getElementById("tractorHp").value = strongest.hp;
      calculateTractorMatch();
      summaryParts.push(`${tractors.length} jármű`);
    }

    alert(`${t("xmlLoadedMsg")}${fileName} (${summaryParts.join(", ")})`);
    return;
  }

  const farmlands = doc.querySelectorAll("farmlands > farmland");
  if (farmlands.length > 0) {
    const owned = [];
    farmlands.forEach(fl => {
      const farmId = fl.getAttribute("farmId");
      const id = fl.getAttribute("id");
      const area = parseFloat(fl.getAttribute("areaInHa") || fl.getAttribute("area") || "0");
      if (farmId && farmId !== "0" && area > 0) {
        owned.push({ name: `Farmland #${id}`, ha: area, prev: "NONE", curr: "WHEAT" });
      }
    });
    if (owned.length > 0) {
      state.fields = state.proUnlocked ? owned : owned.slice(0, 6);
      renderFields();
      summaryParts.push(`${owned.length} földterület`);
    }
  }

  const placeables = doc.querySelectorAll("placeables > placeable");
  if (placeables.length > 0) {
    const facs = [];
    placeables.forEach(pl => {
      const farmId = pl.getAttribute("farmId");
      const prodNode = pl.querySelector("productionPoint");
      if (farmId && farmId !== "0" && prodNode) {
        const fn = (pl.getAttribute("filename") || "").split("/").pop().replace(".xml", "");
        facs.push(fn || "Production");
      }
    });
    if (facs.length > 0) {
      state.xmlFactories = facs;
      renderXmlBadges();
      summaryParts.push(`${facs.length} gyár`);
    }
  }

  const vehicles = doc.querySelectorAll("vehicles > vehicle");
  if (vehicles.length > 0) {
    const vList = [];
    vehicles.forEach(vh => {
      const farmId = vh.getAttribute("farmId");
      const fn = (vh.getAttribute("filename") || "").split("/").pop().replace(".xml", "");
      if (farmId && farmId !== "0" && fn) {
        vList.push({ name: fn, hp: 220 });
      }
    });
    if (vList.length > 0) {
      state.xmlTractors = vList;
      updateCustomTractorSelect();
      summaryParts.push(`${vList.length} jármű`);
    }
  }

  alert(`${t("xmlLoadedMsg")}${fileName}${summaryParts.length ? " (" + summaryParts.join(", ") + ")" : ""}`);
}

function processDroppedOrSelectedFile(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = ev => {
    const content = ev.target.result;
    if (file.name.toLowerCase().endsWith(".json")) {
      handleJsonContent(content);
    } else {
      handleXmlContent(content, file.name);
    }
  };
  reader.readAsText(file);
}

function setupGlobalDragAndDrop() {
  let overlay = document.getElementById("fpDropOverlay");
  if (!overlay) {
    overlay = document.createElement("div");
    overlay.id = "fpDropOverlay";
    overlay.textContent = t("dropBanner");
    Object.assign(overlay.style, {
      position: "fixed",
      inset: "0",
      background: "rgba(5, 7, 10, 0.92)",
      border: "3px dashed #4ade80",
      color: "#4ade80",
      display: "none",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "1.2rem",
      fontWeight: "700",
      zIndex: "9999",
      pointerEvents: "none"
    });
    document.body.appendChild(overlay);
  }

  let dragCounter = 0;

  window.addEventListener("dragenter", e => {
    e.preventDefault();
    e.stopPropagation();
    dragCounter++;
    overlay.style.display = "flex";
  });

  window.addEventListener("dragover", e => {
    e.preventDefault();
    e.stopPropagation();
  });

  window.addEventListener("dragleave", e => {
    e.preventDefault();
    e.stopPropagation();
    dragCounter--;
    if (dragCounter <= 0) {
      dragCounter = 0;
      overlay.style.display = "none";
    }
  });

  window.addEventListener("drop", e => {
    e.preventDefault();
    e.stopPropagation();
    dragCounter = 0;
    overlay.style.display = "none";
    if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processDroppedOrSelectedFile(e.dataTransfer.files[0]);
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  setupGlobalDragAndDrop();

  const langSelect = document.getElementById("langSelect");
  langSelect.value = state.lang;
  langSelect.addEventListener("change", () => {
    state.lang = langSelect.value;
    localStorage.setItem("fp_lang", state.lang);
    applyTranslations();
    populateSelects();
    calculateProduction();
    calculateTractorMatch();
    renderFields();
    updateCustomTractorSelect();
  });

  applyTranslations();
  populateSelects();
  fetchGlobalVotes();

  const recipeSelect = document.getElementById("recipeSelect");
  recipeSelect.addEventListener("change", () => {
    state.selectedRecipe = recipeSelect.value;
    const rec = RECIPES.find(r => r.id === state.selectedRecipe);
    if (rec) {
      document.getElementById("priceOverride").value = rec.defaultPrice;
    }
    calculateProduction();
  });

  ["stockInput", "yieldBonus", "priceOverride"].forEach(id => {
    document.getElementById(id).addEventListener("input", calculateProduction);
  });

  ["tractorHp", "terrainSelect"].forEach(id => {
    document.getElementById(id).addEventListener("input", calculateTractorMatch);
    document.getElementById(id).addEventListener("change", calculateTractorMatch);
  });

  document.getElementById("customTractorSelect").addEventListener("change", e => {
    const idx = e.target.value;
    if (idx !== "" && state.xmlTractors[idx]) {
      document.getElementById("tractorHp").value = state.xmlTractors[idx].hp;
      calculateTractorMatch();
    }
  });

  document.getElementById("addFieldBtn").addEventListener("click", () => {
    if (!state.proUnlocked && state.fields.length >= 3) {
      alert(t("proLimitAlert"));
      return;
    }
    const name = document.getElementById("fieldName").value.trim() || `Tábla #${state.fields.length + 1}`;
    const ha = Math.max(0.1, parseFloat(document.getElementById("fieldHa").value) || 1.0);
    const prev = document.getElementById("prevCrop").value;
    const curr = document.getElementById("currCrop").value;
    state.fields.push({ name, ha, prev, curr });
    document.getElementById("fieldName").value = "";
    renderFields();
  });

  const xmlBtn = document.getElementById("xmlImportBtn");
  const xmlInput = document.getElementById("xmlFileInput");
  xmlBtn.addEventListener("click", () => xmlInput.click());
  xmlInput.addEventListener("change", e => {
    const file = e.target.files[0];
    if (!file) return;
    processDroppedOrSelectedFile(file);
    xmlInput.value = "";
  });

  document.getElementById("exportBtn").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "FS25_FarmPlanner_Backup.json";
    a.click();
  });

  const importInput = document.getElementById("importFileInput");
  document.getElementById("importBtn").addEventListener("click", () => importInput.click());
  importInput.addEventListener("change", e => {
    const file = e.target.files[0];
    if (!file) return;
    processDroppedOrSelectedFile(file);
    importInput.value = "";
  });

  const proModal = document.getElementById("proModal");
  document.getElementById("proBtn").addEventListener("click", () => {
    fetchGlobalVotes();
    renderVoteCounter();
    proModal.classList.remove("hidden");
  });
  document.getElementById("closeProModal").addEventListener("click", () => {
    proModal.classList.add("hidden");
  });
  document.getElementById("unlockProBtn").addEventListener("click", async () => {
    const choice = document.getElementById("proVoteSelect").value || "xml";
    const btn = document.getElementById("unlockProBtn");
    btn.disabled = true;

    if (!localStorage.getItem("fp_global_voted_v1")) {
      await submitGlobalVote(choice);
      localStorage.setItem("fp_global_voted_v1", "1");
    } else {
      await fetchGlobalVotes();
    }

    state.proUnlocked = true;
    localStorage.setItem("fp_pro_preview", "1");
    applyTranslations();
    populateSelects();
    calculateProduction();
    renderVoteCounter();

    btn.disabled = false;
    const msg = document.getElementById("proStatusMsg");
    msg.textContent = t("proUnlockedMsg");
    msg.style.color = "var(--accent)";
  });

  calculateProduction();
  calculateTractorMatch();
  renderFields();
});
