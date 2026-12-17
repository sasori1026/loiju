import React, { useRef, useEffect, useState, useCallback, useMemo } from 'react';
import {
  Minus,
  Plus,
  Maximize2,
  BookOpen,
  CheckCircle2,
  Clock,
  Navigation,
  ChevronsDown,
  ChevronsUp,
  Layers,
  Search,
  MousePointer,
  ZoomIn,
} from 'lucide-react';
import {
  DATA,
  CHILDREN,
  PHASES,
  MACRO_CHILDREN,
  phaseForCode,
  phaseMeta,
} from '../data/edtData';
import { WorkPackageProgress } from '../types';

interface GraphCanvasProps {
  rootCode: string;
  collapsed: Set<string>;
  onToggleCollapse: (code: string) => void;
  selectedCode: string | null;
  onSelectNode: (code: string) => void;
  onOpenDictionary: (code: string) => void;
  query: string;
  progressMap: Record<string, WorkPackageProgress>;
  projectName?: string;
  onExpandAll: () => void;
  onCollapseToPhases: () => void;
  onCollapseToPackages: () => void;
}

interface PositionedNode {
  code: string;
  x: number;
  y: number;
  width: number;
  height: number;
  depth: number;
  isMacro: boolean;
  isRoot: boolean;
  hasKids: boolean;
  isExpanded: boolean;
  kidsCount: number;
  parentCode?: string;
  phaseKey: string;
}

interface SpineLine {
  id: string;
  spineX: number;
  startY: number;
  endY: number;
  parentCenterX: number;
  parentBottomY: number;
  branches: Array<{ childX: number; childY: number; childCode: string }>;
}

