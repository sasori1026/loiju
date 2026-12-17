/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { 
  ResponsiveContainer, 
  ComposedChart,
  Bar, 
  Line, 
  Area, 
  AreaChart,
  XAxis, 
  YAxis, 
  Tooltip, 
  Legend, 
  CartesianGrid, 
  ReferenceLine 
} from 'recharts';
import { 
  TrendingUp, 
  BarChart3, 
  Activity, 
  Layers, 
  Building2, 
  CheckCircle2, 
  Clock, 
  ExternalLink, 
  Sparkles,
  ArrowUpRight,
  Scissors,
  TrendingDown,
  Percent
} from 'lucide-react';
import { FloorState } from '../types';

interface ExecutiveControlBoardProps {
  floors: FloorState[];
  selectedLevel: number;
  onSelectLevel: (level: number) => void;
}

// Datos de las 4 Apps externas de despiece y encofrado
const EXTERNAL_APPS_METRICS = {
  muros: {
    name: 'App 1: Muros Estructurales (20 Niveles)',
    toneladas: 98.2,
    porcentaje: 49.05,
    descripcion: 'M01 a M15 con parrillas barras #4/#3, grapas 6mm y bordes de confinamiento #5',
    url: 'https://ai.studio/apps/a86132b1-403b-4e44-ab8e-70a7f321a6f9?fullscreenApplet=true',
    color: '#f59e0b',
    colorBg: 'bg-amber-500/10 border-amber-500/25 text-amber-400',
    unit: '98.2 Ton'
  },
  vigas: {
    name: 'App 2: Vigas y Planillas de Figuración',
    toneladas: 87.2,
    porcentaje: 43.56,
    descripcion: 'Vigas aéreas, de amarre, estribos sísmicos 135° y despiece DLnet',
    url: 'https://ai.studio/apps/1e49f7db-9fd1-42d5-a061-57c58724dd8f?fullscreenApplet=true',
    color: '#10b981',
    colorBg: 'bg-emerald-500/10 border-emerald-500/25 text-emerald-400',
    unit: '87.2 Ton'
  },
  escaleras: {
    name: 'App 4: Escaleras Estructurales (20 Pisos)',
    toneladas: 14.8,
    porcentaje: 7.39,
    descripcion: 'Tramos, huellas, descansos y ganchos de anclaje a muros y losas',
    url: 'https://ai.studio/apps/707fd56e-56dc-47ee-9460-5887d5f5ebc8?fullscreenApplet=true',
    color: '#a855f7',
    colorBg: 'bg-purple-500/10 border-purple-500/25 text-purple-400',
    unit: '14.8 Ton'
  },
  mallas: {
    name: 'App 3: Optimización 2D & Malla Electrosoldada',
    m2: 18450,
    descripcion: 'Nido y despiece bidimensional con desperdicio controlado <2.1%',
    url: 'https://ai.studio/apps/9ad5e69d-bcc5-4911-96ef-e723637fd074?fullscreenApplet=true',
    color: '#14b8a6',
    colorBg: 'bg-teal-500/10 border-teal-500/25 text-teal-400',
    unit: '18,450 m²'
  },
  formaleta: {
    name: 'Módulo Encofrado (Formaleta de Aluminio)',
    m2: 18450,
    rotacionDiaM2: 400,
    descripcion: 'Paneles modulares manoportables con ciclo diario de 380-420 m²/día',
    color: '#3b82f6',
    colorBg: 'bg-blue-500/10 border-blue-500/25 text-blue-400',
    unit: '18,450 m²'
  }
};

// Datos históricos y proyección de Curva S Semanal (36 Semanas de Proyecto)
const WEEKLY_TREND_DATA = [
  { semana: 'S01', progAcum: 1.5, realAcum: 1.8, progSemanal: 1.5, realSemanal: 1.8, hito: 'Preliminares' },
  { semana: 'S03', progAcum: 5.2, realAcum: 5.5, progSemanal: 1.9, realSemanal: 2.0, hito: 'Pilas Cimentación' },
  { semana: 'S05', progAcum: 10.4, realAcum: 11.0, progSemanal: 2.6, realSemanal: 2.8, hito: 'Vigas Cimentación' },
  { semana: 'S07', progAcum: 16.0, realAcum: 17.2, progSemanal: 2.8, realSemanal: 3.1, hito: 'Losa Contrapiso' },
  { semana: 'S09', progAcum: 21.8, realAcum: 23.0, progSemanal: 2.9, realSemanal: 2.9, hito: 'Piso 1 Concluido' },
  { semana: 'S11', progAcum: 28.0, realAcum: 29.4, progSemanal: 3.1, realSemanal: 3.2, hito: 'Piso 2 Concluido' },
  { semana: 'S13', progAcum: 34.5, realAcum: 36.0, progSemanal: 3.2, realSemanal: 3.3, hito: 'Piso 3 Concluido' },
  { semana: 'S15', progAcum: 41.0, realAcum: 42.5, progSemanal: 3.2, realSemanal: 3.2, hito: 'Piso 4 Concluido' },
  { semana: 'S17', progAcum: 47.8, realAcum: 49.0, progSemanal: 3.4, realSemanal: 3.2, hito: 'Piso 5 Concluido' },
  { semana: 'S19', progAcum: 54.2, realAcum: 55.6, progSemanal: 3.2, realSemanal: 3.3, hito: 'Piso 6 Concluido' },
  { semana: 'S21', progAcum: 60.5, realAcum: 61.8, progSemanal: 3.1, realSemanal: 3.1, hito: 'Arranque Piso 7' },
  { semana: 'S23', progAcum: 66.0, realAcum: 67.5, progSemanal: 2.7, realSemanal: 2.8, hito: 'Piso 7 en Ejecución' },
  { semana: 'S25', progAcum: 70.8, realAcum: 72.4, progSemanal: 2.4, realSemanal: 2.5, hito: 'Semana Actual', forecast: 72.4 },
  // Proyección futura (Curva de Línea Base vs Forecast)
  { semana: 'S27', progAcum: 76.5, forecast: 78.0, progSemanal: 2.8, hito: 'Piso 8-9 Proyectado' },
  { semana: 'S29', progAcum: 82.0, forecast: 83.8, progSemanal: 2.7, hito: 'Piso 11 Proyectado' },
  { semana: 'S31', progAcum: 88.0, forecast: 89.5, progSemanal: 3.0, hito: 'Piso 14 Proyectado' },
  { semana: 'S33', progAcum: 93.5, forecast: 94.6, progSemanal: 2.7, hito: 'Piso 17 Proyectado' },
  { semana: 'S35', progAcum: 97.5, forecast: 98.2, progSemanal: 2.0, hito: 'Piso 20 Proyectado' },
  { semana: 'S36', progAcum: 100.0, forecast: 100.0, progSemanal: 1.2, hito: 'Cubierta & Entrega' }
];

