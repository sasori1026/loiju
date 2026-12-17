import React from 'react';
import {
  Search,
  RotateCcw,
  BookOpen,
  ChevronsDown,
  ChevronsUp,
  Workflow,
  X,
  Download,
  Printer,
  Maximize2,
  Users,
} from 'lucide-react';

interface NavbarProps {
  query: string;
  onQueryChange: (q: string) => void;
  onExpandAll: () => void;
  onCollapseToPhases: () => void;
  onCollapseToPackages: () => void;
  onReset: () => void;
  isDictionaryOpen: boolean;
  onToggleDictionary: () => void;
  onOpenFullSubmodule: () => void;
  selectedCode: string | null;
  onGoHome?: () => void;
  onGoToPortal?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  query,
  onQueryChange,
  onExpandAll,
  onCollapseToPhases,
  onCollapseToPackages,
  onReset,
  isDictionaryOpen,
  onToggleDictionary,
  onOpenFullSubmodule,
  selectedCode,
  onGoHome,
  onGoToPortal,
}) => {
  return (
    <header
      id="app-header"
      className="bg-white border-b border-slate-200 px-2.5 h-[34px] flex items-center justify-between gap-2 shrink-0 z-30 select-none shadow-2xs"
    >
      {/* Brand & Project Identity - Ultra-compact with optional Back action */}
      <div className="flex items-center gap-1.5 shrink-0">
        {onGoToPortal && (
          <button
            onClick={onGoToPortal}
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-blue-600 hover:bg-blue-500 text-white text-[10px] font-bold transition-colors cursor-pointer border border-blue-700 shadow-2xs mr-1"
            title="Ir a la pantalla principal donde seleccionamos el usuario y proyecto"
          >
            <Users className="w-3 h-3 text-blue-200" />
            <span>Seleccionar Usuario</span>
          </button>
        )}

        {onGoHome && (
          <button
            onClick={onGoHome}
            className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-900 text-[10px] font-bold transition-colors cursor-pointer border border-slate-300 mr-0.5"
            title="Volver a los Módulos"
          >
            <RotateCcw className="w-3 h-3 text-blue-600" />
            <span>Módulos</span>
          </button>
        )}
        <div className="w-5 h-5 rounded bg-slate-900 text-white flex items-center justify-center font-bold text-[10px] shadow-xs">
          <Workflow className="w-3 h-3 text-blue-400" />
        </div>
        <div className="flex items-center gap-1">
          <h1 className="text-xs font-bold tracking-tight text-slate-900 whitespace-nowrap">
            EDT Sonora Montana
          </h1>
          <span className="hidden sm:inline-block px-1 py-0 text-[9px] font-semibold bg-blue-50 text-blue-700 border border-blue-200 rounded leading-tight">
            Etapa 1
          </span>
        </div>
      </div>

      {/* Center: Slim Search Input */}
      <div className="flex-1 max-w-xs md:max-w-sm mx-1">
        <div className="relative">
          <Search className="w-3 h-3 text-slate-400 absolute left-2 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            id="search-input"
            type="text"
            placeholder="Buscar paquete (código, nombre)..."
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            className="w-full pl-6 pr-5 py-0.5 text-[11px] h-6 bg-slate-50 border border-slate-300 rounded focus:outline-none focus:border-blue-600 focus:bg-white transition-all text-slate-800 placeholder-slate-400"
          />
          {query && (
            <button
              onClick={() => onQueryChange('')}
              className="absolute right-1.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              <X className="w-2.5 h-2.5" />
            </button>
          )}
        </div>
      </div>

      {/* Right Controls: Compact Buttons Group */}
      <div className="flex items-center gap-1 shrink-0">
        {/* Expand / Collapse Quick Level Presets */}
        <div className="hidden lg:flex items-center gap-1 border-r border-slate-200 pr-1">
          <button
            onClick={onCollapseToPackages}
            className="px-1.5 py-0.5 text-[10px] font-semibold text-slate-700 hover:bg-slate-100 rounded border border-slate-200 transition-colors cursor-pointer"
            title="Mostrar componentes principales"
          >
            Componentes
          </button>
          <button
            onClick={onCollapseToPhases}
            className="px-1.5 py-0.5 text-[10px] font-semibold text-slate-700 hover:bg-slate-100 rounded border border-slate-200 transition-colors cursor-pointer flex items-center gap-0.5"
            title="Colapsar a 4 sistemas principales"
          >
            <ChevronsUp className="w-2.5 h-2.5 text-slate-500" />
            <span>Sistemas</span>
          </button>
          <button
            onClick={onExpandAll}
            className="px-1.5 py-0.5 text-[10px] font-semibold text-blue-700 hover:bg-blue-50 rounded border border-blue-200 transition-colors cursor-pointer flex items-center gap-0.5"
            title="Expandir todas las ramificaciones"
          >
            <ChevronsDown className="w-2.5 h-2.5 text-blue-600" />
            <span>Todo</span>
          </button>
        </div>

        {/* Dictionary Drawer Toggle Button */}
        <button
          id="toggle-dictionary-btn"
          onClick={onToggleDictionary}
          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-bold transition-all cursor-pointer border ${
            isDictionaryOpen
              ? 'bg-blue-600 text-white border-blue-700 shadow-xs'
              : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
          }`}
          title={isDictionaryOpen ? 'Ocultar panel lateral de diccionario' : 'Abrir panel lateral de diccionario'}
        >
          <BookOpen className="w-3 h-3" />
          <span className="hidden sm:inline">Diccionario</span>
          {selectedCode && (
            <span
              className={`text-[9px] font-mono px-1 py-0 rounded ${
                isDictionaryOpen ? 'bg-blue-800 text-blue-100' : 'bg-slate-100 text-slate-700'
              }`}
            >
              {selectedCode}
            </span>
          )}
        </button>

        {/* Submódulo Completo y Exportar PDF Button */}
        <button
          id="open-full-wbs-submodule-btn"
          onClick={onOpenFullSubmodule}
          className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-bold transition-all cursor-pointer border bg-blue-50 text-blue-700 border-blue-300 hover:bg-blue-100 shadow-2xs"
          title="Abrir Submódulo de Diccionario WBS (366 Fichas Oficiales y Exportación a PDF)"
        >
          <Maximize2 className="w-3 h-3 text-blue-600" />
          <span className="hidden md:inline">Submódulo WBS & PDF</span>
        </button>

        {/* Reset View Button */}
        <button
          id="reset-btn"
          onClick={onReset}
          className="p-1 rounded border border-slate-300 bg-white text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer"
          title="Restablecer vista inicial"
        >
          <RotateCcw className="w-3 h-3" />
        </button>

        {/* Download Standalone Offline App (.html) */}
        <a
          id="download-offline-app-btn"
          href="/EDT_Sonora_Montana_Offline.html"
          download="EDT_Sonora_Montana_Offline.html"
          className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-bold transition-all cursor-pointer border bg-slate-900 text-white border-slate-950 hover:bg-slate-800 shadow-2xs"
          title="Descargar archivo HTML único de la aplicación para usar sin internet con doble clic"
        >
          <Download className="w-3 h-3 text-emerald-400" />
          <span>Descargar App (.html)</span>
        </a>
      </div>
    </header>
  );
};
