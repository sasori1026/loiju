/**
 * SERVICIO DE SINCRONIZACIÓN INDEPENDIENTE PARA ENTREGA 3 (NUMERALES 3.1 A 3.7)
 * Mantiene desacoplados los archivos propios de Entrega 3 respecto a CANTIDADES (Entrega 2),
 * conservando la línea base oficial actual hasta que se cargue un Excel/CSV o Google Sheet E3,
 * y calcula métricas cruzadas en tiempo real con los totales vivos de Entrega 2.
 */

import * as XLSX from 'xlsx';
import {
  OBRAS_PROVISIONALES_DATA,
  FORMALETAS_TECNICA_EXT,
  DISENO_FORMALETERIA_DATA,
  TRANSPORTE_OBRA_DATA,
  PERSONAL_HERRAMIENTA_DATA,
  PLANTA_FORMALETAS_CONFIG,
  FLUJOS_PREVIOS_DATA,
  ProvisionalFacility,
  SiteAccessDefinition,
  ActivityLaborTooling,
  PreExecutionMaterialFlow
} from '../data/entrega3Data';
import {
  PLANTAS_PROCESAMIENTO_DATA,
  ProcessingPlantConfig
} from '../data/earthworkAndFormworkData';
import {
  buildGoogleSheetsCsvUrl,
  MasterSyncResult,
  parseLatinoNumber
} from './masterAutoSyncService';

export interface Entrega3Dataset {
  provisionales: typeof OBRAS_PROVISIONALES_DATA;
  formaletas: typeof FORMALETAS_TECNICA_EXT;
  disenoFormaleta: typeof DISENO_FORMALETERIA_DATA;
  transporte: typeof TRANSPORTE_OBRA_DATA;
  personalHerramienta: typeof PERSONAL_HERRAMIENTA_DATA;
  plantas: ProcessingPlantConfig[];
  flujosPrevios: typeof FLUJOS_PREVIOS_DATA;
}

export interface Entrega3SyncState {
  sourceMode: 'baseline' | 'local_file' | 'google_sheets';
  fileName: string;
  sheetsUrl?: string;
  timestamp: string;
  updatedSections: string[];
  sheetsDetected: string[];
  data: Entrega3Dataset;
}

export interface Entrega3CrossMetrics {
  fuenteE2Nombre: string;
  concretoTotalM3: number;
  aceroTotalKg: number;
  aceroTotalTon: number;
  areaBaseM2: number;
  losasConcretoM3: number;
  murosConcretoM3: number;
  mixersRequeridos: number;
  horasBombeoNetas: number;
  diasPatioAcero: number;
  galonesDesmoldanteCalc: number;
  totalPersonalDirecto: number;
}

const STORAGE_E3_STATE_KEY = 'apppal_e3_sync_state_v1';
const STORAGE_E3_SHEETS_URL_KEY = 'apppal_e3_sheets_url_v1';
const STORAGE_E3_SHEETS_CSV_KEY = 'apppal_e3_sheets_csv_v1';

function cloneBaselineDataset(): Entrega3Dataset {
  return JSON.parse(
    JSON.stringify({
      provisionales: OBRAS_PROVISIONALES_DATA,
      formaletas: FORMALETAS_TECNICA_EXT,
      disenoFormaleta: DISENO_FORMALETERIA_DATA,
      transporte: TRANSPORTE_OBRA_DATA,
      personalHerramienta: PERSONAL_HERRAMIENTA_DATA,
      plantas: [PLANTA_FORMALETAS_CONFIG, ...PLANTAS_PROCESAMIENTO_DATA],
      flujosPrevios: FLUJOS_PREVIOS_DATA
    })
  );
}

export function getBaselineEntrega3State(): Entrega3SyncState {
  return {
    sourceMode: 'baseline',
    fileName: 'Base Oficial Entrega 3 (Inicial)',
    timestamp: 'Línea Base Activa',
    updatedSections: [],
    sheetsDetected: [],
    data: cloneBaselineDataset()
  };
}

export function getSavedEntrega3SheetsUrl(): string {
  try {
    return localStorage.getItem(STORAGE_E3_SHEETS_URL_KEY) || '';
  } catch {
    return '';
  }
}

