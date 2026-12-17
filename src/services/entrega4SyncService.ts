/**
 * APPPAL ESTRUCTURAL - TORRE 1 MONTAÑA
 * Motor Independiente de Sincronización, Cálculo CPM, APU Dinámico y Simulación 5D (CANAL C · ENTREGA 4)
 *
 * Aislamiento total respecto a Canal A (Entrega 2 Cantidades) y Canal B (Entrega 3 Logística),
 * cruzando en modo solo-lectura las cantidades vivas de E2 y formaletería/plantas de E3.
 */

import * as XLSX from 'xlsx';
import {
  ENTREGA4_BASELINE_DATA,
  Entrega4Dataset,
  ProjectScheduleTask,
  TaskPredecessor,
  PrecedenceType,
  APUItem,
  APUResourceCategory,
  SSTControlMeasure,
  Blueprint5DMapping
} from '../data/entrega4Data';
import { MASTER_OLED_DATABASE } from '../data/verifiedMasterData';
import { TOTALES_EXCAVACION, TOTALES_FORMALETA } from '../data/earthworkAndFormworkData';
import { MasterSyncResult } from './masterAutoSyncService';
import { Entrega3CrossMetrics } from './entrega3SyncService';

export type Entrega4SourceMode = 'baseline' | 'ms_project_xml' | 'local_file' | 'google_sheets';

export interface Entrega4SyncState {
  sourceMode: Entrega4SourceMode;
  fileName: string;
  sheetsUrl?: string;
  timestamp: string;
  updatedSections: string[];
  sheetsDetected: string[];
  data: Entrega4Dataset;
}

export interface ComputedCPMTask extends ProjectScheduleTask {
  inicioDia: number; // Día hábil de inicio (ES, 0-based)
  finDia: number; // Día hábil de fin (EF)
  inicioTardio: number; // LS
  finTardio: number; // LF
  holguraDias: number; // TF = LS - ES
  esCritica: boolean;
  semanaInicio: number; // 1-based
  semanaFin: number; // 1-based
}

export interface ComputedAPUItem extends APUItem {
  cantidadObra: number;
  precioUnitarioDirectoCOP: number;
  costoTotalCOP: number;
  desgloseCategoriaCOP: Record<APUResourceCategory, number>;
  participacionPct: number;
}

export interface Weekly5DPoint {
  semana: number;
  costoSemanalCOP: number;
  costoAcumuladoCOP: number;
  avanceFinancieroPct: number;
  avanceFisicoPct: number;
  concretoAcumuladoM3: number;
  aceroAcumuladoTon: number;
  tareasActivas: string[];
  nivelesActivos: string[];
  nivelesCompletados: string[];
}

export interface Entrega4CrossMetrics {
  // Referencias vivas E2 / E3
  concretoTotalM3: number;
  aceroTotalKg: number;
  aceroTotalTon: number;
  areaBaseM2: number;
  excavacionTotalM3: number;
  formaletaTotalM2: number;
  // Resultados CPM (4.1)
  tareasCPM: ComputedCPMTask[];
  duracionTotalDias: number;
  duracionTotalSemanas: number;
  cantidadCriticas: number;
  cantidadSimultaneas: number;
  cantidadParalelas: number;
  // Resultados APU (4.2)
  apusCalculados: ComputedAPUItem[];
  costoDirectoTotalCOP: number;
  costoDirectoPorM2COP: number;
  resumenCategoriasCOP: Record<APUResourceCategory, number>;
  // Resultados 5D (4.4 y 4.5)
  curvaS5D: Weekly5DPoint[];
  totalMedidasSST: number;
  riesgosCriticosSST: number;
}

const STORAGE_E4_STATE_KEY = 'apppal_e4_sync_state_v1';
const STORAGE_E4_SHEETS_URL_KEY = 'apppal_e4_sheets_url_v1';
const STORAGE_E4_APU_OVERRIDES_KEY = 'apppal_e4_apu_overrides_v1';
const STORAGE_E4_REPORT_NOTES_KEY = 'apppal_e4_report_notes_v1';

function cloneBaselineE4(): Entrega4Dataset {
  return JSON.parse(JSON.stringify(ENTREGA4_BASELINE_DATA)) as Entrega4Dataset;
}

export function getBaselineEntrega4State(): Entrega4SyncState {
  return {
    sourceMode: 'baseline',
    fileName: 'Base Oficial E4 (MS Project · APU · SST · 5D)',
    timestamp: 'Datos Base Activos',
    updatedSections: [],
    sheetsDetected: ['4.1_Project', '4.2_APU', '4.3_SST', '4.4_Planos_5D'],
    data: cloneBaselineE4()
  };
}

export function loadSavedEntrega4State(): Entrega4SyncState {
  try {
    const raw = localStorage.getItem(STORAGE_E4_STATE_KEY);
    if (!raw) return getBaselineEntrega4State();
    const parsed = JSON.parse(raw) as Entrega4SyncState;
    if (!parsed || !parsed.data || !Array.isArray(parsed.data.tareasProject)) {
      return getBaselineEntrega4State();
    }
    return parsed;
  } catch {
    return getBaselineEntrega4State();
  }
}

export function saveEntrega4State(state: Entrega4SyncState): void {
  try {
    localStorage.setItem(STORAGE_E4_STATE_KEY, JSON.stringify(state));
  } catch {
    // Ignorar cuota llena
  }
}

export function getSavedEntrega4SheetsUrl(): string {
  try {
    return localStorage.getItem(STORAGE_E4_SHEETS_URL_KEY) || '';
  } catch {
    return '';
  }
}

export function loadSavedApuPriceOverrides(): Record<string, number> {
  try {
    const raw = localStorage.getItem(STORAGE_E4_APU_OVERRIDES_KEY);
    return raw ? (JSON.parse(raw) as Record<string, number>) : {};
  } catch {
    return {};
  }
}

export function saveApuPriceOverrides(overrides: Record<string, number>): void {
  try {
    localStorage.setItem(STORAGE_E4_APU_OVERRIDES_KEY, JSON.stringify(overrides));
  } catch {
    // Ignorar
  }
}

export function loadSavedReportNotes(): Record<string, string> {
  try {
    const raw = localStorage.getItem(STORAGE_E4_REPORT_NOTES_KEY);
    return raw ? (JSON.parse(raw) as Record<string, string>) : {};
  } catch {
    return {};
  }
}

