/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  RebarCaliber, 
  RebarShapeDefinition, 
  RebarItem, 
  ConcreteItem, 
  LevelQuantitySummary, 
  QuantityTakeoff,
  PouringFrontSuperstructure,
  SubstructureElementItem,
  MaterialOrderPlan,
  ElementTechnicalCard,
  ElementCategory
} from '../types';

// =========================================================================
// ESPECIFICACIONES TÉCNICAS NTC 2289 / ASTM A706 (Acerías Paz del Río / GyJ)
// =========================================================================
export const REBAR_SPECS: Record<RebarCaliber, { 
  name: string; 
  fractionInches: string; 
  diameterMm: number; 
  areaMm2: number; 
  weightKgM: number;
  longitudComercialM: number;
}> = {
  '#2': { name: 'Varilla #2', fractionInches: '1/4"', diameterMm: 6.4, areaMm2: 32, weightKgM: 0.250, longitudComercialM: 6.0 },
  '#3': { name: 'Varilla #3', fractionInches: '3/8"', diameterMm: 9.5, areaMm2: 71, weightKgM: 0.560, longitudComercialM: 9.0 },
  '#4': { name: 'Varilla #4', fractionInches: '1/2"', diameterMm: 12.7, areaMm2: 129, weightKgM: 0.994, longitudComercialM: 9.0 },
  '#5': { name: 'Varilla #5', fractionInches: '5/8"', diameterMm: 15.9, areaMm2: 199, weightKgM: 1.552, longitudComercialM: 12.0 },
  '#6': { name: 'Varilla #6', fractionInches: '3/4"', diameterMm: 19.1, areaMm2: 284, weightKgM: 2.235, longitudComercialM: 12.0 },
  '#7': { name: 'Varilla #7', fractionInches: '7/8"', diameterMm: 22.2, areaMm2: 387, weightKgM: 3.042, longitudComercialM: 12.0 },
  '#8': { name: 'Varilla #8', fractionInches: '1"', diameterMm: 25.4, areaMm2: 510, weightKgM: 3.973, longitudComercialM: 12.0 }
};

// =========================================================================
// CATÁLOGO DE FORMAS ESTÁNDAR DLnet / GYJ / PAZ DEL RÍO / DIACO
// =========================================================================
export const REBAR_SHAPES_CATALOG: RebarShapeDefinition[] = [
  {
    code: '00',
    name: '00 - Barra Recta Longitudinal',
    category: 'recta',
    params: ['A'],
    description: 'Armadura recta para losas, muros longitudinales y vigas sin doblez en extremos.'
  },
  {
    code: '01',
    name: '01 - Escuadra / Gancho a 90°',
    category: 'escuadra',
    params: ['A', 'B'],
    description: 'Armadura con patilla o doblez a 90°. Arranques de muros, anclajes de vigas y zapatas.'
  },
  {
    code: '02',
    name: '02 - Doble Escuadra en U / Canastilla',
    category: 'u',
    params: ['A', 'B', 'C'],
    description: 'Forma en U para confinamiento de bordes de losa, cabezales y refuerzo perimetral.'
  },
  {
    code: '03',
    name: '03 - Doble Gancho Inverso / Z',
    category: 'especial',
    params: ['A', 'B', 'C'],
    description: 'Cambio de sección vertical en columnas o desniveles de losa.'
  },
  {
    code: '04',
    name: '04 - Estribo Sísmico Cerrado (135°)',
    category: 'estribo',
    params: ['A', 'B', 'G'],
    description: 'Estribo rectangular cerrado con 2 ganchos sísmicos a 135° según NSR-10 / NTC 2289.'
  },
  {
    code: '05',
    name: '05 - Grapa Sísmica / Fleje de Traba',
    category: 'gancho',
    params: ['A', 'G'],
    description: 'Grapa de confinamiento transversal con ganchos a 135° y 90° para muros delgados.'
  },
  {
    code: '06',
    name: '06 - Bastón con Patilla Terminal',
    category: 'gancho',
    params: ['A', 'G'],
    description: 'Refuerzo superior de momentos negativos en losas macizas con gancho terminal hacia abajo.'
  },
  {
    code: '07',
    name: '07 - Bayoneta / Quiebre Escalonado',
    category: 'especial',
    params: ['A', 'B', 'C'],
    description: 'Varilla con bayoneta de reducción de sección de muros entre pisos.'
  },
  {
    code: '08',
    name: '08 - Zuncho / Aro Circular de Caisson',
    category: 'estribo',
    params: ['A', 'G'],
    description: 'Aros y zunchos de confinamiento para las 40 pilas de cimentación profunda (-22m).'
  },
  {
    code: '11',
    name: '11 - Estribo Abierto con Ganchos',
    category: 'estribo',
    params: ['A', 'B', 'G'],
    description: 'Estribo de montaje abierto con ganchos terminales a 90°.'
  },
  {
    code: '31',
    name: '31 - Vincha / Gancho en S',
    category: 'gancho',
    params: ['A', 'G'],
    description: 'Vincha / Grapa en S de amarre para doble parrilla de barras (#3 / #4) en muros estructurales.'
  }
];

