/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { 
  BookOpen, 
  Layers, 
  Bookmark, 
  Sliders, 
  HelpCircle, 
  FileText, 
  Grid, 
  TrendingUp, 
  CheckCircle2, 
  AlertTriangle, 
  Wrench, 
  Calendar, 
  Truck, 
  HardHat, 
  Activity, 
  ChevronRight, 
  Coins, 
  Clock, 
  Info,
  Maximize2,
  ListCollapse,
  Layers2,
  Download,
  Hammer,
  RotateCw,
  Navigation,
  ShieldAlert,
  Table,
  Flame,
  Play,
  Settings,
  Users,
  AlertCircle
} from 'lucide-react';
import { FloorState } from '../types';

interface PlanningManualTabProps {
  floors: FloorState[];
  selectedFloor: number;
  onSelectFloor: (level: number) => void;
  onNavigateToTab?: (tab: 'tower' | 'edt' | 'schedule' | 'controls' | 'costs' | 'dailylog') => void;
}

// Exactly 24 sections representing the entire construction planning manual
interface ManualSection {
  id: string;
  num: number;
  title: string;
  category: 'frente' | 'tecnico' | 'logistica' | 'programacion_costos';
}

const MANUAL_SECTIONS: ManualSection[] = [
  // CATEGORIA 1: INFORMACIÓN DE FRENTE Y ARRANQUE (1-5)
  { id: '1_preset', num: 1, title: 'Presentación de la Obra: Nombre, Ubicación, Descripción General', category: 'frente' },
  { id: '2_invent', num: 2, title: 'Inventario de Planos y Especificación (Lo que hay y lo que falta)', category: 'frente' },
  { id: '3_procon', num: 3, title: 'Definición y Descripción del Proceso Constructivo. EDT', category: 'frente' },
  { id: '4_fitecm', num: 4, title: 'Fichas Técnicas de Productos/Materiales: Acero y Concreto', category: 'frente' },
  { id: '5_formver', num: 5, title: 'Formatos de Verificación y Control de Procesos (ITP)', category: 'frente' },

  // CATEGORIA 2: PARÁMETROS TÉCNICOS Y DESPIECES (6-11)
  { id: '6_sectnom', num: 6, title: 'Sectorización y Nomenclatura del Frente', category: 'tecnico' },
  { id: '7_cantobr', num: 7, title: 'Cantidades de Obra, Memorias de Cálculo e Integración Excel', category: 'tecnico' },
  { id: '8_despfcv', num: 8, title: 'Despiece de Fundaciones, Columnas, Vigas y Escaleras', category: 'tecnico' },
  { id: '9_desplos', num: 9, title: 'Despieces de Losas', category: 'tecnico' },
  { id: '10_tenores', num: 10, title: 'Definición de TENORES por cada Actividad y Subsistema', category: 'tecnico' },
  { id: '11_rendimi', num: 11, title: 'Definición de Rendimientos de Ejecución (Contratos y Cuadrillas)', category: 'tecnico' },

  // CATEGORIA 3: LOGÍSTICA, SUMINISTROS Y EQUIPO (12-19)
  { id: '12_progsum', num: 12, title: 'Programa de Suministros y Logística diaria', category: 'logistica' },
  { id: '13_obrprov', num: 13, title: 'Descripción de Obras Provisionales, Criterios de Ubicación y Accesos', category: 'logistica' },
  { id: '14_defform', num: 14, title: 'Definición de Formaletas, Especificaciones, Cantidad y Rotación', category: 'logistica' },
  { id: '15_disform', num: 15, title: 'Diseño de Formaletería, Soportería y Presión Hidrostática', category: 'logistica' },
  { id: '16_equipos', num: 16, title: 'Definición de Equipo de Transporte Vertical/Horizontal', category: 'logistica' },
  { id: '17_personal', num: 17, title: 'Definición del Personal Operativo y Herramienta Especializada', category: 'logistica' },
  { id: '18_plantas', num: 18, title: 'Descripción de Plantas de Procesamiento en Obra (Bending Yard & Mix)', category: 'logistica' },
  { id: '19_flujomat', num: 19, title: 'Descripción de Flujos de Material previos a la Ejecución', category: 'logistica' },

  // CATEGORIA 4: PROGRAMACIÓN, APU, SEGURIDAD Y MODELADO (20-24)
  { id: '20_project', num: 20, title: 'Programación de la Ejecución - Duración (Precedencias, Simultáneas, Paralelas). Project', category: 'programacion_costos' },
  { id: '21_apucost', num: 21, title: 'Definición de APU - Análisis de Precios Unitarios y Costos Directos', category: 'programacion_costos' },
  { id: '22_seghigi', num: 22, title: 'Definición y Planificación de Medidas de Seguridad Industrial (SST)', category: 'programacion_costos' },
  { id: '23_plan5dm', num: 23, title: 'Identificación de Planos de Ejecución Utilizados - Modelado 5D', category: 'programacion_costos' },
  { id: '24_recopil', num: 24, title: 'Modelo 5D y Recopilación General de Trabajo Escrito', category: 'programacion_costos' }
];

