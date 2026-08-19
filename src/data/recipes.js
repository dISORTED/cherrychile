import imgChocolate from '../assets/images/hero_culinary_scene.jpg';
import imgMacarons   from '../assets/images/french_macarons.jpg';
import imgCocotte    from '../assets/images/prod_cocotte.jpg';

export const RECIPES = [
  {
    id: 'rec-1',
    title: 'La Guía Definitiva del Templado de Chocolate por Siembra',
    category: 'Técnica de Chocolatería',
    time: '25 min',
    difficulty: 'Intermedio',
    image: imgChocolate,
    description: 'Aprende a controlar la curva térmica de la manteca de cacao para lograr bombones brillantes con crujido perfecto y desmolde instantáneo sin vetas blancas.',
    author: 'Chef Repostero Cherry Chile',
    recommendedProducts: ['choc-001', 'choc-004', 'rep-001']
  },
  {
    id: 'rec-2',
    title: 'Macarons Franceses Perfectos con Harina de Almendras Extra Fina',
    category: 'Pastelería Clásica',
    time: '45 min',
    difficulty: 'Avanzado',
    image: imgMacarons,
    description: 'El secreto del pie perfecto en tus macarons: técnica de merengue italiano, secado de conchas y control de humedad de horneado en tapete microperforado.',
    author: 'Academia Gastronómica Cherry',
    recommendedProducts: ['rep-003', 'elec-001']
  },
  {
    id: 'rec-3',
    title: 'Pan de Masa Madre en Cocotte de Hierro: Corteza Rústica',
    category: 'Panadería Artesanal',
    time: '50 min',
    difficulty: 'Fácil',
    image: imgCocotte,
    description: 'Cómo aprovechar el vapor sellado de una olla de hierro fundido esmaltada para lograr greñados espectaculares y una miga alveolada y suave.',
    author: 'Maestro Panadero',
    recommendedProducts: ['men-001']
  }
];
