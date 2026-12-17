/**
 * APPPAL ESTRUCTURAL - TORRE 1 MONTAÑA
 * Modal Flotante y Expandible del Visor 3D Estructural
 * Accesible desde cualquier módulo de la aplicación con vinculación bidireccional
 */

import React, { useState } from 'react';
import { 
  Building2, 
  X, 
  Maximize2, 
  Minimize2, 
  Layers, 
  Compass, 
  Database, 
  Sparkles,
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import { Building3DViewer } from './Building3DViewer';
import { useSharedData } from '../context/SharedDataContext';
import { MASTER_OLED_DATABASE } from '../data/verifiedMasterData';

interface Building3DModalProps {
  isOpen: boolean;
  onClose: () => void;
  onFilterTableToLevel?: (levelId: string) => void;
  onSyncWithEdtNode?: (nodeCode: string) => void;
}

export const Building3DModal: React.FC<Building3DModalProps> = ({
  isOpen,
  onClose,
  onFilterTableToLevel,
  onSyncWithEdtNode
}) => {
  const { active3DLevel, setActive3DLevel, setSelectedCode, setIs3DRenderingPaused } = useSharedData();
  const [isFullscreen, setIsFullscreen] = useState(false);

  React.useEffect(() => {
    if (isOpen) {
      setIs3DRenderingPaused(false);
    }
  }, [isOpen, setIs3DRenderingPaused]);

  if (!isOpen) return null;

  const handleClose = () => {
    setIs3DRenderingPaused(true);
    onClose();
  };

  const handleSelectLevel = (levelId: string) => {
    setActive3DLevel(levelId);
  };

  const handleSyncWithEdt = (nodeCode: string) => {
    setSelectedCode(nodeCode);
    if (onSyncWithEdtNode) {
      onSyncWithEdtNode(nodeCode);
    }
  };

  const handleFilterTables = (levelId: string) => {
    if (onFilterTableToLevel) {
      onFilterTableToLevel(levelId);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-2 sm:p-4 animate-fadeIn">
      <div 
        className={`bg-slate-950 border border-slate-800 rounded-2xl flex flex-col shadow-2xl overflow-hidden transition-all duration-300 ${
          isFullscreen 
            ? 'w-full h-full rounded-none' 
            : 'w-full max-w-6xl h-[92vh] max-h-[920px]'
        }`}
      >
        {/* Header del Modal */}
        <div className="flex items-center justify-between px-4 py-3 bg-slate-900 border-b border-slate-800 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-600 to-blue-600 flex items-center justify-center text-white shadow-md">
              <Building2 className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-sm font-extrabold text-white tracking-tight">
                  Visor 3D Estructural · Torre 1 Montaña
                </h2>
                <span className="text-[10px] bg-emerald-950/80 text-emerald-300 font-mono px-2 py-0.5 rounded border border-emerald-800">
                  Modelo Paramétrico Extruido
                </span>
                <span className="text-[10px] bg-cyan-950/80 text-cyan-300 font-mono px-2 py-0.5 rounded border border-cyan-800 hidden sm:inline-block">
                  Plano: Sin_t_tulo_7d4836d6.png
                </span>
              </div>
              <p className="text-[11px] text-slate-400">
                Pase el cursor o haga clic sobre un nivel para inspeccionar metrados de concreto y acero en tiempo real.
              </p>
            </div>
          </div>

          {/* Botones de ventana */}
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setIsFullscreen(!isFullscreen)}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition cursor-pointer"
              title={isFullscreen ? "Restaurar tamaño" : "Pantalla completa"}
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
            <button
              onClick={handleClose}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-red-900/60 text-slate-300 hover:text-red-200 transition cursor-pointer"
              title="Cerrar visor 3D"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Cuerpo del Visor 3D */}
        <div className="flex-1 relative overflow-hidden p-2 bg-slate-950">
          <Building3DViewer
            selectedLevelId={active3DLevel}
            onSelectLevel={handleSelectLevel}
            onFilterTableToLevel={handleFilterTables}
            onSyncWithEdtNode={handleSyncWithEdt}
            height="100%"
          />
        </div>

        {/* Footer del Modal con atajos e indicadores */}
        <div className="px-4 py-2 bg-slate-900/90 border-t border-slate-800/80 flex flex-wrap items-center justify-between text-xs text-slate-400 font-mono shrink-0 gap-2">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-slate-300">
              <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
              Nivel Activo: <strong className="text-amber-400">{active3DLevel || 'Ninguno'}</strong>
            </span>
            <span className="hidden sm:inline">
              Área Bruta: {MASTER_OLED_DATABASE.proyecto.areaBrutaTotalM2.toLocaleString('es-CO')} m²
            </span>
            <span className="hidden md:inline">
              Total Muros: {MASTER_OLED_DATABASE.proyecto.totalMurosTorre}
            </span>
          </div>

          <div className="flex items-center gap-2 text-[11px]">
            <span>Arrastre para orbitar · Rueda para zoom · Clic secundario para paneo</span>
          </div>
        </div>
      </div>
    </div>
  );
};
