import React from 'react';
import type { SimulationMode } from '../tipos';
import { Sparkles, AlertTriangle } from 'lucide-react';

interface BottomStatusBarProps {
  mode: SimulationMode;
}

const MODE_LABELS: Record<SimulationMode, string> = {
  electrostatics: 'Sala 1 • Electrostática',
  gauss: 'Sala 2 • Ley de Gauss',
  capacitor: 'Sala 3 • Capacitancia',
  magnetostatics: 'Sala 4 • Magnetostática',
  lorentz3d: 'Sala 5 • Lorentz 3D',
  faraday: 'Sala 6 • Faraday & Lenz',
  theory: 'Teoría de Maxwell',
  welcome: 'Launcher de Salas'
};

export const BottomStatusBar: React.FC<BottomStatusBarProps> = ({ mode }) => {
  return (
    <footer className="min-h-6 py-0.5 w-full bg-white/85 backdrop-blur-sm border-t border-[#E0D8CF] flex items-center justify-between gap-2 px-3 text-[11px] select-none z-30 font-mono text-[#6B6560] app-no-drag">
      {/* Left: Current Room */}
      <div className="flex items-center gap-1 text-[#4A4540] shrink-0">
        <Sparkles className="w-3 h-3 text-[#5B9E8A]" />
        <span>{MODE_LABELS[mode] || 'Laboratorio'}</span>
      </div>

      {/* Center: Subtle non-intrusive prototype / beta notice */}
      <div className="flex items-center gap-1.5 text-[10px] font-sans text-amber-800 bg-amber-50/90 border border-amber-200/80 px-2.5 py-0.5 rounded-full truncate">
        <AlertTriangle className="w-3 h-3 text-amber-600 shrink-0" />
        <span className="truncate">
          <strong>Versión de prueba UPC:</strong> este simulador aún está en desarrollo y puede presentar fallos.
        </span>
      </div>

      {/* Right: Institutional Branding */}
      <div className="flex items-center gap-2 shrink-0">
        <span className="text-[#6B6560] hidden md:inline">Universidad Popular del Cesar</span>
      </div>
    </footer>
  );
};
export default BottomStatusBar;
