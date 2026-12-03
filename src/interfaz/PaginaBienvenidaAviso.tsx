import React from 'react';
import { AlertTriangle, ArrowRight, FlaskConical, ShieldAlert } from 'lucide-react';
import { UpcLogo } from './InsigniaUPC';

interface PaginaBienvenidaAvisoProps {
  onContinue: () => void;
}

/**
 * Página de bienvenida inicial que se muestra siempre al ingresar al simulador.
 * Presenta el saludo institucional de la Universidad Popular del Cesar y advierte
 * explícitamente que se trata de un producto de prueba (versión preliminar).
 */
export const PaginaBienvenidaAviso: React.FC<PaginaBienvenidaAvisoProps> = ({ onContinue }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#FAF7F2] text-[#231F1C] p-4 sm:p-6 overflow-y-auto">
      {/* Fondo decorativo sutil */}
      <div
        className="pointer-events-none fixed inset-0 opacity-45"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 20%, rgba(45,122,100,0.14), transparent 45%), radial-gradient(circle at 80% 80%, rgba(217,119,6,0.12), transparent 45%)'
        }}
      />

      <div className="relative w-full max-w-2xl bg-[#FFFDF9]/95 backdrop-blur-md border border-[#DDD5C8] rounded-3xl shadow-[0_24px_60px_rgba(35,31,28,0.10)] p-6 sm:p-10 text-center space-y-6">
        {/* Cabecera institucional UPC */}
        <div className="flex flex-col items-center gap-3">
          <div className="p-3 bg-white border border-[#2D7A64]/30 rounded-2xl shadow-sm">
            <UpcLogo className="w-14 h-14 sm:w-16 sm:h-16" />
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2D7A64]/12 text-[#2D7A64] border border-[#2D7A64]/30 text-[11px] font-semibold tracking-wide uppercase">
            <FlaskConical className="w-3.5 h-3.5" />
            Facultad de Ingenierías y Tecnologías • UPC
          </span>
        </div>

        {/* Título de bienvenida */}
        <div className="space-y-2.5">
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#231F1C] leading-tight">
            Bienvenido al Simulador de Electromagnetismo de la Universidad Popular del Cesar
          </h1>
          <p className="text-sm text-[#5C554E] max-w-xl mx-auto leading-relaxed">
            Estación interactiva de laboratorios virtuales para explorar y medir fenómenos de
            Electrostática, Ley de Gauss, Capacitancia, Magnetostática, Dinámica de Lorentz 3D e
            Inducción de Faraday-Lenz.
          </p>
        </div>

        {/* Aviso destacado de producto de prueba */}
        <div className="text-left rounded-2xl bg-amber-50/90 border border-amber-300/90 p-4 sm:p-5 shadow-sm">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-xl bg-amber-100 border border-amber-300/70 text-amber-700 shrink-0 mt-0.5">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-sm font-bold text-amber-950">
                  Aviso importante: Producto de prueba
                </h2>
                <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded-full bg-amber-200/80 text-amber-950 border border-amber-300">
                  <ShieldAlert className="w-3 h-3" />
                  Versión preliminar
                </span>
              </div>
              <p className="text-xs sm:text-[13px] text-amber-950/90 leading-relaxed">
                Este simulador es un <strong>producto de prueba en desarrollo académico</strong> y{' '}
                <strong>no debe considerarse una versión final</strong>. Puede contener errores
                visuales, imprecisiones numéricas o comportamientos inesperados mientras continúa su
                proceso de revisión y mejora.
              </p>
            </div>
          </div>
        </div>

        {/* Botón principal para entrar */}
        <div className="pt-1 flex flex-col items-center gap-2">
          <button
            onClick={onContinue}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl bg-[#2D7A64] hover:bg-[#236250] text-white font-bold text-sm shadow-md hover:shadow-lg transition-all cursor-pointer"
          >
            <span>Entendido, ingresar al simulador</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <span className="text-[11px] text-[#7A7168]">
            Valledupar, Cesar • Universidad Popular del Cesar
          </span>
        </div>
      </div>
    </div>
  );
};