// Helper para calcular la longitud unitaria de corte según la forma geométrica DLnet
export function calculateRebarUnitLength(shapeCode: string, dims: { a: number; b?: number; c?: number; d?: number; gancho?: number }): number {
  const a = dims.a || 0;
  const b = dims.b || 0;
  const c = dims.c || 0;
  const g = dims.gancho || 0;

  switch (shapeCode) {
    case '00':
    case '01':
      if (shapeCode === '00') return a;
      return a + b;
    case '02':
      return a + b + c;
    case '03':
      return a + b + c;
    case '04':
      return (2 * a) + (2 * b) + (2 * (g || 0.10));
    case '05':
      return a + (2 * (g || 0.08));
    case '06':
      return a + (g || 0.15);
    case '07':
      return a + b + c;
    case '08':
      return (Math.PI * a) + (2 * (g || 0.12));
    case '11':
      return a + (2 * b) + (2 * (g || 0.10));
    case '31':
      return a + (2 * (g || 0.07));
    default:
      return a + (b || 0) + (c || 0);
  }
}

// =========================================================================
// 1. SUBESTRUCTURA: SECTORIZACIÓN POR ELEMENTOS
// =========================================================================
export const SUBSTRUCTURE_ELEMENTS: SubstructureElementItem[] = [
  {
    id: 'SUB-PIL-01',
    codigo: 'PIL-01..40',
    nombre: '40 Pilas / Caissons Profundos (Ø 1.20m x -22.00m)',
    categoria: 'pilas',
    frenteTrabajo: 'F01-F08',
    concretoM3: 1045.0,
    tipoConcreto: '28 MPa Tremie',
    aceroKg: 54663.0,
    tenorKgM3: 52.3,
    calibresPrincipales: ['#8', '#4'],
    planoFuente: 'EST-CIM-01',
    estadoEjecucion: 'completado'
  },
  {
    id: 'SUB-CAB-01',
    codigo: 'CAB-01..12',
    nombre: '12 Cabezales y Dados de Cimentación',
    categoria: 'cabezales',
    frenteTrabajo: 'F02-F06',
    concretoM3: 86.4,
    tipoConcreto: '28 MPa Convencional',
    aceroKg: 7650.0,
    tenorKgM3: 88.5,
    calibresPrincipales: ['#6', '#5'],
    planoFuente: 'EST-CIM-01',
    estadoEjecucion: 'completado'
  },
  {
    id: 'SUB-VC-01',
    codigo: 'VC-01..24',
    nombre: '24 Vigas de Cimentación y Amarre (0.40 x 0.45m)',
    categoria: 'vigas_amarre',
    frenteTrabajo: 'F01-F08',
    concretoM3: 58.0,
    tipoConcreto: '28 MPa Vigas',
    aceroKg: 5120.0,
    tenorKgM3: 88.3,
    calibresPrincipales: ['#6', '#3'],
    planoFuente: 'EST-CIM-01',
    estadoEjecucion: 'completado'
  },
  {
    id: 'SUB-MC-01',
    codigo: 'MC-01..08',
    nombre: '8 Muros de Contención Soterrados (e=0.25m)',
    categoria: 'muros_contencion',
    frenteTrabajo: 'F01, F04, F08',
    concretoM3: 112.5,
    tipoConcreto: '28 MPa Bombeado',
    aceroKg: 9450.0,
    tenorKgM3: 84.0,
    calibresPrincipales: ['#5', '#4'],
    planoFuente: 'EST-CIM-01',
    estadoEjecucion: 'completado'
  },
  {
    id: 'SUB-L0-01',
    codigo: 'L0-CONTRAPISO',
    nombre: 'Losa de Contrapiso Diafragma (e=0.15m Área 360 m²)',
    categoria: 'contrapiso',
    frenteTrabajo: 'F01-F04',
    concretoM3: 56.2,
    tipoConcreto: '21 MPa Bombeado',
    aceroKg: 1480.0,
    tenorKgM3: 26.3,
    calibresPrincipales: ['#3'],
    planoFuente: 'EST-CIM-01',
    estadoEjecucion: 'completado'
  }
];