export function saveEntrega3State(state: Entrega3SyncState): void {
  try {
    localStorage.setItem(STORAGE_E3_STATE_KEY, JSON.stringify(state));
  } catch {
    // Ignorar errores de cuota de almacenamiento local
  }
}

export function loadSavedEntrega3State(): Entrega3SyncState {
  try {
    const raw = localStorage.getItem(STORAGE_E3_STATE_KEY);
    if (!raw) return getBaselineEntrega3State();
    const parsed = JSON.parse(raw) as Entrega3SyncState;
    if (!parsed || !parsed.data || !parsed.data.provisionales) {
      return getBaselineEntrega3State();
    }
    return parsed;
  } catch {
    return getBaselineEntrega3State();
  }
}

export function clearEntrega3SavedState(): Entrega3SyncState {
  try {
    localStorage.removeItem(STORAGE_E3_STATE_KEY);
    localStorage.removeItem(STORAGE_E3_SHEETS_URL_KEY);
    localStorage.removeItem(STORAGE_E3_SHEETS_CSV_KEY);
  } catch {
    // Ignorar errores de almacenamiento
  }
  return getBaselineEntrega3State();
}

export function computeEntrega3CrossMetrics(
  masterSyncResult: MasterSyncResult | null,
  e3Data: Entrega3Dataset
): Entrega3CrossMetrics {
  const concretoTotalM3 =
    masterSyncResult && masterSyncResult.totales.concretoM3 > 0
      ? masterSyncResult.totales.concretoM3
      : 4973.9578;
  const aceroTotalKg =
    masterSyncResult && masterSyncResult.totales.aceroKg > 0
      ? masterSyncResult.totales.aceroKg
      : 318032.9183;
  const areaBaseM2 =
    masterSyncResult && masterSyncResult.areaBaseM2 > 0
      ? masterSyncResult.areaBaseM2
      : 12255;

  const records = masterSyncResult?.records || [];
  const losasRec = records.find((r) => r.elemento.toLowerCase().includes('losa'));
  const murosRec = records.find((r) => r.elemento.toLowerCase().includes('muro'));

  const losasConcretoM3 = losasRec ? losasRec.concretoM3 : 1309.14;
  const murosConcretoM3 = murosRec ? murosRec.concretoM3 : 2271.991;

  const aceroTotalTon = aceroTotalKg / 1000;
  const mixersRequeridos = Math.ceil(concretoTotalM3 / 8);
  const horasBombeoNetas = concretoTotalM3 / 35;
  const diasPatioAcero = aceroTotalTon / 5.5;
  const galonesDesmoldanteCalc =
    (e3Data.formaletas.resumen.areaContactoTotalM2 || 39322) * 0.05;
  const totalPersonalDirecto = e3Data.personalHerramienta.actividades.reduce(
    (sum, a) => sum + (Number(a.totalPersonal) || 0),
    0
  );

  return {
    fuenteE2Nombre: masterSyncResult?.fileName || 'CANTIDADES__31ccc25d',
    concretoTotalM3,
    aceroTotalKg,
    aceroTotalTon,
    areaBaseM2,
    losasConcretoM3,
    murosConcretoM3,
    mixersRequeridos,
    horasBombeoNetas,
    diasPatioAcero,
    galonesDesmoldanteCalc,
    totalPersonalDirecto
  };
}

// ============================================================================
// UTILIDADES DE PARSEO FLEXIBLE POR COLUMNAS PARA LIBROS EXCEL / CSV DE E3
// ============================================================================
function normalizeKey(str: string): string {
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
}

type NormalizedRow = Record<string, string>;

function normalizeSheetRows(ws: XLSX.WorkSheet): NormalizedRow[] {
  const rawRows = XLSX.utils.sheet_to_json<Record<string, unknown>>(ws, { defval: '' });
  return rawRows
    .map((row) => {
      const out: NormalizedRow = {};
      for (const [k, v] of Object.entries(row)) {
        const nk = normalizeKey(k);
        if (nk) out[nk] = String(v ?? '').trim();
      }
      return out;
    })
    .filter((r) => Object.values(r).some((v) => v.length > 0));
}