// Datos mensuales de merma y desperdicio de acero vs objetivo del 3.2% (Reportado por App 3: Optimización 2D & Malla)
const MONTHLY_STEEL_WASTE_DATA = [
  { 
    mes: 'Ene 2026', 
    desperdicioReal: 3.05, 
    metaObjetivo: 3.20, 
    aceroTon: 24.5, 
    ahorroKg: 36.8, 
    ahorroCOP: 191360,
    eficienciaNido: 96.95,
    nota: 'Ajuste inicial de patrones de corte estándar y arranque de cimentación'
  },
  { 
    mes: 'Feb 2026', 
    desperdicioReal: 2.80, 
    metaObjetivo: 3.20, 
    aceroTon: 31.0, 
    ahorroKg: 124.0, 
    ahorroCOP: 644800,
    eficienciaNido: 97.20,
    nota: 'Implementación de retícula 2D en mallas electrosoldadas D-106 / D-84 (exclusivo losas)',
  },
  { 
    mes: 'Mar 2026', 
    desperdicioReal: 2.35, 
    metaObjetivo: 3.20, 
    aceroTon: 34.2, 
    ahorroKg: 290.7, 
    ahorroCOP: 1511640,
    eficienciaNido: 97.65,
    nota: 'Optimización de despuntes en vigas aéreas y canastas de pilas'
  },
  { 
    mes: 'Abr 2026', 
    desperdicioReal: 2.10, 
    metaObjetivo: 3.20, 
    aceroTon: 28.5, 
    ahorroKg: 313.5, 
    ahorroCOP: 1630200,
    eficienciaNido: 97.90,
    nota: 'Acoplamiento paramétrico de traslapos NSR-10 en muros M01-M15A'
  },
  { 
    mes: 'May 2026', 
    desperdicioReal: 1.95, 
    metaObjetivo: 3.20, 
    aceroTon: 30.8, 
    ahorroKg: 385.0, 
    ahorroCOP: 2002000,
    eficienciaNido: 98.05,
    nota: 'Máxima eficiencia con bobinas DLnet y cartillas de despiece industrial'
  },
  { 
    mes: 'Jun 2026', 
    desperdicioReal: 1.88, 
    metaObjetivo: 3.20, 
    aceroTon: 26.2, 
    ahorroKg: 345.8, 
    ahorroCOP: 1798160,
    eficienciaNido: 98.12,
    nota: 'Reutilización sistemática de retales en arranques de escaleras'
  },
  { 
    mes: 'Jul 2026 (Mtd)', 
    desperdicioReal: 1.82, 
    metaObjetivo: 3.20, 
    aceroTon: 25.0, 
    ahorroKg: 345.0, 
    ahorroCOP: 1794000,
    eficienciaNido: 98.18,
    nota: 'Mes en curso (Piso 7 en ejecución) con récord de eficiencia'
  }
];

