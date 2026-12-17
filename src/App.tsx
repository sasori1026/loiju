/**
 * APPPAL ESTRUCTURAL - TORRE 1 MONTAÑA
 * Dashboard Ejecutivo de Control de Entrega de Obra
 * Integración Integral y Unificada: ENTREGA 1, ENTREGA 2 & ENTREGA 3
 * 100% de los datos canónicos de CANTIDADES__31ccc25d e informe_planificacion_logistica_montana_18e3809d.pdf
 * CERO OMISIONES · CERO RECORTES · SIN TRUNCAMIENTOS
 */

import React, { useState, useMemo } from 'react';
import { 
  Building2, 
  Layers, 
  Calculator, 
  Scale, 
  Clock, 
  Truck, 
  Download, 
  RefreshCw, 
  CheckCircle2, 
  Box, 
  X,
  Menu,
  FolderGit2,
  Network,
  FlaskConical,
  ShieldCheck,
  Factory,
  ExternalLink,
  Compass,
  Ruler,
  Users,
  Workflow,
  CalendarClock,
  DollarSign,
  HardHat,
  FileText
} from 'lucide-react';
import { MASTER_OLED_DATABASE } from './data/verifiedMasterData';
import { Module1Sectorization } from './components/Module1Sectorization';
import { Module2QuantitiesDrawings } from './components/Module2QuantitiesDrawings';
import { Module3Tenors } from './components/Module3Tenors';
import { Module4Performance } from './components/Module4Performance';
import { Module5Supplies } from './components/Module5Supplies';
import { ProcessingPlantsTab } from './components/ProcessingPlantsTab';
import {
  Entrega3Provisionales,
  Entrega3Formaletas,
  Entrega3DisenoFormaleta,
  Entrega3Transporte,
  Entrega3PersonalHerramienta,
  Entrega3FlujosPrevios
} from './components/Entrega3Views';
import {
  Entrega4Programacion,
  Entrega4APUCostos,
  Entrega4SeguridadSST,
  Entrega4Planos5D,
  Entrega4Modelo5DEscrito
} from './components/Entrega4Views';
import { SyncOledModal } from './components/SyncOledModal';
import { Building3DModal } from './components/Building3DModal';
import { UnifiedSidebar } from './components/UnifiedSidebar';
import BlueprintLibraryTab from './components/BlueprintLibraryTab';
import EDTTab from './components/EDTTab';
import { MaterialSpecsTab } from './components/MaterialSpecsTab';
import ControlsTab from './components/ControlsTab';
import { PortableHtmlExportMenu } from './components/PortableHtmlExportMenu';
import { useSharedData, ActiveDeliverySection } from './context/SharedDataContext';

