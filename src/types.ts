/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ActivityStatus = 'pending' | 'in_progress' | 'completed' | 'qa_qc' | 'blocked';

export interface TypicalCycleActivity {
  id: string;
  code: string;
  name: string;
  day: number;
  status: ActivityStatus;
  responsable: string;
  progress: number; // 0 to 100
  checklist: { label: string; done: boolean }[];
  comments?: string;
  photo?: string;
}

export interface FloorState {
  level: number;
  status: ActivityStatus;
  progress: number; // calculated from activities
  cycleActivities: TypicalCycleActivity[];
  notes?: string;
  layerType?: 'preliminar' | 'subestructura' | 'piso';
  displayName?: string;
}

export interface WBSNode {
  id: string;
  code: string;
  name: string;
  discipline?: string;
  responsable?: string;
  duration?: string;
  isCritical?: boolean;
  children?: WBSNode[];
}

export interface WBSDictionaryEntry {
  code: string;
  name: string;
  description: string;
  scope: string[];
  responsable: string;
  labor: string[];
  materials: string[];
  equipment: string[];
  predecessor: string;
  successor: string;
  risks: string[];
  restrictions: string[];
  qaqc: string[];
  acceptanceCriteria: string[];
  normative: string;
  holdPoint?: string;
  deliverables: string[];
}

export interface RACIMapping {
  activity: string;
  residente: 'A' | 'R' | 'C' | 'I' | '-';
  qaqc: 'A' | 'R' | 'C' | 'I' | '-';
  maestro: 'A' | 'R' | 'C' | 'I' | '-';
  sst: 'A' | 'R' | 'C' | 'I' | '-';
  contratista: 'A' | 'R' | 'C' | 'I' | '-';
}

export interface ITPItem {
  id: string;
  activityName: string;
  inspectionType: string;
  frequency: string;
  responsable: string;
  holdPointCode?: string;
  holdPointRequired: boolean;
  status: 'pending' | 'approved' | 'rejected';
  inspector?: string;
  recordFile?: string;
}

export interface APUItem {
  code: string;
  description: string;
  unit: string;
  quantity: number;
  unitCost: number; // COP or USD
  breakdown: {
    type: 'Mano de Obra' | 'Material' | 'Equipo' | 'Herramienta/Otros';
    description: string;
    unit: string;
    yield: number; // Rendimiento
    unitCost: number;
  }[];
}

export interface BudgetChapter {
  id: string;
  name: string;
  subtotal: number;
  items: {
    code: string;
    description: string;
    unit: string;
    quantity: number;
    unitPrice: number;
    total: number;
  }[];
}

export interface DailyLogEntry {
  id: string;
  date: string;
  clima: 'Soleado' | 'Lluvia' | 'Nublado' | 'Fuerte Viento';
  personalCount: number;
  activeEquipment: string[];
  quantities: {
    murosVaciados: number;
    aceroInstalado: number; // tons
    concretoVaciado: number; // m3
  };
  incidents: string[];
  restrictions: string;
  photos: string[];
}

export interface SectorizationNode {
  id: string;
  code: string;
  name: string;
  type: 'ambito' | 'nivel' | 'sector' | 'frente' | 'elemento';
  children?: SectorizationNode[];
  metadata?: {
    proyecto: string;
    ambito: string;
    nivel: string;
    sector?: string;
    frente?: string;
    ejes?: string;
    cota?: string;
    area?: string;
    plano?: string;
    elementos?: string[];
    estado: 'Activo' | 'Inactivo';
    responsable: string;
  };
}

export interface ElementRelation {
  elementId: string;
  edt?: string;
  cantidad?: string;
  despiece?: string;
  apu?: string;
  materiales?: string[];
  cuadrilla?: string;
  rendimiento?: string;
  cronograma?: string;
  suministros?: string[];
  calidad?: string;
  sst?: string;
  evidencias?: string[];
  costo?: number;
  bim5d?: string;
}

