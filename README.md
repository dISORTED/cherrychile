# 🍒 Cherry Chile - Plataforma Web E-Commerce & Cotizador Gourmet

Recreación y modernización integral del sitio web oficial de **Cherry Chile Importadora SpA**, diseñada con los más altos estándares visuales y de conversión de la industria, fusionando el estilo editorial de **[Sur La Table](https://www.surlatable.com/)** con la potencia de e-commerce y adaptación local de **[Kitchen Center](https://www.kitchencenter.cl/)**.

---

## 🌟 Características Destacadas del Proyecto

### 1. 🎨 Diseño Editorial Culinario (Inspiración Sur La Table)
* **Hero Banner Inmersivo con Floating Card:** Tarjeta flotante con esquinas redondeadas (`rounded-3xl`), doble botón píldora (*Call to Action*) y fotografía gastronómica de alta definición.
* **Curaduría de Especialidades (Grilla 4 Columnas):** Tarjetas de colecciones con bordes redondeados, badges en esquina (*NUEVO, BESTSELLER, 6 CUOTAS, MAYORISTA*), zoom sutil y títulos con tipografía Serif clásica (*Cormorant Garamond* / *Playfair Display*).
* **Sección de Inspiración & Técnicas:** Guías maestras de pastelería (*Templado de chocolate Callebaut, Macarons con harina de almendras, Masa madre en Cocotte de hierro*).

### 2. ⚡ Potencia E-Commerce & Confianza Chilena (Inspiración Kitchen Center)
* **Cálculo de Cuotas en Tiempo Real:** Desglose automático de hasta **6 cuotas sin interés** en CLP con Mercado Pago y Webpay Plus en cada tarjeta de producto y en el carro.
* **Módulo Multitienda Manuel Montt:** Tarjetas interactivas para las 3 sucursales de Providencia:
  * **Manuel Montt #062:** Repostería, Pastelería, Colorantes & Harinas.
  * **Manuel Montt #077:** Empaques, Cajas de Tortas & Descartables.
  * **Manuel Montt #088:** Chocolatería Belga & Maquinaria KitchenAid.
  * Indicador de estado en vivo (**Abierto / Cerrado**) según la hora local de Santiago.
* **Barra de Beneficios (Trust Bar):** Despachos a todo Chile (Starken, Blue Express), retiro gratis en tienda y asesoría técnica personalizada.

### 3. 🛍️ Carro de Compras & Cotizador Híbrido WhatsApp
* **Medidor de Envío Gratis:** Barra de progreso dinámica que indica cuánto falta para envío gratis en RM.
* **Doble Modo de Checkout:**
  1. **Cotizar por WhatsApp:** Genera el mensaje formateado con los productos, variantes, cantidades y totales listo para enviar al equipo de ventas.
  2. **Checkout Seguro Simulado (Webpay / Mercado Pago):** Pasarela interactiva de 3 pasos (Datos, Pago, Confirmación) con celebración de **confetti**, número de orden generado e impresión de comprobante.
* **Buscador Predictivo en Tiempo Real:** Modal con sugerencias instantáneas y atajos rápidos de búsqueda.
* **Asistente Virtual Flotante (Wizybot style):** Widget de consultas rápidas para stock, horarios y contacto directo.

---

## 🛠️ Stack Tecnológico

* **Frontend:** React 18
* **Build Tool:** Vite 5
* **Estilos:** Tailwind CSS 3 (con paleta personalizada `cherry`, `gold`, `cream`)
* **Iconografía:** Lucide React
* **Efectos Visuales:** Canvas-Confetti
* **Tipografías:** Cormorant Garamond (Google Fonts) + Plus Jakarta Sans

---

## 🚀 Cómo Ejecutar el Proyecto

### Requisitos Previos
* Node.js v18+ y npm instalados en el equipo.

### Paso 1: Instalar dependencias
Abre una terminal PowerShell en la carpeta del proyecto:
```powershell
cd C:\Users\secheverria\Desktop\cherrychile
npm.cmd install
```

### Paso 2: Iniciar servidor de desarrollo
```powershell
npm.cmd run dev
```
La aplicación se abrirá automáticamente en tu navegador en `http://localhost:3000`.

### Paso 3: Generar build de producción
```powershell
npm.cmd run build
```
Generará la carpeta optimizada `dist/` lista para ser desplegada en **Vercel**, **Netlify**, **GitHub Pages** o cualquier servidor web.

---

## 📂 Estructura del Código

```
cherrychile/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── README.md
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── index.css
│   ├── data/
│   │   ├── products.js       # Catálogo con precios CLP, SKUs, variantes y stock
│   │   ├── categories.js     # Categorías oficiales con badges
│   │   ├── stores.js         # Sucursales de Manuel Montt #062, #077, #088
│   │   ├── recipes.js        # Artículos y técnicas estilo Sur La Table
│   │   └── brands.js         # Marcas aliadas (Callebaut, KitchenAid, etc.)
│   ├── components/
│   │   ├── AnnouncementBar.jsx
│   │   ├── Header.jsx
│   │   ├── HeroSection.jsx
│   │   ├── ValueProps.jsx
│   │   ├── FeaturedCollections.jsx
│   │   ├── BrandCarousel.jsx
│   │   ├── ProductCatalog.jsx
│   │   ├── ProductCard.jsx
│   │   ├── QuickViewModal.jsx
│   │   ├── StoreLocator.jsx
│   │   ├── RecipeSection.jsx
│   │   ├── CartDrawer.jsx
│   │   ├── CheckoutModal.jsx
│   │   ├── SearchModal.jsx
│   │   ├── WishlistDrawer.jsx
│   │   ├── FloatingAssistant.jsx
│   │   ├── PolicyModal.jsx
│   │   └── Footer.jsx
│   └── utils/
│       └── formatters.js     # Formato $ CLP, cuotas y descuentos
```

---

Desarrollado con dedicación y excelencia para la presentación y portafolio profesional de **Cherry Chile**.