function pick(row: NormalizedRow, ...candidates: string[]): string {
  for (const c of candidates) {
    const nc = normalizeKey(c);
    if (row[nc] !== undefined && row[nc] !== '') {
      return row[nc];
    }
    const partial = Object.keys(row).find((k) => k.includes(nc) && row[k] !== '');
    if (partial) return row[partial];
  }
  return '';
}

function classifySheetTarget(sheetName: string, rows: NormalizedRow[]): string | null {
  const s = normalizeKey(sheetName);
  const headers = rows.length > 0 ? Object.keys(rows[0]).join(' ') : '';

  if (s.includes('31') || s.includes('provisional') || s.includes('acceso') || headers.includes('aream2') && headers.includes('servicios')) {
    return '3.1';
  }
  if (s.includes('32') || (s.includes('formaleta') && !s.includes('diseno') && !s.includes('planta')) || headers.includes('rotacionciclo')) {
    return '3.2';
  }
  if (s.includes('33') || s.includes('diseno') || headers.includes('criteriocarga') || headers.includes('estanqueidad')) {
    return '3.3';
  }
  if (s.includes('34') || s.includes('transporte') || s.includes('recorrido') || s.includes('izaje') || headers.includes('modelocapacidad')) {
    return '3.4';
  }
  if (s.includes('35') || s.includes('personal') || s.includes('cuadrilla') || s.includes('herramienta') || headers.includes('cargo')) {
    return '3.5';
  }
  if (s.includes('36') || s.includes('planta') || headers.includes('capacidadefectiva')) {
    return '3.6';
  }
  if (s.includes('37') || s.includes('flujo') || s.includes('aligerante') || headers.includes('ventanaprevia')) {
    return '3.7';
  }
  return null;
}

