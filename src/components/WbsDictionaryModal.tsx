import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  DATA,
  CHILDREN,
  PHASES,
  PARENT_MAP,
  phaseForCode,
  phaseMeta,
} from '../data/edtData';
import {
  getTechnicalDictionaryEntry,
  GENERAL_STANDARDS,
} from '../data/pdfDictionaryData';
import { WorkPackageProgress } from '../types';
import { generateFullDictionaryHtml, downloadFullDictionaryHtml } from '../utils/exportDictionaryPdf';
import {
  downloadHierarchicalCsv,
  downloadHierarchicalTextTree,
  downloadHierarchicalJson,
} from '../utils/exportHierarchicalWbs';
import { WbsHierarchicalListView } from './WbsHierarchicalListView';
import {
  X,
  Search,
  BookOpen,
  Printer,
  Download,
  Copy,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  ChevronsUpDown,
  ChevronsDownUp,
  Folder,
  FolderOpen,
  FolderTree,
  Scale,
  ShieldCheck,
  Package,
  Layers,
  FileText,
  UserCheck,
  CheckSquare,
  AlertTriangle,
  FileCheck2,
  Building2,
  Compass,
  ArrowLeft,
  ArrowRight,
  Check,
  FileSpreadsheet,
  ListTree,
  PanelLeftClose,
  PanelLeftOpen,
  PanelRightClose,
  PanelRightOpen,
  Columns2,
  Maximize2,
  Minimize2,
  GripVertical,
} from 'lucide-react';

interface WbsTreeNodeProps {
  code: string;
  depth: number;
  activeCode: string;
  onSelectNode: (code: string) => void;
  expandedCodes: Set<string>;
  toggleExpand: (code: string) => void;
  searchQuery: string;
  matchingSet: { matched: Set<string>; visible: Set<string> } | null;
  descendantCountMap: Record<string, number>;
}

