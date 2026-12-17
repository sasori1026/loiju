/**
 * APPPAL ESTRUCTURAL - TORRE 1 MONTAÑA
 * Barra Lateral Unificada de Navegación Ejecutiva
 * Ordena y da acceso al 100% de la Entrega 1 y la Entrega 2 sin omisiones.
 */

import React, { useState } from 'react';
import { 
  Building2, 
  Layers, 
  Calculator, 
  Scale, 
  Clock, 
  Truck, 
  FileSpreadsheet, 
  FlaskConical, 
  ShieldCheck, 
  Network, 
  FolderGit2, 
  Box, 
  RefreshCw, 
  ChevronLeft, 
  ChevronRight, 
  Search, 
  CheckCircle2, 
  Sparkles,
  ExternalLink,
  ChevronDown,
  Compass,
  Factory,
  Ruler,
  Users,
  Workflow,
  CalendarClock,
  DollarSign,
  HardHat,
  FileText
} from 'lucide-react';
import { useSharedData, ActiveDeliverySection } from '../context/SharedDataContext';

interface UnifiedSidebarProps {
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  onOpenSyncModal: () => void;
}

export const UnifiedSidebar: React.FC<UnifiedSidebarProps> = ({
  isCollapsed,
  onToggleCollapse,
  onOpenSyncModal
}) => {
  const { 
    seccionActiva, 
    setSeccionActiva, 
    active3DLevel, 
    setIs3DModalOpen, 
    masterSyncResult,
    isAutoSyncing,
    runMasterAutoSync
  } = useSharedData();

  const [menuFilter, setMenuFilter] = useState('');
  const [openEntrega1, setOpenEntrega1] = useState(true);
  const [openEntrega2, setOpenEntrega2] = useState(true);
  const [openEntrega3, setOpenEntrega3] = useState(true);
  const [openEntrega4, setOpenEntrega4] = useState(true);

  // Definición de ítems para Entrega 1
  const itemsEntrega1 = [
    {
      id: 'e1_planos' as ActiveDeliverySection,
      code: '1.1',
      title: 'Inventario de Planos',
      subtitle: 'Lo que hay y lo que falta · Visor',
      icon: FolderGit2,
      color: 'text-blue-400',
      activeBg: 'bg-blue-600 text-white',
      badge: 'Planimetría'
    },
    {
      id: 'e1_edt' as ActiveDeliverySection,
      code: '1.2',
      title: 'Proceso Constructivo & EDT',
      subtitle: 'Árbol WBS · Red Interactiva · Diccionario',
      icon: Network,
      color: 'text-indigo-400',
      activeBg: 'bg-indigo-600 text-white',
      badge: 'EDT / WBS'
    },
    {
      id: 'e1_fichas' as ActiveDeliverySection,
      code: '1.3',
      title: 'Fichas Técnicas Materiales',
      subtitle: 'Acero y Concreto (Cemento, Áridos, Aditivos)',
      icon: FlaskConical,
      color: 'text-emerald-400',
      activeBg: 'bg-emerald-600 text-white',
      badge: 'NSR-10'
    },
    {
      id: 'e1_controles' as ActiveDeliverySection,
      code: '1.4',
      title: 'Formatos de Verificación',
      subtitle: 'ITP, Puntos de Parada y Matriz RACI',
      icon: ShieldCheck,
      color: 'text-teal-400',
      activeBg: 'bg-teal-600 text-white',
      badge: 'QA / QC'
    }
  ];

  // Definición de ítems para Entrega 2 (2.1 a 2.5 estrictamente)
  const itemsEntrega2 = [
    {
      id: 'e2_sectorizacion' as ActiveDeliverySection,
      code: '2.1',
      title: 'Sectorización y Nomenclatura',
      subtitle: 'Frentes 1-4 · Muros M1-M15 · Losas P1-Cub',
      icon: Layers,
      color: 'text-cyan-400',
      activeBg: 'bg-cyan-600 text-white',
      badge: 'Módulo 1'
    },
    {
      id: 'e2_cantidades' as ActiveDeliverySection,
      code: '2.2',
      title: 'Cantidades & Despieces',
      subtitle: 'Excavación · Formaleta · Mallas · Visor 3D',
      icon: Calculator,
      color: 'text-blue-400',
      activeBg: 'bg-blue-600 text-white',
      badge: 'Módulo 2'
    },
    {
      id: 'e2_tenores' as ActiveDeliverySection,
      code: '2.3',
      title: 'Definición de Tenores',
      subtitle: '63.94 kg/m³ · 25.95 kg/m² · 0.406 m³/m²',
      icon: Scale,
      color: 'text-amber-400',
      activeBg: 'bg-amber-600 text-white',
      badge: 'Módulo 3'
    },
    {
      id: 'e2_rendimientos' as ActiveDeliverySection,
      code: '2.4',
      title: 'Rendimientos de Ejecución',
      subtitle: 'Formaleta, Acero Figurado, Concreto m³/h',
      icon: Clock,
      color: 'text-emerald-400',
      activeBg: 'bg-emerald-600 text-white',
      badge: 'Módulo 4'
    },
    {
      id: 'e2_suministros' as ActiveDeliverySection,
      code: '2.5',
      title: 'Programa de Suministros',
      subtitle: 'Acero 318.03 Ton, Materias Primas & Stocks',
      icon: Truck,
      color: 'text-purple-400',
      activeBg: 'bg-purple-600 text-white',
      badge: 'Módulo 5'
    }
  ];

  // Definición de ítems para Entrega 3 (Numerales 3.1 a 3.7)
  const itemsEntrega3 = [
    {
      id: 'e3_provisionales' as ActiveDeliverySection,
      code: '3.1',
      title: 'Obras Provisionales y Accesos',
      subtitle: 'Implantación 685 m² · Vehicular y Peatonal',
      icon: Compass,
      color: 'text-cyan-400',
      activeBg: 'bg-cyan-600 text-white',
      badge: '3.1 Logística'
    },
    {
      id: 'e3_formaletas' as ActiveDeliverySection,
      code: '3.2',
      title: 'Formaletas, Cantidad y Rotación',
      subtitle: '39,322 m² · Ciclo 7d · 1,966 gal',
      icon: Layers,
      color: 'text-blue-400',
      activeBg: 'bg-blue-600 text-white',
      badge: '3.2 Formaleta'
    },
    {
      id: 'e3_diseno_formaleta' as ActiveDeliverySection,
      code: '3.3',
      title: 'Diseño de Formaletería',
      subtitle: '60 kN/m² Muros · 6.5 kN/m² Losa · FS≥2.5',
      icon: Ruler,
      color: 'text-indigo-400',
      activeBg: 'bg-indigo-600 text-white',
      badge: '3.3 Diseño'
    },
    {
      id: 'e3_transporte' as ActiveDeliverySection,
      code: '3.4',
      title: 'Equipo Transporte y Recorridos',
      subtitle: 'Torre Grúa 50m + Bomba Sch 80 (Sin Malacate)',
      icon: Truck,
      color: 'text-amber-400',
      activeBg: 'bg-amber-600 text-white',
      badge: '3.4 Izaje'
    },
    {
      id: 'e3_personal_herramienta' as ActiveDeliverySection,
      code: '3.5',
      title: 'Personal Operativo y Herramienta',
      subtitle: '50 Operarios · Formaleta, Acero, Concreto',
      icon: Users,
      color: 'text-emerald-400',
      activeBg: 'bg-emerald-600 text-white',
      badge: '3.5 Cuadrillas'
    },
    {
      id: 'e3_plantas' as ActiveDeliverySection,
      code: '3.6',
      title: 'Plantas de Procesamiento',
      subtitle: 'Formaletas, Aceros y Concretos en Sitio',
      icon: Factory,
      color: 'text-purple-400',
      activeBg: 'bg-purple-600 text-white',
      badge: '3.6 Plantas'
    },
    {
      id: 'e3_flujos_previos' as ActiveDeliverySection,
      code: '3.7',
      title: 'Flujos Previos a Ejecución',
      subtitle: 'Formaletas · Aligerantes N/A · Acero · Concreto',
      icon: Workflow,
      color: 'text-teal-400',
      activeBg: 'bg-teal-600 text-white',
      badge: '3.7 Flujos'
    }
  ];

  // Definición de ítems para Entrega 4 (Numerales 4.1 a 4.5)
  const itemsEntrega4 = [
    {
      id: 'e4_programacion' as ActiveDeliverySection,
      code: '4.1',
      title: 'Programación MS Project',
      subtitle: 'Ruta crítica · Precedentes FC · Simultáneas CC · Paralelas',
      icon: CalendarClock,
      color: 'text-rose-400',
      activeBg: 'bg-rose-600 text-white',
      badge: '4.1 Project'
    },
    {
      id: 'e4_apu' as ActiveDeliverySection,
      code: '4.2',
      title: 'APU · Costos Directos',
      subtitle: 'Cantidades E2 × Precios Unitarios COP en vivo',
      icon: DollarSign,
      color: 'text-amber-400',
      activeBg: 'bg-amber-600 text-white',
      badge: '4.2 APU COP'
    },
    {
      id: 'e4_sst' as ActiveDeliverySection,
      code: '4.3',
      title: 'Seguridad Industrial (SST)',
      subtitle: 'Caissons 22m · Grúa · Alturas Res. 4272 · Bombeo',
      icon: HardHat,
      color: 'text-emerald-400',
      activeBg: 'bg-emerald-600 text-white',
      badge: '4.3 SG-SST'
    },
    {
      id: 'e4_planos_5d' as ActiveDeliverySection,
      code: '4.4',
      title: 'Planos & Modelado 5D',
      subtitle: 'Trazabilidad APO · Niveles 3D · Partidas APU',
      icon: Layers,
      color: 'text-cyan-400',
      activeBg: 'bg-cyan-600 text-white',
      badge: '4.4 Planos 5D'
    },
    {
      id: 'e4_modelo_5d_escrito' as ActiveDeliverySection,
      code: '4.5',
      title: 'Modelo 5D & Trabajo Escrito',
      subtitle: 'Simulador 3D+Curva S + Compilador PDF Entregas 1–4',
      icon: FileText,
      color: 'text-blue-400',
      activeBg: 'bg-blue-600 text-white',
      badge: '4.5 5D + PDF'
    }
  ];

  const filterItem = (it: typeof itemsEntrega1[0]) => {
    if (!menuFilter.trim()) return true;
    const q = menuFilter.toLowerCase();
    return it.title.toLowerCase().includes(q) ||
           it.subtitle.toLowerCase().includes(q) ||
           it.code.toLowerCase().includes(q) ||
           it.badge.toLowerCase().includes(q);
  };

  const visibleE1 = itemsEntrega1.filter(filterItem);
  const visibleE2 = itemsEntrega2.filter(filterItem);
  const visibleE3 = itemsEntrega3.filter(filterItem);
  const visibleE4 = itemsEntrega4.filter(filterItem);

  return (
    <aside 
      className={`bg-slate-950 border-r border-slate-800 transition-all duration-300 flex flex-col shrink-0 select-none z-30 ${
        isCollapsed ? 'w-16' : 'w-72 sm:w-80'
      }`}
    >
      {/* 1. Header del Sidebar */}
      <div className="p-3.5 border-b border-slate-800 flex items-center justify-between gap-2 h-16">
        {!isCollapsed && (
          <div className="flex items-center gap-2.5 overflow-hidden">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-600 to-blue-600 flex items-center justify-center text-white shadow-lg shadow-cyan-500/20 shrink-0">
              <Building2 className="w-5 h-5" />
            </div>
            <div className="truncate">
              <h2 className="text-xs font-black tracking-tight text-white flex items-center gap-1.5">
                <span>APPPAL ESTRUCTURAL</span>
              </h2>
              <span className="text-[10px] text-cyan-400 font-mono block truncate">
                Torre 1 Montaña · 19 Niveles
              </span>
            </div>
          </div>
        )}

        {isCollapsed && (
          <div className="mx-auto">
            <div className="w-8 h-8 rounded-lg bg-cyan-600 text-white flex items-center justify-center font-bold text-xs shadow-md">
              <Building2 className="w-4 h-4" />
            </div>
          </div>
        )}

        <button
          onClick={onToggleCollapse}
          className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 transition cursor-pointer shrink-0"
          title={isCollapsed ? 'Expandir menú lateral' : 'Colapsar menú lateral'}
        >
          {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* 2. Botón Destacado: Visor 3D Interactivo */}
      <div className="p-2.5 border-b border-slate-850 bg-slate-900/40">
        <button
          onClick={() => setIs3DModalOpen(true)}
          className={`w-full flex items-center justify-between p-2 rounded-xl bg-gradient-to-r from-blue-700 via-cyan-600 to-teal-500 hover:from-blue-600 hover:to-cyan-400 text-white text-xs font-bold shadow-md shadow-cyan-600/20 border border-cyan-400/30 transition transform active:scale-98 cursor-pointer ${
            isCollapsed ? 'justify-center px-0' : 'px-3'
          }`}
          title="Abrir Visor 3D con silueta arquitectónica real extruida nivel por nivel"
        >
          <div className="flex items-center gap-2">
            <Box className="w-4 h-4 text-cyan-100 shrink-0" />
            {!isCollapsed && <span>Visor 3D Estructural</span>}
          </div>
          {!isCollapsed && active3DLevel && (
            <span className="bg-amber-400 text-slate-950 font-mono text-[10px] px-1.5 py-0.5 rounded font-black">
              {active3DLevel}
            </span>
          )}
        </button>
      </div>

      {/* 3. Filtro Rápido de Navegación (si expandido) */}
      {!isCollapsed && (
        <div className="p-2.5 border-b border-slate-850">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Buscar en Entregas 1, 2, 3 y 4..."
              value={menuFilter}
              onChange={(e) => setMenuFilter(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-8 pr-2.5 py-1 text-[11px] text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500 font-mono"
            />
          </div>
        </div>
      )}

      {/* 4. Lista de Módulos Ordenados por Entrega */}
      <div className="flex-1 overflow-y-auto p-2 space-y-4 no-scrollbar">
        {/* ========================================================
            BLOQUE ENTREGA 1
        ======================================================== */}
        <div>
          {!isCollapsed ? (
            <div 
              onClick={() => setOpenEntrega1(!openEntrega1)}
              className="flex items-center justify-between px-2 py-1.5 text-[10px] font-mono uppercase tracking-wider text-slate-400 hover:text-white cursor-pointer group"
            >
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                <span className="font-bold text-amber-300">ENTREGA 1: Planificación & EDT</span>
              </div>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openEntrega1 ? '' : '-rotate-90'}`} />
            </div>
          ) : (
            <div className="w-full text-center py-1">
              <span className="text-[9px] font-mono text-amber-400 font-black">E1</span>
            </div>
          )}

          {(openEntrega1 || isCollapsed) && (
            <div className="space-y-1 mt-1">
              {visibleE1.map((item) => {
                const IconC = item.icon;
                const isSelected = seccionActiva === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setSeccionActiva(item.id)}
                    className={`w-full flex items-center gap-2.5 rounded-xl transition text-left cursor-pointer ${
                      isCollapsed ? 'justify-center p-2.5' : 'p-2.5 px-3'
                    } ${
                      isSelected
                        ? item.activeBg + ' shadow-md'
                        : 'text-slate-300 hover:bg-slate-900 hover:text-white border border-transparent hover:border-slate-800'
                    }`}
                    title={isCollapsed ? `${item.code} ${item.title}` : undefined}
                  >
                    <IconC className={`w-4 h-4 shrink-0 ${isSelected ? 'text-white' : item.color}`} />
                    {!isCollapsed && (
                      <div className="truncate flex-1">
                        <div className="flex items-center justify-between gap-1">
                          <span className="font-bold text-xs truncate">
                            {item.code} {item.title}
                          </span>
                          <span className={`text-[9px] font-mono px-1.5 py-0.2 rounded border ${
                            isSelected 
                              ? 'bg-black/25 text-white border-white/20' 
                              : 'bg-slate-900 text-slate-400 border-slate-800'
                          }`}>
                            {item.badge}
                          </span>
                        </div>
                        <p className={`text-[10px] truncate mt-0.5 ${isSelected ? 'text-white/80' : 'text-slate-400'}`}>
                          {item.subtitle}
                        </p>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* ========================================================
            BLOQUE ENTREGA 2
        ======================================================== */}
        <div>
          {!isCollapsed ? (
            <div 
              onClick={() => setOpenEntrega2(!openEntrega2)}
              className="flex items-center justify-between px-2 py-1.5 text-[10px] font-mono uppercase tracking-wider text-slate-400 hover:text-white cursor-pointer group"
            >
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                <span className="font-bold text-cyan-300">ENTREGA 2: Metrados & Producción</span>
              </div>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openEntrega2 ? '' : '-rotate-90'}`} />
            </div>
          ) : (
            <div className="w-full text-center py-1 mt-2">
              <span className="text-[9px] font-mono text-cyan-400 font-black">E2</span>
            </div>
          )}

          {(openEntrega2 || isCollapsed) && (
            <div className="space-y-1 mt-1">
              {visibleE2.map((item) => {
                const IconC = item.icon;
                const isSelected = seccionActiva === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setSeccionActiva(item.id)}
                    className={`w-full flex items-center gap-2.5 rounded-xl transition text-left cursor-pointer ${
                      isCollapsed ? 'justify-center p-2.5' : 'p-2.5 px-3'
                    } ${
                      isSelected
                        ? item.activeBg + ' shadow-md'
                        : 'text-slate-300 hover:bg-slate-900 hover:text-white border border-transparent hover:border-slate-800'
                    }`}
                    title={isCollapsed ? `${item.code} ${item.title}` : undefined}
                  >
                    <IconC className={`w-4 h-4 shrink-0 ${isSelected ? 'text-white' : item.color}`} />
                    {!isCollapsed && (
                      <div className="truncate flex-1">
                        <div className="flex items-center justify-between gap-1">
                          <span className="font-bold text-xs truncate">
                            {item.code} {item.title}
                          </span>
                          <span className={`text-[9px] font-mono px-1.5 py-0.2 rounded border ${
                            isSelected 
                              ? 'bg-black/25 text-white border-white/20' 
                              : 'bg-slate-900 text-slate-400 border-slate-800'
                          }`}>
                            {item.badge}
                          </span>
                        </div>
                        <p className={`text-[10px] truncate mt-0.5 ${isSelected ? 'text-white/80' : 'text-slate-400'}`}>
                          {item.subtitle}
                        </p>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* ========================================================
            BLOQUE ENTREGA 3
        ======================================================== */}
        <div>
          {!isCollapsed ? (
            <div 
              onClick={() => setOpenEntrega3(!openEntrega3)}
              className="flex items-center justify-between px-2 py-1.5 text-[10px] font-mono uppercase tracking-wider text-slate-400 hover:text-white cursor-pointer group"
            >
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                <span className="font-bold text-indigo-300">ENTREGA 3: Plantas & Operación</span>
              </div>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openEntrega3 ? '' : '-rotate-90'}`} />
            </div>
          ) : (
            <div className="w-full text-center py-1 mt-2">
              <span className="text-[9px] font-mono text-indigo-400 font-black">E3</span>
            </div>
          )}

          {(openEntrega3 || isCollapsed) && (
            <div className="space-y-1 mt-1">
              {visibleE3.map((item) => {
                const IconC = item.icon;
                const isSelected = seccionActiva === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setSeccionActiva(item.id)}
                    className={`w-full flex items-center gap-2.5 rounded-xl transition text-left cursor-pointer ${
                      isCollapsed ? 'justify-center p-2.5' : 'p-2.5 px-3'
                    } ${
                      isSelected
                        ? item.activeBg + ' shadow-md'
                        : 'text-slate-300 hover:bg-slate-900 hover:text-white border border-transparent hover:border-slate-800'
                    }`}
                    title={isCollapsed ? `${item.code} ${item.title}` : undefined}
                  >
                    <IconC className={`w-4 h-4 shrink-0 ${isSelected ? 'text-white' : item.color}`} />
                    {!isCollapsed && (
                      <div className="truncate flex-1">
                        <div className="flex items-center justify-between gap-1">
                          <span className="font-bold text-xs truncate">
                            {item.code} {item.title}
                          </span>
                          <span className={`text-[9px] font-mono px-1.5 py-0.2 rounded border ${
                            isSelected 
                              ? 'bg-black/25 text-white border-white/20' 
                              : 'bg-slate-900 text-slate-400 border-slate-800'
                          }`}>
                            {item.badge}
                          </span>
                        </div>
                        <p className={`text-[10px] truncate mt-0.5 ${isSelected ? 'text-white/80' : 'text-slate-400'}`}>
                          {item.subtitle}
                        </p>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* ========================================================
            BLOQUE ENTREGA 4
        ======================================================== */}
        <div>
          {!isCollapsed ? (
            <div 
              onClick={() => setOpenEntrega4(!openEntrega4)}
              className="flex items-center justify-between px-2 py-1.5 text-[10px] font-mono uppercase tracking-wider text-slate-400 hover:text-white cursor-pointer group"
            >
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                <span className="font-bold text-rose-300">ENTREGA 4: Project, APU, SST & 5D</span>
              </div>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openEntrega4 ? '' : '-rotate-90'}`} />
            </div>
          ) : (
            <div className="w-full text-center py-1 mt-2">
              <span className="text-[9px] font-mono text-rose-400 font-black">E4</span>
            </div>
          )}

          {(openEntrega4 || isCollapsed) && (
            <div className="space-y-1 mt-1">
              {visibleE4.map((item) => {
                const IconC = item.icon;
                const isSelected = seccionActiva === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setSeccionActiva(item.id)}
                    className={`w-full flex items-center gap-2.5 rounded-xl transition text-left cursor-pointer ${
                      isCollapsed ? 'justify-center p-2.5' : 'p-2.5 px-3'
                    } ${
                      isSelected
                        ? item.activeBg + ' shadow-md'
                        : 'text-slate-300 hover:bg-slate-900 hover:text-white border border-transparent hover:border-slate-800'
                    }`}
                    title={isCollapsed ? `${item.code} ${item.title}` : undefined}
                  >
                    <IconC className={`w-4 h-4 shrink-0 ${isSelected ? 'text-white' : item.color}`} />
                    {!isCollapsed && (
                      <div className="truncate flex-1">
                        <div className="flex items-center justify-between gap-1">
                          <span className="font-bold text-xs truncate">
                            {item.code} {item.title}
                          </span>
                          <span className={`text-[9px] font-mono px-1.5 py-0.2 rounded border ${
                            isSelected 
                              ? 'bg-black/25 text-white border-white/20' 
                              : 'bg-slate-900 text-slate-400 border-slate-800'
                          }`}>
                            {item.badge}
                          </span>
                        </div>
                        <p className={`text-[10px] truncate mt-0.5 ${isSelected ? 'text-white/80' : 'text-slate-400'}`}>
                          {item.subtitle}
                        </p>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* 5. Footer del Sidebar con Auto-Sync y Acceso Rápido al Inspector OLED */}
      <div className="p-3 border-t border-slate-800 bg-slate-950/90 text-xs">
        {!isCollapsed ? (
          <div className="space-y-2">
            <button
              onClick={() => runMasterAutoSync()}
              className="w-full flex items-center justify-between p-2 rounded-lg bg-slate-900 hover:bg-slate-850 border border-slate-800 text-slate-300 hover:text-white transition cursor-pointer font-mono text-[11px]"
              title="Re-evaluar archivo maestro CANTIDADES__31ccc25d"
            >
              <div className="flex items-center gap-1.5 truncate">
                <span className={`w-2 h-2 rounded-full ${isAutoSyncing ? 'bg-amber-400' : 'bg-emerald-400'}`} />
                <span className="truncate">{masterSyncResult?.fileName || 'CANTIDADES'}</span>
              </div>
              <RefreshCw className={`w-3.5 h-3.5 ${isAutoSyncing ? 'animate-spin text-amber-400' : 'text-slate-400'}`} />
            </button>

            <button
              onClick={onOpenSyncModal}
              className="w-full flex items-center justify-center gap-1.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-300 hover:text-cyan-200 border border-cyan-800/40 text-[11px] font-medium transition cursor-pointer"
            >
              <FileSpreadsheet className="w-3.5 h-3.5" />
              <span>Inspector Excel / OLED</span>
            </button>
          </div>
        ) : (
          <button
            onClick={onOpenSyncModal}
            className="w-full flex items-center justify-center p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-cyan-400 transition cursor-pointer"
            title="Sincronizar y abrir Inspector OLED"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        )}
      </div>
    </aside>
  );
};