export function saveReportNotes(notes: Record<string, string>): void {
  try {
    localStorage.setItem(STORAGE_E4_REPORT_NOTES_KEY, JSON.stringify(notes));
  } catch {
    // Ignorar
  }
}

export function clearEntrega4SavedState(): Entrega4SyncState {
  try {
    localStorage.removeItem(STORAGE_E4_STATE_KEY);
    localStorage.removeItem(STORAGE_E4_SHEETS_URL_KEY);
  } catch {
    // Ignorar
  }
  return getBaselineEntrega4State();
}

// ============================================================================
// MOTOR CPM (RUTA CRÍTICA Y PRECEDENCIAS FC / CC / FF)
// ============================================================================

export function computeScheduleCPM(tasks: ProjectScheduleTask[]): {
  tareasCPM: ComputedCPMTask[];
  duracionTotalDias: number;
  duracionTotalSemanas: number;
} {
  if (!tasks || tasks.length === 0) {
    return { tareasCPM: [], duracionTotalDias: 0, duracionTotalSemanas: 1 };
  }

  const taskMap = new Map<string, ProjectScheduleTask>();
  tasks.forEach((t) => taskMap.set(t.id, t));

  const esMap = new Map<string, number>();
  const efMap = new Map<string, number>();

  // Forward pass (iterativo para soportar orden arbitrario en archivos subidos sin ciclos)
  tasks.forEach((t) => {
    esMap.set(t.id, 0);
    efMap.set(t.id, Math.max(0, t.duracionDias));
  });

  for (let pass = 0; pass < tasks.length + 2; pass++) {
    let changed = false;
    for (const t of tasks) {
      let minES = 0;
      for (const pred of t.predecesoras) {
        const pTask = taskMap.get(pred.taskId);
        if (!pTask) continue;
        const pES = esMap.get(pred.taskId) ?? 0;
        const pEF = efMap.get(pred.taskId) ?? pTask.duracionDias;
        const lag = pred.lagDias || 0;

        let candidateES = 0;
        if (pred.tipo === 'FC') {
          candidateES = pEF + lag;
        } else if (pred.tipo === 'CC') {
          candidateES = pES + lag;
        } else if (pred.tipo === 'FF') {
          candidateES = pEF + lag - Math.max(0, t.duracionDias);
        }
        if (candidateES > minES) minES = candidateES;
      }

      const prevES = esMap.get(t.id) ?? 0;
      if (minES !== prevES) {
        esMap.set(t.id, minES);
        efMap.set(t.id, minES + Math.max(0, t.duracionDias));
        changed = true;
      }
    }
    if (!changed) break;
  }

  const projectDuration = Math.max(
    1,
    ...tasks.map((t) => efMap.get(t.id) ?? t.duracionDias)
  );

  // Backward pass
  const lsMap = new Map<string, number>();
  const lfMap = new Map<string, number>();
  tasks.forEach((t) => {
    lfMap.set(t.id, projectDuration);
    lsMap.set(t.id, projectDuration - Math.max(0, t.duracionDias));
  });

  for (let pass = 0; pass < tasks.length + 2; pass++) {
    let changed = false;
    for (let i = tasks.length - 1; i >= 0; i--) {
      const t = tasks[i];
      let maxLF = projectDuration;

      // Buscar sucesoras
      for (const succ of tasks) {
        for (const pred of succ.predecesoras) {
          if (pred.taskId !== t.id) continue;
          const sLS = lsMap.get(succ.id) ?? projectDuration;
          const sLF = lfMap.get(succ.id) ?? projectDuration;
          const lag = pred.lagDias || 0;

          let allowedLF = projectDuration;
          if (pred.tipo === 'FC') {
            allowedLF = sLS - lag;
          } else if (pred.tipo === 'CC') {
            allowedLF = sLS - lag + Math.max(0, t.duracionDias);
          } else if (pred.tipo === 'FF') {
            allowedLF = sLF - lag;
          }
          if (allowedLF < maxLF) maxLF = allowedLF;
        }
      }

      const prevLF = lfMap.get(t.id) ?? projectDuration;
      if (maxLF < prevLF) {
        lfMap.set(t.id, maxLF);
        lsMap.set(t.id, maxLF - Math.max(0, t.duracionDias));
        changed = true;
      }
    }
    if (!changed) break;
  }

  const tareasCPM: ComputedCPMTask[] = tasks.map((t) => {
    const inicioDia = Math.max(0, Math.round(esMap.get(t.id) ?? 0));
    const finDia = Math.max(inicioDia, Math.round(efMap.get(t.id) ?? inicioDia));
    const finTardio = Math.max(finDia, Math.round(lfMap.get(t.id) ?? projectDuration));
    const inicioTardio = Math.max(0, Math.round(lsMap.get(t.id) ?? finTardio - t.duracionDias));
    const holguraDias = Math.max(0, inicioTardio - inicioDia);
    const esCritica = holguraDias <= 1;
    const semanaInicio = Math.floor(inicioDia / 5) + 1;
    const semanaFin = t.esHito ? semanaInicio : Math.max(semanaInicio, Math.ceil(finDia / 5));

    return {
      ...t,
      inicioDia,
      finDia,
      inicioTardio,
      finTardio,
      holguraDias,
      esCritica,
      semanaInicio,
      semanaFin
    };
  });

  const duracionTotalSemanas = Math.max(1, Math.ceil(projectDuration / 5));

  return {
    tareasCPM,
    duracionTotalDias: projectDuration,
    duracionTotalSemanas
  };
}

// ============================================================================
// MOTOR DE CRUCE E2 + E3 -> E4 (APU DINÁMICOS + CURVA S 5D)
// ============================================================================