const WbsTreeNode: React.FC<WbsTreeNodeProps> = ({
  code,
  depth,
  activeCode,
  onSelectNode,
  expandedCodes,
  toggleExpand,
  searchQuery,
  matchingSet,
  descendantCountMap,
}) => {
  const node = DATA[code];
  const entry = getTechnicalDictionaryEntry(code);
  const rawKids = CHILDREN[code] || [];
  const kids = matchingSet
    ? rawKids.filter((k) => matchingSet.visible.has(k))
    : rawKids;

  // Si hay búsqueda activa y este nodo no está en visible, no se renderiza
  if (matchingSet && !matchingSet.visible.has(code)) {
    return null;
  }

  const hasKids = kids.length > 0;
  // Si hay búsqueda activa, se auto-despliega si contiene elementos visibles
  const isExpanded = matchingSet ? (hasKids ? true : false) : expandedCodes.has(code);
  const isSelected = code === activeCode;
  const isMatched = matchingSet ? matchingSet.matched.has(code) : false;

  const isMacro = code.startsWith('F') || code === '00';
  const pKey = phaseForCode(code);
  const meta = phaseMeta[pKey] || phaseMeta.F0;
  const totalDescendants = descendantCountMap[code] || 0;

  const handleRowClick = () => {
    onSelectNode(code);
    if (hasKids && !matchingSet) {
      toggleExpand(code);
    }
  };

  const handleChevronClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleExpand(code);
  };

  return (
    <div className="w-full select-none" id={`tree-node-${code}`}>
      <div
        onClick={handleRowClick}
        className={`group relative flex items-center gap-1.5 px-2 py-1.5 rounded transition-all cursor-pointer text-left ${
          isSelected
            ? 'bg-blue-600 text-white font-bold shadow-xs'
            : isMatched
            ? 'bg-amber-50 hover:bg-amber-100 text-slate-900 border border-amber-300'
            : isMacro
            ? 'bg-slate-100 hover:bg-slate-200/90 text-slate-900 font-bold border border-slate-200 mt-1 mb-0.5'
            : 'hover:bg-slate-200/60 text-slate-800'
        }`}
      >
        {/* Guía de color lateral para macrofases */}
        {isMacro && !isSelected && (
          <div
            className="w-1.5 self-stretch rounded-xs shrink-0 mr-0.5"
            style={{ backgroundColor: meta.color }}
          />
        )}

        {/* Botón de despliegue / colapso si tiene hijos */}
        <div className="w-4 h-4 flex items-center justify-center shrink-0">
          {hasKids ? (
            <button
              type="button"
              onClick={handleChevronClick}
              className={`w-4 h-4 rounded flex items-center justify-center transition-colors cursor-pointer ${
                isSelected
                  ? 'hover:bg-blue-700 text-white'
                  : 'hover:bg-slate-300 text-slate-500 hover:text-slate-800'
              }`}
              title={isExpanded ? 'Colapsar grupo' : 'Desplegar grupo'}
            >
              {isExpanded ? (
                <ChevronDown className="w-3.5 h-3.5" />
              ) : (
                <ChevronRight className="w-3.5 h-3.5" />
              )}
            </button>
          ) : (
            <span
              className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                isSelected ? 'bg-white' : 'bg-slate-300 group-hover:bg-slate-500'
              }`}
            />
          )}
        </div>

        {/* Icono temático */}
        <div className="shrink-0 flex items-center">
          {isMacro ? (
            <Layers
              className={`w-3.5 h-3.5 ${
                isSelected ? 'text-white' : 'text-blue-600'
              }`}
            />
          ) : hasKids ? (
            isExpanded ? (
              <FolderOpen
                className={`w-3.5 h-3.5 ${
                  isSelected ? 'text-blue-100' : 'text-amber-600'
                }`}
              />
            ) : (
              <Folder
                className={`w-3.5 h-3.5 ${
                  isSelected ? 'text-blue-100' : 'text-amber-500'
                }`}
              />
            )
          ) : (
            <FileText
              className={`w-3 h-3 ${
                isSelected ? 'text-blue-200' : 'text-slate-400'
              }`}
            />
          )}
        </div>

        {/* Código WBS */}
        <span
          className={`px-1.5 py-0.2 rounded text-[9.5px] font-mono font-bold shrink-0 ${
            isSelected
              ? 'bg-white text-blue-800'
              : isMacro
              ? 'bg-slate-800 text-white'
              : 'bg-slate-200 text-slate-700'
          }`}
          style={
            !isSelected && !isMacro
              ? { borderLeft: `2.5px solid ${meta.color}` }
              : undefined
          }
        >
          {code}
        </span>

        {/* Nombre / Título */}
        <div className="min-w-0 flex-1 truncate">
          <span
            className={`text-xs leading-tight truncate block ${
              isSelected
                ? 'text-white'
                : isMacro
                ? 'text-slate-900 font-extrabold'
                : 'text-slate-800 font-medium'
            }`}
            title={node?.name || entry.name}
          >
            {node?.name || entry.name}
          </span>
        </div>

        {/* Contador de subitems */}
        {hasKids && (
          <span
            className={`text-[9px] font-mono px-1.5 py-0.2 rounded-full shrink-0 font-bold ${
              isSelected
                ? 'bg-blue-500 text-white'
                : isMacro
                ? 'bg-slate-200 text-slate-700'
                : 'bg-slate-200 text-slate-600'
            }`}
            title={`${totalDescendants} partidas contenidas`}
          >
            {totalDescendants}
          </span>
        )}

        {/* Indicador de coincidencia en búsqueda */}
        {isMatched && (
          <span className="text-[8.5px] font-bold uppercase bg-amber-200 text-amber-900 px-1 py-0.2 rounded shrink-0 border border-amber-400">
            Coincide
          </span>
        )}
      </div>

      {/* Renderizado recursivo de subgrupos con guía vertical alineada */}
      {hasKids && isExpanded && (
        <div className="border-l border-slate-200/90 ml-3.5 pl-1.5 flex flex-col space-y-0.5 my-0.5">
          {kids.map((kidCode) => (
            <WbsTreeNode
              key={kidCode}
              code={kidCode}
              depth={depth + 1}
              activeCode={activeCode}
              onSelectNode={onSelectNode}
              expandedCodes={expandedCodes}
              toggleExpand={toggleExpand}
              searchQuery={searchQuery}
              matchingSet={matchingSet}
              descendantCountMap={descendantCountMap}
            />
          ))}
        </div>
      )}
    </div>
  );
};

interface WbsDictionaryModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedCode: string | null;
  onSelectNode: (code: string) => void;
  progressMap?: Record<string, WorkPackageProgress>;
  onUpdateProgress?: (code: string, progress: WorkPackageProgress) => void;
}

export const WbsDictionaryModal: React.FC<WbsDictionaryModalProps> = ({
  isOpen,
  onClose,
  selectedCode,
  onSelectNode,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPhaseFilter, setSelectedPhaseFilter] = useState<string>('ALL');
  const [activeTab, setActiveTab] = useState<'formato' | 'jerarquia' | 'normativa' | 'articulos'>('formato');
  const [isCopied, setIsCopied] = useState(false);

  // Modo de visualización: 'split' (dividido con divisor arrastrable), 'left-only' (solo jerarquía), 'right-only' (solo ficha)
  const [panelViewMode, setPanelViewMode] = useState<'split' | 'left-only' | 'right-only'>('split');
  // Ancho del panel izquierdo en píxeles (predeterminado ~340px adaptativo)
  const [leftWidth, setLeftWidth] = useState<number>(() => {
    if (typeof window !== 'undefined') {
      return Math.min(420, Math.max(280, Math.floor(window.innerWidth * 0.30)));
    }
    return 340;
  });
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const splitBodyRef = useRef<HTMLDivElement>(null);

  // Manejadores de arrastre para redimensionar ventanas
  const handleMouseDownResize = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleTouchStartResize = () => {
    setIsDragging(true);
  };

  useEffect(() => {
    if (!isDragging) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (!splitBodyRef.current) return;
      const rect = splitBodyRef.current.getBoundingClientRect();
      const newWidth = e.clientX - rect.left;
      // Límites mínimos y máximos: mínimo 200px para árbol, mínimo 320px para el formato
      const minW = 200;
      const maxW = Math.max(minW + 100, rect.width - 320);
      const clamped = Math.min(Math.max(newWidth, minW), maxW);
      setLeftWidth(clamped);
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!splitBodyRef.current || !e.touches[0]) return;
      const rect = splitBodyRef.current.getBoundingClientRect();
      const newWidth = e.touches[0].clientX - rect.left;
      const minW = 180;
      const maxW = Math.max(minW + 100, rect.width - 260);
      const clamped = Math.min(Math.max(newWidth, minW), maxW);
      setLeftWidth(clamped);
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('touchmove', handleTouchMove);
    window.addEventListener('touchend', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [isDragging]);

  // Active code default to 00 if none selected
  const activeCode = selectedCode || '00';

  // List of all codes
  const allCodes = useMemo(() => Object.keys(DATA), []);

  // Conjunto de códigos expandidos en el árbol
  const [expandedCodes, setExpandedCodes] = useState<Set<string>>(() => {
    const initial = new Set<string>(['00', 'F0', 'F1', 'F2', 'F3']);
    if (selectedCode) {
      let cur: string | undefined = selectedCode;
      while (cur && cur !== '00') {
        const p = PARENT_MAP[cur];
        if (p) initial.add(p);
        cur = p;
      }
    }
    return initial;
  });

  // Auto-expandir la ruta hacia el elemento activo cada vez que cambia
  useEffect(() => {
    if (!activeCode) return;
    setExpandedCodes((prev) => {
      const next = new Set(prev);
      let cur: string | undefined = activeCode;
      while (cur && cur !== '00') {
        const p = PARENT_MAP[cur];
        if (p) next.add(p);
        cur = p;
      }
      return next;
    });

    // Auto-scroll suave para situar el nodo activo a la vista
    const timer = setTimeout(() => {
      const el = document.getElementById(`tree-node-${activeCode}`);
      if (el) {
        el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }
    }, 120);
    return () => clearTimeout(timer);
  }, [activeCode]);

  // Mapa de cantidad total de descendientes para mostrar badges informativos
  const descendantCountMap = useMemo(() => {
    const counts: Record<string, number> = {};
    const compute = (code: string, visited = new Set<string>()): number => {
      if (counts[code] !== undefined) return counts[code];
      if (visited.has(code)) return 0;
      visited.add(code);
      const kids = CHILDREN[code] || [];
      let count = kids.length;
      for (const k of kids) {
        count += compute(k, visited);
      }
      counts[code] = count;
      return count;
    };
    allCodes.forEach((code) => compute(code));
    compute('00');
    ['F0', 'F1', 'F2', 'F3'].forEach((k) => compute(k));
    return counts;
  }, [allCodes]);

  // Búsqueda inteligente que conserva la jerarquía y antecesores
  const matchingSet = useMemo(() => {
    if (!searchQuery.trim()) return null;
    const q = searchQuery.toLowerCase().trim();
    const matched = new Set<string>();
    const visible = new Set<string>();

    allCodes.forEach((code) => {
      const node = DATA[code];
      const entry = getTechnicalDictionaryEntry(code);
      const pKey = phaseForCode(code);

      if (selectedPhaseFilter !== 'ALL' && pKey !== selectedPhaseFilter) {
        return;
      }

      const matches =
        code.toLowerCase().includes(q) ||
        (node?.name && node.name.toLowerCase().includes(q)) ||
        (entry.definition && entry.definition.toLowerCase().includes(q)) ||
        (entry.scope && entry.scope.toLowerCase().includes(q)) ||
        (entry.level && entry.level.toLowerCase().includes(q));

      if (matches) {
        matched.add(code);
        visible.add(code);
        let cur: string | undefined = code;
        while (cur && cur !== '00') {
          const p = PARENT_MAP[cur];
          if (p) visible.add(p);
          cur = p;
        }
      }
    });

    return { matched, visible };
  }, [allCodes, searchQuery, selectedPhaseFilter]);

  // Alternar colapso / despliegue individual
  const toggleExpand = (code: string) => {
    setExpandedCodes((prev) => {
      const next = new Set(prev);
      if (next.has(code)) {
        next.delete(code);
      } else {
        next.add(code);
      }
      return next;
    });
  };

  // Expandir todas las ramas del árbol
  const handleExpandAll = () => {
    const allParents = new Set<string>(['00', 'F0', 'F1', 'F2', 'F3', 'F4']);
    Object.entries(CHILDREN).forEach(([p, kids]) => {
      if (kids && kids.length > 0) {
        allParents.add(p);
      }
    });
    setExpandedCodes(allParents);
  };

  // Colapsar todo
  const handleCollapseAll = () => {
    setExpandedCodes(new Set());
  };

  // Expandir solo nivel 1 (Fases)
  const handleExpandLevel1 = () => {
    setExpandedCodes(new Set(['00']));
  };

  // Expandir nivel 2 (Paquetes principales)
  const handleExpandLevel2 = () => {
    setExpandedCodes(new Set(['00', 'F0', 'F1', 'F2', 'F3', 'F4']));
  };

  // Expandir nivel 3 (Subpaquetes)
  const handleExpandLevel3 = () => {
    const level3Set = new Set<string>(['00', 'F0', 'F1', 'F2', 'F3', 'F4']);
    ['F0', 'F1', 'F2', 'F3', 'F4'].forEach((f) => {
      (CHILDREN[f] || []).forEach((c) => {
        level3Set.add(c);
      });
    });
    setExpandedCodes(level3Set);
  };

  // Nodos de nivel superior para el árbol
  const topLevelCodes = useMemo(() => {
    if (selectedPhaseFilter !== 'ALL') {
      return [selectedPhaseFilter];
    }
    return ['F0', 'F1', 'F2', 'F3', 'F4'];
  }, [selectedPhaseFilter]);

  // Close on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isMacro = activeCode.startsWith('F');
  const dict = getTechnicalDictionaryEntry(activeCode);
  const pKey = isMacro ? activeCode : phaseForCode(activeCode);
  const meta = phaseMeta[pKey] || phaseMeta.F0;
  const kids = isMacro ? PHASES[activeCode]?.children || [] : CHILDREN[activeCode] || [];

  // Breadcrumbs
  const getBreadcrumbs = () => {
    if (isMacro) return ['00', activeCode];
    const path: string[] = [];
    let cur: string | undefined = activeCode;
    while (cur && cur !== '00') {
      path.unshift(cur);
      cur = PARENT_MAP[cur];
    }
    path.unshift('00');
    return path;
  };

  // Previous / Next node navigation
  const currentIndex = allCodes.indexOf(activeCode);
  const prevCode = currentIndex > 0 ? allCodes[currentIndex - 1] : null;
  const nextCode = currentIndex < allCodes.length - 1 ? allCodes[currentIndex + 1] : null;

  const handleCopyFicha = () => {
    const text = [
      `=================================================================`,
      `FORMATO OFICIAL DE DICCIONARIO DE LA EDT / WBS (FT-EDT-SM-01)`,
      `PROYECTO: SONORA MONTANA – ETAPA 1`,
      `SISTEMA ESTRUCTURAL (NSR-10 A.3.2): Sistema de muros de carga portante en el que las cargas verticales y horizontales son transmitidas o soportadas por el mismo (Muros de concreto reforzado DMO)`,
      `=================================================================`,
      `CÓDIGO WBS: ${dict.code}`,
      `ELEMENTO: ${dict.name}`,
      `NIVEL EDT: ${dict.level || 'Paquete de Trabajo'}`,
      `FASE / PAQUETE EDT: ${meta.label}`,
      `-----------------------------------------------------------------`,
      `1. DEFINICIÓN TÉCNICA:`,
      dict.definition || 'Conforme a especificaciones estructurales.',
      ``,
      `2. ALCANCE INCLUIDO:`,
      dict.scope || 'Ejecución y control integral del componente.',
      ``,
      `3. MATRIZ DE RESPONSABILIDADES FUNCIONALES (Art. 18):`,
      `• Recepción: ${dict.responsibles?.reception || 'Almacenista / Residente'}`,
      `• Inspección: ${dict.responsibles?.inspection || 'Profesional estructural / Residente de calidad'}`,
      `• Ejecución: ${dict.responsibles?.execution || 'Cuadrilla especializada y personal de obra'}`,
      ``,
      `4. SECUENCIA OPERATIVA CONSTRUCTIVA:`,
      ...(dict.operations || []).map((op, idx) => `${idx + 1}. ${op}`),
      ``,
      `5. MATERIALES Y RECURSOS (Art. 19):`,
      ...(dict.materials || []).map((m) => `• ${m}`),
      ``,
      `6. CRITERIO DE TERMINACIÓN (Art. 21 - Ejecutar ≠ terminar):`,
      dict.terminationCriterion || 'Ejecutado, inspeccionado con tolerancias aprobadas y formalmente liberado.',
      ``,
      `7. CONTROL ASOCIADO:`,
      dict.associatedControl || 'Inspección técnica, control topográfico y calidad.',
      ``,
      `8. EVIDENCIAS DOCUMENTALES:`,
      ...(dict.evidence || ['Registro de inspección y protocolo de liberación']).map((ev) => `• ${ev}`),
      ``,
      `9. EXCLUSIONES DEL ALCANCE (Art. 22):`,
      ...(dict.exclusions || ['No incluye acabados arquitectónicos, mampostería ni elementos no estructurales.']).map((ex) => `• ${ex}`),
      ``,
      `10. CADENA DE TRAZABILIDAD (Art. 20):`,
      `Código EDT (${dict.code}) → Sistema (Muros de Carga Portante / NSR-10) → Nivel → Elemento (${dict.name}) → Plano → Geometría → Material → Proceso → Actividad → Responsable → Inspección → Ejecución → Evidencia → Estado.`,
      `=================================================================`,
    ].join('\n');

    navigator.clipboard.writeText(text);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handlePrintSingleCard = () => {
    window.print();
  };

  const handleExportFullDictionary = () => {
    // Abrir ventana con todo el dossier imprimible
    const htmlContent = generateFullDictionaryHtml();
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.open();
      printWindow.document.write(htmlContent);
      printWindow.document.close();
      // Pequeño retardo para asegurar que los estilos se rendericen antes de imprimir
      setTimeout(() => {
        printWindow.focus();
        printWindow.print();
      }, 500);
    } else {
      // Fallback si popup está bloqueado: descargar archivo HTML completo directamente
      downloadFullDictionaryHtml();
    }
  };

  return (
    <div
      id="wbs-dictionary-modal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-xs p-1 sm:p-2 overflow-hidden animate-in fade-in duration-150"
    >
      <div className="bg-white w-full h-full max-w-[99vw] max-h-[99vh] rounded-lg shadow-2xl border border-slate-300 flex flex-col overflow-hidden text-slate-900">
        {/* Barra Superior del Submódulo - Compacta y Elegante */}
        <header className="px-3 py-1.5 bg-slate-900 text-white border-b border-slate-800 flex items-center justify-between shrink-0 gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-6 h-6 rounded bg-blue-600 flex items-center justify-center text-white font-bold text-xs shrink-0 shadow-xs">
              <BookOpen className="w-3.5 h-3.5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 flex-wrap">
                <h1 className="text-xs font-bold text-white truncate">
                  Diccionario WBS · FT-EDT-SM-01
                </h1>
                <span className="px-1.5 py-0.2 rounded bg-blue-500/30 text-blue-300 font-mono text-[10px] font-bold border border-blue-400/30">
                  366 Nodos
                </span>
                <span className="hidden sm:inline-block px-1.5 py-0.2 rounded bg-slate-800 text-slate-300 text-[10px]">
                  Sonora Montana – Etapa 1
                </span>
              </div>
            </div>
          </div>

          {/* Botones de Acción Global */}
          <div className="flex items-center gap-1.5 shrink-0">
            {/* Selector de Modos de Vista / Paneles */}
            <div className="hidden sm:flex items-center bg-slate-800/90 p-0.5 rounded border border-slate-700 text-[10.5px]">
              <button
                type="button"
                onClick={() => setPanelViewMode('left-only')}
                className={`px-2 py-0.5 rounded font-bold transition-all cursor-pointer flex items-center gap-1 ${
                  panelViewMode === 'left-only'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-300 hover:text-white'
                }`}
                title="Maximizar Jerarquía WBS (100% ancho de pantalla)"
              >
                <PanelLeftClose className="w-3 h-3" />
                <span className="hidden md:inline">Solo Jerarquía</span>
              </button>
              <button
                type="button"
                onClick={() => setPanelViewMode('split')}
                className={`px-2 py-0.5 rounded font-bold transition-all cursor-pointer flex items-center gap-1 ${
                  panelViewMode === 'split'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-300 hover:text-white'
                }`}
                title="Vista Dividida Ajustable (Jerarquía + Ficha con barra desplazable)"
              >
                <Columns2 className="w-3 h-3" />
                <span className="hidden md:inline">Dividido</span>
              </button>
              <button
                type="button"
                onClick={() => setPanelViewMode('right-only')}
                className={`px-2 py-0.5 rounded font-bold transition-all cursor-pointer flex items-center gap-1 ${
                  panelViewMode === 'right-only'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-300 hover:text-white'
                }`}
                title="Maximizar Ficha Técnica (100% ancho de pantalla)"
              >
                <PanelRightClose className="w-3 h-3" />
                <span className="hidden md:inline">Solo Ficha</span>
              </button>
            </div>

            {/* Botón Descargar 366 Partidas en Excel (.csv Jerárquico) */}
            <button
              onClick={downloadHierarchicalCsv}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-bold shadow-xs transition-colors cursor-pointer border border-emerald-700"
              title="Descargar las 366 partidas en orden jerárquico para Microsoft Excel (.csv)"
            >
              <FileSpreadsheet className="w-3 h-3" />
              <span className="hidden sm:inline">Descargar Excel (.csv)</span>
              <span className="sm:hidden">Excel</span>
            </button>

            {/* Botón Descargar Árbol TXT */}
            <button
              onClick={downloadHierarchicalTextTree}
              className="hidden xl:inline-flex items-center gap-1 px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px] font-medium border border-slate-700 transition-colors cursor-pointer"
              title="Descargar esquema del árbol en texto plano (.txt)"
            >
              <FileText className="w-3 h-3" />
              <span>Árbol (.txt)</span>
            </button>

            <button
              onClick={handleExportFullDictionary}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-blue-600 hover:bg-blue-500 text-white text-[11px] font-bold shadow-xs transition-colors cursor-pointer"
              title="Exportar todas las 366 fichas del diccionario a PDF / Impresión oficial"
            >
              <Printer className="w-3 h-3" />
              <span className="hidden sm:inline">Exportar Todo (PDF)</span>
              <span className="sm:hidden">PDF</span>
            </button>

            <button
              onClick={downloadFullDictionaryHtml}
              className="hidden 2xl:inline-flex items-center gap-1 px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px] font-medium border border-slate-700 transition-colors cursor-pointer"
              title="Descargar archivo HTML autocontenido para abrir offline"
            >
              <Download className="w-3 h-3" />
              <span>Descargar HTML</span>
            </button>

            <button
              onClick={handlePrintSingleCard}
              className="inline-flex items-center gap-1 px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px] font-medium border border-slate-700 transition-colors cursor-pointer"
              title="Imprimir o guardar como PDF la ficha técnica actual"
            >
              <Printer className="w-3 h-3 text-slate-300" />
              <span className="hidden sm:inline">Imprimir</span>
            </button>

            <button
              onClick={handleCopyFicha}
              className="inline-flex items-center gap-1 px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px] font-medium border border-slate-700 transition-colors cursor-pointer"
              title="Copiar contenido de la ficha técnica al portapapeles"
            >
              {isCopied ? (
                <>
                  <Check className="w-3 h-3 text-emerald-400" />
                  <span className="text-emerald-400 font-bold text-[11px]">Copiado</span>
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3 text-slate-300" />
                  <span className="hidden sm:inline">Copiar</span>
                </>
              )}
            </button>

            <button
              onClick={onClose}
              className="p-1 rounded bg-slate-800 hover:bg-rose-600 text-slate-300 hover:text-white transition-colors cursor-pointer ml-1"
              title="Cerrar ventana del diccionario (Esc)"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* Cuerpo Dividido en 2 Columnas: Explorador de Nodos (Izq) y Formato Oficial (Der) */}
        <div
          ref={splitBodyRef}
          className={`flex-1 flex flex-col md:flex-row min-h-0 overflow-hidden relative ${
            isDragging ? 'select-none cursor-col-resize' : ''
          }`}
        >
          {/* Columna Izquierda: Explorador Jerárquico Desplegable por Macrogrupos y Grupos */}
          <aside
            style={
              panelViewMode === 'split'
                ? { width: `${leftWidth}px` }
                : undefined
            }
            className={`bg-slate-50 border-r border-slate-200 flex flex-col min-h-0 ${
              panelViewMode === 'right-only'
                ? 'hidden'
                : panelViewMode === 'left-only'
                ? 'w-full flex-1'
                : 'w-full md:shrink-0'
            }`}
          >
            {/* Banner de control cuando la jerarquía está maximizada al 100% */}
            {panelViewMode === 'left-only' && (
              <div className="px-3 py-1.5 bg-blue-50 border-b border-blue-200 flex items-center justify-between text-xs text-blue-900 shrink-0">
                <div className="flex items-center gap-1.5 font-bold text-[11px]">
                  <FolderTree className="w-3.5 h-3.5 text-blue-600" />
                  <span>Jerarquía WBS Completa (100% Pantalla)</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setPanelViewMode('split')}
                    className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-blue-600 hover:bg-blue-500 text-white font-bold text-[10.5px] shadow-xs cursor-pointer transition-colors"
                    title="Restaurar vista dividida para ver la ficha técnica"
                  >
                    <Columns2 className="w-3 h-3" />
                    <span>Restaurar Dividido</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPanelViewMode('right-only')}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white hover:bg-slate-100 border border-slate-300 text-slate-700 font-semibold text-[10.5px] cursor-pointer transition-colors shadow-2xs"
                    title="Ver ficha técnica"
                  >
                    <FileText className="w-3 h-3 text-blue-600" />
                    <span>Ver Ficha</span>
                  </button>
                </div>
              </div>
            )}

            {/* Buscador de Componentes y controles de tamaño */}
            <div className="p-2 border-b border-slate-200 bg-white space-y-1.5 shrink-0">
              <div className="flex items-center gap-1">
                <div className="relative flex-1">
                  <Search className="w-3 h-3 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Buscar código o elemento..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-7 pr-6 py-1 bg-slate-100 border border-slate-300 rounded text-xs text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-blue-600 transition-colors"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-0.5 cursor-pointer"
                      title="Limpiar búsqueda"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </div>

                {/* Botones para minimizar o maximizar panel izquierdo si está dividido */}
                {panelViewMode === 'split' && (
                  <div className="hidden md:flex items-center gap-0.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => setPanelViewMode('right-only')}
                      className="p-1 rounded text-slate-500 hover:text-slate-900 hover:bg-slate-100 border border-slate-200 transition-colors cursor-pointer"
                      title="Minimizar panel de jerarquía (ver solo ficha técnica)"
                    >
                      <PanelLeftClose className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setPanelViewMode('left-only')}
                      className="p-1 rounded text-slate-500 hover:text-slate-900 hover:bg-slate-100 border border-slate-200 transition-colors cursor-pointer"
                      title="Maximizar panel de jerarquía al 100%"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>

              {/* Filtros por Macro-Fase - Compactos */}
              <div className="flex items-center gap-1 overflow-x-auto pb-0.5 text-[9.5px] whitespace-nowrap">
                <button
                  onClick={() => setSelectedPhaseFilter('ALL')}
                  className={`px-1.5 py-0.5 rounded font-bold transition-colors cursor-pointer ${
                    selectedPhaseFilter === 'ALL'
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                  }`}
                >
                  Todos ({allCodes.length})
                </button>
                <button
                  onClick={() => setSelectedPhaseFilter('F0')}
                  className={`px-1.5 py-0.5 rounded font-bold transition-colors cursor-pointer ${
                    selectedPhaseFilter === 'F0'
                      ? 'bg-slate-800 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-300'
                  }`}
                >
                  0.0 Gestión
                </button>
                <button
                  onClick={() => setSelectedPhaseFilter('F1')}
                  className={`px-1.5 py-0.5 rounded font-bold transition-colors cursor-pointer ${
                    selectedPhaseFilter === 'F1'
                      ? 'bg-blue-600 text-white'
                      : 'bg-blue-50 text-blue-800 hover:bg-blue-100 border border-blue-200'
                  }`}
                >
                  1.0 Preliminares
                </button>
                <button
                  onClick={() => setSelectedPhaseFilter('F2')}
                  className={`px-1.5 py-0.5 rounded font-bold transition-colors cursor-pointer ${
                    selectedPhaseFilter === 'F2'
                      ? 'bg-teal-600 text-white'
                      : 'bg-teal-50 text-teal-800 hover:bg-teal-100 border border-teal-200'
                  }`}
                >
                  2.0 Subestructura
                </button>
                <button
                  onClick={() => setSelectedPhaseFilter('F3')}
                  className={`px-1.5 py-0.5 rounded font-bold transition-colors cursor-pointer ${
                    selectedPhaseFilter === 'F3'
                      ? 'bg-purple-600 text-white'
                      : 'bg-purple-50 text-purple-800 hover:bg-purple-100 border border-purple-200'
                  }`}
                >
                  3.0 Superestructura
                </button>
              </div>
            </div>

            {/* Barra de Control de Despliegue y Conteo */}
            <div className="px-2.5 py-1.5 bg-slate-100 border-b border-slate-200 text-[10px] text-slate-600 flex items-center justify-between font-medium shrink-0">
              <div className="flex items-center gap-1 truncate">
                <FolderTree className="w-3 h-3 text-slate-500 shrink-0" />
                <span className="truncate">
                  {matchingSet
                    ? `${matchingSet.matched.size} encontradas`
                    : selectedPhaseFilter === 'ALL'
                    ? '366 partidas'
                    : `${topLevelCodes.length > 0 ? descendantCountMap[topLevelCodes[0]] || 0 : 0} partidas`}
                </span>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={handleExpandAll}
                  className="px-1.5 py-0.5 rounded bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-700 text-[9.5px] font-bold flex items-center gap-0.5 transition-colors cursor-pointer shadow-2xs"
                  title="Desplegar todas las ramas del árbol"
                >
                  <ChevronsUpDown className="w-3 h-3 text-blue-600" />
                  <span>Desplegar</span>
                </button>
                <button
                  type="button"
                  onClick={handleCollapseAll}
                  className="px-1.5 py-0.5 rounded bg-white hover:bg-slate-200 border border-slate-300 text-slate-700 text-[9.5px] font-semibold flex items-center gap-0.5 transition-colors cursor-pointer shadow-2xs"
                  title="Contraer árbol"
                >
                  <ChevronsDownUp className="w-3 h-3" />
                  <span>Contraer</span>
                </button>
                <div className="hidden sm:flex items-center gap-0.5 border-l border-slate-300 pl-1">
                  <button
                    type="button"
                    onClick={handleExpandLevel2}
                    className="px-1 py-0.5 hover:bg-slate-200 rounded text-slate-600 text-[9px] font-semibold cursor-pointer"
                    title="Nivel 2 (Fases y Paquetes)"
                  >
                    N2
                  </button>
                  <button
                    type="button"
                    onClick={handleExpandLevel3}
                    className="px-1 py-0.5 hover:bg-slate-200 rounded text-slate-600 text-[9px] font-semibold cursor-pointer"
                    title="Nivel 3 (Subpaquetes)"
                  >
                    N3
                  </button>
                </div>
              </div>
            </div>

            {/* Árbol Jerárquico Desplegable */}
            <div className="flex-1 overflow-y-auto p-1 space-y-0.5">
              {/* Opción de Nivel Raíz: 00 Proyecto Sonora Montana (cuando se ven todas las fases) */}
              {selectedPhaseFilter === 'ALL' && !matchingSet && (
                <div className="mb-1">
                  <button
                    type="button"
                    onClick={() => onSelectNode('00')}
                    className={`w-full text-left px-2 py-1.5 rounded transition-all cursor-pointer flex items-center justify-between border ${
                      activeCode === '00'
                        ? 'bg-blue-600 text-white border-blue-700 shadow-xs font-bold'
                        : 'bg-white hover:bg-slate-100 text-slate-900 border-slate-300 shadow-2xs'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 min-w-0">
                      <Building2
                        className={`w-3.5 h-3.5 shrink-0 ${
                          activeCode === '00' ? 'text-white' : 'text-blue-600'
                        }`}
                      />
                      <div className="min-w-0">
                        <div className="text-[11px] font-extrabold truncate">
                          00 PROYECTO SONORA MONTANA
                        </div>
                        <div
                          className={`text-[9px] truncate ${
                            activeCode === '00' ? 'text-blue-100' : 'text-slate-500'
                          }`}
                        >
                          EDT / WBS Global · Nivel 0
                        </div>
                      </div>
                    </div>
                    <span
                      className={`text-[9px] font-mono px-1.5 py-0.5 rounded font-bold shrink-0 ${
                        activeCode === '00'
                          ? 'bg-blue-700 text-white'
                          : 'bg-slate-100 text-slate-700 border border-slate-200'
                      }`}
                    >
                      366 partidas
                    </span>
                  </button>
                </div>
              )}

              {/* Mensaje de no resultados */}
              {matchingSet && matchingSet.matched.size === 0 ? (
                <div className="p-6 text-center text-slate-400 text-xs flex flex-col items-center gap-2">
                  <Search className="w-5 h-5 text-slate-300" />
                  <span>No se encontraron partidas para "{searchQuery}".</span>
                  <button
                    onClick={() => setSearchQuery('')}
                    className="text-[11px] text-blue-600 hover:underline font-bold cursor-pointer"
                  >
                    Restablecer búsqueda
                  </button>
                </div>
              ) : (
                topLevelCodes.map((macroCode) => (
                  <WbsTreeNode
                    key={macroCode}
                    code={macroCode}
                    depth={0}
                    activeCode={activeCode}
                    onSelectNode={onSelectNode}
                    expandedCodes={expandedCodes}
                    toggleExpand={toggleExpand}
                    searchQuery={searchQuery}
                    matchingSet={matchingSet}
                    descendantCountMap={descendantCountMap}
                  />
                ))
              )}
            </div>
          </aside>

          {/* Divisor Arrastrable para Ajustar el Tamaño de las Ventanas (en modo dividido) */}
          {panelViewMode === 'split' && (
            <div
              onMouseDown={handleMouseDownResize}
              onTouchStart={handleTouchStartResize}
              className={`hidden md:flex w-2 hover:w-3 items-center justify-center cursor-col-resize select-none bg-slate-200 hover:bg-blue-500 transition-all shrink-0 z-20 group relative ${
                isDragging ? 'bg-blue-600 w-3 shadow-md' : ''
              }`}
              title="Arrastrar para redimensionar ventanas · Doble clic para restablecer ancho (340px)"
              onDoubleClick={() => setLeftWidth(340)}
            >
              <div className="h-10 w-0.5 rounded-full bg-slate-400 group-hover:bg-white transition-colors" />

              {/* Botones de acción rápida al pasar el cursor sobre la barra divisoria */}
              <div className="absolute top-1/2 -translate-y-1/2 hidden group-hover:flex flex-col gap-0.5 z-30 pointer-events-auto bg-slate-900 p-0.5 rounded shadow-lg border border-slate-700">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setPanelViewMode('right-only');
                  }}
                  className="p-1 hover:bg-blue-600 text-slate-300 hover:text-white rounded cursor-pointer transition-colors"
                  title="Minimizar jerarquía (Ver solo ficha)"
                >
                  <ChevronLeft className="w-3 h-3" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLeftWidth(340);
                  }}
                  className="p-0.5 hover:bg-blue-600 text-slate-300 hover:text-white rounded cursor-pointer transition-colors text-[8px] font-mono font-bold text-center"
                  title="Restablecer tamaño predeterminado (340px)"
                >
                  340
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setPanelViewMode('left-only');
                  }}
                  className="p-1 hover:bg-blue-600 text-slate-300 hover:text-white rounded cursor-pointer transition-colors"
                  title="Maximizar jerarquía (Ocultar ficha)"
                >
                  <ChevronRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          )}

          {/* Columna Derecha: Visor del Formato Oficial de la Ficha Técnica */}
          <main
            className={`bg-slate-100 overflow-hidden flex flex-col min-h-0 ${
              panelViewMode === 'left-only' ? 'hidden' : 'flex-1'
            }`}
          >
            {/* Barra Única Superior: Identificación del Nodo, Pestañas y Navegación */}
            <div className="px-3 py-1.5 bg-white border-b border-slate-200 flex items-center justify-between gap-2 shrink-0 shadow-2xs">
              {/* Izquierda: Código WBS + Nombre + Migas de pan */}
              <div className="flex items-center gap-1.5 min-w-0 overflow-x-auto text-[11px]">
                {panelViewMode === 'right-only' && (
                  <button
                    type="button"
                    onClick={() => setPanelViewMode('split')}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-700 text-[10.5px] font-bold transition-colors cursor-pointer shrink-0 shadow-2xs mr-1"
                    title="Mostrar panel de jerarquía"
                  >
                    <PanelLeftOpen className="w-3.5 h-3.5 text-blue-600" />
                    <span>Mostrar Jerarquía</span>
                  </button>
                )}

                <span
                  className="font-mono font-black text-xs px-2 py-0.5 rounded text-white shrink-0"
                  style={{ backgroundColor: meta.color }}
                >
                  {dict.code}
                </span>
                <span className="font-bold text-slate-900 truncate max-w-xs md:max-w-md">
                  {dict.name}
                </span>
                <span className="text-slate-300 hidden lg:inline">|</span>
                <div className="hidden xl:flex items-center gap-1 text-[10px] text-slate-500 truncate">
                  {getBreadcrumbs().map((crumb, i, arr) => (
                    <React.Fragment key={crumb}>
                      <button
                        onClick={() => onSelectNode(crumb)}
                        className="hover:text-blue-600 hover:underline cursor-pointer"
                      >
                        {crumb}
                      </button>
                      {i < arr.length - 1 && (
                        <ChevronRight className="w-2.5 h-2.5 text-slate-400 shrink-0" />
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              {/* Derecha: Pestañas de Vista y Navegación Anterior/Siguiente */}
              <div className="flex items-center gap-1 shrink-0">
                <div className="flex items-center bg-slate-100 p-0.5 rounded border border-slate-200">
                  <button
                    onClick={() => setActiveTab('formato')}
                    className={`px-2 py-0.5 rounded text-[11px] font-bold transition-all cursor-pointer flex items-center gap-1 ${
                      activeTab === 'formato'
                        ? 'bg-blue-600 text-white shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <FileText className="w-3 h-3" />
                    <span>Formato Oficial</span>
                  </button>

                  <button
                    onClick={() => setActiveTab('jerarquia')}
                    className={`px-2 py-0.5 rounded text-[11px] font-bold transition-all cursor-pointer flex items-center gap-1 ${
                      activeTab === 'jerarquia'
                        ? 'bg-emerald-600 text-white shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                    title="Listado jerárquico interactivo desplegable de las 366 partidas y descarga en Excel"
                  >
                    <ListTree className="w-3 h-3" />
                    <span>Listado Jerárquico (366)</span>
                  </button>

                  <button
                    onClick={() => setActiveTab('normativa')}
                    className={`px-2 py-0.5 rounded text-[11px] font-bold transition-all cursor-pointer flex items-center gap-1 ${
                      activeTab === 'normativa'
                        ? 'bg-blue-600 text-white shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Scale className="w-3 h-3" />
                    <span>Normativa NSR-10</span>
                  </button>

                  <button
                    onClick={() => setActiveTab('articulos')}
                    className={`px-2 py-0.5 rounded text-[11px] font-bold transition-all cursor-pointer flex items-center gap-1 ${
                      activeTab === 'articulos'
                        ? 'bg-blue-600 text-white shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <BookOpen className="w-3 h-3" />
                    <span>Art. 18-23</span>
                  </button>
                </div>

                {/* Botones Anterior / Siguiente */}
                <div className="flex items-center gap-0.5 ml-1 border-l border-slate-200 pl-1.5">
                  <button
                    disabled={!prevCode}
                    onClick={() => prevCode && onSelectNode(prevCode)}
                    className="p-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 disabled:opacity-20 disabled:cursor-not-allowed transition-colors cursor-pointer"
                    title={prevCode ? `Anterior: ${prevCode}` : 'Sin anterior'}
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </button>
                  <span className="font-mono text-[10px] text-slate-500 px-1 font-semibold">
                    {currentIndex + 1}/{allCodes.length}
                  </span>
                  <button
                    disabled={!nextCode}
                    onClick={() => nextCode && onSelectNode(nextCode)}
                    className="p-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 disabled:opacity-20 disabled:cursor-not-allowed transition-colors cursor-pointer"
                    title={nextCode ? `Siguiente: ${nextCode}` : 'Sin siguiente'}
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Botón Maximizar / Restaurar Formato de Ficha */}
                <button
                  type="button"
                  onClick={() =>
                    setPanelViewMode((prev) => (prev === 'right-only' ? 'split' : 'right-only'))
                  }
                  className="hidden md:flex items-center justify-center p-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 border border-slate-200 transition-colors cursor-pointer ml-1"
                  title={
                    panelViewMode === 'right-only'
                      ? 'Restaurar vista dividida (ver jerarquía y formato)'
                      : 'Maximizar ficha técnica al 100% (ocultar panel de jerarquía)'
                  }
                >
                  {panelViewMode === 'right-only' ? (
                    <Minimize2 className="w-3.5 h-3.5 text-blue-600" />
                  ) : (
                    <Maximize2 className="w-3.5 h-3.5 text-slate-600" />
                  )}
                </button>
              </div>
            </div>

            {/* Contenido Desplazable del Formato Oficial / Jerarquía */}
            <div className={`flex-1 overflow-y-auto ${activeTab === 'jerarquia' ? 'p-2 sm:p-3 bg-slate-100' : 'p-3 sm:p-5 bg-slate-200/50'}`}>
              {activeTab === 'jerarquia' && (
                <WbsHierarchicalListView
                  activeCode={activeCode}
                  onSelectNode={onSelectNode}
                  onViewFicha={(code) => {
                    onSelectNode(code);
                    setActiveTab('formato');
                    if (panelViewMode === 'left-only') {
                      setPanelViewMode('split');
                    }
                  }}
                />
              )}

              {activeTab === 'formato' && (
                /* ============================================================ */
                /* HOJA TÉCNICA EN FORMATO OFICIAL WBS (FT-EDT-SM-01)          */
                /* ============================================================ */
                <div
                  id="printable-ficha"
                  className="w-full max-w-5xl mx-auto bg-white rounded-lg border-2 border-slate-800 shadow-md overflow-hidden text-xs text-slate-900 font-sans"
                >
                  {/* Encabezado Oficial Institucional */}
                  <div className="border-b-2 border-slate-800 bg-slate-50">
                    <div className="grid grid-cols-1 sm:grid-cols-12 divide-y sm:divide-y-0 sm:divide-x border-slate-300">
                      {/* Logo / Proyecto */}
                      <div className="sm:col-span-4 p-3 flex flex-col justify-center">
                        <span className="text-[9px] font-extrabold uppercase tracking-wider text-slate-500">
                          PROYECTO DE CONSTRUCCIÓN
                        </span>
                        <h2 className="text-sm font-black text-slate-900 tracking-tight">
                          SONORA MONTANA – ETAPA 1
                        </h2>
                        <span className="text-[10px] font-semibold text-blue-700">
                          Sistema de Muros de Carga Portante / Concreto DMO
                        </span>
                      </div>

                      {/* Título Central del Documento */}
                      <div className="sm:col-span-5 p-3 text-center flex flex-col justify-center bg-white">
                        <span className="text-[9px] font-extrabold uppercase tracking-wider text-slate-500">
                          DICCIONARIO DE LA EDT / WBS
                        </span>
                        <h3 className="text-sm sm:text-base font-black text-slate-900 leading-snug">
                          {dict.name}
                        </h3>
                        <div className="flex items-center justify-center gap-1.5 mt-1">
                          <span className="text-[10px] font-bold text-slate-700 bg-slate-100 px-2 py-0.2 rounded border border-slate-300">
                            Nivel EDT: {dict.level || 'Paquete de Trabajo'}
                          </span>
                        </div>
                      </div>

                      {/* Cuadro de Código y Control Documental */}
                      <div className="sm:col-span-3 p-3 bg-slate-50 flex flex-col justify-center items-center sm:items-end text-right">
                        <span className="text-[9px] font-bold text-slate-500 uppercase">CÓDIGO WBS</span>
                        <div className="text-base sm:text-lg font-mono font-black text-slate-900 bg-slate-200 px-2 py-0.5 rounded border border-slate-400">
                          {dict.code}
                        </div>
                        <span className="text-[9px] text-slate-500 mt-0.5">Formato: FT-EDT-SM-01</span>
                      </div>
                    </div>
                  </div>

                  {/* Fila de Metadatos de Ingeniería */}
                  <div className="bg-slate-100 border-b border-slate-300 px-3.5 py-2 text-[11px] flex flex-col gap-1.5">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-1.5">
                      <div className="flex items-start sm:items-center gap-1.5 flex-wrap">
                        <span className="font-bold text-slate-700 shrink-0">Sistema Estructural:</span>
                        <span className="text-slate-900 font-semibold bg-white px-2 py-0.5 rounded border border-slate-300 text-[10.5px] leading-snug">
                          Sistema de muros de carga portante en el que las cargas verticales y horizontales son transmitidas o soportadas por el mismo (NSR-10 A.3.2 / Muros de concreto reforzado DMO)
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-slate-600 text-[10px] shrink-0">
                        <span className="font-bold text-slate-500">Fase EDT:</span>
                        <span
                          className="px-2 py-0.5 rounded font-bold text-white text-[9.5px]"
                          style={{ backgroundColor: meta.color }}
                        >
                          {meta.label}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 text-slate-500 font-medium text-[9.5px] flex-wrap pt-0.5 border-t border-slate-200/60">
                      <span><strong>Nivel Jerárquico:</strong> {dict.level || 'Paquete de Trabajo'}</span>
                      <span className="text-slate-300">|</span>
                      <span><strong>Formato Oficial:</strong> FT-EDT-SM-01 (Rev. 01)</span>
                      <span className="text-slate-300">|</span>
                      <span><strong>Vigencia:</strong> Sonora Montana Etapa 1</span>
                    </div>
                  </div>

                  {/* Sección 1: Definición Técnica y Alcance */}
                  <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x border-b border-slate-300">
                    <div className="p-3.5 space-y-1 bg-white">
                      <div className="text-[10px] uppercase font-extrabold tracking-wider text-blue-700 flex items-center gap-1 mb-1">
                        <FileText className="w-3.5 h-3.5" />
                        1. Definición Técnica del Componente
                      </div>
                      <p className="text-slate-800 leading-relaxed font-normal text-justify">
                        {dict.definition || 'Definición según especificaciones técnicas y planos estructurales.'}
                      </p>
                    </div>

                    <div className="p-3.5 space-y-1 bg-white">
                      <div className="text-[10px] uppercase font-extrabold tracking-wider text-blue-700 flex items-center gap-1 mb-1">
                        <Layers className="w-3.5 h-3.5" />
                        2. Alcance y Frentes de Trabajo
                      </div>
                      <p className="text-slate-800 leading-relaxed font-normal text-justify">
                        {dict.scope || 'Comprende todas las operaciones, verificaciones y liberaciones contempladas en el alcance estructural.'}
                      </p>
                    </div>
                  </div>

                  {/* Sección 2: Matriz de Responsabilidades Funcionales (Art. 18 / Pág. 1) */}
                  <div className="p-3.5 border-b border-slate-300 bg-slate-50/70">
                    <div className="text-[10px] uppercase font-extrabold tracking-wider text-slate-800 flex items-center gap-1 mb-2">
                      <UserCheck className="w-3.5 h-3.5 text-blue-600" />
                      3. Matriz de Responsabilidades Funcionales (Criterio General Art. 18 / Pág. 1)
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {/* Recepción */}
                      <div className="bg-white border border-slate-200 rounded p-2.5 shadow-2xs">
                        <div className="text-[9.5px] font-bold text-sky-800 uppercase tracking-wider mb-1 flex items-center gap-1">
                          <Package className="w-3 h-3 text-sky-600" />
                          Responsable de Recepción
                        </div>
                        <p className="text-slate-900 font-semibold text-xs leading-snug">
                          {dict.responsibles?.reception || 'Almacenista / Residente de obra y logística'}
                        </p>
                        <span className="text-[9px] text-slate-500 block mt-1">
                          Función: Recibir, revisar inicialmente y dejar constancia de la llegada de materiales y equipos.
                        </span>
                      </div>

                      {/* Inspección */}
                      <div className="bg-white border border-slate-200 rounded p-2.5 shadow-2xs">
                        <div className="text-[9.5px] font-bold text-emerald-800 uppercase tracking-wider mb-1 flex items-center gap-1">
                          <ShieldCheck className="w-3 h-3 text-emerald-600" />
                          Responsable de Inspección
                        </div>
                        <p className="text-slate-900 font-semibold text-xs leading-snug">
                          {dict.responsibles?.inspection || 'Dirección de obra, profesional estructural y calidad'}
                        </p>
                        <span className="text-[9px] text-slate-500 block mt-1">
                          Función: Verificar que trabajos y condiciones cumplan planos, especificaciones y calidad.
                        </span>
                      </div>

                      {/* Ejecución */}
                      <div className="bg-white border border-slate-200 rounded p-2.5 shadow-2xs">
                        <div className="text-[9.5px] font-bold text-amber-800 uppercase tracking-wider mb-1 flex items-center gap-1">
                          <Building2 className="w-3 h-3 text-amber-600" />
                          Responsable de Ejecución
                        </div>
                        <p className="text-slate-900 font-semibold text-xs leading-snug">
                          {dict.responsibles?.execution || 'Oficiales, cuadrillas especializadas y ayudantes'}
                        </p>
                        <span className="text-[9px] text-slate-500 block mt-1">
                          Función: Realizar físicamente las operaciones constructivas en obra.
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Sección 3: Secuencia Operativa Constructiva Paso a Paso */}
                  <div className="p-3.5 border-b border-slate-300 bg-white">
                    <div className="text-[10px] uppercase font-extrabold tracking-wider text-blue-700 flex items-center gap-1 mb-2">
                      <CheckSquare className="w-3.5 h-3.5 text-emerald-600" />
                      4. Secuencia Operativa Constructiva Paso a Paso ({dict.operations?.length || 0} Operaciones)
                    </div>
                    {dict.operations && dict.operations.length > 0 ? (
                      <div className="border border-slate-200 rounded overflow-hidden">
                        <table className="w-full text-left border-collapse">
                          <thead className="bg-slate-100 text-[9.5px] font-bold text-slate-600 uppercase border-b border-slate-200">
                            <tr>
                              <th className="p-1.5 w-10 text-center">Paso</th>
                              <th className="p-1.5">Descripción de la Operación Constructiva</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-200 text-xs">
                            {dict.operations.map((op, idx) => (
                              <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/60'}>
                                <td className="p-2 text-center font-bold text-blue-700 font-mono text-xs">
                                  {idx + 1}
                                </td>
                                <td className="p-2 text-slate-800 font-medium leading-relaxed">
                                  {op}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ) : (
                      <p className="text-slate-500 italic">Operaciones detalladas según planos del proyecto.</p>
                    )}
                  </div>

                  {/* Sección 4: Materiales, Equipos y Recursos (Art. 19) */}
                  <div className="p-3.5 border-b border-slate-300 bg-slate-50/50">
                    <div className="text-[10px] uppercase font-extrabold tracking-wider text-amber-800 flex items-center gap-1 mb-1.5">
                      <Package className="w-3.5 h-3.5 text-amber-600" />
                      5. Materiales, Equipos y Recursos Auxiliares (Criterio General Art. 19)
                    </div>
                    <div className="flex flex-wrap gap-1.5 mb-1.5">
                      {dict.materials && dict.materials.length > 0 ? (
                        dict.materials.map((mat, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-0.5 bg-white text-slate-800 border border-slate-300 rounded font-medium text-[11px]"
                          >
                            {mat}
                          </span>
                        ))
                      ) : (
                        <span className="text-slate-500 text-xs">Materiales certificados según planos.</span>
                      )}
                    </div>
                    <p className="text-[9.5px] text-slate-500 italic">
                      * Nota según Art. 19: Los materiales se expresan en términos cualitativos. Cantidades, dimensiones, resistencias y proveedores se determinan mediante integración con planos y APU.
                    </p>
                  </div>

                  {/* Sección 5: Criterio de Terminación y Aceptación (Art. 21) */}
                  <div className="p-3.5 border-b border-slate-300 bg-emerald-50/40">
                    <div className="text-[10px] uppercase font-extrabold tracking-wider text-emerald-900 flex items-center gap-1 mb-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                      6. Criterio de Terminación y Aceptación (Art. 21: Ejecutar ≠ terminar)
                    </div>
                    <div className="p-2.5 bg-white border border-emerald-300 rounded text-emerald-950 font-medium text-xs leading-relaxed">
                      <strong>Condición de Liberación:</strong>{' '}
                      {dict.terminationCriterion ||
                        'El componente se considera terminado cuando ha sido ejecutado, inspeccionado, corregidas las desviaciones, documentado y formalmente liberado.'}
                    </div>
                    <div className="mt-2 text-[10px] text-emerald-800 font-semibold">
                      Condiciones obligatorias: 1. Operaciones ejecutadas · 2. Materiales conformes · 3. Verificación técnica · 4. Inspección · 5. Desviaciones corregidas · 6. Evidencias registradas · 7. Aceptación · 8. Liberación formal.
                    </div>
                  </div>

                  {/* Sección 6: Control Asociado y Evidencias */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x border-b border-slate-300 bg-white">
                    <div className="p-3.5 space-y-1.5">
                      <div className="text-[10px] uppercase font-extrabold tracking-wider text-slate-700 flex items-center gap-1">
                        <Scale className="w-3.5 h-3.5 text-blue-600" />
                        7. Controles de Calidad Asociados
                      </div>
                      <p className="text-slate-800 leading-relaxed text-xs">
                        {dict.associatedControl || 'Inspección de calidad, control topográfico y geométrico.'}
                      </p>
                    </div>

                    <div className="p-3.5 space-y-1.5">
                      <div className="text-[10px] uppercase font-extrabold tracking-wider text-slate-700 flex items-center gap-1">
                        <FileCheck2 className="w-3.5 h-3.5 text-emerald-600" />
                        8. Evidencias Documentales Requeridas
                      </div>
                      <ul className="space-y-1 text-slate-800 text-xs">
                        {dict.evidence && dict.evidence.length > 0 ? (
                          dict.evidence.map((ev, idx) => (
                            <li key={idx} className="flex items-start gap-1.5">
                              <span className="text-emerald-600 font-bold">•</span>
                              <span>{ev}</span>
                            </li>
                          ))
                        ) : (
                          <li>Protocolo de inspección firmado y registro fotográfico.</li>
                        )}
                      </ul>
                    </div>
                  </div>

                  {/* Sección 7: Exclusiones del Alcance (Art. 22) */}
                  <div className="p-3.5 border-b border-slate-300 bg-rose-50/40">
                    <div className="text-[10px] uppercase font-extrabold tracking-wider text-rose-800 flex items-center gap-1 mb-1">
                      <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />
                      9. Exclusiones y Límites del Alcance (Art. 22)
                    </div>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-rose-950 text-xs">
                      {dict.exclusions && dict.exclusions.length > 0 ? (
                        dict.exclusions.map((ex, idx) => (
                          <li key={idx} className="flex items-start gap-1.5">
                            <span className="text-rose-600 font-bold">✕</span>
                            <span>{ex}</span>
                          </li>
                        ))
                      ) : (
                        <li>No incluye acabados arquitectónicos, mampostería, mobiliario ni elementos no estructurales.</li>
                      )}
                    </ul>
                  </div>

                  {/* Sección 8: Cadena de Trazabilidad WBS (Art. 20) */}
                  <div className="p-3.5 border-b border-slate-300 bg-slate-50">
                    <div className="text-[10px] uppercase font-extrabold tracking-wider text-slate-700 flex items-center gap-1 mb-1.5">
                      <Compass className="w-3.5 h-3.5 text-blue-600" />
                      10. Cadena de Trazabilidad Unívoca del Proyecto (Criterio General Art. 20)
                    </div>
                    <div className="p-2 bg-white border border-slate-300 rounded font-mono text-[10px] text-slate-800 leading-relaxed break-all">
                      EDT({dict.code}) → Sistema(Muros de Carga Portante / NSR-10) → Nivel → Elemento({dict.name}) → Plano → Geometría → Material → Proceso → Actividad → Responsable → Inspección → Ejecución → Evidencia → Estado.
                    </div>
                  </div>

                  {/* Sección 9: Firmas y Liberación Técnica */}
                  <div className="p-4 bg-slate-100">
                    <div className="text-[10px] uppercase font-extrabold tracking-wider text-slate-600 mb-3 text-center">
                      11. Cuadro Oficial de Firmas y Liberación Técnica
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div className="bg-white p-2.5 rounded border border-slate-300">
                        <div className="h-10 border-b border-dashed border-slate-400 mb-1"></div>
                        <span className="font-bold text-slate-800 text-[10px] block">Residente de Obra</span>
                        <span className="text-[9px] text-slate-500">Ejecución y Control</span>
                      </div>

                      <div className="bg-white p-2.5 rounded border border-slate-300">
                        <div className="h-10 border-b border-dashed border-slate-400 mb-1"></div>
                        <span className="font-bold text-slate-800 text-[10px] block">Inspector de Calidad</span>
                        <span className="text-[9px] text-slate-500">Verificación y Protocolos</span>
                      </div>

                      <div className="bg-white p-2.5 rounded border border-slate-300">
                        <div className="h-10 border-b border-dashed border-slate-400 mb-1"></div>
                        <span className="font-bold text-slate-800 text-[10px] block">Profesional Estructural</span>
                        <span className="text-[9px] text-slate-500">Liberación y Aceptación</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'normativa' && (
                /* ============================================================ */
                /* PESTAÑA: NORMATIVA TÉCNICA NSR-10 / ACI Y TOLERANCIAS        */
                /* ============================================================ */
                <div className="max-w-4xl mx-auto space-y-4">
                  <div className="bg-white p-4 rounded-lg border border-slate-300 shadow-xs">
                    <div className="flex items-center gap-2 mb-3 pb-2 border-b border-slate-200">
                      <span className="px-2 py-0.5 rounded bg-blue-700 text-white font-mono font-bold text-xs">
                        {dict.code}
                      </span>
                      <h3 className="font-bold text-slate-900 text-sm">{dict.name}</h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
                      {/* Técnica */}
                      <div className="bg-blue-50/70 border border-blue-200 rounded-lg p-3">
                        <h4 className="text-[10px] uppercase font-extrabold text-blue-900 mb-1.5 flex items-center gap-1">
                          <Scale className="w-3.5 h-3.5 text-blue-600" />
                          Normativa Técnica
                        </h4>
                        <ul className="space-y-1 text-xs text-slate-800">
                          {(dict.normativa?.tecnica || ['Reglamento Colombiano NSR-10 Título C', 'ACI 318-19']).map((t, idx) => (
                            <li key={idx} className="flex items-start gap-1">
                              <span className="text-blue-600 font-bold">•</span>
                              <span>{t}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* SST */}
                      <div className="bg-amber-50/70 border border-amber-200 rounded-lg p-3">
                        <h4 className="text-[10px] uppercase font-extrabold text-amber-900 mb-1.5 flex items-center gap-1">
                          <ShieldCheck className="w-3.5 h-3.5 text-amber-600" />
                          Seguridad SST
                        </h4>
                        <ul className="space-y-1 text-xs text-slate-800">
                          {(dict.normativa?.sst || ['Resolución 0312/2019', 'Resolución 2400/1979']).map((s, idx) => (
                            <li key={idx} className="flex items-start gap-1">
                              <span className="text-amber-600 font-bold">•</span>
                              <span>{s}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Ambiental */}
                      <div className="bg-emerald-50/70 border border-emerald-200 rounded-lg p-3">
                        <h4 className="text-[10px] uppercase font-extrabold text-emerald-900 mb-1.5 flex items-center gap-1">
                          <Layers className="w-3.5 h-3.5 text-emerald-600" />
                          Gestión Ambiental
                        </h4>
                        <ul className="space-y-1 text-xs text-slate-800">
                          {(dict.normativa?.ambiental || ['Manejo de RCD Resolución 0472/2017']).map((a, idx) => (
                            <li key={idx} className="flex items-start gap-1">
                              <span className="text-emerald-600 font-bold">•</span>
                              <span>{a}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Tolerancias y Criterios */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {/* Tolerancias */}
                      <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
                        <h4 className="text-[10px] uppercase font-extrabold text-slate-800 mb-2 flex items-center gap-1">
                          <Scale className="w-3.5 h-3.5 text-indigo-600" />
                          Tolerancias Dimensionales y Geométricas
                        </h4>
                        <ul className="space-y-1.5 text-xs text-slate-800">
                          {(dict.criterios?.tolerancias || ['Tolerancias según ACI 117 y NSR-10']).map((tol, idx) => (
                            <li key={idx} className="flex items-start gap-1.5">
                              <span className="text-indigo-600 font-bold font-mono">±</span>
                              <span>{tol}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Criterios de Aceptación */}
                      <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3">
                        <h4 className="text-[10px] uppercase font-extrabold text-emerald-900 mb-2 flex items-center gap-1">
                          <FileCheck2 className="w-3.5 h-3.5 text-emerald-600" />
                          Criterios de Aceptación Técnica
                        </h4>
                        <ul className="space-y-1.5 text-xs text-emerald-950">
                          {(dict.criterios?.aceptacion || ['Conformidad total con especificaciones de planos']).map((ac, idx) => (
                            <li key={idx} className="flex items-start gap-1.5">
                              <span className="text-emerald-600 font-bold">✓</span>
                              <span>{ac}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'articulos' && (
                /* ============================================================ */
                /* PESTAÑA: ARTÍCULOS GENERALES 18 AL 23 DEL PDF                */
                /* ============================================================ */
                <div className="max-w-4xl mx-auto space-y-4">
                  <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg text-xs text-blue-950 leading-relaxed font-medium">
                    <strong>Marco Normativo Transversal del Diccionario (Artículos 18 al 23 del PDF):</strong> Estos criterios rigen obligatoriamente para todas las 366 partidas y componentes del proyecto Sonora Montana.
                  </div>

                  <div className="space-y-3">
                    {GENERAL_STANDARDS.map((std) => (
                      <article
                        key={std.article}
                        className="bg-white border border-slate-300 rounded-lg p-4 shadow-2xs"
                      >
                        <div className="flex items-center gap-2 mb-2">
                          <span className="px-2 py-0.5 rounded bg-slate-900 text-white font-mono font-bold text-xs">
                            Artículo {std.article}
                          </span>
                          <h3 className="font-bold text-slate-900 text-sm">{std.title}</h3>
                        </div>

                        <p className="text-slate-600 mb-2.5 italic text-xs">{std.summary}</p>

                        <div className="space-y-1.5 text-xs text-slate-800 leading-relaxed mb-3">
                          {std.content.map((p, i) => (
                            <p key={i}>{p}</p>
                          ))}
                        </div>

                        {std.table && (
                          <div className="border border-slate-200 rounded overflow-hidden">
                            <table className="w-full text-left text-xs">
                              <thead className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                                <tr>
                                  <th className="p-2">Función del Proyecto</th>
                                  <th className="p-2">Responsable Asignado</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-slate-200">
                                {std.table.map((row, idx) => (
                                  <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                                    <td className="p-2 font-medium text-slate-800">{row.role}</td>
                                    <td className="p-2 text-slate-600">{row.person}</td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        )}
                      </article>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};