// =========================================================================
// 2. SUPERESTRUCTURA: FRENTES DE VACIADO (2 APARTAMENTOS POR JORNADA)
// =========================================================================
export const POURING_FRONTS_SUPERSTRUCTURE: PouringFrontSuperstructure[] = [
  {
    id: 'FV-1',
    code: 'FV-1',
    nombre: 'Frente 1: Apartamentos 01 y 02 (Sector Norte-Oriente)',
    apartamentos: ['Apartamento 101/X01', 'Apartamento 102/X02'],
    nivel: 'Piso 7 (En Ejecución)',
    concretoM3Dia: 37.2,
    formaletaM2Vertical: 385.0,
    aceroKgDia: 2790.0,
    tenorKgM3: 75.0,
    planosMuros: ['EST-M01', 'EST-M02', 'EST-M03', 'EST-M04'],
    planoLosa: 'EST-P01',
    planoRefuerzo: 'EST-L01',
    murosAsignados: ['M01', 'M02', 'M03', 'M04'],
    duracionJornadaHoras: 5.5,
    mixersRequeridos: 6,
    cicloDia: 1,
    cumpleRangoConcreto: true,
    cumpleRangoFormaleta: true
  },
  {
    id: 'FV-2',
    code: 'FV-2',
    nombre: 'Frente 2: Apartamentos 03 y 04 (Sector Oriente Central)',
    apartamentos: ['Apartamento 103/X03', 'Apartamento 104/X04'],
    nivel: 'Piso 7 (En Ejecución)',
    concretoM3Dia: 39.5,
    formaletaM2Vertical: 410.0,
    aceroKgDia: 2980.0,
    tenorKgM3: 75.4,
    planosMuros: ['EST-M05', 'EST-M05A', 'EST-M06'],
    planoLosa: 'EST-P01',
    planoRefuerzo: 'EST-L01',
    murosAsignados: ['M05', 'M05A', 'M06'],
    duracionJornadaHoras: 5.8,
    mixersRequeridos: 6,
    cicloDia: 2,
    cumpleRangoConcreto: true,
    cumpleRangoFormaleta: true
  },
  {
    id: 'FV-3',
    code: 'FV-3',
    nombre: 'Frente 3: Apartamentos 05 y 06 (Sector Sur-Oriente / Núcleo)',
    apartamentos: ['Apartamento 105/X05', 'Apartamento 106/X06'],
    nivel: 'Piso 7 (En Ejecución)',
    concretoM3Dia: 36.8,
    formaletaM2Vertical: 375.0,
    aceroKgDia: 2760.0,
    tenorKgM3: 75.0,
    planosMuros: ['EST-M07', 'EST-M07A', 'EST-M07B', 'EST-M07C'],
    planoLosa: 'EST-P01',
    planoRefuerzo: 'EST-L02',
    murosAsignados: ['M07', 'M07A', 'M07B', 'M07C'],
    duracionJornadaHoras: 5.2,
    mixersRequeridos: 6,
    cicloDia: 3,
    cumpleRangoConcreto: true,
    cumpleRangoFormaleta: true
  },
  {
    id: 'FV-4',
    code: 'FV-4',
    nombre: 'Frente 4: Apartamentos 07 y 08 (Sector Sur-Occidente)',
    apartamentos: ['Apartamento 107/X07', 'Apartamento 108/X08'],
    nivel: 'Piso 7 (En Ejecución)',
    concretoM3Dia: 41.0,
    formaletaM2Vertical: 425.0,
    aceroKgDia: 3115.0,
    tenorKgM3: 76.0,
    planosMuros: ['EST-M08', 'EST-M09', 'EST-M09A', 'EST-M09B', 'EST-M09C'],
    planoLosa: 'EST-P01',
    planoRefuerzo: 'EST-L02',
    murosAsignados: ['M08', 'M09', 'M09A', 'M09B', 'M09C'],
    duracionJornadaHoras: 6.0,
    mixersRequeridos: 6,
    cicloDia: 4,
    cumpleRangoConcreto: true,
    cumpleRangoFormaleta: true
  },
  {
    id: 'FV-5',
    code: 'FV-5',
    nombre: 'Frente 5: Apartamentos 09 y 10 (Sector Occidente Central)',
    apartamentos: ['Apartamento 109/X09', 'Apartamento 110/X10'],
    nivel: 'Piso 7 (En Ejecución)',
    concretoM3Dia: 38.4,
    formaletaM2Vertical: 395.0,
    aceroKgDia: 2880.0,
    tenorKgM3: 75.0,
    planosMuros: ['EST-M10', 'EST-M11', 'EST-M13', 'EST-M13A'],
    planoLosa: 'EST-P01',
    planoRefuerzo: 'EST-L01',
    murosAsignados: ['M10', 'M11', 'M13', 'M13A'],
    duracionJornadaHoras: 5.6,
    mixersRequeridos: 6,
    cicloDia: 5,
    cumpleRangoConcreto: true,
    cumpleRangoFormaleta: true
  },
  {
    id: 'FV-6',
    code: 'FV-6',
    nombre: 'Frente 6: Apartamentos 11 y 12 (Sector Norte-Occidente)',
    apartamentos: ['Apartamento 111/X11', 'Apartamento 112/X12'],
    nivel: 'Piso 7 (En Ejecución)',
    concretoM3Dia: 40.2,
    formaletaM2Vertical: 415.0,
    aceroKgDia: 3055.0,
    tenorKgM3: 76.0,
    planosMuros: ['EST-M13B', 'EST-M13C', 'EST-M14', 'EST-M14A', 'EST-M15', 'EST-M15A'],
    planoLosa: 'EST-P01',
    planoRefuerzo: 'EST-L01',
    murosAsignados: ['M13B', 'M13C', 'M14', 'M14A', 'M15', 'M15A'],
    duracionJornadaHoras: 5.9,
    mixersRequeridos: 6,
    cicloDia: 6,
    cumpleRangoConcreto: true,
    cumpleRangoFormaleta: true
  }
];