export interface CalculationMemory {
  id: string;
  description: string;
  count: number;
  length: number;
  width: number;
  height: number;
  subtotal: number;
  unit: string;
}

export interface QuantityTakeoff {
  id: string;
  code: string;
  description: string;
  unit: string;
  totalQuantity: number;
  memories: CalculationMemory[];
  graphicMemoryUrl?: string; // Placeholder for image/sketch
}

// ==========================================
// MÓDULO DLNET / GYJ / PAZDELRÍO - ACERO Y CONCRETO
// ==========================================

export type RebarCaliber = '#2' | '#3' | '#4' | '#5' | '#6' | '#7' | '#8';

export interface RebarShapeDefinition {
  code: string;
  name: string;
  category: 'recta' | 'escuadra' | 'u' | 'estribo' | 'gancho' | 'especial';
  params: ('A' | 'B' | 'C' | 'D' | 'E' | 'G')[];
  description: string;
}

export interface RebarItem {
  id: string;
  marca: string; // ej. M-01, EST-02, COL-03
  elemento: string; // ej. Muro Eje A, Pila PIL-01, Viga V-101
  nivel: string; // ej. 'C' (Cimentación), 'L0' (Contrapiso), 'N01'..'N19', 'CUB'
  sector?: string; // ej. 'F01'..'F08' o 'S01'..'S04'
  calibre: RebarCaliber;
  shapeCode: string; // '01', '02', '03', '04', '05', '08'
  countElements: number; // Veces que se repite el elemento
  barsPerElement: number; // Barras por elemento
  totalPieces: number; // countElements * barsPerElement
  dimensions: {
    a: number;
    b?: number;
    c?: number;
    d?: number;
    gancho?: number;
  };
  unitLength: number; // en metros
  totalLength: number; // totalPieces * unitLength
  nominalWeight: number; // kg/m según NTC 2289
  totalWeight: number; // totalLength * nominalWeight (en kg)
  notes?: string;
  origen: 'manual' | 'archivo' | 'plano_calco';
  sistemaConstructivo?: 'subestructura' | 'superestructura';
  frenteVaciado?: string; // 'FV-1'..'FV-6' o 'F01'..'F08'
  planoReferencia?: string; // ej. 'EST-M01', 'EST-DESP-01'
}

export interface ConcreteItem {
  id: string;
  codigo: string;
  elemento: string;
  nivel: string;
  sector?: string;
  frenteVaciado?: string; // ej. 'FV-1' (Aptos 1-2) .. 'FV-6' (Aptos 11-12)
  sistemaConstructivo: 'subestructura' | 'superestructura';
  descripcion: string;
  tipoConcreto: '21 MPa Fluido' | '28 MPa Tremie' | '21 MPa Bombeado' | '14 MPa Solado' | '28 MPa Vigas';
  count: number;
  length: number;
  width: number;
  height: number;
  subtotalM3: number;
  desperdicioPorc: number; // ej. 3% o 5%
  totalM3ConDesperdicio: number;
  areaFormaletaVerticalM2?: number; // m2 de encofrado vertical para ciclo diario
  planoReferencia?: string; // ej. 'EST-M01', 'EST-P01'
}

