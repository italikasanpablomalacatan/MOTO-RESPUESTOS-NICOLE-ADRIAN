/* =============================================================
   CATÁLOGOS EDITABLES
   =============================================================
   CASCOS:
   - name: nombre del casco
   - image: ruta o nombre de la imagen
   - brand: marca; una marca nueva aparece automáticamente en filtros
   - price: precio numérico, sin Q ni comas

   ACCESORIOS:
   - name, image, category, brand y price
   - También puedes usar emoji en lugar de image.
   ============================================================= */

window.HELMET_CATALOG = [
  {
    name: "Casco X One Negro",
    image: "images/cascos/casco-xone-negro.svg",
    brand: "X One",
    price: 375
  },
  {
    name: "Casco X One Azul",
    image: "images/cascos/casco-xone-azul.svg",
    brand: "X One",
    price: 375
  },
  {
    name: "Casco Freedom Urban",
    image: "images/cascos/casco-freedom-urban.svg",
    brand: "Freedom",
    price: 425
  }
];

window.OIL_CATALOG = [
  {
    id: "2t-mineral",
    engineType: "2 tiempos",
    grade: "Mineral",
    standard: "Uso general 2T",
    presentations: ["500 ml", "1 litro"],
    description: "Para motores 2T que mezclan aceite con combustible."
  },
  {
    id: "2t-semi",
    engineType: "2 tiempos",
    grade: "Semisintético",
    standard: "JASO FC / FD",
    presentations: ["500 ml", "1 litro"],
    description: "Mayor limpieza y protección para motores 2T."
  },
  {
    id: "2t-sintetico",
    engineType: "2 tiempos",
    grade: "Sintético",
    standard: "Alto desempeño 2T",
    presentations: ["500 ml", "1 litro"],
    description: "Protección avanzada para motores 2T exigentes."
  },
  {
    id: "4t-5w40",
    engineType: "4 tiempos",
    grade: "5W-40",
    standard: "Multigrado",
    presentations: ["1 litro", "4 litros"],
    description: "Fluidez en arranque y protección a alta temperatura."
  },
  {
    id: "4t-10w30",
    engineType: "4 tiempos",
    grade: "10W-30",
    standard: "Multigrado",
    presentations: ["946 ml", "1 litro", "4 litros"],
    description: "Opción común para motores modernos y uso diario."
  },
  {
    id: "4t-10w40",
    engineType: "4 tiempos",
    grade: "10W-40",
    standard: "Multigrado",
    presentations: ["946 ml", "1 litro", "4 litros"],
    description: "Equilibrio entre arranque, temperatura y protección."
  },
  {
    id: "4t-15w40",
    engineType: "4 tiempos",
    grade: "15W-40",
    standard: "Multigrado",
    presentations: ["1 litro", "4 litros"],
    description: "Protección para uso cotidiano y clima cálido."
  },
  {
    id: "4t-20w40",
    engineType: "4 tiempos",
    grade: "20W-40",
    standard: "Multigrado",
    presentations: ["1 litro", "4 litros"],
    description: "Viscosidad para motores que trabajan a temperatura elevada."
  },
  {
    id: "4t-20w50",
    engineType: "4 tiempos",
    grade: "20W-50",
    standard: "Multigrado",
    presentations: ["946 ml", "1 litro", "4 litros"],
    description: "Mayor cuerpo y protección en clima cálido o uso intenso."
  },
  {
    id: "transmision-80w90",
    engineType: "Transmisión",
    grade: "80W-90",
    standard: "Aceite para engranajes",
    presentations: ["1 litro", "4 litros"],
    description: "Para transmisiones y cajas que requieren aceite de engranajes."
  }
];

window.ACCESSORY_CATALOG = [
  {
    name: "Guantes para motociclista",
    emoji: "🧤",
    image: "",
    category: "Protección",
    brand: "Genérico",
    price: 0
  },
  {
    name: "Traje impermeable",
    emoji: "🌧️",
    image: "",
    category: "Lluvia",
    brand: "Ciclón",
    price: 0
  },
  {
    name: "Candado para disco",
    emoji: "🔒",
    image: "",
    category: "Seguridad",
    brand: "Genérico",
    price: 0
  },
  {
    name: "Soporte para teléfono",
    emoji: "📱",
    image: "",
    category: "Comodidad",
    brand: "Genérico",
    price: 0
  },
  {
    name: "Cobertor para motocicleta",
    emoji: "🛡️",
    image: "",
    category: "Cuidado",
    brand: "Genérico",
    price: 0
  },
  {
    name: "Lubricante para cadena",
    emoji: "⛓️",
    image: "",
    category: "Mantenimiento",
    brand: "Genérico",
    price: 0
  }
];
