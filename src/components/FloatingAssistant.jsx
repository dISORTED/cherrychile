import React, { useState } from 'react';
import { 
  MessageCircle, 
  X, 
  Sparkles, 
  Store, 
  Clock, 
  Truck, 
  CreditCard, 
  ArrowRight,
  HelpCircle
} from 'lucide-react';
import { STORES } from '../data/stores';

export default function FloatingAssistant({ onOpenPolicy, onScrollToStores }) {
  const [isOpen, setIsOpen] = useState(false);
  const [chatResponse, setChatResponse] = useState(null);

  const prompts = [
    {
      id: 'stores',
      title: '📍 ¿Dónde están ubicadas las tiendas?',
      response: 'Contamos con 3 locales en Providencia: Manuel Montt #062 (Repostería), #077 (Empaques y Desechables) y #088 (Chocolatería y Maquinaria). Horario: Lun-Vie 09:30 a 18:30 y Sáb 10:00 a 14:30.',
      action: () => onScrollToStores()
    },
    {
      id: 'shipping',
      title: '🚚 ¿Cómo funcionan los envíos a regiones?',
      response: 'Despachamos a todo Chile mediante Starken, Blue Express y Chilexpress. En Santiago tenemos despacho gratis por compras sobre $50.000 y retiro gratis en Manuel Montt.'
    },
    {
      id: 'cuotas',
      title: '💳 ¿Puedo pagar en cuotas sin interés?',
      response: '¡Sí! Puedes pagar en hasta 6 cuotas sin interés usando Mercado Pago o tarjetas de crédito a través de Webpay Plus.'
    },
    {
      id: 'whatsapp',
      title: '💬 Hablar con un asesor en WhatsApp',
      response: 'Te conectamos con nuestra central de ventas de Manuel Montt #088.',
      action: () => {
        window.open('https://api.whatsapp.com/send?phone=56998185589&text=Hola%20Cherry%20Chile,%20necesito%20asesoría%20con%20mi%20pedido', '_blank');
      }
    }
  ];

  const handleSelectPrompt = (p) => {
    setChatResponse(p.response);
    if (p.action) {
      p.action();
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      
      {/* Pop-up Box */}
      {isOpen && (
        <div className="mb-3 w-80 sm:w-96 bg-white rounded-3xl shadow-2xl border border-stone-200 overflow-hidden animate-scaleIn flex flex-col">
          {/* Header */}
          <div className="p-4 bg-cherry-800 text-white flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-lg">
                🍒
              </div>
              <div>
                <h4 className="font-bold text-xs">Asistente Virtual Cherry</h4>
                <span className="text-[10px] text-cherry-200 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                  En línea para ayudarte
                </span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 text-white/70 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Body */}
          <div className="p-4 bg-stone-50 max-h-80 overflow-y-auto space-y-3 text-xs">
            
            {/* Assistant Welcome Message */}
            <div className="p-3 bg-white rounded-2xl border border-stone-200 text-stone-700 shadow-2xs">
              ¡Hola! Soy tu asistente de <strong>Cherry Chile</strong>. Selecciona una consulta rápida o habla directo con nuestro equipo:
            </div>

            {/* Response if clicked */}
            {chatResponse && (
              <div className="p-3 bg-cherry-50 rounded-2xl border border-cherry-200 text-cherry-950 font-medium animate-fadeIn">
                {chatResponse}
              </div>
            )}

            {/* Quick Prompts */}
            <div className="space-y-1.5 pt-1">
              {prompts.map((p) => (
                <button
                  key={p.id}
                  onClick={() => handleSelectPrompt(p)}
                  className="w-full text-left p-2.5 rounded-xl border border-stone-200 bg-white hover:bg-cherry-50 hover:border-cherry-300 text-stone-800 font-semibold transition-all flex items-center justify-between group"
                >
                  <span className="text-[11px]">{p.title}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-stone-400 group-hover:text-cherry-700 group-hover:translate-x-0.5 transition-all" />
                </button>
              ))}
            </div>

          </div>

          {/* Footer with Direct WhatsApp */}
          <div className="p-3 bg-white border-t border-stone-200">
            <button
              onClick={() => {
                window.open('https://api.whatsapp.com/send?phone=56998185589&text=Hola%20Cherry%20Chile,%20quisiera%20asesoría', '_blank');
              }}
              className="w-full py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-colors flex items-center justify-center gap-1.5 shadow-sm"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Chatear por WhatsApp Directo</span>
            </button>
          </div>
        </div>
      )}

      {/* Floating Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Abrir asistente de ayuda"
        className="group relative flex items-center gap-2.5 px-4 py-3 rounded-full bg-cherry-700 hover:bg-cherry-800 text-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 cursor-pointer"
      >
        <span className="text-xl">🍒</span>
        <span className="text-xs font-bold tracking-wide hidden sm:inline">
          ¿Dudas? Ayuda en Vivo
        </span>
        <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-emerald-400 border-2 border-white animate-pulse" />
      </button>

    </div>
  );
}