// =========================================================================
// 3. PLAN DE PEDIDO DE MATERIAL E INVENTARIO JUST-IN-TIME
// =========================================================================
export const INITIAL_MATERIAL_ORDERS: MaterialOrderPlan[] = [
  {
    id: 'ORD-CON-001',
    fechaProgramada: '2026-03-23',
    sistema: 'superestructura',
    nivelOFrente: 'Piso 7 - Frente 1 (Aptos 01-02)',
    material: 'concreto',
    proveedor: 'Cementos Argos / Cemex Concretos',
    cantidadSolicitada: 38.0,
    unidad: 'm³',
    especificacionTecnica: 'Concreto 21 MPa Fluido, Asentamiento 7", Agregado 1/2", Aditivo Plastificante',
    horarioEntrega: '07:30 AM - 11:30 AM (Bomba Telescópica 36m)',
    remisionNumero: 'REM-ARG-89210',
    estado: 'confirmado_planta'
  },
  {
    id: 'ORD-AC-001',
    fechaProgramada: '2026-03-21',
    sistema: 'superestructura',
    nivelOFrente: 'Piso 7 - Frentes FV-1 a FV-6',
    material: 'acero_dlnet',
    proveedor: 'Acerías Paz del Río / GyJ Ferropaz',
    cantidadSolicitada: 17580.0,
    unidad: 'kg',
    especificacionTecnica: 'Acero Corrugado W60 / NTC 2289 Figurado DLnet. Rótulos por apartamento y muro.',
    horarioEntrega: '08:00 AM (Descargue con Grúa Torre)',
    remisionNumero: 'GUIA-GYJ-45129',
    estado: 'en_obra'
  },
  {
    id: 'ORD-FORM-001',
    fechaProgramada: '2026-03-23',
    sistema: 'superestructura',
    nivelOFrente: 'Piso 7 - Rotación Diaria Frente 1 a 2',
    material: 'formaleta',
    proveedor: 'Encofrados Modulares Forsa / Alsina',
    cantidadSolicitada: 400.0,
    unidad: 'm²',
    especificacionTecnica: 'Paneles de Aluminio Manoportable H=2.80m, Corbatas de 15cm y Desmoldante Biodegradable',
    horarioEntrega: 'En obra - Mantenimiento y limpieza 06:30 AM',
    estado: 'vaciado_conforme'
  }
];