export interface PouringFrontSuperstructure {
  id: string;
  code: string; // ej. 'FV-1'
  nombre: string; // ej. 'Frente 1: Apartamentos 01 y 02'
  apartamentos: string[]; // ['Apto 01', 'Apto 02']
  nivel: string; // 'N07' o 'Pisos Típicos'
  concretoM3Dia: number; // 30 a 50 m3/día según requerimiento de obra
  formaletaM2Vertical: number; // 300 a 500 m2 de formaleta vertical diaria
  aceroKgDia: number; // ~2800 a 3800 kg de acero figurado DLnet
  tenorKgM3: number; // ~65 a 78 kg/m3
  planosMuros: string[]; // ej. ['EST-M01', 'EST-M02', 'EST-M03', 'EST-M04']
  planoLosa: string; // ej. 'EST-P01'
  planoRefuerzo: string; // ej. 'EST-L01'
  murosAsignados: string[]; // ['M01', 'M02', 'M03', 'M04']
  duracionJornadaHoras: number; // 5.5 horas de vaciado
  mixersRequeridos: number; // Concreto premezclado (viajes de 7m3 o 8m3)
  cicloDia: number; // Día 1 a Día 6 del ciclo de planta
  cumpleRangoConcreto: boolean; // 30 <= m3 <= 50
  cumpleRangoFormaleta: boolean; // 300 <= m2 <= 500
}

export type ElementCategory = 
  | 'pila'              // Pilas / Caissons
  | 'cabezal'           // Cabezales / Dados de cimentación
  | 'viga_cimentacion'  // Vigas de amarre / cimentación
  | 'viga_aerea'        // Vigas aéreas de entrepiso y corona
  | 'muro'              // Muros estructurales vaciados (M01..M15A)
  | 'losa'              // Losas macizas de entrepiso y cubierta
  | 'escalera'          // Escaleras contra incendio y de servicio
  | 'columna'           // Columnas o columnetas de confinamiento
  | 'contrapiso';       // Losa de contrapiso

export interface ElementTechnicalCard {
  id: string;
  nomenclatura: string;        // ej. 'PIL-01', 'VC-101', 'MUR-M01-P07', 'LOS-P07-FV1', 'ESC-01-N07', 'V-201-P02'
  nombre: string;              // ej. 'Pila Caisson Ø1.20m', 'Muro Estructural M1 Eje A', 'Escalera Tramo 1 Piso 7'
  categoria: ElementCategory;
  sistema: 'subestructura' | 'superestructura';
  nivel: string;               // 'C', 'L0', 'N01'..'N19', 'CUB'
  frenteVaciado: string;       // 'F01'..'F08' para subestructura, o 'FV-1'..'FV-6' para superestructura
  ejesUbicacion: string;       // ej. 'Eje 1-A entre B y C / Apto 101'
  planoReferencia: string;     // ej. 'EST-CIM-01', 'EST-M01', 'EST-P01', 'EST-V01'
  estadoEjecucion: 'diseno' | 'armado_acero' | 'encofrado' | 'vaciado' | 'curado' | 'aprobado';
  
  // PARTE 1: CONCRETO ENLAZADO
  concreto: {
    tipoConcreto: '21 MPa Fluido' | '28 MPa Tremie' | '21 MPa Bombeado' | '14 MPa Solado' | '28 MPa Vigas';
    geometria: {
      tipo: 'prisma' | 'cilindro' | 'escalera' | 'losa';
      largoM: number;
      anchoM: number;          // o espesor
      altoM: number;           // o profundidad
      diametroM?: number;      // para pilas cilíndricas
      repeticiones: number;    // veces que se repite
    };
    volumenNetoM3: number;
    desperdicioPorc: number;   // 3% a 5%
    volumenTotalM3: number;
    formaletaM2Vertical?: number; // m² de encofrado vertical
    mixersEstimados?: number;
  };

  // PARTE 2: ACERO DE REFUERZO DLNET ENLAZADO (Cartilla de despiece del elemento)
  acero: {
    barras: RebarItem[];       // Despiece completo de barras que componen este elemento
    pesoTotalKg: number;
    calibresPrincipales: RebarCaliber[];
    piezasTotales: number;
  };

  // PARTE 3: RATIOS Y CONTROL TÉCNICO VINCULADO
  tenorKgM3: number;           // acero.pesoTotalKg / concreto.volumenTotalM3
  tenorEstado: 'optimo' | 'moderado' | 'alto' | 'alerta';
  costoEstimadoCOP: {
    aceroCOP: number;
    concretoCOP: number;
    totalCOP: number;
  };
  observaciones?: string;
}

