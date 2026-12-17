/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { 
  Ruler, 
  Layers, 
  Check, 
  ZoomIn, 
  ZoomOut, 
  RotateCcw, 
  Crosshair, 
  Upload, 
  MousePointer, 
  Box, 
  FileCheck,
  Eye,
  Info
} from 'lucide-react';
import { RebarItem, RebarCaliber } from '../types';

interface BlueprintCanvasProps {
  activeLevel: string; // 'C', 'N01'..'N19', 'CUB'
  onExtractRebarItems: (items: RebarItem[]) => void;
}

export default function BlueprintCanvas({ activeLevel, onExtractRebarItems }: BlueprintCanvasProps) {
  const [selectedSheet, setSelectedSheet] = useState<'cimentacion' | 'piso_tipo' | 'custom'>('piso_tipo');
  const [customImage, setCustomImage] = useState<string | null>(null);
  const [zoom, setZoom] = useState<number>(1);
  const [tool, setTool] = useState<'select' | 'measure_wall' | 'extract_pile' | 'extract_slab'>('select');
  const [extractedList, setExtractedList] = useState<{ id: string; name: string; type: string; qtySteelKg: number }[]>([]);
  const [lastExtractedMessage, setLastExtractedMessage] = useState<string | null>(null);

  // Calibration scale: 1 meter = 40 pixels in the SVG
  const pixelsPerMeter = 40;

  // Selected preset wall or column on blueprint
  const [highlightedElement, setHighlightedElement] = useState<string | null>(null);

  // Tracing points for custom user drawing
  const [clickPoints, setClickPoints] = useState<{ x: number; y: number }[]>([]);

  const handleCanvasClick = (e: React.MouseEvent<SVGSVGElement>) => {
    if (tool === 'select') return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.round((e.clientX - rect.left) / zoom);
    const y = Math.round((e.clientY - rect.top) / zoom);

    if (tool === 'measure_wall') {
      const newPts = [...clickPoints, { x, y }];
      if (newPts.length === 2) {
        // Compute distance in meters
        const dx = newPts[1].x - newPts[0].x;
        const dy = newPts[1].y - newPts[0].y;
        const distancePx = Math.sqrt(dx * dx + dy * dy);
        const distanceM = Math.max(1.0, Math.round((distancePx / pixelsPerMeter) * 10) / 10);

        // Auto-extract wall rebar (#4 vertical and #3 horizontal)
        const wallId = `CALCO-MUR-${Date.now().toString().slice(-4)}`;
        const verticalQty = Math.ceil((distanceM / 0.15) * 2); // 2 caras cada 15cm
        const horizQty = Math.ceil((2.80 / 0.20) * 2); // 2 caras cada 20cm

        const vertWeight = Math.round(verticalQty * 3.40 * 0.994);
        const horizWeight = Math.round(horizQty * distanceM * 0.560);
        const totalKg = vertWeight + horizWeight;

        const generatedItems: RebarItem[] = [
          {
            id: `REB-${wallId}-V`,
            marca: `MUR-V-${wallId.slice(-3)}`,
            elemento: `Muro Calcado en Plano (L=${distanceM}m)`,
            nivel: activeLevel,
            sector: 'S01',
            calibre: '#4',
            shapeCode: '02',
            countElements: 1,
            barsPerElement: verticalQty,
            totalPieces: verticalQty,
            dimensions: { a: 2.80, b: 0.60 },
            unitLength: 3.40,
            totalLength: verticalQty * 3.40,
            nominalWeight: 0.994,
            totalWeight: vertWeight,
            notes: `Extracción gráfica de plano: Muro L=${distanceM}m, acero vertical #4 @ 15cm`,
            origen: 'plano_calco'
          },
          {
            id: `REB-${wallId}-H`,
            marca: `MUR-H-${wallId.slice(-3)}`,
            elemento: `Muro Calcado en Plano (L=${distanceM}m)`,
            nivel: activeLevel,
            sector: 'S01',
            calibre: '#3',
            shapeCode: '01',
            countElements: 1,
            barsPerElement: horizQty,
            totalPieces: horizQty,
            dimensions: { a: distanceM },
            unitLength: distanceM,
            totalLength: horizQty * distanceM,
            nominalWeight: 0.560,
            totalWeight: horizWeight,
            notes: `Extracción gráfica de plano: Muro L=${distanceM}m, acero horizontal #3 @ 20cm`,
            origen: 'plano_calco'
          }
        ];

        onExtractRebarItems(generatedItems);
        setExtractedList(prev => [{ id: wallId, name: `Muro Calcado L=${distanceM}m`, type: 'Muro', qtySteelKg: totalKg }, ...prev]);
        setLastExtractedMessage(`¡Muro de ${distanceM}m extraído exitosamente! (${totalKg} kg acero generados)`);
        setClickPoints([]);
      } else {
        setClickPoints(newPts);
      }
    }
  };

  // Pre-configured elements extraction from the vector blueprint
  const extractPresetElement = (type: 'muro_a' | 'muro_b' | 'pila' | 'losa_s1') => {
    if (type === 'muro_a') {
      const items: RebarItem[] = [
        {
          id: `EXT-MURA-V-${Date.now()}`,
          marca: 'M-A-EXT-V',
          elemento: 'Muro Eje A (Extracción Plano E-02)',
          nivel: activeLevel,
          sector: 'S01',
          calibre: '#4',
          shapeCode: '02',
          countElements: 1,
          barsPerElement: 84,
          totalPieces: 84,
          dimensions: { a: 2.80, b: 0.60 },
          unitLength: 3.40,
          totalLength: 84 * 3.40,
          nominalWeight: 0.994,
          totalWeight: 284.0,
          notes: 'Extraído de Plano E-02: Muro Eje A (L=12.50m)',
          origen: 'plano_calco'
        },
        {
          id: `EXT-MURA-H-${Date.now()}`,
          marca: 'M-A-EXT-H',
          elemento: 'Muro Eje A (Extracción Plano E-02)',
          nivel: activeLevel,
          sector: 'S01',
          calibre: '#3',
          shapeCode: '01',
          countElements: 1,
          barsPerElement: 28,
          totalPieces: 28,
          dimensions: { a: 12.50 },
          unitLength: 12.50,
          totalLength: 28 * 12.50,
          nominalWeight: 0.560,
          totalWeight: 196.0,
          notes: 'Extraído de Plano E-02: Muro Eje A (L=12.50m)',
          origen: 'plano_calco'
        }
      ];
      onExtractRebarItems(items);
      setExtractedList(prev => [{ id: 'M-A', name: 'Muro Eje A (12.5m)', type: 'Muro', qtySteelKg: 480 }, ...prev]);
      setLastExtractedMessage('¡Muro Eje A (12.5m) extraído! Se cargaron 480 kg a la planilla.');
    } else if (type === 'pila') {
      const items: RebarItem[] = [
        {
          id: `EXT-PIL-LONG-${Date.now()}`,
          marca: 'PIL-CALCO-LONG',
          elemento: 'Pila de Cimentación Ø1.20m (Calco P-01)',
          nivel: 'C',
          sector: 'F01',
          calibre: '#8',
          shapeCode: '02',
          countElements: 1,
          barsPerElement: 12,
          totalPieces: 12,
          dimensions: { a: 22.0, b: 0.80 },
          unitLength: 22.8,
          totalLength: 12 * 22.8,
          nominalWeight: 3.973,
          totalWeight: 1087.0,
          notes: 'Extracción Pila de Cimentación Profunda (-22.00m)',
          origen: 'plano_calco'
        },
        {
          id: `EXT-PIL-ARO-${Date.now()}`,
          marca: 'PIL-CALCO-ARO',
          elemento: 'Aros Confinamiento Pila Ø1.20m (Calco P-01)',
          nivel: 'C',
          sector: 'F01',
          calibre: '#4',
          shapeCode: '08',
          countElements: 1,
          barsPerElement: 75,
          totalPieces: 75,
          dimensions: { a: 1.10, gancho: 0.15 },
          unitLength: 3.75,
          totalLength: 75 * 3.75,
          nominalWeight: 0.994,
          totalWeight: 279.6,
          notes: 'Extracción Aros Pila Profunda (-22.00m)',
          origen: 'plano_calco'
        }
      ];
      onExtractRebarItems(items);
      setExtractedList(prev => [{ id: `PILA-${Date.now().toString().slice(-3)}`, name: 'Pila Caisson (-22m)', type: 'Pila', qtySteelKg: 1366.6 }, ...prev]);
      setLastExtractedMessage('¡Canasta y Aros de Pila (-22m) extraídos! (1,366.6 kg cargados a Cimentación).');
    } else if (type === 'losa_s1') {
      const items: RebarItem[] = [
        {
          id: `EXT-LOS-S1-${Date.now()}`,
          marca: 'LOS-S1-EXT',
          elemento: 'Losa Sector 01 (Calco E-02)',
          nivel: activeLevel,
          sector: 'S01',
          calibre: '#3',
          shapeCode: '01',
          countElements: 1,
          barsPerElement: 140,
          totalPieces: 140,
          dimensions: { a: 15.0 },
          unitLength: 15.0,
          totalLength: 140 * 15.0,
          nominalWeight: 0.560,
          totalWeight: 1176.0,
          notes: 'Losa Sector S01 (15m x 12m) · Malla D-106 sup. / D-84 inf. + bastones #3',
          origen: 'plano_calco'
        }
      ];
      onExtractRebarItems(items);
      setExtractedList(prev => [{ id: 'LOS-S1', name: 'Losa Sector S01 (180 m²)', type: 'Losa', qtySteelKg: 1176.0 }, ...prev]);
      setLastExtractedMessage('¡Losa Sector S01 extraída! (1,176.0 kg cargados al nivel activo).');
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setCustomImage(event.target?.result as string);
        setSelectedSheet('custom');
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      
      {/* Left: Interactive Blueprint Viewer Canvas */}
      <div className="lg:col-span-8 bg-[#090e1a] border border-[#1e293b] rounded-xl flex flex-col overflow-hidden shadow-2xl">
        
        {/* Canvas Toolbar Header */}
        <div className="p-3 bg-[#0d1527] border-b border-[#1e293b] flex flex-wrap items-center justify-between gap-3">
          
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-white flex items-center gap-1.5 font-mono">
              <Eye size={15} className="text-indigo-400" />
              PLANO ESTRUCTURAL:
            </span>
            <select
              value={selectedSheet}
              onChange={(e) => setSelectedSheet(e.target.value as any)}
              className="bg-[#111827] border border-slate-700 text-xs text-white rounded-lg px-2.5 py-1 font-semibold focus:outline-none focus:border-indigo-500"
            >
              <option value="piso_tipo">Plano E-02: Muros & Losas Piso Tipo</option>
              <option value="cimentacion">Plano C-01: Cimentación & 40 Pilas (-22m)</option>
              {customImage && <option value="custom">Plano Cargado por Usuario</option>}
            </select>
          </div>

          {/* Interactive Tools */}
          <div className="flex items-center gap-1.5 bg-[#111827] p-1 rounded-lg border border-slate-800">
            <button
              onClick={() => { setTool('select'); setClickPoints([]); }}
              className={`p-1.5 px-2.5 rounded text-xs font-semibold flex items-center gap-1 transition-all ${tool === 'select' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'}`}
              title="Selección y exploración libre"
            >
              <MousePointer size={13} />
              Navegar
            </button>
            <button
              onClick={() => { setTool('measure_wall'); setClickPoints([]); }}
              className={`p-1.5 px-2.5 rounded text-xs font-semibold flex items-center gap-1 transition-all ${tool === 'measure_wall' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white'}`}
              title="Haz clic en 2 puntos para trazar y medir un muro"
            >
              <Ruler size={13} />
              Calcar Muro
            </button>
          </div>

          {/* Zoom controls & Upload */}
          <div className="flex items-center gap-1">
            <button onClick={() => setZoom(z => Math.min(z + 0.15, 2.0))} className="p-1.5 bg-[#111827] hover:bg-slate-800 text-slate-300 rounded border border-slate-800" title="Acercar">
              <ZoomIn size={14} />
            </button>
            <button onClick={() => setZoom(z => Math.max(z - 0.15, 0.6))} className="p-1.5 bg-[#111827] hover:bg-slate-800 text-slate-300 rounded border border-slate-800" title="Alejar">
              <ZoomOut size={14} />
            </button>
            <button onClick={() => setZoom(1)} className="p-1.5 bg-[#111827] hover:bg-slate-800 text-slate-300 rounded border border-slate-800" title="Restablecer">
              <RotateCcw size={14} />
            </button>
            <label className="p-1.5 px-2 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 rounded border border-indigo-500/30 text-xs font-bold cursor-pointer flex items-center gap-1">
              <Upload size={13} />
              <span className="hidden sm:inline">Subir PDF/Plano</span>
              <input type="file" accept="image/*,.pdf" onChange={handleFileUpload} className="hidden" />
            </label>
          </div>
        </div>

        {/* Blueprint SVG Vector CAD Viewport */}
        <div className="relative w-full h-[450px] overflow-auto bg-[#050811] flex items-center justify-center p-4 scrollbar-thin select-none">
          
          <div 
            style={{ transform: `scale(${zoom})`, transformOrigin: 'center center' }}
            className="transition-transform duration-100 ease-out relative"
          >
            {selectedSheet === 'custom' && customImage ? (
              <img src={customImage} alt="Plano Subido" className="max-w-[750px] max-h-[500px] border border-slate-800 rounded shadow-2xl" />
            ) : selectedSheet === 'cimentacion' ? (
              // Plano C-01 Vector Cimentación
              <svg width="720" height="420" viewBox="0 0 720 420" onClick={handleCanvasClick} className="cursor-crosshair bg-[#080d1a] border border-[#1e293b] rounded-lg shadow-2xl">
                {/* Cuadrícula milimétrica de ingeniería */}
                <defs>
                  <pattern id="grid-cimentacion" width="30" height="30" patternUnits="userSpaceOnUse">
                    <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#1e293b" strokeWidth="0.5" strokeOpacity="0.4" />
                  </pattern>
                </defs>
                <rect width="720" height="420" fill="url(#grid-cimentacion)" />

                {/* Ejes Estructurales */}
                <g stroke="#3b82f6" strokeWidth="1" strokeDasharray="6 4" opacity="0.4">
                  <line x1="80" y1="40" x2="80" y2="380" />
                  <line x1="220" y1="40" x2="220" y2="380" />
                  <line x1="360" y1="40" x2="360" y2="380" />
                  <line x1="500" y1="40" x2="500" y2="380" />
                  <line x1="640" y1="40" x2="640" y2="380" />

                  <line x1="50" y1="80" x2="670" y2="80" />
                  <line x1="50" y1="180" x2="670" y2="180" />
                  <line x1="50" y1="280" x2="670" y2="280" />
                  <line x1="50" y1="360" x2="670" y2="360" />
                </g>

                {/* Etiquetas de Ejes */}
                <g fill="#60a5fa" fontSize="11" fontFamily="monospace" fontWeight="bold">
                  <text x="80" y="30" textAnchor="middle">EJE 1</text>
                  <text x="220" y="30" textAnchor="middle">EJE 2</text>
                  <text x="360" y="30" textAnchor="middle">EJE 3</text>
                  <text x="500" y="30" textAnchor="middle">EJE 4</text>
                  <text x="640" y="30" textAnchor="middle">EJE 5</text>

                  <text x="30" y="84" textAnchor="middle">A</text>
                  <text x="30" y="184" textAnchor="middle">B</text>
                  <text x="30" y="284" textAnchor="middle">C</text>
                  <text x="30" y="364" textAnchor="middle">D</text>
                </g>

                {/* Vigas de Amarre VA-001 entre pilas */}
                <g stroke="#475569" strokeWidth="12" strokeLinecap="square" opacity="0.6">
                  <line x1="80" y1="80" x2="640" y2="80" />
                  <line x1="80" y1="180" x2="640" y2="180" />
                  <line x1="80" y1="280" x2="640" y2="280" />
                  <line x1="80" y1="360" x2="640" y2="360" />
                  <line x1="80" y1="80" x2="80" y2="360" />
                  <line x1="360" y1="80" x2="360" y2="360" />
                  <line x1="640" y1="80" x2="640" y2="360" />
                </g>

                {/* 40 Pilas circulares Ø1.20m */}
                {Array.from({ length: 5 }, (_, col) => 
                  Array.from({ length: 4 }, (_, row) => {
                    const cx = 80 + col * 140;
                    const cy = 80 + row * 93;
                    const pilaIndex = col * 4 + row + 1;
                    return (
                      <g 
                        key={`pila-${col}-${row}`} 
                        className="cursor-pointer group"
                        onClick={() => extractPresetElement('pila')}
                      >
                        <circle cx={cx} cy={cy} r="18" fill="#1e293b" stroke="#3b82f6" strokeWidth="2.5" className="hover:fill-blue-600/30 transition-all" />
                        <circle cx={cx} cy={cy} r="3" fill="#60a5fa" />
                        <text x={cx} y={cy + 4} textAnchor="middle" fill="#cbd5e1" fontSize="8" fontFamily="monospace" fontWeight="bold">
                          P-{pilaIndex}
                        </text>
                        <text x={cx} y={cy + 29} textAnchor="middle" fill="#64748b" fontSize="7.5" fontFamily="monospace">
                          -22.0m
                        </text>
                      </g>
                    );
                  })
                )}

                {/* Sello de Plano */}
                <rect x="520" y="365" width="180" height="45" fill="#0d1527" stroke="#3b82f6" strokeWidth="1" />
                <text x="530" y="382" fill="#fff" fontSize="9" fontWeight="bold">EDIFICIO MONTAÑA</text>
                <text x="530" y="394" fill="#94a3b8" fontSize="8">Plano C-01 • Cimentación Profunda</text>
                <text x="530" y="404" fill="#10b981" fontSize="7.5" fontFamily="monospace">40 Pilas • Frentes F01-F08</text>
              </svg>
            ) : (
              // Plano E-02 Vector Superestructura (Piso Tipo Muros y Losa)
              <svg width="720" height="420" viewBox="0 0 720 420" onClick={handleCanvasClick} className="cursor-crosshair bg-[#080d1a] border border-[#1e293b] rounded-lg shadow-2xl">
                <defs>
                  <pattern id="grid-piso" width="30" height="30" patternUnits="userSpaceOnUse">
                    <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#1e293b" strokeWidth="0.5" strokeOpacity="0.4" />
                  </pattern>
                </defs>
                <rect width="720" height="420" fill="url(#grid-piso)" />

                {/* Ejes */}
                <g stroke="#3b82f6" strokeWidth="1" strokeDasharray="5 5" opacity="0.3">
                  <line x1="100" y1="40" x2="100" y2="380" />
                  <line x1="280" y1="40" x2="280" y2="380" />
                  <line x1="460" y1="40" x2="460" y2="380" />
                  <line x1="620" y1="40" x2="620" y2="380" />
                  <line x1="60" y1="90" x2="660" y2="90" />
                  <line x1="60" y1="220" x2="660" y2="220" />
                  <line x1="60" y1="350" x2="660" y2="350" />
                </g>

                <g fill="#60a5fa" fontSize="10" fontFamily="monospace" fontWeight="bold">
                  <text x="100" y="30" textAnchor="middle">1</text>
                  <text x="280" y="30" textAnchor="middle">2</text>
                  <text x="460" y="30" textAnchor="middle">3</text>
                  <text x="620" y="30" textAnchor="middle">4</text>
                  <text x="40" y="94" textAnchor="middle">A</text>
                  <text x="40" y="224" textAnchor="middle">B</text>
                  <text x="40" y="354" textAnchor="middle">C</text>
                </g>

                {/* Muros Estructurales de Concreto (e=15cm) interactivos */}
                {/* Muro Eje A */}
                <g 
                  className="cursor-pointer"
                  onClick={() => extractPresetElement('muro_a')}
                  onMouseEnter={() => setHighlightedElement('Muro Eje A (12.50m)')}
                  onMouseLeave={() => setHighlightedElement(null)}
                >
                  <rect x="100" y="85" width="360" height="12" fill="#1e293b" stroke="#10b981" strokeWidth="2" className="hover:fill-emerald-500/30 transition-colors" />
                  <text x="280" y="78" fill="#10b981" fontSize="9" textAnchor="middle" fontFamily="monospace" fontWeight="bold">
                    MURO EJE A (L=12.50m, e=0.15m) • Clic para Extraer
                  </text>
                </g>

                {/* Muro Eje B */}
                <g 
                  className="cursor-pointer"
                  onClick={() => extractPresetElement('muro_a')}
                >
                  <rect x="100" y="215" width="360" height="12" fill="#1e293b" stroke="#3b82f6" strokeWidth="2" className="hover:fill-blue-500/30 transition-colors" />
                  <text x="280" y="240" fill="#60a5fa" fontSize="9" textAnchor="middle" fontFamily="monospace">
                    MURO EJE B (L=12.50m)
                  </text>
                </g>

                {/* Muros Transversales Eje 1 y 3 */}
                <rect x="94" y="90" width="12" height="130" fill="#1e293b" stroke="#3b82f6" strokeWidth="1.5" />
                <rect x="454" y="90" width="12" height="130" fill="#1e293b" stroke="#3b82f6" strokeWidth="1.5" />

                {/* Núcleo Rígido / Caja de Ascensor y Escaleras */}
                <g className="cursor-pointer" onClick={() => extractPresetElement('muro_a')}>
                  <rect x="480" y="150" width="120" height="140" fill="none" stroke="#f59e0b" strokeWidth="3" strokeDasharray="4 2" />
                  <text x="540" y="225" fill="#f59e0b" fontSize="8.5" textAnchor="middle" fontWeight="bold">
                    NÚCLEO ASCENSOR
                  </text>
                </g>

                {/* Losa Sector 01 */}
                <g className="cursor-pointer" onClick={() => extractPresetElement('losa_s1')}>
                  <rect x="110" y="105" width="340" height="100" fill="#3b82f6" fillOpacity="0.08" stroke="#3b82f6" strokeWidth="1" strokeDasharray="4 4" className="hover:fill-opacity-20" />
                  <text x="280" y="155" fill="#38bdf8" fontSize="10" textAnchor="middle" fontWeight="bold">
                    SECTOR S01 • Losa Maciza (Clic para Extraer)
                  </text>
                </g>

                {/* Línea interactiva de calco trazada por el usuario */}
                {clickPoints.length === 1 && (
                  <circle cx={clickPoints[0].x} cy={clickPoints[0].y} r="5" fill="#ef4444" className="animate-ping" />
                )}

                {/* Rótulo de plano */}
                <rect x="490" y="365" width="210" height="45" fill="#0d1527" stroke="#10b981" strokeWidth="1" />
                <text x="500" y="382" fill="#fff" fontSize="9" fontWeight="bold">PLANO ESTRUCTURAL E-02</text>
                <text x="500" y="394" fill="#94a3b8" fontSize="8">Planta Muros & Losas • Nivel {activeLevel}</text>
                <text x="500" y="404" fill="#10b981" fontSize="7.5" fontFamily="monospace">Escala 1:100 • Tolerancia ±1.5cm</text>
              </svg>
            )}
          </div>

          {/* Calco Mode floating hint banner */}
          {tool === 'measure_wall' && (
            <div className="absolute top-3 left-1/2 -translate-x-1/2 bg-emerald-600/90 text-white px-4 py-1.5 rounded-full text-xs font-bold shadow-lg flex items-center gap-2 animate-bounce">
              <Crosshair size={14} />
              {clickPoints.length === 0 ? 'Haz clic en el primer punto del muro' : 'Haz clic en el segundo punto para calcular longitud y extraer'}
            </div>
          )}
        </div>

        {/* Footer Info Strip */}
        <div className="p-3 bg-[#0d1527] border-t border-[#1e293b] flex flex-wrap items-center justify-between text-xs text-slate-400 gap-2">
          <div className="flex items-center gap-2">
            <Info size={14} className="text-indigo-400" />
            <span>Nivel activo para inserción: <strong className="text-white font-mono">{activeLevel}</strong></span>
          </div>
          <div className="text-[11px] text-emerald-400 font-mono">
            💡 Puedes hacer clic directamente sobre cualquier muro o pila en el plano para extraer su despiece.
          </div>
        </div>
      </div>

      {/* Right: Quick Extraction Inspector & History */}
      <div className="lg:col-span-4 flex flex-col gap-4">
        
        {/* Extraction Action Card */}
        <div className="bg-[#0d1527] border border-[#1e293b] rounded-xl p-5 shadow-xl">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2 mb-3">
            <FileCheck size={16} className="text-emerald-400" />
            Extracción Rápida Asistida
          </h3>
          <p className="text-xs text-slate-400 leading-relaxed mb-4">
            Selecciona un elemento estándar preconfigurado en el plano o usa la herramienta de medición para transferir inmediatamente las barras a la planilla DLnet:
          </p>

          <div className="flex flex-col gap-2.5">
            <button
              onClick={() => extractPresetElement('muro_a')}
              className="w-full p-2.5 bg-[#111827] hover:bg-slate-800 border border-slate-800 hover:border-emerald-500/40 rounded-lg flex items-center justify-between transition-all group text-left"
            >
              <div>
                <span className="block text-xs font-bold text-white group-hover:text-emerald-400">Extraer Muro Eje A (12.5m)</span>
                <span className="text-[10px] text-slate-500">Parrilla barras #4 vertical + #3 horizontal + grapas 6mm (480 kg)</span>
              </div>
              <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
                +480 kg
              </span>
            </button>

            <button
              onClick={() => extractPresetElement('pila')}
              className="w-full p-2.5 bg-[#111827] hover:bg-slate-800 border border-slate-800 hover:border-blue-500/40 rounded-lg flex items-center justify-between transition-all group text-left"
            >
              <div>
                <span className="block text-xs font-bold text-white group-hover:text-blue-400">Extraer Pila Caisson (-22.0m)</span>
                <span className="text-[10px] text-slate-500">Canasta 12Ø 1" (#8) + Aros #4 @ 30cm</span>
              </div>
              <span className="text-xs font-mono font-bold text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded">
                +1,366 kg
              </span>
            </button>

            <button
              onClick={() => extractPresetElement('losa_s1')}
              className="w-full p-2.5 bg-[#111827] hover:bg-slate-800 border border-slate-800 hover:border-sky-500/40 rounded-lg flex items-center justify-between transition-all group text-left"
            >
              <div>
                <span className="block text-xs font-bold text-white group-hover:text-sky-400">Extraer Losa Sector S01</span>
                <span className="text-[10px] text-slate-500">Mallas D-106 sup. / D-84 inf. + bastones #3 (1,176 kg)</span>
              </div>
              <span className="text-xs font-mono font-bold text-sky-400 bg-sky-500/10 px-2 py-0.5 rounded">
                +1,176 kg
              </span>
            </button>
          </div>

          {lastExtractedMessage && (
            <div className="mt-4 p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-lg text-xs text-emerald-400 flex items-center gap-2 animate-fade-in font-medium">
              <Check size={15} className="shrink-0" />
              <span>{lastExtractedMessage}</span>
            </div>
          )}
        </div>

        {/* History of Extracted Items */}
        <div className="bg-[#0d1527] border border-[#1e293b] rounded-xl p-5 shadow-xl flex-grow flex flex-col">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 flex items-center justify-between">
            <span>Elementos Extraídos en Sesión</span>
            <span className="text-[10px] font-mono text-indigo-400 font-bold">{extractedList.length} items</span>
          </h4>

          <div className="flex-grow overflow-y-auto max-h-[220px] scrollbar-thin flex flex-col gap-2">
            {extractedList.length === 0 ? (
              <div className="text-center py-8 text-xs text-slate-500">
                Ningún elemento extraído todavía. Utiliza los botones o haz clic en el plano para iniciar la captura.
              </div>
            ) : (
              extractedList.map(item => (
                <div key={item.id} className="p-2.5 bg-[#111827] border border-slate-800 rounded-lg flex items-center justify-between text-xs">
                  <div>
                    <span className="font-semibold text-slate-200 block">{item.name}</span>
                    <span className="text-[10px] text-slate-500">Tipo: {item.type} • Nivel: {activeLevel}</span>
                  </div>
                  <span className="font-mono text-emerald-400 font-bold">
                    +{item.qtySteelKg.toLocaleString()} kg
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