export default function PlanningManualTab({ 
  floors, 
  selectedFloor, 
  onSelectFloor,
  onNavigateToTab 
}: PlanningManualTabProps) {
  // Navigation
  const [activeSectionId, setActiveSectionId] = useState<string>('1_preset');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  // Interactive configurations edited by user:
  // Section 1 State
  const [projName, setProjName] = useState('Edificio Sendero de los Nogales');
  const [projLoc, setProjLoc] = useState('Sector Norte - Calles 45 con Avenida 60');
  const [projDesc, setProjDesc] = useState('Proyecto residencial de alta densidad de 19 niveles estructurado mediante sistema industrializado de formaletería de aluminio tipo túnel con muros de concreto fluido sismorresistente.');

  // Section 2 State: Inventory of Blueprints
  const [blueprintsInvent, setBlueprintsInvent] = useState([
    { code: 'EST-PL-001', name: 'Esquema de Cimentación y Muros de Contención', type: 'Plano', status: 'Aprobado', rev: 'C', missingDetails: 'Ninguno' },
    { code: 'EST-PL-002', name: 'Refuerzo de Muro de Estructura Tipo (Pisos 1-10)', type: 'Plano', status: 'Aprobado', rev: 'D', missingDetails: 'Ninguno' },
    { code: 'EST-PL-003', name: 'Refuerzo de Muro de Estructura Tipo (Pisos 11-19)', type: 'Plano', status: 'En Revisión', rev: 'B', missingDetails: 'Pendiente confirmar traslapos en piso 11' },
    { code: 'EST-PL-104', name: 'Despiece de Escaleras de Emergencia Tipo', type: 'Plano', status: 'Pendiente', rev: 'A', missingDetails: 'Falta detalle de descanso intermedio' },
    { code: 'MEP-PL-010', name: 'Cajas Eléctricas, Tuberías y Pases Embebidos', type: 'Plano', status: 'Aprobado', rev: 'C', missingDetails: 'Ninguno' },
    { code: 'MEP-PL-012', name: 'Desagües y Bajantes Sanitarias Embebidos en Muro', type: 'Especificación', status: 'En Revisión', rev: 'A', missingDetails: 'Ajuste de acoples por cambio de material PVC a CPVC' },
  ]);

  // Section 3 State: construct process operations checklist
  const [constructedOps, setConstructedOps] = useState([
    { act: 'A. Cimentación', sub: 'A.1 Alistamiento y Limpieza', done: true, duration: '2 Días' },
    { act: 'B. Muros Estructurales', sub: 'B.1 Izaje de Refuerzo Vertical', done: true, duration: '1 Día' },
    { act: 'B. Muros Estructurales', sub: 'B.2 Paso e Redes MEP e Insertos', done: true, duration: '1 Día' },
    { act: 'B. Muros Estructurales', sub: 'B.3 Alistamiento y Aceitado de Formaletas', done: false, duration: '1 Día' },
    { act: 'B. Muros Estructurales', sub: 'B.4 Cierre de Encofrado y Plomeo vertical', done: false, duration: '1 Día' },
    { act: 'B. Muros Estructurales', sub: 'B.5 Vaciado y Vibrado Autocompactante (ITP-02)', done: false, duration: '1 Día' },
  ]);

  // Section 4 State: Mix design calculator & Steel weight estimator
  const [targetStrength, setTargetStrength] = useState<number>(21); // MPa
  const [waterCementRatio, setWaterCementRatio] = useState<number>(0.45);
  const [aditivoType, setAditivoType] = useState<string>('Plastificante de Alto Rango (Sika-ViscoFlow)');
  const [gravelSize, setGravelSize] = useState<string>('1/2" (Grava Fina)');

  // Section 5 State: QA release checklists
  const [itpChecks, setItpChecks] = useState([
    { id: 'itp1', check: 'Limpieza de fondo de junta vertical con aire comprimido', status: true, inspector: 'Ing. M. Restrepo' },
    { id: 'itp2', check: 'Verificación de espaciadores de concreto para recubrimiento de 2cm', status: true, inspector: 'Ing. M. Restrepo' },
    { id: 'itp3', check: 'Amarre doble en esquineras de unión de muros', status: true, inspector: 'Ing. M. Restrepo' },
    { id: 'itp4', check: 'Pases hidráulicos con tapones plásticos para evitar ingreso de mortero', status: false, inspector: 'Téc. J. Díaz' },
    { id: 'itp5', check: 'Engrasado con desmoldante químico biodegradable de base acuosa', status: false, inspector: 'Téc. J. Díaz' },
    { id: 'itp6', check: 'Instalación de corbatas tensiles con tuerca de plato ajustadas al torque', status: false, inspector: 'Téc. J. Díaz' },
  ]);

  // Section 6 State: Sectorization
  const [selectedPlantaSector, setSelectedPlantaSector] = useState<'N1' | 'N2' | 'S1'>('N1');

  // Section 7 State: excel quantities mock sheet
  const [qtyItems, setQtyItems] = useState([
    { item: '1.01', name: 'Concreto Clase f\'c = 21 MPa para Muros', unit: 'm³', areaFactor: 0.164, count: 1, formulaText: '= Área Muros (38.5m²) * Espesor Muro (10cm) * Altura (2.70m)' },
    { item: '1.02', name: 'Acero de Refuerzo No. 3 Sismorresistente', unit: 'kg', areaFactor: 12.5, count: 185, formulaText: '= Cantidad Muros * Longitud Varillas * Peso por metro lineal (0.56kg/m)' },
    { item: '1.03', name: 'Formaleta de Contacto Área Lateral', unit: 'm²', areaFactor: 1.85, count: 1, formulaText: '= Muros de Planta (38.5m) * Altura (2.70m) * 2 caras de vaciado' },
  ]);

  // Section 8 State: Structural despiece (desings spacing slider)
  const [columnSteelCount, setColumnSteelCount] = useState<number>(6);
  const [stirrupSpacing, setStirrupSpacing] = useState<number>(10); // cm

  // Section 9 State: Losas thickness, spacing
  const [losaThickness, setLosaThickness] = useState<number>(12); // cm
  const [meshSize, setMeshSize] = useState<string>('Malla Electro soldada Q-228');

  // Section 10 State: Tenor metrics
  const [concreteTenor, setConcreteTenor] = useState<number>(0.165); // m³/m² area
  const [steelTenor, setSteelTenor] = useState<number>(18.5); // kg/m² area

  // Section 11 State: labor crew outputs
  const [crewSizeSteel, setCrewSizeSteel] = useState<number>(6); // number of steel workers
  const [crewSizeForm, setCrewSizeForm] = useState<number>(8); // number of formwork carpenters

  // Section 12 State: Supplies timeline
  const [cementBagsRequired, setCementBagsRequired] = useState<number>(350);

  // Section 13-14 State
  const [formBrand, setFormBrand] = useState('Forte-Alum S.A.S');
  const [formAreaInInventory, setFormAreaInInventory] = useState<number>(450); // m²

  // Section 15 State: Hydrostatic Pressure calculators
  const [pourSpeed, setPourSpeed] = useState<number>(2.0); // m/h vertical lift
  const [concreteTemp, setConcreteTemp] = useState<number>(25); // Celsius

  // Section 16 State: Lifting deadloads
  const [craneMaxRadius, setCraneMaxRadius] = useState<number>(45);

  // Section 21 State: APU custom prices
  const [priceCementBag, setPriceCementBag] = useState<number>(32000); // COP
  const [priceSteelKg, setPriceSteelKg] = useState<number>(4800); // COP

  // Simulated Excel data update
  const handleAddNewQtyItem = () => {
    const nextItem = {
      item: `1.0${qtyItems.length + 1}`,
      name: 'Aditivo Fluidificante Especializado',
      unit: 'kg',
      areaFactor: 0.85,
      count: 1,
      formulaText: '= 1.5% del peso de cemento promedio regulado'
    };
    setQtyItems([...qtyItems, nextItem]);
  };

  // Compute hydro load
  const calcWetPressure = () => {
    // ACI 347 formula estimation
    // P = 150 + 9000 * R / T
    const R_fth = pourSpeed * 3.28084; // m/h to ft/h
    const T_f = (9/5) * concreteTemp + 32; // Celsius to Fahrenheit
    let P_psf = 150 + (9000 * R_fth) / T_f;
    if (P_psf > 2000) P_psf = 2000;
    const P_kPa = P_psf * 0.04788; // convert psf to kPa
    return Math.round(P_kPa);
  };

  // Filter sections by search or category
  const filteredSections = MANUAL_SECTIONS.filter(sec => {
    const matchesSearch = sec.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          sec.num.toString().includes(searchQuery);
    const matchesCategory = categoryFilter === 'all' || sec.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="planning-manual-tab-master">
      
      {/* LEFT COLUMN: Sidebar with 24 Exact Sections */}
      <div className="lg:col-span-4 bg-slate-950 border border-slate-800 rounded-xl p-4 flex flex-col gap-4 max-h-[85vh] overflow-y-auto" id="manual-sidebar-menu">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <BookOpen className="text-indigo-400 w-5 h-5" />
            <span className="font-extrabold text-white text-sm tracking-tight font-sans">Estructuración del Proyecto</span>
          </div>
          <p className="text-[10px] text-slate-400 font-mono">MANUAL TÉCNICO COMPLETO (24 CAPÍTULOS)</p>
        </div>

        {/* Quick Filters */}
        <div className="flex flex-col gap-2">
          <input 
            type="text" 
            placeholder="Buscar capítulo o sección..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-slate-900 border border-slate-800 text-xs text-white rounded-lg p-2 w-full focus:outline-none focus:ring-1 focus:ring-indigo-500 font-mono"
            id="search-chapters-input"
          />

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="bg-slate-900 border border-slate-800 text-xs text-slate-350 rounded-lg p-2 cursor-pointer focus:outline-none"
          >
            <option value="all">Ver Todas las Categorías ({MANUAL_SECTIONS.length})</option>
            <option value="frente">1. Frente y Arranque (1 - 5)</option>
            <option value="tecnico">2. Parámetros y Planos (6 - 11)</option>
            <option value="logistica">3. Logística y Encofrados (12 - 19)</option>
            <option value="programacion_costos">4. Tiempos, APU y Modelos (20 - 24)</option>
          </select>
        </div>

        {/* Flat list of exactly 24 sections */}
        <div className="flex flex-col gap-1.5 overflow-y-auto pr-1" id="chapters-list-nodes">
          {filteredSections.map((sec) => {
            const isActive = activeSectionId === sec.id;
            return (
              <button
                key={sec.id}
                onClick={() => setActiveSectionId(sec.id)}
                className={`text-left p-2.5 rounded-lg border text-xs transition-all flex items-start gap-2.5 select-none cursor-pointer
                  ${isActive 
                    ? 'bg-indigo-500/10 border-indigo-500 text-white font-bold' 
                    : 'bg-slate-900/40 border-slate-850 hover:border-slate-800 text-slate-300 hover:text-white'
                  }
                `}
                id={`chapter-btn-${sec.num}`}
              >
                <span className={`w-5 h-5 rounded-full flex items-center justify-center font-mono text-[10px] shrink-0 font-bold
                  ${isActive 
                    ? 'bg-indigo-500 text-white' 
                    : 'bg-slate-830 text-slate-400'
                  }
                `}>
                  {sec.num}
                </span>
                <span className="leading-tight pt-0.5 tracking-tight">{sec.title}</span>
              </button>
            );
          })}

          {filteredSections.length === 0 && (
            <div className="text-center py-6 text-gray-500 text-xs">
              No se encontraron capítulos con la búsqueda técnica.
            </div>
          )}
        </div>

        {/* Project reference block footer */}
        <div className="bg-slate-900 p-2.5 rounded border border-slate-850 mt-auto text-[10px] text-gray-400 text-center font-mono">
          <span>PISTA DIGITAL DE GESTIÓN</span>
          <div className="flex justify-between items-center mt-1.5 pt-1.5 border-t border-slate-800 text-slate-300 font-sans">
            <span>Frente Activo:</span>
            <strong>Piso {selectedFloor} (Estructural)</strong>
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN: Interactive Working Board for Selected Section */}
      <div className="lg:col-span-8 bg-slate-950 border border-slate-800 rounded-xl p-5 sm:p-6 flex flex-col gap-5 min-h-[70vh]" id="manual-working-pane">
        
        {/* Render Header */}
        {(() => {
          const currentSec = MANUAL_SECTIONS.find(s => s.id === activeSectionId);
          if (!currentSec) return null;
          return (
            <div className="border-b border-slate-850 pb-4 flex justify-between items-start gap-3">
              <div>
                <div className="flex items-center gap-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
                  <span>Capítulo {currentSec.num.toString().padStart(2, '0')}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                  <span className="font-mono text-[9px] text-slate-400">{currentSec.category.toUpperCase()}</span>
                </div>
                <h2 className="text-white text-base sm:text-lg font-extrabold tracking-tight">
                  {currentSec.title}
                </h2>
              </div>
              <span className="text-[10px] font-mono p-1 px-2.5 bg-slate-900 border border-slate-800 rounded-full text-slate-400 font-bold uppercase shrink-0">
                PROYECTO ACTIVO IND
              </span>
            </div>
          );
        })()}

        {/* WORKBOOK INTERACTIVE PANELS FOR EACH 24 SECTIONS */}
        <div className="flex-1 overflow-y-auto" id="active-content-section-pane">
          
          {/* ========================================================
              01 PRESENTACION
          ======================================================== */}
          {activeSectionId === '1_preset' && (
            <div className="flex flex-col gap-4 animate-fadeIn">
              <p className="text-xs text-slate-300 leading-relaxed">
                Configure la presentación estructural oficial de la obra. Modifique los datos básicos del proyecto que se propagarán en los reportes técnicos y en el gemelo digital en tiempo real.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-850 flex flex-col gap-3">
                  <div>
                    <label className="text-xs text-gray-400 block mb-1 font-semibold">Nombre del Proyecto:</label>
                    <input 
                      type="text" 
                      value={projName}
                      onChange={(e) => setProjName(e.target.value)}
                      className="bg-slate-950 border border-slate-800 text-white rounded p-1.5 text-xs w-full focus:outline-none focus:border-indigo-500 font-medium"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-gray-400 block mb-1 font-semibold">Ubicación de la Obra:</label>
                    <input 
                      type="text" 
                      value={projLoc}
                      onChange={(e) => setProjLoc(e.target.value)}
                      className="bg-slate-950 border border-slate-800 text-white rounded p-1.5 text-xs w-full focus:outline-none focus:border-indigo-500 font-medium"
                    />
                  </div>
                </div>

                <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-850 flex flex-col justify-between gap-3">
                  <div>
                    <label className="text-xs text-gray-400 block mb-1 font-semibold">Descripción General de Construcción:</label>
                    <textarea 
                      rows={4}
                      value={projDesc}
                      onChange={(e) => setProjDesc(e.target.value)}
                      className="bg-slate-950 border border-slate-800 text-white rounded p-1.5 text-xs w-full focus:outline-none focus:border-indigo-500 font-medium resize-none"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-indigo-950/20 border border-indigo-900/30 rounded-xl p-4 flex gap-3 mt-2">
                <Info className="w-5 h-5 text-indigo-400 shrink-0" />
                <div className="text-xs text-slate-300 leading-normal">
                  <strong>Estado del Lote:</strong> Terreno nivelado, pilas profundas fundidas en un 100%, cimentación monolítica liberada con pórticos de descarga y sismo-resistencia de disipación intermedia (DMI). Las losas tipo se programan desde el nivel 1 al 19.
                </div>
              </div>
            </div>
          )}


          {/* ========================================================
              02 INVENTARIO DE PLANOS
          ======================================================== */}
          {activeSectionId === '2_invent' && (
            <div className="flex flex-col gap-4 animate-fadeIn">
              <p className="text-xs text-slate-300 leading-relaxed">
                Este inventario representa la cartografía geométrica regulada de la obra. Monitoree qué especificaciones cuentan con la respectiva estampa digital de aprobación arquitectónica o estructural.
              </p>

              <div className="bg-slate-900 rounded-xl border border-slate-800 overflow-hidden mt-1">
                <div className="p-3 bg-slate-950 border-b border-slate-850 flex justify-between items-center">
                  <span className="text-[10px] font-bold text-gray-400 font-mono">LISTA DE DISEÑO & DETALLES</span>
                  <button 
                    onClick={() => {
                      const newCode = `EST-PL-0${blueprintsInvent.length + 1}`;
                      setBlueprintsInvent([
                        ...blueprintsInvent,
                        { code: newCode, name: 'Detalle de Juntas de Expansión Estructural', type: 'Plano', status: 'En Revisión', rev: 'A', missingDetails: 'Pendiente revisión de cargas en pórtico extremo' }
                      ]);
                    }}
                    className="bg-indigo-500 hover:bg-indigo-600 text-white font-bold text-[10px] p-1 px-2.5 rounded transition cursor-pointer"
                  >
                    + Registrar Plano
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs text-slate-300">
                    <thead className="bg-[#0f172a] text-[10px] font-mono tracking-wider text-slate-400 uppercase border-b border-slate-850">
                      <tr>
                        <th className="p-3">Código</th>
                        <th className="p-3">Especificación o Plano</th>
                        <th className="p-3 text-center">Revisión</th>
                        <th className="p-3">Estado actual</th>
                        <th className="p-3">Inquietudes / Faltantes</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-850">
                      {blueprintsInvent.map((bp, idx) => (
                        <tr key={bp.code} className="hover:bg-slate-900/50 transition">
                          <td className="p-3 font-mono text-[#3b82f6] font-bold">{bp.code}</td>
                          <td className="p-3 font-medium text-white">{bp.name}</td>
                          <td className="p-3 text-center font-bold font-mono text-amber-500">{bp.rev}</td>
                          <td className="p-3">
                            <span 
                              onClick={() => {
                                const copy = [...blueprintsInvent];
                                copy[idx].status = copy[idx].status === 'Aprobado' ? 'En Revisión' : copy[idx].status === 'En Revisión' ? 'Pendiente' : 'Aprobado';
                                setBlueprintsInvent(copy);
                              }}
                              className={`p-1 px-2 rounded font-bold text-[9px] uppercase cursor-pointer transition select-none
                                ${bp.status === 'Aprobado' ? 'bg-[#10b981]/15 text-[#10b981] border border-[#10b981]/25' : 
                                  bp.status === 'En Revisión' ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20' : 
                                  'bg-[#ef4444]/15 text-[#ef4444] border border-[#ef4444]/25'
                                }
                              `}
                            >
                              {bp.status}
                            </span>
                          </td>
                          <td className="p-3 text-[11px] text-gray-400 font-mono italic">{bp.missingDetails}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}


          {/* ========================================================
              03 PROCESO CONSTRUCTIVO EN EJECUCION (EDT)
          ======================================================== */}
          {activeSectionId === '3_procon' && (
            <div className="flex flex-col gap-4 animate-fadeIn">
              <p className="text-xs text-slate-300 leading-relaxed">
                Desglose analítico de las actividades del frente. Haga clic en cualquiera de las fases para marcar el cumplimiento del hito e inspección del interventor.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-1">
                <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex flex-col gap-3">
                  <span className="text-[10px] font-bold text-gray-400 font-mono uppercase block">Secuencia Tecnológica de Obra</span>
                  
                  <div className="flex flex-col gap-2.5 maxHeight-[240px] overflow-y-auto">
                    {constructedOps.map((op, idx) => (
                      <div 
                        key={op.sub}
                        onClick={() => {
                          const copy = [...constructedOps];
                          copy[idx].done = !copy[idx].done;
                          setConstructedOps(copy);
                        }}
                        className={`p-2.5 rounded-lg border text-xs cursor-pointer select-none transition flex items-center justify-between
                          ${op.done 
                            ? 'bg-emerald-500/5 border-emerald-500/30 text-emerald-300' 
                            : 'bg-slate-950 border-slate-850 hover:border-slate-800 text-slate-400'
                          }
                        `}
                      >
                        <div>
                          <span className="text-[9px] opacity-75 block font-mono">{op.act}</span>
                          <span className="font-bold">{op.sub}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-mono text-gray-500">{op.duration}</span>
                          <span className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center font-bold text-[9px]
                            ${op.done ? 'bg-emerald-500 border-transparent text-white' : 'border-slate-700'}
                          `}>
                            {op.done ? '✓' : ''}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-gray-400 font-mono uppercase block mb-2">Explicación Operativa EDT</span>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      La rotación sistemática exige que el amarre de acero empiece en paralelo al desencofrado del muro opuesto. Esto se conoce como un <strong>sistema constructivo industrializado por celdas rítmicas</strong>. Las tuberías plomadas MEP deben insertarse antes de cerrar el moldaje exterior.
                    </p>
                  </div>
                  <div className="bg-slate-950 p-2.5 rounded border border-slate-850 mt-4">
                    <span className="text-[9px] text-[#f59e0b] font-mono font-bold block">✓ ADVERTENCIA TÉCNICA</span>
                    <p className="text-[10px] text-gray-450 leading-normal mt-1">
                      No fundir sin antes realizar el sopleteado de colas de varilla y haber recibido la aprobación de niveles con teodolito de precisión.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}


          {/* ========================================================
              04 FICHAS TECNICAS DE PRODUCTO
          ======================================================== */}
          {activeSectionId === '4_fitecm' && (
            <div className="flex flex-col gap-4 animate-fadeIn">
              <p className="text-xs text-slate-300 leading-relaxed">
                Ajuste la dosificación de obra y materiales estándar para el diseño del concreto y las varillas de amarre típicas.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-1">
                {/* Concreto Calc */}
                <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex flex-col gap-3">
                  <span className="text-[10px] font-bold text-emerald-400 font-mono uppercase block">Dosificación de Concreto Fluido</span>
                  
                  <div>
                    <label className="text-xs text-slate-350 block mb-1">Resistencia Requerida (f'c en MPa):</label>
                    <select 
                      value={targetStrength}
                      onChange={(e) => setTargetStrength(parseInt(e.target.value))}
                      className="bg-slate-950 border border-slate-800 text-white rounded p-1.5 text-xs w-full focus:outline-none"
                    >
                      <option value="21">21 MPa (3000 PSI) - Muros Especiales</option>
                      <option value="28">28 MPa (4000 PSI) - Cimentación / Núcleos</option>
                      <option value="35">35 MPa (5000 PSI) - Vigas Voladizo Tipo</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs text-slate-350 block mb-1">Relación Agua/Cemento de diseño:</label>
                    <input 
                      type="number" 
                      step="0.01"
                      min="0.38"
                      max="0.55"
                      value={waterCementRatio}
                      onChange={(e) => setWaterCementRatio(parseFloat(e.target.value))}
                      className="bg-slate-950 border border-slate-800 text-white rounded p-1.5 text-xs w-full focus:outline-none focus:border-indigo-505 font-mono"
                    />
                  </div>

                  <div className="bg-slate-950 p-2.5 border border-slate-850 rounded">
                    <span className="text-[9.5px] text-gray-500 block uppercase font-mono">Dosificación Simulada por m³:</span>
                    <div className="grid grid-cols-4 gap-1 mt-1 text-center font-mono text-[10.5px]">
                      <div>
                        <span className="text-[9px] text-gray-400 block">Cemento</span>
                        <strong className="text-white">350 kg</strong>
                      </div>
                      <div>
                        <span className="text-[9px] text-gray-400 block">Arena</span>
                        <strong className="text-white">840 kg</strong>
                      </div>
                      <div>
                        <span className="text-[9px] text-gray-400 block">Grava</span>
                        <strong className="text-white">960 kg</strong>
                      </div>
                      <div>
                        <span className="text-[9px] text-gray-400 block">Agua</span>
                        <strong className="text-white">{Math.round(350 * waterCementRatio)} Lts</strong>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Acero Specs */}
                <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex flex-col justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-bold text-blue-400 font-mono uppercase block mb-2">Acero Corrugado de Alta Resistencia</span>
                    <ul className="text-xs text-slate-300 flex flex-col gap-2 font-sans">
                      <li>• <strong>Fluencia Mínima:</strong> fy = 4200 kg/cm² (Estructural Grado 60)</li>
                      <li>• <strong>Norma Técnica:</strong> NTC 2289 (Cumplimiento de sismorresistencia NSR-10)</li>
                      <li>• <strong>Amarre Requerido:</strong> Alambre recocido calibre 18 doble torsión.</li>
                    </ul>
                  </div>

                  <div className="p-3 bg-slate-950 border border-slate-850 rounded text-xs leading-normal">
                    <span className="font-bold text-white block text-[10.5px]">Aditivos Seleccionados:</span>
                    <p className="text-gray-400 mt-1 font-mono text-[10px]">{aditivoType}</p>
                    <span className="text-[9px] text-[#3b82f6] hover:underline cursor-pointer block mt-1" onClick={() => setAditivoType('Retardante Especial Sika-Tard')}>
                      Alternar por aditivo retardante térmico de verano
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}


          {/* ========================================================
              05 FORMATOS DE VERIFICACION (ITP)
          ======================================================== */}
          {activeSectionId === '5_formver' && (
            <div className="flex flex-col gap-4 animate-fadeIn">
              <p className="text-xs text-slate-300 leading-relaxed">
                Plan de Inspección y Ensayos (ITP). El residente de interventoría o encargado debe chequear cada operación antes de firmar digitalmente la autorización de bombeo de concreto.
              </p>

              <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex flex-col gap-3 mt-1">
                <span className="text-[10px] font-bold text-gray-400 font-mono uppercase block">Formato SIG-QA-T05: Liberación de Muros</span>
                
                <div className="grid grid-cols-1 gap-2">
                  {itpChecks.map((itp, idx) => (
                    <div 
                      key={itp.id}
                      onClick={() => {
                        const copy = [...itpChecks];
                        copy[idx].status = !copy[idx].status;
                        setItpChecks(copy);
                      }}
                      className="p-2.5 rounded border border-slate-850 bg-slate-950 hover:bg-slate-900/60 transition cursor-pointer select-none flex items-center justify-between"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className={`w-4 h-4 rounded border flex items-center justify-center font-bold text-[9px]
                          ${itp.status ? 'bg-indigo-500 border-transparent text-white' : 'border-slate-800'}
                        `}>
                          {itp.status ? '✓' : ''}
                        </span>
                        <span className={`text-[11.5px] ${itp.status ? 'text-slate-200 line-through opacity-85' : 'text-slate-300'}`}>
                          {bpLabel(idx + 1)}. {itp.check}
                        </span>
                      </div>
                      <span className="text-[9px] text-gray-500 font-mono">{itp.inspector}</span>
                    </div>
                  ))}
                </div>

                <div className="flex justify-end pt-2 border-t border-slate-850">
                  <button 
                    onClick={() => {
                      const allChecked = itpChecks.every(c => c.status);
                      if (allChecked) {
                        alert(`¡TODO VALIDADO! Acta de liberación para el Piso ${selectedFloor} enviada exitosamente al interventor principal.`);
                      } else {
                        alert('Por favor realice la verificación de todos los elementos antes de procesar el vaciado.');
                      }
                    }}
                    className="bg-indigo-500 hover:bg-indigo-600 text-white font-bold text-xs p-2 px-4 rounded-lg cursor-pointer transition"
                  >
                    Confirmar Autorización de Fundición
                  </button>
                </div>
              </div>
            </div>
          )}


          {/* ========================================================
              06 SECTORIZACION Y NOMENCLATURA
          ======================================================== */}
          {activeSectionId === '6_sectnom' && (
            <div className="flex flex-col gap-4 animate-fadeIn">
              <p className="text-xs text-slate-300 leading-relaxed">
                Nomenclatura física del proyecto para ordenar el despacho de grúa y modulación de formaletas. El área de vaciado se divide para regular el flujo continuo diario.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-1">
                <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-gray-400 font-mono uppercase block mb-3">Sectores Planificados</span>
                    
                    <div className="flex flex-col gap-2">
                      <button 
                        onClick={() => setSelectedPlantaSector('N1')}
                        className={`p-2.5 rounded-lg border text-left text-xs transition cursor-pointer
                          ${selectedPlantaSector === 'N1' ? 'bg-indigo-500/10 border-indigo-500 text-white' : 'bg-slate-950 border-slate-850 text-slate-450 hover:text-white'}
                        `}
                      >
                        <strong>Sector N1 (Apartamentos Norte 11-15)</strong>
                        <span className="text-[10px] text-gray-400 block">Área de encofrado: 185m² • Concreto: 22m³</span>
                      </button>

                      <button 
                        onClick={() => setSelectedPlantaSector('N2')}
                        className={`p-2.5 rounded-lg border text-left text-xs transition cursor-pointer
                          ${selectedPlantaSector === 'N2' ? 'bg-indigo-500/10 border-indigo-500 text-white' : 'bg-slate-950 border-slate-850 text-slate-450 hover:text-white'}
                        `}
                      >
                        <strong>Sector N2 (Apartamentos Norte 16-20)</strong>
                        <span className="text-[10px] text-gray-400 block">Área de encofrado: 195m² • Concreto: 24m³</span>
                      </button>

                      <button 
                        onClick={() => setSelectedPlantaSector('S1')}
                        className={`p-2.5 rounded-lg border text-left text-xs transition cursor-pointer
                          ${selectedPlantaSector === 'S1' ? 'bg-indigo-500/10 border-indigo-500 text-white' : 'bg-slate-950 border-slate-850 text-slate-450 hover:text-white'}
                        `}
                      >
                        <strong>Sector S1 / Núcleo Central de Ascensores</strong>
                        <span className="text-[10px] text-gray-400 block">Área de encofrado: 120m² • Concreto: 18m³</span>
                      </button>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex flex-col justify-between text-xs">
                  <div>
                    <span className="text-[10px] font-bold text-gray-400 font-mono uppercase block mb-2">Manual de Marcas</span>
                    <p className="text-slate-300 leading-normal mb-3">
                      Cada formaleta modular que pertenece a un apartamento específico lleva una estampa física:
                    </p>
                    <ul className="text-gray-400 flex flex-col gap-2 font-mono text-[11px]">
                      <li><strong className="text-white">MN-XX:</strong> Placa Muro Norte, Apartamento Tipo X</li>
                      <li><strong className="text-white">MS-YY:</strong> Placa Muro Sur, Apartamento Tipo Y</li>
                      <li><strong className="text-white">CORE-AA:</strong> Paneles telescópicos para cubo de elevadores.</li>
                    </ul>
                  </div>

                  <div className="p-2 bg-slate-950 rounded border border-slate-850 text-[10px] text-[#f59e0b]">
                    <strong>Nota:</strong> Nunca mezcle paneles de zonas residenciales con el núcleo central pues los ángulos modulares difieren en 3 milímetros sismorresistentes.
                  </div>
                </div>
              </div>
            </div>
          )}


          {/* ========================================================
              07 CANTIDADES DE OBRA Y EXCEL INTEGRATION
          ======================================================== */}
          {activeSectionId === '7_cantobr' && (
            <div className="flex flex-col gap-4 animate-fadeIn">
              <p className="text-xs text-slate-300 leading-relaxed">
                Asignación de cantidades de obra derivadas de la cubicación matemática. Modifique los coeficientes de área del Piso {selectedFloor} para simular el cambio automático en la planilla interactiva.
              </p>

              <div className="bg-slate-900 rounded-xl border border-slate-800 p-3 mt-1">
                <div className="flex justify-between items-center pb-2 border-b border-slate-850 mb-3">
                  <span className="text-[10px] font-bold text-[#10b981] font-mono">PLANILLA DE PRESUPUESTO INTERACTIVO COLOMBIA</span>
                  <button 
                    onClick={handleAddNewQtyItem}
                    className="bg-[#10b981] hover:bg-[#10b981]/80 text-white font-bold text-[10px] p-1 px-3 rounded transition cursor-pointer"
                  >
                    + Agregar Item Excel
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left text-slate-350">
                    <thead className="bg-[#0f172a] text-[9.5px] text-gray-400 font-mono tracking-wider border-b border-slate-800 uppercase">
                      <tr>
                        <th className="p-2">Item</th>
                        <th className="p-2">Actividad / Descripción</th>
                        <th className="p-2 text-center">Unidad</th>
                        <th className="p-2 text-right">Razón unitaria</th>
                        <th className="p-2 text-right">Cantidad de obra</th>
                        <th className="p-2">Fórmula Lógica de Memoria</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-850">
                      {qtyItems.map((qi) => (
                        <tr key={qi.item} className="hover:bg-slate-950 transition">
                          <td className="p-2 font-mono text-[#10b981] font-bold">{qi.item}</td>
                          <td className="p-2 font-semibold text-white">{qi.name}</td>
                          <td className="p-2 text-center text-gray-400 font-mono">{qi.unit}</td>
                          <td className="p-2 text-right font-mono text-gray-500">{qi.areaFactor.toFixed(3)}</td>
                          <td className="p-2 text-right font-mono text-white font-bold">{Math.round(qi.areaFactor * qi.count)}</td>
                          <td className="p-2 text-[10.5px] italic text-[#f59e0b] font-mono">{qi.formulaText}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="flex justify-end gap-2 mt-3 pt-3 border-t border-slate-850 text-[10px]">
                  <button 
                    onClick={() => {
                      const csvContent = qtyItems.map(qi => `${qi.item},"${qi.name}",${qi.unit},${qi.areaFactor * qi.count}`).join('\n');
                      navigator.clipboard.writeText(csvContent);
                      alert('¡Copiado al portapapeles en formato CSV compatible con Microsoft Excel!');
                    }}
                    className="bg-slate-800 hover:bg-slate-750 text-white font-bold p-1 md:p-2 rounded flex items-center gap-1 cursor-pointer transition"
                  >
                    <Download className="w-3.5 h-3.5" /> Copiar para Excel (CSV)
                  </button>
                </div>
              </div>
            </div>
          )}


          {/* ========================================================
              08 DESPIECE DE REFUERZO ESTIPO
          ======================================================== */}
          {activeSectionId === '8_despfcv' && (
            <div className="flex flex-col gap-4 animate-fadeIn">
              <p className="text-xs text-slate-300 leading-relaxed">
                Diseño analítico e izaje de canastas sismorresistentes. Edite las varillas nominales de las columnas de soporte y calcule el espaciamiento sismorresistente.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-1">
                <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-gray-400 font-mono uppercase block mb-3">Detalle de Vigas y Refuerzo</span>
                    
                    <div className="flex flex-col gap-3">
                      <div>
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-slate-300">Cantidad Varillas Longitud Muro / Col:</span>
                          <span className="font-bold text-indigo-400 font-mono">{columnSteelCount} N° 4 (1/2")</span>
                        </div>
                        <input 
                          type="range"
                          min="4"
                          max="12"
                          step="2"
                          value={columnSteelCount}
                          onChange={(e) => setColumnSteelCount(parseInt(e.target.value))}
                          className="w-full accent-indigo-505 cursor-pointer"
                        />
                      </div>

                      <div>
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-slate-300">Espaciamiento de Estribos en Zona Confinada:</span>
                          <span className="font-bold text-indigo-400 font-mono">{stirrupSpacing} cm</span>
                        </div>
                        <input 
                          type="range"
                          min="5"
                          max="20"
                          step="2.5"
                          value={stirrupSpacing}
                          onChange={(e) => setStirrupSpacing(parseFloat(e.target.value))}
                          className="w-full accent-indigo-505 cursor-pointer"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="p-2.5 bg-slate-950 border border-slate-850 rounded text-[10px] text-gray-450 mt-4 leading-normal">
                    <strong>Código NSR-10:</strong> En zona confinada el espaciamiento máximo debe cumplir con d/4 u 8 veces el diámetro de la varilla longitudinal (máximo {Math.min(10, stirrupSpacing)}cm para este diseño).
                  </div>
                </div>

                {/* Graphical rendering */}
                <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-gray-400 font-mono uppercase block mb-2">Plano Gráfico de Detalle de Refuerzo</span>
                    
                    <div className="bg-slate-950 p-3 rounded-lg flex justify-center border border-slate-850">
                      <svg viewBox="0 0 200 150" className="w-full max-w-[210px] h-auto">
                        {/* Concrete outline */}
                        <rect x="50" y="10" width="100" height="130" fill="none" stroke="#64748b" strokeWidth="2" strokeDasharray="2" />
                        
                        {/* Main Longitudinal Bars */}
                        {Array.from({ length: columnSteelCount / 2 }).map((_, i) => (
                          <g key={i}>
                            <line x1={58 + i * (84 / (columnSteelCount / 2 - 1 || 1))} y1="5" x2={58 + i * (84 / (columnSteelCount / 2 - 1 || 1))} y2="145" stroke="#ef4444" strokeWidth="3.5" />
                          </g>
                        ))}

                        {/* Stirrups loops */}
                        {Array.from({ length: 6 }).map((_, i) => (
                          <rect key={i} x="54" y={20 + i * 20} width="92" height="4" fill="#3b82f6" opacity="0.85" />
                        ))}
                      </svg>
                    </div>
                  </div>
                  <span className="text-center font-mono text-[9px] text-slate-400 block mt-2">Plano de armado tipo: Canasta longitudinal sismorresistente</span>
                </div>
              </div>
            </div>
          )}


          {/* ========================================================
              09 DESPIECES DE LOSAS
          ======================================================== */}
          {activeSectionId === '09_desplos' || activeSectionId === '9_desplos' && (
            <div className="flex flex-col gap-4 animate-fadeIn">
              <p className="text-xs text-slate-300 leading-relaxed">
                Especificaciones de armado y refuerzo de las losas. Modifique el espesor del vaciado para verificar el pandeo por flexión elástica.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-1">
                <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-gray-400 font-mono uppercase block mb-3">Parámetros de Losa Maciza</span>
                    
                    <div className="flex flex-col gap-3">
                      <div>
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-slate-355">Espesor de Placa:</span>
                          <span className="font-bold text-[#f59e0b] font-mono">{losaThickness} cm</span>
                        </div>
                        <input 
                          type="range"
                          min="10"
                          max="20"
                          step="1"
                          value={losaThickness}
                          onChange={(e) => setLosaThickness(parseInt(e.target.value))}
                          className="w-full accent-amber-500 cursor-pointer"
                        />
                      </div>

                      <div>
                        <label className="text-xs text-slate-350 block mb-1">Malla de Refuerzo de Temperatura:</label>
                        <select 
                          value={meshSize}
                          onChange={(e) => setMeshSize(e.target.value)}
                          className="bg-slate-950 border border-slate-800 text-white rounded p-1.5 text-xs w-full focus:outline-none"
                        >
                          <option value="Malla Electro soldada Q-228">Malla Electro soldada Q-228 (Varilla de 6mm @ 15cm)</option>
                          <option value="Malla Electro soldada Q-188">Malla Electro soldada Q-188 (Varilla de 5.5mm @ 15cm)</option>
                          <option value="Malla de Varillas de 3/8 hechas en campo">Varillas Corrugadas de 3/8" amarradas a 20cm</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="p-2 bg-slate-950 rounded border border-slate-850 text-[10px] text-gray-500 leading-normal">
                    <strong>Cálculo de Transmisión Deflexión:</strong> Para un espesor de {losaThickness}cm, la luz máxima permitida sin viguetas auxiliares es de 4.2 metros.
                  </div>
                </div>

                <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex flex-col justify-between text-xs text-slate-300">
                  <div>
                    <span className="text-[10px] font-bold text-gray-400 font-mono uppercase block mb-2">Detalles sismorresistentes</span>
                    <ul className="flex flex-col gap-2.5">
                      <li>• <strong>Recubrimiento mínimo inferior:</strong> 2.0 cm con distanciadores plásticos de estrella.</li>
                      <li>• <strong>Ganchos en extremos:</strong> 15 cm a 90° obligatorios en vigas de borde de losa.</li>
                      <li>• <strong>Pases MEP:</strong> Máximo de 2 pulgadas continuas en la franja media de la losa para proteger flexión.</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}


          {/* ========================================================
              10 DEFINICION DE TENORES POR ACTIVIDAD
          ======================================================== */}
          {activeSectionId === '10_tenores' && (
            <div className="flex flex-col gap-4 animate-fadeIn">
              <p className="text-xs text-slate-300 leading-relaxed">
                Cálculo de tenores (densidad de insumos por metro cuadrado construido). Compare sus tenores reales con los ratios indicativos de eficiencia del gremio en Colombia.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-1">
                <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-gray-400 font-mono uppercase block mb-2">Consumo Real Ajustado</span>
                    
                    <div className="flex flex-col gap-4 mt-1">
                      <div>
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-slate-350">Tenor promedio de Concreto / área:</span>
                          <span className="font-bold text-emerald-400 font-mono">{(concreteTenor * 100).toFixed(1)} Lts / m²</span>
                        </div>
                        <input 
                          type="range"
                          min="0.10"
                          max="0.25"
                          step="0.01"
                          value={concreteTenor}
                          onChange={(e) => setConcreteTenor(parseFloat(e.target.value))}
                          className="w-full accent-emerald-505 cursor-pointer"
                        />
                      </div>

                      <div>
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-slate-350">Tenor promedio de Acero / área:</span>
                          <span className="font-bold text-[#3b82f6] font-mono">{steelTenor} kg / m²</span>
                        </div>
                        <input 
                          type="range"
                          min="12"
                          max="28"
                          step="0.5"
                          value={steelTenor}
                          onChange={(e) => setSteelTenor(parseFloat(e.target.value))}
                          className="w-full accent-[#3b82f6] cursor-pointer"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-gray-400 font-mono uppercase block mb-2">Diagnóstico de Coeficientes</span>
                    
                    <div className="p-3 bg-slate-950 border border-slate-850 rounded text-xs leading-normal flex flex-col gap-2 mt-1">
                      <div className="flex justify-between">
                        <span className="text-gray-400">Eficiencia Concreto:</span>
                        <span className={`font-bold ${concreteTenor < 0.18 ? 'text-emerald-400' : 'text-amber-500'}`}>
                          {concreteTenor < 0.18 ? 'Consumo Óptimo Slender' : 'Por encima de promedio'}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Eficiencia Acero:</span>
                        <span className={`font-bold ${steelTenor < 20 ? 'text-emerald-400' : 'text-amber-500'}`}>
                          {steelTenor < 20 ? 'Estructuración Liviana' : 'Densidad Estructural Sólida'}
                        </span>
                      </div>
                    </div>
                  </div>
                  <span className="text-[10px] text-gray-500 leading-normal mt-3">
                    *Ratios estándar en Colombia para construcción de concreto industrializado: 15-22 kg/m² de acero y de 0.14 a 0.18 m³/m² de concreto fluido.
                  </span>
                </div>
              </div>
            </div>
          )}


          {/* ========================================================
              11 DEFINICION DE RENDIMIENTOS DE EJECUCION
          ======================================================== */}
          {activeSectionId === '11_rendimi' && (
            <div className="flex flex-col gap-4 animate-fadeIn">
              <p className="text-xs text-slate-300 leading-relaxed">
                Establezca el tamaño de las cuadrillas del contratista principal y simule el rendimiento de armado, colocación y encofrado por jornada de 8 horas húmedas.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-1">
                <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex flex-col gap-3">
                  <span className="text-[10px] font-bold text-gray-400 font-mono uppercase block">Personal Contratado de Campo</span>
                  
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-350">Fierreros (Colocación de Refuerzo):</span>
                      <span className="font-bold text-indigo-400 font-mono">{crewSizeSteel} Oficiales + Ayudantes</span>
                    </div>
                    <input 
                      type="range"
                      min="2"
                      max="12"
                      step="1"
                      value={crewSizeSteel}
                      onChange={(e) => setCrewSizeSteel(parseInt(e.target.value))}
                      className="w-full accent-indigo-505 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-350">Encofradores (Rotación de Termos):</span>
                      <span className="font-bold text-indigo-400 font-mono">{crewSizeForm} Oficiales Carpinteros</span>
                    </div>
                    <input 
                      type="range"
                      min="4"
                      max="16"
                      step="1"
                      value={crewSizeForm}
                      onChange={(e) => setCrewSizeForm(parseInt(e.target.value))}
                      className="w-full accent-indigo-505 cursor-pointer"
                    />
                  </div>
                </div>

                <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-gray-400 font-mono uppercase block mb-1">Rendimiento Estimado por Turno</span>
                    
                    <div className="p-3 bg-slate-950 border border-slate-850 rounded text-xs mt-2 flex flex-col gap-2 font-mono">
                      <div className="flex justify-between">
                        <span className="text-gray-450">Rendimiento Diario Acero:</span>
                        <strong className="text-white">{crewSizeSteel * 220} kg/día</strong>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-450">Rendimiento Encofrado:</span>
                        <strong className="text-white">{crewSizeForm * 35} m²/día</strong>
                      </div>
                      <div className="flex justify-between border-t border-slate-800 pt-1.5 mt-1.5 text-[#10b981]">
                        <span>Capacidad Total de Avance:</span>
                        <strong>Apto para ciclo de 3 días</strong>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}


          {/* ========================================================
              12 PROGRAMA DE SUMINISTROS
          ======================================================== */}
          {activeSectionId === '12_progsum' && (
            <div className="flex flex-col gap-4 animate-fadeIn">
              <p className="text-xs text-slate-300 leading-relaxed">
                Planificación rítmica de suministros. Estime el número de bolsas de cemento por nivel para calcular la llegada oportuna de mixers y camiones de carga.
              </p>

              <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex flex-col gap-3 mt-1 text-center sm:text-left">
                <span className="text-[10px] font-bold text-indigo-400 font-mono uppercase block text-left">Orden Mensual de Pedidos Directos</span>
                
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-slate-950 p-3 rounded-lg border border-slate-850">
                  <div className="flex-1">
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-350">Bolsas de Cemento Tipo I Requeridas:</span>
                      <strong className="text-white font-mono">{cementBagsRequired} Bolsas (50kg)</strong>
                    </div>
                    <input 
                      type="range"
                      min="150"
                      max="600"
                      step="25"
                      value={cementBagsRequired}
                      onChange={(e) => setCementBagsRequired(parseInt(e.target.value))}
                      className="w-full accent-indigo-505 cursor-pointer"
                    />
                  </div>
                  <div className="bg-slate-900 border border-slate-800 p-3 rounded font-mono text-center shrink-0 min-w-[120px]">
                    <span className="text-[9px] text-gray-500 block">PESO TOTAL</span>
                    <strong className="text-white text-base">{(cementBagsRequired * 0.05).toFixed(1)} Ton</strong>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mt-2 text-xs">
                  <div className="p-2.5 bg-slate-950 rounded border border-slate-850 text-center">
                    <span className="text-[9px] text-gray-500 block uppercase">Logística Camión</span>
                    <strong className="text-white block mt-1">{Math.ceil((cementBagsRequired * 50) / 8000)} Camiones de 8T</strong>
                  </div>
                  <div className="p-2.5 bg-slate-950 rounded border border-slate-850 text-center">
                    <span className="text-[9px] text-gray-500 block uppercase">Tiempo del Silo</span>
                    <strong className="text-white block mt-1">4.5 Días hábiles</strong>
                  </div>
                  <div className="p-2.5 bg-slate-950 rounded border border-slate-850 text-center">
                    <span className="text-[9px] text-gray-500 block uppercase">Margen de Stock</span>
                    <strong className="text-emerald-400 block mt-1">8% (Mermas)</strong>
                  </div>
                </div>
              </div>
            </div>
          )}


          {/* ========================================================
              13 OBRAS PROVISIONALES Y ACCESOS
          ======================================================== */}
          {activeSectionId === '13_obrprov' && (
            <div className="flex flex-col gap-4 animate-fadeIn">
              <p className="text-xs text-slate-300 leading-relaxed">
                Localización estratégica de campamentos de obra, comedores del contratista, silos de cemento y los accesos diferenciados para vehículos pesados y personal de cuadrillas.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-1">
                <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex flex-col justify-between text-xs">
                  <div>
                    <span className="text-[10px] font-bold text-gray-400 font-mono uppercase block mb-3">Distribución de Campamento Provisional</span>
                    <ul className="flex flex-col gap-2 text-slate-300">
                      <li>• <strong>Oficina de Interventoría:</strong> Ubicada a 25m del radio de giro máximo de la grúa por seguridad.</li>
                      <li>• <strong>Almacén Técnico de Herramientas:</strong> Contenedor de 40 pies cerrado con seguridad de chapa doble.</li>
                      <li>• <strong>Comedor para personal:</strong> Capacidad para 60 obreros simultáneos con baño portátil independiente.</li>
                    </ul>
                  </div>
                </div>

                <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex flex-col justify-between text-xs">
                  <div>
                    <span className="text-[10px] font-bold text-gray-400 font-mono uppercase block mb-2">Accesos y Rutas de Despacho</span>
                    <p className="text-gray-400 leading-normal mb-3">
                      Se ha implementado un sistema vial de sentido único de 4 metros de calzada:
                    </p>
                    <ul className="text-gray-300 flex flex-col gap-1.5 font-mono text-[11px]">
                      <li>• <strong>Entrada Peatonal:</strong> Portería Norte con lector de huella dactilar ARL Seguro.</li>
                      <li>• <strong>Entrada Vehicular Pesada:</strong> Portón de doble hoja metálico de 5.5m con piso de afirmado de triturado de río para evitar lodos.</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}


          {/* ========================================================
              14 DEFINICION DE FORMALETAS Y ROTACIONES
          ======================================================== */}
          {activeSectionId === '14_defform' && (
            <div className="flex flex-col gap-4 animate-fadeIn">
              <p className="text-xs text-slate-300 leading-relaxed">
                Establezca la marca de encofrado y el stock completo en obra para calcular la tasa técnica de depreciación y desgaste por vaciado rítmico.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-1">
                <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex flex-col gap-3">
                  <span className="text-[10px] font-bold text-gray-400 font-mono uppercase block">Inventario de Encofrados</span>
                  
                  <div>
                    <label className="text-xs text-slate-350 block mb-1">Marca Proveedora de Formaleta:</label>
                    <input 
                      type="text" 
                      value={formBrand}
                      onChange={(e) => setFormBrand(e.target.value)}
                      className="bg-slate-950 border border-slate-800 text-white rounded p-1.5 text-xs w-full focus:outline-none"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-350">Área total en stock de obra:</span>
                      <strong className="text-white font-mono">{formAreaInInventory} m²</strong>
                    </div>
                    <input 
                      type="range"
                      min="200"
                      max="800"
                      step="50"
                      value={formAreaInInventory}
                      onChange={(e) => setFormAreaInInventory(parseInt(e.target.value))}
                      className="w-full accent-indigo-505 cursor-pointer"
                    />
                  </div>
                </div>

                <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex flex-col justify-between text-xs text-slate-300">
                  <div>
                    <span className="text-[10px] font-bold text-gray-400 font-mono uppercase block mb-1">Rotación Programada</span>
                    <p className="leading-relaxed mt-1 font-sans">
                      Para la formaleta de aluminio <strong>{formBrand}</strong> se tiene calculada una rotación de un departamento completo cada 24 horas y desencofrado parcial a las 12 horas si la resistencia f'c supera el 70% de diseño preliminar.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}


          {/* ========================================================
              15 DISEÑO DE FORMALETERIA Y PRESION
          ======================================================== */}
          {activeSectionId === '15_disform' && (
            <div className="flex flex-col gap-4 animate-fadeIn">
              <p className="text-xs text-slate-300 leading-relaxed">
                Cálculo de seguridad estructural ante la presión hidrostática del concreto autocompactante (fórmula regulada ACI-347). Ajuste las variables de empuje húmedo.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-1">
                <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex flex-col gap-3">
                  <span className="text-[10px] font-bold text-[#f59e0b] font-mono uppercase block">Parámetros de Bombeo Vertical</span>
                  
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-350">Velocidad de Llenado Muro (R):</span>
                      <strong className="text-white font-mono">{pourSpeed.toFixed(1)} m/hora</strong>
                    </div>
                    <input 
                      type="range"
                      min="1"
                      max="4"
                      step="0.5"
                      value={pourSpeed}
                      onChange={(e) => setPourSpeed(parseFloat(e.target.value))}
                      className="w-full accent-amber-500 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-350">Temperatura de la Mezcla (T):</span>
                      <strong className="text-white font-mono">{concreteTemp} °C</strong>
                    </div>
                    <input 
                      type="range"
                      min="15"
                      max="35"
                      step="1"
                      value={concreteTemp}
                      onChange={(e) => setConcreteTemp(parseInt(e.target.value))}
                      className="w-full accent-amber-500 cursor-pointer"
                    />
                  </div>
                </div>

                <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-gray-400 font-mono uppercase block mb-1">Resultados de Presión ACI-347</span>
                    
                    <div className="bg-slate-950 p-3.5 border border-slate-850 rounded text-xs leading-normal font-mono flex flex-col gap-2 mt-2">
                      <div className="flex justify-between">
                        <span className="text-gray-500">Presión Hidrostática Máxima:</span>
                        <strong className="text-amber-500 text-sm">{calcWetPressure()} kPa</strong>
                      </div>
                      <div className="flex justify-between border-t border-slate-850 pt-1.5 mt-1.5">
                        <span className="text-gray-500 font-sans">Esfuerzo Máximo Muro Corbatas:</span>
                        <strong className="text-emerald-400">{calcWetPressure() < 80 ? 'ESTABLE & SEGURO' : 'REQUERIRÁ DIAGONALES EXTRA'}</strong>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}


          {/* ========================================================
              16 EQUIPO DE TRANSPORTE VERTICAL / HORIZONTAL
          ======================================================== */}
          {activeSectionId === '16_equipos' && (
            <div className="flex flex-col gap-4 animate-fadeIn">
              <p className="text-xs text-slate-300 leading-relaxed">
                Capacidad mecánica de izaje en obra. Asegure que su grúa central cuente con la capacidad requerida en punta para la colocación de canastas de acero sismorresistente.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-1">
                <div className="bg-slate-900 p-4 rounded-xl border border-slate-850 flex flex-col gap-3">
                  <span className="text-[10px] font-bold text-sky-400 font-mono uppercase block">Rendimieto de Torre Grúa</span>
                  
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-350">Radio Máximo de Pluma Requerido:</span>
                      <strong className="text-white font-mono">{craneMaxRadius} Metros</strong>
                    </div>
                    <input 
                      type="range"
                      min="25"
                      max="60"
                      step="5"
                      value={craneMaxRadius}
                      onChange={(e) => setCraneMaxRadius(parseInt(e.target.value))}
                      className="w-full accent-sky-505 cursor-pointer"
                    />
                  </div>

                  <div className="bg-slate-950 p-2.5 rounded border border-slate-850 text-xs">
                    <span className="text-[10px] text-gray-500 block uppercase font-mono">Simulación de Carga Máxima en Punta:</span>
                    <strong className="text-white block mt-1">{(80 / (craneMaxRadius || 1)).toFixed(2)} Toneladas de Peso Útil</strong>
                  </div>
                </div>

                <div className="bg-slate-900 p-4 rounded-xl border border-slate-850 flex flex-col justify-between text-xs text-slate-300">
                  <div>
                    <span className="text-[10px] font-bold text-gray-400 font-mono uppercase block mb-2">Transporte Horizontal</span>
                    <ul className="flex flex-col gap-2 font-sans">
                      <li>• <strong>Bomba de Pluma Flotante:</strong> Alcance vertical hasta de 36m. Tubo metálico de 4.5 pulgadas.</li>
                      <li>• <strong>Coches Volquetes:</strong> Se dispone de 4 coches manuales de llanta inflable de 80 Lts para remates de concreto.</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}


          {/* ========================================================
              17 PERSONAL OPERATIVO Y HERRAMIENTA
          ======================================================== */}
          {activeSectionId === '17_personal' && (
            <div className="flex flex-col gap-4 animate-fadeIn">
              <p className="text-xs text-slate-300 leading-relaxed">
                Asignación de cuadrillas operativas en el frente estructurado. Defina el número de ayudantes para garantizar la rotación cada 3 días.
              </p>

              <div className="bg-slate-900 p-5 rounded-xl border border-slate-800 text-xs">
                <span className="text-[10px] font-bold text-gray-400 font-mono uppercase block mb-3">Organigrama de mano de obra por cuadrilla</span>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-3 bg-slate-950 rounded border border-slate-850">
                    <strong className="text-indigo-400 block mb-1">Cuadrilla de Fierreros</strong>
                    <p className="text-gray-400">1 Maestro Armador + 4 Oficiales de Figuración + 2 Ayudantes de campo.</p>
                  </div>
                  <div className="p-3 bg-slate-950 rounded border border-slate-850">
                    <strong className="text-amber-400 block mb-1">Cuadrilla de Carpinteros</strong>
                    <p className="text-gray-400">1 Maestro Encofrador + 6 Armadores de panel + 3 Limpiadores / Aceitadores.</p>
                  </div>
                  <div className="p-3 bg-slate-950 rounded border border-slate-850">
                    <strong className="text-[#10b981] block mb-1">Cuadrilla de Concreteros</strong>
                    <p className="text-gray-400">1 Operador de Bomba + 2 Oficiales vibradores + 3 Regadores de regla vibro-niveladora.</p>
                  </div>
                </div>
              </div>
            </div>
          )}


          {/* ========================================================
              18 PLANTAS DE PROCESAMIENTO
          ======================================================== */}
          {activeSectionId === '18_plantas' && (
            <div className="flex flex-col gap-4 animate-fadeIn">
              <p className="text-xs text-slate-300 leading-relaxed">
                Ubicación física de patios de figuración y planta dosificadora interna para acelerar la rotación del acero sismorresistente.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-1 text-xs text-slate-300">
                <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-gray-400 font-mono uppercase block mb-2">Patio de Figuración de Acero</span>
                    <p className="leading-relaxed">
                      Se habilita una mesa rígida de 12 metros con dobladora hidráulica de mandril para estribos y ganchos de muros. La barra corrugada se almacena sobre durmientes de madera para evitar contacto con la humedad del suelo.
                    </p>
                  </div>
                </div>

                <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-gray-400 font-mono uppercase block mb-2">Área de Limpieza de Encofrados</span>
                    <p className="leading-relaxed">
                      Zona impermeable provista de rejilla para la recolección de residuos aceitosos. El desmoldante químico se aplica mediante aspersores mecánicos de mochila de alta presión para asegurar una película homogénea y ultra delgada.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}


          {/* ========================================================
              19 FLUJOS DE MATERIAL PREVIOS A INTERRUPCIONES
          ======================================================== */}
          {activeSectionId === '19_flujomat' && (
            <div className="flex flex-col gap-4 animate-fadeIn">
              <p className="text-xs text-slate-300 leading-relaxed">
                Ruta logística que siguen las materias primas desde su llegada al portón principal de la obra hasta el vaciado del concreto fluido.
              </p>

              <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 text-xs">
                <span className="text-[10px] font-bold text-gray-400 font-mono uppercase block mb-3">Diagrama de Flujo del Acero & Concretos</span>
                <div className="flex flex-col gap-2 font-mono">
                  <div className="flex items-center gap-2 text-white"><span className="p-1 bg-[#3b82f6]/15 text-[#3b82f6] rounded">Paso 1</span> Llegada de tractomula y pesaje en báscula general.</div>
                  <div className="flex items-center gap-2 text-white"><span className="p-1 bg-[#3b82f6]/15 text-[#3b82f6] rounded">Paso 2</span> Descarga oportuna en patio de figuración sismorresistente.</div>
                  <div className="flex items-center gap-2 text-white"><span className="p-1 bg-[#3b82f6]/15 text-[#3b82f6] rounded">Paso 3</span> Armado de mallas de muros en portantes móviles del frente.</div>
                  <div className="flex items-center gap-2 text-white"><span className="p-1 bg-[#3b82f6]/15 text-[#3b82f6] rounded">Paso 4</span> Izaje con torre grúa central y anclaje al plano de nivel.</div>
                </div>
              </div>
            </div>
          )}


          {/* ========================================================
              20 PROGRAMACION DE LA EJECUCION (PROJECT)
          ======================================================== */}
          {activeSectionId === '20_project' && (
            <div className="flex flex-col gap-4 animate-fadeIn">
              <p className="text-xs text-slate-300 leading-relaxed">
                Vínculos lógicos de precedencia crítica. Estime la duración del proyecto a través de la programación tipo MS Project interactiva.
              </p>

              <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex flex-col gap-3 mt-1">
                <span className="text-[10px] font-bold text-gray-400 font-mono uppercase block">Secuencias Analíticas de Hitos Críticos</span>
                
                <div className="overflow-x-auto">
                  <div className="min-w-[480px]">
                    <div className="grid grid-cols-4 gap-2 text-[10.5px] font-bold text-slate-400 border-b border-slate-850 pb-2 mb-2 uppercase font-mono">
                      <span>Código Tarea</span>
                      <span>Nombre de Actividad</span>
                      <span>Predecesoras</span>
                      <span>Relación Lógica</span>
                    </div>
                    <div className="flex flex-col gap-2 text-xs">
                      <div className="grid grid-cols-4 gap-2 bg-slate-950 p-1.5 rounded border border-slate-900">
                        <span className="font-mono text-indigo-400 font-semibold">T-01</span>
                        <span className="text-white">Replanteo estructural</span>
                        <span className="font-mono text-gray-500">Ninguna</span>
                        <span className="text-emerald-400 font-mono">CC (Comienzo Comienzo)</span>
                      </div>
                      <div className="grid grid-cols-4 gap-2 bg-slate-950 p-1.5 rounded border border-slate-900">
                        <span className="font-mono text-indigo-400 font-semibold">T-02</span>
                        <span className="text-white">Armado de acero vertical</span>
                        <span className="font-mono text-gray-500">T-01 + 1 día</span>
                        <span className="text-emerald-400 font-mono">FC (Fin Comienzo)</span>
                      </div>
                      <div className="grid grid-cols-4 gap-2 bg-slate-950 p-1.5 rounded border border-slate-900">
                        <span className="font-mono text-indigo-400 font-semibold">T-03</span>
                        <span className="text-white">Instalación redes MEP</span>
                        <span className="font-mono text-gray-500">T-02 com.</span>
                        <span className="text-emerald-400 font-mono">Simultánea</span>
                      </div>
                      <div className="grid grid-cols-4 gap-2 bg-slate-950 p-1.5 rounded border border-slate-900">
                        <span className="font-mono text-indigo-400 font-semibold">T-04</span>
                        <span className="text-white">Cierre y Vaciado Concreto</span>
                        <span className="font-mono text-gray-500">T-03 fin</span>
                        <span className="text-[#ef4444] font-mono font-bold">Ruta Crítica obligatoria</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}


          {/* ========================================================
              21 DEFINICION DE APU Y COSTOS DIRECTOS
          ======================================================== */}
          {activeSectionId === '21_apucost' && (
            <div className="flex flex-col gap-4 animate-fadeIn">
              <p className="text-xs text-slate-300 leading-relaxed">
                Análisis de Precios Unitarios (APU). Modifique el costo unitario nacional del cemento y el acero para verificar cómo impacta el costo total estimado de mano de obra y materiales directos.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-1">
                <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex flex-col gap-3">
                  <span className="text-[10px] font-bold text-emerald-400 font-mono uppercase block">Matrices Presupuestarias Directas</span>
                  
                  <div>
                    <label className="text-xs text-slate-350 block mb-1">Precio Bolsa de Cemento Tipo I (COP):</label>
                    <input 
                      type="number" 
                      value={priceCementBag}
                      onChange={(e) => setPriceCementBag(parseInt(e.target.value))}
                      className="bg-slate-950 border border-slate-800 text-white rounded p-1.5 text-xs w-full focus:outline-none focus:border-indigo-505 font-mono"
                    />
                  </div>

                  <div>
                    <label className="text-xs text-slate-350 block mb-1">Precio por Kilogramo de Acero Grado 60 (COP):</label>
                    <input 
                      type="number" 
                      value={priceSteelKg}
                      onChange={(e) => setPriceSteelKg(parseInt(e.target.value))}
                      className="bg-slate-950 border border-slate-800 text-white rounded p-1.5 text-xs w-full focus:outline-none focus:border-indigo-505 font-mono"
                    />
                  </div>
                </div>

                <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-gray-400 font-mono uppercase block mb-1">Costo Estimado de Materiales</span>
                    
                    <div className="p-3 bg-slate-950 border border-slate-850 rounded text-xs leading-normal mt-2 flex flex-col gap-2 font-mono">
                      <div className="flex justify-between">
                        <span className="text-gray-500">Un cubo de concreto fluido:</span>
                        <strong className="text-white">${Math.round(priceCementBag * 7.5 + 45000).toLocaleString('es-CO')} COP/m³</strong>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Una tonelada de acero amarrado:</span>
                        <strong className="text-white">${Math.round(priceSteelKg * 1000 + 450000).toLocaleString('es-CO')} COP/Ton</strong>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}


          {/* ========================================================
              22 SEGURIDAD INDUSTRIAL (SST)
          ======================================================== */}
          {activeSectionId === '22_seghigi' && (
            <div className="flex flex-col gap-4 animate-fadeIn">
              <p className="text-xs text-slate-300 leading-relaxed">
                Control estricto de seguridad industrial y Salud Ocupacional (SST). Garantice que todo operario en el frente sismorresistente cumpla con los elementos protectores mínimos.
              </p>

              <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex flex-col gap-3 mt-1">
                <span className="text-[10px] font-bold text-red-400 font-mono uppercase block">Implementación de EPP Recomendados</span>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs leading-normal">
                  <div className="p-3 bg-slate-950 rounded-lg border border-slate-850 flex items-start gap-2.5">
                    <ShieldAlert className="w-5 h-5 text-[#ef4444] shrink-0" />
                    <div>
                      <strong className="text-white block font-sans">Trabajo en Alturas &gt; 1.50m</strong>
                      <span className="text-gray-400">Arnés de 4 argollas dieléctrico con línea de vida de doble terminal amarrado a pasador estructural de losa fundido.</span>
                    </div>
                  </div>

                  <div className="p-3 bg-slate-950 rounded-lg border border-slate-850 flex items-start gap-2.5">
                    <HardHat className="w-5 h-5 text-indigo-400 shrink-0" />
                    <div>
                      <strong className="text-white block font-sans">Protección Craneal y de Manos</strong>
                      <span className="text-gray-400">Casco tipo bota de 3 puntos, gafas de policarbonato con filtro UV y guantes de carnaza reforzados para figuración.</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}


          {/* ========================================================
              23 IDENTIFICACION DE PLANOS MODELADO 5D
          ======================================================== */}
          {activeSectionId === '23_plan5dm' && (
            <div className="flex flex-col gap-4 animate-fadeIn">
              <p className="text-xs text-slate-300 leading-relaxed">
                El modelado 5D integra la geometría tridimensional (3D), el tiempo de avance del cronograma (4D) y la estimación continua de caja y costos del presupuesto (5D).
              </p>

              <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 text-xs text-slate-300">
                <span className="text-[10px] font-bold text-gray-400 font-mono uppercase block mb-3">Capas de Automatización del Gemelo Digital</span>
                <p className="leading-relaxed">
                  Para este proyecto residencial, la integración 5D se ha configurado utilizando vinculación nativa Revit-Presto y visualizado dinámicamente en este panel interactivo. Un retraso en el cierre de la formaleta de la zona A recalcula automáticamente el retraso financiero en base al APU interactivo.
                </p>
              </div>
            </div>
          )}


          {/* ========================================================
              24 MODELO 5D Y RECOPILACION GENERAL
          ======================================================== */}
          {activeSectionId === '24_recopil' && (
            <div className="flex flex-col gap-4 animate-fadeIn">
              <p className="text-xs text-slate-300 leading-relaxed">
                Este manual interactivo compila todas las memorias y despieces analíticos de la estructura típicas de 19 plantas. Descargue el borrador digital preliminar para su impresión.
              </p>

              <div className="bg-[#111827] border border-slate-800 rounded-xl p-5 text-center">
                <span className="text-xs text-slate-350 block mb-2">DOCUMENTACIÓN COMPLETA PARA LICENCIA Y CONTRATACIÓN</span>
                <button 
                  onClick={() => {
                    alert('Generando borrador maestro consolidado en formato RTF / Word con las 24 secciones diligenciadas. Espere un momento.');
                  }}
                  className="bg-indigo-500 hover:bg-indigo-600 text-white font-bold text-xs p-3 px-6 rounded-xl cursor-pointer transition inline-flex items-center gap-2"
                >
                  <Download className="w-4 h-4" /> Exportar Trabajo Escrito Completo (PDF)
                </button>
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}

// Simple alphabetizer label helper 
function bpLabel(num: number): string {
  const labels = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];
  return labels[num - 1] || `${num}`;
}
