/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect, useMemo } from 'react';
import { 
  Network, 
  Layers, 
  Maximize2, 
  Minimize2, 
  RefreshCw, 
  Flame, 
  CheckCircle, 
  Clock, 
  Info,
  Compass,
  Search,
  ChevronRight,
  HelpCircle,
  CheckSquare
} from 'lucide-react';
import { WBSNode, WBSDictionaryEntry, FloorState, ActivityStatus } from '../types';
import { WBS_TREAT_DATA, WBS_DICTIONARY_DATA, generateInitialFloors } from '../data/wbsData';

interface WBSNetworkDiagramProps {
  onSelectNodeCode: (code: string) => void;
  selectedNodeCode: string | null;
  selectedFloor?: number;
  onSelectFloor?: (level: number) => void;
  floors?: FloorState[];
  onToggleChecklist?: (code: string, checklistIndex: number) => void;
  onStatusChange?: (code: string, newStatus: ActivityStatus) => void;
  projectWideChecklists?: Record<string, { label: string; done: boolean }[]>;
  projectWideStatus?: Record<string, { status: ActivityStatus; progress: number }>;
}

export default function WBSNetworkDiagram({ 
  onSelectNodeCode, 
  selectedNodeCode,
  selectedFloor,
  onSelectFloor,
  floors,
  onToggleChecklist,
  onStatusChange,
  projectWideChecklists,
  projectWideStatus
}: WBSNetworkDiagramProps) {
  // Navigation states
  const [selectedChapter, setSelectedChapter] = useState<string>('B'); // Defaults to Subestructura (Cimentación)
  const [selectedFloorForC, setSelectedFloorForC] = useState<number>(7); // Floor 7 as default in C

  // Sync with global floor choice
  useEffect(() => {
    if (selectedFloor !== undefined) {
      if (selectedFloor === -2) {
        setSelectedChapter('A');
      } else if (selectedFloor === -1 || selectedFloor === 0) {
        setSelectedChapter('B');
      } else if (selectedFloor >= 1 && selectedFloor <= 19) {
        setSelectedChapter('C');
        setSelectedFloorForC(selectedFloor);
      }
    }
  }, [selectedFloor]);

  const [zoomScale, setZoomScale] = useState<number>(1);
  const [diagramSearch, setDiagramSearch] = useState<string>('');
  const [activeLayout, setActiveLayout] = useState<'horizontal' | 'radial'>('horizontal');
  const [showHelper, setShowHelper] = useState<boolean>(true);

  // Pan offsets for drag simulation
  const [panOffset, setPanOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  // Recursive helper to locate any node by code dynamically
  const findNodeByCode = (nodes: WBSNode[], targetCode: string): WBSNode | null => {
    for (const node of nodes) {
      if (node.code === targetCode) return node;
      if (node.children) {
        const found = findNodeByCode(node.children, targetCode);
        if (found) return found;
      }
    }
    return null;
  };

  // Helper to locate dynamic floor activity by code
  const findActivityInFloors = (code: string) => {
    const activeFloors = (floors && floors.length > 0) ? floors : generateInitialFloors();
    for (const f of activeFloors) {
      const act = f.cycleActivities.find(a => a.code === code);
      if (act) return act;
    }
    return null;
  };

  // Target level resolver
  const getFloorLevelForCode = (code: string): number => {
    if (code.startsWith('A.')) return -2;
    if (code.startsWith('B.1.')) return -1;
    if (code.startsWith('B.2.')) return 0;
    if (code.startsWith('C.')) {
      const parts = code.split('.');
      if (parts.length >= 2) {
        const parsed = parseInt(parts[1]);
        if (!isNaN(parsed)) return parsed;
      }
    }
    return selectedFloor !== undefined ? selectedFloor : 7;
  };

  // Resolve current checklist and status metadata for the activity
  const getActivityData = (code: string) => {
    const isProjectWide = code.startsWith('D.') || code.startsWith('E.') || code.startsWith('F.');
    if (isProjectWide) {
      const list = projectWideChecklists ? (projectWideChecklists[code] || []) : [];
      const meta = projectWideStatus ? (projectWideStatus[code] || { status: 'pending' as ActivityStatus, progress: 0 }) : { status: 'pending' as ActivityStatus, progress: 0 };
      return {
        levelName: 'Plan Global Proyecto',
        checklist: list,
        status: meta.status,
        progress: meta.progress,
        isProjectWide: true
      };
    }

    const targetLevel = getFloorLevelForCode(code);
    const floor = floors ? floors.find(f => f.level === targetLevel) : null;
    const levelName = floor ? (floor.displayName || `Piso ${floor.level}`) : `Nivel ${targetLevel}`;
    const activity = floor?.cycleActivities.find(act => act.code === code);

    if (!activity) {
      return {
        levelName,
        checklist: [
          { label: 'Verificación de tolerancias técnicas y geometría', done: false },
          { label: 'Liberación de áreas de trabajo e interventoría', done: false }
        ],
        status: 'pending' as ActivityStatus,
        progress: 0,
        isProjectWide: false
      };
    }

    return {
      levelName,
      checklist: activity.checklist,
      status: activity.status,
      progress: activity.progress,
      isProjectWide: false
    };
  };

  // Helper to get dictionary details or build template code
  const getDictionaryEntry = (code: string): WBSDictionaryEntry | null => {
    // 1. Direct match
    if (WBS_DICTIONARY_DATA[code]) return WBS_DICTIONARY_DATA[code];

    // 2. Specific key mapping fallbacks
    if (code === 'A.1') {
      return {
        ...WBS_DICTIONARY_DATA['A.1.1'],
        code: 'A.1',
        name: 'Obras provisionales (Instalación cubierta temporal tipo invernadero)'
      };
    }
    if (code === 'B.1') {
      return {
        ...WBS_DICTIONARY_DATA['B.1.3'],
        code: 'B.1',
        name: 'Excavación manual y anillado de pilas (Cota de desplante)'
      };
    }
    if (code === 'B.5') {
      return {
        ...WBS_DICTIONARY_DATA['B.3.5'],
        code: 'B.5',
        name: 'Instalación de barras de espera (“pelos”) para muros estructurales'
      };
    }

    // 3. Chapter C template mapping
    const parts = code.split('.');
    if (parts.length === 3 && parts[0] === 'C') {
      const templateCode = `C.1.${parts[2]}`;
      if (WBS_DICTIONARY_DATA[templateCode]) {
        return {
          ...WBS_DICTIONARY_DATA[templateCode],
          code: code,
          name: `${WBS_DICTIONARY_DATA[templateCode].name} (Nivel ${parts[1]})`
        };
      }
    }

    // 3.5. Check in dynamic floor cycle activities
    const floorAct = findActivityInFloors(code);
    if (floorAct) {
      return {
        code: floorAct.code,
        name: floorAct.name,
        description: `Procedimiento de control de aseguramiento de calidad y ejecución técnica para la actividad sismorresistente '${floorAct.name}'. Incluye control de tolerancias de diseño o plomos, uso de cuadrillas autorizadas y normas SST y NSR-10.`,
        scope: [
          `Verificación dimensional y replanteo de alineaciones bajo dirección de ${floorAct.responsable || 'Coordinador Técnico'}.`,
          `Fijación, montaje o excavación controlada conforme a los planos estructurales de diseño y las recomendaciones de geotecnia.`,
          `Inspección y control geométrico del elemento por parte del equipo de supervisión de obra.`,
          `Liberación formal y entrega del área con acta firmada por el interventor de obra civil.`
        ],
        responsable: floorAct.responsable || 'Residente de Obra / Coordinador Sismorresistente',
        labor: ['Oficial calificado especialista (1)', 'Ayudantes de soporte constructivo civil (2)'],
        materials: ['Insumos estructurales / acero / agregados', 'Accesorios menores de anclaje', 'Cintas de demarcación vial y perimetral'],
        equipment: ['Juego de herramientas de mano estándar', 'Instrumentos de nivelación, calibración y medición a plomo', 'Equipos de protección obligatorios contra riesgos y caídas (EPP/EPCC)'],
        predecessor: 'Entrega formal y liberación del proceso constructivo anterior conforme a planos estructurales',
        successor: 'Actividad sucesora directa en la ruta del flujo de procesos',
        risks: ['Riesgos físicos y mecánicos ergonómicos y por caída de objetos.', 'Riesgo eléctrico por herramientas o equipos con cables expuestos.'],
        restrictions: ['Bajo ninguna circunstancia se omitirá el uso de elementos de bioseguridad y protección activa.', 'Suspender trabajos de altura si la velocidad de viento supera 25 km/h o presencia de lluvias.'],
        qaqc: ['Supervisión permanente del vaciado, anclaje o terminado.', 'Inspección de tolerancias de nivelación.'],
        acceptanceCriteria: ['Ubicación y simetría geométrica de acuerdo a planos.', 'Área de cuadrilla limpia y clasificada de escombros de desecho.'],
        normative: 'NSR-10 Norma Técnica de Sismicidad Colombiana / Resoluciones de SST vigentes',
        holdPoint: 'HP-GEN-01 (Aprobación Crítica de Interventor)',
        deliverables: ['Registro diario del avance completado', 'Acta técnica firmada por dirección técnica / interventoría de obra']
      };
    }

    // 4. Dynamic general fallback search from WBS_TREAT_DATA
    const node = findNodeByCode(WBS_TREAT_DATA, code);
    if (node) {
      return {
        code: node.code,
        name: node.name,
        description: `Procedimiento de ejecución técnico y de control de procesos constructivos para la actividad sismorresistente '${node.name}'. Incluye la logística de insumos, uso de equipos y medidas de seguridad industrial.`,
        scope: [
          `Verificación dimensional y replanteo de alineaciones bajo dirección de ${node.responsable || 'Coordinador Técnico'}.`,
          `Fijación, montaje o excavación controlada conforme a los planos estructurales de diseño y las recomendaciones de geotecnia.`,
          `Inspección y control geométrico del elemento por parte del equipo de supervisión de obra.`,
          `Liberación formal y entrega del área con orden y aseo rigurosos.`
        ],
        responsable: node.responsable || 'Residente de Obra / Coordinador Sismorresistente',
        labor: ['Oficial calificado especialista (1)', 'Ayudantes de soporte constructivo civil (2)'],
        materials: ['Insumos estructurales / insumos diversos', 'Accesorios menores de anclaje', 'Cintas reflectivas de demarcación vial y perimetral'],
        equipment: ['Juego de herramientas de mano estándar', 'Instrumentos de nivelación, calibración y medición a plomo', 'Equipos de protección obligatorios contra riesgos y caídas (EPP/EPCC)'],
        predecessor: 'Entrega formal y liberación del proceso constructivo anterior conforme a planos',
        successor: 'Actividad sucesora directa en la ruta del flujo de procesos',
        risks: ['Riesgos físicos y mecánicos ergonómicos y por caída de objetos.', 'Riesgo eléctrico por herramientas o equipos con cables expuestos.'],
        restrictions: ['Bajo ninguna circunstancia se omitirá el uso de elementos de bioseguridad y protección activa.', 'Suspender trabajos de altura si la velocidad de viento supera 25 km/h o presencia de lluvias.'],
        qaqc: ['Supervisión permanente del vaciado, anclaje o terminado.', 'Inspección de tolerancias máxima de ±1 cm en elementos de soporte.'],
        acceptanceCriteria: ['Ubicación y simetría geométrica de acuerdo a planos.', 'Área de cuadrilla limpia y clasificada de escombros de desecho.'],
        normative: 'NSR-10 Norma Técnica de Sismicidad Colombiana / Resoluciones de SST vigentes',
        holdPoint: node.isCritical ? 'HP-GEN-01 (Aprobación Crítica de Interventor)' : undefined,
        deliverables: ['Registro diario del volumen/longitud completado', 'Acta técnica firmada por el director técnico / interventor']
      };
    }

    return null;
  };

  // Drag handlers for the zoomable canvas
  const handleMouseDown = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('.clickable-node') || (e.target as HTMLElement).closest('button') || (e.target as HTMLElement).closest('select')) {
      return; // Ignore drag triggers on controls
    }
    setIsDragging(true);
    dragStart.current = { x: e.clientX - panOffset.x, y: e.clientY - panOffset.y };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    setPanOffset({
      x: e.clientX - dragStart.current.x,
      y: e.clientY - dragStart.current.y
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleZoom = (factor: number) => {
    setZoomScale(prev => Math.min(Math.max(prev * factor, 0.6), 1.8));
  };

  const handleResetView = () => {
    setZoomScale(1);
    setPanOffset({ x: 0, y: 0 });
  };

  // Extract chapters for tier-2 nodes, including Chapter C selection structures
  const chapters = useMemo(() => {
    return WBS_TREAT_DATA.map(ch => ({
      id: ch.id,
      code: ch.code,
      name: ch.name,
      tasksCount: ch.children?.length || 0,
      isCritical: ch.id === 'B' || ch.id === 'C'
    }));
  }, []);

  // Compute tasks for the current selected chapter under interactive focus
  const subTasks = useMemo(() => {
    const matched = WBS_TREAT_DATA.find(ch => ch.id === selectedChapter);
    if (!matched) return [];

    if (selectedChapter === 'A' && selectedFloor === -2) {
      return [
        { id: 'A.1.1', code: 'A.1.1', name: 'Descapote y retiro de capa vegetal de lote', responsable: 'Operador Retroexcavadora', duration: '1 día' },
        { id: 'A.1.2', code: 'A.1.2', name: 'Cerramientos de obra y campamentos provisionales', responsable: 'Residente Obra', duration: '3 días' },
        { id: 'A.1.3', code: 'A.1.3', name: 'Replanteo general del lote y linderos topográficos', responsable: 'Topógrafo de Obra', duration: '1 día' },
        { id: 'A.1.4', code: 'A.1.4', name: 'Acometidas provisionales de agua y luz', responsable: 'Instalador MEP', duration: '1 día' }
      ];
    }
    if (selectedChapter === 'B' && selectedFloor === -1) {
      return [
        { id: 'B.1.1', code: 'B.1.1', name: 'Excavación manual e instalación de anillos sismo', responsable: 'Operario de Pilas', isCritical: true, duration: '1 día' },
        { id: 'B.1.2', code: 'B.1.2', name: 'Armaduras longitudinales de canasta estructural', responsable: 'Maestro Fierrero', isCritical: true, duration: '3 días' },
        { id: 'B.1.3', code: 'B.1.3', name: 'Arranque vertical de pelos de conectores para muros', responsable: 'Topógrafo', isCritical: true, duration: '1 día' },
        { id: 'B.1.4', code: 'B.1.4', name: 'Vaciado de concreto nucleo Tremie', responsable: 'Inspector Concretos', isCritical: true, duration: '1 día' }
      ];
    }
    if (selectedChapter === 'B' && selectedFloor === 0) {
      return [
        { id: 'B.2.1', code: 'B.2.1', name: 'Excavación de zanjas y perfilamiento de vigas de amarre', responsable: 'Oficial Rigger', isCritical: true, duration: '1 día' },
        { id: 'B.2.2', code: 'B.2.2', name: 'Armado de canastas de vigas de cimentación y nudos', responsable: 'Maestro Fierrero', isCritical: true, duration: '2 días' },
        { id: 'B.2.3', code: 'B.2.3', name: 'Paso de redes principales MEP bajo contrapiso', responsable: 'Residente MEP', duration: '1 día' },
        { id: 'B.2.4', code: 'B.2.4', name: 'Vaciado de concreto premezclado de vigas y losa contrapiso', responsable: 'Coordinador Estructuras', isCritical: true, duration: '2 días' }
      ];
    }

    if (selectedChapter === 'C') {
      // Find the template children for the selected specific floor inside C
      const floorChildren = matched.children?.find(child => child.id === `C.${selectedFloorForC}`);
      return floorChildren?.children || [];
    }

    return matched.children || [];
  }, [selectedChapter, selectedFloor, selectedFloorForC]);

  // Node positions logic for drawing SVG flow connections
  // root node position: x: 40, y: 180
  // chapter nodes positions: multiple rows corresponding to index in a neat column
  // subTask nodes positioned dynamically
  const layoutMetrics = useMemo(() => {
    const rootX = 40;
    const rootY = 200;

    const chapterX = 240;
    const subTaskX = 520;

    const chaptersCount = chapters.length;
    const chapterSpacing = 72;
    const chapterStartY = rootY - ((chaptersCount - 1) * chapterSpacing) / 2;

    const activeChapterIndex = chapters.findIndex(ch => ch.id === selectedChapter);
    const activeChapterY = chapterStartY + activeChapterIndex * chapterSpacing;

    const tasksCount = subTasks.length;
    const taskSpacing = 52;
    const taskStartY = Math.max(20, activeChapterY - ((tasksCount - 1) * taskSpacing) / 2);

    return {
      rootX,
      rootY,
      chapterX,
      subTaskX,
      chapterSpacing,
      chapterStartY,
      activeChapterY,
      taskSpacing,
      taskStartY
    };
  }, [chapters, selectedChapter, subTasks]);

  return (
    <div className="flex flex-col gap-4 bg-[#0d1527] border border-[#1e293b] rounded-xl p-5" id="interactive-edt-net">
      
      {/* Header operations tier */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#1e293b] pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-blue-500/10 border border-blue-500/30 flex items-center justify-center">
            <Network className="text-[#3b82f6] w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h3 className="font-semibold text-white tracking-tight text-sm">Red Dinámica del Proyecto (EDT Visual)</h3>
            <p className="text-[11px] text-gray-400 mt-0.5">Grafo auto-enlazado de procesos críticos e interdependencias operativas</p>
          </div>
        </div>

        {/* Quick controls panel */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Search tool */}
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 w-3.5 h-3.5 text-gray-500" />
            <input 
              type="text"
              placeholder="Filtro de nodo..."
              value={diagramSearch}
              onChange={(e) => setDiagramSearch(e.target.value)}
              className="pl-8 pr-3 py-1.5 bg-[#111827] border border-slate-800 rounded-lg text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#3b82f6] w-36 sm:w-44"
            />
          </div>

          <div className="flex bg-[#111827] border border-slate-800 rounded-lg p-0.5">
            <button 
              onClick={() => handleZoom(1.15)}
              className="p-1 px-2.5 hover:bg-slate-800 text-slate-300 hover:text-white rounded text-xs font-bold transition"
              title="Aumentar Zoom"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
            <button 
              onClick={() => handleZoom(0.85)}
              className="p-1 px-2.5 hover:bg-slate-800 text-slate-300 hover:text-white rounded text-xs font-bold transition"
              title="Reducir Zoom"
            >
              <Minimize2 className="w-3.5 h-3.5" />
            </button>
            <button 
              onClick={handleResetView}
              className="p-1 px-2.5 hover:bg-slate-800 text-slate-300 hover:text-white rounded text-xs transition"
              title="Restablecer Vista"
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
          </div>

          <button 
            onClick={() => setShowHelper(!showHelper)}
            className={`p-1.5 px-3 rounded-lg text-xs font-semibold flex items-center gap-1 transition ${showHelper ? 'bg-[#3b82f6]/10 text-[#3b82f6]' : 'bg-slate-800 text-slate-400'}`}
          >
            <HelpCircle className="w-3.5 h-3.5" />
            {showHelper ? 'Ocultar Guía' : 'Ver Leyenda'}
          </button>
        </div>
      </div>

      {/* Interactive Legend block */}
      {showHelper && (
        <div className="bg-[#111827] border border-[#1e293b]/70 rounded-xl p-3 grid grid-cols-2 md:grid-cols-5 gap-3 text-[11px] animate-fade-in">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded bg-[#3b82f6] border border-blue-400 inline-block shrink-0" />
            <span className="text-slate-300">Seleccionado / En FOCO</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded bg-red-500 border border-red-400 inline-block shrink-0 animate-pulse" />
            <span className="text-slate-300 flex items-center gap-0.5">
              Ruta Crítica <Flame className="w-3 h-3 text-red-500 fill-red-500" />
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded border-dashed border-2 border-slate-600 inline-block shrink-0" />
            <span className="text-slate-300">Conexión de Flujo Sucesivo</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded bg-emerald-500/20 border border-emerald-500 text-emerald-400 inline-block shrink-0" />
            <span className="text-slate-300">Respuesta de Calidad / OK</span>
          </div>
          <div className="flex-grow text-right text-gray-500 text-[10.5px] font-mono select-none col-span-2 md:col-span-1 self-center">
            * Haz click y arrastra para panear la red
          </div>
        </div>
      )}

      {/* Main Canvas Container for standard Drag & Zoom layout */}
      <div 
        ref={containerRef}
        className="w-full h-[400px] bg-[#090e1a] rounded-xl relative overflow-hidden border border-[#1e293b] cursor-grab active:cursor-grabbing select-none"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        id="canvas-wbs-drag"
      >
        {/* Absolute dynamic grid layer */}
        <div 
          className="absolute inset-0 pointer-events-none opacity-[0.03]" 
          style={{
            backgroundImage: 'radial-gradient(circle, #3b82f6 1px, transparent 1px)',
            backgroundSize: '16px 16px',
            transform: `translate(${panOffset.x}px, ${panOffset.y}px) scale(${zoomScale})`,
            transformOrigin: '0 0'
          }}
        />

        {/* Zoomable dynamic panel */}
        <div 
          className="absolute origin-top-left transition-transform duration-100 ease-out p-10 flex"
          style={{
            transform: `translate(${panOffset.x}px, ${panOffset.y}px) scale(${zoomScale})`
          }}
        >
          {/* SVG Connection links layer */}
          <svg className="absolute inset-0 pointer-events-none w-[1000px] h-[750px] z-0">
            {/* Draw connections from Root to Chapters */}
            {chapters.map((ch, idx) => {
              const chIndexY = layoutMetrics.chapterStartY + idx * layoutMetrics.chapterSpacing;
              const isFocused = ch.id === selectedChapter;
              const isDestCritical = ch.isCritical;
              
              // Direct cubic bezier flow curves
              const dPath = `M ${layoutMetrics.rootX + 130} ${layoutMetrics.rootY + 22} 
                             C ${layoutMetrics.rootX + 220} ${layoutMetrics.rootY + 22}, 
                               ${layoutMetrics.chapterX - 30} ${chIndexY + 22}, 
                               ${layoutMetrics.chapterX} ${chIndexY + 22}`;

              return (
                <g key={`link-r-c-${ch.id}`}>
                  <path 
                    d={dPath} 
                    stroke={isFocused ? "#3b82f6" : isDestCritical ? "rgba(239, 68, 68, 0.15)" : "rgba(30, 41, 59, 0.5)"} 
                    strokeWidth={isFocused ? 2.5 : 1.5}
                    strokeDasharray={isFocused ? "5, 4" : "0"}
                    fill="none" 
                    className={isFocused ? "animate-[dash_10s_linear_infinite]" : ""}
                    style={{ strokeDashoffset: isFocused ? 20 : 0 }}
                  />
                  {isFocused && (
                    <circle r="4" fill="#3b82f6">
                      <animateMotion dur="5s" repeatCount="indefinite" path={dPath} />
                      <animate attributeName="r" values="3;6;3" dur="1.5s" repeatCount="indefinite" />
                    </circle>
                  )}
                </g>
              );
            })}

            {/* Draw connections from focused Chapter to Sub-Activities */}
            {subTasks.map((task, idx) => {
              const taskY = layoutMetrics.taskStartY + idx * layoutMetrics.taskSpacing;
              const isSelected = selectedNodeCode === task.code;
              const isNodeCritical = task.isCritical;

              const dPath = `M ${layoutMetrics.chapterX + 180} ${layoutMetrics.activeChapterY + 22} 
                             C ${layoutMetrics.chapterX + 260} ${layoutMetrics.activeChapterY + 22},
                               ${layoutMetrics.subTaskX - 20} ${taskY + 22},
                               ${layoutMetrics.subTaskX} ${taskY + 22}`;

              return (
                <g key={`link-c-t-${task.id}`}>
                  <path 
                    d={dPath}
                    stroke={isSelected ? "#10b981" : isNodeCritical ? "rgba(239, 68, 68, 0.4)" : "rgba(30, 41, 59, 0.5)"}
                    strokeWidth={isSelected ? 2.5 : 1.5}
                    strokeDasharray={isNodeCritical ? "3, 3" : ""}
                    fill="none"
                  />
                  {isSelected && (
                    <circle r="4" fill="#10b981">
                      <animateMotion dur="3s" repeatCount="indefinite" path={dPath} />
                    </circle>
                  )}
                </g>
              );
            })}
          </svg>

          {/* Graphical nodes grid container */}
          <div className="relative z-10 w-[900px] min-h-[720px] pb-10 pointer-events-auto">
            
            {/* TIER 1: The Root Node */}
            <div 
              className="absolute bg-[#1e293b] border-2 border-slate-700 rounded-xl p-3 w-[150px] shadow-lg text-center select-none"
              style={{ left: `${layoutMetrics.rootX}px`, top: `${layoutMetrics.rootY}px` }}
            >
              <span className="text-[10px] text-blue-400 font-mono font-bold tracking-wider uppercase block">PROYECTO CORE</span>
              <span className="text-white text-xs font-bold block mt-1">RESIDENCIAL 19 PISOS</span>
              <span className="text-[9px] text-gray-500 font-mono block mt-0.5">Torre Sismorresistente</span>
            </div>

            {/* TIER 2: Chapters Column */}
            {chapters.map((ch, idx) => {
              const itemY = layoutMetrics.chapterStartY + idx * layoutMetrics.chapterSpacing;
              const isFocused = ch.id === selectedChapter;
              const searchMatch = diagramSearch && ch.name.toLowerCase().includes(diagramSearch.toLowerCase());
              const isCrit = ch.isCritical;

              return (
                <div 
                  key={`chapter-node-${ch.id}`}
                  onClick={() => {
                    setSelectedChapter(ch.id);
                  }}
                  className={`absolute clickable-node cursor-pointer p-2 px-3 rounded-xl w-[190px] shadow-md transition-all flex flex-col justify-between border-2
                    ${isFocused 
                      ? 'bg-[#1e293b] border-[#3b82f6] text-white scale-[1.03]' 
                      : 'bg-[#111827] border-slate-800 text-slate-300 hover:border-slate-700'
                    }
                    ${searchMatch ? 'ring-2 ring-blue-500 animate-pulse' : ''}
                  `}
                  style={{ left: `${layoutMetrics.chapterX}px`, top: `${itemY}px`, height: '52px' }}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold bg-slate-800 px-1 py-0.2 rounded text-[#3b82f6]">
                      Capítulo {ch.code}
                    </span>
                    {isCrit && <Flame className="w-3.5 h-3.5 text-red-500 fill-current animate-pulse" />}
                  </div>
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[11px] font-semibold truncate leading-tight pr-1">{ch.name}</span>
                    <span className="text-[9px] text-slate-400 shrink-0 font-mono">({ch.tasksCount})</span>
                  </div>
                </div>
              );
            })}

            {/* TIER 3: Focused Sub-Tasks Column */}
            <div className="absolute" style={{ left: `${layoutMetrics.subTaskX}px`, top: '0px' }}>
              
              {/* Specialized dynamic Level Selector Header if active chapter is C */}
              {selectedChapter === 'C' && (
                <div className="bg-[#111827] border border-slate-800 rounded-xl p-2 mb-4 w-[280px] flex items-center justify-between shadow-lg">
                  <span className="text-[10px] font-semibold text-slate-400 flex items-center gap-1">
                    <Layers className="w-3.5 h-3.5 text-blue-500" />
                    Seleccionar Piso del Ciclo:
                  </span>
                  <select 
                    value={selectedFloorForC}
                    onChange={(e) => {
                      const val = parseInt(e.target.value);
                      setSelectedFloorForC(val);
                      if (onSelectFloor) onSelectFloor(val);
                    }}
                    className="bg-[#1e293b] text-white font-mono text-xs p-1 rounded font-bold border border-[#1e293b] focus:outline-none focus:border-[#3b82f6]"
                  >
                    {Array.from({ length: 19 }, (_, i) => (
                      <option key={i + 1} value={i + 1}>Piso {i + 1}</option>
                    ))}
                  </select>
                </div>
              )}

              {/* Listing sub-tasks */}
              <div className="flex flex-col gap-[14px]">
                {subTasks.map((task, idx) => {
                  const isSelected = selectedNodeCode === task.code;
                  const dictEntry = getDictionaryEntry(task.code);
                  const searchMatch = diagramSearch && (
                    task.name.toLowerCase().includes(diagramSearch.toLowerCase()) ||
                    task.code.toLowerCase().includes(diagramSearch.toLowerCase())
                  );
                  const actData = isSelected ? getActivityData(task.code) : null;

                  return (
                    <div 
                      key={`sub-task-diagram-container-${task.id}`} 
                      className="flex flex-col gap-1.5 w-[280px]"
                    >
                      <div 
                        onClick={() => {
                          if (dictEntry) {
                            onSelectNodeCode(task.code);
                          }
                        }}
                        className={`clickable-node cursor-pointer p-2.5 rounded-xl border-2 shadow-sm transition-all flex items-center justify-between
                          ${isSelected
                            ? 'bg-[#1e293b] border-[#10b981] text-white scale-[1.03]'
                            : 'bg-[#111827] border-slate-800 text-slate-300 hover:border-slate-700'
                          }
                          ${searchMatch ? 'ring-2 ring-emerald-500 animate-pulse' : ''}
                        `}
                        style={{ height: '42px' }}
                      >
                        <div className="flex items-center gap-2 overflow-hidden pr-2">
                          <span className="text-[9px] font-mono font-bold bg-slate-800 text-slate-400 px-1 py-0.5 rounded shrink-0">
                            {task.code}
                          </span>
                          <div className="flex flex-col min-w-0">
                            <span className="text-[11px] font-medium truncate leading-tight">{task.name}</span>
                            <span className="text-[8.5px] text-gray-500 truncate leading-none mt-0.5">Resp: {task.responsable || 'Equipo'}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          {task.isCritical && (
                            <Flame className="w-3 h-3 text-red-500 fill-current animate-pulse opacity-80" />
                          )}
                          {dictEntry ? (
                            <ChevronRight className={`w-3.5 h-3.5 ${isSelected ? 'text-[#10b981]' : 'text-slate-500'}`} />
                          ) : (
                            <span className="w-1.5 h-1.5 rounded-full bg-slate-700" />
                          )}
                        </div>
                      </div>

                      {/* Interactive inline checklist expansion under the selected graphic node */}
                      {isSelected && actData && (
                        <div 
                          className="p-3 bg-[#111c30] border border-blue-900/40 rounded-xl text-xs flex flex-col gap-2 shadow-lg animate-fade-in text-slate-300 w-full mt-0.5 shrink-0"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <div className="flex items-center justify-between border-b border-slate-700/50 pb-1">
                            <span className="font-bold text-slate-200 flex items-center gap-1">
                              <CheckSquare className="w-3.5 h-3.5 text-[#3b82f6]" />
                              Tareas de Control de Calidad
                            </span>
                            <span className="text-[9px] font-mono text-gray-400 bg-slate-800 px-1.5 rounded">
                              {actData.levelName}
                            </span>
                          </div>

                          <div className="flex flex-col gap-1.5 bg-[#090e1a]/95 p-2 rounded border border-slate-800/80 max-h-36 overflow-y-auto w-full select-none">
                            {actData.checklist.length === 0 ? (
                              <span className="text-gray-500 italic text-[10px]">Sin sub-tareas</span>
                            ) : (
                              actData.checklist.map((item, chkIdx) => (
                                <label 
                                  key={`diagram-inline-chk-${chkIdx}`} 
                                  className="flex items-start gap-2 cursor-pointer hover:text-white transition py-0.5 animate-fade-in"
                                >
                                  <input 
                                    type="checkbox"
                                    checked={item.done}
                                    onChange={() => {
                                      if (onToggleChecklist) {
                                        onToggleChecklist(task.code, chkIdx);
                                      }
                                    }}
                                    className="mt-0.5 rounded border-slate-700 bg-slate-900 text-[#3b82f6] focus:ring-0 cursor-pointer w-3.5 h-3.5"
                                  />
                                  <span className={`text-[11.5px] leading-tight ${item.done ? 'line-through text-slate-500' : 'text-slate-200 font-medium'}`}>
                                    {item.label}
                                  </span>
                                </label>
                              ))
                            )}
                          </div>

                          <div className="flex items-center justify-between gap-1 pt-1.5 border-t border-slate-700/40">
                            <div className="flex items-center gap-1">
                              <span className="text-[9px] text-gray-400 font-bold font-mono">ESTADO:</span>
                              <select
                                value={actData.status}
                                onChange={(e) => {
                                  if (onStatusChange) {
                                    onStatusChange(task.code, e.target.value as any);
                                  }
                                }}
                                className="bg-[#090e1a] text-slate-200 border border-slate-800 text-[10.5px] rounded px-1.5 py-0.5 font-bold focus:outline-none focus:border-[#3b82f6] outline-none cursor-pointer"
                              >
                                <option value="pending">Pendiente</option>
                                <option value="in_progress">En Curso</option>
                                <option value="qa_qc">Listo QA</option>
                                <option value="completed">Terminado</option>
                                <option value="blocked">Detenido</option>
                              </select>
                            </div>

                            <div className="flex items-center gap-1 font-mono text-[10px] font-bold text-gray-300">
                              <span className="text-blue-400">{actData.progress}%</span>
                              <div className="w-10 h-1 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                                <div 
                                  className={`h-full ${actData.status === 'completed' ? 'bg-[#10b981]' : actData.status === 'blocked' ? 'bg-[#ef4444]' : 'bg-[#3b82f6]'}`} 
                                  style={{ width: `${actData.progress}%` }} 
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Embedded footer status ticker bar for UX completeness */}
      <div className="flex flex-col sm:flex-row justify-between items-center bg-[#111827]/70 p-3 rounded-xl border border-slate-800 text-xs text-slate-400 gap-2">
        <span className="flex items-center gap-1.5 leading-tight">
          <Info className="text-[#3b82f6] w-4 h-4 shrink-0" />
          <span>Foco en: <strong>{chapters.find(c => c.id === selectedChapter)?.name}</strong></span>
        </span>
        <div className="flex items-center gap-3">
          <span className="font-mono text-[10.5px]">Nodos del nivel enfocado: {subTasks.length}</span>
          {selectedChapter === 'C' && (
            <span className="bg-[#10b981]/15 text-[#10b981] border border-[#10b981]/25 px-2 py-0.2 rounded font-bold font-mono text-[9px]">
              VISTA PISO {selectedFloorForC} ACTIVADA
            </span>
          )}
        </div>
      </div>

    </div>
  );
}
