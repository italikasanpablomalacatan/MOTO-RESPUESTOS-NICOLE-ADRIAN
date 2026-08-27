const WHATSAPP_NUMBER = "50236500543";

const catalog = {
  "ITALIKA": {
    color: "#d71920",
    models: [
      ["D125", "Motoneta"], ["D150", "Motoneta"], ["DS150", "Motoneta"], ["WS150", "Motoneta"], ["W150", "Motoneta"], ["BIT150", "Motoneta"],
      ["AT110", "Trabajo"], ["GTK125", "Trabajo"], ["GTK-X", "Trabajo"], ["TITAN", "Trabajo"],
      ["125Z", "Línea Z"], ["150Z", "Línea Z"], ["200Z", "Línea Z"], ["250Z", "Línea Z"], ["280Z", "Línea Z"],
      ["DM125", "Doble propósito"], ["DM150", "Doble propósito"], ["DM250", "Doble propósito"], ["DM250X", "Doble propósito"], ["DM300", "Doble propósito"],
      ["ATV150", "Cuatrimoto"], ["ATV180", "Cuatrimoto"], ["ATV200", "Cuatrimoto"], ["ATV250", "Cuatrimoto"],
      ["RT250", "Deportiva"], ["VORT-X250", "Deportiva"], ["BLACKBIRD", "Neoclásica"]
    ]
  },
  "HONDA": {
    color: "#e40521",
    models: [
      ["CB 125F TWISTER", "Sport"], ["X-BLADE 160", "Sport"], ["HORNET 160", "Sport"], ["CB 190R 2.0", "Sport"], ["CB 300 F TWISTER", "Sport"],
      ["DIO 110", "Scooter"], ["ACTIVA 125", "Scooter"], ["ACTIVA 125 FI", "Scooter"], ["ELITE 125", "Scooter"],
      ["WAVE 110 CAST", "Semiautomática"], ["NAVI 110", "Play"],
      ["CB100", "Trabajo"], ["CGL 125", "Trabajo"], ["CGL 125 CAST", "Trabajo"], ["CBF150S", "Trabajo"],
      ["CGL 125 TP", "Doble propósito"], ["CGL 125 CAST TP", "Doble propósito"], ["XR 150L", "Doble propósito"], ["XR 190L", "Doble propósito"], ["XR 190 CT", "Doble propósito"], ["XRE 300", "Doble propósito"], ["NX 190", "Adventure Sport"],
      ["SHADOW 150", "Chopper"], ["V-MEN 125", "Chopper"],
      ["CRF 50F", "Motocross"], ["CRF 110F", "Motocross"], ["CRF 125F", "Motocross"], ["CRF 250F", "Motocross"], ["CRF 300 RALLY", "Enduro"],
      ["CB350 H'NESS", "Alta cilindrada"], ["NX 500", "Alta cilindrada"], ["X-ADV 750", "Alta cilindrada"], ["CB 750 HORNET", "Alta cilindrada"], ["XL750 TRANSALP", "Alta cilindrada"], ["AFRICA TWIN 1100", "Alta cilindrada"], ["AFRICA TWIN ADVENTURE SPORT", "Alta cilindrada"],
      ["TRX 250 RECON TE", "ATV"], ["TRX 420 RANCHER FE", "ATV"], ["TRX 520 FOREMAN", "ATV"], ["TRX 680 FA", "ATV"]
    ]
  },
  "SUZUKI": {
    color: "#135aa5",
    models: [
      ["AVENIS125", "Motoneta"], ["BURGMAN125", "Motoneta"], ["BURGMAN125 FI", "Motoneta"],
      ["AX4", "Trabajo"], ["AX100", "Trabajo"],
      ["GN125F", "Sport"], ["GSX125", "Sport"], ["EN125", "Sport"],
      ["GIXXER DF155", "Gixxer"], ["GIXXER SF155", "Gixxer"], ["GIXXER DF250", "Gixxer"], ["GIXXER SF250", "Gixxer"],
      ["DR150", "Doble propósito"], ["DR200", "Doble propósito"], ["DR650", "Doble propósito"],
      ["DR-Z50", "Motocross"], ["DR-Z125", "Motocross"], ["INTRUDER150", "Cruiser"],
      ["V-STROM 250", "Adventure"], ["V-STROM 650", "Adventure"], ["V-STROM 800", "Adventure"], ["V-STROM 1050", "Adventure"],
      ["KATANA", "Alta cilindrada"], ["HAYABUSA", "Alta cilindrada"],
      ["QUADSPORT Z90", "ATV"], ["KINGQUAD 400", "ATV"], ["KINGQUAD 500", "ATV"], ["KINGQUAD 750", "ATV"]
    ]
  },
  "MOVESA": {
    color: "#ef6c00",
    models: [
      ["WOLF 150", "Sport"], ["SHARK 150", "Todo terreno"], ["ENZZO 180RS", "Sport"], ["OREX 250", "Sport"], ["FX 150", "Sport"], ["ZR 200", "Sport"], ["ZETONA RS 200", "Sport"], ["RX200", "Sport"], ["RACER HAOJIN 125", "Sport"],
      ["MONTANA 150", "Todo terreno"], ["LX 200", "Todo terreno"], ["BROZZ 200", "Todo terreno"], ["TORINO 300", "Touring"], ["TEKEEN 300", "Touring"],
      ["CORSARIO 125", "Chopper"], ["CORSARIO 150R", "Chopper"], ["CRUSIER 250K", "Chopper"],
      ["STORM 150", "Pasola"], ["TYPHON 150", "Pasola"], ["NAVE 125", "Pasola"], ["NAVE 175", "Pasola"],
      ["PHANTOM 110", "Semiautomática"], ["XPLORER 125", "Semiautomática"],
      ["BENELLI TNT 135", "Super Sport"], ["BENELLI TNT150", "Super Sport"], ["BENELLI 180S", "Super Sport"],
      ["FOX 125", "Cuatrimoto"], ["ATV FOX 200", "Cuatrimoto"], ["ATV FUTURE 200", "Cuatrimoto"], ["ATV TANK 250", "Cuatrimoto"], ["ATV LINHAI 500", "Cuatrimoto"],
      ["FORZZA 200", "Tres ruedas"], ["FORZZA 250R", "Tres ruedas"], ["FORZZA 300", "Tres ruedas"]
    ]
  },
  "FREEDOM": {
    color: "#f4c300",
    models: [
      ["CR1 150", "Sport"], ["CR3 200", "Sport"], ["CR4 250", "Sport"], ["CR5 250", "Sport"], ["SWITCH 150", "Sport"], ["SPITZER 250", "Sport"], ["SPITZER GP 250", "Sport"],
      ["FIRE 125 TT", "Scrambler"], ["FIRE 150", "Scrambler"], ["FIRE 150 TT", "Scrambler"], ["FIRE 210", "Scrambler"], ["FIRE 210 TT", "Scrambler"], ["FXR 150", "Scrambler"], ["FXR 200", "Scrambler"], ["TANK 250", "Scrambler"], ["AVATAR LX 200", "Doble propósito"],
      ["KLIK 110", "Crossover"], ["KLIK 150", "Crossover"],
      ["TRIP 110", "Motoneta"], ["TRIP SE 110", "Motoneta"], ["TRIP 125R", "Motoneta"], ["SPACE 125", "Motoneta"], ["NEW SPACE 125", "Motoneta"], ["F15 125", "Motoneta"], ["SUPER LIFE 125", "Motoneta"], ["SUPER LIFE R 150", "Motoneta"], ["SWEET 125", "Motoneta"],
      ["BÚFALO 250", "Motocargo"], ["MONGOOSE 90S", "ATV"]
    ]
  },
  "GRUPO UMA": {
    color: "#006f45",
    models: [
      ["BOXER 100", "Bajaj Boxer"], ["BOXER 150", "Bajaj Boxer"], ["BOXER 150X", "Bajaj Boxer"],
      ["CT100", "Bajaj CT"], ["CT125", "Bajaj CT"],
      ["DISCOVER 125 5G", "Bajaj Discover"], ["DISCOVER 125 ST", "Bajaj Discover"],
      ["PULSAR NS 125", "Bajaj Pulsar"], ["PULSAR 150 NEÓN", "Bajaj Pulsar"], ["PULSAR 150 TD", "Bajaj Pulsar"], ["PULSAR N160", "Bajaj Pulsar"], ["PULSAR NS160 UG", "Bajaj Pulsar"], ["PULSAR 180", "Bajaj Pulsar"], ["PULSAR NS200 UG", "Bajaj Pulsar"], ["PULSAR N250", "Bajaj Pulsar"], ["PULSAR NS400Z", "Bajaj Pulsar"],
      ["DOMINAR 250", "Bajaj Dominar"], ["DOMINAR 400", "Bajaj Dominar"],
      ["TORITO", "Vehículo comercial"], ["TORITON", "Vehículo comercial"], ["QUTE", "Vehículo comercial"]
    ]
  }
};

