import React, { useState } from 'react';
import { 
  Send, 
  MapPin, 
  Phone, 
  Mail, 
  MessageCircle, 
  Sparkles, 
  Check, 
  CreditCard,
  ShieldCheck
} from 'lucide-react';
import { STORES } from '../data/stores';

export default function Footer({ onOpenPolicy, onSelectCategory, onScrollToStores }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
    }
  };

  return (
    <footer className="bg-stone-950 text-stone-300 border-t border-stone-800">
      
      {/* Newsletter Strip (Sur La Table style) */}
      <div className="border-b border-stone-800/80 bg-stone-900/60 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            
            <div className="max-w-xl text-center lg:text-left">
              <span className="text-xs uppercase font-bold tracking-[0.2em] text-gold-400 block mb-1">
                Club de Pasteleros & Chocolateros
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Recibe 10% de Descuento en tu Primer Pedido
              </h3>
              <p className="text-stone-400 text-xs sm:text-sm mt-1">
                Inscríbete para acceder a lanzamientos exclusivos de Callebaut, ofertas flash y recetas mensuales.
              </p>
            </div>

            {/* Newsletter Form */}
            <div className="w-full lg:w-auto min-w-[320px] sm:min-w-[400px]">
              {subscribed ? (
                <div className="p-4 rounded-2xl bg-cherry-950 border border-cherry-700 text-center animate-scaleIn">
                  <div className="flex items-center justify-center gap-2 text-gold-300 font-bold text-sm mb-1">
                    <Check className="w-4 h-4" />
                    <span>¡Inscripción Exitosa!</span>
                  </div>
                  <p className="text-xs text-stone-200">
                    Usa tu cupón <strong className="bg-cherry-800 px-2 py-0.5 rounded text-white font-mono">CHERRY10</strong> en el checkout para un 10% OFF.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2">
                  <input
                    type="email"
                    required
                    placeholder="Ingresa tu correo electrónico..."
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="flex-1 px-4 py-3 rounded-full bg-stone-800 border border-stone-700 text-white text-xs placeholder-stone-400 focus:outline-none focus:border-cherry-600"
                  />
                  <button
                    type="submit"
                    className="px-6 py-3 rounded-full bg-cherry-700 hover:bg-cherry-600 text-white font-bold text-xs uppercase tracking-wider transition-colors flex items-center gap-1.5 shadow-md flex-shrink-0 cursor-pointer"
                  >
                    <span>Unirme</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>

          </div>
        </div>
      </div>

      {/* Main Footer Directory */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Col 1: Brand & Central Contact */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-cherry-700 text-white flex items-center justify-center text-xl shadow">
                🍒
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-2xl font-bold text-white tracking-tight">
                  Cherry Chile
                </span>
                <span className="text-[10px] uppercase tracking-widest text-stone-400">
                  Importadora SpA
                </span>
              </div>
            </div>

            <p className="text-xs text-stone-400 leading-relaxed">
              Más de 15 años abasteciendo a los mejores chocolateros, pasteleros y restaurantes de Chile con insumos de clase mundial.
            </p>

            <div className="space-y-2 text-xs text-stone-300 pt-2">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-cherry-500 flex-shrink-0" />
                <span>+56 2 2235 1356 / +56 2 2274 3122</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-cherry-500 flex-shrink-0" />
                <span>contacto@cherrychile.cl</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-cherry-500 flex-shrink-0" />
                <span>Providencia, Santiago de Chile</span>
              </div>
            </div>
          </div>

          {/* Col 2: The 3 Manuel Montt Stores */}
          <div className="space-y-3">
            <h4 className="font-serif text-lg font-bold text-white tracking-wide">
              Nuestras 3 Tiendas
            </h4>
            <div className="space-y-3 text-xs">
              {STORES.map((s) => (
                <div 
                  key={s.id}
                  onClick={onScrollToStores}
                  className="p-2.5 rounded-xl bg-stone-900 border border-stone-800/80 hover:border-stone-700 cursor-pointer transition-colors"
                >
                  <strong className="text-white block font-sans">Manuel Montt #{s.number}</strong>
                  <span className="text-stone-400 block text-[11px] mt-0.5">{s.specialty}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Col 3: Customer Service & Policies */}
          <div className="space-y-3">
            <h4 className="font-serif text-lg font-bold text-white tracking-wide">
              Servicio al Cliente
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => onOpenPolicy('envios')}
                  className="text-stone-400 hover:text-white transition-colors"
                >
                  Envíos, Despachos & Retiro
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenPolicy('cambios')}
                  className="text-stone-400 hover:text-white transition-colors"
                >
                  Cambios & Garantía Oficial
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenPolicy('faq')}
                  className="text-stone-400 hover:text-white transition-colors"
                >
                  Preguntas Frecuentes (FAQ)
                </button>
              </li>
              <li>
                <a
                  href="https://api.whatsapp.com/send?phone=56998185589&text=Hola%20Cherry%20Chile,%20quisiera%20solicitar%20cotización%20mayorista"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-stone-400 hover:text-emerald-400 transition-colors flex items-center gap-1.5"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Cotización Mayorista WhatsApp</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Payment Badges & Social Links */}
          <div className="space-y-4">
            <h4 className="font-serif text-lg font-bold text-white tracking-wide">
              Pago Seguro & Redes
            </h4>
            
            <p className="text-xs text-stone-400 leading-relaxed">
              Aceptamos Webpay Plus, Redcompra, Visa, Mastercard y hasta 6 cuotas sin interés con Mercado Pago.
            </p>

            {/* Payment icons */}
            <div className="flex flex-wrap gap-2 text-[10px] font-mono font-bold text-stone-400">
              <span className="px-2.5 py-1 rounded bg-stone-900 border border-stone-800">WEBPAY+</span>
              <span className="px-2.5 py-1 rounded bg-stone-900 border border-stone-800">MERCADO PAGO</span>
              <span className="px-2.5 py-1 rounded bg-stone-900 border border-stone-800">REDCOMPRA</span>
              <span className="px-2.5 py-1 rounded bg-stone-900 border border-stone-800">TRANSFERENCIA</span>
            </div>

            {/* Social icons with crisp SVG paths */}
            <div className="pt-2 flex items-center gap-3">
              <a
                href="https://www.instagram.com/cherry_chile"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-stone-900 hover:bg-cherry-700 text-stone-300 hover:text-white flex items-center justify-center transition-colors"
                title="Instagram Cherry Chile"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a
                href="https://www.facebook.com/cherrychilespa"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-stone-900 hover:bg-cherry-700 text-stone-300 hover:text-white flex items-center justify-center transition-colors"
                title="Facebook Cherry Chile"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.374 14.5 5 15.5 5H18V0h-3.808C10.595 0 9 1.583 9 4.615V8z"/>
                </svg>
              </a>
              <a
                href="https://api.whatsapp.com/send?phone=56998185589"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-stone-900 hover:bg-emerald-600 text-stone-300 hover:text-white flex items-center justify-center transition-colors"
                title="WhatsApp Directo"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Legal bar */}
        <div className="mt-12 pt-8 border-t border-stone-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-4">
          <div>
            Cherry Chile Importadora SpA © 2026. Todos los derechos reservados.
          </div>
          <div className="flex items-center gap-4 text-stone-400">
            <span>Términos y Condiciones</span>
            <span>•</span>
            <span>Privacidad de Datos</span>
            <span>•</span>
            <span>Hecho para Pasteleros & Chocolateros</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