export function computeEntrega4CrossMetrics(
  masterSyncResult: MasterSyncResult | null,
  e3Cross: Entrega3CrossMetrics,
  e4Data: Entrega4Dataset,
  apuPriceOverrides: Record<string, number>
): Entrega4CrossMetrics {
  const baseCSV = MASTER_OLED_DATABASE.totalesConsolidados.baseCSV;
  const records =
    masterSyncResult && masterSyncResult.records.length > 0
      ? masterSyncResult.records
      : MASTER_OLED_DATABASE.cantidadesConsolidadas;

  const concretoTotalM3 =
    masterSyncResult && masterSyncResult.totales.concretoM3 > 0
      ? masterSyncResult.totales.concretoM3
      : baseCSV.concretoM3;

  const aceroTotalKg =
    masterSyncResult && masterSyncResult.totales.aceroKg > 0
      ? masterSyncResult.totales.aceroKg
      : baseCSV.aceroKg;

  const aceroTotalTon = Number((aceroTotalKg / 1000).toFixed(2));
  const areaBaseM2 =
    masterSyncResult && masterSyncResult.areaBaseM2 > 0
      ? masterSyncResult.areaBaseM2
      : MASTER_OLED_DATABASE.proyecto.areaHabitableTotalM2;

  const findRecord = (kw: string) =>
    records.find((r) => r.elemento.toLowerCase().includes(kw) || r.sistema.toLowerCase().includes(kw));

  const pilasM3 = findRecord('pilas')?.concretoM3 ?? 706.0;
  const vigasVFM3 = findRecord('vigas')?.concretoM3 ?? 562.01;
  const murosM3 = findRecord('muro')?.concretoM3 ?? 2299.65;
  const losasM3 = findRecord('losa')?.concretoM3 ?? 1327.02;
  const escalerasRec = findRecord('escalera')?.concretoM3 ?? 32.16;
  const talonesRec = findRecord('talon')?.concretoM3 ?? 47.12;
  const escalerasTalonesM3 = Number((escalerasRec + talonesRec).toFixed(2));
  const excavacionTotalM3 = TOTALES_EXCAVACION.volumenBancoTotalM3;
  const e3FormaletaArea = e3Cross.galonesDesmoldanteCalc > 0 ? Math.round(e3Cross.galonesDesmoldanteCalc / 0.05) : 0;
  const formaletaTotalM2 = Math.max(e3FormaletaArea, TOTALES_FORMALETA.areaContactoTotalEdificioM2);

  // Acero barras vs mallas proporcional si E2 cambió
  const ratioMallas = 54129.52 / baseCSV.aceroKg;
  const aceroMallasKg = Number((aceroTotalKg * ratioMallas).toFixed(2));
  const aceroBarrasKg = Number((aceroTotalKg - aceroMallasKg).toFixed(2));

  const getLinkedQuantity = (apu: APUItem): number => {
    switch (apu.enlaceE2) {
      case 'excavacionM3':
        return excavacionTotalM3;
      case 'pilasM3':
        return pilasM3;
      case 'vigasVFM3':
        return vigasVFM3;
      case 'murosM3':
        return murosM3;
      case 'losasM3':
        return losasM3;
      case 'escalerasTalonesM3':
        return escalerasTalonesM3;
      case 'aceroBarrasKg':
        return aceroBarrasKg;
      case 'aceroMallasKg':
        return aceroMallasKg;
      case 'formaletaContactoM2':
        return formaletaTotalM2;
      default:
        return apu.cantidadFijaBase;
    }
  };

  // 1. CPM del Cronograma
  const { tareasCPM, duracionTotalDias, duracionTotalSemanas } = computeScheduleCPM(
    e4Data.tareasProject
  );

  // 2. Cálculo dinámico de APUs
  const resumenCategoriasCOP: Record<APUResourceCategory, number> = {
    Materiales: 0,
    'Mano de Obra': 0,
    'Equipos y Herramienta': 0,
    Transporte: 0
  };

  const preApus = e4Data.apusDirectos.map((apu) => {
    const cantidadObra = getLinkedQuantity(apu);
    const desgloseCategoriaCOP: Record<APUResourceCategory, number> = {
      Materiales: 0,
      'Mano de Obra': 0,
      'Equipos y Herramienta': 0,
      Transporte: 0
    };

    const insumosCalculados = apu.insumos.map((ins) => {
      const overrideKey = `${apu.codigo}::${ins.id}`;
      const precioAplicado =
        apuPriceOverrides[overrideKey] !== undefined
          ? apuPriceOverrides[overrideKey]
          : ins.precioUnitarioCOP;
      const factorDesp = 1 + (ins.desperdicioPct || 0) / 100;
      const subtotalUnitario = ins.cantidadUnitaria * factorDesp * precioAplicado;
      desgloseCategoriaCOP[ins.categoria] += subtotalUnitario;
      return {
        ...ins,
        precioUnitarioCOP: precioAplicado
      };
    });

    const precioUnitarioDirectoCOP = Object.values(desgloseCategoriaCOP).reduce((a, b) => a + b, 0);
    const costoTotalCOP = precioUnitarioDirectoCOP * cantidadObra;

    (Object.keys(desgloseCategoriaCOP) as APUResourceCategory[]).forEach((cat) => {
      resumenCategoriasCOP[cat] += desgloseCategoriaCOP[cat] * cantidadObra;
    });

    return {
      ...apu,
      insumos: insumosCalculados,
      cantidadObra,
      precioUnitarioDirectoCOP,
      costoTotalCOP,
      desgloseCategoriaCOP,
      participacionPct: 0
    };
  });

  const costoDirectoTotalCOP = preApus.reduce((s, a) => s + a.costoTotalCOP, 0);
  const apusCalculados: ComputedAPUItem[] = preApus.map((a) => ({
    ...a,
    participacionPct: costoDirectoTotalCOP > 0 ? (a.costoTotalCOP / costoDirectoTotalCOP) * 100 : 0
  }));

  const costoDirectoPorM2COP = areaBaseM2 > 0 ? costoDirectoTotalCOP / areaBaseM2 : 0;

  // 3. Generador de Curva S 5D Semanal
  const totalPesoTareas = Math.max(
    1,
    tareasCPM.reduce((s, t) => s + (t.pesoCostoPorcentaje || 0), 0)
  );

  // Asignar presupuesto proporcional a cada tarea (cruzando peso con Costo Directo Real)
  const weeklyCostArr = new Array<number>(duracionTotalSemanas + 1).fill(0);
  tareasCPM.forEach((t) => {
    if (t.esHito || t.duracionDias <= 0) return;
    const taskBudget = (t.pesoCostoPorcentaje / totalPesoTareas) * costoDirectoTotalCOP;
    const spanWeeks = Math.max(1, t.semanaFin - t.semanaInicio + 1);
    const weeklyPortion = taskBudget / spanWeeks;
    for (let w = t.semanaInicio; w <= t.semanaFin; w++) {
      if (w >= 1 && w <= duracionTotalSemanas) {
        weeklyCostArr[w] += weeklyPortion;
      }
    }
  });

  // Niveles 3D por orden constructivo para mapeo 5D
  const allLevelOrder = [
    'SUBESTRUCTURA',
    'P-01',
    'P-02',
    'P-03',
    'P-04',
    'P-05',
    'P-06',
    'P-07',
    'P-08',
    'P-09',
    'P-10',
    'P-11',
    'P-12',
    'P-13',
    'P-14',
    'P-15',
    'P-16',
    'P-17',
    'P-18',
    'P-19',
    'P-20'
  ];

  // Determinar ventana de inicio/fin por nivel
  const levelWindow = new Map<string, { startW: number; endW: number }>();
  allLevelOrder.forEach((lvl) => {
    const matching = tareasCPM.filter((t) => !t.esHito && t.niveles3D.includes(lvl));
    if (matching.length > 0) {
      const minW = Math.min(...matching.map((m) => m.semanaInicio));
      const maxW = Math.max(...matching.map((m) => m.semanaFin));
      // Si la tarea abarca múltiples pisos (ej P-02 a P-05), escalonar proporcionalmente
      const primaryTask = matching.find((m) => m.niveles3D.length <= 5) || matching[0];
      const idxInTask = primaryTask.niveles3D.indexOf(lvl);
      if (primaryTask.niveles3D.length > 1 && idxInTask >= 0) {
        const span = Math.max(1, primaryTask.semanaFin - primaryTask.semanaInicio + 1);
        const subStart =
          primaryTask.semanaInicio +
          Math.floor((idxInTask / primaryTask.niveles3D.length) * span);
        const subEnd =
          primaryTask.semanaInicio +
          Math.max(
            subStart - primaryTask.semanaInicio,
            Math.ceil(((idxInTask + 1) / primaryTask.niveles3D.length) * span) - 1
          );
        levelWindow.set(lvl, {
          startW: Math.max(1, subStart),
          endW: Math.min(duracionTotalSemanas, Math.max(subStart, subEnd))
        });
      } else {
        levelWindow.set(lvl, { startW: minW, endW: maxW });
      }
    }
  });

  const curvaS5D: Weekly5DPoint[] = [];
  let acumCost = 0;
  for (let w = 1; w <= duracionTotalSemanas; w++) {
    const cSem = weeklyCostArr[w] || 0;
    acumCost += cSem;
    const pctFin = costoDirectoTotalCOP > 0 ? Math.min(100, (acumCost / costoDirectoTotalCOP) * 100) : 0;

    const tareasActivas = tareasCPM
      .filter((t) => !t.esHito && w >= t.semanaInicio && w <= t.semanaFin)
      .map((t) => t.id);

    const nivelesActivos: string[] = [];
    const nivelesCompletados: string[] = [];
    allLevelOrder.forEach((lvl) => {
      const win = levelWindow.get(lvl);
      if (!win) return;
      if (w > win.endW) nivelesCompletados.push(lvl);
      else if (w >= win.startW && w <= win.endW) nivelesActivos.push(lvl);
    });

    const pctFis =
      allLevelOrder.length > 0
        ? Math.min(
            100,
            ((nivelesCompletados.length + nivelesActivos.length * 0.5) / allLevelOrder.length) * 100
          )
        : pctFin;

    curvaS5D.push({
      semana: w,
      costoSemanalCOP: cSem,
      costoAcumuladoCOP: acumCost,
      avanceFinancieroPct: pctFin,
      avanceFisicoPct: w === duracionTotalSemanas ? 100 : pctFis,
      concretoAcumuladoM3: (concretoTotalM3 * pctFis) / 100,
      aceroAcumuladoTon: (aceroTotalTon * pctFis) / 100,
      tareasActivas,
      nivelesActivos,
      nivelesCompletados
    });
  }

  return {
    concretoTotalM3,
    aceroTotalKg,
    aceroTotalTon,
    areaBaseM2,
    excavacionTotalM3,
    formaletaTotalM2,
    tareasCPM,
    duracionTotalDias,
    duracionTotalSemanas,
    cantidadCriticas: tareasCPM.filter((t) => t.esCritica).length,
    cantidadSimultaneas: tareasCPM.filter((t) => t.esSimultanea).length,
    cantidadParalelas: tareasCPM.filter((t) => t.esParalela).length,
    apusCalculados,
    costoDirectoTotalCOP,
    costoDirectoPorM2COP,
    resumenCategoriasCOP,
    curvaS5D,
    totalMedidasSST: e4Data.medidasSST.length,
    riesgosCriticosSST: e4Data.medidasSST.filter((m) => m.nivelRiesgo === 'Crítico').length
  };
}