export interface SubstructureElementItem {
  id: string;
  codigo: string; // 'PIL-01..40', 'CAB-01..12', 'VC-01..24', 'MC-01..08', 'L0-CONTRAPISO'
  nombre: string;
  categoria: 'pilas' | 'cabezales' | 'vigas_amarre' | 'muros_contencion' | 'contrapiso';
  frenteTrabajo: string; // 'F01' a 'F08'
  concretoM3: number;
  tipoConcreto: string;
  aceroKg: number;
  tenorKgM3: number;
  calibresPrincipales: RebarCaliber[];
  planoFuente: string; // 'EST-CIM-01', 'EST-DESP-01'
  estadoEjecucion: 'completado' | 'en_proceso' | 'programado';
}

export interface MaterialOrderPlan {
  id: string;
  fechaProgramada: string;
  sistema: 'subestructura' | 'superestructura';
  nivelOFrente: string;
  material: 'concreto' | 'acero_dlnet' | 'formaleta';
  proveedor: string; // 'Cementos Argos / Cemex' | 'Acerías Paz del Río / GyJ' | 'Encofrados Forsa / Alsina'
  cantidadSolicitada: number;
  unidad: 'm³' | 'kg' | 'm²' | 'viajes_mixer';
  especificacionTecnica: string;
  horarioEntrega: string;
  remisionNumero?: string;
  estado: 'solicitado' | 'confirmado_planta' | 'en_obra' | 'vaciado_conforme';
}

export interface LevelQuantitySummary {
  nivel: string;
  nivelNum: number;
  displayName: string;
  ambito: 'Subestructura' | 'Superestructura';
  steelWeightKg: number;
  concreteVolumeM3: number;
  tenorKgM3: number;
  tenorStatus: 'optimo' | 'moderado' | 'alto' | 'alerta';
  costoAceroCOP: number;
  costoConcretoCOP: number;
  costoTotalCOP: number;
  mixersCount: number; // viajes de 7m3
  atadosAcero: number; // atados de varilla (toneladas)
  frentesVaciadoCount?: number;
}

export interface BlueprintTracingItem {
  id: string;
  name: string;
  category: 'muro' | 'columna' | 'viga' | 'pila' | 'losa';
  points: { x: number; y: number }[];
  lengthMeters: number;
  widthMeters?: number;
  detectedCaliber: RebarCaliber;
  spacingCm: number;
  nivel: string;
  sector: string;
}

// ==========================================
// BIBLIOTECA DE PLANOS (PLANOTECA DIGITAL)
// ==========================================

export type BlueprintDiscipline = 
  | 'ESTRUCTURAL'
  | 'ARQUITECTONICO'
  | 'GEOTECNIA'
  | 'HIDROSANITARIO'
  | 'ELECTRICO'
  | 'MECANICO'
  | 'BIM_5D'
  | 'SST';

export type BlueprintStatus = 
  | 'APROBADO_OBRA'    // Aprobado para Construcción (APO / Vigente)
  | 'EN_REVISION'      // En trámite de revisión / aprobación por consultor
  | 'PRELIMINAR'       // Versión de anteproyecto
  | 'OBSOLETO';        // Superado por nueva revisión (No construir con esto)

export interface BlueprintRevision {
  id: string;
  revCode: string; // ej. 'Rev. 0', 'Rev. A', 'Rev. B', 'Rev. C'
  date: string;
  author: string;
  approvedBy: string;
  description: string;
  changesSummary: string;
  fileSize?: string;
}

export interface BlueprintRFI {
  id: string;
  code: string; // ej. RFI-EST-001
  blueprintCode: string;
  title: string;
  location: string;
  coords?: { x: number; y: number };
  askedBy: string;
  date: string;
  status: 'abierto' | 'respondido' | 'cerrado';
  question: string;
  response?: string;
  responseDate?: string;
}

