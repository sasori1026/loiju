import React, { useState } from 'react';
import { useSharedData } from '../context/SharedDataContext';
import { WbsAppWorkspace } from './WbsAppWorkspace';
import { ModuleFileManager } from './ModuleFileManager';
import { SubmoduleFichaTecnica } from './submodules/SubmoduleFichaTecnica';
import { 
  Layers, 
  ArrowLeft, 
  ArrowRight, 
  FileText, 
  CheckSquare, 
  Sparkles, 
  FolderTree, 
  Package,
  ClipboardList,
  Compass,
  FolderOpen,
  Users,
  Home
} from 'lucide-react';

interface CasoEstudioModuleProps {
  onGoHome?: () => void;
  onGoToPortal?: () => void;
  initialSubmodule?: Submodule1Id | null;
}

export type Submodule1Id = 'presentacion' | 'inventario' | 'edt-wbs' | 'fichas' | 'formatos';

interface SubmoduleDef {
  id: Submodule1Id;
  code: string;
  title: string;
  subtitle: string;
  badge: string;
  badgeColor: string;
  hasApp: boolean;
  icon: React.ComponentType<{ className?: string }>;
}

export const CasoEstudioModule: React.FC<CasoEstudioModuleProps> = ({ 
  onGoHome, 
  onGoToPortal,
  initialSubmodule = null 
}) => {
  const { stats, selectedCode } = useSharedData();
  const [activeSubmodule, setActiveSubmodule] = useState<Submodule1Id | null>(initialSubmodule);

  const submodules: SubmoduleDef[] = [
    {
      id: 'presentacion',
      code: '1.1',
      title: 'Presentación',
      subtitle: 'Memoria descriptiva, alcance del proyecto, planos y marco general',
      badge: 'Documentos & Planos',
      badgeColor: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
      hasApp: false,
      icon: Sparkles,
    },
    {
      id: 'inventario',
      code: '1.2',
      title: 'Inventario',
      subtitle: 'Listado de insumos, recursos, cubicaciones y materiales críticos',
      badge: 'Matriz Insumos',
      badgeColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
      hasApp: false,
      icon: Package,
    },
    {
      id: 'edt-wbs',
      code: '1.3',
      title: 'EDT / WBS',
      subtitle: 'Estructura WBS 366 nodos, Canvas interactivo y Diccionario Técnico',
      badge: 'Operativo & Completo',
      badgeColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
      hasApp: true,
      icon: FolderTree,
    },
    {
      id: 'fichas',
      code: '1.4',
      title: 'Fichas Técnicas',
      subtitle: 'Especificaciones técnicas de partidas, concretos, acero y criterios',
      badge: 'Especificaciones',
      badgeColor: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
      hasApp: false,
      icon: FileText,
    },
    {
      id: 'formatos',
      code: '1.5',
      title: 'Formatos',
      subtitle: 'Plantillas de inspección, protocolos de liberación, calidad y ensayos',
      badge: 'Protocolos QA',
      badgeColor: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
      hasApp: false,
      icon: CheckSquare,
    },
  ];

  // If submodule 1.3 EDT/WBS is selected, render the complete WBS application untouched!
  if (activeSubmodule === 'edt-wbs') {
    return (
      <WbsAppWorkspace
        onBackToSubmodules={() => setActiveSubmodule(null)}
        onGoHome={onGoHome}
        onGoToPortal={onGoToPortal}
      />
    );
  }

  // If another submodule is selected (1.1, 1.2, 1.4, 1.5)
  if (activeSubmodule !== null) {
    const activeDef = submodules.find((s) => s.id === activeSubmodule);
    const Icon = activeDef?.icon || FolderTree;

    return (
      <div className="h-full w-full overflow-y-auto bg-slate-900 text-slate-100 flex flex-col items-center p-4 sm:p-8 relative">
        <div className="max-w-5xl w-full space-y-6">
          
          {/* Submodule Header Banner */}
          <div className="bg-slate-850 border border-slate-750 rounded-2xl p-5 sm:p-6 shadow-xl relative overflow-hidden">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 shrink-0">
                  <Icon className="w-6 h-6" />
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 border border-blue-500/30">
                      Submódulo {activeDef?.code}
                    </span>
                    <span className="text-xs font-semibold text-slate-400">
                      Torre Sonora Montaña · Etapa 1
                    </span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight mt-0.5">
                    {activeDef?.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                    {activeDef?.subtitle}
                  </p>
                </div>
              </div>

              {/* Navigation buttons */}
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {onGoToPortal && (
                  <button
                    onClick={onGoToPortal}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white border border-blue-400/60 text-xs font-bold transition-all cursor-pointer shadow-sm"
                    title="Ir a la pantalla principal donde seleccionamos el usuario y proyecto"
                  >
                    <Users className="w-3.5 h-3.5 text-blue-100" />
                    <span>Seleccionar Usuario</span>
                  </button>
                )}

                {onGoHome && (
                  <button
                    onClick={onGoHome}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 text-xs font-bold transition-colors cursor-pointer"
                    title="Regresar al panel de los 5 módulos"
                  >
                    <Home className="w-3.5 h-3.5" />
                    <span>Módulos</span>
                  </button>
                )}

                <button
                  onClick={() => setActiveSubmodule(null)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-200 text-xs font-bold transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Submódulos</span>
                </button>

                <button
                  onClick={() => setActiveSubmodule('edt-wbs')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-all shadow-xs cursor-pointer"
                  title="Ir al submódulo 1.3 EDT/WBS completo"
                >
                  <span>1.3 EDT/WBS</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Submodule View Content */}
          {activeSubmodule === 'presentacion' ? (
            <SubmoduleFichaTecnica />
          ) : (
            <ModuleFileManager
              moduleKey={activeDef?.code || '1.1'}
              moduleTitle={activeDef?.title || 'Submódulo'}
              moduleDescription={activeDef?.subtitle}
            />
          )}

        </div>
      </div>
    );
  }

  // Dashboard of Submodules for Módulo 1 (Caso de Estudio)
  return (
    <div className="h-full w-full overflow-y-auto bg-linear-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100 flex flex-col justify-center items-center p-6 sm:p-12 relative">
      {/* Background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-xl w-full mx-auto space-y-7 text-center relative z-10">
        {/* Header with Navigation */}
        <div className="space-y-4 flex flex-col items-center">
          <div className="w-full flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              {onGoHome && (
                <button
                  onClick={onGoHome}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 text-xs font-bold transition-colors cursor-pointer"
                  title="Volver a los 5 módulos principales"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Módulos</span>
                </button>
              )}

              {onGoToPortal && (
                <button
                  onClick={onGoToPortal}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white border border-blue-400/60 text-xs font-bold transition-all cursor-pointer shadow-xs"
                  title="Ir a la pantalla principal donde seleccionamos el usuario y proyecto"
                >
                  <Users className="w-3.5 h-3.5 text-blue-100" />
                  <span>Seleccionar Usuario</span>
                </button>
              )}
            </div>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold tracking-wide ml-auto">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
              <span>Módulo 01 · Caso de Estudio</span>
            </div>
          </div>

          <div className="space-y-1.5">
            <h1 className="text-2xl sm:text-3xl lg:text-[32px] font-black text-white tracking-tight uppercase leading-tight">
              Torre Sonora Montaña — Etapa 1
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 max-w-md mx-auto">
              Submódulos de gestión, planos, especificaciones y control de obra.
            </p>
          </div>
        </div>

        {/* Buttons List for each of the 5 Submodules */}
        <div className="flex flex-col gap-3 pt-1">
          {submodules.map((sub) => {
            const Icon = sub.icon;
            const isWbs = sub.id === 'edt-wbs';

            return (
              <button
                key={sub.id}
                onClick={() => setActiveSubmodule(sub.id)}
                className={`w-full group px-5 py-4 rounded-xl font-bold transition-all duration-200 cursor-pointer flex items-center justify-between text-left shadow-md hover:shadow-xl border ${
                  isWbs
                    ? 'bg-linear-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white border-blue-400/40 hover:scale-[1.01]'
                    : 'bg-slate-850 hover:bg-slate-800 text-slate-200 hover:text-white border-slate-750 hover:border-slate-600 hover:scale-[1.01]'
                }`}
              >
                <div className="flex items-center gap-4">
                  <span
                    className={`w-10 h-10 rounded-lg flex items-center justify-center font-black text-xs font-mono shadow-xs ${
                      isWbs
                        ? 'bg-blue-900/80 text-white border border-blue-400/30'
                        : 'bg-slate-900 text-slate-300 group-hover:text-white group-hover:bg-slate-700 transition-colors border border-slate-700/50'
                    }`}
                  >
                    {sub.code}
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm sm:text-base font-bold block tracking-tight">
                        {sub.code} {sub.title}
                      </span>
                    </div>
                    <span
                      className={`text-[11px] block mt-0.5 line-clamp-1 ${
                        isWbs ? 'text-blue-100' : 'text-slate-400'
                      }`}
                    >
                      {sub.subtitle}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <span
                    className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border hidden sm:inline-block ${
                      isWbs
                        ? 'bg-blue-800 text-blue-100 border-blue-400/30'
                        : 'bg-slate-800 text-slate-400 border-slate-700'
                    }`}
                  >
                    {sub.badge}
                  </span>
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center transition-transform group-hover:translate-x-1 ${
                      isWbs
                        ? 'bg-blue-800 text-white'
                        : 'bg-slate-750 text-slate-300 group-hover:bg-blue-600 group-hover:text-white'
                    }`}
                  >
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Discreet Subtitle Note */}
        <div className="pt-4 border-t border-slate-800/80 text-[11px] text-slate-500 flex items-center justify-center gap-2">
          <span className="font-semibold text-slate-400">Módulo 1</span>
          <span>·</span>
          <span>5 Submódulos con vista previa, hipervínculos y descarga de archivos</span>
        </div>
      </div>
    </div>
  );
};
