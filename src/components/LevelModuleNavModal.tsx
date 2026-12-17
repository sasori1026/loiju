/**
 * APPPAL ESTRUCTURAL - TORRE 1 MONTAÑA
 * Modal Selector de Módulo de Entrega al seleccionar un Nivel en el Visor 3D
 * Permite transferir el contexto a cualquiera de los 5 módulos de ingeniería
 * y pausar/descansar el motor 3D WebGL para liberar memoria de GPU/CPU.
 */

import React from 'react';
import { 
  Building2, 
  Layers, 
  Calculator, 
  Scale, 
  Clock, 
  Truck, 
  X, 
  ChevronRight, 
  Cpu, 
  Eye, 
  CheckCircle2,
  Box,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { LEVELS_3D_DATA, Level3DInfo } from '../data/buildingGeometryData';

interface LevelModuleNavModalProps {
  isOpen: boolean;
  levelId: string | null;
  onClose: () => void;
  onNavigateToModule: (moduleId: 1 | 2 | 3 | 4 | 5, pause3D: boolean) => void;
}

export const LevelModuleNavModal: React.FC<LevelModuleNavModalProps> = ({
  isOpen,
  levelId,
  onClose,
  onNavigateToModule
}) => {
  if (!isOpen || !levelId) return null;

  const levelFound = LEVELS_3D_DATA.find((l) => l.id === levelId);
  const isSub = levelId === 'NIVEL_SUB' || levelId === 'SUBESTRUCTURA';

  const levelConcreto = levelFound ? levelFound.concretoTotalNivelM3 : 64.33;
  const levelAcero = levelFound ? levelFound.aceroTotalNivelKg : 21885;
  const levelArea = levelFound ? levelFound.areaNetaM2 : 591;
  const levelNombre = levelFound ? levelFound.nombre : `Nivel ${levelId}`;
  const levelFc = levelFound ? levelFound.fcMPa : '21 / 42 MPa';
  const levelDesc = levelFound ? levelFound.detallesTecnicos : 'Piso de superestructura';

  const modulesList = [
    {
      id: 1 as const,
      titulo: 'MÓDULO 1: Sectorización y Nomenclatura',
      subtitulo: isSub
        ? '40 Pilas profundas a 22m, vigas de cimentación VF-J a VF-33 y anclajes'
        : `Muros M1-M15, ejes de fachada y cuadrícula de losa del ${levelNombre}`,
      icono: Layers,
      colorIcono: 'text-blue-400',
      bordeHover: 'hover:border-blue-500/70 hover:bg-blue-950/20',
      badge: 'Tipologías & Frentes 1-4'
    },
    {
      id: 2 as const,
      titulo: 'MÓDULO 2: Cantidades, Memorias & Dibujos',
      subtitulo: isSub
        ? 'Cubicación de 1,356.82 m³ de concreto y 115.55 Ton de acero en cimientos'
        : `Metrado de ${levelConcreto.toFixed(2)} m³ y ${levelAcero.toLocaleString('es-CO')} kg de refuerzo`,
      icono: Calculator,
      colorIcono: 'text-cyan-400',
      bordeHover: 'hover:border-cyan-500/70 hover:bg-cyan-950/20',
      badge: 'Cálculo Oficial NSR-10'
    },
    {
      id: 3 as const,
      titulo: 'MÓDULO 3: Tenores por Actividad y Subsistema',
      subtitulo: isSub
        ? 'Cuantías de fundación: 58.18 kg/m³ en pilas y 118.77 kg/m³ en vigas VF'
        : `Ratio de consumo: ${(levelAcero / (levelConcreto || 1)).toFixed(1)} kg/m³ de concreto`,
      icono: Scale,
      colorIcono: 'text-amber-400',
      bordeHover: 'hover:border-amber-500/70 hover:bg-amber-950/20',
      badge: 'KPIs & Ratios de Control'
    },
    {
      id: 4 as const,
      titulo: 'MÓDULO 4: Rendimientos de Ejecución',
      subtitulo: isSub
        ? 'Ciclo de excavación manual (2 pilas/día) y armado de canastas'
        : `Tiempos de rotación de formaleta, ritmo de vaciado y ciclo de losa`,
      icono: Clock,
      colorIcono: 'text-emerald-400',
      bordeHover: 'hover:border-emerald-500/70 hover:bg-emerald-950/20',
      badge: 'Horas/Cuadrilla & Avance'
    },
    {
      id: 5 as const,
      titulo: 'MÓDULO 5: Programa de Suministros',
      subtitulo: isSub
        ? 'Despacho de cemento, grava, arena y canastas de acero #5-#10'
        : `Demanda de concreto premezclado, mallas electrosoldadas D-106/D-84`,
      icono: Truck,
      colorIcono: 'text-purple-400',
      bordeHover: 'hover:border-purple-500/70 hover:bg-purple-950/20',
      badge: 'Logística de Materiales'
    }
  ];

  return (
    <div className="fixed inset-0 z-60 flex items-center justify-center bg-black/85 backdrop-blur-md p-3 sm:p-4 animate-fadeIn">
      <div className="bg-slate-900 border border-slate-700/80 rounded-2xl max-w-2xl w-full shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Cabecera del Diálogo */}
        <div className="bg-gradient-to-r from-slate-900 via-slate-850 to-cyan-950/60 p-4 sm:p-5 border-b border-slate-800 flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 text-slate-950 flex items-center justify-center font-bold shadow-lg shadow-amber-500/20 shrink-0">
              <Box className="w-5 h-5 text-slate-950" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold">
                  Elemento Seleccionado en 3D
                </span>
                <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950/80 px-2 py-0.5 rounded border border-cyan-800">
                  {levelId}
                </span>
              </div>
              <h3 className="text-lg sm:text-xl font-black text-white tracking-tight mt-0.5">
                {levelNombre}
              </h3>
              <p className="text-xs text-slate-300 mt-0.5">
                {levelDesc}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition cursor-pointer"
            title="Cerrar ventana"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Resumen de Metrados del Nivel */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 p-4 bg-slate-950/80 border-b border-slate-800/80 text-xs font-mono">
          <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
            <span className="text-slate-400 text-[10px] block mb-0.5">Concreto Neto</span>
            <span className="text-emerald-400 font-bold text-sm">
              {levelConcreto.toFixed(2)} m³
            </span>
          </div>
          <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
            <span className="text-slate-400 text-[10px] block mb-0.5">Acero de Refuerzo</span>
            <span className="text-cyan-300 font-bold text-sm">
              {levelAcero.toLocaleString('es-CO')} kg
            </span>
          </div>
          <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
            <span className="text-slate-400 text-[10px] block mb-0.5">Área de Planta</span>
            <span className="text-amber-300 font-bold text-sm">
              {levelArea.toFixed(0)} m²
            </span>
          </div>
          <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
            <span className="text-slate-400 text-[10px] block mb-0.5">Resistencia f'c</span>
            <span className="text-purple-300 font-bold text-sm">
              {levelFc}
            </span>
          </div>
        </div>

        {/* Prompt Central: Elección del Módulo */}
        <div className="p-4 sm:p-5 overflow-y-auto flex-1 space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-300 font-medium mb-1">
            <span>¿A qué módulo deseas transferir este nivel para ver su información estructurada?</span>
            <span className="text-[11px] font-mono text-emerald-400 flex items-center gap-1">
              <Cpu className="w-3.5 h-3.5" />
              <span>Libera GPU / Memoria al navegar</span>
            </span>
          </div>

          <div className="grid grid-cols-1 gap-2.5">
            {modulesList.map((m) => {
              const IconComp = m.icono;
              return (
                <button
                  key={m.id}
                  onClick={() => onNavigateToModule(m.id, true)}
                  className={`w-full text-left p-3.5 rounded-xl border border-slate-800 bg-slate-950/60 transition-all flex items-center justify-between gap-3 group cursor-pointer ${m.bordeHover}`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`p-2 rounded-lg bg-slate-900 border border-slate-800 ${m.colorIcono}`}>
                      <IconComp className="w-4 h-4" />
                    </span>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-white text-xs sm:text-sm group-hover:text-cyan-300 transition-colors">
                          {m.titulo}
                        </span>
                        <span className="text-[10px] font-mono text-slate-400 bg-slate-900 px-1.5 py-0.5 rounded border border-slate-800">
                          {m.badge}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 mt-0.5 line-clamp-1">
                        {m.subtitulo}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs font-mono text-cyan-400 font-bold shrink-0 opacity-80 group-hover:opacity-100 group-hover:translate-x-1 transition-all">
                    <span>Ir al Módulo</span>
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Footer con Opciones de Descanso y Retención */}
        <div className="bg-slate-950 p-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-slate-400 text-[11px]">
            <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block"></span>
            <span>Al ir a un módulo, el 3D se oculta y el ciclo Three.js se suspende para dejar descansar la memoria.</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white font-medium transition cursor-pointer text-xs"
            >
              Permanecer en 3D
            </button>
            <button
              type="button"
              onClick={() => onNavigateToModule(2, true)}
              className="px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold transition flex items-center gap-1.5 cursor-pointer text-xs shadow-md shadow-cyan-600/20"
            >
              <span>Ver en Cantidades (Módulo 2)</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
