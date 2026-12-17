import { DATA, CHILDREN, PHASES, PARENT_MAP, phaseForCode, phaseMeta } from '../data/edtData';
import { getTechnicalDictionaryEntry } from '../data/pdfDictionaryData';

export interface HierarchicalWbsItem {
  code: string;
  name: string;
  depth: number;
  levelLabel: string;
  parentCode: string;
  isMacro: boolean;
  hasChildren: boolean;
  childrenCount: number;
  phaseKey: string;
  phaseLabel: string;
  phaseColor: string;
  definition: string;
  scope: string;
  receptionResponsible: string;
  inspectionResponsible: string;
  executionResponsible: string;
  operations: string[];
  materials: string[];
  terminationCriterion: string;
  associatedControl: string;
  evidence: string[];
  exclusions: string[];
}

/**
 * Obtiene la lista completa de partidas en orden jerárquico estricto (DFS)
 * Recorre desde la raíz 00 -> F0..F4 -> subpaquetes -> partidas hojas
 */
export function getHierarchicalWbsList(): HierarchicalWbsItem[] {
  const visited = new Set<string>();
  const list: HierarchicalWbsItem[] = [];

  const getLevelLabel = (depth: number, code: string): string => {
    if (code === '00') return 'Nivel 0: Proyecto Global';
    if (code.startsWith('F')) return 'Nivel 1: Macro-Fase';
    if (depth === 1) return 'Nivel 1: Macro-Fase';
    if (depth === 2) return 'Nivel 2: Paquete Principal';
    if (depth === 3) return 'Nivel 3: Subpaquete / Frente';
    return `Nivel ${depth}: Partida Específica`;
  };

  const dfs = (code: string, depth = 0, parentCode = '') => {
    if (visited.has(code)) return;
    visited.add(code);

    const node = DATA[code];
    const entry = getTechnicalDictionaryEntry(code);
    const pKey = phaseForCode(code);
    const meta = phaseMeta[pKey] || phaseMeta.F0;
    const rawKids = CHILDREN[code] || [];
    const isMacro = code === '00' || code.startsWith('F');

    list.push({
      code,
      name: node?.name || entry.name,
      depth,
      levelLabel: getLevelLabel(depth, code),
      parentCode,
      isMacro,
      hasChildren: rawKids.length > 0,
      childrenCount: rawKids.length,
      phaseKey: pKey,
      phaseLabel: meta.label,
      phaseColor: meta.color,
      definition: entry.definition || 'Conforme a planos y especificaciones.',
      scope: entry.scope || 'Ejecución y control integral del componente.',
      receptionResponsible: entry.responsibles?.reception || 'Almacenista / Residente',
      inspectionResponsible: entry.responsibles?.inspection || 'Profesional estructural / Calidad',
      executionResponsible: entry.responsibles?.execution || 'Cuadrilla especializada / Oficiales',
      operations: entry.operations || [],
      materials: entry.materials || [],
      terminationCriterion:
        entry.terminationCriterion ||
        'Ejecutado físicamente, inspeccionado con tolerancias aprobadas y formalmente liberado.',
      associatedControl: entry.associatedControl || 'Inspección técnica, control geométrico y calidad.',
      evidence: entry.evidence || ['Protocolo de liberación y registro de inspección'],
      exclusions: entry.exclusions || ['No incluye acabados, mampostería ni elementos arquitectónicos.'],
    });

    for (const kidCode of rawKids) {
      dfs(kidCode, depth + 1, code);
    }
  };

  // Recorrer árbol completo desde 00
  dfs('00', 0, '');

  // Por si algún nodo quedó huérfano (seguridad total)
  Object.keys(DATA).forEach((code) => {
    if (!visited.has(code) && code !== '01') {
      dfs(code, 2, PARENT_MAP[code] || '00');
    }
  });

  return list;
}

/**
 * Escapa texto para formato CSV seguro
 */