const partsCatalog = {
  "Motor": [
    "Pistón", "Anillos de pistón", "Cilindro", "Kit de cilindro", "Culata", "Empaque de culata", "Juego de empaques de motor", "Válvula de admisión", "Válvula de escape", "Sellos de válvula", "Balancines", "Árbol de levas", "Cadena de tiempo", "Tensor de cadena de tiempo", "Cigüeñal", "Biela", "Cojinetes de motor", "Bomba de aceite", "Filtro centrífugo", "Tapadera de clutch", "Tapa de magneto", "Motor completo"
  ],
  "Clutch y transmisión": [
    "Discos de clutch", "Separadores de clutch", "Canasta de clutch", "Centro de clutch", "Resortes de clutch", "Cable de clutch", "Caja de cambios", "Eje de cambios", "Pedal de cambios", "Eje de arranque", "Pedal de arranque", "Piñón delantero", "Sprocket trasero", "Cadena de transmisión", "Kit de arrastre", "Tensor de cadena"
  ],
  "Combustible y admisión": [
    "Carburador", "Kit de reparación de carburador", "Inyector", "Cuerpo de aceleración", "Bomba de gasolina", "Llave de gasolina", "Flote de gasolina", "Filtro de gasolina", "Filtro de aire", "Caja de filtro de aire", "Tobera de carburador", "Manguera de gasolina", "Cable de acelerador", "Tanque de gasolina", "Tapón de tanque"
  ],
  "Sistema eléctrico": [
    "Batería", "Bujía", "Capuchón de bujía", "Bobina de alta", "CDI", "ECU", "Estator", "Magneto", "Regulador de voltaje", "Rectificador", "Motor de arranque", "Selenoide de arranque", "Relay de arranque", "Arnés eléctrico", "Switch de encendido", "Switch de luces", "Switch de freno", "Flasher de pidevías", "Sensor de velocidades", "Claxon"
  ],
  "Luces y tablero": [
    "Farol delantero", "Bombilla de farol", "Luz LED delantera", "Stop trasero", "Pidevías delantero derecho", "Pidevías delantero izquierdo", "Pidevías trasero derecho", "Pidevías trasero izquierdo", "Luz de placa", "Tablero completo", "Cable de velocímetro", "Sensor de velocímetro", "Medidor de gasolina"
  ],
  "Frenos": [
    "Pastillas de freno delanteras", "Pastillas de freno traseras", "Fricciones de freno delanteras", "Fricciones de freno traseras", "Disco de freno", "Cáliper de freno", "Bomba de freno", "Manguera de freno", "Cable de freno delantero", "Cable de freno trasero", "Manecilla de freno", "Pedal de freno", "Tambor de freno"
  ],
  "Suspensión y dirección": [
    "Barra telescópica derecha", "Barra telescópica izquierda", "Retenedores de barras", "Aceite de suspensión", "Monoshock", "Amortiguador trasero", "Bujes de muleta", "Muleta trasera", "Cojinete de dirección", "Cuna de dirección", "Poste de dirección", "Timón", "Manecilla de clutch", "Puños de timón", "Contrapesos de timón"
  ],
  "Ruedas y llantas": [
    "Llanta delantera", "Llanta trasera", "Tubo delantero", "Tubo trasero", "Aro delantero", "Aro trasero", "Rayos delanteros", "Rayos traseros", "Maza delantera", "Maza trasera", "Cojinetes de rueda", "Eje de rueda delantera", "Eje de rueda trasera", "Espaciadores de rueda", "Válvula de llanta"
  ],
  "Carrocería y exterior": [
    "Lodera delantera", "Lodera trasera", "Carenaje frontal", "Carenaje lateral derecho", "Carenaje lateral izquierdo", "Tapadera lateral derecha", "Tapadera lateral izquierda", "Cola trasera", "Parrilla", "Protector de motor", "Defensa", "Portaplaca", "Calcomanías", "Retrovisor derecho", "Retrovisor izquierdo", "Asiento completo", "Forro de asiento"
  ],
  "Escape y soporte": [
    "Escape completo", "Mofle", "Protector de escape", "Empaque de escape", "Estribo delantero derecho", "Estribo delantero izquierdo", "Estribo trasero", "Pata lateral", "Pata central", "Resorte de pata lateral", "Cargador de motor", "Tornillería de motor"
  ],
  "Servicio y consumibles": [
    "Aceite de motor", "Filtro de aceite", "Líquido de frenos", "Refrigerante", "Grasa para cadena", "Limpiador de carburador", "Bombilla", "Fusible", "O-ring", "Retenedores", "Juego de cables", "Kit de servicio menor", "Kit de servicio mayor"
  ],
  "ATV y carga": [
    "Terminal de dirección ATV", "Rótula ATV", "Brazo de suspensión ATV", "Eje trasero ATV", "Masa ATV", "Cadena ATV", "Piñón ATV", "Sprocket ATV", "Amortiguador ATV", "Parrilla ATV", "Palangana de carga", "Resorte de palangana", "Eje de motocarro", "Diferencial", "Cable de retroceso"
  ]
};



const storeIdentities = [
  {
    name: "Moto Repuestos Adrian",
    logo: "images/logos/moto-repuestos-adrian.png",
    alt: "Logo de Moto Repuestos Adrian"
  },
  {
    name: "Moto Repuestos Nicole",
    logo: "images/logos/moto-repuestos-nicole.png",
    alt: "Logo de Moto Repuestos Nicole"
  }
];

const categoryIcons = {
  "Motor": "⚙️",
  "Clutch y transmisión": "⛓️",
  "Combustible y admisión": "⛽",
  "Sistema eléctrico": "🔋",
  "Luces y tablero": "💡",
  "Frenos": "🛑",
  "Suspensión y dirección": "🧭",
  "Ruedas y llantas": "🛞",
  "Carrocería y exterior": "🧩",
  "Escape y soporte": "💨",
  "Servicio y consumibles": "🧴",
  "ATV y carga": "🚜"
};

// Fotos reales de referencia para las piezas que todavía no tienen una foto específica.
// Al agregar una foto exacta en part-images.js, esa imagen siempre tiene prioridad.
const categoryReferenceImages = {
  "Motor": "images/repuestos/pisto-n.jpg",
  "Clutch y transmisión": "images/repuestos/discos-de-clutch.jpg",
  "Combustible y admisión": "images/repuestos/cilindro.jpg",
  "Sistema eléctrico": "images/repuestos/eje-de-arranque.jpg",
  "Luces y tablero": "images/repuestos/eje-de-arranque.jpg",
  "Frenos": "images/repuestos/discos-de-clutch.jpg",
  "Suspensión y dirección": "images/repuestos/a-rbol-de-levas.jpg",
  "Ruedas y llantas": "images/repuestos/eje-de-arranque.jpg",
  "Carrocería y exterior": "images/repuestos/cilindro.jpg",
  "Escape y soporte": "images/repuestos/centro-de-clutch.jpg",
  "Servicio y consumibles": "images/repuestos/pisto-n.jpg",
  "ATV y carga": "images/repuestos/eje-de-arranque.jpg"
};

const visualGuideParts = [
  "Pistón",
  "Carburador",
  "Discos de clutch",
  "Cadena de transmisión",
  "Pastillas de freno delanteras",
  "Batería",
  "Bujía",
  "Farol delantero",
  "Amortiguador trasero",
  "Llanta delantera",
  "Escape completo",
  "Asiento completo"
];

const synonymMap = {
  "balatas": "pastillas de freno",
  "foco": "bombilla farol",
  "espejo": "retrovisor",
  "plastico": "carenaje tapadera lateral",
  "plastico lateral": "tapadera lateral",
  "cadena moto": "cadena de transmisión",
  "shock": "amortiguador",
  "muelle": "resorte",
  "llave contacto": "switch de encendido",
  "bobina": "bobina de alta",
  "tubo": "tubo llanta",
  "neumatico": "llanta",
  "neumático": "llanta"
};

const helmetCatalog = Array.isArray(window.HELMET_CATALOG) ? window.HELMET_CATALOG : [];
const oilCatalog = Array.isArray(window.OIL_CATALOG) ? window.OIL_CATALOG : [];
const accessoryCatalog = Array.isArray(window.ACCESSORY_CATALOG) ? window.ACCESSORY_CATALOG : [];

const CUSTOM_BRAND_VALUE = "__custom_brand__";
const CUSTOM_MODEL_VALUE = "__custom_model__";
const CUSTOM_BRANDS_STORAGE_KEY = "motoRepuestosCustomBrands";
const CUSTOM_MODELS_STORAGE_KEY = "motoRepuestosCustomModels";
let customBrandCatalog = {};
let customModelsByBrand = {};

const appState = {
  view: "inicio",
  bike: loadJSON("motoRepuestosBike", { brand: "", model: "", year: "" }),
  quote: loadJSON("motoRepuestosQuote", []),
  parts: { search: "", category: "Todos", sort: "name", page: 1, pageSize: 12 },
  oil: { search: "", type: "Todos", sort: "default" },
  helmet: { search: "", brand: "Todas", sort: "default" },
  accessory: { search: "", category: "Todas", sort: "default" }
};