// ============================================================================
// PARSER NATIVO DE MS PROJECT (.XML - FORMATO MSPDI)
// ============================================================================

function parseIsoDurationToDays(isoStr: string | null | undefined): number {
  if (!isoStr) return 1;
  // Formato típico MS Project: PT80H0M0S (8h = 1 día) o P10D
  const dayMatch = isoStr.match(/P(\d+)D/i);
  if (dayMatch) return Math.max(0, Number(dayMatch[1]));
  const hourMatch = isoStr.match(/PT(\d+)H/i);
  if (hourMatch) return Math.max(0, Math.round(Number(hourMatch[1]) / 8));
  return 1;
}

export function parseMSProjectXML(
  xmlString: string,
  fileName: string,
  currentBase?: Entrega4Dataset
): Entrega4SyncState {
  const parser = new DOMParser();
  const doc = parser.parseFromString(xmlString, 'application/xml');
  const parserError = doc.querySelector('parsererror');
  if (parserError) {
    throw new Error('El archivo XML no corresponde a un esquema válido de MS Project.');
  }

  const taskEls = Array.from(doc.getElementsByTagName('Task'));
  if (taskEls.length === 0) {
    throw new Error('No se encontraron nodos <Task> dentro del archivo XML de MS Project.');
  }

  const uidToTaskId = new Map<string, string>();
  const rawTasks: {
    uid: string;
    idNum: string;
    wbs: string;
    nombre: string;
    duracionDias: number;
    esHito: boolean;
    summary: boolean;
    notes: string;
    preds: { predUid: string; tipo: PrecedenceType; lagDias: number }[];
  }[] = [];

  taskEls.forEach((el, idx) => {
    const getText = (tag: string) => el.getElementsByTagName(tag)[0]?.textContent?.trim() || '';
    const uid = getText('UID') || String(idx);
    const idNum = getText('ID') || String(idx);
    const summary = getText('Summary') === '1' || getText('Summary').toLowerCase() === 'true';
    const nombre = getText('Name');
    if (!nombre || uid === '0' || summary) return; // Saltar tarea resumen raíz o fases resumen

    const wbs = getText('WBS') || getText('OutlineNumber') || `T.${idNum}`;
    const durStr = getText('Duration');
    const esHito = getText('Milestone') === '1' || durStr === 'PT0H0M0S';
    const duracionDias = esHito ? 0 : Math.max(1, parseIsoDurationToDays(durStr));
    const notes = getText('Notes');

    const predLinks = Array.from(el.getElementsByTagName('PredecessorLink'));
    const preds = predLinks.map((p) => {
      const pUid = p.getElementsByTagName('PredecessorUID')[0]?.textContent?.trim() || '';
      const typeNum = p.getElementsByTagName('Type')[0]?.textContent?.trim() || '1';
      // MS Project Type: 0=FF, 1=FC(FS), 2=CF(SF), 3=CC(SS)
      const tipo: PrecedenceType = typeNum === '0' ? 'FF' : typeNum === '3' ? 'CC' : 'FC';
      const lagTenthsMin = Number(p.getElementsByTagName('LinkLag')[0]?.textContent?.trim() || '0');
      const lagDias = Math.round(lagTenthsMin / 4800); // 4800 décimas de minuto = 8h día
      return { predUid: pUid, tipo, lagDias };
    });

    const taskId = `MSP-${idNum}`;
    uidToTaskId.set(uid, taskId);
    rawTasks.push({ uid, idNum, wbs, nombre, duracionDias, esHito, summary, notes, preds });
  });

  if (rawTasks.length === 0) {
    throw new Error('El XML de MS Project solo contiene tareas resumen sin actividades ejecutables.');
  }

  const pesoEquitativo = Number((100 / Math.max(1, rawTasks.filter((r) => !r.esHito).length)).toFixed(2));

  const parsedTasks: ProjectScheduleTask[] = rawTasks.map((rt) => {
    const predecesoras: TaskPredecessor[] = rt.preds
      .map((p) => ({
        taskId: uidToTaskId.get(p.predUid) || '',
        tipo: p.tipo,
        lagDias: p.lagDias
      }))
      .filter((p) => p.taskId !== '');

    const lower = rt.nombre.toLowerCase();
    const frente: ProjectScheduleTask['frente'] = lower.includes('f1') || lower.includes('frente 1')
      ? 'Frente 1 (Ejes 1-9)'
      : lower.includes('f2') || lower.includes('frente 2')
        ? 'Frente 2 (Ejes 10-17)'
        : lower.includes('f3') || lower.includes('frente 3')
          ? 'Frente 3 (Ejes 18-25)'
          : lower.includes('f4') || lower.includes('frente 4')
            ? 'Frente 4 (Ejes 26-34)'
            : 'Torre General';

    const capitulo: ProjectScheduleTask['capitulo'] = lower.includes('pila') || lower.includes('ciment') || lower.includes('viga vf') || lower.includes('subest')
      ? '1. Subestructura'
      : lower.includes('contrapiso') || lower.includes('p-01')
        ? '2. Contrapiso & Arranques'
        : lower.includes('cubierta') || lower.includes('desmont') || lower.includes('p-20')
          ? '4. Cubierta & Cierre'
          : lower.includes('prelim') || lower.includes('implant')
            ? '0. Gestión & Preliminares'
            : '3. Superestructura Pisos';

    const niveles3D: string[] = [];
    if (capitulo === '1. Subestructura' || capitulo === '0. Gestión & Preliminares') {
      niveles3D.push('SUBESTRUCTURA');
    } else if (capitulo === '2. Contrapiso & Arranques') {
      niveles3D.push('P-01');
    } else if (capitulo === '4. Cubierta & Cierre') {
      niveles3D.push('P-20');
    } else {
      niveles3D.push('P-05', 'P-10', 'P-15', 'P-19');
    }

    return {
      id: uidToTaskId.get(rt.uid) || `MSP-${rt.idNum}`,
      wbs: rt.wbs,
      nombre: rt.nombre,
      capitulo,
      frente,
      niveles3D,
      duracionDias: rt.duracionDias,
      predecesoras,
      esHito: rt.esHito,
      esSimultanea: predecesoras.some((p) => p.tipo === 'CC'),
      esParalela: predecesoras.some((p) => p.tipo === 'FF') || lower.includes('paralel'),
      cuadrillaAsignada: 'Cuadrilla Importada MS Project',
      responsable: 'Director / Planeación',
      codigoAPURef: 'APU-04',
      pesoCostoPorcentaje: rt.esHito ? 0 : pesoEquitativo,
      notasProject: rt.notes || 'Importado desde XML de Microsoft Project'
    };
  });

  const nextData = currentBase
    ? (JSON.parse(JSON.stringify(currentBase)) as Entrega4Dataset)
    : cloneBaselineE4();

  nextData.tareasProject = parsedTasks;
  nextData.version = `MS Project XML: ${fileName}`;

  const nextState: Entrega4SyncState = {
    sourceMode: 'ms_project_xml',
    fileName,
    timestamp: new Date().toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
    updatedSections: ['4.1 Programación MS Project (XML)'],
    sheetsDetected: ['MS Project MSPDI XML'],
    data: nextData
  };

  saveEntrega4State(nextState);
  return nextState;
}