function escapeCsv(str: string): string {
  if (!str) return '""';
  const clean = str.replace(/\r\n|\r|\n/g, ' ').replace(/"/g, '""');
  return `"${clean.trim()}"`;
}

/**
 * Genera el archivo CSV listo para Microsoft Excel con UTF-8 BOM
 * y delimitador ';' (estándar en Excel en español)
 */
export function generateHierarchicalCsv(): string {
  const items = getHierarchicalWbsList();

  const headers = [
    'Jerarquía Visual WBS',
    'Nivel EDT',
    'Código WBS',
    'Nombre de la Partida',
    'Código Padre',
    'Fase / Paquete Macro',
    'Sistema Estructural (NSR-10)',
    'Responsable de Recepción (Art. 18)',
    'Responsable de Inspección (Art. 18)',
    'Responsable de Ejecución (Art. 18)',
    'Criterio de Terminación (Art. 21)',
    'Materiales y Recursos (Art. 19)',
    'Secuencia Operativa Constructiva',
    'Alcance Incluido',
    'Definición Técnica',
    'Evidencias Documentales',
    'Exclusiones del Alcance (Art. 22)',
  ];

  const rows = items.map((item) => {
    const indent = '    '.repeat(item.depth);
    const prefix = item.depth === 0 ? '' : item.depth === 1 ? '• ' : '└── ';
    const hierarchyVisual = `${indent}${prefix}[${item.code}] ${item.name}`;

    return [
      escapeCsv(hierarchyVisual),
      escapeCsv(item.levelLabel),
      escapeCsv(item.code),
      escapeCsv(item.name),
      escapeCsv(item.parentCode || 'Raíz'),
      escapeCsv(item.phaseLabel),
      escapeCsv(
        'Sistema de muros de carga portante en el que las cargas verticales y horizontales son transmitidas o soportadas por el mismo (NSR-10 A.3.2 / Muros DMO)'
      ),
      escapeCsv(item.receptionResponsible),
      escapeCsv(item.inspectionResponsible),
      escapeCsv(item.executionResponsible),
      escapeCsv(item.terminationCriterion),
      escapeCsv(item.materials.join('; ')),
      escapeCsv(item.operations.map((op, i) => `${i + 1}. ${op}`).join(' | ')),
      escapeCsv(item.scope),
      escapeCsv(item.definition),
      escapeCsv(item.evidence.join('; ')),
      escapeCsv(item.exclusions.join('; ')),
    ].join(';');
  });

  // UTF-8 BOM (\uFEFF) para que Microsoft Excel abra las tildes y caracteres especiales directamente
  return '\uFEFF' + [headers.join(';'), ...rows].join('\r\n');
}

/**
 * Dispara la descarga del CSV Jerárquico para Excel
 */
export function downloadHierarchicalCsv(): void {
  const csvContent = generateHierarchicalCsv();
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'EDT_Sonora_Montana_366_Partidas_Jerarquico.csv';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * Genera el Árbol de Partidas en Texto Plano con caracteres de dibujo de cajas
 */
export function generateHierarchicalTextTree(): string {
  const items = getHierarchicalWbsList();
  const nowStr = new Date().toLocaleDateString('es-CO', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });

  const lines: string[] = [
    '========================================================================================',
    'PROYECTO: SONORA MONTANA – ETAPA 1',
    'ESTRUCTURA DE DESGLOSE DE TRABAJO (EDT / WBS) - LISTADO JERÁRQUICO COMPLETO (366 PARTIDAS)',
    'SISTEMA ESTRUCTURAL: Sistema de muros de carga portante en el que las cargas verticales',
    '                     y horizontales son transmitidas o soportadas por el mismo (NSR-10 A.3.2)',
    'NORMATIVA APLICABLE: NSR-10 (Títulos A, B, C, DMO) · Formato FT-EDT-SM-01 · Art. 18-23',
    `FECHA DE GENERACIÓN: ${nowStr}`,
    'TOTAL REGISTROS: 366 partidas de trabajo + fases y nodo raíz',
    '========================================================================================\n',
  ];

  items.forEach((item) => {
    const indent = '   '.repeat(item.depth);
    const branch = item.depth === 0 ? '■ ' : item.hasChildren ? '▼ ' : '└─ ';
    const codeTag = `[${item.code}]`.padEnd(12, ' ');
    const line = `${indent}${branch}${codeTag} ${item.name} (${item.levelLabel})`;
    lines.push(line);

    // Si es un paquete con detalles esenciales
    if (item.depth >= 2) {
      const subIndent = indent + '      ';
      lines.push(`${subIndent}├─ Responsables: [Recep: ${item.receptionResponsible}] [Inspec: ${item.inspectionResponsible}] [Ejec: ${item.executionResponsible}]`);
      lines.push(`${subIndent}├─ Terminación: ${item.terminationCriterion}`);
      if (item.materials.length > 0) {
        lines.push(`${subIndent}└─ Materiales: ${item.materials.slice(0, 4).join(', ')}${item.materials.length > 4 ? '...' : ''}`);
      }
      lines.push('');
    }
  });

  lines.push('\n========================================================================================');
  lines.push('FIN DEL LISTADO JERÁRQUICO OFICIAL DE LA EDT · SONORA MONTANA');
  lines.push('========================================================================================');

  return lines.join('\n');
}

/**
 * Dispara la descarga del archivo de texto (.txt) del Árbol Jerárquico
 */
export function downloadHierarchicalTextTree(): void {
  const textContent = generateHierarchicalTextTree();
  const blob = new Blob([textContent], { type: 'text/plain;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'EDT_Sonora_Montana_366_Partidas_Arbol.txt';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * Genera el JSON Jerárquico estructurado
 */
export function generateHierarchicalJson(): string {
  const items = getHierarchicalWbsList();
  const exportData = {
    proyecto: 'SONORA MONTANA – ETAPA 1',
    sistemaEstructural:
      'Sistema de muros de carga portante en el que las cargas verticales y horizontales son transmitidas o soportadas por el mismo (NSR-10 A.3.2 / Muros DMO)',
    totalPartidas: items.length,
    fecha: new Date().toISOString(),
    partidas: items,
  };
  return JSON.stringify(exportData, null, 2);
}

/**
 * Dispara la descarga del JSON Jerárquico
 */
export function downloadHierarchicalJson(): void {
  const jsonContent = generateHierarchicalJson();
  const blob = new Blob([jsonContent], { type: 'application/json;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'EDT_Sonora_Montana_366_Partidas_Jerarquico.json';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