const dom = {
  storeBrand: document.getElementById("storeBrand"),
  storeLogo: document.getElementById("storeLogo"),
  storeName: document.getElementById("storeName"),
  heroIdentityCard: document.getElementById("heroIdentityCard"),
  heroStoreLogo: document.getElementById("heroStoreLogo"),
  heroStoreName: document.getElementById("heroStoreName"),
  bikeChip: document.getElementById("bikeChip"),
  bikeChipText: document.getElementById("bikeChipText"),
  heroBikeButton: document.getElementById("heroBikeButton"),
  garageBrand: document.getElementById("garageBrand"),
  garageModel: document.getElementById("garageModel"),
  garageYear: document.getElementById("garageYear"),
  garageCustomBrandPanel: document.getElementById("garageCustomBrandPanel"),
  garageCustomBrandName: document.getElementById("garageCustomBrandName"),
  garageAddCustomBrandButton: document.getElementById("garageAddCustomBrandButton"),
  garageCustomModelPanel: document.getElementById("garageCustomModelPanel"),
  garageCustomModelName: document.getElementById("garageCustomModelName"),
  saveBikeButton: document.getElementById("saveBikeButton"),
  savedBikeBanner: document.getElementById("savedBikeBanner"),
  bikeModal: document.getElementById("bikeModal"),
  modalBikeBrand: document.getElementById("modalBikeBrand"),
  modalBikeModel: document.getElementById("modalBikeModel"),
  modalBikeYear: document.getElementById("modalBikeYear"),
  modalCustomBrandPanel: document.getElementById("modalCustomBrandPanel"),
  modalCustomBrandName: document.getElementById("modalCustomBrandName"),
  modalAddCustomBrandButton: document.getElementById("modalAddCustomBrandButton"),
  modalCustomModelPanel: document.getElementById("modalCustomModelPanel"),
  modalCustomModelName: document.getElementById("modalCustomModelName"),
  modalSaveBikeButton: document.getElementById("modalSaveBikeButton"),
  homeSystemGrid: document.getElementById("homeSystemGrid"),
  globalSearch: document.getElementById("globalSearch"),
  searchSuggestions: document.getElementById("searchSuggestions"),
  partsVehicleContext: document.getElementById("partsVehicleContext"),
  partsSearch: document.getElementById("partsSearch"),
  partsCategoryFilter: document.getElementById("partsCategoryFilter"),
  partsSort: document.getElementById("partsSort"),
  visualFinderGrid: document.getElementById("visualFinderGrid"),
  partsGrid: document.getElementById("partsGrid"),
  partsResultCount: document.getElementById("partsResultCount"),
  activePartsFilter: document.getElementById("activePartsFilter"),
  partsPagination: document.getElementById("partsPagination"),
  oilSearch: document.getElementById("oilSearch"),
  oilTypeFilter: document.getElementById("oilTypeFilter"),
  oilSort: document.getElementById("oilSort"),
  oilGrid: document.getElementById("oilGrid"),
  helmetSearch: document.getElementById("helmetSearch"),
  helmetBrandFilter: document.getElementById("helmetBrandFilter"),
  helmetSort: document.getElementById("helmetSort"),
  helmetCount: document.getElementById("helmetCount"),
  helmetGrid: document.getElementById("helmetGrid"),
  accessorySearch: document.getElementById("accessorySearch"),
  accessoryCategoryFilter: document.getElementById("accessoryCategoryFilter"),
  accessorySort: document.getElementById("accessorySort"),
  accessoryGrid: document.getElementById("accessoryGrid"),
  openQuoteButton: document.getElementById("openQuoteButton"),
  quoteCount: document.getElementById("quoteCount"),
  quoteBackdrop: document.getElementById("quoteBackdrop"),
  quoteDrawer: document.getElementById("quoteDrawer"),
  closeQuoteButton: document.getElementById("closeQuoteButton"),
  drawerBike: document.getElementById("drawerBike"),
  quoteItems: document.getElementById("quoteItems"),
  quoteNotes: document.getElementById("quoteNotes"),
  clearQuoteButton: document.getElementById("clearQuoteButton"),
  sendQuoteButton: document.getElementById("sendQuoteButton"),
  toast: document.getElementById("toast")
};

function normalize(value = "") {
  return String(value)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function expandQuery(value = "") {
  const normalized = normalize(value);
  const synonym = synonymMap[normalized];
  return synonym ? `${normalized} ${normalize(synonym)}` : normalized;
}

function escapeHTML(value) {
  return String(value).replace(/[&<>'"]/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "'": "&#39;",
    '"': "&quot;"
  })[char]);
}

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (error) {
    return fallback;
  }
}

function saveJSON(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch (error) { /* almacenamiento no disponible */ }
}

function cleanCustomBrandName(value = "") {
  return String(value).replace(/\s+/g, " ").trim().toLocaleUpperCase("es-GT");
}

function cleanCustomModelName(value = "") {
  return String(value).replace(/\s+/g, " ").trim();
}

function generateBrandColor(name) {
  let hash = 0;
  for (const char of name) hash = ((hash << 5) - hash) + char.charCodeAt(0);
  return `hsl(${Math.abs(hash) % 360} 62% 43%)`;
}

function findCatalogBrand(value) {
  const target = normalize(value);
  return Object.keys(catalog).find(brand => normalize(brand) === target) || "";
}

function initializeCustomCatalog() {
  customBrandCatalog = loadJSON(CUSTOM_BRANDS_STORAGE_KEY, {});
  customModelsByBrand = loadJSON(CUSTOM_MODELS_STORAGE_KEY, {});

  Object.entries(customBrandCatalog).forEach(([brand, data]) => {
    if (!catalog[brand]) catalog[brand] = { color: data?.color || generateBrandColor(brand), models: [] };
  });

  Object.entries(customModelsByBrand).forEach(([brand, models]) => {
    if (!catalog[brand]) catalog[brand] = { color: generateBrandColor(brand), models: [] };
    (Array.isArray(models) ? models : []).forEach(model => {
      const exists = catalog[brand].models.some(([name]) => normalize(name) === normalize(model));
      if (!exists) catalog[brand].models.push([model, "Personalizado"]);
    });
  });
}

function getBikeForms() {
  return [
    {
      brand: dom.garageBrand,
      model: dom.garageModel,
      year: dom.garageYear,
      customBrandPanel: dom.garageCustomBrandPanel,
      customBrandInput: dom.garageCustomBrandName,
      addBrandButton: dom.garageAddCustomBrandButton,
      customModelPanel: dom.garageCustomModelPanel,
      customModelInput: dom.garageCustomModelName
    },
    {
      brand: dom.modalBikeBrand,
      model: dom.modalBikeModel,
      year: dom.modalBikeYear,
      customBrandPanel: dom.modalCustomBrandPanel,
      customBrandInput: dom.modalCustomBrandName,
      addBrandButton: dom.modalAddCustomBrandButton,
      customModelPanel: dom.modalCustomModelPanel,
      customModelInput: dom.modalCustomModelName
    }
  ];
}

function getBikeFormByBrandSelect(brandSelect) {
  return getBikeForms().find(form => form.brand === brandSelect) || null;
}

function isCustomBrand(brand) {
  return Object.prototype.hasOwnProperty.call(customBrandCatalog, brand);
}

function saveCustomBrand(brand) {
  if (!customBrandCatalog[brand]) {
    customBrandCatalog[brand] = { color: generateBrandColor(brand) };
    saveJSON(CUSTOM_BRANDS_STORAGE_KEY, customBrandCatalog);
  }
  if (!catalog[brand]) catalog[brand] = { color: customBrandCatalog[brand].color, models: [] };
}

function saveCustomModel(brand, model) {
  if (!customModelsByBrand[brand]) customModelsByBrand[brand] = [];
  const exists = customModelsByBrand[brand].some(item => normalize(item) === normalize(model));
  if (!exists) {
    customModelsByBrand[brand].push(model);
    saveJSON(CUSTOM_MODELS_STORAGE_KEY, customModelsByBrand);
  }
  if (!catalog[brand]) catalog[brand] = { color: generateBrandColor(brand), models: [] };
  const existsInCatalog = catalog[brand].models.some(([name]) => normalize(name) === normalize(model));
  if (!existsInCatalog) catalog[brand].models.push([model, "Personalizado"]);
}

function updateBikeFormCustomFields(form) {
  if (!form) return;
  const addingBrand = form.brand.value === CUSTOM_BRAND_VALUE;
  form.customBrandPanel?.classList.toggle("hidden", !addingBrand);
  const addingModel = !addingBrand && form.model.value === CUSTOM_MODEL_VALUE;
  form.customModelPanel?.classList.toggle("hidden", !addingModel);
}

function handleBikeBrandChange(form) {
  const brand = form.brand.value;
  if (brand === CUSTOM_BRAND_VALUE) {
    form.model.disabled = true;
    form.model.innerHTML = '<option value="">Agrega la marca primero</option>';
    form.customModelPanel?.classList.add("hidden");
    form.customBrandPanel?.classList.remove("hidden");
    form.customBrandInput?.focus();
    return;
  }
  form.customBrandPanel?.classList.add("hidden");
  populateModelSelect(form.model, brand);
  updateBikeFormCustomFields(form);
}