// =========================================================================
// 4. PLANILLA INICIAL DE CORTE Y FIGURACIÓN DLnet
// =========================================================================
export const INITIAL_REBAR_ITEMS: RebarItem[] = [
  {
    id: 'REB-C-01',
    marca: 'PIL-LONG-01',
    elemento: 'Canasta Longitudinal Pila (40 Pilas)',
    nivel: 'C',
    sector: 'F01',
    sistemaConstructivo: 'subestructura',
    frenteVaciado: 'F01',
    planoReferencia: 'EST-CIM-01',
    calibre: '#8',
    shapeCode: '01',
    countElements: 40,
    barsPerElement: 12,
    totalPieces: 480,
    dimensions: { a: 22.0, b: 0.80 },
    unitLength: 22.8,
    totalLength: 10944,
    nominalWeight: 3.973,
    totalWeight: 43480.5,
    notes: 'Acero longitudinal canasta profunda -22.00m.',
    origen: 'manual'
  }
];

export function generateFullTowerRebar(): RebarItem[] {
  const items = [...INITIAL_REBAR_ITEMS];
  for (let lvl = 1; lvl <= 20; lvl++) {
    const lvlCode = lvl === 20 ? 'CUB' : `N${String(lvl).padStart(2, '0')}`;
    items.push({
      id: `REB-${lvlCode}-GEN`,
      marca: `MUR-${lvlCode}`,
      elemento: `Refuerzo Muros y Losa Piso ${lvlCode}`,
      nivel: lvlCode,
      sector: 'FV-1',
      sistemaConstructivo: 'superestructura',
      frenteVaciado: 'FV-1',
      planoReferencia: 'EST-P01',
      calibre: '#4',
      shapeCode: '01',
      countElements: 6,
      barsPerElement: 30,
      totalPieces: 180,
      dimensions: { a: 2.8, b: 0.5 },
      unitLength: 3.3,
      totalLength: 594,
      nominalWeight: 0.994,
      totalWeight: 590.4,
      notes: `Refuerzo automático para ${lvlCode}`,
      origen: 'manual'
    });
  }
  return items;
}

export const INITIAL_CONCRETE_ITEMS: ConcreteItem[] = [
  {
    id: 'CON-C-01',
    codigo: 'EST-CIM-PILAS',
    elemento: '40 Pilas Caissons de Cimentación Profunda (-22.00m)',
    nivel: 'C',
    sector: 'F01',
    sistemaConstructivo: 'subestructura',
    frenteVaciado: 'F01-F08',
    planoReferencia: 'EST-CIM-01',
    descripcion: '40 Pilas excavadas y anilladas Ø 1.20m x Profundidad -22.00m',
    tipoConcreto: '28 MPa Tremie',
    count: 40,
    length: Math.PI * 0.6 * 0.6,
    width: 1.0,
    height: 22.0,
    subtotalM3: 995.2,
    desperdicioPorc: 5,
    totalM3ConDesperdicio: 1045.0,
    areaFormaletaVerticalM2: 0
  }
];