// ============================================================================
// PARSER EXCEL MULTIHOJA / CSV / GOOGLE SHEETS PARA ENTREGA 4
// ============================================================================

function normalizeKey(str: string): string {
  return String(str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]/g, '');
}

function parseLatinoNumber(raw: unknown, fallback = 0): number {
  if (typeof raw === 'number' && !Number.isNaN(raw)) return raw;
  const s = String(raw || '').trim().replace(/\$/g, '').replace(/\s+/g, '');
  if (!s) return fallback;
  if (s.includes(',') && s.includes('.')) {
    const lastComma = s.lastIndexOf(',');
    const lastDot = s.lastIndexOf('.');
    if (lastComma > lastDot) return Number(s.replace(/\./g, '').replace(',', '.')) || fallback;
    return Number(s.replace(/,/g, '')) || fallback;
  }
  if (s.includes(',') && !s.includes('.')) {
    const parts = s.split(',');
    if (parts[1] && parts[1].length === 3) return Number(s.replace(/,/g, '')) || fallback;
    return Number(s.replace(',', '.')) || fallback;
  }
  const n = Number(s);
  return Number.isFinite(n) ? n : fallback;
}

type NormalizedRow = Record<string, string>;

function normalizeSheetRows(ws: XLSX.WorkSheet): NormalizedRow[] {
  const json = XLSX.utils.sheet_to_json<Record<string, unknown>>(ws, { defval: '' });
  return json.map((row) => {
    const out: NormalizedRow = {};
    Object.entries(row).forEach(([k, v]) => {
      out[normalizeKey(k)] = String(v ?? '').trim();
    });
    return out;
  });
}