export default function App() {
  // Estado de colapso de la barra lateral unificada
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  // Línea Base Oficial CANTIDADES__31ccc25d (318.03 Ton / 63.94 kg/m³ / 4,973.96 m³)
  const [modoTenorSincronizado, setModoTenorSincronizado] = useState(false);

  // Estado global compartido (Navegación Unificada, Modal OLED, Visor 3D y Auto-Sync)
  const { 
    seccionActiva,
    setSeccionActiva,
    is3DModalOpen, 
    setIs3DModalOpen, 
    active3DLevel, 
    setSelectedCode,
    setIs3DRenderingPaused,
    navigateToModuleWithLevel,
    masterSyncResult,
    isAutoSyncing,
    runMasterAutoSync,
    openOledSheet
  } = useSharedData();

  // Toast de notificación de sincronización automática al iniciar
  const [showSyncToast, setShowSyncToast] = useState(false);

  React.useEffect(() => {
    if (masterSyncResult && masterSyncResult.hasChanges) {
      setShowSyncToast(true);
      const timer = setTimeout(() => setShowSyncToast(false), 9000);
      return () => clearTimeout(timer);
    }
  }, [masterSyncResult]);

  const { proyecto, totalesConsolidados } = MASTER_OLED_DATABASE;

  // Determinar entrega activa (Entrega 1, Entrega 2, Entrega 3 o Entrega 4)
  const esEntrega1 = seccionActiva.startsWith('e1_');
  const esEntrega3 = seccionActiva.startsWith('e3_');
  const esEntrega4 = seccionActiva.startsWith('e4_');
  const esEntrega2 = !esEntrega1 && !esEntrega3 && !esEntrega4;

  // KPIs Globales según el modo seleccionado o datos auto-sincronizados de CANTIDADES__31ccc25d / Google Sheets
  const kpiData = useMemo(() => {
    const areaHabitable = masterSyncResult?.areaBaseM2 || proyecto.areaHabitableTotalM2;
    if (masterSyncResult && masterSyncResult.totales.concretoM3 > 0 && !modoTenorSincronizado) {
      return {
        concretoM3: masterSyncResult.totales.concretoM3,
        aceroKg: masterSyncResult.totales.aceroKg,
        aceroTon: (masterSyncResult.totales.aceroKg / 1000).toFixed(2),
        areaBrutaM2: proyecto.areaBrutaTotalM2,
        areaHabitableM2: areaHabitable,
        tenorKgM3: masterSyncResult.totales.tenorEspecificoKgM3.toFixed(2),
        tenorKgM2: masterSyncResult.totales.tenorAceroKgM2.toFixed(2),
        etiquetaModo: `Sincronizado: ${masterSyncResult.fileName} (${masterSyncResult.timestamp})`
      };
    }
    if (modoTenorSincronizado) {
      return {
        concretoM3: totalesConsolidados.sincronizadoAlt.concretoM3,
        aceroKg: totalesConsolidados.sincronizadoAlt.aceroKg,
        aceroTon: (totalesConsolidados.sincronizadoAlt.aceroKg / 1000).toFixed(2),
        areaBrutaM2: proyecto.areaBrutaTotalM2,
        areaHabitableM2: proyecto.areaHabitableTotalM2,
        tenorKgM3: totalesConsolidados.sincronizadoAlt.tenorEspecificoKgM3.toFixed(2),
        tenorKgM2: (totalesConsolidados.sincronizadoAlt.aceroKg / proyecto.areaHabitableTotalM2).toFixed(2),
        etiquetaModo: 'Línea Base Oficial Consolidada (CANTIDADES__31ccc25d)'
      };
    }
    return {
      concretoM3: totalesConsolidados.baseCSV.concretoM3,
      aceroKg: totalesConsolidados.baseCSV.aceroKg,
      aceroTon: (totalesConsolidados.baseCSV.aceroKg / 1000).toFixed(2),
      areaBrutaM2: proyecto.areaBrutaTotalM2,
      areaHabitableM2: proyecto.areaHabitableTotalM2,
      tenorKgM3: totalesConsolidados.baseCSV.tenorEspecificoKgM3.toFixed(2),
      tenorKgM2: totalesConsolidados.baseCSV.tenorAceroKgM2.toFixed(2),
      etiquetaModo: 'Modo Base CSV Oficial (CANTIDADES__31ccc25d)'
    };
  }, [masterSyncResult, modoTenorSincronizado, totalesConsolidados, proyecto]);

  // Exportar resumen CSV rápido
  const handleExportarCSV = () => {
    const recordsToExport = (masterSyncResult && masterSyncResult.records.length > 0)
      ? masterSyncResult.records
      : MASTER_OLED_DATABASE.cantidadesConsolidadas;
    const csvContent = "data:text/csv;charset=utf-8," + 
      "SISTEMA,ELEMENTO,CONCRETO_M3,ACERO_KG,TENOR_ESPECIFICO_KG_M3\n" +
      recordsToExport.map(i => 
        `"${i.sistema}","${i.elemento}",${i.concretoM3},${i.aceroKg},${i.tenorEspecificoKgM3.toFixed(2)}`
      ).join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `TORRE_1_MONTANA_CONSOLIDADO_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  // Metadatos de la sección activa para el header
  const infoSeccionActiva = useMemo(() => {
    const map: Record<ActiveDeliverySection, { entrega: 'Entrega 1' | 'Entrega 2' | 'Entrega 3' | 'Entrega 4'; titulo: string; descripcion: string; color: string }> = {
      e1_planos: {
        entrega: 'Entrega 1',
        titulo: '1.1 Inventario de Planos y Especificaciones (Lo que hay y lo que falta)',
        descripcion: 'Registro de planos arquitectónicos y estructurales, control de revisiones y visualizador técnico.',
        color: 'text-blue-400'
      },
      e1_edt: {
        entrega: 'Entrega 1',
        titulo: '1.2 Proceso Constructivo & EDT Interactivo',
        descripcion: 'Estructura de Desglose del Trabajo (WBS), diagrama de red interactivo y diccionario técnico de paquetes.',
        color: 'text-indigo-400'
      },
      e1_fichas: {
        entrega: 'Entrega 1',
        titulo: '1.3 Fichas Técnicas de Productos y Materiales: Acero y Concreto',
        descripcion: 'Especificaciones canónicas de cemento, arena, grava, aditivos, agua y barras fy=420 MPa / mallas D-106.',
        color: 'text-emerald-400'
      },
      e1_controles: {
        entrega: 'Entrega 1',
        titulo: '1.4 Formatos de Verificación y Control de Procesos',
        descripcion: 'Planes de inspección y ensayo (ITP), matriz de responsabilidades RACI y puntos de parada obligatorios.',
        color: 'text-teal-400'
      },
      e2_sectorizacion: {
        entrega: 'Entrega 2',
        titulo: '2.1 Sectorización y Nomenclatura (Módulo 1)',
        descripcion: 'Delimitación de Frentes 1 a 4 por ejes estructurales, muros M1 a M15 y balance de áreas brutas y netas.',
        color: 'text-cyan-400'
      },
      e2_cantidades: {
        entrega: 'Entrega 2',
        titulo: '2.2 Cantidades de Obra, Memorias de Cálculo & Dibujos Técnicos (Módulo 2)',
        descripcion: 'Cubicación completa (CANTIDADES__31ccc25d), excavación, formaleta, despieces y visor 3D interactivo.',
        color: 'text-blue-400'
      },
      e2_tenores: {
        entrega: 'Entrega 2',
        titulo: '2.3 Definición de Tenores por Actividad y Subsistema (Módulo 3)',
        descripcion: 'Ratios e indicadores de control: 63.94 kg/m³, 25.95 kg/m², 0.4059 m³/m² y cuantías por subsistema.',
        color: 'text-amber-400'
      },
      e2_rendimientos: {
        entrega: 'Entrega 2',
        titulo: '2.4 Rendimientos de Ejecución (Módulo 4)',
        descripcion: 'Productividad de formaletas (m²/cuadrilla-día), figuración y colocación de acero y vaciado de concreto.',
        color: 'text-emerald-400'
      },
      e2_suministros: {
        entrega: 'Entrega 2',
        titulo: '2.5 Programa de Suministros de Insumos y Materiales (Módulo 5)',
        descripcion: 'Planilla de abastecimiento de barras de acero (318.03 Ton), paneles de mallas, cemento, agregados y stocks.',
        color: 'text-purple-400'
      },
      e3_provisionales: {
        entrega: 'Entrega 3',
        titulo: '3.1 Obras Provisionales, Criterios de Ubicación y Accesos',
        descripcion: 'Implantación logística de obra (685 m²), patios bajo radio de grúa y separación de accesos vehicular y peatonal.',
        color: 'text-cyan-400'
      },
      e3_formaletas: {
        entrega: 'Entrega 3',
        titulo: '3.2 Formaletas: Especificaciones Técnicas, Cantidad y Rotación',
        descripcion: 'Sistema aluminio túnel + Drop-Head (39,322 m² totales, ciclo semanal de 7 días, desencofrado 14h muros / 36h losa).',
        color: 'text-blue-400'
      },
      e3_diseno_formaleta: {
        entrega: 'Entrega 3',
        titulo: '3.3 Diseño de Formaletería y Criterios Estructurales',
        descripcion: 'Empuje hidrostático 60 kN/m², carga diseño losa 6.5 kN/m², corbatas, puntales telescópicos (FS >= 2.5) y reshoring.',
        color: 'text-indigo-400'
      },
      e3_transporte: {
        entrega: 'Entrega 3',
        titulo: '3.4 Equipo de Transporte Vertical y Horizontal, Recorridos y Ubicación',
        descripcion: 'Operación exclusiva con Torre Grúa (pluma 50 m / radio 45 m) y Bomba Estacionaria Sch 80 Ø5" + pluma Spider 12 m.',
        color: 'text-amber-400'
      },
      e3_personal_herramienta: {
        entrega: 'Entrega 3',
        titulo: '3.5 Personal Operativo y Herramienta por Actividad',
        descripcion: 'Cuadrillas (50 operarios totales) y dotación de equipos, herramienta menor y EPP en formaleta, acero y concreto.',
        color: 'text-emerald-400'
      },
      e3_plantas: {
        entrega: 'Entrega 3',
        titulo: '3.6 Plantas de Procesamiento (Formaletas, Aceros y Concretos)',
        descripcion: 'Taller de formaletas, Patio de Figuración Bending Yard y Estación Central de Bombeo con diagramas de flujo.',
        color: 'text-purple-400'
      },
      e3_flujos_previos: {
        entrega: 'Entrega 3',
        titulo: '3.7 Flujos de Material Previos a la Ejecución',
        descripcion: 'Trazabilidad previa (t-14d a t-30m) para formaletas, aligerantes (N/A · losa maciza 0.15 m), aceros y concretos.',
        color: 'text-teal-400'
      },
      e4_programacion: {
        entrega: 'Entrega 4',
        titulo: '4.1 Programación de la Ejecución · MS Project (CPM y Precedencias)',
        descripcion: 'Cronograma maestro con cálculo de ruta crítica, actividades precedentes (FC), simultáneas (CC) y paralelas (FF).',
        color: 'text-rose-400'
      },
      e4_apu: {
        entrega: 'Entrega 4',
        titulo: '4.2 Definición de APU · Costos Directos (COP)',
        descripcion: 'Análisis de Precios Unitarios vinculados en vivo con las cantidades de Entrega 2 y precios editables en COP.',
        color: 'text-amber-400'
      },
      e4_sst: {
        entrega: 'Entrega 4',
        titulo: '4.3 Definición y Planificación de Medidas de Seguridad Industrial (SST)',
        descripcion: 'Matriz IPEVR de peligros críticos, controles de ingeniería, EPP obligatorio y protocolos de rescate.',
        color: 'text-emerald-400'
      },
      e4_planos_5d: {
        entrega: 'Entrega 4',
        titulo: '4.4 Identificación de Planos de Ejecución y Modelado 5D',
        descripcion: 'Trazabilidad de planos APO hacia fases constructivas 4D, niveles estructurales 3D y partidas APU.',
        color: 'text-cyan-400'
      },
      e4_modelo_5d_escrito: {
        entrega: 'Entrega 4',
        titulo: '4.5 Modelo 5D (3D+Tiempo+Curva S) y Recopilación en Trabajo Escrito',
        descripcion: 'Simulador 5D conectado al visor 3D extruido y compilador automático del informe final PDF (Entregas 1–4).',
        color: 'text-blue-400'
      }
    };
    return map[seccionActiva] || map.e2_cantidades;
  }, [seccionActiva]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-row font-sans selection:bg-cyan-500 selection:text-white">
      {/* 1. BARRA LATERAL UNIFICADA: ENTREGA 1, ENTREGA 2 & ENTREGA 3 */}
      <UnifiedSidebar
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
        onOpenSyncModal={() => openOledSheet('sync_sheets', '', 'Inspector Excel Maestro & Google Sheets')}
      />

      {/* 2. ÁREA DE CONTENIDO PRINCIPAL */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto h-screen">
        {/* TOP EXECUTIVE NAVBAR */}
        <header className="sticky top-0 z-40 bg-slate-950/95 backdrop-blur-md border-b border-slate-800 shadow-md">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
            {/* Brand, Título & Switcher de Entregas */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
                className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 transition lg:hidden cursor-pointer"
                title="Alternar menú lateral"
              >
                <Menu className="w-5 h-5" />
              </button>

              <div className="hidden sm:flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-600 to-blue-600 flex items-center justify-center text-white shadow-lg shadow-cyan-500/20 shrink-0">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h1 className="text-sm sm:text-base font-extrabold tracking-tight text-white whitespace-nowrap">
                      APPPAL ESTRUCTURAL
                    </h1>
                    <span className="text-[10px] bg-cyan-950 text-cyan-400 font-mono px-2 py-0.5 rounded-full border border-cyan-800">
                      Torre 1 Montaña
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 font-medium truncate">
                    {infoSeccionActiva.entrega} · {infoSeccionActiva.titulo}
                  </p>
                </div>
              </div>

              {/* Selector Rápido de Fase: Entrega 1 vs Entrega 2 vs Entrega 3 */}
              <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800">
                <button
                  onClick={() => setSeccionActiva('e1_edt')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                    esEntrega1
                      ? 'bg-amber-600 text-white shadow-md'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                  title="Ir a Entrega 1: Planos, EDT, Fichas Técnicas y Controles"
                >
                  <span className="w-2 h-2 rounded-full bg-amber-400" />
                  <span>Entrega 1</span>
                </button>
                <button
                  onClick={() => setSeccionActiva('e2_cantidades')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                    esEntrega2
                      ? 'bg-cyan-600 text-white shadow-md'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                  title="Ir a Entrega 2: Sectorización, Metrados, Tenores, Rendimientos y Suministros"
                >
                  <span className="w-2 h-2 rounded-full bg-cyan-400" />
                  <span>Entrega 2</span>
                </button>
                <button
                  onClick={() => {
                    if (!esEntrega3) setSeccionActiva('e3_provisionales');
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer ${
                    esEntrega3
                      ? 'bg-indigo-600 text-white shadow-md'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                  title="Ir a Entrega 3: Provisionales, Formaletas, Diseño, Transporte, Personal, Plantas y Flujos (3.1 a 3.7)"
                >
                  <span className="w-2 h-2 rounded-full bg-indigo-400" />
                  <span>Entrega 3</span>
                </button>
                <button
                  onClick={() => {
                    if (!esEntrega4) setSeccionActiva('e4_programacion');
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer ${
                    esEntrega4
                      ? 'bg-rose-600 text-white shadow-md'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                  title="Ir a Entrega 4: Programación MS Project, APU, Seguridad SST, Planos 5D y Trabajo Escrito (4.1 a 4.5)"
                >
                  <span className="w-2 h-2 rounded-full bg-rose-400" />
                  <span>Entrega 4</span>
                </button>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex items-center gap-2 sm:gap-2.5">
              {/* Botón Destacado: Visor 3D Estructural */}
              <button
                onClick={() => setIs3DModalOpen(true)}
                className="flex items-center gap-2 px-3.5 py-1.5 bg-gradient-to-r from-blue-700 via-cyan-600 to-teal-500 hover:from-blue-600 hover:to-cyan-400 text-white rounded-lg text-xs font-bold shadow-md shadow-cyan-600/30 border border-cyan-400/40 transition transform active:scale-95 cursor-pointer"
                title="Abrir Visor 3D Interactivo con la silueta arquitectónica extruida"
              >
                <Box className="w-4 h-4 text-cyan-100" />
                <span className="hidden sm:inline">Visor 3D</span>
                {active3DLevel && (
                  <span className="bg-amber-400 text-slate-950 font-mono text-[10px] px-1.5 py-0.5 rounded font-black shadow-sm">
                    {active3DLevel}
                  </span>
                )}
              </button>

              {/* Botón de Sincronización Automática */}
              <button
                onClick={() => runMasterAutoSync()}
                className="hidden md:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-emerald-950/70 hover:bg-emerald-900 border border-emerald-800 text-emerald-300 text-xs font-mono transition cursor-pointer"
                title="Clic para re-evaluar y sincronizar el archivo maestro CANTIDADES__31ccc25d"
              >
                <span className={`w-2 h-2 rounded-full ${isAutoSyncing ? 'bg-amber-400' : 'bg-emerald-400'}`} />
                <span className="font-bold">Sync: {masterSyncResult?.fileName ? masterSyncResult.fileName.replace('.csv', '') : 'CANTIDADES'}</span>
                {isAutoSyncing && <RefreshCw className="w-3 h-3 animate-spin text-emerald-400" />}
              </button>

              {/* Botón Inspector OLED / Google Sheets */}
              <button
                onClick={() => openOledSheet('sync_sheets', '', 'Inspector Libro OLED & Google Sheets')}
                className="hidden sm:flex items-center gap-2 px-3.5 py-1.5 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white rounded-lg text-xs font-semibold shadow-md transition transform active:scale-95 cursor-pointer"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Libro OLED / Sheets</span>
              </button>

              {/* Exportar Entrega 2 HTML Portátil 100% Offline */}
              <PortableHtmlExportMenu
                masterSyncResult={masterSyncResult}
                modoTenorSincronizado={modoTenorSincronizado}
              />

              {/* Exportar CSV */}
              <button
                onClick={handleExportarCSV}
                className="hidden xl:flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-medium border border-slate-700 transition cursor-pointer"
                title="Exportar archivo CSV canónico"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Exportar CSV</span>
              </button>
            </div>
          </div>
        </header>

        {/* 2. DASHBOARD PRINCIPAL: 4 TARJETAS KPI GLOBALES FIJAS */}
        <section className="bg-slate-900/60 border-b border-slate-800/80 py-3.5 shadow-inner">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5 text-xs text-slate-400 font-mono">
              <span className="flex items-center gap-1.5 text-slate-300">
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                {kpiData.etiquetaModo}
              </span>
              <span>
                Área Bruta: {proyecto.areaBrutaTotalM2.toLocaleString('es-CO')} m² · Base Oficial Tenores: {kpiData.areaHabitableM2.toLocaleString('es-CO')} m²
              </span>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {/* KPI 1: Volumen Total Concreto */}
              <div className="bg-slate-900 border border-slate-800 p-3 rounded-xl shadow relative overflow-hidden group hover:border-emerald-500/50 transition">
                <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1 flex items-center justify-between">
                  <span>Volumen Concreto</span>
                  <span className="text-[10px] text-emerald-400 bg-emerald-950/60 px-1.5 py-0.5 rounded font-mono">m³</span>
                </div>
                <div className="text-xl sm:text-2xl font-black text-white font-mono tabular-nums">
                  {kpiData.concretoM3.toLocaleString('es-CO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </div>
                <div className="text-[10px] text-slate-400 mt-1 flex justify-between font-mono">
                  <span>7 Capítulos Maestros</span>
                  <span className="text-emerald-400">f'c 21 a 42 MPa</span>
                </div>
              </div>

              {/* KPI 2: Toneladas Totales Acero */}
              <div className="bg-slate-900 border border-slate-800 p-3 rounded-xl shadow relative overflow-hidden group hover:border-cyan-500/50 transition">
                <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1 flex items-center justify-between">
                  <span>Toneladas Acero</span>
                  <span className="text-[10px] text-cyan-400 bg-cyan-950/60 px-1.5 py-0.5 rounded font-mono">Ton</span>
                </div>
                <div className="text-xl sm:text-2xl font-black text-cyan-300 font-mono tabular-nums">
                  {kpiData.aceroTon} <span className="text-xs font-normal text-slate-400">Ton</span>
                </div>
                <div className="text-[10px] text-slate-400 mt-1 flex justify-between font-mono tabular-nums">
                  <span>{kpiData.aceroKg.toLocaleString('es-CO', { maximumFractionDigits: 2 })} kg</span>
                  <span className="text-cyan-400">#10 a 6mm</span>
                </div>
              </div>

              {/* KPI 3: Área Construida */}
              <div className="bg-slate-900 border border-slate-800 p-3 rounded-xl shadow relative overflow-hidden group hover:border-amber-500/50 transition">
                <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1 flex items-center justify-between">
                  <span>Área Construida</span>
                  <span className="text-[10px] text-amber-400 bg-amber-950/60 px-1.5 py-0.5 rounded font-mono">m²</span>
                </div>
                <div className="text-xl sm:text-2xl font-black text-amber-300 font-mono tabular-nums">
                  {kpiData.areaHabitableM2.toLocaleString('es-CO')} <span className="text-xs font-normal text-slate-400">m²</span>
                </div>
                <div className="text-[10px] text-slate-400 mt-1 flex justify-between font-mono">
                  <span>Bruta: {kpiData.areaBrutaM2.toLocaleString('es-CO')} m²</span>
                  <span className="text-amber-400">19 Pisos + Cub.</span>
                </div>
              </div>

              {/* KPI 4: Cuantía Promedio / Tenor Global */}
              <div className="bg-slate-900 border border-slate-800 p-3 rounded-xl shadow relative overflow-hidden group hover:border-purple-500/50 transition">
                <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1 flex items-center justify-between">
                  <span>Cuantía Promedio</span>
                  <span className="text-[10px] text-purple-400 bg-purple-950/60 px-1.5 py-0.5 rounded font-mono">kg/m³</span>
                </div>
                <div className="text-xl sm:text-2xl font-black text-purple-300 font-mono tabular-nums">
                  {kpiData.tenorKgM3} <span className="text-xs font-normal text-slate-400">kg/m³</span>
                </div>
                <div className="text-[10px] text-slate-400 mt-1 flex justify-between font-mono tabular-nums">
                  <span>Ratio s/ Área: {kpiData.tenorKgM2} kg/m²</span>
                  <span className="text-purple-400">Ref: 63.94</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. PESTAÑAS RÁPIDAS DE NAVEGACIÓN DENTRO DE LA ENTREGA ACTIVA */}
        <nav className="bg-slate-900/95 border-b border-slate-800 sticky top-16 z-30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex overflow-x-auto space-x-2 py-2 no-scrollbar text-xs">
              {esEntrega1 && (
                <>
                  <button
                    onClick={() => setSeccionActiva('e1_planos')}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold whitespace-nowrap transition cursor-pointer ${
                      seccionActiva === 'e1_planos'
                        ? 'bg-blue-600 text-white shadow-md'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                    }`}
                  >
                    <FolderGit2 className="w-3.5 h-3.5" />
                    <span>1.1 Inventario de Planos</span>
                  </button>

                  <button
                    onClick={() => setSeccionActiva('e1_edt')}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold whitespace-nowrap transition cursor-pointer ${
                      seccionActiva === 'e1_edt'
                        ? 'bg-indigo-600 text-white shadow-md'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                    }`}
                  >
                    <Network className="w-3.5 h-3.5" />
                    <span>1.2 Proceso Constructivo & EDT</span>
                  </button>

                  <button
                    onClick={() => setSeccionActiva('e1_fichas')}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold whitespace-nowrap transition cursor-pointer ${
                      seccionActiva === 'e1_fichas'
                        ? 'bg-emerald-600 text-white shadow-md'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                    }`}
                  >
                    <FlaskConical className="w-3.5 h-3.5" />
                    <span>1.3 Fichas Técnicas Materiales</span>
                  </button>

                  <button
                    onClick={() => setSeccionActiva('e1_controles')}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold whitespace-nowrap transition cursor-pointer ${
                      seccionActiva === 'e1_controles'
                        ? 'bg-teal-600 text-white shadow-md'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                    }`}
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>1.4 Formatos de Verificación</span>
                  </button>
                </>
              )}

              {esEntrega2 && (
                <>
                  <button
                    onClick={() => setSeccionActiva('e2_sectorizacion')}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold whitespace-nowrap transition cursor-pointer ${
                      seccionActiva === 'e2_sectorizacion'
                        ? 'bg-cyan-600 text-white shadow-md'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                    }`}
                  >
                    <Layers className="w-3.5 h-3.5" />
                    <span>2.1 Sectorización (M1)</span>
                  </button>

                  <button
                    onClick={() => setSeccionActiva('e2_cantidades')}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold whitespace-nowrap transition cursor-pointer ${
                      seccionActiva === 'e2_cantidades'
                        ? 'bg-blue-600 text-white shadow-md'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                    }`}
                  >
                    <Calculator className="w-3.5 h-3.5" />
                    <span>2.2 Cantidades & Despieces (M2)</span>
                  </button>

                  <button
                    onClick={() => setSeccionActiva('e2_tenores')}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold whitespace-nowrap transition cursor-pointer ${
                      seccionActiva === 'e2_tenores'
                        ? 'bg-amber-600 text-white shadow-md'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                    }`}
                  >
                    <Scale className="w-3.5 h-3.5" />
                    <span>2.3 Tenores (M3)</span>
                  </button>

                  <button
                    onClick={() => setSeccionActiva('e2_rendimientos')}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold whitespace-nowrap transition cursor-pointer ${
                      seccionActiva === 'e2_rendimientos'
                        ? 'bg-emerald-600 text-white shadow-md'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                    }`}
                  >
                    <Clock className="w-3.5 h-3.5" />
                    <span>2.4 Rendimientos (M4)</span>
                  </button>

                  <button
                    onClick={() => setSeccionActiva('e2_suministros')}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold whitespace-nowrap transition cursor-pointer ${
                      seccionActiva === 'e2_suministros'
                        ? 'bg-purple-600 text-white shadow-md'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                    }`}
                  >
                    <Truck className="w-3.5 h-3.5" />
                    <span>2.5 Suministros (M5)</span>
                  </button>
                </>
              )}

              {esEntrega3 && (
                <>
                  <button
                    onClick={() => setSeccionActiva('e3_provisionales')}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold whitespace-nowrap shrink-0 transition cursor-pointer ${
                      seccionActiva === 'e3_provisionales'
                        ? 'bg-cyan-600 text-white shadow-md'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                    }`}
                  >
                    <Compass className="w-3.5 h-3.5" />
                    <span>3.1 Provisionales y Accesos</span>
                  </button>

                  <button
                    onClick={() => setSeccionActiva('e3_formaletas')}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold whitespace-nowrap shrink-0 transition cursor-pointer ${
                      seccionActiva === 'e3_formaletas'
                        ? 'bg-blue-600 text-white shadow-md'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                    }`}
                  >
                    <Layers className="w-3.5 h-3.5" />
                    <span>3.2 Formaletas y Rotación</span>
                  </button>

                  <button
                    onClick={() => setSeccionActiva('e3_diseno_formaleta')}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold whitespace-nowrap shrink-0 transition cursor-pointer ${
                      seccionActiva === 'e3_diseno_formaleta'
                        ? 'bg-indigo-600 text-white shadow-md'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                    }`}
                  >
                    <Ruler className="w-3.5 h-3.5" />
                    <span>3.3 Diseño Formaletería</span>
                  </button>

                  <button
                    onClick={() => setSeccionActiva('e3_transporte')}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold whitespace-nowrap shrink-0 transition cursor-pointer ${
                      seccionActiva === 'e3_transporte'
                        ? 'bg-amber-600 text-white shadow-md'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                    }`}
                  >
                    <Truck className="w-3.5 h-3.5" />
                    <span>3.4 Transporte y Recorridos</span>
                  </button>

                  <button
                    onClick={() => setSeccionActiva('e3_personal_herramienta')}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold whitespace-nowrap shrink-0 transition cursor-pointer ${
                      seccionActiva === 'e3_personal_herramienta'
                        ? 'bg-emerald-600 text-white shadow-md'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                    }`}
                  >
                    <Users className="w-3.5 h-3.5" />
                    <span>3.5 Personal y Herramienta</span>
                  </button>

                  <button
                    onClick={() => setSeccionActiva('e3_plantas')}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold whitespace-nowrap shrink-0 transition cursor-pointer ${
                      seccionActiva === 'e3_plantas'
                        ? 'bg-purple-600 text-white shadow-md'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                    }`}
                  >
                    <Factory className="w-3.5 h-3.5" />
                    <span>3.6 Plantas de Procesamiento</span>
                  </button>

                  <button
                    onClick={() => setSeccionActiva('e3_flujos_previos')}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold whitespace-nowrap shrink-0 transition cursor-pointer ${
                      seccionActiva === 'e3_flujos_previos'
                        ? 'bg-teal-600 text-white shadow-md'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                    }`}
                  >
                    <Workflow className="w-3.5 h-3.5" />
                    <span>3.7 Flujos Previos</span>
                  </button>
                </>
              )}

              {esEntrega4 && (
                <>
                  <button
                    onClick={() => setSeccionActiva('e4_programacion')}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold whitespace-nowrap shrink-0 transition cursor-pointer ${
                      seccionActiva === 'e4_programacion'
                        ? 'bg-rose-600 text-white shadow-md'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                    }`}
                  >
                    <CalendarClock className="w-3.5 h-3.5" />
                    <span>4.1 Programación Project</span>
                  </button>

                  <button
                    onClick={() => setSeccionActiva('e4_apu')}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold whitespace-nowrap shrink-0 transition cursor-pointer ${
                      seccionActiva === 'e4_apu'
                        ? 'bg-amber-600 text-white shadow-md'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                    }`}
                  >
                    <DollarSign className="w-3.5 h-3.5" />
                    <span>4.2 APU Costos Directos</span>
                  </button>

                  <button
                    onClick={() => setSeccionActiva('e4_sst')}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold whitespace-nowrap shrink-0 transition cursor-pointer ${
                      seccionActiva === 'e4_sst'
                        ? 'bg-emerald-600 text-white shadow-md'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                    }`}
                  >
                    <HardHat className="w-3.5 h-3.5" />
                    <span>4.3 Seguridad Industrial</span>
                  </button>

                  <button
                    onClick={() => setSeccionActiva('e4_planos_5d')}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold whitespace-nowrap shrink-0 transition cursor-pointer ${
                      seccionActiva === 'e4_planos_5d'
                        ? 'bg-cyan-600 text-white shadow-md'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                    }`}
                  >
                    <Layers className="w-3.5 h-3.5" />
                    <span>4.4 Planos & Modelado 5D</span>
                  </button>

                  <button
                    onClick={() => setSeccionActiva('e4_modelo_5d_escrito')}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold whitespace-nowrap shrink-0 transition cursor-pointer ${
                      seccionActiva === 'e4_modelo_5d_escrito'
                        ? 'bg-blue-600 text-white shadow-md'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                    }`}
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>4.5 Modelo 5D & Trabajo Escrito</span>
                  </button>
                </>
              )}
            </div>
          </div>
        </nav>

        {/* 4. CONTENIDO PRINCIPAL SEGÚN SECCIÓN ACTIVA */}
        <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6">
          {/* ENTREGA 1 */}
          {seccionActiva === 'e1_planos' && <BlueprintLibraryTab />}
          {seccionActiva === 'e1_edt' && <EDTTab />}
          {seccionActiva === 'e1_fichas' && <MaterialSpecsTab />}
          {seccionActiva === 'e1_controles' && <ControlsTab />}

          {/* ENTREGA 2 */}
          {seccionActiva === 'e2_sectorizacion' && <Module1Sectorization />}
          {seccionActiva === 'e2_cantidades' && (
            <Module2QuantitiesDrawings 
              modoTenorSincronizado={modoTenorSincronizado}
              setModoTenorSincronizado={setModoTenorSincronizado}
            />
          )}
          {seccionActiva === 'e2_tenores' && (
            <Module3Tenors 
              modoTenorSincronizado={modoTenorSincronizado}
              setModoTenorSincronizado={setModoTenorSincronizado}
            />
          )}
          {seccionActiva === 'e2_rendimientos' && <Module4Performance />}
          {seccionActiva === 'e2_suministros' && <Module5Supplies />}

          {/* ENTREGA 3 (NUMERALES 3.1 A 3.7) */}
          {seccionActiva === 'e3_provisionales' && <Entrega3Provisionales />}
          {seccionActiva === 'e3_formaletas' && <Entrega3Formaletas />}
          {seccionActiva === 'e3_diseno_formaleta' && <Entrega3DisenoFormaleta />}
          {seccionActiva === 'e3_transporte' && <Entrega3Transporte />}
          {seccionActiva === 'e3_personal_herramienta' && <Entrega3PersonalHerramienta />}
          {seccionActiva === 'e3_plantas' && <ProcessingPlantsTab />}
          {seccionActiva === 'e3_flujos_previos' && <Entrega3FlujosPrevios />}

          {/* ENTREGA 4 (NUMERALES 4.1 A 4.5) */}
          {seccionActiva === 'e4_programacion' && <Entrega4Programacion />}
          {seccionActiva === 'e4_apu' && <Entrega4APUCostos />}
          {seccionActiva === 'e4_sst' && <Entrega4SeguridadSST />}
          {seccionActiva === 'e4_planos_5d' && <Entrega4Planos5D />}
          {seccionActiva === 'e4_modelo_5d_escrito' && <Entrega4Modelo5DEscrito />}
        </main>

        {/* 5. MODAL INSPECTOR OLED MULTIPESTAÑA Y SINCRONIZACIÓN SHEETS */}
        <SyncOledModal
          modoTenorSincronizado={modoTenorSincronizado}
          setModoTenorSincronizado={setModoTenorSincronizado}
        />

        {/* 6. MODAL FLOTANTE EXPANDIBLE DEL VISOR 3D ESTRUCTURAL */}
        <Building3DModal
          isOpen={is3DModalOpen}
          onClose={() => {
            setIs3DModalOpen(false);
            setIs3DRenderingPaused(true);
          }}
          onFilterTableToLevel={(lvl) => {
            navigateToModuleWithLevel('e2_cantidades', lvl, true);
          }}
          onSyncWithEdtNode={(code) => {
            setSelectedCode(code);
            setSeccionActiva('e1_edt');
          }}
        />

        {/* Toast de Sincronización Automática al Inicio */}
        {showSyncToast && masterSyncResult && (
          <div className="fixed top-20 right-5 z-50 max-w-sm sm:max-w-md bg-slate-900/95 border border-emerald-500/60 shadow-2xl rounded-2xl p-4 text-xs text-slate-200 animate-fadeIn backdrop-blur-md">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-2.5">
                <span className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 shrink-0">
                  <CheckCircle2 className="w-4 h-4" />
                </span>
                <div>
                  <div className="font-bold text-white flex items-center gap-2">
                    <span>Archivo Maestro Sincronizado</span>
                    <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950 px-1.5 py-0.2 rounded border border-emerald-800">
                      {masterSyncResult.timestamp}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-300 mt-0.5">
                    Se leyó y verificó <strong>{masterSyncResult.fileName}</strong> al iniciar la app.
                  </p>
                  <div className="mt-2 font-mono text-[10px] text-emerald-300 bg-slate-950/80 p-2.5 rounded-lg border border-slate-800 space-y-1">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Concreto Total:</span>
                      <strong className="text-emerald-400">{masterSyncResult.totales.concretoM3.toLocaleString('es-CO', { maximumFractionDigits: 2 })} m³</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Acero Total:</span>
                      <strong className="text-cyan-300">{masterSyncResult.totales.aceroKg.toLocaleString('es-CO', { maximumFractionDigits: 2 })} kg</strong>
                    </div>
                    <div className="flex justify-between text-slate-400 border-t border-slate-800 pt-1">
                      <span>Partidas verificadas:</span>
                      <span>{masterSyncResult.records.length} elementos</span>
                    </div>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setShowSyncToast(false)}
                className="text-slate-400 hover:text-white p-1 rounded-md transition"
                title="Cerrar notificación"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* 7. BOTÓN FLOTANTE PERMANENTE DE ACCESO RÁPIDO AL VISOR 3D */}
        <div className="fixed bottom-5 right-5 z-40">
          <button
            onClick={() => setIs3DModalOpen(true)}
            className="flex items-center gap-2.5 px-4 py-2.5 bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-500 hover:from-blue-500 hover:to-cyan-400 text-white rounded-full font-bold text-xs shadow-2xl shadow-cyan-500/40 border border-cyan-400/50 transition-all transform hover:scale-105 active:scale-95 cursor-pointer group"
            title="Abrir Visor 3D Interactivo de Torre 1 Montaña"
          >
            <Box className="w-4 h-4 text-cyan-200 group-hover:rotate-12 transition-transform" />
            <span>Visor 3D</span>
            {active3DLevel && (
              <span className="bg-amber-400 text-slate-950 font-mono text-[10px] px-1.5 py-0.5 rounded-full font-black">
                {active3DLevel}
              </span>
            )}
          </button>
        </div>

        {/* 8. FOOTER TÉCNICO INFORMATIVO */}
        <footer className="bg-slate-950 border-t border-slate-900 py-4 text-xs text-slate-500 mt-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap justify-between items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
              <span>APPPAL ESTRUCTURAL · Control de Entrega de Obra · Torre 1 Montaña</span>
            </div>
            <div className="font-mono text-[11px] text-slate-400">
              Entrega 1 (1.1–1.4) · Entrega 2 (2.1–2.5) · Entrega 3 (3.1–3.7) · Entrega 4 (4.1 Project, 4.2 APU, 4.3 SST, 4.4 Planos 5D, 4.5 Modelo 5D & Trabajo Escrito)
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
