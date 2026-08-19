// Local image imports (bundled by Vite)
import imgCallebauts811   from '../assets/images/col_chocolates.jpg';
import imgCallebautW2     from '../assets/images/prod_callebaut_w2.jpg';
import imgCoverturaMM     from '../assets/images/chocolate_callets_chips.jpg';
import imgTempladora      from '../assets/images/prod_choc_templadora.jpg';
import imgKitchenAid      from '../assets/images/col_kitchenaid.jpg';
import imgVitamix         from '../assets/images/prod_vitamix.jpg';
import imgMioMat          from '../assets/images/prod_miomat.jpg';
import imgWafflera        from '../assets/images/belgian_waffles.jpg';
import imgMolde3D         from '../assets/images/col_molds_piping.jpg';
import imgAerografo       from '../assets/images/col_molds_piping.jpg';
import imgColorantes      from '../assets/images/french_macarons.jpg';
import imgCocotte         from '../assets/images/prod_cocotte.jpg';
import imgBateria         from '../assets/images/prod_men_bateria_fantuzzi.jpg';
import imgCajasTorta      from '../assets/images/col_cake_boxes.jpg';
import imgBlondas         from '../assets/images/prod_emp_blondas.jpg';

export const PRODUCTS = [
  {
    id: 'choc-001',
    name: 'Chocolate Negro Belga 54.5% Callets 811 Callebaut',
    brand: 'Callebaut',
    category: 'chocolateria',
    price: 18990,
    originalPrice: 22990,
    rating: 4.9,
    reviewCount: 48,
    badge: 'MAS VENDIDO',
    inStock: true,
    sku: 'CHOC-CAL-811-1K',
    image: imgCallebauts811,
    secondaryImage: imgCallebauts811,
    description: 'El icónico chocolate bitter belga de Callebaut. Con 54.5% de sólidos de cacao, ofrece un equilibrio perfecto entre amargor y dulzor con sutiles notas frutales y avainilladas. Ideal para bombones, ganaches, mousses y horneados.',
    variants: [
      { id: 'v1', name: 'Formato 1 kg', price: 18990, originalPrice: 22990 },
      { id: 'v2', name: 'Formato 2.5 kg', price: 42990, originalPrice: 48990 }
    ],
    features: ['Fluidez estándar (3 gotas)', '54.5% Cacao mínimo', 'Origen Bélgica certificado', '100% manteca de cacao pura'],
    storeAvailability: ['062', '088']
  },
  {
    id: 'choc-002',
    name: 'Chocolate Blanco Belga W2 28% Callebaut',
    brand: 'Callebaut',
    category: 'chocolateria',
    price: 19990,
    originalPrice: 23990,
    rating: 4.8,
    reviewCount: 36,
    badge: 'CHEF CHOICE',
    inStock: true,
    sku: 'CHOC-CAL-W2-1K',
    image: imgCallebautW2,
    secondaryImage: imgCallebautW2,
    description: 'El chocolate blanco más famoso del mundo. Sabor equilibrado a leche entera y caramelo suave con textura cremosa inolvidable. Fluidez perfecta para moldeado y glaseados espejo.',
    variants: [
      { id: 'v1', name: 'Formato 1 kg', price: 19990, originalPrice: 23990 },
      { id: 'v2', name: 'Formato 2.5 kg', price: 44990, originalPrice: 51990 }
    ],
    features: ['28% manteca de cacao', 'Notas lácteas y de vainilla natural', 'Fluidez 3 gotas', 'Importado de Bélgica'],
    storeAvailability: ['062', '088']
  },
  {
    id: 'choc-003',
    name: 'Cobertura Semiamarga en Gotas Caravella Master Martini',
    brand: 'Master Martini',
    category: 'chocolateria',
    price: 9490,
    originalPrice: 11990,
    rating: 4.7,
    reviewCount: 29,
    badge: 'OFERTA -20%',
    inStock: true,
    sku: 'CHOC-MM-CAR-1K',
    image: imgCoverturaMM,
    secondaryImage: imgCallebauts811,
    description: 'Cobertura sucedánea de alta calidad en formato gotas. No requiere templado, logrando un brillo excepcional y crujido rápido al enfriar. Ideal para alfajores, cake pops y bañado de frutas.',
    variants: [
      { id: 'v1', name: 'Bolsa 1 kg', price: 9490, originalPrice: 11990 },
      { id: 'v2', name: 'Caja Mayorista 10 kg', price: 84900, originalPrice: 99900 }
    ],
    features: ['No requiere templado previo', 'Brillo intenso y secado rápido', 'Punto de fusión suave en boca', 'Ideal para alta producción'],
    storeAvailability: ['062', '077', '088']
  },
  {
    id: 'choc-004',
    name: 'Templadora Digital Automática de Chocolate 3 Litros',
    brand: 'Cherry Pro',
    category: 'chocolateria',
    price: 189990,
    originalPrice: 229990,
    rating: 5.0,
    reviewCount: 14,
    badge: '6 CUOTAS',
    inStock: true,
    sku: 'ELEC-TEMP-03L',
    image: imgTempladora,
    secondaryImage: imgCallebauts811,
    description: 'Templadora eléctrica con control termostático digital de alta precisión. Cuba de acero inoxidable desmontable.',
    variants: [
      { id: 'v1', name: 'Capacidad 3 Litros', price: 189990, originalPrice: 229990 }
    ],
    features: ['Control PID digital', 'Cuba de acero inox grado 304', 'Potencia 250W', 'Garantía 1 año oficial'],
    storeAvailability: ['088']
  },
  {
    id: 'elec-001',
    name: 'Batidora de Pedestal Artisan 4.8L KitchenAid Empire Red',
    brand: 'KitchenAid',
    category: 'electricos',
    price: 489990,
    originalPrice: 569990,
    rating: 4.9,
    reviewCount: 62,
    badge: 'EXCLUSIVO',
    inStock: true,
    sku: 'ELEC-KA-ART-RED',
    image: imgKitchenAid,
    secondaryImage: imgKitchenAid,
    description: 'La batidora por excelencia en pastelerías del mundo. Motor de transmisión directa con 10 velocidades y movimiento planetario de 59 puntos de contacto.',
    variants: [
      { id: 'v1', name: 'Empire Red (Rojo)', price: 489990, originalPrice: 569990 },
      { id: 'v2', name: 'Almond Cream (Crema)', price: 489990, originalPrice: 569990 },
      { id: 'v3', name: 'Onyx Black (Negro)', price: 489990, originalPrice: 569990 }
    ],
    features: ['Capacidad 4.8 Litros', 'Construcción metálica pesada', 'Conexión para más de 15 aditamentos', 'Garantía 2 años'],
    storeAvailability: ['088']
  },
  {
    id: 'elec-002',
    name: 'Licuadora Profesional Explorian E310 Vitamix',
    brand: 'Vitamix',
    category: 'electricos',
    price: 399990,
    originalPrice: 459990,
    rating: 5.0,
    reviewCount: 28,
    badge: 'ALTO RENDIMIENTO',
    inStock: true,
    sku: 'ELEC-VIT-E310',
    image: imgVitamix,
    secondaryImage: imgVitamix,
    description: 'Motor de 2 caballos de fuerza de grado comercial para moler granos duros y elaborar pralinés ultra suaves.',
    variants: [
      { id: 'v1', name: 'Jarra 1.4 Litros Tritan sin BPA', price: 399990, originalPrice: 459990 }
    ],
    features: ['Cuchillas de acero templado', 'Control de velocidad variable + Pulso', 'Autolimpieza en 60 segundos', 'Garantía 5 años'],
    storeAvailability: ['088']
  },
  {
    id: 'elec-003',
    name: 'Máquina para Leches Vegetales MioMat',
    brand: 'MioMat',
    category: 'vegano',
    price: 139990,
    originalPrice: 169990,
    rating: 4.8,
    reviewCount: 41,
    badge: 'VEGANO',
    inStock: true,
    sku: 'ELEC-MIO-01',
    image: imgMioMat,
    secondaryImage: imgMioMat,
    description: 'Elabora leches vegetales caseras de almendras, avena, soya y coco en minutos con solo tocar un botón.',
    variants: [
      { id: 'v1', name: 'Modelo Pro Acero Inox', price: 139990, originalPrice: 169990 }
    ],
    features: ['Programas inteligentes automáticos', 'Jarra interior de acero inoxidable', 'Capacidad 1.3 Litros', 'Incluye jarro colador y recetario'],
    storeAvailability: ['062', '088']
  },
  {
    id: 'elec-004',
    name: 'Wafflera Giratoria Profesional Blanik BWM01',
    brand: 'Blanik',
    category: 'electricos',
    price: 42990,
    originalPrice: 54990,
    rating: 4.7,
    reviewCount: 33,
    badge: 'OFERTA',
    inStock: true,
    sku: 'ELEC-BLA-WAF',
    image: imgWafflera,
    secondaryImage: imgWafflera,
    description: 'Sistema rotatorio en 180° que distribuye la masa homogéneamente, logrando waffles belgas crujientes por fuera y esponjosos por dentro.',
    variants: [
      { id: 'v1', name: 'Estándar 1000W', price: 42990, originalPrice: 54990 }
    ],
    features: ['Rotación 180 grados', 'Placas antiadherentes reforzadas', 'Bandeja antigoteo removible', 'Termostato regulable'],
    storeAvailability: ['062', '077', '088']
  },
  {
    id: 'rep-001',
    name: 'Molde Silicona Platinum Pavoni 3D Esferas Múltiples',
    brand: 'Pavoni Italia',
    category: 'reposteria',
    price: 24990,
    originalPrice: 29990,
    rating: 4.9,
    reviewCount: 19,
    badge: 'NUEVO',
    inStock: true,
    sku: 'REP-PAV-ESF3D',
    image: imgMolde3D,
    secondaryImage: imgAerografo,
    description: 'Molde de silicona platinum 100% de grado alimentario europeo. Diseñado para semifríos y mousses de alta pastelería.',
    variants: [
      { id: 'v1', name: '6 Cavidades 65mm', price: 24990, originalPrice: 29990 },
      { id: 'v2', name: '15 Cavidades 40mm', price: 26990, originalPrice: 31990 }
    ],
    features: ['Soporta -40 hasta +250C', 'Apto para abatidor y horno', 'Libre de BPA', 'Diseño italiano'],
    storeAvailability: ['062', '088']
  },
  {
    id: 'rep-002',
    name: 'Kit Aerógrafo Profesional para Repostería con Mini Compresor',
    brand: 'Cherry Pro',
    category: 'reposteria',
    price: 64990,
    originalPrice: 79990,
    rating: 4.8,
    reviewCount: 25,
    badge: 'DESTACADO',
    inStock: true,
    sku: 'REP-AERO-KIT',
    image: imgAerografo,
    secondaryImage: imgMolde3D,
    description: 'Kit completo para degradados, pintura de bombones y cobertura terciopelo sobre tortas.',
    variants: [
      { id: 'v1', name: 'Kit Completo + Estuche', price: 64990, originalPrice: 79990 }
    ],
    features: ['Boquilla 0.3mm de alta precisión', '3 niveles de presión', 'Ultra liviano y portátil', 'Apto para colorantes'],
    storeAvailability: ['062', '088']
  },
  {
    id: 'rep-003',
    name: 'Set de 12 Colorantes Liposolubles en Polvo Cherry Intense',
    brand: 'Cherry Chile',
    category: 'reposteria',
    price: 16990,
    originalPrice: 19990,
    rating: 4.9,
    reviewCount: 52,
    badge: 'BEST SELLER',
    inStock: true,
    sku: 'REP-COL-LIPO-12',
    image: imgColorantes,
    secondaryImage: imgColorantes,
    description: 'Pigmentos concentrados liposolubles para teñir chocolate puro, manteca de cacao y ganaches sin alterar la consistencia.',
    variants: [
      { id: 'v1', name: 'Set 12 Colores x 10g', price: 16990, originalPrice: 19990 }
    ],
    features: ['100% Liposoluble', 'Colores vivos y resistentes al calor', 'No añade agua', 'Rendimiento profesional'],
    storeAvailability: ['062', '077', '088']
  },
  {
    id: 'men-001',
    name: 'Cocotte Olla de Hierro Fundido Esmaltada Cherry 24cm',
    brand: 'Cherry Gourmet',
    category: 'menaje',
    price: 69990,
    originalPrice: 89990,
    rating: 4.9,
    reviewCount: 38,
    badge: 'ESTILO SUR LA TABLE',
    inStock: true,
    sku: 'MEN-COC-24-RED',
    image: imgCocotte,
    secondaryImage: imgCocotte,
    description: 'Hierro fundido esmaltado. Retiene calor de manera insuperable para cocciones lentas y panes de masa madre.',
    variants: [
      { id: 'v1', name: '24 cm 4.2 Litros Cherry Red', price: 69990, originalPrice: 89990 },
      { id: 'v2', name: '28 cm 6.7 Litros Deep Burgundy', price: 89990, originalPrice: 109990 }
    ],
    features: ['Esmalte vitrificado multicapa', 'Apta para inducción gas y horno hasta 260C', 'Tapa con auto-rociado', 'Garantía de por vida'],
    storeAvailability: ['088']
  },
  {
    id: 'men-002',
    name: 'Batería de Cocina Antiadherente Granito 7 Piezas Fantuzzi',
    brand: 'Fantuzzi',
    category: 'menaje',
    price: 79990,
    originalPrice: 99990,
    rating: 4.6,
    reviewCount: 22,
    badge: 'OFERTA',
    inStock: true,
    sku: 'MEN-FAN-BAT-7',
    image: imgBateria,
    secondaryImage: imgCocotte,
    description: 'Juego completo de ollas y sartenes con revestimiento mineral tipo granito libre de PFOA.',
    variants: [
      { id: 'v1', name: 'Set 7 Piezas Granito Gris', price: 79990, originalPrice: 99990 }
    ],
    features: ['Antiadherente tricapa cerámico', 'Mangos soft-touch', 'Tapas de vidrio templado', 'Marca chilena'],
    storeAvailability: ['062', '088']
  },
  {
    id: 'emp-001',
    name: 'Pack x50 Cajas de Torta con Ventana 26x26x15',
    brand: 'Cherry Pack',
    category: 'desechables',
    price: 26990,
    originalPrice: 32990,
    rating: 4.9,
    reviewCount: 47,
    badge: 'MAYORISTA',
    inStock: true,
    sku: 'EMP-CAJ-TOR-26',
    image: imgCajasTorta,
    secondaryImage: imgCajasTorta,
    description: 'Cajas de cartulina reforzada blanca con visor panorámico. Armado rápido sin pegamento para tortas altas.',
    variants: [
      { id: 'v1', name: 'Pack x50 Unidades 26x26x15 cm', price: 26990, originalPrice: 32990 },
      { id: 'v2', name: 'Pack x100 Unidades 26x26x15 cm', price: 49990, originalPrice: 59990 }
    ],
    features: ['Cartulina grado alimenticio', 'Ventana de acetato cristalina', 'Estructura rígida apilable', 'Entrega inmediata tienda 077'],
    storeAvailability: ['062', '077']
  },
  {
    id: 'emp-002',
    name: 'Pack x100 Blondas Metalizadas Doradas 30 cm',
    brand: 'Cherry Pack',
    category: 'desechables',
    price: 14990,
    originalPrice: 17990,
    rating: 4.8,
    reviewCount: 31,
    badge: 'PREMIUM',
    inStock: true,
    sku: 'EMP-BLO-DOR-30',
    image: imgBlondas,
    secondaryImage: imgCajasTorta,
    description: 'Blondas de presentación con acabado laminado dorado brillante impermeable a la grasa y humedad.',
    variants: [
      { id: 'v1', name: 'Pack 100 Unidades 30 cm', price: 14990, originalPrice: 17990 }
    ],
    features: ['Resistente a la humedad y grasas', 'Borde troquelado fino', 'Color dorado reflectante', 'Aprobado contacto con alimentos'],
    storeAvailability: ['062', '077', '088']
  }
];