function addCustomBrandFromForm(form) {
  const requestedName = cleanCustomBrandName(form.customBrandInput?.value || "");
  if (!requestedName) return showToast("Escribe el nombre de la nueva marca.");

  const existingBrand = findCatalogBrand(requestedName);
  const brand = existingBrand || requestedName;
  if (!existingBrand) saveCustomBrand(brand);

  getBikeForms().forEach(currentForm => {
    populateBrandSelect(currentForm.brand, brand);
    currentForm.brand.value = brand;
    populateModelSelect(currentForm.model, brand, CUSTOM_MODEL_VALUE);
    currentForm.model.value = CUSTOM_MODEL_VALUE;
    currentForm.customBrandPanel?.classList.add("hidden");
    currentForm.customModelPanel?.classList.remove("hidden");
  });

  getBikeForms().forEach(currentForm => { if (currentForm.customBrandInput) currentForm.customBrandInput.value = ""; });
  form.customModelInput?.focus();
  showToast(existingBrand ? `${brand} ya estaba disponible.` : `Marca ${brand} agregada correctamente.`);
}

function formatQuetzales(price) {
  const numeric = Number(price || 0);
  return numeric > 0
    ? `Q${numeric.toLocaleString("es-GT", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
    : "Consultar precio";
}

function getBikeLabel(bike = appState.bike) {
  if (!bike.brand || !bike.model) return "Sin motocicleta seleccionada";
  return `${bike.brand} ${bike.model}${bike.year ? ` · ${bike.year}` : ""}`;
}

function getCategoryIcon(category) {
  return categoryIcons[category] || "🔩";
}

function getPartType(part) {
  const name = normalize(part);
  if (/piston|cilindro|culata|valvula|biela|ciguen|cigue/.test(name)) return "piston";
  if (/carburador|inyector|gasolina|tobera/.test(name)) return "carburador";
  if (/clutch|embrague/.test(name)) return "clutch";
  if (/cadena|sprocket|pinon|arrastre/.test(name)) return "cadena";
  if (/freno|pastilla|friccion|disco|caliper|tambor/.test(name)) return "freno";
  if (/bateria/.test(name)) return "bateria";
  if (/bujia/.test(name)) return "bujia";
  if (/farol|luz|stop|pidevias|bombilla|tablero|velocimetro/.test(name)) return "luz";
  if (/shock|amortiguador|barra|suspension|monoshock/.test(name)) return "amortiguador";
  if (/llanta|aro|maza|masa|rueda|rayos|tubo/.test(name)) return "llanta";
  if (/escape|mofle/.test(name)) return "escape";
  if (/asiento|forro/.test(name)) return "asiento";
  if (/tanque|tapon/.test(name)) return "tanque";
  if (/retrovisor/.test(name)) return "retrovisor";
  if (/aceite|refrigerante|grasa|liquido|limpiador/.test(name)) return "aceite";
  if (/filtro|o-ring|retenedor|fusible|kit de servicio/.test(name)) return "filtro";
  if (/cdi|ecu|estator|magneto|regulador|rectificador|relay|motor de arranque|switch|arnes|claxon|sensor/.test(name)) return "electrico";
  return "generico";
}

function getPartSVG(part) {
  const type = getPartType(part);
  const svg = {
    piston: `<svg class="part-svg" viewBox="0 0 120 120" aria-hidden="true"><g fill="none" stroke="#172033" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><rect x="34" y="18" width="52" height="42" rx="12" fill="#dce6f4"/><path d="M34 34h52M40 68h40M50 68v18M70 68v18"/><circle cx="60" cy="94" r="10" fill="#e31b2b"/></g></svg>`,
    carburador: `<svg class="part-svg" viewBox="0 0 120 120" aria-hidden="true"><g fill="none" stroke="#172033" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><rect x="40" y="34" width="34" height="42" rx="8" fill="#dce6f4"/><path d="M28 48h12M74 48h18M52 28v10M62 76v18M40 64l-12 12M74 64l16 16"/><circle cx="57" cy="54" r="7" fill="#164f9d"/></g></svg>`,
    clutch: `<svg class="part-svg" viewBox="0 0 120 120" aria-hidden="true"><g fill="none" stroke="#172033" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><circle cx="60" cy="60" r="32" fill="#e7ebf1"/><circle cx="60" cy="60" r="18"/><circle cx="60" cy="60" r="6" fill="#e31b2b"/><path d="M60 28V18M60 102V92M28 60H18M102 60H92M37 37 30 30M90 90 83 83M37 83 30 90M90 30 83 37"/></g></svg>`,
    cadena: `<svg class="part-svg" viewBox="0 0 120 120" aria-hidden="true"><g fill="none" stroke="#172033" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><circle cx="38" cy="60" r="18" fill="#e7ebf1"/><circle cx="82" cy="60" r="18" fill="#dce6f4"/><path d="M56 46h8c8 0 14 6 14 14s-6 14-14 14h-8M50 44h20M50 76h20"/></g></svg>`,
    freno: `<svg class="part-svg" viewBox="0 0 120 120" aria-hidden="true"><g fill="none" stroke="#172033" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><circle cx="66" cy="60" r="28" fill="#e7ebf1"/><circle cx="66" cy="60" r="9"/><path d="M32 44c8-10 14-12 22-12v14c-7 0-12 4-16 12l-10-4c1-3 2-6 4-10Z" fill="#e31b2b"/><path d="M74 36 84 46M74 84 84 74M42 60h8"/></g></svg>`,
    bateria: `<svg class="part-svg" viewBox="0 0 120 120" aria-hidden="true"><g fill="none" stroke="#172033" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><rect x="28" y="34" width="64" height="48" rx="10" fill="#dce6f4"/><path d="M42 28v10M78 28v10M48 58h10M53 53v10M70 58h12"/></g></svg>`,
    bujia: `<svg class="part-svg" viewBox="0 0 120 120" aria-hidden="true"><g fill="none" stroke="#172033" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><rect x="46" y="18" width="28" height="42" rx="8" fill="#e7ebf1"/><path d="M52 20h16M48 30h24M48 40h24M52 50h16M54 60v14M66 60v14M48 74h24M54 74v20M66 74v20"/></g></svg>`,
    luz: `<svg class="part-svg" viewBox="0 0 120 120" aria-hidden="true"><g fill="none" stroke="#172033" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><path d="M30 62c0-16 13-29 30-29s30 13 30 29c0 14-11 25-25 25H55c-14 0-25-11-25-25Z" fill="#fff0c7"/><path d="M45 62h30M50 74h20M60 26V16M36 34 28 26M84 34 92 26"/></g></svg>`,
    amortiguador: `<svg class="part-svg" viewBox="0 0 120 120" aria-hidden="true"><g fill="none" stroke="#172033" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><path d="M42 18 78 102M50 32c8 8 12 12 20 20-8 8-12 12-20 20M38 18h12M70 102h12"/><circle cx="40" cy="20" r="8" fill="#164f9d"/><circle cx="80" cy="100" r="8" fill="#e31b2b"/></g></svg>`,
    llanta: `<svg class="part-svg" viewBox="0 0 120 120" aria-hidden="true"><g fill="none" stroke="#172033" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><circle cx="60" cy="60" r="34" fill="#dce6f4"/><circle cx="60" cy="60" r="16"/><path d="M60 26v18M60 76v18M26 60h18M76 60h18M38 38l12 12M82 38 70 50M38 82l12-12M82 82 70 70"/></g></svg>`,
    escape: `<svg class="part-svg" viewBox="0 0 120 120" aria-hidden="true"><g fill="none" stroke="#172033" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><path d="M26 68h34l24-22h12l-10 12 10 10H84L60 90H26Z" fill="#dce6f4"/><path d="M34 60h22"/></g></svg>`,
    asiento: `<svg class="part-svg" viewBox="0 0 120 120" aria-hidden="true"><g fill="none" stroke="#172033" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><path d="M26 72c10-20 28-30 56-30 11 0 18 4 18 11 0 9-8 15-21 15H50c-9 0-15 4-18 12H22c1-3 2-5 4-8Z" fill="#2b3340"/></g></svg>`,
    tanque: `<svg class="part-svg" viewBox="0 0 120 120" aria-hidden="true"><g fill="none" stroke="#172033" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><path d="M40 34h24l12 10v28c0 10-8 18-18 18H44c-9 0-16-7-16-16V52c0-10 5-18 12-18Z" fill="#e31b2b"/><path d="M64 28h10"/></g></svg>`,
    retrovisor: `<svg class="part-svg" viewBox="0 0 120 120" aria-hidden="true"><g fill="none" stroke="#172033" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><path d="M42 38c0-8 6-14 14-14h14c8 0 14 6 14 14v8c0 8-6 14-14 14H56c-8 0-14-6-14-14Z" fill="#dce6f4"/><path d="M52 62 36 86M36 86h18"/></g></svg>`,
    aceite: `<svg class="part-svg" viewBox="0 0 120 120" aria-hidden="true"><g fill="none" stroke="#172033" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><path d="M42 28h36v62H42z" fill="#fff0c7"/><path d="M50 20h20v10H50z"/><path d="M52 62c4 8 12 12 8 20-2 5-7 8-12 8s-10-3-12-8c-4-8 4-12 8-20 2-4 2-8 2-8s0 4 6 8Z" fill="#e31b2b"/></g></svg>`,
    filtro: `<svg class="part-svg" viewBox="0 0 120 120" aria-hidden="true"><g fill="none" stroke="#172033" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><rect x="34" y="24" width="52" height="66" rx="12" fill="#e7ebf1"/><path d="M46 36v42M58 36v42M70 36v42"/></g></svg>`,
    electrico: `<svg class="part-svg" viewBox="0 0 120 120" aria-hidden="true"><g fill="none" stroke="#172033" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><rect x="30" y="34" width="60" height="44" rx="10" fill="#dce6f4"/><path d="M62 22 48 54h16l-6 22 16-30H58Z" fill="#f1c21b"/></g></svg>`,
    generico: `<svg class="part-svg" viewBox="0 0 120 120" aria-hidden="true"><g fill="none" stroke="#172033" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><circle cx="60" cy="60" r="30" fill="#e7ebf1"/><path d="M60 42v20"/><circle cx="60" cy="78" r="2" fill="#172033"/></g></svg>`
  };
  const selected = svg[type] || svg.generico;
  const label = escapeHTML(part);
  const technicalFrame = `<defs>
    <pattern id="tech-grid" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M 10 0 L 0 0 0 10" fill="none" stroke="#164f9d" stroke-width=".7" opacity=".14"/></pattern>
    <linearGradient id="tech-blue" x1="0" x2="1"><stop stop-color="#164f9d"/><stop offset="1" stop-color="#2878cf"/></linearGradient>
  </defs>
  <title>${label}</title><rect x="4" y="4" width="112" height="112" rx="20" fill="#fff" stroke="url(#tech-blue)" stroke-width="3"/>
  <rect x="10" y="10" width="100" height="100" rx="15" fill="url(#tech-grid)"/>
  <path d="M20 18h32" stroke="#e31b2b" stroke-width="5" stroke-linecap="round"/><path d="M72 102h28" stroke="#164f9d" stroke-width="5" stroke-linecap="round"/>
  <circle cx="101" cy="19" r="5" fill="#e31b2b"/><circle cx="101" cy="19" r="2" fill="#fff"/>`;
  return selected.replace('aria-hidden="true">', `aria-hidden="true">${technicalFrame}`);
}

function getOilBottleSVG(oil) {
  const twoStroke = normalize(oil.engineType).includes("2 tiempos");
  const transmission = normalize(oil.engineType).includes("transmision");
  const accent = twoStroke ? "#164f9d" : transmission ? "#d48b18" : "#e31b2b";
  return `<svg viewBox="0 0 120 150" aria-hidden="true">
    <path d="M42 12h34v18l13 13v85c0 7-6 13-13 13H31c-7 0-13-6-13-13V50c0-8 5-15 11-19l13-7V12Z" fill="${accent}" stroke="#172033" stroke-width="4"/>
    <path d="M42 12h35M35 58h52v52H35z" fill="#fff" stroke="#d7dce4" stroke-width="3"/>
    <text x="61" y="81" text-anchor="middle" font-family="Arial" font-size="14" font-weight="700" fill="#0b0f19">${escapeHTML(oil.grade)}</text>
    <text x="61" y="99" text-anchor="middle" font-family="Arial" font-size="10" font-weight="700" fill="#667085">${escapeHTML(oil.engineType)}</text>
  </svg>`;
}

function showToast(message) {
  dom.toast.textContent = message;
  dom.toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => dom.toast.classList.remove("show"), 2300);
}

function openView(viewName) {
  const valid = ["inicio", "repuestos", "aceites", "proteccion", "accesorios"];
  const view = valid.includes(viewName) ? viewName : "inicio";
  appState.view = view;
  document.querySelectorAll(".app-view").forEach(section => section.classList.toggle("active", section.dataset.view === view));
  document.querySelectorAll(".nav-link").forEach(button => button.classList.toggle("active", button.dataset.viewTarget === view));
  try { history.replaceState(null, "", `#${view}`); } catch (error) { /* vista local */ }
  window.scrollTo({ top: 0, behavior: "smooth" });
  if (view === "repuestos") renderPartsView();
  if (view === "aceites") renderOils();
  if (view === "proteccion") renderHelmets();
  if (view === "accesorios") renderAccessories();
}