export interface BlueprintDocument {
  id: string;
  code: string; // ej. EST-CIM-01, EST-P02, ARQ-05
  title: string;
  discipline: BlueprintDiscipline;
  scale: string;
  format: string; // 'A0', 'A1', 'PDF/DWG'
  currentRevision: string;
  status: BlueprintStatus;
  issueDate: string;
  designerCompany: string;
  leadEngineer: string;
  ambito: 'Subestructura' | 'Superestructura' | 'General';
  levels: string[]; // ['C'], ['N01'..'N19'], ['CUB']
  sectors?: string[]; // ['F01'..'F08'] o ['S01'..'S04']
  linkedElements: string[];
  vectorType: 'cimentacion' | 'piso_tipo' | 'muros_despiece' | 'cubierta' | 'arquitectura' | 'custom';
  customPreviewUrl?: string;
  revisions: BlueprintRevision[];
  rfis?: BlueprintRFI[];
  description: string;
  planoFuente?: string;
}

// ==========================================
// INTERFACES PARA ENTREGA 2 (MÓDULO 2A Y 2B)
// ==========================================

export interface Entrega2AItem {
  id: string;
  sistema: 'Subestructura' | 'Superestructura';
  sector: string;
  nivel: string;
  elemento: string;
  concretoM3: number;
  resistenciaFc: string;
  aceroKg: number;
  tenorKgM3: number;
  appAutoridad: string;
  planoReferencia: string;
  estado: 'Conciliado y Rectificado' | 'Validado en Plano';
}

export interface Entrega2A {
  proyecto: string;
  version: string;
  fechaActualizacion: string;
  items: Entrega2AItem[];
  resumenGlobal: {
    concretoTotalM3: number;
    aceroTotalKg: number;
    tenorPromedioKgM3: number;
  };
}

export interface Entrega2BSectorItem {
  id: string;
  sistema: 'Subestructura' | 'Superestructura';
  codigoSector: string;
  nombreSector: string;
  ubicacionEjes: string;
  concretoM3: number;
  aceroKg: number;
  rendimientoCuadrillaHH: number;
  produccionDiaria: string;
  equipoCritico: string;
  estado: 'Programado' | 'En Ejecución' | 'Completado';
}

export interface Entrega2B {
  proyecto: string;
  version: string;
  frentesTrabajo: Entrega2BSectorItem[];
  programaSemanal: {
    id: string;
    dia: string;
    sector: string;
    actividad: string;
    cantidad: number;
    unidad: string;
    cuadrilla: string;
    hh: number;
  }[];
}

// ==========================================
// COMPATIBILITY TYPES (EDT, WBS & DICTIONARY)
// ==========================================
export interface WorkPackageProgress {
  progressPercent: number;
  status: 'No iniciado' | 'En proceso' | 'En inspección' | 'Liberado';
  lastUpdated?: string;
  updatedBy?: string;
  notes?: string;
}

export interface MacroPhase {
  code: string;
  name: string;
  subtitle: string;
  kind: string;
  children: string[];
}

export interface EdtNode {
  code: string;
  name: string;
  depth: number;
  kind?: string;
  parent?: string;
  children?: string[];
  duration?: string;
  responsable?: string;
}

export interface TechnicalDictionaryEntry {
  code: string;
  name: string;
  level?: string;
  definition?: string;
  scope?: string;
  responsibles?: {
    reception?: string;
    inspection?: string;
    execution?: string;
    [key: string]: any;
  };
  materials?: string[];
  operations?: string[];
  controls?: string[];
  normativa?: any;
  verificationFormat?: any;
  safetyChecklist?: any;
  deliverables?: string[];
  terminationCriterion?: any;
  associatedControl?: any;
  exclusions?: string[];
  evidence?: string[];
  criterios?: any;
  [key: string]: any;
}





