import React from 'react';
import { Globe, Sun, Shield, Sparkles, X, Play, Info } from 'lucide-react';

interface ModalAnalogiaTierraProps {
  isOpen: boolean;
  onClose: () => void;
  onLaunchSimulation: () => void;
}

/**
 * Mini ventana pedagógica de la Sala 5 (Lorentz 3D).
 * Explica la analogía real entre el campo magnético de la Tierra (Magnetosfera)
 * y el viento solar 100 % en términos de magnetismo de partículas (Fuerza de Lorentz),
 * aclarando la diferencia física frente a los rayos ultravioleta (fotones neutros, q = 0).
 */
export const ModalAnalogiaTierra: React.FC<ModalAnalogiaTierraProps> = ({
  isOpen,
  onClose,
  onLaunchSimulation
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#231F1C]/45 backdrop-blur-sm p-4 overflow-y-auto"
      onClick={onClose}
      onPointerDown={(e) => e.stopPropagation()}
    >
      <div
        className="relative w-full max-w-2xl bg-[#FFFDF9] border border-[#DDD5C8] rounded-2xl shadow-2xl text-[#231F1C] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Cabecera */}
        <div className="flex items-center justify-between px-5 py-3.5 bg-[#FAF7F2] border-b border-[#E2D9CC]">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-sky-100 text-sky-700 border border-sky-200">
              <Globe className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-extrabold text-[#231F1C] leading-tight">
                Analogía Real: La Tierra vs. el Viento Solar
              </h2>
              <p className="text-[11px] text-[#5C554E]">
                Sala 5 • Magnetismo de Partículas y Fuerza de Lorentz en la Naturaleza
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#5C554E] hover:text-[#231F1C] hover:bg-[#EDE8DF] transition-colors cursor-pointer"
            title="Cerrar ventana"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Contenido pedagógico en 3 bloques claros */}
        <div className="p-5 space-y-3.5 max-h-[72vh] overflow-y-auto text-xs leading-relaxed">
          {/* Bloque 1: Campo magnético de la Tierra */}
          <div className="p-3.5 rounded-xl bg-[#FAF7F2] border border-[#E2D9CC] flex items-start gap-3">
            <div className="p-2 rounded-lg bg-teal-100 text-teal-700 border border-teal-200 shrink-0">
              <Shield className="w-4 h-4" />
            </div>
            <div className="space-y-1">
              <h3 className="font-bold text-[#231F1C] text-[13px]">
                1. ¿Cómo funciona el campo magnético de la Tierra? (Magnetosfera)
              </h3>
              <p className="text-[#4A4540]">
                El núcleo líquido de hierro y níquel de la Tierra genera corrientes eléctricas que
                actúan como un <strong>imán dipolar gigante</strong>. Sus líneas de campo magnético{' '}
                <strong className="font-mono">B⃗</strong> rodean el planeta y se concentran en los
                polos, creando una <strong>Botella Magnética natural</strong> alrededor de la Tierra.
              </p>
            </div>
          </div>

          {/* Bloque 2: Viento Solar vs Rayos UV */}
          <div className="p-3.5 rounded-xl bg-amber-50/85 border border-amber-200/90 flex items-start gap-3">
            <div className="p-2 rounded-lg bg-amber-100 text-amber-700 border border-amber-300 shrink-0">
              <Sun className="w-4 h-4" />
            </div>
            <div className="space-y-1">
              <h3 className="font-bold text-amber-950 text-[13px]">
                2. Viento Solar (partículas cargadas) vs. Rayos UV (fotones neutros)
              </h3>
              <p className="text-amber-950/90">
                El Sol expulsa continuamente <strong>viento solar</strong>: un chorro de{' '}
                <strong>protones (+q)</strong> y <strong>electrones (−q)</strong> a{' '}
                <span className="font-mono font-semibold">300–800 km/s</span>. Como tienen carga
                eléctrica (<span className="font-mono">q ≠ 0</span>), el campo magnético terrestre sí
                los desvía.
              </p>
              <p className="text-[11px] text-amber-900 bg-white/75 px-2.5 py-1.5 rounded-lg border border-amber-200/80 flex items-start gap-1.5">
                <Info className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Dato clave de física:</strong> Los <strong>rayos ultravioleta (UV)</strong>{' '}
                  son fotones sin carga (<span className="font-mono">q = 0</span>), por lo que{' '}
                  <span className="font-mono">F⃗ = 0 · (v⃗ × B⃗) = 0</span> y el campo magnético{' '}
                  <em>no</em> los desvía; de los rayos UV nos protege la{' '}
                  <strong>capa de ozono (O₃)</strong>.
                </span>
              </p>
            </div>
          </div>

          {/* Bloque 3: 100% en términos de magnetismo de partículas */}
          <div className="p-3.5 rounded-xl bg-sky-50/75 border border-sky-200/90 flex items-start gap-3">
            <div className="p-2 rounded-lg bg-sky-100 text-sky-700 border border-sky-200 shrink-0">
              <Sparkles className="w-4 h-4" />
            </div>
            <div className="space-y-1.5">
              <h3 className="font-bold text-sky-950 text-[13px]">
                3. Explicación 100 % en términos de Magnetismo de Partículas
              </h3>
              <ul className="space-y-1 text-sky-950/90 list-disc pl-4">
                <li>
                  <strong>Desviación por Lorentz:</strong> Al entrar al campo{' '}
                  <span className="font-mono font-semibold">B⃗</span>, cada partícula siente{' '}
                  <span className="font-mono font-semibold">F⃗ = q(v⃗ × B⃗)</span>, perpendicular a
                  su velocidad: no frena su rapidez, pero <strong>curva su trayectoria</strong>.
                </li>
                <li>
                  <strong>Hélices opuestas (Radio de Larmor):</strong> Los protones (
                  <strong className="text-rose-700">+q</strong>) y electrones (
                  <strong className="text-sky-700">−q</strong>) giran en{' '}
                  <strong>sentidos contrarios</strong> alrededor de las líneas de campo con radio{' '}
                  <span className="font-mono">r_L = m·v_⊥ / (|q|·B)</span>.
                </li>
                <li>
                  <strong>Cinturones de Van Allen y Auroras:</strong> Al acercarse a los polos,{' '}
                  <span className="font-mono">B</span> se intensifica y actúa como un{' '}
                  <strong>espejo magnético</strong> que hace rebotar las partículas de polo a polo.
                  Las que se filtran a la atmósfera polar generan las{' '}
                  <strong>auroras boreales y australes</strong>.
                </li>
              </ul>
            </div>
          </div>

          {/* Leyenda de la simulación 3D */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
            <div className="flex items-center gap-2 p-2 rounded-lg bg-rose-50 border border-rose-200/80 text-[11px]">
              <span className="w-3 h-3 rounded-full bg-[#D95B5F] shrink-0" />
              <span>
                <strong>Protón solar (+q):</strong> viene del Sol y se desvía a un costado sin tocar la Tierra
              </span>
            </div>
            <div className="flex items-center gap-2 p-2 rounded-lg bg-sky-50 border border-sky-200/80 text-[11px]">
              <span className="w-3 h-3 rounded-full bg-[#3E82AA] shrink-0" />
              <span>
                <strong>Electrón solar (−q):</strong> se desvía hacia el costado opuesto
              </span>
            </div>
            <div className="flex items-center gap-2 p-2 rounded-lg bg-purple-50 border border-purple-200/80 text-[11px]">
              <span className="w-3 h-3 rounded-full bg-[#A855F7] shrink-0" />
              <span>
                <strong>Partícula Van Allen (+q):</strong> atrapada rebotando entre los polos N y S
              </span>
            </div>
            <div className="flex items-center gap-2 p-2 rounded-lg bg-amber-50 border border-amber-200/80 text-[11px]">
              <span className="w-3 h-3 rounded-full bg-amber-500 shrink-0" />
              <span>
                <strong>Fotón UV (q = 0):</strong> cruza recto el campo B y lo absorbe la Capa de Ozono
              </span>
            </div>
          </div>
          <p className="text-[11px] text-[#5C554E] bg-[#FAF7F2] px-3 py-2 rounded-lg border border-[#E2D9CC]">
            💡 <strong>Experimento recomendado:</strong> Una vez en la escena 3D, baja el deslizador{' '}
            <strong>Campo Magnético (B_z) a 0.0 T</strong> en el panel derecho para ver cómo, sin
            magnetosfera, el viento solar impacta directamente contra la Tierra.
          </p>
        </div>

        {/* Pie con acciones */}
        <div className="flex flex-col sm:flex-row items-center justify-end gap-2 px-5 py-3 bg-[#FAF7F2] border-t border-[#E2D9CC]">
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-4 py-2 rounded-xl border border-[#D5CEC6] bg-white hover:bg-[#EDE8DF] text-[#4A4540] text-xs font-semibold transition-colors cursor-pointer"
          >
            Cerrar
          </button>
          <button
            onClick={onLaunchSimulation}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[#2D7A64] hover:bg-[#236250] text-white text-xs font-bold shadow-sm transition-colors cursor-pointer"
          >
            <Play className="w-3.5 h-3.5" />
            Simular Tierra vs. Viento Solar en 3D
          </button>
        </div>
      </div>
    </div>
  );
};
