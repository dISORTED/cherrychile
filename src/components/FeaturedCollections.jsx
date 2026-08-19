import React from 'react';
import { ArrowRight } from 'lucide-react';
import imgChocolateria from '../assets/images/col_chocolates.jpg';
import imgKitchenAid from '../assets/images/col_kitchenaid.jpg';
import imgMoldes from '../assets/images/col_molds_piping.jpg';
import imgEmpaques from '../assets/images/col_cake_boxes.jpg';

export default function FeaturedCollections({ onSelectCategory }) {
  const collections = [
    {
      id: 'chocolateria',
      title: 'Callebaut & Chocolatería',
      subtitle: 'La pureza del cacao belga y coberturas de alto rendimiento.',
      image: imgChocolateria,
      badge: 'NUEVO',
      badgeColor: 'bg-blue-600 text-white'
    },
    {
      id: 'electricos',
      title: 'KitchenAid & Batidoras',
      subtitle: 'El ícono de potencia y elegancia para tu taller pastelero.',
      image: imgKitchenAid,
      badge: 'HASTA 6 CUOTAS',
      badgeColor: 'bg-stone-900 text-gold-300'
    },
    {
      id: 'reposteria',
      title: 'Moldes Platinum & Aerógrafos',
      subtitle: 'Diseños 3D Pavoni y acabados terciopelo con aerografía.',
      image: imgMoldes,
      badge: 'CHEF CHOICE',
      badgeColor: 'bg-cherry-700 text-white'
    },
    {
      id: 'desechables',
      title: 'Empaques & Cajas de Tortas',
      subtitle: 'Cajas con visor, blondas doradas y envases para delivery.',
      image: imgEmpaques,
      badge: 'VENTA MAYORISTA',
      badgeColor: 'bg-amber-600 text-white'
    }
  ];

  return (
    <section className="py-16 sm:py-20 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading (Sur La Table Style) */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="text-xs uppercase font-bold tracking-[0.2em] text-cherry-700 block mb-2">
            Curaduría de Especialidades
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-900 tracking-tight">
            Fundir, Hornear, Crear & Empacar
          </h2>
          <p className="text-stone-600 text-sm sm:text-base mt-3">
            Las cuatro categorías esenciales seleccionadas por nuestros maestros pasteleros.
          </p>
        </div>

        {/* 4-Column Card Grid (Exact Sur La Table Pattern from Screenshot 2) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {collections.map((item) => (
            <div
              key={item.id}
              onClick={() => onSelectCategory(item.id)}
              className="group cursor-pointer flex flex-col"
            >
              {/* Image Container with rounded-3xl corners & Badge */}
              <div className="relative aspect-square w-full rounded-3xl overflow-hidden bg-stone-200 shadow-md transition-all duration-500 group-hover:shadow-xl group-hover:-translate-y-1">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-108"
                />
                
                {/* Floating pill badge on top left (Like the NEW badge in Sur La Table) */}
                {item.badge && (
                  <div className="absolute top-3.5 left-3.5">
                    <span className={`text-[11px] font-extrabold tracking-wider uppercase px-3 py-1 rounded-full shadow-md ${item.badgeColor}`}>
                      {item.badge}
                    </span>
                  </div>
                )}

                {/* Subtle overlay button on hover */}
                <div className="absolute inset-0 bg-stone-950/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="px-5 py-2.5 rounded-full bg-white/95 text-stone-900 font-bold text-xs tracking-wider uppercase shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    Ver Colección
                  </span>
                </div>
              </div>

              {/* Title & Subtitle below card */}
              <div className="mt-4 flex flex-col">
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-stone-900 group-hover:text-cherry-800 transition-colors flex items-center justify-between">
                  <span>{item.title}</span>
                  <ArrowRight className="w-4 h-4 text-stone-400 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </h3>
                <p className="text-xs sm:text-sm text-stone-500 mt-1 leading-relaxed">
                  {item.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
