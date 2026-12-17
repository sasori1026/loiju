import React, { useState, useCallback } from 'react';
import { Navbar } from './Navbar';
import { GraphCanvas } from './GraphCanvas';
import { DictionaryPanel } from './DictionaryPanel';
import { WbsDictionaryModal } from './WbsDictionaryModal';
import { WorkPackageProgress } from '../types';
import { CHILDREN } from '../data/edtData';
import { useSharedData } from '../context/SharedDataContext';
import { ArrowLeft, Users, Home } from 'lucide-react';

interface WbsAppWorkspaceProps {
  onBackToSubmodules?: () => void;
  onGoHome?: () => void;
  onGoToPortal?: () => void;
}

// Helper to initialize default collapsed state:
// Leaves Root (00) and columns (F0..F4) expanded, while sub-packages (01..17) are collapsed initially.
const getDefaultCollapsed = (): Set<string> => {
  const set = new Set<string>();
  Object.keys(CHILDREN).forEach((code) => {
    if (code !== '00' && !code.startsWith('F')) {
      set.add(code);
    }
  });
  return set;
};

export const WbsAppWorkspace: React.FC<WbsAppWorkspaceProps> = ({
  onBackToSubmodules,
  onGoHome,
  onGoToPortal,
}) => {
  const { progressMap, updateProgress, selectedCode, setSelectedCode, activeProject } = useSharedData();

  const [rootCode] = useState<string>('00');
  const [collapsed, setCollapsed] = useState<Set<string>>(getDefaultCollapsed);
  const [query, setQuery] = useState<string>('');
  const [isDictionaryOpen, setIsDictionaryOpen] = useState<boolean>(false);
  const [isDictionaryModalOpen, setIsDictionaryModalOpen] = useState<boolean>(false);

  // Expand all nodes
  const handleExpandAll = useCallback(() => {
    setCollapsed(new Set());
  }, []);

  // Collapse down to only the 4 Systems
  const handleCollapseToPhases = useCallback(() => {
    const set = new Set<string>();
    ['F0', 'F1', 'F2', 'F3'].forEach((k) => set.add(k));
    Object.keys(CHILDREN).forEach((code) => {
      if (code !== '00') set.add(code);
    });
    setCollapsed(set);
  }, []);

  // Collapse sub-items down to Main Packages (01..17)
  const handleCollapseToPackages = useCallback(() => {
    setCollapsed(getDefaultCollapsed());
  }, []);

  // Toggle individual branch
  const handleToggleCollapse = useCallback((code: string) => {
    setCollapsed((prev) => {
      const next = new Set(prev);
      if (next.has(code)) {
        next.delete(code);
      } else {
        next.add(code);
      }
      return next;
    });
  }, []);

  // Select node & open dictionary drawer
  const handleSelectNode = useCallback((code: string) => {
    setSelectedCode(code);
    setIsDictionaryOpen(true);
  }, [setSelectedCode]);

  const handleOpenDictionary = useCallback((code: string) => {
    setSelectedCode(code);
    setIsDictionaryOpen(true);
  }, [setSelectedCode]);

  const handleReset = useCallback(() => {
    setQuery('');
    setCollapsed(getDefaultCollapsed());
  }, []);

  return (
    <div className="h-full w-full flex flex-col overflow-hidden bg-slate-50 font-sans text-slate-900">
      {/* Top Bar with Return to 1.3/Módulo 1 option */}
      <div className="bg-slate-900 px-3 py-1 flex items-center justify-between text-xs text-white border-b border-slate-800">
        <div className="flex items-center gap-2">
          {onBackToSubmodules && (
            <button
              onClick={onBackToSubmodules}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-blue-300 hover:text-white border border-slate-700 font-bold transition-colors cursor-pointer text-[11px]"
              title="Volver a los submódulos de Caso de Estudio"
            >
              <ArrowLeft className="w-3 h-3" />
              <span>Módulo 1</span>
            </button>
          )}

          {onGoHome && (
            <button
              onClick={onGoHome}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 font-semibold transition-colors cursor-pointer text-[11px]"
              title="Volver al panel general de módulos"
            >
              <Home className="w-3 h-3" />
              <span className="hidden sm:inline">Módulos</span>
            </button>
          )}

          {onGoToPortal && (
            <button
              onClick={onGoToPortal}
              className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-blue-600 hover:bg-blue-500 text-white border border-blue-400/60 font-bold transition-all cursor-pointer text-[11px] shadow-xs"
              title="Ir a la pantalla principal donde seleccionamos el usuario y proyecto"
            >
              <Users className="w-3 h-3 text-blue-100" />
              <span>Seleccionar Usuario</span>
            </button>
          )}

          <span className="text-slate-400 font-mono text-[10px] hidden md:inline">1.3 EDT/WBS</span>
          <span className="text-slate-500 hidden md:inline">·</span>
          <span className="text-white font-semibold text-[11px] truncate max-w-[200px]">{activeProject.name} — {activeProject.stage}</span>
        </div>

        <div className="text-[10px] text-emerald-400 font-mono flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>WBS Activa en Tiempo Real</span>
        </div>
      </div>

      {/* Top Ultra-Compact Sleek Navigation Bar */}
      <Navbar
        query={query}
        onQueryChange={setQuery}
        onExpandAll={handleExpandAll}
        onCollapseToPhases={handleCollapseToPhases}
        onCollapseToPackages={handleCollapseToPackages}
        onReset={handleReset}
        isDictionaryOpen={isDictionaryOpen}
        onToggleDictionary={() => setIsDictionaryOpen((open) => !open)}
        onOpenFullSubmodule={() => setIsDictionaryModalOpen(true)}
        selectedCode={selectedCode}
        onGoHome={onBackToSubmodules || onGoHome}
        onGoToPortal={onGoToPortal}
      />

      {/* Main Graph Workspace with Slide-Over Technical Dictionary */}
      <div className="flex-1 relative min-h-0 min-w-0 overflow-hidden">
        {/* Full-Screen Interactive WBS Orthogonal Canvas */}
        <main className="w-full h-full relative overflow-hidden">
          <GraphCanvas
            rootCode={rootCode}
            collapsed={collapsed}
            onToggleCollapse={handleToggleCollapse}
            selectedCode={selectedCode}
            onSelectNode={handleSelectNode}
            onOpenDictionary={handleOpenDictionary}
            query={query}
            progressMap={progressMap}
            projectName={activeProject.name}
            onExpandAll={handleExpandAll}
            onCollapseToPhases={handleCollapseToPhases}
            onCollapseToPackages={handleCollapseToPackages}
          />
        </main>

        {/* Technical Dictionary Slide-Over Drawer (Hidden by default, slides in on demand) */}
        <DictionaryPanel
          isOpen={isDictionaryOpen}
          onClose={() => setIsDictionaryOpen(false)}
          selectedCode={selectedCode}
          onSelectNode={handleSelectNode}
          progressMap={progressMap}
          onUpdateProgress={updateProgress}
          onOpenFullSubmodule={() => setIsDictionaryModalOpen(true)}
        />
      </div>

      {/* Submódulo Integral de Diccionario WBS / Fichas Oficiales y Exportación PDF */}
      <WbsDictionaryModal
        isOpen={isDictionaryModalOpen}
        onClose={() => setIsDictionaryModalOpen(false)}
        selectedCode={selectedCode}
        onSelectNode={handleSelectNode}
        progressMap={progressMap}
        onUpdateProgress={updateProgress}
      />
    </div>
  );
};