export function generateFullTowerConcrete(): ConcreteItem[] {
  const items = [...INITIAL_CONCRETE_ITEMS];
  for (let lvl = 1; lvl <= 20; lvl++) {
    const lvlCode = lvl === 20 ? 'CUB' : `N${String(lvl).padStart(2, '0')}`;
    items.push({
      id: `CON-${lvlCode}-GEN`,
      codigo: `EST-${lvlCode}`,
      elemento: `Concreto Muros y Losas Piso ${lvlCode}`,
      nivel: lvlCode,
      sector: 'FV-1',
      sistemaConstructivo: 'superestructura',
      frenteVaciado: 'FV-1',
      planoReferencia: 'EST-P01',
      descripcion: `Vaciado total Piso ${lvlCode}`,
      tipoConcreto: '21 MPa Fluido',
      count: 1,
      length: 18.0,
      width: 15.0,
      height: 0.14,
      subtotalM3: 38.0,
      desperdicioPorc: 3,
      totalM3ConDesperdicio: 39.1,
      areaFormaletaVerticalM2: 380.0
    });
  }
  return items;
}

export function calculateLevelSummaries(rebarItems: RebarItem[], concreteItems: ConcreteItem[]): LevelQuantitySummary[] {
  const levelsMetadata = [
    { nivel: 'C', nivelNum: -1, displayName: 'Subestructura: Pilas Cimentación (-22m)', ambito: 'Subestructura' as const, frentesVaciadoCount: 8 },
    { nivel: 'L0', nivelNum: 0, displayName: 'Subestructura: Vigas y Contrapiso', ambito: 'Subestructura' as const, frentesVaciadoCount: 4 },
    ...Array.from({ length: 19 }, (_, i) => ({
      nivel: `N${String(i + 1).padStart(2, '0')}`,
      nivelNum: i + 1,
      displayName: `Superestructura: Piso ${i + 1} (12 Aptos / 6 Frentes)`,
      ambito: 'Superestructura' as const,
      frentesVaciadoCount: 6
    })),
    { nivel: 'CUB', nivelNum: 20, displayName: 'Superestructura: Cubierta & Remates', ambito: 'Superestructura' as const, frentesVaciadoCount: 3 }
  ];

  const COSTO_KG_ACERO_COP = 5200;
  const COSTO_M3_CONCRETO_COP = 585000;

  return levelsMetadata.map(lvl => {
    const levelRebar = rebarItems.filter(r => r.nivel === lvl.nivel);
    const steelWeightKg = Math.round(levelRebar.reduce((acc, curr) => acc + curr.totalWeight, 0));

    const levelConcrete = concreteItems.filter(c => c.nivel === lvl.nivel);
    const concreteVolumeM3 = Math.round(levelConcrete.reduce((acc, curr) => acc + curr.totalM3ConDesperdicio, 0) * 10) / 10;

    const tenorKgM3 = concreteVolumeM3 > 0 ? Math.round((steelWeightKg / concreteVolumeM3) * 10) / 10 : 0;

    let tenorStatus: 'optimo' | 'moderado' | 'alto' | 'alerta' = 'optimo';
    if (lvl.ambito === 'Subestructura') {
      if (tenorKgM3 < 40) tenorStatus = 'alerta';
      else if (tenorKgM3 <= 70) tenorStatus = 'optimo';
      else if (tenorKgM3 <= 95) tenorStatus = 'moderado';
      else tenorStatus = 'alto';
    } else {
      if (tenorKgM3 < 45) tenorStatus = 'alerta';
      else if (tenorKgM3 >= 55 && tenorKgM3 <= 85) tenorStatus = 'optimo';
      else if (tenorKgM3 > 85 && tenorKgM3 <= 110) tenorStatus = 'moderado';
      else tenorStatus = 'alto';
    }

    const costoAceroCOP = steelWeightKg * COSTO_KG_ACERO_COP;
    const costoConcretoCOP = Math.round(concreteVolumeM3 * COSTO_M3_CONCRETO_COP);
    const costoTotalCOP = costoAceroCOP + costoConcretoCOP;
    const mixersCount = Math.ceil(concreteVolumeM3 / 7);
    const atadosAcero = Math.round((steelWeightKg / 1000) * 10) / 10;

    return {
      nivel: lvl.nivel,
      nivelNum: lvl.nivelNum,
      displayName: lvl.displayName,
      ambito: lvl.ambito,
      steelWeightKg,
      concreteVolumeM3,
      tenorKgM3,
      tenorStatus,
      costoAceroCOP,
      costoConcretoCOP,
      costoTotalCOP,
      mixersCount,
      atadosAcero,
      frentesVaciadoCount: lvl.frentesVaciadoCount
    };
  });
}