function populateYearSelect(select) {
  const currentYear = 2027;
  select.innerHTML = '<option value="">Año opcional</option>' + Array.from({ length: 28 }, (_, index) => currentYear - index)
    .map(year => `<option value="${year}">${year}</option>`).join("");
}

function populateBrandSelect(select, selectedValue = "") {
  const currentValue = selectedValue || select.value || "";
  select.innerHTML = '<option value="">Selecciona una marca</option>' + Object.keys(catalog)
    .map(brand => `<option value="${escapeHTML(brand)}">${escapeHTML(brand)}</option>`).join("") +
    `<option value="${CUSTOM_BRAND_VALUE}">＋ Agregar marca personalizada</option>`;
  if (currentValue && (catalog[currentValue] || currentValue === CUSTOM_BRAND_VALUE)) select.value = currentValue;
}

function populateModelSelect(select, brand, selectedValue = "") {
  if (!brand || brand === CUSTOM_BRAND_VALUE || !catalog[brand]) {
    select.disabled = true;
    select.innerHTML = '<option value="">Selecciona un modelo</option>';
    return;
  }

  const models = catalog[brand].models || [];
  select.disabled = false;
  select.innerHTML = '<option value="">Selecciona un modelo</option>' + models
    .map(([model, category]) => `<option value="${escapeHTML(model)}">${escapeHTML(model)} · ${escapeHTML(category)}</option>`).join("") +
    `<option value="${CUSTOM_MODEL_VALUE}">＋ Agregar modelo personalizado</option>`;

  const modelExists = models.some(([model]) => model === selectedValue);
  if (modelExists || selectedValue === CUSTOM_MODEL_VALUE) select.value = selectedValue;
  else if (isCustomBrand(brand) && models.length === 0) select.value = CUSTOM_MODEL_VALUE;
}

function syncBikeSelectors() {
  const { brand, model, year } = appState.bike;
  getBikeForms().forEach(form => {
    populateBrandSelect(form.brand, brand);
    form.brand.value = brand && catalog[brand] ? brand : "";
    populateModelSelect(form.model, form.brand.value, model);
    if (form.year) form.year.value = year || "";
    if (form.customBrandInput) form.customBrandInput.value = "";
    if (form.customModelInput) form.customModelInput.value = "";
    form.customBrandPanel?.classList.add("hidden");
    form.customModelPanel?.classList.add("hidden");
  });
}

function updateBikeUI() {
  const label = getBikeLabel();
  dom.bikeChipText.textContent = appState.bike.brand ? label : "Seleccionar";
  if (appState.bike.brand && appState.bike.model) {
    dom.savedBikeBanner.classList.remove("hidden");
    dom.savedBikeBanner.textContent = `✓ Moto guardada: ${label}`;
  } else {
    dom.savedBikeBanner.classList.add("hidden");
  }
  dom.partsVehicleContext.innerHTML = appState.bike.brand && appState.bike.model
    ? `<div><span>La solicitud se preparará para</span><strong>${escapeHTML(label)}</strong></div><button type="button" data-change-bike>Cambiar moto</button>`
    : `<div><span>Antes de cotizar un repuesto</span><strong>Selecciona la marca y modelo de tu moto</strong></div><button type="button" data-change-bike>Seleccionar moto</button>`;
  dom.drawerBike.innerHTML = appState.bike.brand && appState.bike.model
    ? `<strong>🏍️ ${escapeHTML(label)}</strong>`
    : `<strong>🏍️ Sin motocicleta seleccionada</strong><br><span>Los repuestos necesitan marca y modelo.</span>`;
}

function openBikeModal() {
  syncBikeSelectors();
  dom.bikeModal.classList.add("open");
  dom.bikeModal.setAttribute("aria-hidden", "false");
}

function closeBikeModal() {
  dom.bikeModal.classList.remove("open");
  dom.bikeModal.setAttribute("aria-hidden", "true");
}

function saveBikeFrom(brandSelect, modelSelect, yearSelect) {
  const form = getBikeFormByBrandSelect(brandSelect);
  const brand = brandSelect.value;
  const year = yearSelect.value;

  if (!brand || brand === CUSTOM_BRAND_VALUE) return showToast("Selecciona o agrega primero la marca de tu moto.");

  let model = modelSelect.value;
  if (model === CUSTOM_MODEL_VALUE || !model) {
    model = cleanCustomModelName(form?.customModelInput?.value || "");
    if (!model) return showToast("Escribe el nombre del modelo de tu moto.");
    saveCustomModel(brand, model);
  }

  appState.bike = { brand, model, year };
  saveJSON("motoRepuestosBike", appState.bike);
  syncBikeSelectors();
  updateBikeUI();
  renderQuote();
  showToast("Tu motocicleta quedó guardada.");
  closeBikeModal();
}