export const GraphCanvas: React.FC<GraphCanvasProps> = ({
  rootCode,
  collapsed,
  onToggleCollapse,
  selectedCode,
  onSelectNode,
  onOpenDictionary,
  query,
  progressMap,
  projectName,
  onExpandAll,
  onCollapseToPhases,
  onCollapseToPackages,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(0.85);
  const [pan, setPan] = useState({ x: 60, y: 40 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0, panX: 0, panY: 0 });
  const [wheelMode, setWheelMode] = useState<'zoom' | 'pan'>('zoom');

  // Helper to retrieve children of a given node
  const getDirectChildren = useCallback((code: string): string[] => {
    if (code === '00') return ['F0', 'F1', 'F2', 'F3'];
    if (code.startsWith('F')) return PHASES[code]?.children || [];
    return CHILDREN[code] || [];
  }, []);

  // Compute Layout: Classic Orthogonal WBS Layout (matching civil engineering EDT diagram)
  const layout = useMemo(() => {
    const rootW = 270;
    const rootH = 56;
    const colCardW = 210;
    const colCardH = 50;
    const nodeW = 205;
    const nodeH = 46;
    const indentStep = 32;
    const gapY = 12;
    const colGap = 36;
    const topPad = 30;

    const nodePositions = new Map<string, PositionedNode>();
    const spines: SpineLine[] = [];

    // Root at Level 0
    const rootPhaseKey = 'F0';

    // Columns are the 4 main systems in row 2: F0, F1, F2, F3
    const colKeys = ['F0', 'F1', 'F2', 'F3'];
    let currentX = 40;
    const colY = topPad + rootH + 54;

    interface ColBound {
      key: string;
      startX: number;
      centerX: number;
      width: number;
    }
    const colBounds: ColBound[] = [];

    colKeys.forEach((colKey) => {
      const colStartX = currentX;
      let maxColX = colStartX + colCardW;
      let curY = colY + colCardH + 28;

      const colKids = getDirectChildren(colKey);
      const isColExpanded = !collapsed.has(colKey);

      // Recursive placement of descendants in vertical hierarchy with orthogonal indentation
      function placeBranch(
        parentCode: string,
        parentCenterX: number,
        parentBottomY: number,
        kids: string[],
        depthInCol: number
      ) {
        if (!kids.length) return;

        const spineX = colStartX + 16 + depthInCol * indentStep;
        const branchStartY = parentBottomY;
        const branchList: Array<{ childX: number; childY: number; childCode: string }> = [];

        kids.forEach((kCode) => {
          const kKids = getDirectChildren(kCode);
          const hasKKids = kKids.length > 0;
          const isKExpanded = !collapsed.has(kCode);
          const childX = spineX + 18;
          const childY = curY;

          if (childX + nodeW > maxColX) {
            maxColX = childX + nodeW;
          }

          nodePositions.set(kCode, {
            code: kCode,
            x: childX,
            y: childY,
            width: nodeW,
            height: nodeH,
            depth: depthInCol + 1,
            isMacro: false,
            isRoot: false,
            hasKids: hasKKids,
            isExpanded: isKExpanded,
            kidsCount: kKids.length,
            parentCode,
            phaseKey: phaseForCode(kCode),
          });

          branchList.push({
            childX,
            childY: childY + nodeH / 2,
            childCode: kCode,
          });

          curY += nodeH + gapY;

          // If child is expanded, recursively place its sub-items
          if (hasKKids && isKExpanded) {
            placeBranch(
              kCode,
              childX + 24,
              childY + nodeH,
              kKids,
              depthInCol + 1
            );
          }
        });

        const lastBranchY = branchList[branchList.length - 1].childY;
        spines.push({
          id: `spine-${parentCode}`,
          spineX,
          startY: branchStartY,
          endY: lastBranchY,
          parentCenterX,
          parentBottomY,
          branches: branchList,
        });
      }

      // Column Header Node
      const hasKids = colKids.length > 0;
      nodePositions.set(colKey, {
        code: colKey,
        x: colStartX,
        y: colY,
        width: colCardW,
        height: colCardH,
        depth: 1,
        isMacro: true,
        isRoot: false,
        hasKids,
        isExpanded: isColExpanded,
        kidsCount: colKids.length,
        parentCode: '00',
        phaseKey: colKey,
      });

      if (hasKids && isColExpanded) {
        placeBranch(colKey, colStartX + colCardW / 2, colY + colCardH, colKids, 0);
      }

      const colWidth = maxColX - colStartX;
      colBounds.push({
        key: colKey,
        startX: colStartX,
        centerX: colStartX + colCardW / 2,
        width: colWidth,
      });

      currentX += Math.max(colCardW, colWidth) + colGap;
    });

    // Center Root Node above all columns
    const firstCol = colBounds[0];
    const lastCol = colBounds[colBounds.length - 1];
    const rootX = (firstCol.centerX + lastCol.centerX) / 2 - rootW / 2;
    const rootY = topPad;

    nodePositions.set('00', {
      code: '00',
      x: rootX,
      y: rootY,
      width: rootW,
      height: rootH,
      depth: 0,
      isMacro: false,
      isRoot: true,
      hasKids: true,
      isExpanded: !collapsed.has('00'),
      kidsCount: colKeys.length,
      phaseKey: rootPhaseKey,
    });

    // Calculate total canvas bounding world dimensions
    let maxX = currentX;
    let maxY = colY + colCardH + 100;

    nodePositions.forEach((n) => {
      if (n.x + n.width > maxX) maxX = n.x + n.width;
      if (n.y + n.height > maxY) maxY = n.y + n.height;
    });

    const busY = rootY + rootH + 24;

    return {
      nodes: nodePositions,
      colBounds,
      spines,
      rootX,
      rootY,
      rootW,
      rootH,
      busY,
      worldWidth: maxX + 100,
      worldHeight: maxY + 140,
    };
  }, [collapsed, getDirectChildren]);

  // Drag pan handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('.node-card')) return;
    setIsDragging(true);
    dragStart.current = {
      x: e.clientX,
      y: e.clientY,
      panX: pan.x,
      panY: pan.y,
    };
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - dragStart.current.x;
      const dy = e.clientY - dragStart.current.y;
      setPan({
        x: dragStart.current.panX + dx,
        y: dragStart.current.panY + dy,
      });
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging]);

  // Native non-passive wheel handler for smooth cursor-centered zoom & pan
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();

      // Zoom action triggered either when wheelMode is 'zoom' (without Shift) OR when holding Ctrl/Meta
      const isZoomAction =
        wheelMode === 'zoom'
          ? !e.shiftKey && !e.altKey
          : e.ctrlKey || e.metaKey;

      if (isZoomAction) {
        const rect = el.getBoundingClientRect();
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;

        // Exponential smooth zoom factor based on deltaY
        const zoomDelta = -e.deltaY;
        const factor = zoomDelta > 0 ? 1.09 : 0.91;

        setZoom((currentZoom) => {
          const newZoom = Math.min(2.5, Math.max(0.2, currentZoom * factor));
          setPan((prev) => ({
            x: mouseX - (mouseX - prev.x) * (newZoom / currentZoom),
            y: mouseY - (mouseY - prev.y) * (newZoom / currentZoom),
          }));
          return newZoom;
        });
      } else {
        // Natural scroll / trackpad pan
        setPan((prev) => ({
          x: prev.x - (e.shiftKey ? e.deltaY * 0.8 : e.deltaX * 0.8),
          y: prev.y - (e.shiftKey ? 0 : e.deltaY * 0.8),
        }));
      }
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      el.removeEventListener('wheel', onWheel);
    };
  }, [wheelMode]);

  const layoutRef = useRef(layout);
  layoutRef.current = layout;

  // Track the node that was just toggled to anchor its screen position exactly where it was
  const lastToggledNodeRef = useRef<{
    code: string;
    screenX: number;
    screenY: number;
  } | null>(null);

  const handleToggleNode = useCallback(
    (code: string, nodeX: number, nodeY: number) => {
      lastToggledNodeRef.current = {
        code,
        screenX: pan.x + nodeX * zoom,
        screenY: pan.y + nodeY * zoom,
      };
      onToggleCollapse(code);
    },
    [onToggleCollapse, pan.x, pan.y, zoom]
  );

  // When layout updates after a node toggle, adjust pan if needed so the toggled node stays in the exact same screen position
  useEffect(() => {
    if (!lastToggledNodeRef.current) return;
    const { code, screenX, screenY } = lastToggledNodeRef.current;
    lastToggledNodeRef.current = null;

    const newPos = layout.nodes.get(code);
    if (newPos) {
      const targetPanX = screenX - newPos.x * zoom;
      const targetPanY = screenY - newPos.y * zoom;
      setPan({ x: targetPanX, y: targetPanY });
    }
  }, [layout, zoom]);

  // Center & Fit view (manual trigger or initial mount)
  const handleFit = useCallback(() => {
    if (!containerRef.current) return;
    const currentLayout = layoutRef.current;
    const { clientWidth, clientHeight } = containerRef.current;
    if (clientWidth <= 0 || clientHeight <= 0 || currentLayout.worldWidth <= 0) return;

    const scaleX = (clientWidth - 60) / currentLayout.worldWidth;
    const scaleY = (clientHeight - 60) / currentLayout.worldHeight;
    const targetScale = Math.max(0.3, Math.min(1.0, Math.min(scaleX, scaleY)));

    setZoom(targetScale);
    setPan({
      x: Math.max(20, (clientWidth - currentLayout.worldWidth * targetScale) / 2),
      y: 20,
    });
  }, []);

  // Initial fit on mount ONLY (never on subsequent node expand/collapse)
  const hasInitialFitted = useRef(false);
  useEffect(() => {
    if (!hasInitialFitted.current && layout.worldWidth > 0) {
      hasInitialFitted.current = true;
      const timer = setTimeout(() => {
        handleFit();
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [handleFit, layout.worldWidth]);

  // Auto-center on search match if query exists
  useEffect(() => {
    if (!query.trim()) return;
    const term = query.trim().toLowerCase();
    for (const [code, node] of layout.nodes.entries()) {
      const data = DATA[code] || PHASES[code];
      if (
        data &&
        (code.toLowerCase().includes(term) ||
          data.name.toLowerCase().includes(term))
      ) {
        if (containerRef.current) {
          const { clientWidth, clientHeight } = containerRef.current;
          setPan({
            x: clientWidth / 2 - (node.x + node.width / 2) * zoom,
            y: clientHeight / 2 - (node.y + node.height / 2) * zoom,
          });
          onSelectNode(code);
        }
        break;
      }
    }
  }, [query, layout.nodes, zoom, onSelectNode]);

  return (
    <div
      ref={containerRef}
      id="canvas-container"
      onMouseDown={handleMouseDown}
      className={`relative w-full h-full bg-[#f8fafc] overflow-hidden select-none ${
        isDragging ? 'cursor-grabbing' : 'cursor-grab'
      }`}
    >
      {/* Grid Pattern Background for Precision Engineering Feel */}
      <div
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          backgroundImage:
            'radial-gradient(#cbd5e1 1px, transparent 1px), radial-gradient(#cbd5e1 1px, #f8fafc 1px)',
          backgroundSize: '24px 24px',
          backgroundPosition: `${pan.x}px ${pan.y}px`,
        }}
      />

      {/* Floating Ultra-Compact Canvas Toolbar */}
      <div className="absolute left-3 top-3 z-20 flex items-center gap-1 bg-white/95 backdrop-blur-md border border-slate-300 rounded-lg p-1 shadow-sm">
        <button
          id="zoom-out-btn"
          onClick={() => setZoom((z) => Math.max(0.2, z / 1.15))}
          className="p-1 rounded hover:bg-slate-100 text-slate-700 transition-colors cursor-pointer"
          title="Alejar (-)"
        >
          <Minus className="w-3.5 h-3.5" />
        </button>
        <span className="text-[11px] font-bold text-slate-700 min-w-[38px] text-center font-mono">
          {Math.round(zoom * 100)}%
        </span>
        <button
          id="zoom-in-btn"
          onClick={() => setZoom((z) => Math.min(2.5, z * 1.15))}
          className="p-1 rounded hover:bg-slate-100 text-slate-700 transition-colors cursor-pointer"
          title="Acercar (+)"
        >
          <Plus className="w-3.5 h-3.5" />
        </button>
        <div className="h-3.5 w-px bg-slate-200 mx-0.5" />
        <button
          id="fit-zoom-btn"
          onClick={handleFit}
          className="inline-flex items-center gap-1 px-1.5 py-0.5 text-[11px] font-medium rounded hover:bg-slate-100 text-slate-700 transition-colors cursor-pointer"
          title="Ajustar y centrar diagrama"
        >
          <Maximize2 className="w-3 h-3" />
          <span className="hidden sm:inline">Ajustar</span>
        </button>
        <div className="h-3.5 w-px bg-slate-200 mx-0.5" />
        <button
          id="wheel-mode-btn"
          onClick={() => setWheelMode((m) => (m === 'zoom' ? 'pan' : 'zoom'))}
          className={`inline-flex items-center gap-1 px-1.5 py-0.5 text-[11px] font-semibold rounded transition-colors cursor-pointer ${
            wheelMode === 'zoom'
              ? 'bg-blue-50 text-blue-700 border border-blue-200'
              : 'hover:bg-slate-100 text-slate-700 border border-transparent'
          }`}
          title={
            wheelMode === 'zoom'
              ? 'Rueda del ratón: ZOOM DIRECTO activo (haz clic para alternar a desplazamiento)'
              : 'Rueda del ratón: DESPLAZAMIENTO activo (haz clic para alternar a zoom directo)'
          }
        >
          {wheelMode === 'zoom' ? (
            <ZoomIn className="w-3 h-3 text-blue-600" />
          ) : (
            <MousePointer className="w-3 h-3 text-slate-600" />
          )}
          <span className="hidden lg:inline">
            Rueda: {wheelMode === 'zoom' ? 'Zoom' : 'Paneo'}
          </span>
        </button>
        <div className="h-3.5 w-px bg-slate-200 mx-0.5" />
        <button
          onClick={onExpandAll}
          className="inline-flex items-center gap-1 px-1.5 py-0.5 text-[11px] font-medium rounded hover:bg-slate-100 text-slate-700 transition-colors cursor-pointer"
          title="Expandir todas las ramas"
        >
          <ChevronsDown className="w-3 h-3 text-blue-600" />
          <span className="hidden md:inline">Expandir</span>
        </button>
        <button
          onClick={onCollapseToPhases}
          className="inline-flex items-center gap-1 px-1.5 py-0.5 text-[11px] font-medium rounded hover:bg-slate-100 text-slate-700 transition-colors cursor-pointer"
          title="Colapsar a los 4 sistemas principales"
        >
          <ChevronsUp className="w-3 h-3 text-slate-500" />
          <span className="hidden md:inline">Sistemas</span>
        </button>
      </div>

      {/* Floating Legend Badge */}
      <div className="absolute right-3 top-3 z-20 hidden xl:flex items-center gap-2 bg-white/95 backdrop-blur-md border border-slate-200 rounded-lg px-2.5 py-1 shadow-xs text-[10px]">
        <Layers className="w-3 h-3 text-slate-500 shrink-0" />
        <div className="flex items-center gap-2">
          {Object.entries(phaseMeta).map(([k, p]) => (
            <div key={k} className="flex items-center gap-1">
              <span
                className="w-2 h-2 rounded-sm shrink-0 border border-slate-700"
                style={{ backgroundColor: p.color }}
              />
              <span className="text-slate-600 font-semibold">{p.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* World Transform Layer */}
      <div
        style={{
          transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
          transformOrigin: '0 0',
          width: `${layout.worldWidth}px`,
          height: `${layout.worldHeight}px`,
        }}
        className="absolute left-0 top-0 transition-none"
      >
        {/* SVG Connectors Layer (Orthogonal Right-Angle Engineering Lines) */}
        <svg
          width={layout.worldWidth}
          height={layout.worldHeight}
          className="absolute left-0 top-0 pointer-events-none overflow-visible"
        >
          {/* 1. Root to Main Columns Horizontal Bus-Bar */}
          <path
            d={`M ${layout.rootX + layout.rootW / 2} ${layout.rootY + layout.rootH} L ${
              layout.rootX + layout.rootW / 2
            } ${layout.busY}`}
            fill="none"
            stroke="#1e293b"
            strokeWidth="2"
          />

          {/* Horizontal cross bar spanning first column center to last column center */}
          {layout.colBounds.length > 0 && (
            <path
              d={`M ${layout.colBounds[0].centerX} ${layout.busY} L ${
                layout.colBounds[layout.colBounds.length - 1].centerX
              } ${layout.busY}`}
              fill="none"
              stroke="#1e293b"
              strokeWidth="2"
            />
          )}

          {/* Drops from bus bar to each column header card */}
          {layout.colBounds.map((col) => {
            const colNode = layout.nodes.get(col.key);
            if (!colNode) return null;
            return (
              <path
                key={`bus-drop-${col.key}`}
                d={`M ${col.centerX} ${layout.busY} L ${col.centerX} ${colNode.y}`}
                fill="none"
                stroke="#1e293b"
                strokeWidth="2"
              />
            );
          })}

          {/* 2. Hierarchical Spines & Branches inside each Column */}
          {layout.spines.map((s) => {
            return (
              <g key={s.id}>
                {/* Connection from parent node bottom to spine start */}
                <path
                  d={`M ${s.parentCenterX} ${s.parentBottomY} L ${s.parentCenterX} ${
                    s.parentBottomY + 10
                  } L ${s.spineX} ${s.parentBottomY + 10}`}
                  fill="none"
                  stroke="#334155"
                  strokeWidth="1.75"
                />

                {/* Vertical Spine Trunk */}
                <path
                  d={`M ${s.spineX} ${s.parentBottomY + 10} L ${s.spineX} ${s.endY}`}
                  fill="none"
                  stroke="#334155"
                  strokeWidth="1.75"
                />

                {/* Horizontal Branches into each Child Card */}
                {s.branches.map((b) => (
                  <path
                    key={`branch-${b.childCode}`}
                    d={`M ${s.spineX} ${b.childY} L ${b.childX} ${b.childY}`}
                    fill="none"
                    stroke="#334155"
                    strokeWidth="1.75"
                  />
                ))}
              </g>
            );
          })}
        </svg>

        {/* Nodes Layer (Authentic High-Contrast WBS Cards) */}
        {[...layout.nodes.entries()].map(([code, pos]) => {
          const isSelected = selectedCode === code;
          const prog = progressMap[code];
          const info = pos.isMacro
            ? PHASES[code] || { code, name: code, subtitle: '' }
            : DATA[code] || { code, name: code };

          // Search term highlighting
          const term = query.trim().toLowerCase();
          const isMatch =
            term.length > 0 &&
            (info.code.toLowerCase().includes(term) ||
              info.name.toLowerCase().includes(term) ||
              ((info as any).subtitle &&
                (info as any).subtitle.toLowerCase().includes(term)));
          const isDim = term.length > 0 && !isMatch;

          const meta = phaseMeta[pos.phaseKey] || phaseMeta.F0;

          return (
            <div
              key={code}
              id={`node-${code}`}
              style={{
                left: `${pos.x}px`,
                top: `${pos.y}px`,
                width: `${pos.width}px`,
                height: `${pos.height}px`,
              }}
              onClick={(e) => {
                e.stopPropagation();
                onSelectNode(code);
                onOpenDictionary(code);
              }}
              className={`node-card absolute rounded-lg transition-all duration-150 cursor-pointer flex flex-col justify-between overflow-visible ${
                pos.isRoot
                  ? 'bg-slate-900 text-white border border-slate-950 shadow-md hover:bg-slate-800'
                  : 'bg-white'
              } ${
                isDim ? 'opacity-25' : 'opacity-100'
              } ${
                isSelected
                  ? 'ring-2 ring-blue-600 shadow-xl border border-blue-600 z-20 scale-[1.03]'
                  : isMatch
                  ? 'ring-2 ring-amber-500 shadow-lg border border-amber-500 z-10 scale-[1.02]'
                  : pos.isRoot
                  ? ''
                  : 'border border-slate-200/90 shadow-sm hover:border-slate-300 hover:shadow-md hover:-translate-y-0.5'
              }`}
            >
              {/* Top Accent Strip per Phase */}
              <div
                className="h-1 w-full rounded-t-lg shrink-0"
                style={{ backgroundColor: pos.isRoot ? '#3b82f6' : meta.color }}
              />

              {/* Card Top / Header */}
              <div className="px-2 pt-1 pb-0.5 flex items-center justify-between gap-1 overflow-hidden">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span
                    className={`font-mono text-[11px] font-black tracking-tight truncate ${
                      pos.isRoot
                        ? 'text-blue-300'
                        : isSelected
                        ? 'text-blue-700'
                        : 'text-slate-800'
                    }`}
                  >
                    {pos.isRoot
                      ? 'EDT 00'
                      : pos.isMacro
                      ? info.name.split(' ')[0]
                      : info.code}
                  </span>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  {prog && (
                    <span
                      className={`text-[9px] font-bold px-1.5 py-0.5 rounded font-mono ${
                        prog.status === 'Liberado'
                          ? 'bg-emerald-100 text-emerald-800'
                          : prog.status === 'En inspección'
                          ? 'bg-amber-100 text-amber-800'
                          : prog.status === 'En proceso'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {prog.progressPercent}%
                    </span>
                  )}

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectNode(code);
                      onOpenDictionary(code);
                    }}
                    className={`p-0.5 rounded transition-colors ${
                      pos.isRoot
                        ? 'text-slate-300 hover:text-white'
                        : 'text-slate-400 hover:text-blue-600'
                    }`}
                    title="Ver ficha técnica en el diccionario"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Card Title */}
              <div className="px-2 pb-1.5 min-w-0">
                <h4
                  className={`text-[11px] font-bold leading-tight line-clamp-1 ${
                    pos.isRoot
                      ? 'text-white'
                      : isSelected
                      ? 'text-blue-900'
                      : 'text-slate-800'
                  }`}
                  title={info.name}
                >
                  {pos.isRoot
                    ? (projectName ? projectName.toUpperCase() : 'PROYECTO SONORA MONTANA')
                    : pos.isMacro
                    ? info.name.split(' ').slice(1).join(' ') || info.name
                    : info.name}
                </h4>
              </div>

              {/* Expand / Collapse Button directly on the connection edge */}
              {pos.hasKids && !pos.isRoot && (
                <button
                  id={`toggle-btn-${code}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleToggleNode(code, pos.x, pos.y);
                  }}
                  className={`absolute -bottom-2.5 left-1/2 -translate-x-1/2 z-20 flex items-center justify-center h-5 px-1.5 rounded-full bg-white border shadow-xs text-[10px] font-mono font-bold transition-all hover:scale-110 cursor-pointer ${
                    pos.isExpanded
                      ? 'text-slate-600 border-slate-300 hover:bg-slate-50 hover:text-slate-900'
                      : 'text-blue-700 bg-blue-50 border-blue-400 hover:bg-blue-100 hover:border-blue-500'
                  }`}
                  title={
                    pos.isExpanded
                      ? `Colapsar rama (${pos.kidsCount} sub-elementos)`
                      : `Desplegar rama (${pos.kidsCount} sub-elementos)`
                  }
                >
                  {pos.isExpanded ? (
                    <Minus className="w-2.5 h-2.5 stroke-[3]" />
                  ) : (
                    <span className="flex items-center gap-0.5">
                      <Plus className="w-2.5 h-2.5 stroke-[3]" />
                      <span className="text-[9px] font-extrabold">{pos.kidsCount}</span>
                    </span>
                  )}
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