function pick(row: NormalizedRow, ...keys: string[]): string {
  for (const k of keys) {
    const nk = normalizeKey(k);
    if (row[nk] !== undefined && row[nk] !== '') return row[nk];
  }
  return '';
}

function classifyE4Sheet(sheetName: string, rows: NormalizedRow[]): '4.1' | '4.2' | '4.3' | '4.4' | null {
  const s = normalizeKey(sheetName);
  if (s.includes('41') || s.includes('project') || s.includes('cronograma') || s.includes('programacion')) return '4.1';
  if (s.includes('42') || s.includes('apu') || s.includes('costo') || s.includes('presupuesto')) return '4.2';
  if (s.includes('43') || s.includes('sst') || s.includes('seguridad')) return '4.3';
  if (s.includes('44') || s.includes('plano') || s.includes('5d')) return '4.4';

  const first = rows[0] || {};
  const keys = Object.keys(first);
  if (keys.some((k) => k.includes('duracion') || k.includes('predecesora'))) return '4.1';
  if (keys.some((k) => k.includes('preciounitario') || k.includes('insumo') || k.includes('apu'))) return '4.2';
  if (keys.some((k) => k.includes('peligro') || k.includes('epp') || k.includes('normativa'))) return '4.3';
  if (keys.some((k) => k.includes('codigoplano') || k.includes('fase5d'))) return '4.4';
  return null;
}

function parsePredecessorsString(raw: string): TaskPredecessor[] {
  if (!raw.trim()) return [];
  return raw
    .split(/[;,]+/)
    .map((part) => part.trim())
    .filter(Boolean)
    .map((token) => {
      // Acepta formatos tipo "T-01 FC +2", "T-03 CC", "T-06"
      const m = token.match(/^([A-Za-z0-9\-_.]+)(?:\s*(FC|CC|FF|FS|SS))?(?:\s*([+-]?\d+))?/i);
      if (!m) return null;
      const tRaw = (m[2] || 'FC').toUpperCase();
      const tipo: PrecedenceType = tRaw === 'CC' || tRaw === 'SS' ? 'CC' : tRaw === 'FF' ? 'FF' : 'FC';
      return {
        taskId: m[1],
        tipo,
        lagDias: m[3] ? Number(m[3]) : 0
      };
    })
    .filter((x): x is TaskPredecessor => x !== null);
}