function applySectionRows(
  target: string,
  rows: NormalizedRow[],
  nextData: Entrega3Dataset,
  updatedSections: Set<string>
): void {
  if (rows.length === 0) return;

  if (target === '3.1') {
    const instalacionesParsed: ProvisionalFacility[] = [];
    const accesosParsed: SiteAccessDefinition[] = [];

    rows.forEach((r, idx) => {
      const tipo = pick(r, 'tipo', 'tipoacceso', 'seccion');
      if (tipo.toLowerCase().includes('vehicular') || tipo.toLowerCase().includes('peatonal')) {
        accesosParsed.push({
          id: pick(r, 'id', 'codigo') || `ACC-${idx + 1}`,
          tipo: tipo.toLowerCase().includes('peatonal')
            ? 'Acceso Peatonal y Emergencias'
            : 'Acceso Vehicular Pesado',
          ubicacion: pick(r, 'ubicacion', 'ubicacioncriterio', 'lugar') || 'Por definir en lote',
          anchoLibreM: pick(r, 'ancholibrem', 'ancho') || 'Según diseño vial',
          pendienteMax: pick(r, 'pendientemax', 'pendiente') || '<= 4.0%',
          horarioOperacion: pick(r, 'horariooperacion', 'horario') || '07:00 – 17:00 h',
          controlAcceso: pick(r, 'controlacceso', 'control') || 'Garita / Registro',
          criteriosSeguridad: (pick(r, 'criteriosseguridad', 'criterio', 'criteriotecnico') || 'Segregación peatonal/vehicular obligatoria')
            .split(';')
            .map((s) => s.trim())
            .filter(Boolean)
        });
      } else {
        const nombre = pick(r, 'nombre', 'instalacion', 'descripcion');
        if (!nombre) return;
        const rawCat = pick(r, 'categoria') as ProvisionalFacility['categoria'];
        const categoria: ProvisionalFacility['categoria'] =
          rawCat === 'Logística' || rawCat === 'Almacenamiento' || rawCat === 'Administración & QA/QC' || rawCat === 'SST & Ambiental'
            ? rawCat
            : 'Logística';
        instalacionesParsed.push({
          id: pick(r, 'id', 'codigo') || `PROV-${String(idx + 1).padStart(2, '0')}`,
          nombre,
          categoria,
          ubicacionCriterio: pick(r, 'ubicacioncriterio', 'ubicacion') || 'Implantación en lote',
          areaM2: parseLatinoNumber(pick(r, 'aream2', 'area'), 25),
          servicios: pick(r, 'servicios') || 'Energía y agua provisional',
          criterioTecnico: pick(r, 'criteriotecnico', 'criterio', 'observaciones') || nombre
        });
      }
    });

    if (instalacionesParsed.length > 0) {
      nextData.provisionales.instalaciones = instalacionesParsed;
      nextData.provisionales.resumen.areaImplantacionM2 = instalacionesParsed.reduce(
        (s, x) => s + x.areaM2,
        0
      );
      updatedSections.add('3.1 Obras Provisionales');
    }
    if (accesosParsed.length > 0) {
      nextData.provisionales.accesos = accesosParsed;
      updatedSections.add('3.1 Accesos');
    }
  }

  if (target === '3.2') {
    const specs = rows
      .map((r) => ({
        sistema: pick(r, 'sistema', 'elemento', 'nombre'),
        aleacionMaterial: pick(r, 'aleacionmaterial', 'material', 'especificacion'),
        cantidadEnObra: pick(r, 'cantidadenobra', 'cantidad'),
        rotacionCiclo: pick(r, 'rotacionciclo', 'rotacion', 'ciclo'),
        vidaUtilCiclos: pick(r, 'vidautilciclos', 'vidautil') || '250+ usos'
      }))
      .filter((s) => s.sistema.length > 0);

    if (specs.length > 0) {
      nextData.formaletas.especificacionesGenerales = specs;
      updatedSections.add('3.2 Formaletas y Rotación');
    }

    const totalAreaRow = rows.find((r) => pick(r, 'areacontactototalm2') !== '');
    if (totalAreaRow) {
      const aTotal = parseLatinoNumber(pick(totalAreaRow, 'areacontactototalm2'), 0);
      if (aTotal > 0) {
        nextData.formaletas.resumen.areaContactoTotalM2 = aTotal;
        nextData.formaletas.resumen.consumoDesmoldanteTotalGal = Number((aTotal * 0.05).toFixed(1));
      }
      const ciclo = parseLatinoNumber(pick(totalAreaRow, 'ciclorotaciondias'), 0);
      if (ciclo > 0) nextData.formaletas.resumen.cicloRotacionDias = ciclo;
    }
  }

  if (target === '3.3') {
    const criterios = rows
      .map((r, idx) => ({
        codigo: pick(r, 'codigo', 'id') || `DF-0${idx + 1}`,
        componente: pick(r, 'componente', 'elemento'),
        criterioCarga: pick(r, 'criteriocarga', 'carga'),
        modulado: pick(r, 'modulado', 'modulacion'),
        fijacionYApuntalamiento: pick(r, 'fijacionyapuntalamiento', 'fijacion', 'apuntalamiento'),
        estanqueidad: pick(r, 'estanqueidad', 'acabado')
      }))
      .filter((c) => c.componente.length > 0);

    if (criterios.length > 0) {
      nextData.disenoFormaleta.criteriosDiseno = criterios;
      updatedSections.add('3.3 Diseño de Formaletería');
    }
  }

  if (target === '3.4') {
    const verticales = [] as typeof nextData.transporte.equiposVerticales;
    const horizontales = [] as typeof nextData.transporte.equiposHorizontales;

    rows.forEach((r, idx) => {
      const modal = pick(r, 'modalidad', 'ambito', 'tipo').toLowerCase();
      const equipo = pick(r, 'equipo', 'nombre');
      if (!equipo) return;
      // Regla estricta Torre 1 Montaña: ignorar malacates si aparecieran por error, manteniendo Torre Grúa + Bomba
      if (modal.includes('vertical') || equipo.toLowerCase().includes('grúa') || equipo.toLowerCase().includes('grua') || equipo.toLowerCase().includes('bomba')) {
        verticales.push({
          id: pick(r, 'id', 'codigo') || `TV-0${verticales.length + 1}`,
          equipo,
          modeloCapacidad: pick(r, 'modelocapacidad', 'capacidad', 'modelo'),
          ubicacionCriterio: pick(r, 'ubicacioncriterio', 'ubicacion'),
          materialesTransportados: pick(r, 'materialestransportados', 'materiales'),
          ciclosRendimiento: pick(r, 'ciclosrendimiento', 'rendimiento')
        });
      } else {
        horizontales.push({
          id: pick(r, 'id', 'codigo') || `TH-0${horizontales.length + 1}`,
          equipo,
          ambito: pick(r, 'ambito', 'modalidad') || 'Horizontal en Obra',
          recorridoCriterio: pick(r, 'recorridocriterio', 'recorrido', 'ubicacioncriterio'),
          restricciones: pick(r, 'restricciones', 'criterio') || 'Control de carga SST'
        });
      }
      void idx;
    });

    if (verticales.length > 0) {
      nextData.transporte.equiposVerticales = verticales;
      updatedSections.add('3.4 Transporte Vertical');
    }
    if (horizontales.length > 0) {
      nextData.transporte.equiposHorizontales = horizontales;
      updatedSections.add('3.4 Transporte Horizontal');
    }
  }

  if (target === '3.5') {
    const mapAct: Record<'formaletas' | 'acero' | 'concreto', ActivityLaborTooling> = {
      formaletas: JSON.parse(JSON.stringify(nextData.personalHerramienta.actividades[0])),
      acero: JSON.parse(JSON.stringify(nextData.personalHerramienta.actividades[1])),
      concreto: JSON.parse(JSON.stringify(nextData.personalHerramienta.actividades[2]))
    };

    const touchedLabor = new Set<'formaletas' | 'acero' | 'concreto'>();
    const touchedTools = new Set<'formaletas' | 'acero' | 'concreto'>();

    rows.forEach((r) => {
      const actRaw = pick(r, 'actividad', 'operacion', 'categoria').toLowerCase();
      const actKey: 'formaletas' | 'acero' | 'concreto' = actRaw.includes('acero') || actRaw.includes('figur')
        ? 'acero'
        : actRaw.includes('concreto') || actRaw.includes('vaciado') || actRaw.includes('bombeo')
          ? 'concreto'
          : 'formaletas';

      const cargo = pick(r, 'cargo', 'rol', 'puesto');
      const herr = pick(r, 'herramienta', 'equipo');

      if (cargo) {
        if (!touchedLabor.has(actKey)) {
          mapAct[actKey].cuadrillas = [];
          touchedLabor.add(actKey);
        }
        mapAct[actKey].cuadrillas.push({
          cargo,
          cantidad: Math.max(1, Math.round(parseLatinoNumber(pick(r, 'cantidad', 'personas'), 1))),
          frenteOperacion: pick(r, 'frenteoperacion', 'frente') || 'Frentes F1–F4',
          funcionClave: pick(r, 'funcionclave', 'funcion', 'descripcion') || cargo
        });
      }

      if (herr) {
        if (!touchedTools.has(actKey)) {
          mapAct[actKey].herramientasEquipos = [];
          touchedTools.add(actKey);
        }
        mapAct[actKey].herramientasEquipos.push({
          herramienta: herr,
          cantidad: pick(r, 'cantidadherramienta', 'cantidad') || '1 und',
          tipo: 'Herramienta Manual / Medición',
          usoActividad: pick(r, 'usoactividad', 'uso', 'funcion') || herr
        });
      }
    });

    (['formaletas', 'acero', 'concreto'] as const).forEach((k) => {
      if (touchedLabor.has(k)) {
        mapAct[k].totalPersonal = mapAct[k].cuadrillas.reduce((s, c) => s + c.cantidad, 0);
      }
    });

    if (touchedLabor.size > 0 || touchedTools.size > 0) {
      nextData.personalHerramienta.actividades = [
        mapAct.formaletas,
        mapAct.acero,
        mapAct.concreto
      ];
      updatedSections.add('3.5 Personal y Herramienta');
    }
  }

  if (target === '3.6') {
    // Agrupar equipos por planta si vienen columnas de planta + equipo
    const grouped = new Map<string, ProcessingPlantConfig>();
    nextData.plantas.forEach((p) => grouped.set(p.id, JSON.parse(JSON.stringify(p))));

    let changed = false;
    const touchedPlantEquipment = new Set<string>();
    rows.forEach((r) => {
      const pName = pick(r, 'planta', 'nombre', 'instalacion');
      if (!pName) return;
      const lower = pName.toLowerCase();
      const targetId = lower.includes('acero') || lower.includes('bending')
        ? 'PLANTA-ACERO-BENDING'
        : lower.includes('concreto') || lower.includes('bombeo')
          ? 'PLANTA-CONCRETO-BOMBEO'
          : 'PLANTA-FORMALETAS-ACOND';

      const plant = grouped.get(targetId);
      if (!plant) return;

      const capNom = pick(r, 'capacidadnominal');
      const capEf = pick(r, 'capacidadefectiva');
      const ubic = pick(r, 'ubicacionobra', 'ubicacion');
      if (capNom) plant.capacidadNominal = capNom;
      if (capEf) plant.capacidadEfectiva = capEf;
      if (ubic) plant.ubicacionObra = ubic;

      const eqName = pick(r, 'equipo', 'maquinaria');
      if (eqName) {
        if (!touchedPlantEquipment.has(targetId)) {
          plant.equiposPrincipales = [];
          touchedPlantEquipment.add(targetId);
        }
        const existingIdx = plant.equiposPrincipales.findIndex(
          (e) => normalizeKey(e.equipo) === normalizeKey(eqName)
        );
        const eqObj = {
          equipo: eqName,
          modelo: pick(r, 'modelo') || 'Estándar Obra',
          capacidad: pick(r, 'capacidad', 'funcion') || 'Operación continua',
          estado: (pick(r, 'estado') as 'Operativo' | 'Standby' | 'Mantenimiento') || 'Operativo'
        };
        if (existingIdx >= 0) plant.equiposPrincipales[existingIdx] = eqObj;
        else plant.equiposPrincipales.push(eqObj);
      }
      changed = true;
    });

    if (changed) {
      nextData.plantas = Array.from(grouped.values());
      updatedSections.add('3.6 Plantas de Procesamiento');
    }
  }

  if (target === '3.7') {
    const clonedMats: PreExecutionMaterialFlow[] = JSON.parse(
      JSON.stringify(nextData.flujosPrevios.materiales)
    );
    let touched = false;

    rows.forEach((r) => {
      const matText = pick(r, 'material', 'insumo').toLowerCase();
      if (!matText) return;
      const matId: PreExecutionMaterialFlow['id'] = matText.includes('aliger')
        ? 'aligerantes'
        : matText.includes('acero')
          ? 'aceros'
          : matText.includes('concreto')
            ? 'concretos'
            : 'formaletas';

      const targetMat = clonedMats.find((m) => m.id === matId);
      if (!targetMat) return;

      const ventana = pick(r, 'ventanaprevia', 'ventana', 'tiempo');
      const vol = pick(r, 'volumenreferencia', 'volumen');
      const crit = pick(r, 'criterioaprobacion', 'criterio');
      if (ventana) targetMat.ventanaPrevia = ventana;
      if (vol) targetMat.volumenReferencia = vol;
      if (crit) targetMat.criterioAprobacion = crit;
      if (matId === 'aligerantes') {
        targetMat.estadoAplicacion = 'N/A — Losa Maciza Estructural';
      }
      touched = true;
    });

    if (touched) {
      nextData.flujosPrevios.materiales = clonedMats;
      updatedSections.add('3.7 Flujos Previos');
    }
  }
}