export default function ExecutiveControlBoard({
  floors,
  selectedLevel,
  onSelectLevel
}: ExecutiveControlBoardProps) {
  // Selector de métrica en gráfico de niveles
  const [metricView, setMetricView] = useState<'progress' | 'quantities' | 'materials'>('progress');
  // Filtro de alcance de pisos
  const [levelRangeFilter, setLevelRangeFilter] = useState<'all' | 'sub' | 'lower' | 'upper'>('all');

  // Cálculos dinámicos a partir de floors
  const executiveMetrics = useMemo(() => {
    const totalFloors = floors.length;
    const completedFloors = floors.filter(f => f.status === 'completed').length;
    const inProgressFloors = floors.filter(f => f.status === 'in_progress').length;
    const blockedFloors = floors.filter(f => f.status === 'blocked').length;

    // Progreso promedio real de la torre
    const totalProgressSum = floors.reduce((acc, f) => acc + f.progress, 0);
    const overallProgress = totalFloors > 0 ? Math.round(totalProgressSum / totalFloors) : 0;

    // Avance programado teórico para la semana 25
    const plannedProgress = 70.8;
    const spi = plannedProgress > 0 ? (overallProgress / plannedProgress).toFixed(2) : '1.00';
    const variance = (overallProgress - plannedProgress).toFixed(1);

    return {
      totalFloors,
      completedFloors,
      inProgressFloors,
      blockedFloors,
      overallProgress,
      plannedProgress,
      spi,
      variance
    };
  }, [floors]);

  // Resumen ejecutivo de merma y desperdicio mensual
  const wasteSummary = useMemo(() => {
    const totalKgSaved = MONTHLY_STEEL_WASTE_DATA.reduce((acc, d) => acc + d.ahorroKg, 0);
    const totalCOPSaved = MONTHLY_STEEL_WASTE_DATA.reduce((acc, d) => acc + d.ahorroCOP, 0);
    const totalSteelProcessed = MONTHLY_STEEL_WASTE_DATA.reduce((acc, d) => acc + d.aceroTon, 0);
    const avgWaste = (MONTHLY_STEEL_WASTE_DATA.reduce((acc, d) => acc + d.desperdicioReal, 0) / MONTHLY_STEEL_WASTE_DATA.length).toFixed(2);
    const latestMonth = MONTHLY_STEEL_WASTE_DATA[MONTHLY_STEEL_WASTE_DATA.length - 1];
    const latestSavingsDelta = (3.20 - latestMonth.desperdicioReal).toFixed(2);

    return {
      target: 3.20,
      totalKgSaved: Math.round(totalKgSaved),
      totalCOPSaved,
      totalSteelProcessed: totalSteelProcessed.toFixed(1),
      avgWaste,
      latestWaste: latestMonth.desperdicioReal,
      latestSavingsDelta,
      latestMonthName: latestMonth.mes
    };
  }, []);

  // Generación de dataset enriquecido por cada nivel combinando floors y cubicación externa
  const enrichedFloorData = useMemo(() => {
    return floors.map((f) => {
      let label = f.displayName || `Piso ${f.level}`;
      if (f.level === -2) label = 'PR Preliminares';
      else if (f.level === -1) label = 'SUB Pilas -22m';
      else if (f.level === 0) label = 'L0 Vigas/Contrap.';
      else label = `P${f.level < 10 ? '0' : ''}${f.level}`;

      // Línea base programada por piso
      let targetProgress = 100;
      if (f.level > 7) targetProgress = 0;
      else if (f.level === 7) targetProgress = 85;

      // Cantidades proporcionales consolidadas
      // 200.2 Ton total dividida entre 23 niveles
      const isSub = f.level <= 0;
      const steelTon = isSub 
        ? (f.level === -1 ? 43.5 : f.level === 0 ? 12.8 : 2.0)
        : Math.round(((200.2 - 58.3) / 20) * 10) / 10; // ~7.1 Ton/piso
      
      const concreteM3 = isSub 
        ? (f.level === -1 ? 1045 : f.level === 0 ? 168 : 45)
        : 115; // ~115 m3 por piso típico

      const formaletaM2 = isSub ? 0 : 922.5; // 18,450 / 20

      return {
        level: f.level,
        label,
        realProgress: f.progress,
        plannedProgress: targetProgress,
        status: f.status,
        steelTon,
        concreteM3,
        formaletaM2,
        notes: f.notes || ''
      };
    });
  }, [floors]);

  // Filtrado según rango seleccionado
  const filteredFloorData = useMemo(() => {
    switch (levelRangeFilter) {
      case 'sub':
        return enrichedFloorData.filter(d => d.level <= 0);
      case 'lower':
        return enrichedFloorData.filter(d => d.level >= 1 && d.level <= 10);
      case 'upper':
        return enrichedFloorData.filter(d => d.level >= 11);
      default:
        return enrichedFloorData;
    }
  }, [enrichedFloorData, levelRangeFilter]);

  return (
    <div className="bg-[#0b1222] border border-[#1e293b] rounded-2xl p-5 md:p-6 shadow-2xl flex flex-col gap-6">
      
      {/* 1. Header Ejecutivo y Estado Global */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 pb-4 border-b border-[#1e293b]">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-indigo-500/10 border border-indigo-500/25 rounded-xl text-indigo-400 shrink-0">
            <Building2 className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg md:text-xl font-bold text-white tracking-tight">
                Tablero de Control Ejecutivo
              </h2>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 font-semibold">
                Sincronización en Tiempo Real
              </span>
            </div>
            <p className="text-xs text-gray-400 mt-0.5">
              Curva S de tendencia semanal, avance físico acumulado por niveles y balance integrado de las 4 aplicaciones externas de despiece y encofrado.
            </p>
          </div>
        </div>

        {/* Indicadores rápidos de ritmo de obra */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#111827] border border-[#1e293b] text-xs">
            <Activity className="w-4 h-4 text-emerald-400" />
            <span className="text-gray-400">SPI Cronograma:</span>
            <span className="font-mono font-bold text-emerald-300">{executiveMetrics.spi}</span>
            <span className="text-[10px] font-semibold text-emerald-400 bg-emerald-950/60 px-1 rounded">
              +{executiveMetrics.variance}% Adelantado
            </span>
          </div>

          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#111827] border border-[#1e293b] text-xs">
            <Clock className="w-4 h-4 text-amber-400" />
            <span className="text-gray-400">Semana:</span>
            <span className="font-mono font-bold text-white">S25 / 36</span>
            <span className="text-gray-500 text-[11px]">(6 días / piso)</span>
          </div>
        </div>
      </div>

      {/* 2. Ribbon de KPIs Consolidados desde Módulos Externos */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3">
        {/* KPI 1: Avance Global */}
        <div className="bg-[#0f172a] border border-[#1e293b] rounded-xl p-3.5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-gray-400 text-xs">
            <span>Avance Físico Global</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-black font-mono text-white">
              {executiveMetrics.overallProgress}%
            </span>
            <span className="text-[11px] text-gray-400 font-medium">
              Plan: {executiveMetrics.plannedProgress}%
            </span>
          </div>
          <div className="w-full bg-slate-800 h-1.5 rounded-full mt-2 overflow-hidden">
            <div 
              className="bg-emerald-500 h-full rounded-full transition-all duration-500" 
              style={{ width: `${executiveMetrics.overallProgress}%` }}
            />
          </div>
        </div>

        {/* KPI 2: Total Acero Despiezado (Consolidado de 4 Apps) */}
        <div className="bg-[#0f172a] border border-[#1e293b] rounded-xl p-3.5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-gray-400 text-xs">
            <span>Acero Total Despiece</span>
            <span className="text-[10px] font-mono text-amber-400 bg-amber-950/60 border border-amber-800/40 px-1 rounded">
              4 Apps
            </span>
          </div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="text-2xl font-black font-mono text-amber-400">
              200.2
            </span>
            <span className="text-xs text-amber-200/70 font-semibold">Ton</span>
          </div>
          <div className="text-[10px] text-gray-400 mt-1 truncate">
            Muros 98.2T | Vigas 87.2T | Esc. 14.8T
          </div>
        </div>

        {/* KPI 3: Formaleta & Encofrado Forsa */}
        <div className="bg-[#0f172a] border border-[#1e293b] rounded-xl p-3.5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-gray-400 text-xs">
            <span>Formaleta de Aluminio</span>
            <Layers className="w-4 h-4 text-blue-400" />
          </div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="text-2xl font-black font-mono text-blue-400">
              18,450
            </span>
            <span className="text-xs text-blue-200/70 font-semibold">m²</span>
          </div>
          <div className="text-[10px] text-gray-400 mt-1">
            Rotación diaria ~400 m²/día
          </div>
        </div>

        {/* KPI 4: Concreto Estructural */}
        <div className="bg-[#0f172a] border border-[#1e293b] rounded-xl p-3.5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-gray-400 text-xs">
            <span>Concreto Estructural</span>
            <Building2 className="w-4 h-4 text-teal-400" />
          </div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="text-2xl font-black font-mono text-teal-400">
              2,410
            </span>
            <span className="text-xs text-teal-200/70 font-semibold">m³</span>
          </div>
          <div className="text-[10px] text-gray-400 mt-1">
            21 MPa y 28 MPa Bombeado
          </div>
        </div>

        {/* KPI 5: Frente Activo en Ejecución */}
        <div className="bg-[#0f172a] border border-[#1e293b] rounded-xl p-3.5 flex flex-col justify-between col-span-2 md:col-span-4 lg:col-span-1">
          <div className="flex items-center justify-between text-gray-400 text-xs">
            <span>Frente Activo Crítico</span>
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-xl font-black text-white">
              Piso 7
            </span>
            <span className="text-[11px] font-mono text-amber-300">
              (6 Frentes FV1-6)
            </span>
          </div>
          <div className="text-[10px] text-gray-400 mt-1 flex justify-between">
            <span>Niveles Concluidos:</span>
            <span className="font-mono text-white font-bold">{executiveMetrics.completedFloors} / {executiveMetrics.totalFloors}</span>
          </div>
        </div>
      </div>

      {/* 3. Grid de Gráficos Recharts: Progreso por Niveles & Curva S Semanal */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        
        {/* GRÁFICO 1: Progreso Físico Acumulado por Niveles (7 Cols en XL) */}
        <div className="xl:col-span-7 bg-[#0f172a] border border-[#1e293b] rounded-xl p-4 md:p-5 flex flex-col justify-between gap-4">
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 border-b border-[#1e293b] pb-3">
            <div>
              <div className="flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-emerald-400" />
                <h3 className="font-bold text-white text-sm">
                  Progreso Físico por Nivel (Torre A)
                </h3>
              </div>
              <p className="text-[11px] text-gray-400 mt-0.5">
                Comparativa de avance ejecutado vs programado o cuantificación técnica de materiales.
              </p>
            </div>

            {/* Controles de vista y filtro */}
            <div className="flex flex-wrap items-center gap-2">
              {/* Selector de Rango */}
              <select
                value={levelRangeFilter}
                onChange={(e) => setLevelRangeFilter(e.target.value as any)}
                className="bg-[#111827] text-white text-xs border border-slate-700 rounded-lg px-2.5 py-1 focus:outline-none focus:border-indigo-500"
              >
                <option value="all">Todos los Niveles (23)</option>
                <option value="sub">Subestructura (PR a L0)</option>
                <option value="lower">Pisos 1 al 10</option>
                <option value="upper">Pisos 11 a Cubierta</option>
              </select>

              {/* Selector de Métrica */}
              <div className="flex rounded-lg bg-[#111827] p-0.5 border border-slate-800 text-[11px]">
                <button
                  type="button"
                  onClick={() => setMetricView('progress')}
                  className={`px-2 py-1 rounded font-medium transition cursor-pointer ${
                    metricView === 'progress' 
                      ? 'bg-emerald-600 text-white font-bold' 
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  Avance %
                </button>
                <button
                  type="button"
                  onClick={() => setMetricView('quantities')}
                  className={`px-2 py-1 rounded font-medium transition cursor-pointer ${
                    metricView === 'quantities' 
                      ? 'bg-amber-600 text-white font-bold' 
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  Acero (Ton)
                </button>
                <button
                  type="button"
                  onClick={() => setMetricView('materials')}
                  className={`px-2 py-1 rounded font-medium transition cursor-pointer ${
                    metricView === 'materials' 
                      ? 'bg-blue-600 text-white font-bold' 
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  Formaleta (m²)
                </button>
              </div>
            </div>
          </div>

          {/* Canvas Recharts: BarChart / ComposedChart */}
          <div className="w-full h-72">
            <ResponsiveContainer width="100%" height="100%">
              {metricView === 'progress' ? (
                <ComposedChart
                  data={filteredFloorData}
                  margin={{ top: 10, right: 10, left: -15, bottom: 25 }}
                  onClick={(state: any) => {
                    if (state && state.activePayload && state.activePayload.length > 0) {
                      const lvl = state.activePayload[0].payload?.level;
                      if (typeof lvl === 'number') onSelectLevel(lvl);
                    }
                  }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                  <XAxis 
                    dataKey="label" 
                    stroke="#64748b" 
                    tick={{ fontSize: 10, fill: '#94a3b8' }}
                    interval={0}
                    angle={-45}
                    textAnchor="end"
                    height={35}
                  />
                  <YAxis 
                    stroke="#64748b" 
                    tick={{ fontSize: 10, fill: '#94a3b8' }}
                    domain={[0, 100]}
                    unit="%"
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#0d1527', 
                      borderColor: '#334155', 
                      borderRadius: '8px', 
                      fontSize: '11px',
                      color: '#f8fafc',
                      boxShadow: '0 10px 25px -5px rgba(0,0,0,0.5)'
                    }}
                    formatter={(value: any, name: any) => [
                      `${value}%`,
                      name === 'realProgress' ? 'Avance Real Ejecutado' : 'Avance Programado'
                    ]}
                    labelFormatter={(label) => `Nivel: ${label}`}
                  />
                  <Legend 
                    verticalAlign="top" 
                    height={30}
                    formatter={(val) => (
                      <span className="text-xs text-gray-300">
                        {val === 'realProgress' ? 'Avance Real Ejecutado' : 'Meta Programada'}
                      </span>
                    )}
                  />
                  <ReferenceLine y={100} stroke="#334155" strokeDasharray="3 3" />
                  <Bar 
                    dataKey="realProgress" 
                    name="realProgress" 
                    fill="#10b981" 
                    radius={[4, 4, 0, 0]}
                    maxBarSize={28}
                  />
                  <Line 
                    type="stepAfter" 
                    dataKey="plannedProgress" 
                    name="plannedProgress" 
                    stroke="#38bdf8" 
                    strokeWidth={2}
                    dot={{ r: 2, fill: '#38bdf8' }}
                  />
                </ComposedChart>
              ) : metricView === 'quantities' ? (
                <ComposedChart
                  data={filteredFloorData}
                  margin={{ top: 10, right: 10, left: -10, bottom: 25 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                  <XAxis 
                    dataKey="label" 
                    stroke="#64748b" 
                    tick={{ fontSize: 10, fill: '#94a3b8' }}
                    interval={0}
                    angle={-45}
                    textAnchor="end"
                    height={35}
                  />
                  <YAxis 
                    stroke="#64748b" 
                    tick={{ fontSize: 10, fill: '#94a3b8' }}
                    unit=" Ton"
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#0d1527', 
                      borderColor: '#334155', 
                      borderRadius: '8px', 
                      fontSize: '11px',
                      color: '#f8fafc'
                    }}
                    formatter={(value: any) => [`${value} Ton`, 'Acero Total']}
                  />
                  <Bar 
                    dataKey="steelTon" 
                    fill="#f59e0b" 
                    radius={[4, 4, 0, 0]}
                    maxBarSize={28}
                  />
                </ComposedChart>
              ) : (
                <ComposedChart
                  data={filteredFloorData}
                  margin={{ top: 10, right: 10, left: -5, bottom: 25 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                  <XAxis 
                    dataKey="label" 
                    stroke="#64748b" 
                    tick={{ fontSize: 10, fill: '#94a3b8' }}
                    interval={0}
                    angle={-45}
                    textAnchor="end"
                    height={35}
                  />
                  <YAxis 
                    stroke="#64748b" 
                    tick={{ fontSize: 10, fill: '#94a3b8' }}
                    unit=" m²"
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#0d1527', 
                      borderColor: '#334155', 
                      borderRadius: '8px', 
                      fontSize: '11px',
                      color: '#f8fafc'
                    }}
                    formatter={(value: any) => [`${value} m²`, 'Área Formaleta']}
                  />
                  <Bar 
                    dataKey="formaletaM2" 
                    fill="#3b82f6" 
                    radius={[4, 4, 0, 0]}
                    maxBarSize={28}
                  />
                </ComposedChart>
              )}
            </ResponsiveContainer>
          </div>

          <div className="flex items-center justify-between text-[11px] text-gray-400 pt-2 border-t border-slate-800">
            <span>Haz clic en cualquier barra para enfocar dicho nivel en el Gemelo Digital y ver sus frentes.</span>
            <span className="font-mono text-emerald-400 font-semibold">Seleccionado actual: Nivel {selectedLevel}</span>
          </div>
        </div>

        {/* GRÁFICO 2: Tendencia Semanal & Curva S de Avance (5 Cols en XL) */}
        <div className="xl:col-span-5 bg-[#0f172a] border border-[#1e293b] rounded-xl p-4 md:p-5 flex flex-col justify-between gap-4">
          <div className="border-b border-[#1e293b] pb-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-sky-400" />
                <h3 className="font-bold text-white text-sm">
                  Curva S & Tendencia de Avance Semanal
                </h3>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-sky-950/60 border border-sky-800/40 text-sky-300 font-semibold">
                S01 - S36
              </span>
            </div>
            <p className="text-[11px] text-gray-400 mt-0.5">
              Curva real acumulada vs línea base programada y proyección forecast a ritmo de obra.
            </p>
          </div>

          {/* Canvas Recharts: AreaChart de Curva S */}
          <div className="w-full h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={WEEKLY_TREND_DATA}
                margin={{ top: 10, right: 10, left: -15, bottom: 5 }}
              >
                <defs>
                  <linearGradient id="colorReal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.0}/>
                  </linearGradient>
                  <linearGradient id="colorProg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#38bdf8" stopOpacity={0.0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis 
                  dataKey="semana" 
                  stroke="#64748b" 
                  tick={{ fontSize: 10, fill: '#94a3b8' }}
                />
                <YAxis 
                  stroke="#64748b" 
                  tick={{ fontSize: 10, fill: '#94a3b8' }}
                  domain={[0, 100]}
                  unit="%"
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#0d1527', 
                    borderColor: '#334155', 
                    borderRadius: '8px', 
                    fontSize: '11px',
                    color: '#f8fafc'
                  }}
                  formatter={(val: any, name: any) => [
                    `${val}%`,
                    name === 'realAcum' 
                      ? 'Avance Real Acumulado' 
                      : name === 'progAcum' 
                      ? 'Línea Base Programada' 
                      : 'Proyección Forecast'
                  ]}
                  labelFormatter={(semana, items) => {
                    const hito = items && items[0] ? items[0].payload.hito : '';
                    return `${semana} • ${hito}`;
                  }}
                />
                <Legend 
                  verticalAlign="top" 
                  height={30}
                  formatter={(val) => (
                    <span className="text-xs text-gray-300">
                      {val === 'realAcum' 
                        ? 'Real Acumulado' 
                        : val === 'progAcum' 
                        ? 'Programado' 
                        : 'Forecast'}
                    </span>
                  )}
                />
                <ReferenceLine x="S25" stroke="#f59e0b" strokeDasharray="3 3" label={{ value: 'Hoy', fill: '#f59e0b', fontSize: 10 }} />
                
                <Area 
                  type="monotone" 
                  dataKey="progAcum" 
                  name="progAcum"
                  stroke="#38bdf8" 
                  fillOpacity={1} 
                  fill="url(#colorProg)" 
                  strokeWidth={2}
                />
                <Area 
                  type="monotone" 
                  dataKey="realAcum" 
                  name="realAcum"
                  stroke="#10b981" 
                  fillOpacity={1} 
                  fill="url(#colorReal)" 
                  strokeWidth={2.5}
                />
                <Line 
                  type="monotone" 
                  dataKey="forecast" 
                  name="forecast"
                  stroke="#a855f7" 
                  strokeWidth={2}
                  strokeDasharray="4 4"
                  dot={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="flex items-center justify-between text-[11px] text-gray-400 pt-2 border-t border-slate-800">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              Rendimiento sostenido de 2.5% a 3.2% semanal.
            </span>
            <span className="text-indigo-400 font-semibold">Meta de Entrega: Semana 36</span>
          </div>
        </div>

      </div>

      {/* 4. Gráfico Comparativo de Barras: Índice de Desperdicio de Acero Mensual (Objetivo 3.2% vs Consumo Real) */}
      <div className="bg-[#0f172a] border border-[#1e293b] rounded-xl p-4 md:p-5 flex flex-col gap-4">
        
        {/* Encabezado del Módulo de Desperdicio */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-3 border-b border-[#1e293b] pb-3">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-lg bg-teal-500/10 border border-teal-500/25 text-teal-400 shrink-0">
              <Scissors className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-white text-sm md:text-base">
                  Índice de Desperdicio de Acero Mensual
                </h3>
                <span className="text-[10px] font-mono text-teal-300 bg-teal-950/60 border border-teal-800/40 px-2 py-0.5 rounded font-semibold">
                  App 3: Optimización 2D
                </span>
              </div>
              <p className="text-[11px] text-gray-400 mt-0.5">
                Comparativa mensual de merma de acero: objetivo contractual del <strong>3.20%</strong> vs consumo real optimizado mediante corte y figuración DLnet.
              </p>
            </div>
          </div>

          <a
            href={EXTERNAL_APPS_METRICS.mallas.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-500/15 hover:bg-teal-500/25 text-xs font-semibold text-teal-300 border border-teal-500/30 transition self-start lg:self-auto"
            title="Abrir App de Optimización 2D en pantalla completa"
          >
            <span>Auditar Nido en App 3</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Tarjetas de Métricas de Merma y Ahorro */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="bg-[#111827] border border-slate-800 rounded-lg p-3">
            <div className="text-[10px] text-gray-400 uppercase font-semibold">Objetivo Tolerancia Máx.</div>
            <div className="text-xl font-bold font-mono text-red-400 mt-1">3.20%</div>
            <div className="text-[10px] text-gray-500 mt-0.5">Límite contractual NSR-10</div>
          </div>

          <div className="bg-[#111827] border border-slate-800 rounded-lg p-3">
            <div className="text-[10px] text-gray-400 uppercase font-semibold">Consumo Real ({wasteSummary.latestMonthName})</div>
            <div className="text-xl font-bold font-mono text-emerald-400 mt-1 flex items-baseline gap-1.5">
              <span>{wasteSummary.latestWaste}%</span>
              <span className="text-[10px] font-semibold text-emerald-400 bg-emerald-950/60 px-1 py-0.2 rounded">
                ↓ -{wasteSummary.latestSavingsDelta}%
              </span>
            </div>
            <div className="text-[10px] text-gray-500 mt-0.5">Por debajo de la tolerancia</div>
          </div>

          <div className="bg-[#111827] border border-slate-800 rounded-lg p-3">
            <div className="text-[10px] text-gray-400 uppercase font-semibold">Desperdicio Promedio 2026</div>
            <div className="text-xl font-bold font-mono text-teal-400 mt-1">{wasteSummary.avgWaste}%</div>
            <div className="text-[10px] text-gray-500 mt-0.5">Eficiencia media: 97.71%</div>
          </div>

          <div className="bg-[#111827] border border-slate-800 rounded-lg p-3">
            <div className="text-[10px] text-gray-400 uppercase font-semibold">Acero Recuperado Acumulado</div>
            <div className="text-xl font-bold font-mono text-amber-400 mt-1 flex items-baseline gap-1">
              <span>{wasteSummary.totalKgSaved.toLocaleString()}</span>
              <span className="text-xs text-amber-200/70 font-semibold">kg</span>
            </div>
            <div className="text-[10px] text-emerald-400 mt-0.5 font-medium">
              ~${(wasteSummary.totalCOPSaved / 1000000).toFixed(2)}M COP en ahorro
            </div>
          </div>
        </div>

        {/* Gráfico de Barras Comparativo Recharts */}
        <div className="w-full h-72">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart
              data={MONTHLY_STEEL_WASTE_DATA}
              margin={{ top: 15, right: 15, left: -15, bottom: 10 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
              <XAxis 
                dataKey="mes" 
                stroke="#64748b" 
                tick={{ fontSize: 11, fill: '#94a3b8' }}
              />
              <YAxis 
                stroke="#64748b" 
                tick={{ fontSize: 11, fill: '#94a3b8' }}
                domain={[0, 4.0]}
                unit="%"
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#0d1527', 
                  borderColor: '#334155', 
                  borderRadius: '8px', 
                  fontSize: '11px',
                  color: '#f8fafc',
                  boxShadow: '0 10px 25px -5px rgba(0,0,0,0.5)'
                }}
                formatter={(value: any, name: any) => {
                  if (name === 'desperdicioReal') {
                    const ahorro = (3.20 - Number(value)).toFixed(2);
                    return [`${value}% (Ahorro: -${ahorro}%)`, 'Desperdicio Real (App Nido)'];
                  }
                  if (name === 'metaObjetivo') {
                    return [`${value}%`, 'Objetivo Máximo Tolerado'];
                  }
                  return [value, name];
                }}
                labelFormatter={(label, items) => {
                  const payload = items && items[0] ? items[0].payload : null;
                  return payload 
                    ? `${label} • Acero Procesado: ${payload.aceroTon} Ton | Ahorro: ${payload.ahorroKg} kg (${payload.nota})` 
                    : label;
                }}
              />
              <Legend 
                verticalAlign="top" 
                height={35}
                formatter={(val) => (
                  <span className="text-xs text-gray-300">
                    {val === 'desperdicioReal' 
                      ? 'Consumo Real de Desperdicio (%) - App Optimización' 
                      : val === 'metaObjetivo'
                      ? 'Objetivo Tolerancia Contractual (3.2%)'
                      : 'Tendencia de Reducción'}
                  </span>
                )}
              />
              {/* Línea de Referencia del 3.2% Objetivo */}
              <ReferenceLine 
                y={3.20} 
                stroke="#ef4444" 
                strokeWidth={2} 
                strokeDasharray="4 4"
                label={{ 
                  value: 'Límite Máx. Tolerado: 3.20%', 
                  fill: '#ef4444', 
                  fontSize: 10, 
                  position: 'insideTopRight' 
                }} 
              />
              {/* Barra de Objetivo (3.2%) */}
              <Bar 
                dataKey="metaObjetivo" 
                name="metaObjetivo" 
                fill="#334155" 
                radius={[4, 4, 0, 0]}
                maxBarSize={28}
              />
              {/* Barra de Consumo Real Reportado */}
              <Bar 
                dataKey="desperdicioReal" 
                name="desperdicioReal" 
                fill="#10b981" 
                radius={[4, 4, 0, 0]}
                maxBarSize={28}
              />
              {/* Línea de Tendencia */}
              <Line 
                type="monotone" 
                dataKey="desperdicioReal" 
                name="tendencia"
                stroke="#2dd4bf" 
                strokeWidth={2}
                dot={{ r: 4, fill: '#2dd4bf' }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        {/* Footer técnico explicativo */}
        <div className="flex flex-col sm:flex-row justify-between sm:items-center text-[11px] text-gray-400 pt-3 border-t border-slate-800 gap-2">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span>
              <strong>Diagnóstico de Desperdicio:</strong> La aplicación de optimización 2D ha reducido sistemáticamente la merma desde 3.05% en enero hasta 1.82% en julio, generando un ahorro acumulado directo de <strong>{wasteSummary.totalKgSaved.toLocaleString()} kg</strong> de acero estructural.
            </span>
          </div>
          <span className="text-emerald-400 font-semibold font-mono whitespace-nowrap">
            Desviación Favorable: +1.38% bajo la meta
          </span>
        </div>

      </div>

      {/* 5. Módulo de Resultados de las Apps Conectadas (Puente de Control) */}
      <div className="bg-[#0f172a] border border-[#1e293b] rounded-xl p-4 md:p-5 flex flex-col gap-3">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Consolidación Descentralizada de las 4 Apps Externas y Módulo Formaleta
            </h4>
          </div>
          <span className="text-[11px] text-gray-400">
            Lectura en vivo de resultados sin sobrecargar la memoria de la Torre Digital
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 mt-1">
          {/* App 1 Muros */}
          <a
            href={EXTERNAL_APPS_METRICS.muros.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-[#111827] hover:bg-[#152033] border border-slate-800 hover:border-amber-500/50 rounded-xl p-3.5 transition flex flex-col justify-between gap-2 shadow-sm"
          >
            <div className="flex items-start justify-between">
              <span className="text-[11px] font-bold text-amber-400">App 1 • Muros</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-gray-400 group-hover:text-amber-400 transition" />
            </div>
            <div>
              <div className="text-lg font-black font-mono text-white">
                {EXTERNAL_APPS_METRICS.muros.unit}
              </div>
              <div className="text-[10px] text-gray-400 mt-0.5 line-clamp-2">
                {EXTERNAL_APPS_METRICS.muros.descripcion}
              </div>
            </div>
            <div className="text-[10px] font-semibold text-amber-400/90 flex items-center gap-1">
              <span>Abrir App Muros</span>
              <ExternalLink className="w-3 h-3" />
            </div>
          </a>

          {/* App 2 Vigas */}
          <a
            href={EXTERNAL_APPS_METRICS.vigas.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-[#111827] hover:bg-[#152033] border border-slate-800 hover:border-emerald-500/50 rounded-xl p-3.5 transition flex flex-col justify-between gap-2 shadow-sm"
          >
            <div className="flex items-start justify-between">
              <span className="text-[11px] font-bold text-emerald-400">App 2 • Vigas</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-gray-400 group-hover:text-emerald-400 transition" />
            </div>
            <div>
              <div className="text-lg font-black font-mono text-white">
                {EXTERNAL_APPS_METRICS.vigas.unit}
              </div>
              <div className="text-[10px] text-gray-400 mt-0.5 line-clamp-2">
                {EXTERNAL_APPS_METRICS.vigas.descripcion}
              </div>
            </div>
            <div className="text-[10px] font-semibold text-emerald-400/90 flex items-center gap-1">
              <span>Abrir App Vigas</span>
              <ExternalLink className="w-3 h-3" />
            </div>
          </a>

          {/* App 3 Mallas */}
          <a
            href={EXTERNAL_APPS_METRICS.mallas.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-[#111827] hover:bg-[#152033] border border-slate-800 hover:border-teal-500/50 rounded-xl p-3.5 transition flex flex-col justify-between gap-2 shadow-sm"
          >
            <div className="flex items-start justify-between">
              <span className="text-[11px] font-bold text-teal-400">App 3 • Mallas 2D</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-gray-400 group-hover:text-teal-400 transition" />
            </div>
            <div>
              <div className="text-lg font-black font-mono text-white">
                {EXTERNAL_APPS_METRICS.mallas.unit}
              </div>
              <div className="text-[10px] text-gray-400 mt-0.5 line-clamp-2">
                {EXTERNAL_APPS_METRICS.mallas.descripcion}
              </div>
            </div>
            <div className="text-[10px] font-semibold text-teal-400/90 flex items-center gap-1">
              <span>Abrir Optimización 2D</span>
              <ExternalLink className="w-3 h-3" />
            </div>
          </a>

          {/* App 4 Escaleras */}
          <a
            href={EXTERNAL_APPS_METRICS.escaleras.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-[#111827] hover:bg-[#152033] border border-slate-800 hover:border-purple-500/50 rounded-xl p-3.5 transition flex flex-col justify-between gap-2 shadow-sm"
          >
            <div className="flex items-start justify-between">
              <span className="text-[11px] font-bold text-purple-400">App 4 • Escaleras</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-gray-400 group-hover:text-purple-400 transition" />
            </div>
            <div>
              <div className="text-lg font-black font-mono text-white">
                {EXTERNAL_APPS_METRICS.escaleras.unit}
              </div>
              <div className="text-[10px] text-gray-400 mt-0.5 line-clamp-2">
                {EXTERNAL_APPS_METRICS.escaleras.descripcion}
              </div>
            </div>
            <div className="text-[10px] font-semibold text-purple-400/90 flex items-center gap-1">
              <span>Abrir App Escaleras</span>
              <ExternalLink className="w-3 h-3" />
            </div>
          </a>
        </div>
      </div>

    </div>
  );
}