function renderHomeSystems() {
  const entries = Object.entries(partsCatalog).slice(0, 10);
  dom.homeSystemGrid.innerHTML = entries.map(([category, parts]) => `
    <button class="system-card" type="button" data-home-system="${escapeHTML(category)}">
      <span>${getCategoryIcon(category)}</span>
      <strong>${escapeHTML(category)}</strong>
      <small>${parts.length} repuestos</small>
    </button>`).join("");
}

function flattenParts() {
  return Object.entries(partsCatalog).flatMap(([category, parts]) => parts.map(part => ({
    id: `part-${normalize(category)}-${normalize(part)}`,
    type: "Repuesto",
    name: part,
    category,
    image: window.PART_IMAGE_MAP?.[part] || categoryReferenceImages[category] || ""
  })));
}

const allParts = flattenParts();

function getFilteredParts() {
  const query = expandQuery(appState.parts.search);
  let items = allParts.filter(item => {
    const categoryMatches = appState.parts.category === "Todos" || item.category === appState.parts.category;
    const itemText = normalize(`${item.name} ${item.category}`);
    const meaningfulTokens = query.split(/\s+/).filter(token => token.length > 2 && !["para", "del", "las", "los", "con"].includes(token));
    const textMatches = !query || itemText.includes(query) || meaningfulTokens.some(token => itemText.includes(token));
    return categoryMatches && textMatches;
  });
  if (appState.parts.sort === "name") items.sort((a, b) => a.name.localeCompare(b.name, "es"));
  if (appState.parts.sort === "category") items.sort((a, b) => a.category.localeCompare(b.category, "es") || a.name.localeCompare(b.name, "es"));
  return items;
}

function renderVisualFinder() {
  dom.visualFinderGrid.innerHTML = visualGuideParts.map(part => {
    const selected = normalize(appState.parts.search) === normalize(part);
    return `<button class="visual-filter-card ${selected ? "active" : ""}" type="button" data-visual-part="${escapeHTML(part)}">
      <span class="visual-filter-image">${getPartSVG(part)}</span>
      <strong>${escapeHTML(part)}</strong>
    </button>`;
  }).join("");
}

function isQuoteItemAdded(id) {
  return appState.quote.some(item => item.id === id);
}

function renderPartsView() {
  updateBikeUI();
  renderVisualFinder();
  const items = getFilteredParts();
  const totalPages = Math.max(1, Math.ceil(items.length / appState.parts.pageSize));
  if (appState.parts.page > totalPages) appState.parts.page = totalPages;
  const start = (appState.parts.page - 1) * appState.parts.pageSize;
  const visible = items.slice(start, start + appState.parts.pageSize);
  dom.partsResultCount.textContent = `${items.length} repuesto${items.length === 1 ? "" : "s"}`;
  dom.activePartsFilter.textContent = appState.parts.category === "Todos" ? "Todos los sistemas" : appState.parts.category;
  dom.partsGrid.innerHTML = visible.length ? visible.map(item => {
    const added = isQuoteItemAdded(item.id);
    return `<article class="product-card">
      <div class="product-media">
        <span class="product-badge">${escapeHTML(item.category)}</span>
        <div class="part-art part-illustration" data-part-type="${getPartType(item.name)}" role="img" aria-label="Ilustración detallada de ${escapeHTML(item.name)}">${getPartSVG(item.name)}</div>
      </div>
      <div class="product-body">
        <h3>${escapeHTML(item.name)}</h3>
        <p>${appState.bike.brand ? `Cotización para ${escapeHTML(appState.bike.brand)} ${escapeHTML(appState.bike.model)}.` : "Selecciona tu moto para preparar la solicitud."}</p>
        <div class="product-meta">
          <span class="product-price quote-only">Precio por cotizar</span>
          <button class="product-action ${added ? "added" : ""}" type="button" data-add-part="${escapeHTML(item.name)}" data-part-category="${escapeHTML(item.category)}">${added ? "Agregado ✓" : "Agregar"}</button>
        </div>
      </div>
    </article>`;
  }).join("") : '<div class="empty-state">No encontramos repuestos con esos filtros. Prueba otro nombre o utiliza la guía visual.</div>';
  renderPagination(totalPages);
}

function renderPagination(totalPages) {
  if (totalPages <= 1) {
    dom.partsPagination.innerHTML = "";
    return;
  }
  const current = appState.parts.page;
  const pages = [];
  for (let page = 1; page <= totalPages; page += 1) {
    if (page === 1 || page === totalPages || Math.abs(page - current) <= 2) pages.push(page);
  }
  const unique = [...new Set(pages)];
  let previous = 0;
  dom.partsPagination.innerHTML = unique.map(page => {
    const gap = previous && page - previous > 1 ? '<span class="page-gap">…</span>' : "";
    previous = page;
    return `${gap}<button class="page-button ${page === current ? "active" : ""}" type="button" data-page="${page}">${page}</button>`;
  }).join("");
}

function renderOils() {
  let oils = oilCatalog.filter(oil => {
    const typeMatches = appState.oil.type === "Todos" || oil.engineType === appState.oil.type;
    const textMatches = !appState.oil.search || normalize(`${oil.engineType} ${oil.grade} ${oil.standard} ${oil.description}`).includes(expandQuery(appState.oil.search));
    return typeMatches && textMatches;
  });
  if (appState.oil.sort === "grade") oils.sort((a, b) => a.grade.localeCompare(b.grade, "es"));
  dom.oilGrid.innerHTML = oils.length ? oils.map(oil => {
    const defaultPresentation = oil.presentations[0] || "Sin especificar";
    return `<article class="product-card">
      <div class="product-media"><span class="product-badge">${escapeHTML(oil.engineType)}</span><div class="part-art">${getOilBottleSVG(oil)}</div></div>
      <div class="product-body">
        <h3>${escapeHTML(oil.grade)} · ${escapeHTML(oil.engineType)}</h3>
        <p>${escapeHTML(oil.description)}</p>
        <select class="product-select" data-oil-presentation="${escapeHTML(oil.id)}">${oil.presentations.map(size => `<option value="${escapeHTML(size)}">${escapeHTML(size)}</option>`).join("")}</select>
        <div class="product-meta"><span class="product-price quote-only">Consultar marcas y precios</span><button class="product-action" type="button" data-add-oil="${escapeHTML(oil.id)}" data-default-presentation="${escapeHTML(defaultPresentation)}">Agregar</button></div>
      </div>
    </article>`;
  }).join("") : '<div class="empty-state">No se encontraron aceites con esas características.</div>';
}

function renderHelmetFilters() {
  const brands = [...new Set(helmetCatalog.map(item => item.brand).filter(Boolean))].sort((a, b) => a.localeCompare(b, "es"));
  dom.helmetBrandFilter.innerHTML = '<option value="Todas">Todas las marcas</option>' + brands.map(brand => `<option value="${escapeHTML(brand)}">${escapeHTML(brand)}</option>`).join("");
  dom.helmetBrandFilter.value = brands.includes(appState.helmet.brand) ? appState.helmet.brand : "Todas";
}

function renderHelmets() {
  let items = helmetCatalog.map((item, index) => ({ ...item, _index: index })).filter(item => {
    const brandMatches = appState.helmet.brand === "Todas" || item.brand === appState.helmet.brand;
    const textMatches = !appState.helmet.search || normalize(`${item.name} ${item.brand}`).includes(expandQuery(appState.helmet.search));
    return brandMatches && textMatches;
  });
  if (appState.helmet.sort === "asc") items.sort((a, b) => Number(a.price) - Number(b.price));
  if (appState.helmet.sort === "desc") items.sort((a, b) => Number(b.price) - Number(a.price));
  if (appState.helmet.sort === "default") items.sort((a, b) => a._index - b._index);
  dom.helmetCount.textContent = `${items.length} casco${items.length === 1 ? "" : "s"}`;
  dom.helmetGrid.innerHTML = items.length ? items.map(item => {
    const id = `helmet-${normalize(item.brand)}-${normalize(item.name)}`;
    const added = isQuoteItemAdded(id);
    return `<article class="product-card">
      <div class="product-media"><span class="product-badge">${escapeHTML(item.brand)}</span><img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.name)}" loading="lazy" onerror="this.style.display='none';this.parentElement.innerHTML += '<div class=&quot;part-art&quot; style=&quot;font-size:70px;display:grid;place-items:center&quot;>🪖</div>';"></div>
      <div class="product-body"><h3>${escapeHTML(item.name)}</h3><p>Consulta disponibilidad, colores y tallas por WhatsApp.</p><div class="product-meta"><span class="product-price">${formatQuetzales(item.price)}</span><button class="product-action ${added ? "added" : ""}" type="button" data-add-helmet="${escapeHTML(item.name)}" data-helmet-brand="${escapeHTML(item.brand)}" data-helmet-price="${escapeHTML(item.price)}">${added ? "Agregado ✓" : "Agregar"}</button></div></div>
    </article>`;
  }).join("") : '<div class="empty-state">No hay cascos que coincidan con los filtros.</div>';
}