export function parseEntrega3Workbook(
  wb: XLSX.WorkBook,
  fileName: string,
  currentBase?: Entrega3Dataset
): Entrega3SyncState {
  const nextData = currentBase
    ? (JSON.parse(JSON.stringify(currentBase)) as Entrega3Dataset)
    : cloneBaselineDataset();
  const updatedSections = new Set<string>();
  const sheetsDetected = [...wb.SheetNames];

  for (const sheetName of wb.SheetNames) {
    const ws = wb.Sheets[sheetName];
    const rows = normalizeSheetRows(ws);
    if (rows.length === 0) continue;

    // Verificar si la hoja tiene una columna explícita NUMERAL para distribuir filas mixtas
    const hasNumeralCol = rows.some((r) => pick(r, 'numeral', 'modulo', 'seccion') !== '');
    if (hasNumeralCol && !classifySheetTarget(sheetName, rows)) {
      const grouped = new Map<string, NormalizedRow[]>();
      rows.forEach((r) => {
        const num = pick(r, 'numeral', 'modulo', 'seccion');
        const key = num.includes('3.1')
          ? '3.1'
          : num.includes('3.2')
            ? '3.2'
            : num.includes('3.3')
              ? '3.3'
              : num.includes('3.4')
                ? '3.4'
                : num.includes('3.5')
                  ? '3.5'
                  : num.includes('3.6')
                    ? '3.6'
                    : num.includes('3.7')
                      ? '3.7'
                      : '';
        if (key) {
          grouped.set(key, [...(grouped.get(key) || []), r]);
        }
      });
      grouped.forEach((gRows, k) => applySectionRows(k, gRows, nextData, updatedSections));
    } else {
      const target = classifySheetTarget(sheetName, rows);
      if (target) {
        applySectionRows(target, rows, nextData, updatedSections);
      }
    }
  }

  const nextState: Entrega3SyncState = {
    sourceMode: 'local_file',
    fileName,
    timestamp: new Date().toLocaleTimeString('es-CO', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    }),
    updatedSections: Array.from(updatedSections),
    sheetsDetected,
    data: nextData
  };

  saveEntrega3State(nextState);
  return nextState;
}