export function parseEntrega4Workbook(
  wb: XLSX.WorkBook,
  fileName: string,
  currentBase?: Entrega4Dataset
): Entrega4SyncState {
  const nextData = currentBase
    ? (JSON.parse(JSON.stringify(currentBase)) as Entrega4Dataset)
    : cloneBaselineE4();

  const updatedSections = new Set<string>();
  const sheetsDetected = [...wb.SheetNames];

  for (const sheetName of wb.SheetNames) {
    const ws = wb.Sheets[sheetName];
    const rows = normalizeSheetRows(ws);
    if (rows.length === 0) continue;

    const target = classifyE4Sheet(sheetName, rows);

    if (target === '4.1') {
      const parsedTasks: ProjectScheduleTask[] = rows
        .map((r, idx): ProjectScheduleTask | null => {
          const nombre = pick(r, 'nombre', 'actividad', 'tarea');
          if (!nombre) return null;
          const preds = parsePredecessorsString(pick(r, 'predecesoras', 'predecesor'));
          const dur = Math.max(0, Math.round(parseLatinoNumber(pick(r, 'duraciondias', 'duracion'), 5)));
          const nivelesRaw = pick(r, 'niveles3d', 'nivel', 'niveles');
          const niveles3D = nivelesRaw
            ? nivelesRaw.split(/[;,]+/).map((s) => s.trim()).filter(Boolean)
            : ['P-01'];

          return {
            id: pick(r, 'id', 'codigo') || `T-${idx + 1}`,
            wbs: pick(r, 'wbs', 'edt') || `4.${idx + 1}`,
            nombre,
            capitulo: (pick(r, 'capitulo') as ProjectScheduleTask['capitulo']) || '3. Superestructura Pisos',
            frente: (pick(r, 'frente') as ProjectScheduleTask['frente']) || 'Torre General',
            niveles3D,
            duracionDias: dur,
            predecesoras: preds,
            esHito: dur === 0 || pick(r, 'eshito').toLowerCase() === 'si',
            esSimultanea: preds.some((p) => p.tipo === 'CC') || pick(r, 'simultanea').toLowerCase() === 'si',
            esParalela: preds.some((p) => p.tipo === 'FF') || pick(r, 'paralela').toLowerCase() === 'si',
            cuadrillaAsignada: pick(r, 'cuadrillaasignada', 'cuadrilla') || 'Cuadrilla Obra',
            responsable: pick(r, 'responsable') || 'Residente Obra',
            codigoAPURef: pick(r, 'codigoapuref', 'apu') || 'APU-04',
            pesoCostoPorcentaje: parseLatinoNumber(pick(r, 'pesocostoporcentaje', 'peso'), 5),
            notasProject: pick(r, 'notasproject', 'notas') || 'Sincronizado desde Excel/Sheets E4'
          };
        })
        .filter((x): x is ProjectScheduleTask => x !== null);

      if (parsedTasks.length > 0) {
        nextData.tareasProject = parsedTasks;
        updatedSections.add('4.1 Programación MS Project');
      }
    }

    if (target === '4.2') {
      const grouped = new Map<string, APUItem>();
      rows.forEach((r) => {
        const codigo = pick(r, 'codigoapu', 'codigo', 'idapu');
        if (!codigo) return;
        const existing = grouped.get(codigo);
        const insumoDesc = pick(r, 'insumo', 'descripcioninsumo', 'recurso');
        const catRaw = pick(r, 'categoria', 'tipo').toLowerCase();
        const categoria: APUResourceCategory = catRaw.includes('mano')
          ? 'Mano de Obra'
          : catRaw.includes('equip') || catRaw.includes('herram')
            ? 'Equipos y Herramienta'
            : catRaw.includes('transp')
              ? 'Transporte'
              : 'Materiales';

        if (!existing) {
          const baseMatch = nextData.apusDirectos.find((a) => a.codigo === codigo);
          grouped.set(codigo, {
            codigo,
            capitulo: pick(r, 'capitulo') || baseMatch?.capitulo || '3. Superestructura',
            descripcion: pick(r, 'descripcionapu', 'descripcion') || baseMatch?.descripcion || codigo,
            unidad: pick(r, 'unidadapu', 'unidad') || baseMatch?.unidad || 'm³',
            enlaceE2: (pick(r, 'enlacee2') as APUItem['enlaceE2']) || baseMatch?.enlaceE2 || 'fijo',
            cantidadFijaBase: parseLatinoNumber(pick(r, 'cantidadobra', 'cantidadbase'), baseMatch?.cantidadFijaBase ?? 1),
            etiquetaOrigenCantidad: pick(r, 'etiquetaorigencantidad', 'origen') || baseMatch?.etiquetaOrigenCantidad || 'Archivo E4',
            rendimientoCuadrilla: pick(r, 'rendimientocuadrilla', 'rendimiento') || baseMatch?.rendimientoCuadrilla || 'Según programación',
            insumos: []
          });
        }

        const item = grouped.get(codigo)!;
        if (insumoDesc) {
          item.insumos.push({
            id: `INS-${codigo}-${item.insumos.length + 1}`,
            categoria,
            descripcion: insumoDesc,
            unidad: pick(r, 'unidadinsumo', 'unidad') || item.unidad,
            cantidadUnitaria: parseLatinoNumber(pick(r, 'cantidadunitaria', 'rendimientoinsumo'), 1),
            desperdicioPct: parseLatinoNumber(pick(r, 'desperdiciopct', 'desperdicio'), 0),
            precioUnitarioCOP: parseLatinoNumber(pick(r, 'preciounitariocop', 'preciounitario', 'valorunitario'), 0)
          });
        }
      });

      const apusArray = Array.from(grouped.values()).filter((a) => a.insumos.length > 0);
      if (apusArray.length > 0) {
        nextData.apusDirectos = apusArray;
        updatedSections.add('4.2 APU y Costos Directos');
      }
    }

    if (target === '4.3') {
      const medidas: SSTControlMeasure[] = rows
        .map((r, idx) => {
          const actividad = pick(r, 'actividad', 'tarea');
          if (!actividad) return null;
          const riskRaw = pick(r, 'nivelriesgo', 'riesgo').toLowerCase();
          const nivelRiesgo: SSTControlMeasure['nivelRiesgo'] = riskRaw.includes('crit') || riskRaw.includes('crít')
            ? 'Crítico'
            : riskRaw.includes('medio')
              ? 'Medio'
              : 'Alto';
          return {
            id: pick(r, 'id', 'codigo') || `SST-${idx + 1}`,
            actividad,
            numeralRelacionado: pick(r, 'numeralrelacionado', 'numeral') || 'Entrega 4 SST',
            peligroPrincipal: pick(r, 'peligroprincipal', 'peligro') || 'Riesgo operativo estructural',
            nivelRiesgo,
            normativaAplicable: pick(r, 'normativaaplicable', 'normativa') || 'Dec. 1072 / Res. 4272',
            controlesIngenieria: pick(r, 'controlesingenieria', 'controlingenieria') || 'Protección colectiva certificada',
            controlesAdministrativos: pick(r, 'controlesadministrativos', 'controladmin') || 'Permiso de trabajo diario',
            eppObligatorio: pick(r, 'eppobligatorio', 'epp')
              .split(/[;,]+/)
              .map((s) => s.trim())
              .filter(Boolean),
            frecuenciaInspeccion: pick(r, 'frecuenciainspeccion', 'frecuencia') || 'Diaria',
            responsableSST: pick(r, 'responsablesst', 'responsable') || 'Residente SST'
          };
        })
        .filter((x): x is SSTControlMeasure => x !== null);

      if (medidas.length > 0) {
        nextData.medidasSST = medidas;
        updatedSections.add('4.3 Seguridad Industrial (SST)');
      }
    }

    if (target === '4.4') {
      const planos: Blueprint5DMapping[] = rows
        .map((r, idx) => {
          const codigoPlano = pick(r, 'codigoplano', 'plano');
          if (!codigoPlano) return null;
          return {
            id: pick(r, 'id') || `P5D-${idx + 1}`,
            codigoPlano,
            tituloPlano: pick(r, 'tituloplano', 'titulo') || codigoPlano,
            revisionVigente: pick(r, 'revisionvigente', 'revision') || 'Rev. APO',
            disciplina: (pick(r, 'disciplina') as Blueprint5DMapping['disciplina']) || 'Estructural',
            fase5D: pick(r, 'fase5d', 'fase') || 'Superestructura 5D',
            niveles3D: pick(r, 'niveles3d', 'niveles').split(/[;,]+/).map((s) => s.trim()).filter(Boolean),
            tareasProjectIds: pick(r, 'tareasprojectids', 'tareas').split(/[;,]+/).map((s) => s.trim()).filter(Boolean),
            codigosAPU: pick(r, 'codigosapu', 'apu').split(/[;,]+/).map((s) => s.trim()).filter(Boolean),
            elementosCubiertos: pick(r, 'elementoscubiertos', 'elementos') || 'Elementos estructurales',
            estadoTrazabilidad: 'Verificado 5D'
          };
        })
        .filter((x): x is Blueprint5DMapping => x !== null);

      if (planos.length > 0) {
        nextData.planos5D = planos;
        updatedSections.add('4.4 Planos y Modelado 5D');
      }
    }
  }

  const nextState: Entrega4SyncState = {
    sourceMode: 'local_file',
    fileName,
    timestamp: new Date().toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
    updatedSections: Array.from(updatedSections),
    sheetsDetected,
    data: nextData
  };

  saveEntrega4State(nextState);
  return nextState;
}