function renderAccessoryFilters() {
  const categories = [...new Set(accessoryCatalog.map(item => item.category).filter(Boolean))].sort((a, b) => a.localeCompare(b, "es"));
  dom.accessoryCategoryFilter.innerHTML = '<option value="Todas">Todas las categorías</option>' + categories.map(category => `<option value="${escapeHTML(category)}">${escapeHTML(category)}</option>`).join("");
  dom.accessoryCategoryFilter.value = categories.includes(appState.accessory.category) ? appState.accessory.category : "Todas";
}

function renderAccessories() {
  let items = accessoryCatalog.map((item, index) => ({ ...item, _index: index })).filter(item => {
    const categoryMatches = appState.accessory.category === "Todas" || item.category === appState.accessory.category;
    const textMatches = !appState.accessory.search || normalize(`${item.name} ${item.category} ${item.brand}`).includes(expandQuery(appState.accessory.search));
    return categoryMatches && textMatches;
  });
  if (appState.accessory.sort === "asc") items.sort((a, b) => Number(a.price) - Number(b.price));
  if (appState.accessory.sort === "desc") items.sort((a, b) => Number(b.price) - Number(a.price));
  if (appState.accessory.sort === "default") items.sort((a, b) => a._index - b._index);
  dom.accessoryGrid.innerHTML = items.length ? items.map(item => {
    const id = `accessory-${normalize(item.category)}-${normalize(item.name)}`;
    const added = isQuoteItemAdded(id);
    const media = item.image
      ? `<img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.name)}" loading="lazy">`
      : `<div class="part-art" style="font-size:72px;display:grid;place-items:center">${escapeHTML(item.emoji || "🧰")}</div>`;
    return `<article class="product-card">
      <div class="product-media"><span class="product-badge">${escapeHTML(item.category)}</span>${media}</div>
      <div class="product-body"><h3>${escapeHTML(item.name)}</h3><p>${escapeHTML(item.brand || "Consultar marca")} · Consulta disponibilidad.</p><div class="product-meta"><span class="product-price ${Number(item.price) ? "" : "quote-only"}">${formatQuetzales(item.price)}</span><button class="product-action ${added ? "added" : ""}" type="button" data-add-accessory="${escapeHTML(item.name)}" data-accessory-category="${escapeHTML(item.category)}" data-accessory-brand="${escapeHTML(item.brand || "")}" data-accessory-price="${escapeHTML(item.price || 0)}">${added ? "Agregado ✓" : "Agregar"}</button></div></div>
    </article>`;
  }).join("") : '<div class="empty-state">No hay accesorios que coincidan con los filtros.</div>';
}

function createQuoteItem({ id, type, name, detail = "", price = 0, icon = "📦" }) {
  return { id, type, name, detail, price: Number(price || 0), icon };
}

function addQuoteItem(item) {
  const existingIndex = appState.quote.findIndex(existing => existing.id === item.id);
  if (existingIndex >= 0) {
    showToast("Este producto ya está en tu lista.");
    openQuoteDrawer();
    return;
  }
  appState.quote.push(item);
  saveJSON("motoRepuestosQuote", appState.quote);
  renderQuote();
  renderCurrentView();
  showToast("Producto agregado a la lista.");
}

function removeQuoteItem(id) {
  appState.quote = appState.quote.filter(item => item.id !== id);
  saveJSON("motoRepuestosQuote", appState.quote);
  renderQuote();
  renderCurrentView();
}

function renderQuote() {
  dom.quoteCount.textContent = String(appState.quote.length);
  dom.quoteItems.innerHTML = appState.quote.length ? appState.quote.map(item => `
    <article class="quote-item">
      <span class="quote-item-icon">${escapeHTML(item.icon)}</span>
      <div class="quote-item-copy"><strong>${escapeHTML(item.name)}</strong><small>${escapeHTML(item.type)}${item.detail ? ` · ${escapeHTML(item.detail)}` : ""}${item.price ? ` · ${formatQuetzales(item.price)}` : ""}</small></div>
      <button class="quote-remove" type="button" data-remove-quote="${escapeHTML(item.id)}">×</button>
    </article>`).join("") : '<div class="empty-state">Tu lista está vacía. Agrega productos para preparar una sola cotización.</div>';
  dom.sendQuoteButton.disabled = appState.quote.length === 0;
  updateBikeUI();
}

function openQuoteDrawer() {
  dom.quoteBackdrop.classList.add("open");
  dom.quoteDrawer.classList.add("open");
  dom.quoteDrawer.setAttribute("aria-hidden", "false");
}

function closeQuoteDrawer() {
  dom.quoteBackdrop.classList.remove("open");
  dom.quoteDrawer.classList.remove("open");
  dom.quoteDrawer.setAttribute("aria-hidden", "true");
}

function buildWhatsAppMessage() {
  const lines = ["Hola, quiero cotizar los siguientes productos:", ""];
  if (appState.bike.brand && appState.bike.model) lines.push(`Moto: ${getBikeLabel()}`, "");
  appState.quote.forEach((item, index) => {
    const priceText = item.price ? ` · Precio mostrado: ${formatQuetzales(item.price)}` : "";
    lines.push(`${index + 1}. ${item.type}: ${item.name}${item.detail ? ` · ${item.detail}` : ""}${priceText}`);
  });
  const notes = dom.quoteNotes.value.trim();
  if (notes) lines.push("", `Observaciones: ${notes}`);
  lines.push("", "¿Qué disponibilidad, marcas y precios tienen?");
  return lines.join("\n");
}

function renderCurrentView() {
  if (appState.view === "repuestos") renderPartsView();
  if (appState.view === "aceites") renderOils();
  if (appState.view === "proteccion") renderHelmets();
  if (appState.view === "accesorios") renderAccessories();
}

function buildSearchIndex() {
  const parts = allParts.map(item => ({ label: item.name, meta: item.category, view: "repuestos", query: item.name, icon: getCategoryIcon(item.category) }));
  const oils = oilCatalog.map(item => ({ label: `${item.grade} · ${item.engineType}`, meta: "Aceite", view: "aceites", query: item.grade, icon: "🛢️" }));
  const helmets = helmetCatalog.map(item => ({ label: item.name, meta: item.brand, view: "proteccion", query: item.name, icon: "🪖" }));
  const accessories = accessoryCatalog.map(item => ({ label: item.name, meta: item.category, view: "accesorios", query: item.name, icon: item.emoji || "🧰" }));
  return [...parts, ...oils, ...helmets, ...accessories];
}

const searchIndex = buildSearchIndex();

function renderSearchSuggestions() {
  const query = expandQuery(dom.globalSearch.value);
  if (query.length < 2) {
    dom.searchSuggestions.classList.remove("open");
    dom.searchSuggestions.innerHTML = "";
    return;
  }
  const results = searchIndex.filter(item => normalize(`${item.label} ${item.meta}`).includes(query) || query.split(" ").some(token => token.length > 2 && normalize(`${item.label} ${item.meta}`).includes(token))).slice(0, 8);
  dom.searchSuggestions.innerHTML = results.length ? results.map((item, index) => `
    <button class="search-suggestion" type="button" data-search-index="${index}" data-search-view="${item.view}" data-search-query="${escapeHTML(item.query)}">
      <span>${item.icon} ${escapeHTML(item.label)}</span><small>${escapeHTML(item.meta)}</small>
    </button>`).join("") : '<div class="empty-state" style="border:0;border-radius:0;padding:18px">No encontramos coincidencias. Prueba otra palabra.</div>';
  dom.searchSuggestions.classList.add("open");
}

function applyGlobalSearch(view, query) {
  if (view === "repuestos") {
    appState.parts.search = query;
    appState.parts.category = "Todos";
    appState.parts.page = 1;
    dom.partsSearch.value = query;
  }
  if (view === "aceites") {
    appState.oil.search = query;
    dom.oilSearch.value = query;
  }
  if (view === "proteccion") {
    appState.helmet.search = query;
    dom.helmetSearch.value = query;
  }
  if (view === "accesorios") {
    appState.accessory.search = query;
    dom.accessorySearch.value = query;
  }
  dom.searchSuggestions.classList.remove("open");
  openView(view);
}

function startStoreRotation() {
  let index = 0;
  const apply = identity => {
    dom.storeLogo.src = identity.logo;
    dom.storeLogo.alt = identity.alt;
    dom.storeName.textContent = identity.name;
    dom.heroStoreLogo.src = identity.logo;
    dom.heroStoreName.textContent = identity.name;
  };
  apply(storeIdentities[index]);
  setInterval(() => {
    dom.storeBrand.classList.add("switching");
    dom.heroIdentityCard.classList.add("switching");
    setTimeout(() => {
      index = (index + 1) % storeIdentities.length;
      apply(storeIdentities[index]);
      dom.storeBrand.classList.remove("switching");
      dom.heroIdentityCard.classList.remove("switching");
    }, 260);
  }, 5000);
}

function initializeFilters() {
  dom.partsCategoryFilter.innerHTML = '<option value="Todos">Todos los sistemas</option>' + Object.keys(partsCatalog).map(category => `<option value="${escapeHTML(category)}">${escapeHTML(category)}</option>`).join("");
  const oilTypes = [...new Set(oilCatalog.map(item => item.engineType))];
  dom.oilTypeFilter.innerHTML = '<option value="Todos">Todos los tipos</option>' + oilTypes.map(type => `<option value="${escapeHTML(type)}">${escapeHTML(type)}</option>`).join("");
  renderHelmetFilters();
  renderAccessoryFilters();
}

