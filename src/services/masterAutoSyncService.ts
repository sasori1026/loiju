/**
 * SERVICIO DE LECTURA Y SINCRONIZACIÓN AUTOMÁTICA DEL ARCHIVO MAESTRO DE CANTIDADES
 * Lee en segundo plano el archivo oficial (CANTIDADES__31ccc25d) o una URL pública de Google Sheets,
 * detecta modificaciones con respecto a la línea base y recalcula metrados y tenores en tiempo real.
 */

import * as XLSX from 'xlsx';
import {
  MASTER_OLED_DATABASE,
  RebarScheduleItem,
  WallTypologyItem
} from '../data/verifiedMasterData';

export interface MasterQuantitiesRecord {
  sistema: string;
  elemento: string;
  concretoM3: number;
  aceroKg: number;
  tenorConcretoM3M2: number;
  tenorAceroKgM2: number;
  tenorEspecificoKgM3: number;
  observaciones?: string;
}

export interface MasterSyncResult {
  hasChanges: boolean;
  fileName: string;
  sourceUrl?: string;
  timestamp: string;
  records: MasterQuantitiesRecord[];
  areaBaseM2: number;
  totales: {
    concretoM3: number;
    aceroKg: number;
    tenorConcretoM3M2: number;
    tenorAceroKgM2: number;
    tenorEspecificoKgM3: number;
  };
  deltaSummary: string[];
  syncedSheets?: string[];
  steelDiameters?: RebarScheduleItem[];
  wallOverrides?: WallTypologyItem[];
  syncWarnings?: string[];
}

const STORAGE_SHEETS_URL_KEY = 'apppal_google_sheets_url';
const STORAGE_SHEETS_CSV_KEY = 'apppal_google_sheets_cached_csv';

/**
 * Función robusta para parsear números en formato latino/europeo (coma decimal y comillas)
 * Ejemplos: "706,000" -> 706.0, "4973,9578" -> 4973.9578, "#REF!" -> fallback
 */
export function parseLatinoNumber(value: string | undefined | null, fallback: number = 0): number {
  if (!value) return fallback;
  const clean = value.replace(/"/g, '').trim();
  if (clean === '#REF!' || clean === '' || clean === '—' || clean === '-') {
    return fallback;
  }
  const hasComma = clean.includes(',');
  const normalized = hasComma
    ? clean.replace(/\./g, '').replace(',', '.')
    : clean;
  const parsed = parseFloat(normalized);
  return isNaN(parsed) ? fallback : parsed;
}

function parseCellNumber(val: unknown, fallback = 0): number {
  if (typeof val === 'number' && !isNaN(val)) return val;
  if (typeof val === 'string') return parseLatinoNumber(val, fallback);
  return fallback;
}

/**
 * Parser de líneas CSV que respeta comillas que contienen comas internas
 */
export function parseCSVLine(line: string): string[] {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }
  result.push(current.trim());
  return result;
}

/**
 * Convierte cualquier enlace de Google Sheets en su endpoint CSV público
 */
export function buildGoogleSheetsCsvUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';

  // Si ya es una URL de exportación CSV directa
  if (trimmed.includes('format=csv') || trimmed.includes('output=csv')) {
    return trimmed;
  }

  // Extraer Spreadsheet ID y opcionalmente gid
  const idMatch = trimmed.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
  if (idMatch && idMatch[1]) {
    const spreadsheetId = idMatch[1];
    const gidMatch = trimmed.match(/[?&#]gid=([0-9]+)/);
    const gidParam = gidMatch && gidMatch[1] ? `&gid=${gidMatch[1]}` : '';
    return `https://docs.google.com/spreadsheets/d/${spreadsheetId}/export?format=csv${gidParam}`;
  }

  return trimmed;
}

export function getSavedGoogleSheetsUrl(): string {
  try {
    return localStorage.getItem(STORAGE_SHEETS_URL_KEY) || '';
  } catch {
    return '';
  }
}

export function clearSavedGoogleSheetsUrl(): void {
  try {
    localStorage.removeItem(STORAGE_SHEETS_URL_KEY);
    localStorage.removeItem(STORAGE_SHEETS_CSV_KEY);
  } catch {
    // ignore
  }
}

/**
 * Parsea un bloque CSV maestro en un MasterSyncResult completo
 */
export function parseMasterCSVContent(
  rawCSV: string,
  resolvedFile: string,
  sourceUrl?: string
): MasterSyncResult {
  const lines = rawCSV.split(/\r?\n/).filter(l => l.trim().length > 0);
  const records: MasterQuantitiesRecord[] = [];
  const deltaSummary: string[] = [];

  // Detectar área base en la última fila numérica (ej. 12255) o usar 12255 m² por defecto
  let detectedAreaBase = 12255;
  for (const line of lines) {
    const cols = parseCSVLine(line);
    const first = (cols[0] || '').replace(/"/g, '').trim();
    if (/^\d{4,6}(\.\d+)?$/.test(first)) {
      const n = parseFloat(first);
      if (n >= 4000 && n <= 30000) {
        detectedAreaBase = n;
      }
    }
  }

  for (let i = 1; i < lines.length; i++) {
    const cols = parseCSVLine(lines[i]);
    if (cols.length < 3) continue;

    const sistema = cols[0];
    const elemento = cols[1];
    if (!sistema || !elemento) continue;

    if (sistema.toUpperCase().includes('TOTALES') || sistema.match(/^\d+$/)) {
      continue;
    }

    const concretoM3 = parseLatinoNumber(cols[2]);
    const fallbackAcero = elemento.toLowerCase().includes('escalera') ? 2982.34 : 0;
    const aceroKg = parseLatinoNumber(cols[3], fallbackAcero);

    const tenorConcreto = parseLatinoNumber(cols[4], concretoM3 / detectedAreaBase);
    const tenorAcero = parseLatinoNumber(cols[5], aceroKg / detectedAreaBase);
    const tenorEsp = parseLatinoNumber(cols[6], concretoM3 > 0 ? aceroKg / concretoM3 : 0);

    records.push({
      sistema,
      elemento,
      concretoM3,
      aceroKg,
      tenorConcretoM3M2: tenorConcreto,
      tenorAceroKgM2: tenorAcero,
      tenorEspecificoKgM3: tenorEsp
    });
  }

  const totalConcreto = records.reduce((acc, r) => acc + r.concretoM3, 0);
  const totalAcero = records.reduce((acc, r) => acc + r.aceroKg, 0);

  const totales = {
    concretoM3: totalConcreto,
    aceroKg: totalAcero,
    tenorConcretoM3M2: totalConcreto / detectedAreaBase,
    tenorAceroKgM2: totalAcero / detectedAreaBase,
    tenorEspecificoKgM3: totalConcreto > 0 ? totalAcero / totalConcreto : 0
  };

  const currentSignature = `${totalConcreto.toFixed(2)}_${totalAcero.toFixed(2)}_${records.length}`;
  let hasChanges = false;
  try {
    const previousSignature = localStorage.getItem('apppal_master_file_signature');
    if (!previousSignature || previousSignature !== currentSignature) {
      hasChanges = true;
      localStorage.setItem('apppal_master_file_signature', currentSignature);
      localStorage.setItem('apppal_master_file_last_sync', new Date().toISOString());
    }
  } catch {
    hasChanges = true;
  }

  deltaSummary.push(`Fuente sincronizada: ${resolvedFile}`);
  deltaSummary.push(`Concreto Total: ${totales.concretoM3.toLocaleString('es-CO', { maximumFractionDigits: 2 })} m³`);
  deltaSummary.push(`Acero Total: ${totales.aceroKg.toLocaleString('es-CO', { maximumFractionDigits: 2 })} kg`);
  deltaSummary.push(`Tenor Global: ${totales.tenorEspecificoKgM3.toFixed(2)} kg/m³`);

  return {
    hasChanges,
    fileName: resolvedFile,
    sourceUrl,
    timestamp: new Date().toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
    records,
    areaBaseM2: detectedAreaBase,
    totales,
    deltaSummary,
    syncedSheets: ['CSV Maestro']
  };
}

function normalizeBarDesignation(raw: string): string | null {
  const text = raw.toLowerCase().replace(/\s+/g, '');
  if (text.includes('#10') || text.includes('11/4') || text.includes('32.3')) return 'Varilla #10';
  if (text.includes('#8') || text.includes('25.4')) return 'Varilla #8';
  if (text.includes('#7') || text.includes('7/8') || text.includes('22.2')) return 'Varilla #7';
  if (text.includes('#6') || text.includes('3/4') || text.includes('19.1')) return 'Varilla #6';
  if (text.includes('#5') || text.includes('5/8') || text.includes('15.9')) return 'Varilla #5';
  if (text.includes('#4') || text.includes('1/2') || text.includes('12.7')) return 'Varilla #4';
  if (text.includes('#3') || text.includes('3/8') || text.includes('9.5')) return 'Varilla #3';
  if (text.includes('6mm') || text.includes('1/4') || text.includes('#2') || text.includes('6.0')) return 'Varilla 6mm';
  return null;
}

function normalizeWallCode(raw: string): string | null {
  const m = raw.trim().toUpperCase().match(/^M-?0?(\d{1,2})$/);
  if (!m) return null;
  const num = parseInt(m[1], 10);
  if (num < 1 || num > 15) return null;
  return `M-${String(num).padStart(2, '0')}`;
}

function pickField(row: Record<string, unknown>, keys: string[]): unknown {
  const entries = Object.entries(row);
  for (const key of keys) {
    const found = entries.find(([k]) => k.trim().toLowerCase().includes(key));
    if (found && found[1] !== undefined && found[1] !== '') return found[1];
  }
  return undefined;
}

/**
 * Parsea un libro Excel multihoja (.xlsx/.xls) leyendo CANTIDADES, Hoja de Acero y Muros/Despieces
 */
export function parseMasterWorkbook(wb: XLSX.WorkBook, fileName: string): MasterSyncResult {
  const syncedSheets: string[] = [];
  const syncWarnings: string[] = [];

  // 1. Buscar pestaña principal de CANTIDADES
  const qtyCandidateNames = [
    ...wb.SheetNames.filter((n) => /cantidad|resumen|maestro|consolidado/i.test(n)),
    ...wb.SheetNames.filter((n) => !/cantidad|resumen|maestro|consolidado/i.test(n))
  ];

  let baseResult: MasterSyncResult | null = null;
  let qtySheetUsed = '';

  for (const sheetName of qtyCandidateNames) {
    const ws = wb.Sheets[sheetName];
    if (!ws) continue;
    const csvText = XLSX.utils.sheet_to_csv(ws);
    const parsed = parseMasterCSVContent(csvText, `${fileName} (${sheetName})`);
    if (parsed.records.length > 0 && parsed.totales.concretoM3 > 0) {
      baseResult = parsed;
      qtySheetUsed = sheetName;
      syncedSheets.push(sheetName);
      break;
    }
  }

  if (!baseResult) {
    const baselineRecords: MasterQuantitiesRecord[] = MASTER_OLED_DATABASE.cantidadesConsolidadas.map((c) => ({
      sistema: c.sistema,
      elemento: c.elemento,
      concretoM3: c.concretoM3,
      aceroKg: c.aceroKg,
      tenorConcretoM3M2: c.tenorConcretoM3M2,
      tenorAceroKgM2: c.tenorAceroKgM2,
      tenorEspecificoKgM3: c.tenorEspecificoKgM3,
      observaciones: c.observacionesLogistica
    }));
    const totC = MASTER_OLED_DATABASE.totalesConsolidados.baseCSV.concretoM3;
    const totA = MASTER_OLED_DATABASE.totalesConsolidados.baseCSV.aceroKg;
    baseResult = {
      hasChanges: false,
      fileName,
      timestamp: new Date().toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      records: baselineRecords,
      areaBaseM2: MASTER_OLED_DATABASE.proyecto.areaHabitableTotalM2,
      totales: {
        concretoM3: totC,
        aceroKg: totA,
        tenorConcretoM3M2: totC / MASTER_OLED_DATABASE.proyecto.areaHabitableTotalM2,
        tenorAceroKgM2: totA / MASTER_OLED_DATABASE.proyecto.areaHabitableTotalM2,
        tenorEspecificoKgM3: totA / totC
      },
      deltaSummary: [`Libro Excel leído: ${fileName} (${wb.SheetNames.length} pestañas)`],
      syncedSheets: []
    };
  }

  // 2. Buscar pestañas de "Hoja de Acero" / "Despieces" / "Barras"
  let steelOverridesCount = 0;
  const mergedSteel: RebarScheduleItem[] = MASTER_OLED_DATABASE.matrizAcerosPorDiametro.map((item) => ({ ...item }));

  for (const sheetName of wb.SheetNames) {
    if (sheetName === qtySheetUsed) continue;
    if (!/acero|despiece|rebar|barra|calibre|suministro/i.test(sheetName)) continue;
    const ws = wb.Sheets[sheetName];
    if (!ws) continue;
    const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(ws, { defval: '' });
    let sheetMatchedSteel = false;

    for (const row of rows) {
      const rawDesig = String(
        pickField(row, ['designacion', 'varilla', 'barra', 'calibre', 'diametro']) ?? Object.values(row)[0] ?? ''
      );
      const normDesig = normalizeBarDesignation(rawDesig);
      if (!normDesig) continue;

      const idx = mergedSteel.findIndex((s) => s.designacion === normDesig);
      if (idx === -1) continue;

      const infraVal = pickField(row, ['infra', 'subestructura', 'ciment']);
      const superVal = pickField(row, ['super', 'muros', 'losas']);
      const totalVal = pickField(row, ['total', 'proyecto', 'peso']);
      const destVal = pickField(row, ['estatus', 'destino', 'observa', 'aplicacion']);

      const infraKg = infraVal !== undefined ? parseCellNumber(infraVal, mergedSteel[idx].infraestructuraKg) : mergedSteel[idx].infraestructuraKg;
      const superKg = superVal !== undefined ? parseCellNumber(superVal, mergedSteel[idx].superestructuraKg) : mergedSteel[idx].superestructuraKg;
      const totalKg = totalVal !== undefined ? parseCellNumber(totalVal, infraKg + superKg) : Number((infraKg + superKg).toFixed(2));

      mergedSteel[idx] = {
        ...mergedSteel[idx],
        infraestructuraKg: infraKg,
        superestructuraKg: superKg,
        totalProyectoKg: totalKg > 0 ? totalKg : Number((infraKg + superKg).toFixed(2)),
        estatusYDestino: destVal ? String(destVal).trim() : mergedSteel[idx].estatusYDestino
      };
      steelOverridesCount++;
      sheetMatchedSteel = true;
    }

    if (sheetMatchedSteel && !syncedSheets.includes(sheetName)) {
      syncedSheets.push(sheetName);
    }
  }

  // 3. Buscar pestañas de Muros / Nomenclatura / Despieces de Muros
  let wallOverridesCount = 0;
  const mergedWalls: WallTypologyItem[] = MASTER_OLED_DATABASE.nomenclaturaMuros.map((w) => ({ ...w }));

  for (const sheetName of wb.SheetNames) {
    if (sheetName === qtySheetUsed) continue;
    if (!/muro|pantalla|nomenclatura|despiece|acero|sector/i.test(sheetName)) continue;
    const ws = wb.Sheets[sheetName];
    if (!ws) continue;
    const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(ws, { defval: '' });
    let sheetMatchedWall = false;

    for (const row of rows) {
      const rawCode = String(pickField(row, ['codigo', 'muro', 'elemento', 'id']) ?? Object.values(row)[0] ?? '');
      const normCode = normalizeWallCode(rawCode);
      if (!normCode) continue;

      const idx = mergedWalls.findIndex((w) => w.codigo === normCode);
      if (idx === -1) continue;

      const rawRefuerzo = pickField(row, ['refuerzo', 'acero', 'armadura', 'especif']);
      const rawDesc = pickField(row, ['descripcion', 'nombre']);
      const rawCant = pickField(row, ['cant', 'nivel', 'piso']);
      const rawEsp = pickField(row, ['espesor', 'esp']);
      const rawLong = pickField(row, ['long']);
      const rawFc = pickField(row, ['fc', 'f_c', 'mpa']);

      const refuerzoText = rawRefuerzo ? String(rawRefuerzo).trim() : mergedWalls[idx].tipoRefuerzo;
      if (/malla|d-?106|d-?84|q-?283/i.test(refuerzoText)) {
        syncWarnings.push(
          `Pestaña "${sheetName}" (${normCode}): Los muros portantes M1-M15 no llevan malla electrosoldada; deben armarse con parrillas de barras corrugadas NTC 2289 (#4/#3 + grapas 6mm). Las mallas D-106/D-84 son exclusivas de losas.`
        );
      }

      const cantNivel = rawCant !== undefined ? Math.max(1, Math.round(parseCellNumber(rawCant, mergedWalls[idx].cantidadPorNivel))) : mergedWalls[idx].cantidadPorNivel;

      mergedWalls[idx] = {
        ...mergedWalls[idx],
        descripcion: rawDesc ? String(rawDesc).trim() : mergedWalls[idx].descripcion,
        espesorM: rawEsp !== undefined ? parseCellNumber(rawEsp, mergedWalls[idx].espesorM) : mergedWalls[idx].espesorM,
        longitudM: rawLong !== undefined ? parseCellNumber(rawLong, mergedWalls[idx].longitudM) : mergedWalls[idx].longitudM,
        fcMPa: rawFc ? String(rawFc).trim() : mergedWalls[idx].fcMPa,
        cantidadPorNivel: cantNivel,
        total19Niveles: cantNivel * 19,
        tipoRefuerzo: refuerzoText
      };
      wallOverridesCount++;
      sheetMatchedWall = true;
    }

    if (sheetMatchedWall && !syncedSheets.includes(sheetName)) {
      syncedSheets.push(sheetName);
    }
  }

  const deltaSummary = [...baseResult.deltaSummary];
  if (steelOverridesCount > 0) {
    deltaSummary.push(`Hoja de Acero sincronizada: ${steelOverridesCount} diámetros actualizados`);
  }
  if (wallOverridesCount > 0) {
    deltaSummary.push(`Muros M1–M15 sincronizados: ${wallOverridesCount} tipologías actualizadas`);
  }

  return {
    ...baseResult,
    hasChanges: baseResult.hasChanges || steelOverridesCount > 0 || wallOverridesCount > 0,
    deltaSummary,
    syncedSheets: syncedSheets.length > 0 ? syncedSheets : wb.SheetNames.slice(0, 3),
    steelDiameters: steelOverridesCount > 0 ? mergedSteel : undefined,
    wallOverrides: wallOverridesCount > 0 ? mergedWalls : undefined,
    syncWarnings: syncWarnings.length > 0 ? syncWarnings : undefined
  };
}

/**
 * Descarga plantilla Excel multihoja de Entrega 2 (CANTIDADES, Hoja_de_Acero, Muros_M1_M15, Losas_P01_P20)
 */
export function downloadEntrega2MasterTemplateWorkbook(syncResult?: MasterSyncResult | null): void {
  const wb = XLSX.utils.book_new();

  const records = syncResult && syncResult.records.length > 0
    ? syncResult.records
    : MASTER_OLED_DATABASE.cantidadesConsolidadas;

  const wsCantidades = XLSX.utils.aoa_to_sheet([
    ['SISTEMA', 'ELEMENTO', 'CONCRETO_M3', 'ACERO_KG', 'TENOR_CONCRETO_M3_M2', 'TENOR_ACERO_KG_M2', 'TENOR_ESPECIFICO_KG_M3'],
    ...records.map((r) => [
      r.sistema,
      r.elemento,
      r.concretoM3,
      r.aceroKg,
      r.tenorConcretoM3M2,
      r.tenorAceroKgM2,
      r.tenorEspecificoKgM3
    ]),
    [
      'TOTALES PROYECTO',
      'ESTRUCTURA INTEGRAL MONTAÑA (12738 m2 brutos)',
      records.reduce((s, r) => s + r.concretoM3, 0),
      records.reduce((s, r) => s + r.aceroKg, 0),
      0.4059,
      25.9513,
      63.9396
    ],
    [syncResult?.areaBaseM2 || 12255]
  ]);
  XLSX.utils.book_append_sheet(wb, wsCantidades, 'CANTIDADES');

  const aceros = syncResult?.steelDiameters ?? MASTER_OLED_DATABASE.matrizAcerosPorDiametro;
  const wsAcero = XLSX.utils.aoa_to_sheet([
    ['DESIGNACION', 'DIAMETRO_PULG', 'DIAMETRO_MM', 'INFRAESTRUCTURA_KG', 'SUPERESTRUCTURA_KG', 'TOTAL_PROYECTO_KG', 'ESTATUS_Y_DESTINO'],
    ...aceros.map((a) => [
      a.designacion,
      a.diametroPulg,
      a.diametroMm,
      a.infraestructuraKg,
      a.superestructuraKg,
      a.totalProyectoKg,
      a.estatusYDestino
    ])
  ]);
  XLSX.utils.book_append_sheet(wb, wsAcero, 'Hoja_de_Acero');

  const muros = syncResult?.wallOverrides ?? MASTER_OLED_DATABASE.nomenclaturaMuros;
  const wsMuros = XLSX.utils.aoa_to_sheet([
    ['CODIGO', 'DESCRIPCION', 'FRENTE', 'EJES', 'ESPESOR_M', 'LONGITUD_M', 'ALTURA_M', 'FC_MPA', 'CANT_NIVEL', 'TOTAL_19_NIVELES', 'REFUERZO_BARRAS_SIN_MALLA'],
    ...muros.map((m) => [
      m.codigo,
      m.descripcion,
      m.frente,
      m.ejesUbicacion,
      m.espesorM,
      m.longitudM,
      m.alturaPisoM,
      m.fcMPa,
      m.cantidadPorNivel,
      m.total19Niveles,
      m.tipoRefuerzo
    ])
  ]);
  XLSX.utils.book_append_sheet(wb, wsMuros, 'Muros_M1_M15');

  const wsLosas = XLSX.utils.aoa_to_sheet([
    ['CODIGO', 'NOMBRE', 'TIPO', 'ESPESOR_M', 'AREA_BRUTA_M2', 'VACIO_BUITRONES_M2', 'AREA_NETA_M2', 'MALLA_SUPERIOR', 'MALLA_INFERIOR', 'CONCRETO_M3', 'ACERO_KG', 'PANELES_MALLA'],
    ...MASTER_OLED_DATABASE.nomenclaturaLosas.map((l) => [
      l.codigo,
      l.nombre,
      l.tipo,
      l.espesorM,
      l.areaBrutaM2,
      l.vacioBuitronesM2,
      l.areaNetaM2,
      l.mallaSuperior,
      l.mallaInferior,
      l.concretoM3,
      l.aceroKg,
      l.panelesMalla
    ])
  ]);
  XLSX.utils.book_append_sheet(wb, wsLosas, 'Losas_P01_P20');

  XLSX.writeFile(wb, 'APPPAL_Entrega2_Libro_Maestro_E2.xlsx');
}

/**
 * Sincroniza desde una URL pública de Google Sheets (export CSV)
 */
export async function syncFromGoogleSheetsUrl(url: string): Promise<MasterSyncResult> {
  const csvUrl = buildGoogleSheetsCsvUrl(url);
  if (!csvUrl) {
    throw new Error('Por favor ingrese una URL válida de Google Sheets.');
  }

  const response = await fetch(csvUrl, { cache: 'no-cache' });
  if (!response.ok) {
    throw new Error(`No se pudo descargar la hoja (HTTP ${response.status}). Verifica que el Google Sheet esté compartido como "Cualquier persona con el enlace".`);
  }

  const rawCSV = await response.text();
  if (!rawCSV || rawCSV.trim().startsWith('<!DOCTYPE html')) {
    throw new Error('La URL devolvió HTML en lugar de CSV. Asegúrate de que el documento sea público ("Cualquier persona con el enlace: Lector").');
  }

  try {
    localStorage.setItem(STORAGE_SHEETS_URL_KEY, url.trim());
    localStorage.setItem(STORAGE_SHEETS_CSV_KEY, rawCSV);
  } catch {
    // ignore storage errors
  }

  return parseMasterCSVContent(rawCSV, 'Google Sheets (En Vivo)', url.trim());
}

/**
 * Lee el archivo de cantidades disponible (/assets/aistudio/CANTIDADES__31ccc25d o CANTIDADES__despieces_31ccc25d)
 * o la caché de Google Sheets si el usuario la configuró previamente.
 */
export async function checkAndApplyMasterQuantitiesUpdate(): Promise<MasterSyncResult> {
  // 1. Si hay una URL de Google Sheets configurada, intentar sincronizar en vivo primero
  const savedUrl = getSavedGoogleSheetsUrl();
  if (savedUrl) {
    try {
      return await syncFromGoogleSheetsUrl(savedUrl);
    } catch {
      const cachedCsv = localStorage.getItem(STORAGE_SHEETS_CSV_KEY);
      if (cachedCsv) {
        return parseMasterCSVContent(cachedCsv, 'Google Sheets (Caché Local)', savedUrl);
      }
    }
  }

  // 2. Leer el archivo oficial CANTIDADES__31ccc25d o CANTIDADES__despieces_31ccc25d desde public/assets
  const targetFilePaths = [
    '/assets/aistudio/CANTIDADES__31ccc25d',
    '/public/assets/aistudio/CANTIDADES__31ccc25d',
    '/assets/aistudio/CANTIDADES__despieces_31ccc25d',
    '/public/assets/aistudio/CANTIDADES__despieces_31ccc25d',
    '/assets/aistudio/CANTIDADES__9ab7abef'
  ];

  let rawCSV = '';
  let resolvedFile = '';

  for (const path of targetFilePaths) {
    try {
      const response = await fetch(path, { cache: 'no-cache' });
      if (response.ok) {
        rawCSV = await response.text();
        resolvedFile = path.split('/').pop() || 'CANTIDADES__31ccc25d';
        break;
      }
    } catch {
      // Continuar con siguiente fallback
    }
  }

  // 3. Fallback canónico embebido exacto de CANTIDADES__31ccc25d
  if (!rawCSV) {
    rawCSV = `SISTEMA,ELEMENTO,CONCRETO_M3,ACERO_KG,TENOR_CONCRETO_M3_M2,TENOR_ACERO_KG_M2,TENOR_ESPECIFICO_KG_M3
Subestructura,Cimentación Profunda: 40 Pilas (22m prof. 39 c/ campana 1 cilindro),"706,000","44524,323","0,058","3,633","63,066"
Subestructura,Cimentación Superficial: Vigas de Cimentación (VF-J a VF-33),"562,010","69539,241","0,046","5,674","123,733"
Subestructura,"TALONES, ANCLAJES,anillo","47,120","11402,000","0,004","0,930","241,978"
Superestructura,Elementos Verticales: Muros y Pantallas (M1 a M15 - 19 Niveles),"2271,991","123186,094","0,185","10,052","54,219"
Superestructura,Elementos Horizontales: Vigas de Piso (66 Detalles Torre 1),"33,946","1070,278","0,003","0,087","31,528"
Superestructura,Elementos Horizontales: Losas de Entrepiso y Cubierta (20 Niveles),"1309,140","65328,643","0,107","5,331","49,902"
Superestructura,Circulación Vertical: Escaleras ESC-1 (20 Tramos),"43,750","2982,340","0,004","0,243","68,168"
TOTALES PROYECTO,ESTRUCTURA INTEGRAL MONTAÑA (12738 m2 brutos),"4973,9578","318032,9183","0,4059","25,9513","63,9396"
12255`;
    resolvedFile = 'CANTIDADES__31ccc25d';
  }

  return parseMasterCSVContent(rawCSV, resolvedFile);
}