export function parseEntrega4CSV(
  rawCSV: string,
  fileName: string,
  sheetsUrl?: string,
  currentBase?: Entrega4Dataset
): Entrega4SyncState {
  const wb = XLSX.read(rawCSV, { type: 'string' });
  const res = parseEntrega4Workbook(wb, fileName, currentBase);
  const finalState: Entrega4SyncState = {
    ...res,
    sourceMode: sheetsUrl ? 'google_sheets' : 'local_file',
    sheetsUrl
  };
  saveEntrega4State(finalState);
  return finalState;
}

function buildGoogleSheetsCsvUrl(url: string): string | null {
  const trimmed = url.trim();
  if (!trimmed) return null;
  if (trimmed.includes('output=csv') || trimmed.endsWith('.csv')) return trimmed;
  const idMatch = trimmed.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
  if (!idMatch) return null;
  const gidMatch = trimmed.match(/[?#&]gid=(\d+)/);
  const gid = gidMatch ? gidMatch[1] : '0';
  return `https://docs.google.com/spreadsheets/d/${idMatch[1]}/export?format=csv&gid=${gid}`;
}

export async function syncEntrega4FromGoogleSheetsUrl(
  url: string,
  currentBase?: Entrega4Dataset
): Promise<Entrega4SyncState> {
  const csvUrl = buildGoogleSheetsCsvUrl(url);
  if (!csvUrl) {
    throw new Error('Ingresa una URL válida de Google Sheets para Entrega 4.');
  }
  const response = await fetch(csvUrl, { cache: 'no-cache' });
  if (!response.ok) {
    throw new Error(`No se pudo leer la hoja de Entrega 4 (HTTP ${response.status}).`);
  }
  const rawCSV = await response.text();
  if (!rawCSV || rawCSV.trim().startsWith('<!DOCTYPE html')) {
    throw new Error('La URL devolvió HTML en lugar de CSV. Habilita lectura pública.');
  }
  try {
    localStorage.setItem(STORAGE_E4_SHEETS_URL_KEY, url.trim());
  } catch {
    // Ignorar
  }
  return parseEntrega4CSV(rawCSV, 'Google Sheets E4 (En Vivo)', url.trim(), currentBase);
}

/**
 * Descarga una plantilla Excel multihoja para Entrega 4 (4.1 Project, 4.2 APU, 4.3 SST, 4.4 Planos 5D)
 */
export function downloadEntrega4TemplateWorkbook(data: Entrega4Dataset): void {
  const wb = XLSX.utils.book_new();

  const rows41 = data.tareasProject.map((t) => ({
    ID: t.id,
    WBS: t.wbs,
    Nombre: t.nombre,
    Capitulo: t.capitulo,
    Frente: t.frente,
    Niveles3D: t.niveles3D.join('; '),
    DuracionDias: t.duracionDias,
    Predecesoras: t.predecesoras
      .map((p) => `${p.taskId} ${p.tipo}${p.lagDias !== 0 ? (p.lagDias > 0 ? `+${p.lagDias}` : `${p.lagDias}`) : ''}`)
      .join('; '),
    EsHito: t.esHito ? 'Si' : 'No',
    Simultanea: t.esSimultanea ? 'Si' : 'No',
    Paralela: t.esParalela ? 'Si' : 'No',
    CuadrillaAsignada: t.cuadrillaAsignada,
    Responsable: t.responsable,
    CodigoAPURef: t.codigoAPURef,
    PesoCostoPorcentaje: t.pesoCostoPorcentaje,
    NotasProject: t.notasProject
  }));
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(rows41), '4.1_Project');

  const rows42 = data.apusDirectos.flatMap((a) =>
    a.insumos.map((i) => ({
      CodigoAPU: a.codigo,
      Capitulo: a.capitulo,
      DescripcionAPU: a.descripcion,
      UnidadAPU: a.unidad,
      EnlaceE2: a.enlaceE2,
      CantidadBase: a.cantidadFijaBase,
      RendimientoCuadrilla: a.rendimientoCuadrilla,
      Categoria: i.categoria,
      Insumo: i.descripcion,
      UnidadInsumo: i.unidad,
      CantidadUnitaria: i.cantidadUnitaria,
      DesperdicioPct: i.desperdicioPct,
      PrecioUnitarioCOP: i.precioUnitarioCOP
    }))
  );
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(rows42), '4.2_APU');

  const rows43 = data.medidasSST.map((s) => ({
    ID: s.id,
    Actividad: s.actividad,
    NumeralRelacionado: s.numeralRelacionado,
    PeligroPrincipal: s.peligroPrincipal,
    NivelRiesgo: s.nivelRiesgo,
    NormativaAplicable: s.normativaAplicable,
    ControlesIngenieria: s.controlesIngenieria,
    ControlesAdministrativos: s.controlesAdministrativos,
    EPPObligatorio: s.eppObligatorio.join('; '),
    FrecuenciaInspeccion: s.frecuenciaInspeccion,
    ResponsableSST: s.responsableSST
  }));
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(rows43), '4.3_SST');

  const rows44 = data.planos5D.map((p) => ({
    ID: p.id,
    CodigoPlano: p.codigoPlano,
    TituloPlano: p.tituloPlano,
    RevisionVigente: p.revisionVigente,
    Disciplina: p.disciplina,
    Fase5D: p.fase5D,
    Niveles3D: p.niveles3D.join('; '),
    TareasProjectIDs: p.tareasProjectIds.join('; '),
    CodigosAPU: p.codigosAPU.join('; '),
    ElementosCubiertos: p.elementosCubiertos
  }));
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(rows44), '4.4_Planos_5D');

  XLSX.writeFile(wb, 'ENTREGA_4_TORRE_1_MONTANA_PLANTILLA.xlsx');
}