export function parseEntrega3CSV(
  rawCSV: string,
  fileName: string,
  sheetsUrl?: string,
  currentBase?: Entrega3Dataset
): Entrega3SyncState {
  const wb = XLSX.read(rawCSV, { type: 'string' });
  const res = parseEntrega3Workbook(wb, fileName, currentBase);
  const finalState: Entrega3SyncState = {
    ...res,
    sourceMode: sheetsUrl ? 'google_sheets' : 'local_file',
    sheetsUrl
  };
  saveEntrega3State(finalState);
  return finalState;
}

export async function syncEntrega3FromGoogleSheetsUrl(
  url: string,
  currentBase?: Entrega3Dataset
): Promise<Entrega3SyncState> {
  const csvUrl = buildGoogleSheetsCsvUrl(url);
  if (!csvUrl) {
    throw new Error('Ingresa una URL válida de Google Sheets para Entrega 3.');
  }

  const response = await fetch(csvUrl, { cache: 'no-cache' });
  if (!response.ok) {
    throw new Error(
      `No se pudo leer la hoja de Entrega 3 (HTTP ${response.status}). Verifica permisos públicos de lectura.`
    );
  }

  const rawCSV = await response.text();
  if (!rawCSV || rawCSV.trim().startsWith('<!DOCTYPE html')) {
    throw new Error(
      'La URL de Entrega 3 devolvió HTML en vez de CSV. Compártela como "Cualquier persona con el enlace (Lector)".'
    );
  }

  try {
    localStorage.setItem(STORAGE_E3_SHEETS_URL_KEY, url.trim());
    localStorage.setItem(STORAGE_E3_SHEETS_CSV_KEY, rawCSV);
  } catch {
    // Ignorar error de almacenamiento
  }

  return parseEntrega3CSV(rawCSV, 'Google Sheets E3 (En Vivo)', url.trim(), currentBase);
}

