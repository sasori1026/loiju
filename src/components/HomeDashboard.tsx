import React from 'react';
import { useSharedData } from '../context/SharedDataContext';
import { ModuleId } from '../types/modules';
import { ConstrunalmedLogo } from './ConstrunalmedLogo';
import { 
  Building2, 
  Layers, 
  ArrowRight, 
  ChevronRight,
  Sparkles,
  BarChart3,
  Cpu,
  Database,
  SlidersHorizontal,
  Compass,
  Briefcase,
  Download,
  Users,
  HardDrive,
  Home,
  ArrowLeft,
  FolderTree
} from 'lucide-react';

interface HomeDashboardProps {
  onSelectModule: (id: ModuleId) => void;
  onGoToPortal?: () => void;
}

interface ModuleButtonDef {
  id: ModuleId;
  number: string;
  name: string;
  badge?: string;
  isFirst?: boolean;
}

export const HomeDashboard: React.FC<HomeDashboardProps> = ({ 
  onSelectModule, 
  onGoToPortal 
}) => {
  const { 
    activeProject, 
    currentUser, 
    setIsProjectModalOpen,
    setIsFolderTreeModalOpen,
    exportProjectToPC 
  } = useSharedData();

  const modules: ModuleButtonDef[] = [
    {
      id: 'caso-estudio',
      number: '01',
      name: 'Módulo 01 — Caso de Estudio',
      badge: '5 Submódulos · EDT 366 Nodos',
      isFirst: true,
    },
    {
      id: 'modulo-2',
      number: '02',
      name: 'Módulo 02',
      badge: 'Archivos & Cuadrillas',
    },
    {
      id: 'modulo-3',
      number: '03',
      name: 'Módulo 03',
      badge: 'Curva S & Costos',
    },
    {
      id: 'modulo-4',
      number: '04',
      name: 'Módulo 04',
    },
    {
      id: 'modulo-5',
      number: '05',
      name: 'Módulo 05',
    },
  ];

  return (
    <div className="h-full w-full overflow-y-auto bg-linear-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100 flex flex-col justify-center items-center p-4 sm:p-8 lg:p-12 relative">
      {/* Subtle luxury ambient backlights */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-64 h-64 bg-indigo-600/10 rounded-full blur-2xl pointer-events-none" />

      {/* Top Project & User Quick Pill Bar */}
      <div className="w-full max-w-xl flex items-center justify-between gap-2 mb-4 relative z-20">
        <div className="flex items-center gap-2">
          {onGoToPortal && (
            <button
              onClick={onGoToPortal}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 border border-blue-400/60 text-xs font-black text-white transition-all cursor-pointer shadow-md hover:shadow-blue-500/25 group hover:scale-[1.02]"
              title="Ir a la pantalla inicial de bienvenida (seleccionar usuario y proyecto)"
            >
              <Home className="w-3.5 h-3.5 text-white" />
              <span>← Ir al Inicio de la App</span>
            </button>
          )}

          <button
            onClick={() => setIsProjectModalOpen(true)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/90 hover:bg-slate-850 border border-slate-750 text-xs font-semibold text-slate-300 hover:text-white transition-all cursor-pointer shadow-sm group"
            title="Ver o cambiar proyecto y usuario activo"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-bold text-white group-hover:text-blue-300 transition-colors truncate max-w-[120px] sm:max-w-[180px]">
              {activeProject.name}
            </span>
            <span className="text-[10px] font-mono text-blue-400 bg-blue-950 px-1 rounded border border-blue-900">
              {activeProject.code}
            </span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsFolderTreeModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-750 text-slate-200 hover:text-white text-xs font-bold transition-all cursor-pointer shadow-sm"
            title="Ver estructura de 5 módulos, 25 submódulos y archivos"
          >
            <FolderTree className="w-3.5 h-3.5 text-cyan-400" />
            <span className="hidden sm:inline">Base de Datos & Carpetas</span>
          </button>

          <button
            onClick={() => exportProjectToPC()}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-slate-900/90 hover:bg-emerald-700/80 border border-slate-750 hover:border-emerald-600 text-slate-300 hover:text-white text-xs font-bold transition-all cursor-pointer shadow-sm"
            title="Descargar respaldo del proyecto completo a tu PC"
          >
            <Download className="w-3.5 h-3.5 text-emerald-400" />
            <span className="hidden sm:inline">Descargar PC</span>
          </button>

          <button
            onClick={() => setIsProjectModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-all cursor-pointer shadow-sm"
            title="Administrar Proyectos y Usuarios"
          >
            <Briefcase className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Gestor</span>
          </button>
        </div>
      </div>

      <div className="max-w-xl w-full mx-auto space-y-6 text-center relative z-10">
        {/* Brand & Logo Header */}
        <div className="space-y-4 flex flex-col items-center">
          {/* Logo Emblem */}
          <div className="relative group cursor-default">
            <ConstrunalmedLogo size="lg" withGlow={true} />
          </div>

          {/* Elegant pill */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/90 border border-slate-700/80 text-blue-400 text-xs font-semibold tracking-wide shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
            <span>Plataforma de Ingeniería & Control</span>
          </div>

          {/* Title */}
          <div className="space-y-1.5">
            <h1 className="text-2xl sm:text-3xl lg:text-[34px] font-black text-transparent bg-clip-text bg-linear-to-r from-white via-slate-100 to-blue-200 tracking-tight uppercase leading-tight drop-shadow-sm">
              diseño de ejecucion construnalmed
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 font-normal max-w-md mx-auto leading-relaxed">
              Selecciona el módulo de operaciones al que deseas ingresar.
            </p>
          </div>
        </div>

        {/* Botón Destacado: Ir al Inicio de la App */}
        {onGoToPortal && (
          <div className="pt-1">
            <button
              onClick={onGoToPortal}
              className="w-full py-2.5 px-4 rounded-xl bg-slate-850 hover:bg-slate-800 text-blue-300 hover:text-white border border-blue-500/50 hover:border-blue-400 text-xs font-bold transition-all cursor-pointer shadow-md flex items-center justify-between group hover:scale-[1.01]"
              title="Regresar a la pantalla inicial de bienvenida (seleccionar usuario o proyecto)"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-blue-600/30 border border-blue-500/40 text-blue-400 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <Home className="w-3.5 h-3.5" />
                </div>
                <span className="font-extrabold tracking-wide">← Ir al Inicio de la App (Seleccionar Usuario / Proyecto)</span>
              </div>
              <span className="text-[10px] uppercase font-bold text-slate-400 group-hover:text-blue-300">Cambiar Perfil</span>
            </button>
          </div>
        )}

        {/* Buttons List for each module */}
        <div className="flex flex-col gap-3 pt-1">
          {modules.map((mod) => {
            return (
              <button
                key={mod.id}
                onClick={() => onSelectModule(mod.id)}
                className={`w-full group px-5 py-4 rounded-xl font-bold transition-all duration-200 cursor-pointer flex items-center justify-between text-left shadow-md hover:shadow-xl border ${
                  mod.isFirst
                    ? 'bg-linear-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white border-blue-400/40 hover:scale-[1.01]'
                    : 'bg-slate-850 hover:bg-slate-800 text-slate-200 hover:text-white border-slate-750 hover:border-slate-600 hover:scale-[1.01]'
                }`}
              >
                <div className="flex items-center gap-4">
                  <span
                    className={`w-9 h-9 rounded-lg flex items-center justify-center font-black text-sm shadow-xs ${
                      mod.isFirst
                        ? 'bg-blue-900/80 text-white border border-blue-400/30'
                        : 'bg-slate-900 text-slate-300 group-hover:text-white group-hover:bg-slate-700 transition-colors border border-slate-700/50'
                    }`}
                  >
                    {mod.number}
                  </span>
                  <div>
                    <span className="text-sm sm:text-base font-bold block tracking-tight">
                      {mod.name}
                    </span>
                    {mod.badge && (
                      <span className="text-[11px] font-medium text-blue-200 block mt-0.5">
                        {mod.badge}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold opacity-70 group-hover:opacity-100 transition-opacity hidden sm:inline">
                    Ingresar
                  </span>
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center transition-transform group-hover:translate-x-1 ${
                      mod.isFirst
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

        {/* Botón inferior: Ir al Inicio de la App */}
        {onGoToPortal && (
          <div className="pt-1">
            <button
              onClick={onGoToPortal}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-slate-850 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700 hover:border-slate-600 text-xs font-bold transition-all cursor-pointer shadow-xs group"
              title="Volver a la pantalla de bienvenida para seleccionar usuario o proyecto"
            >
              <Home className="w-3.5 h-3.5 text-blue-400 group-hover:-translate-x-0.5 transition-transform" />
              <span>Volver al Inicio de la App</span>
            </button>
          </div>
        )}

        {/* User Session & Status Footer */}
        <div className="pt-3 border-t border-slate-800/80 text-[11px] text-slate-400 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-300">Sesión iniciada:</span>
            <span className="text-blue-300 font-bold">{currentUser.name}</span>
            <span className="text-slate-500">({currentUser.role})</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span>Datos locales & exportación PC activa</span>
          </div>
        </div>
      </div>
    </div>
  );
};