function initializeBikeSelectors() {
  [dom.garageBrand, dom.modalBikeBrand].forEach(populateBrandSelect);
  [dom.garageYear, dom.modalBikeYear].forEach(populateYearSelect);
  syncBikeSelectors();
  updateBikeUI();
}

function bindEvents() {
  document.querySelectorAll("[data-view-target]").forEach(button => button.addEventListener("click", () => openView(button.dataset.viewTarget)));
  window.addEventListener("hashchange", () => openView(location.hash.replace("#", "") || "inicio"));

  getBikeForms().forEach(form => {
    form.brand.addEventListener("change", () => handleBikeBrandChange(form));
    form.model.addEventListener("change", () => {
      updateBikeFormCustomFields(form);
      if (form.model.value === CUSTOM_MODEL_VALUE) form.customModelInput?.focus();
    });
    form.addBrandButton.addEventListener("click", () => addCustomBrandFromForm(form));
    form.customBrandInput.addEventListener("keydown", event => {
      if (event.key === "Enter") {
        event.preventDefault();
        addCustomBrandFromForm(form);
      }
    });
  });
  dom.saveBikeButton.addEventListener("click", () => saveBikeFrom(dom.garageBrand, dom.garageModel, dom.garageYear));
  dom.modalSaveBikeButton.addEventListener("click", () => saveBikeFrom(dom.modalBikeBrand, dom.modalBikeModel, dom.modalBikeYear));
  dom.bikeChip.addEventListener("click", openBikeModal);
  dom.heroBikeButton.addEventListener("click", openBikeModal);
  document.querySelectorAll("[data-close-bike-modal]").forEach(button => button.addEventListener("click", closeBikeModal));
  dom.bikeModal.addEventListener("click", event => { if (event.target === dom.bikeModal) closeBikeModal(); });
  document.addEventListener("click", event => { if (event.target.closest("[data-change-bike]")) openBikeModal(); });

  dom.homeSystemGrid.addEventListener("click", event => {
    const button = event.target.closest("[data-home-system]");
    if (!button) return;
    appState.parts.category = button.dataset.homeSystem;
    appState.parts.search = "";
    appState.parts.page = 1;
    dom.partsCategoryFilter.value = appState.parts.category;
    dom.partsSearch.value = "";
    openView("repuestos");
  });

  dom.globalSearch.addEventListener("input", renderSearchSuggestions);
  dom.globalSearch.addEventListener("keydown", event => {
    if (event.key === "Enter" && dom.globalSearch.value.trim()) {
      applyGlobalSearch("repuestos", dom.globalSearch.value.trim());
    }
  });
  dom.searchSuggestions.addEventListener("click", event => {
    const button = event.target.closest("[data-search-view]");
    if (!button) return;
    applyGlobalSearch(button.dataset.searchView, button.dataset.searchQuery);
  });
  document.addEventListener("click", event => {
    if (!event.target.closest(".global-search-wrap")) dom.searchSuggestions.classList.remove("open");
  });

  dom.partsSearch.addEventListener("input", () => { appState.parts.search = dom.partsSearch.value; appState.parts.page = 1; renderPartsView(); });
  dom.partsCategoryFilter.addEventListener("change", () => { appState.parts.category = dom.partsCategoryFilter.value; appState.parts.page = 1; renderPartsView(); });
  dom.partsSort.addEventListener("change", () => { appState.parts.sort = dom.partsSort.value; renderPartsView(); });
  dom.visualFinderGrid.addEventListener("click", event => {
    const button = event.target.closest("[data-visual-part]");
    if (!button) return;
    appState.parts.search = button.dataset.visualPart;
    appState.parts.category = "Todos";
    appState.parts.page = 1;
    dom.partsSearch.value = appState.parts.search;
    dom.partsCategoryFilter.value = "Todos";
    renderPartsView();
  });
  dom.partsPagination.addEventListener("click", event => {
    const button = event.target.closest("[data-page]");
    if (!button) return;
    appState.parts.page = Number(button.dataset.page);
    renderPartsView();
    document.querySelector(".results-area")?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  dom.partsGrid.addEventListener("click", event => {
    const button = event.target.closest("[data-add-part]");
    if (!button) return;
    if (!appState.bike.brand || !appState.bike.model) {
      showToast("Selecciona tu moto antes de agregar un repuesto.");
      openBikeModal();
      return;
    }
    const name = button.dataset.addPart;
    const category = button.dataset.partCategory;
    addQuoteItem(createQuoteItem({ id: `part-${normalize(category)}-${normalize(name)}`, type: "Repuesto", name, detail: `${category} · ${getBikeLabel()}`, icon: getCategoryIcon(category) }));
  });

  dom.oilSearch.addEventListener("input", () => { appState.oil.search = dom.oilSearch.value; renderOils(); });
  dom.oilTypeFilter.addEventListener("change", () => { appState.oil.type = dom.oilTypeFilter.value; renderOils(); });
  dom.oilSort.addEventListener("change", () => { appState.oil.sort = dom.oilSort.value; renderOils(); });
  dom.oilGrid.addEventListener("click", event => {
    const button = event.target.closest("[data-add-oil]");
    if (!button) return;
    const oil = oilCatalog.find(item => item.id === button.dataset.addOil);
    if (!oil) return;
    const select = dom.oilGrid.querySelector(`[data-oil-presentation="${CSS.escape(oil.id)}"]`);
    const presentation = select?.value || button.dataset.defaultPresentation || "Sin especificar";
    addQuoteItem(createQuoteItem({ id: `oil-${oil.id}-${normalize(presentation)}`, type: "Aceite", name: `${oil.grade} · ${oil.engineType}`, detail: `${oil.standard} · ${presentation}`, icon: "🛢️" }));
  });

  dom.helmetSearch.addEventListener("input", () => { appState.helmet.search = dom.helmetSearch.value; renderHelmets(); });
  dom.helmetBrandFilter.addEventListener("change", () => { appState.helmet.brand = dom.helmetBrandFilter.value; renderHelmets(); });
  dom.helmetSort.addEventListener("change", () => { appState.helmet.sort = dom.helmetSort.value; renderHelmets(); });
  dom.helmetGrid.addEventListener("click", event => {
    const button = event.target.closest("[data-add-helmet]");
    if (!button) return;
    const name = button.dataset.addHelmet;
    const brand = button.dataset.helmetBrand;
    const price = Number(button.dataset.helmetPrice || 0);
    addQuoteItem(createQuoteItem({ id: `helmet-${normalize(brand)}-${normalize(name)}`, type: "Casco", name, detail: brand, price, icon: "🪖" }));
  });

  dom.accessorySearch.addEventListener("input", () => { appState.accessory.search = dom.accessorySearch.value; renderAccessories(); });
  dom.accessoryCategoryFilter.addEventListener("change", () => { appState.accessory.category = dom.accessoryCategoryFilter.value; renderAccessories(); });
  dom.accessorySort.addEventListener("change", () => { appState.accessory.sort = dom.accessorySort.value; renderAccessories(); });
  dom.accessoryGrid.addEventListener("click", event => {
    const button = event.target.closest("[data-add-accessory]");
    if (!button) return;
    const name = button.dataset.addAccessory;
    const category = button.dataset.accessoryCategory;
    const brand = button.dataset.accessoryBrand;
    const price = Number(button.dataset.accessoryPrice || 0);
    addQuoteItem(createQuoteItem({ id: `accessory-${normalize(category)}-${normalize(name)}`, type: "Accesorio", name, detail: `${category}${brand ? ` · ${brand}` : ""}`, price, icon: "🧰" }));
  });

  dom.openQuoteButton.addEventListener("click", openQuoteDrawer);
  dom.closeQuoteButton.addEventListener("click", closeQuoteDrawer);
  dom.quoteBackdrop.addEventListener("click", closeQuoteDrawer);
  dom.quoteItems.addEventListener("click", event => {
    const button = event.target.closest("[data-remove-quote]");
    if (button) removeQuoteItem(button.dataset.removeQuote);
  });
  dom.clearQuoteButton.addEventListener("click", () => {
    appState.quote = [];
    saveJSON("motoRepuestosQuote", appState.quote);
    renderQuote();
    renderCurrentView();
    showToast("Lista vaciada.");
  });
  dom.sendQuoteButton.addEventListener("click", () => {
    if (!appState.quote.length) return;
    const message = buildWhatsAppMessage();
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeBikeModal();
      closeQuoteDrawer();
      dom.searchSuggestions.classList.remove("open");
    }
  });
}

function initialize() {
  initializeCustomCatalog();
  populateBrandSelect(dom.garageBrand);
  populateBrandSelect(dom.modalBikeBrand);
  populateYearSelect(dom.garageYear);
  populateYearSelect(dom.modalBikeYear);
  initializeFilters();
  initializeBikeSelectors();
  renderHomeSystems();
  renderQuote();
  bindEvents();
  startStoreRotation();
  const initialView = location.hash.replace("#", "") || "inicio";
  openView(initialView);
}

initialize();
