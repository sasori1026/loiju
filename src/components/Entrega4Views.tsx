/**
 * APPPAL ESTRUCTURAL - TORRE 1 MONTAÑA
 * Vistas Limpias por Numeral para la ENTREGA 4 (Numerales 4.1 a 4.5)
 *
 * 4.1 Programación de la ejecución - MS Project (Gantt interactivo, ruta crítica y precedencias FC/CC/FF)
 * 4.2 Definición de APU - Costos Directos (COP, vinculados dinámicamente a Cantidades E2)
 * 4.3 Definición y planificación de medidas de Seguridad Industrial (SST)
 * 4.4 Identificación de planos de ejecución utilizados - Modelado 5D
 * 4.5 Modelo 5D (Simulador 3D+Tiempo+Costo Curva S) y Recopilación en Trabajo Escrito (.pdf)
 */

import React, { useState, useMemo, useEffect } from 'react';
import {
  HardHat,
  Layers,
  FileText,
  Upload,
  ExternalLink,
  Search,
  Play,
  Pause,
  RotateCcw,
  ChevronDown,
  ChevronRight,
  Box,
  Download,
  AlertTriangle,
  CheckCircle2,
  GitBranch
} from 'lucide-react';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { useSharedData, OledSheetTabId } from '../context/SharedDataContext';
import { ComputedCPMTask, ComputedAPUItem } from '../services/entrega4SyncService';
import { Building3DViewer } from './Building3DViewer';
import { MASTER_OLED_DATABASE } from '../data/verifiedMasterData';

const formatCOP = (value: number) =>
  new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0
  }).format(Math.round(value));

