import React from 'react';
import { ModuleId } from '../types/modules';
import { useSharedData } from '../context/SharedDataContext';
import { ConstrunalmedLogo } from './ConstrunalmedLogo';
import { 
  Building, 
  ArrowLeft,
  Home,
  ChevronRight,
  Download,
  Users,
  Briefcase,
  HardDrive,
  FolderTree
} from 'lucide-react';

interface DashboardHeaderProps {
  activeModule: ModuleId;
  onSelectModule: (id: ModuleId) => void;
  onGoHome: () => void;
  onGoToPortal?: () => void;
}

export const MODULE_DEFS: { id: ModuleId; name: string; number: number; shortName: string }[] = [
  { id: 'caso-estudio', name: 'Caso de Estudio', number: 1, shortName: 'Caso de Estudio' },
  { id: 'modulo-2', name: 'Módulo 02', number: 2, shortName: 'Módulo 02' },
  { id: 'modulo-3', name: 'Módulo 03', number: 3, shortName: 'Módulo 03' },
  { id: 'modulo-4', name: 'Módulo 04', number: 4, shortName: 'Módulo 04' },
  { id: 'modulo-5', name: 'Módulo 05', number: 5, shortName: 'Módulo 05' },
];

export const DashboardHeader: React.FC<DashboardHeaderProps> = ({
  activeModule,
  onSelectModule,
  onGoHome,
  onGoToPortal,
}) => {
  const { 
    stats, 
    selectedCode, 
    activeProject, 
    currentUser, 
    setIsProjectModalOpen,
    setIsFolderTreeModalOpen,
    exportProjectToPC 
  } = useSharedData();

  return (
    <header className="bg-slate-900 border-b border-slate-800 text-white shrink-0 select-none z-30 shadow-md">
      {/* Top Bar with Project Info, User Hub button, and Live Data Bus Indicator */}
      <div className="px-3 sm:px-4 py-1.5 flex items-center justify-between border-b border-slate-800/80">
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Functional Back Button to Modules Dashboard */}
          <button
            onClick={onGoHome}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white border border-slate-700 text-xs font-bold transition-all cursor-pointer shadow-xs group"
            title="Volver al panel con los 5 módulos"
          >
            <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
            <span className="hidden xs:inline">Módulos</span>
          </button>

          {onGoToPortal && (
            <button
              onClick={onGoToPortal}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-blue-600 hover:bg-blue-500 text-white border border-blue-400/60 text-xs font-bold transition-all cursor-pointer shadow-xs"
              title="Ir a la pantalla principal donde seleccionamos el usuario y proyecto"
            >
              <Users className="w-3.5 h-3.5 text-blue-100" />
              <span>Seleccionar Usuario</span>
            </button>
          )}

          {/* Project Database & Folder Explorer Button */}
          <button
            onClick={() => setIsFolderTreeModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white border border-slate-700 text-xs font-bold transition-all cursor-pointer shadow-xs"
            title="Ver estructura de carpetas de los 5 módulos y archivos del proyecto"
          >
            <FolderTree className="w-3.5 h-3.5 text-cyan-400" />
            <span className="hidden sm:inline">Base de Datos & Carpetas</span>
          </button>

          <div className="w-px h-4 bg-slate-800 hidden sm:block" />

          {/* Project & Brand Title with Project Switcher Trigger */}
          <button
            onClick={() => setIsProjectModalOpen(true)}
            className="flex items-center gap-2 text-left cursor-pointer group bg-slate-850 hover:bg-slate-800 px-2 py-1 rounded-lg border border-slate-750 transition-colors"
            title="Abrir gestor de proyectos, usuarios y respaldo"
          >
            <ConstrunalmedLogo size="sm" withGlow={false} className="shrink-0" />
            <div className="flex flex-col text-left">
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-black tracking-tight text-white uppercase group-hover:text-blue-300 transition-colors truncate max-w-[130px] sm:max-w-[180px]">
                  {activeProject.name}
                </span>
                <span className="text-[9px] font-mono text-blue-400 font-bold bg-blue-950/80 px-1 rounded border border-blue-800">
                  {activeProject.code}
                </span>
              </div>
              <span className="text-[9px] text-slate-400 hidden sm:inline truncate max-w-[180px]">
                {activeProject.stage}
              </span>
            </div>
          </button>
        </div>

        {/* Right Section: Telemetry, User, and Project Hub Buttons */}
        <div className="flex items-center gap-1.5 sm:gap-3 text-[11px]">
          
          {/* Live Bus indicator */}
          <div className="hidden xl:flex items-center gap-1.5 bg-slate-800/90 px-2 py-0.5 rounded border border-slate-700/60">
            <span className="text-slate-400 text-[10px]">Bus:</span>
            <span className="text-emerald-400 font-mono font-bold flex items-center gap-1 text-[10px]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Sincronizado
            </span>
          </div>

          {/* Progress % */}
          <div className="flex items-center gap-1.5 bg-slate-800/90 px-2 py-0.5 rounded border border-slate-700/60">
            <span className="text-slate-400 text-[10px]">Avance:</span>
            <span className="text-white font-mono font-bold text-[10px]">
              {stats.averageProgress}%
            </span>
          </div>

          {/* Selected EDT Node if any */}
          {selectedCode && (
            <div className="hidden lg:flex items-center gap-1.5 bg-slate-800/90 px-2 py-0.5 rounded border border-slate-700/60">
              <span className="text-slate-400 text-[10px]">Nodo:</span>
              <span className="text-blue-300 font-mono font-bold text-[10px]">
                {selectedCode}
              </span>
            </div>
          )}

          <div className="w-px h-4 bg-slate-800 hidden sm:block" />

          {/* User Profile Button */}
          <button
            onClick={() => setIsProjectModalOpen(true)}
            className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-750 text-slate-200 border border-slate-700 transition-colors cursor-pointer"
            title="Ver usuario activo y cambiar de rol"
          >
            <div className={`w-5 h-5 rounded-full bg-linear-to-br ${currentUser.avatarColor} flex items-center justify-center text-[9px] font-bold text-white`}>
              {currentUser.name.slice(0, 1).toUpperCase()}
            </div>
            <span className="hidden sm:inline font-semibold text-[11px] truncate max-w-[100px]">
              {currentUser.name}
            </span>
          </button>

          {/* Download Project to PC Quick Button */}
          <button
            onClick={() => exportProjectToPC()}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-700/80 hover:bg-emerald-600 text-white font-bold text-xs border border-emerald-600 transition-all cursor-pointer shadow-xs"
            title="Descargar respaldo completo del proyecto en tu PC (.json)"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Descargar en PC</span>
          </button>

          {/* Projects Hub Modal Trigger */}
          <button
            onClick={() => setIsProjectModalOpen(true)}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-all cursor-pointer shadow-xs"
            title="Administrar Proyectos, Usuarios y Respaldo Nube"
          >
            <Briefcase className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Proyectos</span>
          </button>
        </div>
      </div>

      {/* Module Navigation Tabs */}
      <div className="px-2 sm:px-4 flex items-center gap-1 overflow-x-auto scrollbar-none py-1 bg-slate-900/95">
        <button
          onClick={onGoHome}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium text-slate-400 hover:text-white hover:bg-slate-800/80 transition-all cursor-pointer mr-1"
          title="Ver panel general con los 5 módulos"
        >
          <Home className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Inicio</span>
        </button>

        <div className="w-px h-4 bg-slate-800 shrink-0 mr-1" />

        <div className="flex items-center gap-1">
          {MODULE_DEFS.map((mod) => {
            const isActive = activeModule === mod.id;
            return (
              <button
                key={mod.id}
                onClick={() => onSelectModule(mod.id)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-xs font-bold'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/80'
                }`}
              >
                <span
                  className={`w-4 h-4 rounded text-[9px] flex items-center justify-center font-bold ${
                    isActive ? 'bg-blue-800 text-white' : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {mod.number}
                </span>
                <span>{mod.name}</span>
                {mod.id === 'caso-estudio' && (
                  <span
                    className={`text-[9px] px-1 py-0.2 rounded font-mono font-bold ${
                      isActive ? 'bg-blue-700 text-blue-100' : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    WBS Activa
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
