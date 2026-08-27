MOTO REPUESTOS ADRIAN Y NICOLE
Versión minimalista del catálogo web

ARCHIVOS PRINCIPALES
- index.html: página principal; requiere conservar la carpeta completa.
- index-completo.html: versión autosuficiente; puede abrirse sola.
- styles.css: diseño visual.
- app.js: marcas, modelos, repuestos y funciones.
- catalogo-productos.js: cascos, aceites y accesorios editables.

FUNCIONES INCLUIDAS
1. Inicio minimalista con categorías separadas.
2. Selector "Mi moto" por marca, modelo y año opcional.
3. La moto seleccionada se guarda en el navegador.
4. Buscador general con sugerencias y sinónimos comunes.
5. Catálogo de repuestos con filtros, imágenes de referencia y paginación.
6. Catálogo de aceites por tipo, viscosidad y presentación.
7. Catálogo de cascos con filtros por marca y precio.
8. Catálogo editable de accesorios.
9. Lista de cotización para enviar varios productos en un solo WhatsApp.
10. Cambio automático entre Moto Repuestos Adrian y Moto Repuestos Nicole.

CÓMO AGREGAR CASCOS
Abre catalogo-productos.js y agrega un bloque dentro de HELMET_CATALOG:

{
  name: "Nombre del casco",
  image: "images/cascos/nombre-imagen.webp",
  brand: "Marca nueva",
  price: 450
}

Una marca nueva aparecerá automáticamente en el filtro.

CÓMO AGREGAR ACCESORIOS
Agrega un bloque dentro de ACCESSORY_CATALOG:

{
  name: "Nombre del accesorio",
  emoji: "🧤",
  image: "",
  category: "Protección",
  brand: "Marca",
  price: 150
}

Si tienes fotografía, escribe su ruta en image. Si no, puedes dejar image vacío y usar emoji.

WHATSAPP
Número configurado: +502 3650 0543
Puedes cambiarlo en app.js, en la constante WHATSAPP_NUMBER.

MARCA PERSONALIZADA
-------------------
En el selector "Marca", elige "+ Agregar marca personalizada".
Escribe el nombre de la marca y presiona "Agregar marca".
La nueva marca aparecerá junto con ITALIKA, HONDA, SUZUKI y las demás.
Luego escribe el modelo. Tanto la marca como los modelos personalizados
se guardan en el navegador para utilizarlos en futuras cotizaciones.
