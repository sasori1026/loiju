import React, { useState, useMemo } from 'react';
import {
  getHierarchicalWbsList,
  HierarchicalWbsItem,
  downloadHierarchicalCsv,
  downloadHierarchicalTextTree,
  downloadHierarchicalJson,
} from '../utils/exportHierarchicalWbs';
import {
  FileSpreadsheet,
  FileText,
  Download,
  Search,
  ChevronDown,
  ChevronRight,
  ChevronsUpDown,
  ChevronsDownUp,
  Filter,
  Layers,
  Folder,
  FolderOpen,
  Eye,
  CheckCircle2,
  Printer,
  X,
} from 'lucide-react';

interface WbsHierarchicalListViewProps {
  onSelectNode: (code: string) => void;
  onViewFicha: (code: string) => void;
  activeCode: string;
}

export const WbsHierarchicalListView: React.FC<WbsHierarchicalListViewProps> = ({
  onSelectNode,
  onViewFicha,
  activeCode,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPhase, setSelectedPhase] = useState<string>('ALL');

  // Obtener la lista jerárquica completa ordenada
  const allItems = useMemo(() => getHierarchicalWbsList(), []);

  // Conjunto de códigos con hijos
  const parentCodes = useMemo(() => {
    const set = new Set<string>();
    allItems.forEach((it) => {
      if (it.hasChildren) set.add(it.code);
    });
    return set;
  }, [allItems]);

  // Mapa de elementos padre para calcular visibilidad jerárquica
  const parentMap = useMemo(() => {
    const map: Record<string, string> = {};
    allItems.forEach((it) => {
      if (it.parentCode) {
        map[it.code] = it.parentCode;
      }
    });
    return map;
  }, [allItems]);

  // Estado de nodos expandidos en la vista jerárquica
  const [expandedNodes, setExpandedNodes] = useState<Set<string>>(() => {
    // Inicialmente expandir nivel 0 y macrofases
    const initial = new Set<string>(['00', 'F0', 'F1', 'F2', 'F3', 'F4']);
    return initial;
  });

  // Alternar colapso / despliegue de un nodo individual
  const toggleNode = (code: string) => {
    setExpandedNodes((prev) => {
      const next = new Set(prev);
      if (next.has(code)) {
        next.delete(code);
      } else {
        next.add(code);
      }
      return next;
    });
  };

  // Expandir todas las 366 partidas
  const handleExpandAll = () => {
    setExpandedNodes(new Set(parentCodes));
  };

  // Contraer todas
  const handleCollapseAll = () => {
    setExpandedNodes(new Set());
  };

  // Expandir solo nivel 1 (Fases)
  const handleExpandLevel1 = () => {
    setExpandedNodes(new Set(['00']));
  };

  // Expandir nivel 2 (Paquetes principales)
  const handleExpandLevel2 = () => {
    setExpandedNodes(new Set(['00', 'F0', 'F1', 'F2', 'F3', 'F4']));
  };

  // Expandir nivel 3 (Subpaquetes)
  const handleExpandLevel3 = () => {
    const level3Set = new Set<string>(['00', 'F0', 'F1', 'F2', 'F3', 'F4']);
    allItems.forEach((it) => {
      if (it.depth <= 2 && it.hasChildren) {
        level3Set.add(it.code);
      }
    });
    setExpandedNodes(level3Set);
  };

  // Filtrado y cálculo de visibilidad jerárquica
  const filteredItems = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();

    return allItems.filter((item) => {
      // Filtro por fase macro
      if (selectedPhase !== 'ALL' && item.phaseKey !== selectedPhase && item.code !== '00') {
        return false;
      }

      // Si hay búsqueda de texto activa, filtramos por coincidencia directa
      if (q) {
        const matches =
          item.code.toLowerCase().includes(q) ||
          item.name.toLowerCase().includes(q) ||
          item.levelLabel.toLowerCase().includes(q) ||
          item.executionResponsible.toLowerCase().includes(q) ||
          item.inspectionResponsible.toLowerCase().includes(q) ||
          item.materials.some((m) => m.toLowerCase().includes(q));

        return matches;
      }

      // Si no hay búsqueda, se respeta el colapso/despliegue jerárquico:
      // Un elemento es visible si TODOS sus ancestros están en expandedNodes
      if (item.depth === 0) return true; // Raíz siempre visible

      let curParent = item.parentCode;
      while (curParent) {
        if (!expandedNodes.has(curParent)) {
          return false;
        }
        curParent = parentMap[curParent];
      }

      return true;
    });
  }, [allItems, searchQuery, selectedPhase, expandedNodes, parentMap]);

  return (
    <div className="bg-white rounded-lg border border-slate-300 shadow-sm flex flex-col h-full overflow-hidden text-slate-900">
      {/* Barra de Herramientas y Descargas Jerárquicas */}
      <div className="p-3 bg-slate-50 border-b border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded bg-emerald-600 flex items-center justify-center text-white shadow-xs">
            <FileSpreadsheet className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-xs sm:text-sm font-bold text-slate-900 flex items-center gap-2">
              <span>Listado Jerárquico Oficial de Partidas</span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold border border-emerald-300">
                366 Partidas WBS
              </span>
            </h2>
            <p className="text-[11px] text-slate-500">
              Estructura de desglose jerárquico ordenado · Sistema de muros de carga portante DMO (NSR-10)
            </p>
          </div>
        </div>

        {/* Botones de Descarga Destacados */}
        <div className="flex items-center flex-wrap gap-1.5">
          {/* Botón Descargar Excel / CSV */}
          <button
            onClick={downloadHierarchicalCsv}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer border border-emerald-700"
            title="Descargar las 366 partidas en orden jerárquico para Microsoft Excel (.csv con UTF-8)"
          >
            <FileSpreadsheet className="w-3.5 h-3.5" />
            <span>Descargar Excel (.csv)</span>
          </button>

          {/* Botón Descargar Árbol de Texto */}
          <button
            onClick={downloadHierarchicalTextTree}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-slate-800 hover:bg-slate-700 text-white text-xs font-medium shadow-xs transition-colors cursor-pointer border border-slate-900"
            title="Descargar árbol esquemático en archivo de texto plano (.txt) con sangrías y detalles"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Árbol (.txt)</span>
          </button>

          {/* Botón Descargar JSON */}
          <button
            onClick={downloadHierarchicalJson}
            className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-white hover:bg-slate-100 text-slate-700 text-xs font-medium border border-slate-300 shadow-2xs transition-colors cursor-pointer"
            title="Descargar datos en formato JSON para software o integraciones"
          >
            <Download className="w-3.5 h-3.5 text-slate-500" />
            <span>JSON</span>
          </button>
        </div>
      </div>

      {/* Barra de Filtros, Despliegue y Búsqueda */}
      <div className="px-3 py-2 bg-white border-b border-slate-200 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-2 shrink-0">
        {/* Buscador Rápido */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Buscar por código, nombre, material o responsable..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-8 pr-7 py-1 bg-slate-50 border border-slate-300 rounded text-xs text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-blue-600 transition-colors"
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

        {/* Filtros por Macrofase */}
        <div className="flex items-center gap-1 overflow-x-auto text-[10px] whitespace-nowrap">
          <span className="text-slate-400 font-bold flex items-center gap-0.5 mr-0.5">
            <Filter className="w-3 h-3" />
            Fase:
          </span>
          {[
            { id: 'ALL', label: 'Todas' },
            { id: 'F0', label: '0.0 Gestión' },
            { id: 'F1', label: '1.0 Preliminares' },
            { id: 'F2', label: '2.0 Subestructura' },
            { id: 'F3', label: '3.0 Superestructura' },
            { id: 'F4', label: '4.0 Cierre' },
          ].map((f) => (
            <button
              key={f.id}
              onClick={() => setSelectedPhase(f.id)}
              className={`px-2 py-0.5 rounded font-bold transition-colors cursor-pointer ${
                selectedPhase === f.id
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Controles de Despliegue y Contracción */}
        <div className="flex items-center gap-1 shrink-0">
          <span className="text-slate-400 font-bold text-[10px] hidden sm:inline">Desplegar:</span>
          <button
            onClick={handleExpandAll}
            className="inline-flex items-center gap-1 px-2 py-1 rounded bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 text-[10px] font-bold transition-colors cursor-pointer shadow-2xs"
            title="Desplegar todas las 366 partidas del árbol"
          >
            <ChevronsUpDown className="w-3 h-3 text-blue-600" />
            <span>Desplegar Todo</span>
          </button>
          <button
            onClick={handleCollapseAll}
            className="inline-flex items-center gap-1 px-2 py-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-300 text-[10px] font-bold transition-colors cursor-pointer shadow-2xs"
            title="Contraer todo el árbol al nivel superior"
          >
            <ChevronsDownUp className="w-3 h-3 text-slate-600" />
            <span>Contraer Todo</span>
          </button>

          {/* Niveles Rápidos */}
          <div className="hidden xl:flex items-center gap-0.5 bg-slate-100 p-0.5 rounded border border-slate-200 text-[9.5px]">
            <button
              onClick={handleExpandLevel1}
              className="px-1.5 py-0.5 hover:bg-white rounded text-slate-600 font-semibold cursor-pointer"
              title="Expandir solo Nivel 1 (Macrofases)"
            >
              N1
            </button>
            <button
              onClick={handleExpandLevel2}
              className="px-1.5 py-0.5 hover:bg-white rounded text-slate-600 font-semibold cursor-pointer"
              title="Expandir Nivel 2 (Paquetes principales)"
            >
              N2
            </button>
            <button
              onClick={handleExpandLevel3}
              className="px-1.5 py-0.5 hover:bg-white rounded text-slate-600 font-semibold cursor-pointer"
              title="Expandir Nivel 3 (Subpaquetes)"
            >
              N3
            </button>
          </div>
        </div>
      </div>

      {/* Resumen de Conteo de Partidas Visibles */}
      <div className="px-3 py-1 bg-slate-100/80 border-b border-slate-200 text-[11px] text-slate-600 flex items-center justify-between shrink-0 font-medium">
        <div className="flex items-center gap-2">
          <span>Mostrando <strong>{filteredItems.length}</strong> elementos en orden jerárquico</span>
          {searchQuery && (
            <span className="text-amber-700 font-bold bg-amber-100 px-1.5 py-0.2 rounded border border-amber-300 text-[10px]">
              Filtro activo: "{searchQuery}"
            </span>
          )}
        </div>
        <div className="text-[10px] text-slate-500">
          Haz clic en cualquier partida para ver su Ficha Oficial o expandir/contraer su grupo
        </div>
      </div>

      {/* Tabla Jerárquica con Despliegue Interactivo */}
      <div className="flex-1 overflow-y-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead className="bg-slate-100 text-slate-700 sticky top-0 z-10 border-b border-slate-200 text-[10px] uppercase font-bold tracking-wide shadow-2xs">
            <tr>
              <th className="py-2 px-3 w-[45%]">Jerarquía WBS & Nombre de la Partida</th>
              <th className="py-2 px-2 w-[12%]">Nivel</th>
              <th className="py-2 px-2 w-[18%]">Fase EDT</th>
              <th className="py-2 px-2 w-[15%]">Responsables (Art. 18)</th>
              <th className="py-2 px-2 w-[10%] text-right">Ficha</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredItems.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-8 text-center text-slate-400 text-xs">
                  No se encontraron partidas con los filtros seleccionados.
                </td>
              </tr>
            ) : (
              filteredItems.map((item) => {
                const isSelected = item.code === activeCode;
                const isExpanded = expandedNodes.has(item.code);
                const indentPadding = item.depth * 20;

                return (
                  <tr
                    key={item.code}
                    onClick={() => onSelectNode(item.code)}
                    className={`group transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-blue-50 hover:bg-blue-100/80 font-semibold'
                        : item.isMacro
                        ? 'bg-slate-50/90 hover:bg-slate-100 font-bold'
                        : 'hover:bg-slate-50/80'
                    }`}
                  >
                    {/* Jerarquía y Nombre */}
                    <td className="py-2 px-3">
                      <div
                        className="flex items-center gap-1.5"
                        style={{ paddingLeft: `${indentPadding}px` }}
                      >
                        {/* Botón Desplegar / Contraer si tiene hijos */}
                        {item.hasChildren ? (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleNode(item.code);
                            }}
                            className="w-5 h-5 rounded flex items-center justify-center text-slate-600 hover:text-slate-900 hover:bg-slate-200 transition-colors cursor-pointer shrink-0"
                            title={isExpanded ? 'Contraer subpartidas' : 'Desplegar subpartidas'}
                          >
                            {isExpanded ? (
                              <ChevronDown className="w-4 h-4 text-blue-600" />
                            ) : (
                              <ChevronRight className="w-4 h-4 text-slate-500" />
                            )}
                          </button>
                        ) : (
                          <div className="w-5 h-5 flex items-center justify-center shrink-0">
                            <span className="w-1.5 h-1.5 rounded-full bg-slate-300 group-hover:bg-slate-400" />
                          </div>
                        )}

                        {/* Icono de nivel */}
                        <div className="shrink-0 flex items-center">
                          {item.isMacro ? (
                            <Layers className="w-3.5 h-3.5 text-blue-600" />
                          ) : item.hasChildren ? (
                            isExpanded ? (
                              <FolderOpen className="w-3.5 h-3.5 text-amber-600" />
                            ) : (
                              <Folder className="w-3.5 h-3.5 text-amber-500" />
                            )
                          ) : (
                            <FileText className="w-3 h-3 text-slate-400" />
                          )}
                        </div>

                        {/* Código WBS */}
                        <span
                          className={`font-mono text-[10.5px] px-1.5 py-0.5 rounded font-bold shrink-0 ${
                            item.isMacro
                              ? 'bg-slate-800 text-white'
                              : 'bg-slate-100 text-slate-800 border border-slate-300'
                          }`}
                          style={
                            !item.isMacro ? { borderLeft: `3px solid ${item.phaseColor}` } : undefined
                          }
                        >
                          {item.code}
                        </span>

                        {/* Nombre del Elemento */}
                        <span
                          className={`truncate text-xs ${
                            item.isMacro
                              ? 'text-slate-900 font-extrabold'
                              : isSelected
                              ? 'text-blue-900 font-bold'
                              : 'text-slate-800'
                          }`}
                          title={item.name}
                        >
                          {item.name}
                        </span>

                        {/* Conteo de hijos */}
                        {item.hasChildren && (
                          <span
                            className="text-[9px] font-mono px-1 py-0.2 rounded-full bg-slate-200 text-slate-600 font-bold shrink-0 ml-1"
                            title={`${item.childrenCount} subgrupos directos`}
                          >
                            {item.childrenCount}
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Nivel EDT */}
                    <td className="py-2 px-2">
                      <span className="inline-block text-[9.5px] font-mono px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200 whitespace-nowrap">
                        {item.levelLabel.split(':')[0]}
                      </span>
                    </td>

                    {/* Fase EDT */}
                    <td className="py-2 px-2">
                      <div className="flex items-center gap-1.5 truncate">
                        <span
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{ backgroundColor: item.phaseColor }}
                        />
                        <span className="text-[11px] text-slate-700 truncate font-medium">
                          {item.phaseLabel}
                        </span>
                      </div>
                    </td>

                    {/* Responsables (Art. 18) */}
                    <td className="py-2 px-2">
                      <div className="text-[10px] text-slate-600 truncate" title={`Ejecución: ${item.executionResponsible} | Inspección: ${item.inspectionResponsible}`}>
                        <span className="text-slate-400">Ejec:</span> {item.executionResponsible}
                      </div>
                    </td>

                    {/* Botón Ver Ficha Oficial */}
                    <td className="py-2 px-2 text-right">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectNode(item.code);
                          onViewFicha(item.code);
                        }}
                        className="inline-flex items-center gap-1 px-2 py-0.8 rounded text-[10px] font-bold text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 transition-colors cursor-pointer"
                        title="Abrir ficha técnica detallada oficial (FT-EDT-SM-01)"
                      >
                        <Eye className="w-3 h-3 text-blue-600" />
                        <span>Ver Ficha</span>
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pie de tabla con resumen de exportación */}
      <div className="px-3 py-2 bg-slate-50 border-t border-slate-200 text-xs text-slate-600 flex flex-col sm:flex-row items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-1.5 text-[11px]">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
          <span>366 partidas estructuradas conforme a la NSR-10 (Muros portantes DMO) y Art. 18-23.</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={downloadHierarchicalCsv}
            className="text-[11px] text-emerald-700 hover:text-emerald-800 font-bold hover:underline cursor-pointer flex items-center gap-1"
          >
            <FileSpreadsheet className="w-3 h-3" />
            <span>Descargar CSV completo</span>
          </button>
          <span className="text-slate-300">|</span>
          <button
            onClick={downloadHierarchicalTextTree}
            className="text-[11px] text-slate-700 hover:text-slate-900 font-bold hover:underline cursor-pointer flex items-center gap-1"
          >
            <FileText className="w-3 h-3" />
            <span>Descargar Árbol TXT</span>
          </button>
        </div>
      </div>
    </div>
  );
};