/**
 * Descarga una plantilla Excel multihoja compatible con los numerales 3.1 a 3.7
 * precargada con los datos base actuales para que el usuario pueda editarla y volver a subirla.
 */
export function downloadEntrega3TemplateWorkbook(data: Entrega3Dataset): void {
  const wb = XLSX.utils.book_new();

  // 3.1 Provisionales y Accesos
  const rows31 = [
    ...data.provisionales.instalaciones.map((i) => ({
      ID: i.id,
      Nombre: i.nombre,
      Categoria: i.categoria,
      UbicacionCriterio: i.ubicacionCriterio,
      AreaM2: i.areaM2,
      Servicios: i.servicios,
      CriterioTecnico: i.criterioTecnico
    })),
    ...data.provisionales.accesos.map((a) => ({
      ID: a.id,
      Tipo: a.tipo,
      Ubicacion: a.ubicacion,
      AnchoLibreM: a.anchoLibreM,
      PendienteMax: a.pendienteMax,
      HorarioOperacion: a.horarioOperacion,
      ControlAcceso: a.controlAcceso,
      CriteriosSeguridad: a.criteriosSeguridad.join('; ')
    }))
  ];
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(rows31), '3.1_Provisionales');

  // 3.2 Formaletas
  const rows32 = data.formaletas.especificacionesGenerales.map((f, idx) => ({
    Sistema: f.sistema,
    AleacionMaterial: f.aleacionMaterial,
    CantidadEnObra: f.cantidadEnObra,
    RotacionCiclo: f.rotacionCiclo,
    VidaUtilCiclos: f.vidaUtilCiclos,
    ...(idx === 0
      ? {
          AreaContactoTotalM2: data.formaletas.resumen.areaContactoTotalM2,
          CicloRotacionDias: data.formaletas.resumen.cicloRotacionDias
        }
      : {})
  }));
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(rows32), '3.2_Formaletas');

  // 3.3 Diseño de Formaletería
  const rows33 = data.disenoFormaleta.criteriosDiseno.map((d) => ({
    Codigo: d.codigo,
    Componente: d.componente,
    CriterioCarga: d.criterioCarga,
    Modulado: d.modulado,
    FijacionYApuntalamiento: d.fijacionYApuntalamiento,
    Estanqueidad: d.estanqueidad
  }));
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(rows33), '3.3_Diseno_Formaleta');

  // 3.4 Transporte
  const rows34 = [
    ...data.transporte.equiposVerticales.map((v) => ({
      ID: v.id,
      Modalidad: 'Vertical',
      Equipo: v.equipo,
      ModeloCapacidad: v.modeloCapacidad,
      UbicacionCriterio: v.ubicacionCriterio,
      MaterialesTransportados: v.materialesTransportados,
      CiclosRendimiento: v.ciclosRendimiento
    })),
    ...data.transporte.equiposHorizontales.map((h) => ({
      ID: h.id,
      Modalidad: h.ambito,
      Equipo: h.equipo,
      UbicacionCriterio: h.recorridoCriterio,
      Restricciones: h.restricciones
    }))
  ];
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(rows34), '3.4_Transporte');

  // 3.5 Personal y Herramienta
  const rows35 = data.personalHerramienta.actividades.flatMap((act) =>
    act.cuadrillas.map((c) => ({
      Actividad: act.actividad,
      Cargo: c.cargo,
      Cantidad: c.cantidad,
      FrenteOperacion: c.frenteOperacion,
      FuncionClave: c.funcionClave
    }))
  );
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(rows35), '3.5_Personal');

  // 3.6 Plantas
  const rows36 = data.plantas.flatMap((p) =>
    p.equiposPrincipales.map((e) => ({
      Planta: p.nombre,
      Ubicacion: p.ubicacionObra,
      CapacidadNominal: p.capacidadNominal,
      CapacidadEfectiva: p.capacidadEfectiva,
      Equipo: e.equipo,
      Modelo: e.modelo,
      Capacidad: e.capacidad,
      Estado: e.estado
    }))
  );
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(rows36), '3.6_Plantas');

  // 3.7 Flujos Previos
  const rows37 = data.flujosPrevios.materiales.map((m) => ({
    Material: m.material,
    EstadoAplicacion: m.estadoAplicacion,
    VentanaPrevia: m.ventanaPrevia,
    VolumenReferencia: m.volumenReferencia,
    CriterioAprobacion: m.criterioAprobacion
  }));
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(rows37), '3.7_Flujos_Previos');

  XLSX.writeFile(wb, `ENTREGA_3_TORRE_1_MONTANA_PLANTILLA.xlsx`);
}
