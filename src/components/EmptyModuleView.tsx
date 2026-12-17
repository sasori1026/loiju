import React from 'react';
import { useSharedData } from '../context/SharedDataContext';
import { ModuleId, ProjectStats } from '../types/modules';
import { ModuleFileManager } from './ModuleFileManager';
import { 
  Building2, 
  Layers, 
  Activity, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  ArrowRight,
  ArrowLeft,
  Database,
  Share2,
  Sliders,
  Sparkles,
  FolderOpen,
  Users
} from 'lucide-react';
import { NODES } from '../data/edtData';

interface EmptyModuleViewProps {
  moduleId: ModuleId;
  moduleIndex: number;
  onNavigateToCasoEstudio: () => void;
  onGoHome: () => void;
  onGoToPortal?: () => void;
}

export const EmptyModuleView: React.FC<EmptyModuleViewProps> = ({
  moduleId,
  moduleIndex,
  onNavigateToCasoEstudio,
  onGoHome,
  onGoToPortal,
}) => {
  const { stats, selectedCode, activeProject } = useSharedData();

  return (
    <div className="h-full w-full overflow-y-auto bg-slate-900 text-slate-100 p-4 lg:p-8 flex flex-col items-center">
      <div className="max-w-5xl w-full space-y-6">
        
        {/* Module Header Card with Back Button */}
        <div className="bg-slate-850 border border-slate-750 rounded-xl p-6 shadow-md relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-linear-to-br from-blue-600/10 to-indigo-600/10 rounded-full blur-2xl -mr-16 -mt-16 pointer-events-none" />
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-blue-600/20 border border-blue-500/30 text-blue-400 flex items-center justify-center font-bold text-xl shadow-md">
                0{moduleIndex}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 bg-slate-800 px-2 py-0.5 rounded border border-slate-700">
                    Módulo 0{moduleIndex}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-400 bg-emerald-950/60 border border-emerald-800 px-2 py-0.5 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Sincronizado con {activeProject.name}
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight mt-1">
                  Módulo 0{moduleIndex}
                </h2>
                <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                  Conectado al bus de datos del proyecto activo. Soporta carga de archivos, vista previa estilo impresión e hipervínculos.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={onGoHome}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-750 text-slate-300 hover:text-white border border-slate-700 text-xs font-bold transition-all cursor-pointer"
                title="Volver al panel de los 5 módulos"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Módulos</span>
              </button>

              {onGoToPortal && (
                <button
                  onClick={onGoToPortal}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white border border-blue-400/60 text-xs font-bold transition-all cursor-pointer shadow-xs"
                  title="Ir a la pantalla principal donde seleccionamos el usuario y proyecto"
                >
                  <Users className="w-3.5 h-3.5 text-blue-100" />
                  <span>Seleccionar Usuario</span>
                </button>
              )}

              <button
                onClick={onNavigateToCasoEstudio}
                className="inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-all shadow-xs cursor-pointer"
              >
                <span>Ver Caso de Estudio (EDT)</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Live Shared Project Telemetry Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="bg-slate-850 border border-slate-750 rounded-lg p-3.5 shadow-sm">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-[11px] font-bold uppercase">Nodos WBS</span>
              <Layers className="w-4 h-4 text-blue-400" />
            </div>
            <div className="text-2xl font-black text-white mt-1">{stats.totalNodes}</div>
            <div className="text-[10px] text-slate-500 mt-0.5">Estructura jerárquica total</div>
          </div>

          <div className="bg-slate-850 border border-slate-750 rounded-lg p-3.5 shadow-sm">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-[11px] font-bold uppercase">Avance Promedio</span>
              <Activity className="w-4 h-4 text-indigo-400" />
            </div>
            <div className="text-2xl font-black text-indigo-400 mt-1">{stats.averageProgress}%</div>
            <div className="text-[10px] text-slate-500 mt-0.5">Calculado sobre terminales</div>
          </div>

          <div className="bg-slate-850 border border-slate-750 rounded-lg p-3.5 shadow-sm">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-[11px] font-bold uppercase">En Proceso</span>
              <Clock className="w-4 h-4 text-amber-400" />
            </div>
            <div className="text-2xl font-black text-amber-400 mt-1">{stats.statusCounts.enProceso}</div>
            <div className="text-[10px] text-slate-500 mt-0.5">Paquetes en ejecución</div>
          </div>

          <div className="bg-slate-850 border border-slate-750 rounded-lg p-3.5 shadow-sm">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-[11px] font-bold uppercase">Liberados QA</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-2xl font-black text-emerald-400 mt-1">{stats.statusCounts.liberado}</div>
            <div className="text-[10px] text-slate-500 mt-0.5">Inspeccionados y aprobados</div>
          </div>
        </div>

        {/* Dedicated File Manager with Print Preview & Hyperlink system for this module */}
        <ModuleFileManager
          moduleKey={moduleId}
          moduleTitle={`Documentación & Archivos Módulo 0${moduleIndex}`}
          moduleDescription={`Gestiona planos, planillas, informes y especificaciones del Módulo 0${moduleIndex}.`}
        />

        {/* Live Systems Breakdown */}
        <div className="bg-slate-850 border border-slate-750 rounded-xl p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Database className="w-4 h-4 text-blue-400" />
              <h3 className="text-sm font-bold text-white">
                Estado por Macrosistemas (Consumido desde Caso de Estudio)
              </h3>
            </div>
            <span className="text-[10px] font-mono text-slate-400">{activeProject.name}</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {(Object.values(stats.macroStats) as Array<ProjectStats['macroStats'][string]>).map((macro) => (
              <div
                key={macro.code}
                className="p-3 bg-slate-900 border border-slate-750 rounded-lg space-y-2 hover:border-slate-600 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white">{macro.name}</span>
                  <span className="text-xs font-black text-blue-400">{macro.progress}%</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                  <div
                    className="bg-blue-500 h-1.5 rounded-full transition-all duration-300"
                    style={{ width: `${macro.progress}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-[10px] text-slate-500 pt-0.5">
                  <span>Total: {macro.total} paquetes</span>
                  <span>{macro.liberados} liberados · {macro.enProceso} activos</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Active Node Connection & Data Bus */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-slate-850 border border-slate-750 rounded-xl p-4 shadow-sm space-y-3">
            <div className="flex items-center gap-2 text-white">
              <Share2 className="w-4 h-4 text-indigo-400" />
              <h4 className="text-xs font-bold uppercase tracking-wider">Nodo Seleccionado en Memoria Compartida</h4>
            </div>
            {selectedCode ? (
              <div className="p-3 bg-indigo-950/40 border border-indigo-800/60 rounded-lg flex items-center justify-between">
                <div>
                  <div className="text-[11px] font-mono font-bold text-indigo-300">{selectedCode}</div>
                  <div className="text-xs font-bold text-white mt-0.5">
                    {NODES[selectedCode]?.name || 'Nodo EDT'}
                  </div>
                </div>
                <button
                  onClick={onNavigateToCasoEstudio}
                  className="px-2.5 py-1 text-[11px] font-semibold bg-indigo-600 hover:bg-indigo-500 text-white rounded transition-colors cursor-pointer"
                >
                  Inspeccionar en Canvas
                </button>
              </div>
            ) : (
              <div className="p-4 text-center text-xs text-slate-500 border border-dashed border-slate-750 rounded-lg">
                Ningún nodo seleccionado actualmente en el Caso de Estudio.
              </div>
            )}
          </div>

          <div className="bg-slate-850 border border-slate-750 rounded-xl p-4 shadow-sm space-y-3">
            <div className="flex items-center gap-2 text-white">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <h4 className="text-xs font-bold uppercase tracking-wider">Gestión & Control</h4>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Este módulo tiene acceso completo al estado del proyecto y sus archivos. Cuando definamos funcionalidades específicas (como Control Presupuestal, Planillas de Cuadrilla, Curva S o Auditoría), las desplegaremos aquí manteniendo intacto el Caso de Estudio.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};
