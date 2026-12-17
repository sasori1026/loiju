import React, { useState } from 'react';
import { Layers, Maximize2, ZoomIn, ZoomOut, Check, Info } from 'lucide-react';
import { MASTER_OLED_DATABASE } from '../data/verifiedMasterData';

export const MeshBlueprintViewer: React.FC = () => {
  const [zoom, setZoom] = useState(1);
  const [capaActiva, setCapaActiva] = useState<'todos' | 'superior' | 'inferior' | 'bastones'>('todos');
  const [panelHover, setPanelHover] = useState<string | null>(null);

  const { modulacionMallas } = MASTER_OLED_DATABASE;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-xl">
      {/* Header Controls */}
      <div className="p-4 bg-slate-950/70 border-b border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse"></span>
            <h3 className="text-base font-bold text-white tracking-wide">
              Plano de Modulado de Mallas Electrosoldadas · Nivel Tipo (591 m² Netos)
            </h3>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Uso exclusivo en losas · Superior: <span className="text-cyan-300 font-mono">D-106 (Ø4.5mm @ 150mm)</span> | Inferior: <span className="text-emerald-300 font-mono">D-84 (Ø4.0mm @ 150mm)</span>
          </p>
        </div>

        {/* Capas y Zoom */}
        <div className="flex items-center gap-3">
          <div className="flex bg-slate-800/80 p-1 rounded-lg text-xs">
            <button
              onClick={() => setCapaActiva('todos')}
              className={`px-2.5 py-1 rounded transition-colors ${capaActiva === 'todos' ? 'bg-cyan-600 text-white font-semibold' : 'text-slate-400 hover:text-white'}`}
            >
              Completo
            </button>
            <button
              onClick={() => setCapaActiva('superior')}
              className={`px-2.5 py-1 rounded transition-colors ${capaActiva === 'superior' ? 'bg-cyan-600 text-white font-semibold' : 'text-slate-400 hover:text-white'}`}
            >
              Lecho Sup. D-106
            </button>
            <button
              onClick={() => setCapaActiva('inferior')}
              className={`px-2.5 py-1 rounded transition-colors ${capaActiva === 'inferior' ? 'bg-emerald-600 text-white font-semibold' : 'text-slate-400 hover:text-white'}`}
            >
              Lecho Inf. D-84
            </button>
            <button
              onClick={() => setCapaActiva('bastones')}
              className={`px-2.5 py-1 rounded transition-colors ${capaActiva === 'bastones' ? 'bg-amber-600 text-white font-semibold' : 'text-slate-400 hover:text-white'}`}
            >
              Bastones #3 / #4
            </button>
          </div>

          <div className="flex items-center bg-slate-800 p-1 rounded-lg text-slate-300">
            <button
              onClick={() => setZoom(prev => Math.max(0.7, prev - 0.15))}
              className="p-1 hover:bg-slate-700 rounded transition"
              title="Alejar"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <span className="text-xs px-2 font-mono">{Math.round(zoom * 100)}%</span>
            <button
              onClick={() => setZoom(prev => Math.min(1.8, prev + 0.15))}
              className="p-1 hover:bg-slate-700 rounded transition"
              title="Acercar"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              onClick={() => setZoom(1)}
              className="p-1 hover:bg-slate-700 rounded transition ml-1"
              title="Reset Zoom"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* SVG Canvas */}
      <div className="p-6 bg-slate-950 overflow-x-auto flex justify-center relative min-h-[420px] select-none">
        <div
          style={{ transform: `scale(${zoom})`, transformOrigin: 'top center', transition: 'transform 0.2s ease-out' }}
          className="w-[900px] h-[380px] bg-slate-900/90 border border-slate-700/80 rounded-lg relative p-4 shadow-2xl"
        >
          {/* Grid de Fondo */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:24px_24px] opacity-40"></div>

          {/* Ejes Estructurales Superiores (1 a 34) */}
          <div className="relative z-10 flex justify-between border-b border-cyan-800/60 pb-2 mb-3 text-[10px] font-mono text-cyan-400">
            <span className="px-1.5 py-0.5 bg-cyan-950/80 rounded border border-cyan-700/50">EJE 1 (F1)</span>
            <span className="px-1.5 py-0.5 bg-cyan-950/80 rounded border border-cyan-700/50">EJE 9</span>
            <span className="px-1.5 py-0.5 bg-blue-950/80 rounded border border-blue-700/50 text-blue-400">EJE 10 (F2)</span>
            <span className="px-1.5 py-0.5 bg-blue-950/80 rounded border border-blue-700/50 text-blue-400">EJE 17</span>
            <span className="px-1.5 py-0.5 bg-amber-950/80 rounded border border-amber-700/50 text-amber-400">EJE 18 (F3)</span>
            <span className="px-1.5 py-0.5 bg-amber-950/80 rounded border border-amber-700/50 text-amber-400">EJE 25</span>
            <span className="px-1.5 py-0.5 bg-emerald-950/80 rounded border border-emerald-700/50 text-emerald-400">EJE 26 (F4)</span>
            <span className="px-1.5 py-0.5 bg-emerald-950/80 rounded border border-emerald-700/50 text-emerald-400">EJE 34</span>
          </div>

          {/* Mapeo de Frentes y Paneles de Malla */}
          <div className="relative z-10 grid grid-cols-4 gap-3 h-[280px]">
            {/* FRENTE 1: Ejes 1-9 */}
            <div
              onMouseEnter={() => setPanelHover('Frente 1: 27 Paneles D-106/D-84 por piso (exclusivo losas)')}
              onMouseLeave={() => setPanelHover(null)}
              className="border-2 border-dashed border-cyan-500/40 rounded-lg p-2.5 bg-cyan-950/20 hover:border-cyan-400 transition flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-center text-xs font-semibold text-cyan-300">
                  <span>FRENTE 1 (Ejes 1-9)</span>
                  <span className="text-[10px] bg-cyan-900/60 px-1.5 py-0.2 rounded font-mono">154.3 m²</span>
                </div>
                {/* Visualizador de paneles de malla enteros vs cortados */}
                <div className="grid grid-cols-2 gap-1.5 mt-2">
                  <div className={`p-2 rounded border text-[10px] ${capaActiva === 'inferior' ? 'border-emerald-600 bg-emerald-950/30' : 'border-cyan-700/60 bg-cyan-900/30'}`}>
                    <div className="font-bold text-slate-200">Panel Entero P-01</div>
                    <div className="text-[9px] text-slate-400">6.00m x 2.35m</div>
                    <div className="text-[8px] text-cyan-400 mt-1 font-mono">Traslapo 30cm</div>
                  </div>
                  <div className={`p-2 rounded border text-[10px] ${capaActiva === 'inferior' ? 'border-emerald-600 bg-emerald-950/30' : 'border-cyan-700/60 bg-cyan-900/30'}`}>
                    <div className="font-bold text-slate-200">Panel Entero P-02</div>
                    <div className="text-[9px] text-slate-400">6.00m x 2.35m</div>
                    <div className="text-[8px] text-cyan-400 mt-1 font-mono">Traslapo 30cm</div>
                  </div>
                </div>

                <div className="mt-2 p-1.5 rounded bg-amber-950/30 border border-amber-800/40 text-[9px] text-amber-300">
                  <span className="font-semibold">Borde Ajustado:</span> Recorte 1.45m x 2.35m sobre M-01/M-02
                </div>
              </div>

              {/* Muro Representativo */}
              <div className="border-t-2 border-red-500/70 pt-1 text-[9px] text-red-300 flex justify-between font-mono">
                <span>[M-01: 5.20m e=0.15]</span>
                <span>[M-02: 6.80m e=0.20]</span>
              </div>
            </div>

            {/* FRENTE 2: Ejes 10-17 (Núcleo Ascensores y Punto Fijo) */}
            <div
              onMouseEnter={() => setPanelHover('Frente 2: Núcleo de Ascensores y M-03 a M-06')}
              onMouseLeave={() => setPanelHover(null)}
              className="border-2 border-dashed border-blue-500/40 rounded-lg p-2.5 bg-blue-950/20 hover:border-blue-400 transition flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-center text-xs font-semibold text-blue-300">
                  <span>FRENTE 2 (Ejes 10-17)</span>
                  <span className="text-[10px] bg-blue-900/60 px-1.5 py-0.2 rounded font-mono">131.5 m²</span>
                </div>

                {/* Vacio de Buitrón y Ascensor */}
                <div className="mt-2 p-2 rounded border border-rose-500/50 bg-rose-950/30 text-center">
                  <div className="text-[10px] font-bold text-rose-300">VACÍO ASCENSORES & PUNTO FIJO</div>
                  <div className="text-[8px] text-rose-400">Vacío 26.5 m² · M-03 / M-04 (e=0.25m)</div>
                  <div className="text-[8px] text-amber-300 mt-1 font-mono">Refuerzo Perimetral 4Ø#4 + Ganchos 6mm</div>
                </div>

                <div className="grid grid-cols-2 gap-1.5 mt-2">
                  <div className="p-1.5 rounded border border-blue-800/50 bg-blue-900/20 text-[9px]">
                    <div className="font-semibold text-slate-300">Losa Hall</div>
                    <div className="text-[8px] text-blue-400">Panel D-106 ajustado</div>
                  </div>
                  <div className="p-1.5 rounded border border-amber-800/50 bg-amber-900/20 text-[9px]">
                    <div className="font-semibold text-slate-300">ESC-1 (20 Tramos)</div>
                    <div className="text-[8px] text-amber-400">Conexión con 14 c/h</div>
                  </div>
                </div>
              </div>

              <div className="border-t-2 border-red-500/70 pt-1 text-[9px] text-red-300 flex justify-between font-mono">
                <span>[M-03/04: 4.5m]</span>
                <span>[M-06: 4.1m]</span>
              </div>
            </div>

            {/* FRENTE 3: Ejes 18-25 */}
            <div
              onMouseEnter={() => setPanelHover('Frente 3: Cuerpo Central y Ductos MEP')}
              onMouseLeave={() => setPanelHover(null)}
              className="border-2 border-dashed border-amber-500/40 rounded-lg p-2.5 bg-amber-950/20 hover:border-amber-400 transition flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-center text-xs font-semibold text-amber-300">
                  <span>FRENTE 3 (Ejes 18-25)</span>
                  <span className="text-[10px] bg-amber-900/60 px-1.5 py-0.2 rounded font-mono">150.4 m²</span>
                </div>

                <div className="grid grid-cols-2 gap-1.5 mt-2">
                  <div className="p-2 rounded border border-amber-700/60 bg-amber-900/30 text-[10px]">
                    <div className="font-bold text-slate-200">Panel Entero P-05</div>
                    <div className="text-[9px] text-slate-400">6.00m x 2.35m</div>
                    <div className="text-[8px] text-cyan-400 mt-1 font-mono">Traslapo 30cm</div>
                  </div>
                  <div className="p-2 rounded border border-amber-700/60 bg-amber-900/30 text-[10px]">
                    <div className="font-bold text-slate-200">Panel Entero P-06</div>
                    <div className="text-[9px] text-slate-400">6.00m x 2.35m</div>
                    <div className="text-[8px] text-cyan-400 mt-1 font-mono">Traslapo 30cm</div>
                  </div>
                </div>

                <div className="mt-2 p-1.5 rounded bg-slate-900/80 border border-slate-700 text-[9px] text-slate-300">
                  <span className="font-semibold text-amber-400">Buitrones M-08/M-10:</span> Pases hidráulicos y eléctricos confinados
                </div>
              </div>

              <div className="border-t-2 border-red-500/70 pt-1 text-[9px] text-red-300 flex justify-between font-mono">
                <span>[M-07: 7.20m e=0.20]</span>
                <span>[M-09: 6.10m]</span>
              </div>
            </div>

            {/* FRENTE 4: Ejes 26-34 */}
            <div
              onMouseEnter={() => setPanelHover('Frente 4: Zona Sur y Muro Testero Final')}
              onMouseLeave={() => setPanelHover(null)}
              className="border-2 border-dashed border-emerald-500/40 rounded-lg p-2.5 bg-emerald-950/20 hover:border-emerald-400 transition flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-center text-xs font-semibold text-emerald-300">
                  <span>FRENTE 4 (Ejes 26-34)</span>
                  <span className="text-[10px] bg-emerald-900/60 px-1.5 py-0.2 rounded font-mono">154.8 m²</span>
                </div>

                <div className="grid grid-cols-2 gap-1.5 mt-2">
                  <div className="p-2 rounded border border-emerald-700/60 bg-emerald-900/30 text-[10px]">
                    <div className="font-bold text-slate-200">Panel Entero P-07</div>
                    <div className="text-[9px] text-slate-400">6.00m x 2.35m</div>
                    <div className="text-[8px] text-cyan-400 mt-1 font-mono">Traslapo 30cm</div>
                  </div>
                  <div className="p-2 rounded border border-emerald-700/60 bg-emerald-900/30 text-[10px]">
                    <div className="font-bold text-slate-200">Panel Ajuste P-08</div>
                    <div className="text-[9px] text-slate-400">4.10m x 2.35m</div>
                    <div className="text-[8px] text-emerald-400 mt-1 font-mono">Corte perimetral</div>
                  </div>
                </div>

                <div className="mt-2 p-1.5 rounded bg-emerald-950/30 border border-emerald-800/40 text-[9px] text-emerald-300">
                  <span className="font-semibold">Muro Balcón M-13:</span> Losa en voladizo con bastones #4 @ 20cm
                </div>
              </div>

              <div className="border-t-2 border-red-500/70 pt-1 text-[9px] text-red-300 flex justify-between font-mono">
                <span>[M-11: 5.90m]</span>
                <span>[M-15: 4.30m Tesado]</span>
              </div>
            </div>
          </div>

          {/* Barra de Notificación / Tooltip Interactivo */}
          {panelHover && (
            <div className="absolute bottom-2 left-4 right-4 bg-slate-900/95 border border-cyan-500/70 px-3 py-1.5 rounded text-xs text-cyan-200 font-mono shadow-lg flex items-center justify-between z-20">
              <span className="flex items-center gap-1.5">
                <Info className="w-3.5 h-3.5 text-cyan-400" />
                {panelHover}
              </span>
              <span className="text-[10px] text-slate-400">Coordinación BIM Estructural 100% Verificada</span>
            </div>
          )}
        </div>
      </div>

      {/* Tabla de Criterios de Corte y Modulación */}
      <div className="p-4 bg-slate-950/90 border-t border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
            <Layers className="w-4 h-4 text-cyan-400" />
            Especificaciones de Paneles de Malla (Exclusivo Losas) y Criterios de Traslapo
          </h4>
          <span className="text-[11px] font-mono text-rose-300 bg-rose-950/50 border border-rose-800/50 px-2 py-0.5 rounded">
            Muros [M-01..M-15]: Parrillas de barras corrugadas #4/#3 + grapas 6mm (Sin Malla)
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
          {modulacionMallas.criteriosCorteYTraslapo.map((item, idx) => (
            <div key={idx} className="bg-slate-900/70 border border-slate-800 p-2.5 rounded-lg">
              <div className="flex justify-between items-center mb-1">
                <span className="font-bold text-slate-200">{item.tipo}</span>
                <span className="px-1.5 py-0.5 rounded bg-cyan-950 text-cyan-400 font-mono text-[10px]">{item.porcentaje}</span>
              </div>
              <p className="text-slate-400 text-[11px] mb-1.5 leading-snug">{item.aplicacion}</p>
              <div className="text-[10px] font-mono text-emerald-400 bg-emerald-950/40 p-1 rounded border border-emerald-900/40">
                {item.traslapo}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