const formatCompactCOP = (value: number) => {
  if (value >= 1_000_000_000) return `$${(value / 1_000_000_000).toFixed(2)} mil M`;
  if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(1)} M`;
  return formatCOP(value);
};

// ============================================================================
// HEADER COMPARTIDO ENTREGA 4 (LIMPIO · CON BOTÓN SYNC E4 Y VÍNCULO OLED)
// ============================================================================

interface Entrega4HeaderProps {
  numeral: string;
  titulo: string;
  subtitulo: string;
  oledSheet: OledSheetTabId;
  oledTitle: string;
}

const Entrega4Header: React.FC<Entrega4HeaderProps> = ({
  numeral,
  titulo,
  subtitulo,
  oledSheet,
  oledTitle
}) => {
  const { openOledSheet, entrega4SyncState, entrega4CrossMetrics } = useSharedData();

  const sourceLabel =
    entrega4SyncState.sourceMode === 'ms_project_xml'
      ? `MS Project XML: ${entrega4SyncState.fileName}`
      : entrega4SyncState.sourceMode === 'google_sheets'
        ? 'Google Sheets E4 (En Vivo)'
        : entrega4SyncState.sourceMode === 'local_file'
          ? `Archivo E4: ${entrega4SyncState.fileName}`
          : 'Base Oficial E4 (Hasta subir archivo)';

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 sm:p-5">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 font-mono mb-1">
            <span className="text-rose-400 font-semibold">Entrega 4 · Numeral {numeral}</span>
            <span aria-hidden="true">·</span>
            <span>Torre 1 Montaña</span>
            <span aria-hidden="true">·</span>
            <span className="text-slate-300">{sourceLabel}</span>
          </div>
          <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight text-balance">
            {titulo}
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">{subtitulo}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => openOledSheet('sync_sheets', '', 'Sincronización Canal C · Entrega 4')}
            className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-rose-300 hover:text-white border border-slate-700 text-xs font-semibold transition cursor-pointer whitespace-nowrap shrink-0"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Sync Archivo E4</span>
          </button>

          <button
            type="button"
            onClick={() => openOledSheet(oledSheet, '', oledTitle)}
            className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold transition cursor-pointer whitespace-nowrap shrink-0"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Ver Tablas en OLED</span>
          </button>
        </div>
      </div>

      <div className="mt-3 pt-3 border-t border-slate-800/80 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] font-mono text-slate-400 tabular-nums">
        <span>
          Ref. E2: <strong className="text-emerald-400">{entrega4CrossMetrics.concretoTotalM3.toLocaleString('es-CO', { maximumFractionDigits: 2 })} m³</strong> concreto
        </span>
        <span aria-hidden="true">·</span>
        <span>
          <strong className="text-cyan-300">{entrega4CrossMetrics.aceroTotalTon.toFixed(2)} Ton</strong> acero
        </span>
        <span aria-hidden="true">·</span>
        <span>
          Duración CPM: <strong className="text-white">{entrega4CrossMetrics.duracionTotalDias} días ({entrega4CrossMetrics.duracionTotalSemanas} sem.)</strong>
        </span>
        <span aria-hidden="true">·</span>
        <span>
          Costo Directo E4: <strong className="text-amber-300">{formatCOP(entrega4CrossMetrics.costoDirectoTotalCOP)}</strong>
        </span>
      </div>
    </div>
  );
};

// ============================================================================
// 4.1 PROGRAMACIÓN DE LA EJECUCIÓN (GANTT INTERACTIVO + RUTA CRÍTICA PROJECT)
// ============================================================================

export const Entrega4Programacion: React.FC = () => {
  const { entrega4CrossMetrics, openOledSheet, setIs3DModalOpen, setActive3DLevel } = useSharedData();
  const { tareasCPM, duracionTotalDias, duracionTotalSemanas, cantidadCriticas, cantidadSimultaneas, cantidadParalelas } =
    entrega4CrossMetrics;

  const [frenteFilter, setFrenteFilter] = useState<string>('Todos');
  const [modoFilter, setModoFilter] = useState<'todas' | 'critica' | 'simultanea_paralela'>('todas');
  const [escala, setEscala] = useState<'semanas' | 'dias'>('semanas');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTaskId, setSelectedTaskId] = useState<string>(tareasCPM[0]?.id || 'T-01');

  const frentes = ['Todos', 'Torre General', 'Frente 1 (Ejes 1-9)', 'Frente 2 (Ejes 10-17)', 'Frente 3 (Ejes 18-25)', 'Frente 4 (Ejes 26-34)'];

  const filteredTasks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return tareasCPM.filter((t) => {
      if (frenteFilter !== 'Todos' && t.frente !== frenteFilter) return false;
      if (modoFilter === 'critica' && !t.esCritica) return false;
      if (modoFilter === 'simultanea_paralela' && !t.esSimultanea && !t.esParalela) return false;
      if (q) {
        return (
          t.id.toLowerCase().includes(q) ||
          t.wbs.toLowerCase().includes(q) ||
          t.nombre.toLowerCase().includes(q) ||
          t.capitulo.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [tareasCPM, frenteFilter, modoFilter, searchQuery]);

  const selectedTask: ComputedCPMTask | undefined = useMemo(
    () => tareasCPM.find((t) => t.id === selectedTaskId) || filteredTasks[0] || tareasCPM[0],
    [tareasCPM, selectedTaskId, filteredTasks]
  );

  const totalColumns = escala === 'semanas' ? duracionTotalSemanas : duracionTotalDias;
  const columnWidthPx = escala === 'semanas' ? 28 : 14;
  const chartWidthPx = Math.max(520, totalColumns * columnWidthPx);

  return (
    <div className="space-y-5">
      <Entrega4Header
        numeral="4.1"
        titulo="Programación de la Ejecución · MS Project (CPM y Precedencias)"
        subtitulo="Cronograma maestro con cálculo de ruta crítica, actividades precedentes (FC), simultáneas (CC) y paralelas (FF) por frente de trabajo."
        oledSheet="e4_project_cronograma"
        oledTitle="Hoja 12 · Programación MS Project & CPM"
      />

      {/* KPI Strip de Cronograma */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <div className="text-xs text-slate-400 font-medium">Duración Total Proyecto</div>
          <div className="text-2xl font-bold text-white font-mono tabular-nums mt-1">
            {duracionTotalDias} <span className="text-xs font-normal text-slate-400">días háb.</span>
          </div>
          <div className="text-[11px] text-slate-400 font-mono mt-1 tabular-nums">
            {duracionTotalSemanas} semanas · 5 d/sem
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <div className="text-xs text-slate-400 font-medium">Ruta Crítica (Holgura 0)</div>
          <div className="text-2xl font-bold text-rose-400 font-mono tabular-nums mt-1">
            {cantidadCriticas} <span className="text-xs font-normal text-slate-400">de {tareasCPM.length} tareas</span>
          </div>
          <div className="text-[11px] text-slate-400 font-mono mt-1">
            Subestructura + Tren P-01 a P-20
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <div className="text-xs text-slate-400 font-medium">Actividades Simultáneas (CC)</div>
          <div className="text-2xl font-bold text-cyan-300 font-mono tabular-nums mt-1">
            {cantidadSimultaneas}
          </div>
          <div className="text-[11px] text-slate-400 font-mono mt-1">
            Traslapes Comienzo-Comienzo
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <div className="text-xs text-slate-400 font-medium">Actividades Paralelas (FF)</div>
          <div className="text-2xl font-bold text-emerald-400 font-mono tabular-nums mt-1">
            {cantidadParalelas}
          </div>
          <div className="text-[11px] text-slate-400 font-mono mt-1">
            Frentes y escaleras en paralelo
          </div>
        </div>
      </div>

      {/* Controles y Filtros del Gantt */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar tarea o WBS..."
              className="bg-slate-950 border border-slate-800 rounded-lg pl-8 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500 w-48"
            />
          </div>

          <select
            value={frenteFilter}
            onChange={(e) => setFrenteFilter(e.target.value)}
            className="bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
          >
            {frentes.map((f) => (
              <option key={f} value={f}>
                {f}
              </option>
            ))}
          </select>

          <div className="flex items-center gap-1 p-1 bg-slate-950 border border-slate-800 rounded-lg">
            <button
              type="button"
              onClick={() => setModoFilter('todas')}
              className={`px-2.5 py-1 rounded text-xs font-medium transition cursor-pointer whitespace-nowrap shrink-0 ${
                modoFilter === 'todas' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              Todas ({tareasCPM.length})
            </button>
            <button
              type="button"
              onClick={() => setModoFilter('critica')}
              className={`px-2.5 py-1 rounded text-xs font-medium transition cursor-pointer whitespace-nowrap shrink-0 ${
                modoFilter === 'critica' ? 'bg-rose-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              Ruta Crítica ({cantidadCriticas})
            </button>
            <button
              type="button"
              onClick={() => setModoFilter('simultanea_paralela')}
              className={`px-2.5 py-1 rounded text-xs font-medium transition cursor-pointer whitespace-nowrap shrink-0 ${
                modoFilter === 'simultanea_paralela' ? 'bg-cyan-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              Simultáneas / Paralelas
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 p-1 bg-slate-950 border border-slate-800 rounded-lg text-xs">
            <button
              type="button"
              onClick={() => setEscala('semanas')}
              className={`px-2.5 py-1 rounded font-medium cursor-pointer whitespace-nowrap shrink-0 ${
                escala === 'semanas' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              Escala Semanas
            </button>
            <button
              type="button"
              onClick={() => setEscala('dias')}
              className={`px-2.5 py-1 rounded font-medium cursor-pointer whitespace-nowrap shrink-0 ${
                escala === 'dias' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              Escala Días
            </button>
          </div>
        </div>
      </div>

      {/* Diagrama de Gantt Interactivo */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
        <div className="px-4 py-2.5 bg-slate-950 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-400">
          <div className="flex items-center gap-4">
            <span className="text-rose-400 font-semibold">Rojo: Ruta Crítica (Holgura 0d)</span>
            <span className="text-cyan-400 font-semibold">Cian: Simultánea (CC) / Paralela (FF)</span>
            <span className="text-emerald-400 font-semibold">Esmeralda: Holgura &gt; 0d</span>
            <span className="text-amber-400 font-semibold">Rombo: Hito Project</span>
          </div>
          <span>Clic en barra para inspeccionar precedencias</span>
        </div>

        <div className="overflow-x-auto">
          <div className="min-w-[980px]">
            {/* Encabezado Gantt */}
            <div className="flex border-b border-slate-800 bg-slate-950 text-[11px] font-mono text-slate-400">
              <div className="w-[410px] shrink-0 grid grid-cols-[54px_1fr_64px_92px] gap-2 px-3 py-2 border-r border-slate-800">
                <span>WBS</span>
                <span>Actividad</span>
                <span className="text-right">Dur.</span>
                <span>Predec.</span>
              </div>
              <div className="flex-1 overflow-hidden">
                <div className="flex" style={{ width: `${chartWidthPx}px` }}>
                  {Array.from({ length: totalColumns }, (_, i) => {
                    const num = i + 1;
                    const showLabel = escala === 'semanas' || num % 5 === 1;
                    return (
                      <div
                        key={num}
                        style={{ width: `${columnWidthPx}px` }}
                        className="shrink-0 border-r border-slate-800/60 py-2 text-center text-[10px] tabular-nums"
                      >
                        {showLabel ? (escala === 'semanas' ? `S${num}` : `D${num}`) : ''}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Filas del Gantt */}
            <div className="divide-y divide-slate-800/70">
              {filteredTasks.map((task) => {
                const isSelected = selectedTask?.id === task.id;
                const leftPx =
                  escala === 'semanas'
                    ? (task.inicioDia / 5) * columnWidthPx
                    : task.inicioDia * columnWidthPx;
                const rawWidthPx =
                  escala === 'semanas'
                    ? (Math.max(1, task.duracionDias) / 5) * columnWidthPx
                    : Math.max(1, task.duracionDias) * columnWidthPx;
                const barWidthPx = task.esHito ? 14 : Math.max(10, rawWidthPx);

                const barColorClass = task.esCritica
                  ? 'bg-rose-600 hover:bg-rose-500 border-rose-400/50'
                  : task.esSimultanea || task.esParalela
                    ? 'bg-cyan-600 hover:bg-cyan-500 border-cyan-400/50'
                    : 'bg-emerald-600 hover:bg-emerald-500 border-emerald-400/50';

                const predLabel =
                  task.predecesoras.length > 0
                    ? task.predecesoras
                        .map((p) => `${p.taskId}(${p.tipo}${p.lagDias !== 0 ? (p.lagDias > 0 ? `+${p.lagDias}` : p.lagDias) : ''})`)
                        .join(', ')
                    : 'Inicio';

                return (
                  <div
                    key={task.id}
                    onClick={() => setSelectedTaskId(task.id)}
                    className={`flex items-center cursor-pointer transition-colors ${
                      isSelected ? 'bg-slate-800/80' : 'hover:bg-slate-900/80'
                    }`}
                  >
                    <div className="w-[410px] shrink-0 grid grid-cols-[54px_1fr_64px_92px] gap-2 px-3 py-2.5 border-r border-slate-800 items-center text-xs">
                      <span className="font-mono text-slate-400 tabular-nums">{task.wbs}</span>
                      <div className="min-w-0">
                        <div className="font-medium text-white truncate" title={task.nombre}>
                          {task.nombre}
                        </div>
                        <div className="text-[10px] text-slate-400 truncate">
                          {task.id} · {task.frente}
                        </div>
                      </div>
                      <span className="text-right font-mono tabular-nums text-slate-200">
                        {task.esHito ? '0 d' : `${task.duracionDias} d`}
                      </span>
                      <span className="font-mono text-[10px] text-slate-400 truncate" title={predLabel}>
                        {predLabel}
                      </span>
                    </div>

                    {/* Barra Temporal */}
                    <div className="flex-1 relative h-11 flex items-center" style={{ width: `${chartWidthPx}px` }}>
                      <div
                        className="absolute inset-0 flex pointer-events-none"
                        style={{ width: `${chartWidthPx}px` }}
                      >
                        {Array.from({ length: totalColumns }, (_, idx) => (
                          <div
                            key={idx}
                            style={{ width: `${columnWidthPx}px` }}
                            className="h-full border-r border-slate-800/35 shrink-0"
                          />
                        ))}
                      </div>

                      {task.esHito ? (
                        <div
                          style={{ left: `${Math.max(4, leftPx)}px` }}
                          className="absolute w-3.5 h-3.5 bg-amber-400 rotate-45 border border-amber-200"
                          title={`${task.nombre} (Día ${task.inicioDia})`}
                        />
                      ) : (
                        <div
                          style={{ left: `${leftPx}px`, width: `${barWidthPx}px` }}
                          className={`absolute h-6 rounded border ${barColorClass} flex items-center justify-between px-2 text-[10px] font-mono text-white tabular-nums transition-all`}
                          title={`${task.nombre}: Día ${task.inicioDia} a ${task.finDia} (Holgura ${task.holguraDias}d)`}
                        >
                          <span className="truncate">
                            D{task.inicioDia}–D{task.finDia}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}

              {filteredTasks.length === 0 && (
                <div className="p-8 text-center text-xs text-slate-400">
                  No hay tareas que coincidan con el filtro aplicado.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Inspector de Tarea Seleccionada */}
      {selectedTask && (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 sm:p-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-3 border-b border-slate-800">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-400 mb-1">
                <span className="text-white font-semibold">{selectedTask.id}</span>
                <span aria-hidden="true">·</span>
                <span>WBS {selectedTask.wbs}</span>
                <span aria-hidden="true">·</span>
                <span className={selectedTask.esCritica ? 'text-rose-400 font-semibold' : 'text-emerald-400'}>
                  {selectedTask.esCritica ? 'Ruta Crítica' : `Holgura Total: ${selectedTask.holguraDias} días`}
                </span>
                {(selectedTask.esSimultanea || selectedTask.esParalela) && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-cyan-300">
                      {selectedTask.esSimultanea ? 'Simultánea (CC)' : ''}
                      {selectedTask.esSimultanea && selectedTask.esParalela ? ' / ' : ''}
                      {selectedTask.esParalela ? 'Paralela (FF)' : ''}
                    </span>
                  </>
                )}
              </div>
              <h3 className="text-base font-bold text-white">{selectedTask.nombre}</h3>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {selectedTask.niveles3D.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setActive3DLevel(selectedTask.niveles3D[0]);
                    setIs3DModalOpen(true);
                  }}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-300 text-xs font-semibold border border-slate-700 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Box className="w-3.5 h-3.5" />
                  <span>Ver Nivel {selectedTask.niveles3D[0]} en 3D</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => openOledSheet('e4_project_cronograma', selectedTask.id, 'Hoja 12 · Cronograma Project')}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 cursor-pointer whitespace-nowrap shrink-0"
              >
                <GitBranch className="w-3.5 h-3.5" />
                <span>Inspeccionar en OLED</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-4 pt-4 text-xs">
            <div>
              <div className="text-slate-400">Inicio / Fin Temprano</div>
              <div className="font-mono text-white font-semibold tabular-nums mt-0.5">
                Día {selectedTask.inicioDia} → Día {selectedTask.finDia}
              </div>
            </div>
            <div>
              <div className="text-slate-400">Inicio / Fin Tardío</div>
              <div className="font-mono text-slate-200 tabular-nums mt-0.5">
                Día {selectedTask.inicioTardio} → Día {selectedTask.finTardio}
              </div>
            </div>
            <div>
              <div className="text-slate-400">Ventana Semanal</div>
              <div className="font-mono text-cyan-300 tabular-nums mt-0.5">
                Sem {selectedTask.semanaInicio} – Sem {selectedTask.semanaFin}
              </div>
            </div>
            <div>
              <div className="text-slate-400">Cuadrilla / Frente</div>
              <div className="text-slate-200 mt-0.5">{selectedTask.cuadrillaAsignada}</div>
            </div>
            <div>
              <div className="text-slate-400">APU Vinculado</div>
              <div className="font-mono text-amber-300 mt-0.5">{selectedTask.codigoAPURef}</div>
            </div>
            <div>
              <div className="text-slate-400">Precedencias Project</div>
              <div className="font-mono text-slate-200 mt-0.5">
                {selectedTask.predecesoras.length > 0
                  ? selectedTask.predecesoras
                      .map((p) => `${p.taskId} [${p.tipo}${p.lagDias !== 0 ? (p.lagDias > 0 ? `+${p.lagDias}d` : `${p.lagDias}d`) : ''}]`)
                      .join(' · ')
                  : 'Actividad Inicial'}
              </div>
            </div>
          </div>
          <p className="text-xs text-slate-400 mt-3 pt-3 border-t border-slate-800/60">
            Nota técnica: {selectedTask.notasProject}
          </p>
        </div>
      )}
    </div>
  );
};

// ============================================================================
// 4.2 DEFINICIÓN DE APU - COSTOS DIRECTOS (CÁLCULO DINÁMICO E2 × APU COP)
// ============================================================================

export const Entrega4APUCostos: React.FC = () => {
  const {
    entrega4CrossMetrics,
    apuPriceOverrides,
    updateApuInsumoPrice,
    resetApuPriceOverrides
  } = useSharedData();

  const {
    apusCalculados,
    costoDirectoTotalCOP,
    costoDirectoPorM2COP,
    resumenCategoriasCOP,
    areaBaseM2
  } = entrega4CrossMetrics;

  const [expandedCodes, setExpandedCodes] = useState<Record<string, boolean>>({
    'APU-02': true,
    'APU-04': true
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [capituloFilter, setCapituloFilter] = useState('Todos');

  const capitulos = useMemo(
    () => ['Todos', ...Array.from(new Set(apusCalculados.map((a) => a.capitulo)))],
    [apusCalculados]
  );

  const filteredAPUs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return apusCalculados.filter((a) => {
      if (capituloFilter !== 'Todos' && a.capitulo !== capituloFilter) return false;
      if (q) {
        return (
          a.codigo.toLowerCase().includes(q) ||
          a.descripcion.toLowerCase().includes(q) ||
          a.insumos.some((i) => i.descripcion.toLowerCase().includes(q))
        );
      }
      return true;
    });
  }, [apusCalculados, capituloFilter, searchQuery]);

  const toggleExpand = (code: string) => {
    setExpandedCodes((prev) => ({ ...prev, [code]: !prev[code] }));
  };

  const hasOverrides = Object.keys(apuPriceOverrides).length > 0;
  const pctMateriales =
    costoDirectoTotalCOP > 0 ? (resumenCategoriasCOP.Materiales / costoDirectoTotalCOP) * 100 : 0;
  const pctManoObra =
    costoDirectoTotalCOP > 0 ? (resumenCategoriasCOP['Mano de Obra'] / costoDirectoTotalCOP) * 100 : 0;
  const pctEquipos =
    costoDirectoTotalCOP > 0
      ? ((resumenCategoriasCOP['Equipos y Herramienta'] + resumenCategoriasCOP.Transporte) /
          costoDirectoTotalCOP) *
        100
      : 0;

  return (
    <div className="space-y-5">
      <Entrega4Header
        numeral="4.2"
        titulo="Definición de APU · Presupuesto de Costos Directos (COP)"
        subtitulo="Multiplicación dinámica de cantidades vivas de Entrega 2/3 por precios unitarios editables en obra o sincronizados desde Excel."
        oledSheet="e4_apu_costos"
        oledTitle="Hoja 13 · Matriz APU & Costos Directos"
      />

      {/* KPIs Financieros Directos */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <div className="text-xs text-slate-400 font-medium">Costo Directo Total Obra</div>
          <div className="text-xl sm:text-2xl font-bold text-amber-300 font-mono tabular-nums mt-1">
            {formatCOP(costoDirectoTotalCOP)}
          </div>
          <div className="text-[11px] text-slate-400 font-mono mt-1">
            {apusCalculados.length} ítems APU vinculados
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <div className="text-xs text-slate-400 font-medium">Costo Directo / m² Construido</div>
          <div className="text-xl sm:text-2xl font-bold text-white font-mono tabular-nums mt-1">
            {formatCOP(costoDirectoPorM2COP)}
          </div>
          <div className="text-[11px] text-slate-400 font-mono mt-1 tabular-nums">
            Base: {areaBaseM2.toLocaleString('es-CO')} m²
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <div className="text-xs text-slate-400 font-medium">Materiales (Concreto + Acero)</div>
          <div className="text-xl sm:text-2xl font-bold text-cyan-300 font-mono tabular-nums mt-1">
            {formatCompactCOP(resumenCategoriasCOP.Materiales)}
          </div>
          <div className="text-[11px] text-slate-400 font-mono mt-1 tabular-nums">
            {pctMateriales.toFixed(1)}% del costo directo
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <div className="text-xs text-slate-400 font-medium">Mano de Obra & Equipos</div>
          <div className="text-xl sm:text-2xl font-bold text-emerald-400 font-mono tabular-nums mt-1">
            {formatCompactCOP(
              resumenCategoriasCOP['Mano de Obra'] +
                resumenCategoriasCOP['Equipos y Herramienta'] +
                resumenCategoriasCOP.Transporte
            )}
          </div>
          <div className="text-[11px] text-slate-400 font-mono mt-1 tabular-nums">
            MO {pctManoObra.toFixed(1)}% · Eq/Tr {pctEquipos.toFixed(1)}%
          </div>
        </div>
      </div>

      {/* Filtros y Acción de Restablecer */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar APU o insumo..."
              className="bg-slate-950 border border-slate-800 rounded-lg pl-8 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500 w-56"
            />
          </div>

          <select
            value={capituloFilter}
            onChange={(e) => setCapituloFilter(e.target.value)}
            className="bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
          >
            {capitulos.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="text-slate-400 hidden sm:inline">
            Haz clic en un ítem para editar precios unitarios en vivo
          </span>
          {hasOverrides && (
            <button
              type="button"
              onClick={resetApuPriceOverrides}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 border border-slate-700 font-semibold cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Restablecer Precios</span>
            </button>
          )}
        </div>
      </div>

      {/* Tabla de APU Expandibles */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950 text-slate-400 font-mono text-[11px] uppercase border-b border-slate-800">
              <tr>
                <th className="p-3 w-10"></th>
                <th className="p-3">Código</th>
                <th className="p-3">Descripción del Ítem APU</th>
                <th className="p-3">Origen Cantidad</th>
                <th className="p-3 text-center">Und</th>
                <th className="p-3 text-right">Cantidad Obra</th>
                <th className="p-3 text-right">V. Unitario (COP)</th>
                <th className="p-3 text-right">Subtotal Directo</th>
                <th className="p-3 text-right">%</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {filteredAPUs.map((apu: ComputedAPUItem) => {
                const isExp = !!expandedCodes[apu.codigo];
                return (
                  <React.Fragment key={apu.codigo}>
                    <tr
                      onClick={() => toggleExpand(apu.codigo)}
                      className="hover:bg-slate-800/50 cursor-pointer transition-colors"
                    >
                      <td className="p-3 text-slate-400">
                        {isExp ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                      </td>
                      <td className="p-3 font-mono font-bold text-cyan-300 whitespace-nowrap">{apu.codigo}</td>
                      <td className="p-3">
                        <div className="font-semibold text-white">{apu.descripcion}</div>
                        <div className="text-[11px] text-slate-400">
                          {apu.capitulo} · {apu.rendimientoCuadrilla}
                        </div>
                      </td>
                      <td className="p-3 text-[11px] font-mono text-emerald-400">{apu.etiquetaOrigenCantidad}</td>
                      <td className="p-3 text-center font-mono">{apu.unidad}</td>
                      <td className="p-3 text-right font-mono tabular-nums text-white">
                        {apu.cantidadObra.toLocaleString('es-CO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </td>
                      <td className="p-3 text-right font-mono tabular-nums text-slate-200">
                        {formatCOP(apu.precioUnitarioDirectoCOP)}
                      </td>
                      <td className="p-3 text-right font-mono tabular-nums font-bold text-amber-300">
                        {formatCOP(apu.costoTotalCOP)}
                      </td>
                      <td className="p-3 text-right font-mono tabular-nums text-slate-400">
                        {apu.participacionPct.toFixed(1)}%
                      </td>
                    </tr>

                    {isExp && (
                      <tr className="bg-slate-950/90">
                        <td colSpan={9} className="p-4 border-t border-slate-800">
                          <div className="text-[11px] font-mono text-slate-400 mb-2 flex items-center justify-between">
                            <span>Desglose de Insumos · {apu.codigo} (Precios editables en COP)</span>
                            <span className="tabular-nums">
                              Mat: {formatCOP(apu.desgloseCategoriaCOP.Materiales)} · MO: {formatCOP(apu.desgloseCategoriaCOP['Mano de Obra'])} · Eq/Tr: {formatCOP(apu.desgloseCategoriaCOP['Equipos y Herramienta'] + apu.desgloseCategoriaCOP.Transporte)}
                            </span>
                          </div>
                          <table className="w-full text-left text-[11px] border border-slate-800 rounded-lg overflow-hidden">
                            <thead className="bg-slate-900 text-slate-400 font-mono">
                              <tr>
                                <th className="p-2">Categoría</th>
                                <th className="p-2">Descripción Insumo / Recurso</th>
                                <th className="p-2 text-center">Und</th>
                                <th className="p-2 text-right">Cant. Unit.</th>
                                <th className="p-2 text-right">Desp. %</th>
                                <th className="p-2 text-right">Precio Unitario (COP)</th>
                                <th className="p-2 text-right">Parcial / {apu.unidad}</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-800/80">
                              {apu.insumos.map((ins) => {
                                const parcial =
                                  ins.cantidadUnitaria *
                                  (1 + (ins.desperdicioPct || 0) / 100) *
                                  ins.precioUnitarioCOP;
                                return (
                                  <tr key={ins.id} className="hover:bg-slate-900/60">
                                    <td className="p-2 font-mono text-slate-300">{ins.categoria}</td>
                                    <td className="p-2 text-white">{ins.descripcion}</td>
                                    <td className="p-2 text-center font-mono text-slate-400">{ins.unidad}</td>
                                    <td className="p-2 text-right font-mono tabular-nums">{ins.cantidadUnitaria.toFixed(3)}</td>
                                    <td className="p-2 text-right font-mono tabular-nums text-slate-400">
                                      {ins.desperdicioPct.toFixed(1)}%
                                    </td>
                                    <td className="p-2 text-right" onClick={(e) => e.stopPropagation()}>
                                      <input
                                        type="number"
                                        min={0}
                                        step={100}
                                        value={Math.round(ins.precioUnitarioCOP)}
                                        onChange={(e) =>
                                          updateApuInsumoPrice(apu.codigo, ins.id, Number(e.target.value) || 0)
                                        }
                                        className="w-28 bg-slate-900 border border-slate-700 focus:border-cyan-500 rounded px-2 py-1 text-right font-mono tabular-nums text-cyan-300 focus:outline-none"
                                      />
                                    </td>
                                    <td className="p-2 text-right font-mono tabular-nums font-semibold text-white">
                                      {formatCOP(parcial)}
                                    </td>
                                  </tr>
                                );
                              })}
                            </tbody>
                          </table>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })}
            </tbody>
            <tfoot className="bg-slate-950 border-t border-slate-700 font-mono text-xs font-bold text-white">
              <tr>
                <td colSpan={7} className="p-3.5 text-right">
                  TOTAL PRESUPUESTO COSTO DIRECTO FILTRADO
                </td>
                <td className="p-3.5 text-right tabular-nums text-amber-300">
                  {formatCOP(filteredAPUs.reduce((s, a) => s + a.costoTotalCOP, 0))}
                </td>
                <td className="p-3.5 text-right tabular-nums">
                  {filteredAPUs.reduce((s, a) => s + a.participacionPct, 0).toFixed(1)}%
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 4.3 DEFINICIÓN Y PLANIFICACIÓN DE MEDIDAS DE SEGURIDAD INDUSTRIAL (SST)
// ============================================================================

export const Entrega4SeguridadSST: React.FC = () => {
  const { entrega4SyncState } = useSharedData();
  const medidas = entrega4SyncState.data.medidasSST;

  const [riskFilter, setRiskFilter] = useState<'Todos' | 'Crítico' | 'Alto' | 'Medio'>('Todos');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return medidas.filter((m) => {
      if (riskFilter !== 'Todos' && m.nivelRiesgo !== riskFilter) return false;
      if (q) {
        return (
          m.actividad.toLowerCase().includes(q) ||
          m.peligroPrincipal.toLowerCase().includes(q) ||
          m.normativaAplicable.toLowerCase().includes(q) ||
          m.eppObligatorio.some((e) => e.toLowerCase().includes(q))
        );
      }
      return true;
    });
  }, [medidas, riskFilter, searchQuery]);

  const criticos = medidas.filter((m) => m.nivelRiesgo === 'Crítico').length;
  const altos = medidas.filter((m) => m.nivelRiesgo === 'Alto').length;

  return (
    <div className="space-y-5">
      <Entrega4Header
        numeral="4.3"
        titulo="Definición y Planificación de Medidas de Seguridad Industrial (SG-SST)"
        subtitulo="Matriz IPEVR de peligros críticos, controles de ingeniería/administrativos y EPP obligatorio alineado con Res. 4272, Res. 0491 y Dec. 1072."
        oledSheet="e4_sst_5d"
        oledTitle="Hoja 14 · Matriz SST & Curva S 5D"
      />

      {/* Resumen SST */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <div className="text-xs text-slate-400">Frentes / Actividades Evaluadas</div>
          <div className="text-2xl font-bold text-white font-mono tabular-nums mt-1">{medidas.length}</div>
          <div className="text-[11px] text-slate-400 mt-1">100% cobertura estructural</div>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <div className="text-xs text-slate-400">Riesgos Críticos (Parada Oblig.)</div>
          <div className="text-2xl font-bold text-rose-400 font-mono tabular-nums mt-1">{criticos}</div>
          <div className="text-[11px] text-slate-400 mt-1">Caissons 22m, Grúa, Alturas</div>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <div className="text-xs text-slate-400">Riesgos Altos Controlados</div>
          <div className="text-2xl font-bold text-amber-300 font-mono tabular-nums mt-1">{altos}</div>
          <div className="text-[11px] text-slate-400 mt-1">Bombeo alta presión y Acero</div>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <div className="text-xs text-slate-400">Marco Normativo Vigente</div>
          <div className="text-lg font-bold text-emerald-400 font-mono mt-1">Res. 4272 / Dec. 1072</div>
          <div className="text-[11px] text-slate-400 mt-1">Permisos diarios de alto riesgo</div>
        </div>
      </div>

      {/* Filtros SST */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar peligro, EPP o norma..."
            className="bg-slate-950 border border-slate-800 rounded-lg pl-8 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500 w-64"
          />
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-950 border border-slate-800 rounded-lg text-xs">
          {(['Todos', 'Crítico', 'Alto', 'Medio'] as const).map((level) => (
            <button
              key={level}
              type="button"
              onClick={() => setRiskFilter(level)}
              className={`px-3 py-1 rounded font-medium cursor-pointer whitespace-nowrap shrink-0 transition ${
                riskFilter === level ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              {level}
            </button>
          ))}
        </div>
      </div>

      {/* Tarjetas Ejecutivas de Medidas SST */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filtered.map((m) => {
          const riskColor =
            m.nivelRiesgo === 'Crítico'
              ? 'text-rose-400'
              : m.nivelRiesgo === 'Alto'
                ? 'text-amber-300'
                : 'text-cyan-300';
          return (
            <div key={m.id} className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3">
              <div className="flex items-start justify-between gap-3 border-b border-slate-800 pb-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-slate-400 mb-1">
                    <span className="text-white font-semibold">{m.id}</span>
                    <span aria-hidden="true">·</span>
                    <span>{m.numeralRelacionado}</span>
                    <span aria-hidden="true">·</span>
                    <span className={`font-semibold ${riskColor}`}>Riesgo {m.nivelRiesgo}</span>
                  </div>
                  <h3 className="text-sm font-bold text-white">{m.actividad}</h3>
                </div>
                <HardHat className="w-4 h-4 text-amber-400 shrink-0 mt-1" />
              </div>

              <div className="space-y-2 text-xs">
                <div>
                  <span className="text-slate-400 font-medium">Peligro Principal: </span>
                  <span className="text-slate-200">{m.peligroPrincipal}</span>
                </div>
                <div>
                  <span className="text-slate-400 font-medium">Control de Ingeniería: </span>
                  <span className="text-emerald-300">{m.controlesIngenieria}</span>
                </div>
                <div>
                  <span className="text-slate-400 font-medium">Control Administrativo: </span>
                  <span className="text-slate-300">{m.controlesAdministrativos}</span>
                </div>
                <div>
                  <span className="text-slate-400 font-medium">EPP Obligatorio: </span>
                  <span className="text-cyan-300">{m.eppObligatorio.join(' · ')}</span>
                </div>
              </div>

              <div className="pt-2.5 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-400">
                <span>{m.normativaAplicable}</span>
                <span>Inspección: {m.frecuenciaInspeccion}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Plan de Emergencias y Rescate */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 sm:p-5">
        <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-amber-400" />
          <span>Protocolo de Emergencias, Rescate en Caissons (22m) y Brigada de Alturas</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 space-y-1">
            <div className="font-semibold text-white">1. Rescate en Espacios Confinados</div>
            <p className="text-slate-400">
              Trípode de rescate certificado con winche manual/automático listo en boca de pila activa, equipo SCBA de aire autocontenido y medidor multigas calibrado.
            </p>
          </div>
          <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 space-y-1">
            <div className="font-semibold text-white">2. Rescate en Alturas (Pisos P-02 a P-20)</div>
            <p className="text-slate-400">
              Kit de rescate vertical con descendedor autofrenante en cada torre de escalera ESC-1, camilla rígida tipo SKED y protocolo trauma por suspensión (&lt; 10 min).
            </p>
          </div>
          <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 space-y-1">
            <div className="font-semibold text-white">3. Parada por Vientos en Torre Grúa</div>
            <p className="text-slate-400">
              Suspensión inmediata de izajes con ráfagas &ge; 45 km/h en anemómetro; pluma en veleta libre al finalizar jornada (sin malacates adicionales en obra).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 4.4 IDENTIFICACIÓN DE PLANOS DE EJECUCIÓN UTILIZADOS - MODELADO 5D
// ============================================================================

export const Entrega4Planos5D: React.FC = () => {
  const { entrega4SyncState, setActive3DLevel, setIs3DModalOpen, setSeccionActiva } = useSharedData();
  const planos = entrega4SyncState.data.planos5D;
  const [selectedId, setSelectedId] = useState<string>(planos[0]?.id || 'P5D-01');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return planos;
    return planos.filter(
      (p) =>
        p.codigoPlano.toLowerCase().includes(q) ||
        p.tituloPlano.toLowerCase().includes(q) ||
        p.fase5D.toLowerCase().includes(q) ||
        p.elementosCubiertos.toLowerCase().includes(q)
    );
  }, [planos, searchQuery]);

  const activeMapping = useMemo(
    () => planos.find((p) => p.id === selectedId) || planos[0],
    [planos, selectedId]
  );

  return (
    <div className="space-y-5">
      <Entrega4Header
        numeral="4.4"
        titulo="Identificación de Planos de Ejecución Utilizados · Modelado 5D"
        subtitulo="Matriz de trazabilidad que conecta los planos APO de ingeniería con las fases constructivas 4D, niveles 3D y partidas APU 5D."
        oledSheet="e4_sst_5d"
        oledTitle="Hoja 14 · Planos 5D & Curva S"
      />

      <div className="bg-slate-900 border border-slate-800 rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filtrar planos, fases 5D o elementos..."
            className="bg-slate-950 border border-slate-800 rounded-lg pl-8 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500 w-72"
          />
        </div>
        <button
          type="button"
          onClick={() => setSeccionActiva('e4_modelo_5d_escrito')}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
        >
          <Layers className="w-3.5 h-3.5" />
          <span>Abrir Simulador 5D Completo</span>
        </button>
      </div>

      {/* Tabla de Trazabilidad Planos -> 5D */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950 text-slate-400 font-mono text-[11px] uppercase border-b border-slate-800">
              <tr>
                <th className="p-3">Código Plano</th>
                <th className="p-3">Título y Revisión APO</th>
                <th className="p-3">Fase Constructiva 5D</th>
                <th className="p-3">Niveles 3D</th>
                <th className="p-3">Tareas Project</th>
                <th className="p-3">APU Asociado</th>
                <th className="p-3 text-right">Acción 3D</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {filtered.map((p) => {
                const isSel = activeMapping?.id === p.id;
                return (
                  <tr
                    key={p.id}
                    onClick={() => setSelectedId(p.id)}
                    className={`cursor-pointer transition-colors ${
                      isSel ? 'bg-slate-800/75' : 'hover:bg-slate-800/40'
                    }`}
                  >
                    <td className="p-3 font-mono font-bold text-cyan-300 whitespace-nowrap">{p.codigoPlano}</td>
                    <td className="p-3">
                      <div className="font-semibold text-white">{p.tituloPlano}</div>
                      <div className="text-[11px] text-slate-400">
                        {p.disciplina} · {p.revisionVigente} · {p.elementosCubiertos}
                      </div>
                    </td>
                    <td className="p-3 text-slate-200">{p.fase5D}</td>
                    <td className="p-3 font-mono text-[11px] text-emerald-300">
                      {p.niveles3D.join(', ')}
                    </td>
                    <td className="p-3 font-mono text-[11px] text-slate-300">
                      {p.tareasProjectIds.join(', ')}
                    </td>
                    <td className="p-3 font-mono text-[11px] text-amber-300">
                      {p.codigosAPU.join(', ')}
                    </td>
                    <td className="p-3 text-right" onClick={(e) => e.stopPropagation()}>
                      <button
                        type="button"
                        onClick={() => {
                          setActive3DLevel(p.niveles3D[0] || 'P-02');
                          setIs3DModalOpen(true);
                        }}
                        className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-slate-700 text-[11px] font-medium cursor-pointer whitespace-nowrap"
                      >
                        Inspeccionar 3D
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detalle Plano Seleccionado */}
      {activeMapping && (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 sm:p-5 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div>
            <div className="text-slate-400 font-mono text-[11px]">Plano Seleccionado</div>
            <div className="text-base font-bold text-white mt-0.5">
              {activeMapping.codigoPlano} · {activeMapping.revisionVigente}
            </div>
            <p className="text-slate-300 mt-1">{activeMapping.tituloPlano}</p>
          </div>
          <div>
            <div className="text-slate-400 font-mono text-[11px]">Elementos Modelados en 5D</div>
            <p className="text-emerald-300 font-medium mt-1">{activeMapping.elementosCubiertos}</p>
            <p className="text-slate-400 mt-1">Fase: {activeMapping.fase5D}</p>
          </div>
          <div className="flex flex-col justify-between items-start md:items-end gap-2">
            <div className="text-slate-400 font-mono text-[11px]">
              Estado: <span className="text-emerald-400 font-semibold">{activeMapping.estadoTrazabilidad}</span>
            </div>
            <button
              type="button"
              onClick={() => setSeccionActiva('e1_planos')}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-medium cursor-pointer whitespace-nowrap"
            >
              Ir a Inventario Completo (1.1)
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// ============================================================================
// 4.5 MODELO 5D (SIMULADOR 3D+4D+5D) Y RECOPILACIÓN EN TRABAJO ESCRITO (.PDF)
// ============================================================================

export const Entrega4Modelo5DEscrito: React.FC = () => {
  const {
    entrega4SyncState,
    entrega4CrossMetrics,
    entrega3CrossMetrics,
    reportCustomNotes,
    updateReportChapterNote
  } = useSharedData();

  const { curvaS5D, duracionTotalSemanas, costoDirectoTotalCOP, tareasCPM, apusCalculados } =
    entrega4CrossMetrics;

  const [semanaActual, setSemanaActual] = useState<number>(Math.min(12, duracionTotalSemanas));
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [speedMs, setSpeedMs] = useState<number>(750);
  const [activeChapterId, setActiveChapterId] = useState<string>(
    entrega4SyncState.data.capitulosEscrito[0]?.id || 'CAP-01'
  );

  // Mantener semana dentro de rango si cambia el archivo de Project
  useEffect(() => {
    if (semanaActual > duracionTotalSemanas) {
      setSemanaActual(duracionTotalSemanas);
    }
  }, [duracionTotalSemanas, semanaActual]);

  // Reproducción automática del Simulador 5D
  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setSemanaActual((prev) => {
        if (prev >= duracionTotalSemanas) {
          setIsPlaying(false);
          return duracionTotalSemanas;
        }
        return prev + 1;
      });
    }, speedMs);
    return () => clearInterval(timer);
  }, [isPlaying, duracionTotalSemanas, speedMs]);

  const currentPoint = useMemo(
    () => curvaS5D.find((p) => p.semana === semanaActual) || curvaS5D[curvaS5D.length - 1],
    [curvaS5D, semanaActual]
  );

  // Mapa de estado 5D por nivel para colorear el Visor 3D real
  const levelProgressMap = useMemo(() => {
    const map: Record<string, 'completed' | 'in_progress' | 'pending'> = {};
    const allLevels = [
      'SUBESTRUCTURA',
      ...Array.from({ length: 20 }, (_, i) => `P-${i + 1 < 10 ? `0${i + 1}` : i + 1}`)
    ];
    allLevels.forEach((lvl) => {
      if (currentPoint?.nivelesCompletados.includes(lvl)) map[lvl] = 'completed';
      else if (currentPoint?.nivelesActivos.includes(lvl)) map[lvl] = 'in_progress';
      else map[lvl] = 'pending';
    });
    return map;
  }, [currentPoint]);

  const activeTasksNow = useMemo(
    () => tareasCPM.filter((t) => currentPoint?.tareasActivas.includes(t.id)),
    [tareasCPM, currentPoint]
  );

  const activeChapter = useMemo(
    () =>
      entrega4SyncState.data.capitulosEscrito.find((c) => c.id === activeChapterId) ||
      entrega4SyncState.data.capitulosEscrito[0],
    [entrega4SyncState.data.capitulosEscrito, activeChapterId]
  );

  // Exportar Trabajo Escrito Consolidado (Entregas 1 a 4) a PDF Profesional
  const handleDownloadWrittenReportPDF = () => {
    const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'letter' });
    const project = MASTER_OLED_DATABASE.proyecto;

    // Portada Ejecutiva
    doc.setFillColor(15, 23, 42);
    doc.rect(0, 0, 216, 48, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(18);
    doc.text('TRABAJO ESCRITO CONSOLIDADO - ENTREGAS 1 A 4', 14, 20);
    doc.setFontSize(11);
    doc.setTextColor(148, 163, 184);
    doc.text(`${project.nombre} · Estructura Muros DMO & Losas Macizas (Aligerantes N/A)`, 14, 29);
    doc.text(`Generado: ${new Date().toLocaleDateString('es-CO')} · Sistema Torre Grúa + Bomba Sch 80`, 14, 37);

    doc.setTextColor(15, 23, 42);
    doc.setFontSize(11);
    let y = 58;

    // Resumen de Métricas Vivas
    autoTable(doc, {
      startY: y,
      head: [['Indicador Consolidado del Proyecto', 'Valor Verificado', 'Origen']],
      body: [
        ['Concreto Estructural Total', `${entrega4CrossMetrics.concretoTotalM3.toLocaleString('es-CO', { maximumFractionDigits: 2 })} m3`, 'Entrega 2'],
        ['Acero de Refuerzo Total (Barras + Mallas)', `${entrega4CrossMetrics.aceroTotalTon.toFixed(2)} Ton (${entrega4CrossMetrics.aceroTotalKg.toLocaleString('es-CO')} kg)`, 'Entrega 2'],
        ['Área Habitable / Área Bruta', `${entrega4CrossMetrics.areaBaseM2.toLocaleString('es-CO')} m2 / ${project.areaBrutaTotalM2.toLocaleString('es-CO')} m2`, 'Entrega 2'],
        ['Formaleta Contacto Total (Ciclo 7d)', `${entrega4CrossMetrics.formaletaTotalM2.toLocaleString('es-CO')} m2 (${entrega3CrossMetrics.galonesDesmoldanteCalc} gal desm.)`, 'Entrega 3'],
        ['Personal Operativo Directo en Sitio', `${entrega3CrossMetrics.totalPersonalDirecto} operarios · Torre Grúa + Bomba`, 'Entrega 3'],
        ['Duración Programada (MS Project CPM)', `${entrega4CrossMetrics.duracionTotalDias} días hábiles (${entrega4CrossMetrics.duracionTotalSemanas} semanas)`, 'Entrega 4'],
        ['Presupuesto Costo Directo (APU COP)', `${formatCOP(costoDirectoTotalCOP)} (${formatCOP(entrega4CrossMetrics.costoDirectoPorM2COP)}/m2)`, 'Entrega 4']
      ],
      styles: { fontSize: 8.5, cellPadding: 2.5 },
      headStyles: { fillColor: [15, 23, 42] }
    });

    y = (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 8;

    // Capítulos 1 a 5 con notas personalizadas
    entrega4SyncState.data.capitulosEscrito.forEach((cap) => {
      if (y > 235) {
        doc.addPage();
        y = 18;
      }
      doc.setFontSize(12);
      doc.setTextColor(15, 23, 42);
      doc.text(`${cap.numero}: ${cap.titulo}`, 14, y);
      y += 5;

      doc.setFontSize(9.5);
      doc.setTextColor(51, 65, 85);
      const customNote = reportCustomNotes[cap.id];
      const fullText = customNote ? `${cap.resumenBase}\nNota adicional: ${customNote}` : cap.resumenBase;
      const lines = doc.splitTextToSize(fullText, 188);
      doc.text(lines, 14, y);
      y += lines.length * 4.5 + 3;

      cap.puntosClave.forEach((pt) => {
        if (y > 260) {
          doc.addPage();
          y = 18;
        }
        const ptLines = doc.splitTextToSize(`• ${pt}`, 182);
        doc.text(ptLines, 18, y);
        y += ptLines.length * 4.2 + 1;
      });
      y += 5;
    });

    // Anexo Tabla APU y Cronograma
    doc.addPage();
    doc.setFontSize(12);
    doc.setTextColor(15, 23, 42);
    doc.text('Anexo 4.2 · Resumen de Costos Directos por APU (COP)', 14, 18);

    autoTable(doc, {
      startY: 23,
      head: [['Código', 'Descripción APU', 'Und', 'Cantidad', 'V. Unitario', 'Subtotal Directo']],
      body: apusCalculados.map((a) => [
        a.codigo,
        a.descripcion,
        a.unidad,
        a.cantidadObra.toLocaleString('es-CO', { maximumFractionDigits: 2 }),
        formatCOP(a.precioUnitarioDirectoCOP),
        formatCOP(a.costoTotalCOP)
      ]),
      styles: { fontSize: 8, cellPadding: 2 },
      headStyles: { fillColor: [15, 23, 42] }
    });

    const afterApuY = (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 10;
    doc.setFontSize(12);
    doc.text('Anexo 4.1 · Resumen Programación MS Project (CPM)', 14, afterApuY);

    autoTable(doc, {
      startY: afterApuY + 5,
      head: [['ID', 'WBS', 'Actividad', 'Dur.', 'Inicio–Fin', 'Holgura', 'Crítica']],
      body: tareasCPM.map((t) => [
        t.id,
        t.wbs,
        t.nombre,
        `${t.duracionDias} d`,
        `D${t.inicioDia}–D${t.finDia}`,
        `${t.holguraDias} d`,
        t.esCritica ? 'SÍ' : 'No'
      ]),
      styles: { fontSize: 7.5, cellPadding: 2 },
      headStyles: { fillColor: [15, 23, 42] }
    });

    doc.save('TRABAJO_ESCRITO_TORRE_1_MONTANA_ENTREGAS_1_A_4.pdf');
  };

  // Cálculo de puntos SVG para Curva S Financiera (5D)
  const svgW = 540;
  const svgH = 190;
  const padL = 44;
  const padR = 16;
  const padT = 16;
  const padB = 26;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;

  const curvePoints = useMemo(() => {
    if (curvaS5D.length === 0) return { finPath: '', fisPath: '', markerX: padL, markerY: padT + plotH };
    const xForWeek = (w: number) =>
      padL + ((w - 1) / Math.max(1, duracionTotalSemanas - 1)) * plotW;
    const yForPct = (pct: number) => padT + plotH - (Math.min(100, Math.max(0, pct)) / 100) * plotH;

    const finPath = curvaS5D
      .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${xForWeek(p.semana).toFixed(1)} ${yForPct(p.avanceFinancieroPct).toFixed(1)}`)
      .join(' ');
    const fisPath = curvaS5D
      .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${xForWeek(p.semana).toFixed(1)} ${yForPct(p.avanceFisicoPct).toFixed(1)}`)
      .join(' ');

    const cur = currentPoint || curvaS5D[0];
    return {
      finPath,
      fisPath,
      markerX: xForWeek(cur.semana),
      markerY: yForPct(cur.avanceFinancieroPct)
    };
  }, [curvaS5D, duracionTotalSemanas, currentPoint, plotW, plotH]);

  return (
    <div className="space-y-6">
      <Entrega4Header
        numeral="4.5"
        titulo="Modelo 5D (3D + Tiempo + Costo Curva S) y Recopilación en Trabajo Escrito"
        subtitulo="Simulación constructiva interactiva sobre el modelo estructural 3D extruido y compilador integral del informe técnico de Entregas 1 a 4."
        oledSheet="e4_sst_5d"
        oledTitle="Hoja 14 · Curva S 5D & Resumen Escrito"
      />

      {/* SECCIÓN A: SIMULADOR 5D CONECTADO AL VISOR 3D */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-3 border-b border-slate-800">
          <div>
            <h3 className="text-base font-bold text-white">Simulador 5D Interactivo · Torre 1 Montaña</h3>
            <p className="text-xs text-slate-400">
              Verde: Nivel completado · Ámbar: En ejecución esta semana · Wireframe gris: Pendiente por construir
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (semanaActual >= duracionTotalSemanas) setSemanaActual(1);
                setIsPlaying(!isPlaying);
              }}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{isPlaying ? 'Pausar 5D' : 'Simular Avance'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setSemanaActual(1);
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-medium cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Semana 1</span>
            </button>

            <button
              type="button"
              onClick={() => setSpeedMs((s) => (s === 750 ? 350 : 750))}
              className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 text-xs font-mono cursor-pointer whitespace-nowrap shrink-0"
            >
              {speedMs === 750 ? '1x' : '2x'}
            </button>
          </div>
        </div>

        {/* Control Deslizante Temporal 4D/5D */}
        <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 space-y-2">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-cyan-300 font-bold tabular-nums">
              Semana {semanaActual} de {duracionTotalSemanas}
            </span>
            <span className="text-slate-300 tabular-nums">
              Avance Físico: <strong className="text-emerald-400">{currentPoint?.avanceFisicoPct.toFixed(1)}%</strong> · Financiero: <strong className="text-amber-300">{currentPoint?.avanceFinancieroPct.toFixed(1)}%</strong>
            </span>
          </div>
          <input
            type="range"
            min={1}
            max={duracionTotalSemanas}
            value={semanaActual}
            onChange={(e) => {
              setIsPlaying(false);
              setSemanaActual(Number(e.target.value));
            }}
            className="w-full accent-cyan-500 cursor-pointer"
          />
        </div>

        {/* Grid 2 Columnas: Visor 3D Vivo + Curva S & Telemetría 5D */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          <div className="lg:col-span-6 bg-slate-950 border border-slate-800 rounded-xl overflow-hidden min-h-[380px]">
            <Building3DViewer
              selectedLevelId={currentPoint?.nivelesActivos[0] || 'P-02'}
              levelProgressMap={levelProgressMap}
              ignorePause={true}
              height="390px"
              isCompact={true}
            />
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between gap-4">
            {/* 4 Métricas 5D en esa Semana */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5">
                <div className="text-[11px] text-slate-400">Costo Acumulado (5D)</div>
                <div className="text-lg font-bold text-amber-300 font-mono tabular-nums mt-0.5">
                  {formatCOP(currentPoint?.costoAcumuladoCOP || 0)}
                </div>
                <div className="text-[10px] text-slate-400 font-mono tabular-nums">
                  de {formatCompactCOP(costoDirectoTotalCOP)}
                </div>
              </div>

              <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5">
                <div className="text-[11px] text-slate-400">Inversión Semanal</div>
                <div className="text-lg font-bold text-white font-mono tabular-nums mt-0.5">
                  {formatCOP(currentPoint?.costoSemanalCOP || 0)}
                </div>
                <div className="text-[10px] text-slate-400 font-mono">Flujo semana {semanaActual}</div>
              </div>

              <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5">
                <div className="text-[11px] text-slate-400">Concreto Ejecutado</div>
                <div className="text-lg font-bold text-emerald-400 font-mono tabular-nums mt-0.5">
                  {(currentPoint?.concretoAcumuladoM3 || 0).toLocaleString('es-CO', { maximumFractionDigits: 1 })} m³
                </div>
                <div className="text-[10px] text-slate-400 font-mono">
                  {currentPoint?.nivelesCompletados.length || 0} niveles terminados
                </div>
              </div>

              <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5">
                <div className="text-[11px] text-slate-400">Acero Colocado</div>
                <div className="text-lg font-bold text-cyan-300 font-mono tabular-nums mt-0.5">
                  {(currentPoint?.aceroAcumuladoTon || 0).toFixed(2)} Ton
                </div>
                <div className="text-[10px] text-slate-400 font-mono truncate">
                  Activos: {currentPoint?.nivelesActivos.join(', ') || 'Cierre'}
                </div>
              </div>
            </div>

            {/* Curva S SVG */}
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="font-semibold text-white">Curva S · Avance Financiero (Ámbar) vs Físico (Esmeralda)</span>
                <span className="font-mono text-[11px] text-slate-400 tabular-nums">Sem 1–{duracionTotalSemanas}</span>
              </div>
              <svg viewBox={`0 0 ${svgW} ${svgH}`} className="w-full h-44">
                {[0, 25, 50, 75, 100].map((pct) => {
                  const yPos = padT + plotH - (pct / 100) * plotH;
                  return (
                    <g key={pct}>
                      <line x1={padL} y1={yPos} x2={svgW - padR} y2={yPos} stroke="#1e293b" strokeWidth="1" />
                      <text x={padL - 6} y={yPos + 3} textAnchor="end" fill="#94a3b8" fontSize="9" fontFamily="monospace">
                        {pct}%
                      </text>
                    </g>
                  );
                })}
                <path d={curvePoints.fisPath} fill="none" stroke="#10b981" strokeWidth="2.2" strokeDasharray="4 2" />
                <path d={curvePoints.finPath} fill="none" stroke="#f59e0b" strokeWidth="2.5" />
                <line
                  x1={curvePoints.markerX}
                  y1={padT}
                  x2={curvePoints.markerX}
                  y2={padT + plotH}
                  stroke="#06b6d4"
                  strokeWidth="1.2"
                  strokeDasharray="3 3"
                />
                <circle cx={curvePoints.markerX} cy={curvePoints.markerY} r="4.5" fill="#f59e0b" stroke="#0f172a" strokeWidth="1.5" />
                <text x={padL} y={svgH - 6} fill="#94a3b8" fontSize="9" fontFamily="monospace">
                  S1
                </text>
                <text x={svgW - padR} y={svgH - 6} textAnchor="end" fill="#94a3b8" fontSize="9" fontFamily="monospace">
                  S{duracionTotalSemanas}
                </text>
              </svg>

              {/* Actividades en curso esta semana */}
              <div className="mt-2 pt-2 border-t border-slate-800/80 text-[11px] text-slate-400">
                <span className="font-semibold text-slate-300">Actividades en ejecución (Sem {semanaActual}): </span>
                {activeTasksNow.length > 0
                  ? activeTasksNow.map((t) => `${t.id} ${t.nombre}`).join(' · ')
                  : 'Cierre estructural'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SECCIÓN B: COMPILADOR DE TRABAJO ESCRITO (ENTREGAS 1 A 4) */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <FileText className="w-4 h-4 text-rose-400" />
              <span>Recopilación y Compilador del Trabajo Escrito Final (Entregas 1 a 4)</span>
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Integra automáticamente las cifras vivas de Cantidades (E2), Plantas/Logística (E3) y Project/APU/SST/5D (E4) en un informe PDF descargable.
            </p>
          </div>

          <button
            type="button"
            onClick={handleDownloadWrittenReportPDF}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
          >
            <Download className="w-4 h-4" />
            <span>Descargar Trabajo Escrito (.pdf)</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Lista de Capítulos */}
          <div className="lg:col-span-4 space-y-2">
            {entrega4SyncState.data.capitulosEscrito.map((cap) => {
              const isSel = activeChapter?.id === cap.id;
              return (
                <button
                  key={cap.id}
                  type="button"
                  onClick={() => setActiveChapterId(cap.id)}
                  className={`w-full text-left p-3 rounded-xl border transition cursor-pointer ${
                    isSel
                      ? 'bg-slate-800 border-cyan-500/60 text-white'
                      : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <div className="text-[11px] font-mono text-cyan-400">
                    {cap.numero} · {cap.entregaOrigen}
                  </div>
                  <div className="text-xs font-semibold mt-0.5">{cap.titulo}</div>
                </button>
              );
            })}
          </div>

          {/* Editor y Vista Previa del Capítulo */}
          {activeChapter && (
            <div className="lg:col-span-8 bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
                <div>
                  <div className="text-xs font-mono text-rose-400">
                    {activeChapter.numero} · {activeChapter.entregaOrigen}
                  </div>
                  <h4 className="text-sm font-bold text-white mt-0.5">{activeChapter.titulo}</h4>
                </div>
                <span className="text-[11px] font-mono text-emerald-400 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Cifras sincronizadas</span>
                </span>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">{activeChapter.resumenBase}</p>

              <div className="space-y-1.5">
                <div className="text-[11px] font-mono text-slate-400">Puntos Clave Incluidos en el Documento</div>
                <ul className="space-y-1 text-xs text-slate-200">
                  {activeChapter.puntosClave.map((pt, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-cyan-400 font-mono">•</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-1.5 pt-2 border-t border-slate-800">
                <label className="text-[11px] font-mono text-slate-400 block">
                  Notas u Observaciones Ejecutivas Adicionales (se exportan al PDF en este capítulo)
                </label>
                <textarea
                  rows={3}
                  value={reportCustomNotes[activeChapter.id] || ''}
                  onChange={(e) => updateReportChapterNote(activeChapter.id, e.target.value)}
                  placeholder="Escribe conclusiones particulares, aclaraciones de interventoría o supuestos de este capítulo..."
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