export const QUANTITIES_DATA: QuantityTakeoff[] = [
  {
    id: 'Q-001',
    code: 'EST-MUR-CONCRETO',
    description: 'Concreto f\'c=21 MPa para muros estructurales',
    unit: 'm3',
    totalQuantity: 31.5,
    memories: [
      { id: 'M-1', description: 'Muro Eje A (Entre 1-3)', count: 1, length: 12.5, width: 0.15, height: 2.8, subtotal: 5.25, unit: 'm3' }
    ]
  }
];

// =========================================================================
// 5. FICHAS TÉCNICAS INTEGRADAS POR ELEMENTO (ACERO DLNET + CONCRETO ENLAZADO)
// =========================================================================
export function generateFullTowerElementCards(): ElementTechnicalCard[] {
  const cards: ElementTechnicalCard[] = [];

  cards.push({
    id: 'CARD-PIL-01',
    nomenclatura: 'PIL-01',
    nombre: 'Pila Caisson de Cimentación Profunda Ø1.20m (Frente F01)',
    categoria: 'pila',
    sistema: 'subestructura',
    nivel: 'C',
    frenteVaciado: 'F01',
    ejesUbicacion: 'Eje A-1 (Esquina Nor-Oriental)',
    planoReferencia: 'EST-CIM-01',
    estadoEjecucion: 'vaciado',
    concreto: {
      tipoConcreto: '28 MPa Tremie',
      geometria: { tipo: 'cilindro', largoM: 22.0, anchoM: 1.20, altoM: 22.0, diametroM: 1.20, repeticiones: 40 },
      volumenNetoM3: 24.88, desperdicioPorc: 5, volumenTotalM3: 26.12, formaletaM2Vertical: 0, mixersEstimados: 4
    },
    acero: {
      barras: [
        { id: 'BAR-PIL-01-A', marca: 'PIL-LONG-01', elemento: 'PIL-01 Acero Longitudinal', nivel: 'C', calibre: '#8', shapeCode: '01', countElements: 1, barsPerElement: 12, totalPieces: 12, dimensions: { a: 22.0, b: 0.80 }, unitLength: 22.8, totalLength: 273.6, nominalWeight: 3.973, totalWeight: 1087.0, origen: 'manual' }
      ],
      pesoTotalKg: 1087.0, calibresPrincipales: ['#8'], piezasTotales: 12
    },
    tenorKgM3: 41.6, tenorEstado: 'optimo',
    costoEstimadoCOP: { aceroCOP: 1087.0 * 5200, concretoCOP: 26.12 * 585000, totalCOP: (1087.0 * 5200) + (26.12 * 585000) },
    observaciones: 'Pila de cimentación a cota -22.00m.'
  });

  const wallNames = [
    { code: 'M01', name: 'Muro Estructural M1 (Aptos 01-02)', len: 12.5, fv: 'FV-1', eje: 'Eje 1' },
    { code: 'M02', name: 'Muro Estructural M2 (Aptos 01-02)', len: 11.0, fv: 'FV-1', eje: 'Eje 2' },
    { code: 'M03', name: 'Muro Estructural M3 (Aptos 01-02)', len: 14.0, fv: 'FV-1', eje: 'Eje 3' },
    { code: 'M04', name: 'Muro Estructural M4 (Aptos 03-04)', len: 6.00, fv: 'FV-2', eje: 'Eje 2.2' },
    { code: 'M05', name: 'Muro Estructural M5 (Aptos 03-04)', len: 8.00, fv: 'FV-2', eje: 'Eje 2.5' },
    { code: 'M06', name: 'Muro Estructural M6 (Aptos 03-04)', len: 9.50, fv: 'FV-2', eje: 'Eje 3' },
    { code: 'M07', name: 'Muro Núcleo M07 (Ascensores)', len: 15.0, fv: 'FV-3', eje: 'Núcleo Eje 2-3' },
    { code: 'M08', name: 'Muro Estructural M08 (Aptos 07-08)', len: 14.2, fv: 'FV-4', eje: 'Eje 5-6' },
    { code: 'M10', name: 'Muro Estructural M10 (Aptos 09-10)', len: 13.0, fv: 'FV-5', eje: 'Occidente Central' },
    { code: 'M14', name: 'Muro Estructural M14 (Aptos 11-12)', len: 16.5, fv: 'FV-6', eje: 'Norte-Occidente' }
  ];

  for (let lvl = 1; lvl <= 20; lvl++) {
    const lvlCode = lvl === 20 ? 'CUB' : `N${String(lvl).padStart(2, '0')}`;
    const planoRef = lvl <= 7 ? 'EST-P01' : (lvl <= 15 ? 'EST-P02' : 'EST-P03');

    wallNames.forEach((w) => {
      const vertBars = Math.round(w.len * 3);
      const horBars = Math.round(w.len * 2);
      const unitVol = Math.round(w.len * 0.15 * 2.8 * 10) / 10;
      const totalVol = Math.round(unitVol * 1.03 * 10) / 10;
      const steelKg = Math.round((vertBars * 3.35 * 0.994) + (horBars * w.len * 0.560));
      const tenor = Math.round((steelKg / totalVol) * 10) / 10;

      cards.push({
        id: `CARD-${w.code}-${lvlCode}`,
        nomenclatura: `${w.code}-${lvlCode}`,
        nombre: `${w.name} - Piso ${lvlCode}`,
        categoria: 'muro',
        sistema: 'superestructura',
        nivel: lvlCode,
        frenteVaciado: w.fv,
        ejesUbicacion: `${w.eje} (Piso ${lvl})`,
        planoReferencia: planoRef,
        estadoEjecucion: lvl <= 5 ? 'vaciado' : (lvl <= 10 ? 'armado_acero' : 'diseno'),
        concreto: {
          tipoConcreto: '21 MPa Fluido',
          geometria: { tipo: 'prisma', largoM: w.len, anchoM: 0.15, altoM: 2.80, repeticiones: 1 },
          volumenNetoM3: unitVol,
          desperdicioPorc: 3,
          volumenTotalM3: totalVol,
          formaletaM2Vertical: Math.round(w.len * 2.8 * 2),
          mixersEstimados: 1
        },
        acero: {
          barras: [
            {
              id: `BAR-${w.code}-${lvlCode}-V`,
              marca: `${w.code}-VERT-01`,
              elemento: `${w.code} Vertical #4`,
              nivel: lvlCode,
              calibre: '#4',
              shapeCode: '01',
              countElements: 1,
              barsPerElement: vertBars,
              totalPieces: vertBars,
              dimensions: { a: 2.80, b: 0.50 },
              unitLength: 3.30,
              totalLength: vertBars * 3.30,
              nominalWeight: 0.994,
              totalWeight: Math.round(vertBars * 3.30 * 0.994 * 10) / 10,
              origen: 'manual'
            },
            {
              id: `BAR-${w.code}-${lvlCode}-H`,
              marca: `${w.code}-HOR-02`,
              elemento: `${w.code} Horizontal #3`,
              nivel: lvlCode,
              calibre: '#3',
              shapeCode: '00',
              countElements: 1,
              barsPerElement: horBars,
              totalPieces: horBars,
              dimensions: { a: w.len },
              unitLength: w.len,
              totalLength: horBars * w.len,
              nominalWeight: 0.560,
              totalWeight: Math.round(horBars * w.len * 0.560 * 10) / 10,
              origen: 'manual'
            }
          ],
          pesoTotalKg: steelKg,
          calibresPrincipales: ['#4', '#3'],
          piezasTotales: vertBars + horBars
        },
        tenorKgM3: tenor,
        tenorEstado: tenor >= 45 && tenor <= 95 ? 'optimo' : 'moderado',
        costoEstimadoCOP: {
          aceroCOP: steelKg * 5200,
          concretoCOP: totalVol * 585000,
          totalCOP: (steelKg * 5200) + (totalVol * 585000)
        },
        observaciones: `Muro ${w.code} extraído de planos estructurales ${planoRef} para ${lvlCode}.`
      });
    });
  }

  return cards;
}

export const INITIAL_ELEMENT_CARDS: ElementTechnicalCard[] = generateFullTowerElementCards();
