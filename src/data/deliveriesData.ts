/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// =========================================================================
// MODELOS DE DATOS PARA ENTREGAS CONTRACTUALES 1 Y 2
// =========================================================================

export interface ConstructiveElementRow {
  id: string;
  sistema: 'Subestructura' | 'Superestructura';
  sector: string; // ej. 'F01'..'F08' o 'FV-1'..'FV-6'
  elemento: string; // ej. 'Pilas Caissons Ø1.20m', 'Muros M01-M04', etc.
  dimensiones: string; // ej. '40 Pilas Profundidad -22m', 'e=0.15m H=2.80m'
  concretoM3: number;
  resistenciaFc: string; // '28 MPa Tremie', '21 MPa Fluido', '28 MPa Vigas'
  aceroKg: number;
  calibres: string; // '#4, #3', '#8, #4'
  tenorElementoKgM3: number; // kg acero / m3 concreto
  tenorStatus: 'optimo' | 'moderado' | 'alto' | 'alerta';
  appAutoridad: string; // App que rige canónicamente
  planoReferencia: string;
}

export interface RoofAreaTenorMetric {
  sistema: 'Subestructura' | 'Superestructura' | 'Conjunto Total';
  areaTechadaM2: number;
  aceroTotalKg: number;
  aceroTotalTon: number;
  concretoTotalM3: number;
  tenorAceroKgM2: number; // kg acero / m2 techado
  indiceConcretoM3M2: number; // m3 concreto / m2 techado
  benchmarkNSR10: string; // rango estándar normativo
  estadoBenchmark: 'conforme' | 'alto_rendimiento' | 'alerta';
  descripcion: string;
}

export interface CrossAppReconciliationItem {
  id: string;
  elemento: string;
  appEspecializada: {
    nombre: string;
    url: string;
    valorCanonico: number;
    unidad: string;
    criterio: string;
  };
  appSecundaria: {
    nombre: string;
    url: string;
    valorCalculado: number;
    unidad: string;
    criterio: string;
  };
  discrepanciaAbsoluta: number;
  discrepanciaPorcentual: number;
  estado: 'Conciliado y Rectificado' | 'En Observación' | 'Validado en Plano';
  diagnosticoRectificacion: string;
}

export interface LaborProductivityItem {
  id: string;
  actividad: string;
  sistema: 'Subestructura' | 'Superestructura';
  frenteOElemento: string;
  unidad: 'kg' | 'm³' | 'm²' | 'ml';
  cuadrillaTipo: string;
  tamanoCuadrillaPersonas: number;
  rendimientoUnitarioHH: number; // producción por hora-hombre
  duracionJornadaHoras: number; // horas de la jornada
  produccionDiariaEsperada: number; // rendimientoUnitarioHH * tamanoCuadrilla * duracionJornada
  unidadProduccionDiaria: string;
  equipoPrincipal: string;
  cuelloDeBotella: string;
}

// =========================================================================
// CONFIGURACIÓN OFICIAL CENTRALIZADA: EDIFICIO TORRE 1 MONTANA
// =========================================================================
export const TORRE_1_MONTANA_CONFIG = {
  nombreProyecto: 'Edificio Torre 1 Montana',
  areaOficial: {
    nivel1SueloContrapisoM2: 436.0,
    pisosHabitablesM2: 7980.0, // 19 pisos habitables x 420.0 m² = 7,980.0 m²
    areaTotalReferenciaM2: 8416.0 // 436.0 m² + 7,980.0 m² = 8,416.0 m²
  },
  niveles: {
    subestructura: 'Cimentación, Caissons y Vigas de Amarre (Cota -22.00m a 0.00m)',
    nivel1: 'Nivel 1 Suelo / Contrapiso (436 m²)',
    pisosHabitables: '19 Pisos Habitables (19 pisos x 420 m² = 7,980 m²)',
    totalPisosHabitables: 19
  }
};

// =========================================================================
// 1. RECUADRO DE TENORES GLOBALES POR ÁREA TECHADA OFICIAL (8,416.00 m²)
// =========================================================================
export const ROOF_AREA_TENORS: Record<'subestructura' | 'superestructura' | 'total', RoofAreaTenorMetric> = {
  subestructura: {
    sistema: 'Subestructura',
    areaTechadaM2: 436.0, // Nivel 1 Suelo / Contrapiso de referencia de implantación
    aceroTotalKg: 74570.5,
    aceroTotalTon: 74.57,
    concretoTotalM3: 1410.2,
    tenorAceroKgM2: 171.03, // 74,570.5 / 436
    indiceConcretoM3M2: 3.23, // 1410.2 / 436
    benchmarkNSR10: 'Cimentación profunda a -22m',
    estadoBenchmark: 'conforme',
    descripcion: 'Cimentación profunda a cota -22.00m con 40 caissons, 12 dados y 24 vigas de amarre.'
  },
  superestructura: {
    sistema: 'Superestructura',
    areaTechadaM2: 7980.0, // 19 pisos habitables x 420 m² = 7,980 m²
    aceroTotalKg: 215175.0, // Muros (98,200) + Losas (46,065) + Escaleras (14,800) + Vigas (56,110)
    aceroTotalTon: 215.18,
    concretoTotalM3: 2338.0, // Muros (760) + Losas (1008) + Escaleras (150) + Vigas (420)
    tenorAceroKgM2: 26.96, // 215,175 / 7980
    indiceConcretoM3M2: 0.29, // 2338 / 7980
    benchmarkNSR10: '24.0 - 30.0 kg/m²',
    estadoBenchmark: 'alto_rendimiento',
    descripcion: 'Torre de 19 pisos habitables con muros estructurales, losas macizas optimizadas (2D), vigas y escaleras.'
  },
  total: {
    sistema: 'Conjunto Total',
    areaTechadaM2: 8416.0, // 436 m² (Contrapiso) + 7,980 m² (19 pisos habitables) = 8,416 m² Oficial
    aceroTotalKg: 289745.5, // 74,570.5 + 215,175.0
    aceroTotalTon: 289.75,
    concretoTotalM3: 3748.2, // 1410.2 + 2338.0
    tenorAceroKgM2: 34.43, // 289,745.5 / 8416
    indiceConcretoM3M2: 0.45, // 3748.2 / 8416
    benchmarkNSR10: '30.0 - 38.0 kg/m²',
    estadoBenchmark: 'conforme',
    descripcion: 'Balance integral oficial de Torre 1 Montana: 19 pisos habitables (7.980 m²) + Contrapiso (436 m²) = 8.416 m².'
  }
};

// =========================================================================
// 2. MATRIZ DE ELEMENTOS: ENTREGA 1 (SUBESTRUCTURA & CIMENTACIÓN)
// =========================================================================
export const DELIVERY_1_ELEMENTS: ConstructiveElementRow[] = [
  {
    id: 'E1-PIL-01',
    sistema: 'Subestructura',
    sector: 'F01 (Sector Norte)',
    elemento: '10 Pilas Caissons Cilíndricas Ø1.20m',
    dimensiones: '10 Pilas x Ø1.20m x Profundidad 22.0m',
    concretoM3: 261.3,
    resistenciaFc: '28 MPa Tremie',
    aceroKg: 10870.1,
    calibres: '#8 Long. / #4 Estribos espiral',
    tenorElementoKgM3: 41.6,
    tenorStatus: 'optimo',
    appAutoridad: 'App 2: Vigas y Cimentación',
    planoReferencia: 'EST-CIM-01'
  },
  {
    id: 'E1-PIL-02',
    sistema: 'Subestructura',
    sector: 'F02-F03 (Sector Oriente)',
    elemento: '14 Pilas Caissons Cilíndricas Ø1.20m',
    dimensiones: '14 Pilas x Ø1.20m x Profundidad 22.0m',
    concretoM3: 365.8,
    resistenciaFc: '28 MPa Tremie',
    aceroKg: 15218.2,
    calibres: '#8 Long. / #4 Espiral',
    tenorElementoKgM3: 41.6,
    tenorStatus: 'optimo',
    appAutoridad: 'App 2: Vigas y Cimentación',
    planoReferencia: 'EST-CIM-01'
  },
  {
    id: 'E1-PIL-03',
    sistema: 'Subestructura',
    sector: 'F04-F06 (Sector Sur & Núcleo)',
    elemento: '16 Pilas Caissons Centrales Ø1.20m',
    dimensiones: '16 Pilas x Ø1.20m x Profundidad 22.0m',
    concretoM3: 418.1,
    resistenciaFc: '28 MPa Tremie',
    aceroKg: 17392.2,
    calibres: '#8 Long. / #4 Espiral',
    tenorElementoKgM3: 41.6,
    tenorStatus: 'optimo',
    appAutoridad: 'App 2: Vigas y Cimentación',
    planoReferencia: 'EST-CIM-01'
  },
  {
    id: 'E1-CAB-01',
    sistema: 'Subestructura',
    sector: 'F01 a F04 (Ejes Perimetrales)',
    elemento: '12 Cabezales / Dados de Cimentación',
    dimensiones: '12 Dados 2.40m x 2.40m x H=1.10m',
    concretoM3: 186.4,
    resistenciaFc: '28 MPa Bombeado',
    aceroKg: 14250.0,
    calibres: '#6 Malla inf. / #5 Canastilla en U',
    tenorElementoKgM3: 76.4,
    tenorStatus: 'optimo',
    appAutoridad: 'App 2: Vigas y Cimentación',
    planoReferencia: 'EST-CIM-02'
  },
  {
    id: 'E1-VIG-01',
    sistema: 'Subestructura',
    sector: 'F01 a F08 (Retícula de Amarre)',
    elemento: '24 Vigas de Amarre y Cimentación (VC)',
    dimensiones: 'Longitud total 380m x 0.40m x 0.60m',
    concretoM3: 178.6,
    resistenciaFc: '28 MPa Vigas',
    aceroKg: 16840.0,
    calibres: '#6 y #5 Long. / #3 Estribos a 135°',
    tenorElementoKgM3: 94.3,
    tenorStatus: 'moderado',
    appAutoridad: 'App 2: Vigas y Cimentación',
    planoReferencia: 'EST-CIM-03'
  },
  {
    id: 'E1-ANC-01',
    sistema: 'Subestructura',
    sector: 'F01 a F08 (Perímetro y Arranques)',
    elemento: 'Anillado Perimetral y Arranques de Dovelas (35%)',
    dimensiones: 'Anillado contención y arranques de muros M1-M15',
    concretoM3: 1.68,
    resistenciaFc: '28 MPa',
    aceroKg: 954.12,
    calibres: '#4, #5 en dovelas / #3 anillado',
    tenorElementoKgM3: 567.9,
    tenorStatus: 'moderado',
    appAutoridad: 'App 2: Vigas y Cimentación',
    planoReferencia: 'EST-CIM-ANC'
  }
];

// =========================================================================
// =========================================================================
// 3. MATRIZ DE ELEMENTOS: ENTREGA 2 (SUPERESTRUCTURA - 19 PISOS HABITABLES)
// =========================================================================
export const DELIVERY_2_ELEMENTS: ConstructiveElementRow[] = [
  {
    id: 'E2-MUR-01',
    sistema: 'Superestructura',
    sector: 'FV-1 (Aptos 01-02 / 19 Pisos)',
    elemento: 'Muros M01, M02, M03, M04 (19 Pisos)',
    dimensiones: '4 Muros e=0.15m H=2.80m (Pisos 1-19)',
    concretoM3: 198.5,
    resistenciaFc: '21 MPa Fluido',
    aceroKg: 25840.0,
    calibres: '#4 y #3 Vert./Hor. + Grapas 6mm + Cabezales #5',
    tenorElementoKgM3: 130.2,
    tenorStatus: 'optimo',
    appAutoridad: 'App 1: Muros Estructurales',
    planoReferencia: 'EST-M01 a M04'
  },
  {
    id: 'E2-MUR-02',
    sistema: 'Superestructura',
    sector: 'FV-2 (Aptos 03-04 / 19 Pisos)',
    elemento: 'Muros M05, M06 (19 Pisos)',
    dimensiones: '2 Muros e=0.15m H=2.80m (Pisos 1-19)',
    concretoM3: 172.0,
    resistenciaFc: '21 MPa Fluido',
    aceroKg: 22180.0,
    calibres: '#4 Vertical / #3 Horizontal + Vinchas 6mm',
    tenorElementoKgM3: 129.0,
    tenorStatus: 'optimo',
    appAutoridad: 'App 1: Muros Estructurales',
    planoReferencia: 'EST-M05 a M06'
  },
  {
    id: 'E2-MUR-03',
    sistema: 'Superestructura',
    sector: 'FV-3 (Núcleo Ascensores M07 / 19 Pisos)',
    elemento: 'Muro M07 Núcleo Central Ascensores (19 Pisos)',
    dimensiones: '1 Muro cajón e=0.20m H=2.80m (Pisos 1-19)',
    concretoM3: 188.0,
    resistenciaFc: '28 MPa Bombeado',
    aceroKg: 24960.0,
    calibres: '#5 Confinamiento / Doble parrilla #4 y #3 + Grapas 6mm',
    tenorElementoKgM3: 132.8,
    tenorStatus: 'optimo',
    appAutoridad: 'App 1: Muros Estructurales',
    planoReferencia: 'EST-M07'
  },
  {
    id: 'E2-MUR-04',
    sistema: 'Superestructura',
    sector: 'FV-4 a FV-6 (Aptos 05-08 / 19 Pisos)',
    elemento: 'Muros M08 a M15 (8 Muros / 19 Pisos)',
    dimensiones: '8 Muros (M08-M15) e=0.15m H=2.80m (Total 15 Muros M01-M15)',
    concretoM3: 201.5,
    resistenciaFc: '21 MPa Fluido',
    aceroKg: 25220.0,
    calibres: '#4 y #3 Parrilla barras + Cabezales #5/#4',
    tenorElementoKgM3: 125.2,
    tenorStatus: 'optimo',
    appAutoridad: 'App 1: Muros Estructurales',
    planoReferencia: 'EST-M08 a M15'
  },
  {
    id: 'E2-VIG-01',
    sistema: 'Superestructura',
    sector: 'FV-1 a FV-6 (20 Pisos)',
    elemento: 'Vigas Aéreas de Entrepiso y Corona',
    dimensiones: 'Vigas 0.20m x 0.35m y Dinteles de Vanos',
    concretoM3: 420.0,
    resistenciaFc: '28 MPa Vigas',
    aceroKg: 56110.0,
    calibres: '#5 y #4 Long. / #3 Estribos a 135°',
    tenorElementoKgM3: 133.6,
    tenorStatus: 'moderado',
    appAutoridad: 'App 2: Vigas y Cimentación',
    planoReferencia: 'EST-V01 a V20'
  },
  {
    id: 'E2-LOS-01',
    sistema: 'Superestructura',
    sector: 'FV-1 a FV-6 (20 Losas Macizas)',
    elemento: '20 Losas Macizas de Entrepiso (Área 360m²/p)',
    dimensiones: 'Área 7,200 m² x Espesor e=0.14m (50.4 m³/piso x 20)',
    concretoM3: 1008.0,
    resistenciaFc: '21 MPa Fluido',
    aceroKg: 46065.0,
    calibres: 'Mallas Electrosoldadas D-106 sup. / D-84 inf. + Bastones #3/#4',
    tenorElementoKgM3: 45.7,
    tenorStatus: 'optimo',
    appAutoridad: 'App 3: Optimización 2D & Malla',
    planoReferencia: 'EST-P01 a P20'
  },
  {
    id: 'E2-ESC-01',
    sistema: 'Superestructura',
    sector: 'Núcleo Central (20 Pisos)',
    elemento: 'Escaleras Contra Incendio (Tramos y Descansos)',
    dimensiones: '40 Tramos Inclinados + 40 Descansos',
    concretoM3: 150.0,
    resistenciaFc: '28 MPa Bombeado',
    aceroKg: 14800.0,
    calibres: '#4 Longitudinal / #3 Peldaños y Anclajes',
    tenorElementoKgM3: 98.7,
    tenorStatus: 'optimo',
    appAutoridad: 'App 4: Escaleras Estructurales',
    planoReferencia: 'EST-ESC-01 a ESC-20'
  },
  {
    id: 'E2-ANC-01',
    sistema: 'Superestructura',
    sector: 'FV-1 a FV-4 (Pisos 1-20)',
    elemento: 'Traslapos de Muros y Anclajes Superestructura (65%)',
    dimensiones: 'Traslapos verticales y refuerzos adicionales de nudos',
    concretoM3: 3.12,
    resistenciaFc: '28 MPa / 42 MPa',
    aceroKg: 1771.93,
    calibres: '#4, #3 y varilla 6mm',
    tenorElementoKgM3: 567.9,
    tenorStatus: 'moderado',
    appAutoridad: 'App 1: Muros Estructurales',
    planoReferencia: 'EST-SUP-ANC'
  }
];

// =========================================================================
// 4. MOTOR DE CONCILIACIÓN Y CORROBORACIÓN CRUZADA ENTRE APPS SATÉLITE
// =========================================================================
export const CROSS_APP_RECONCILIATION: CrossAppReconciliationItem[] = [
  {
    id: 'REC-01',
    elemento: 'Muros Estructurales M01 a M15A (20 Pisos)',
    appEspecializada: {
      nombre: 'App 1: Muros Estructurales (20 Niveles)',
      url: 'https://ai.studio/apps/a86132b1-403b-4e44-ab8e-70a7f321a6f9?fullscreenApplet=true',
      valorCanonico: 98200.0,
      unidad: 'kg (98.2 Ton)',
      criterio: 'Despiece paramétrico con continuidad vertical, traslapos por nivel y cabezales.'
    },
    appSecundaria: {
      nombre: 'App 2: Vigas y Cimentación',
      url: 'https://ai.studio/apps/1e49f7db-9fd1-42d5-a061-57c58724dd8f?fullscreenApplet=true',
      valorCalculado: 95840.0,
      unidad: 'kg (95.84 Ton)',
      criterio: 'Estimación lineal simplificada sin discriminar ganchos sísmicos de borde.'
    },
    discrepanciaAbsoluta: -2360.0,
    discrepanciaPorcentual: -2.40,
    estado: 'Conciliado y Rectificado',
    diagnosticoRectificacion: 'La App 2 subestima el refuerzo de borde en cabezales de muros. Se ratifica oficialmente el valor canónico de 98.2 Ton calculado por la App 1 especializada.'
  },
  {
    id: 'REC-02',
    elemento: 'Vigas de Amarre y Cimentación (Subestructura)',
    appEspecializada: {
      nombre: 'App 2: Vigas y Cimentación (Autoridad Subestructura)',
      url: 'https://ai.studio/apps/1e49f7db-9fd1-42d5-a061-57c58724dd8f?fullscreenApplet=true',
      valorCanonico: 16840.0,
      unidad: 'kg (16.84 Ton en 24 Vigas VC)',
      criterio: 'Planillas exactas de figuración DLnet con estribos a 135° para 24 vigas de amarre y cimentación.'
    },
    appSecundaria: {
      nombre: 'App 1: Muros Estructurales',
      url: 'https://ai.studio/apps/a86132b1-403b-4e44-ab8e-70a7f321a6f9?fullscreenApplet=true',
      valorCalculado: 15920.0,
      unidad: 'kg (15.92 Ton)',
      criterio: 'Extracción aproximada de arranques de viga en cimentación sin cartillas de despiece de estribos.'
    },
    discrepanciaAbsoluta: -920.0,
    discrepanciaPorcentual: -5.46,
    estado: 'Conciliado y Rectificado',
    diagnosticoRectificacion: 'La App 2 es la autoridad canónica designada para la Subestructura (Vigas de Cimentación, Caissons y Cabezales). En Superestructura rigen Muros (App 1), Losas (App 3) y Escaleras (App 4).'
  },
  {
    id: 'REC-03',
    elemento: 'Mallas Electrosoldadas D-106 / D-84 (Exclusivo Losas)',
    appEspecializada: {
      nombre: 'App 3: Optimización 2D & Malla Electrosoldada',
      url: 'https://ai.studio/apps/9ad5e69d-bcc5-4911-96ef-e723637fd074?fullscreenApplet=true',
      valorCanonico: 18450.0,
      unidad: 'm² (Desperdicio 1.82%)',
      criterio: 'Algoritmo de nido bidimensional en losas P-01..P-20 con reutilización sistemática de retales utilizables.'
    },
    appSecundaria: {
      nombre: 'App 1: Muros Estructurales',
      url: 'https://ai.studio/apps/a86132b1-403b-4e44-ab8e-70a7f321a6f9?fullscreenApplet=true',
      valorCalculado: 19040.0,
      unidad: 'm² (Desperdicio 3.20%)',
      criterio: 'Área bruta nominal de losas aplicando factor estándar de merma del 3.2% sin nido.'
    },
    discrepanciaAbsoluta: -590.0,
    discrepanciaPorcentual: -3.10,
    estado: 'Conciliado y Rectificado',
    diagnosticoRectificacion: 'El algoritmo de nido 2D de la App 3 optimiza la modulación de mallas D-106/D-84 en losas ahorrando 590 m² y $9.57M COP.'
  },
  {
    id: 'REC-04',
    elemento: 'Escaleras Contra Incendio (20 Pisos)',
    appEspecializada: {
      nombre: 'App 4: Escaleras Estructurales',
      url: 'https://ai.studio/apps/707fd56e-56dc-47ee-9460-5887d5f5ebc8?fullscreenApplet=true',
      valorCanonico: 14800.0,
      unidad: 'kg (14.8 Ton)',
      criterio: 'Despiece detallado de descansos, peldaños (nariz/contrahuella) y anclajes a pantalla.'
    },
    appSecundaria: {
      nombre: 'App 2: Vigas y Cimentación',
      url: 'https://ai.studio/apps/1e49f7db-9fd1-42d5-a061-57c58724dd8f?fullscreenApplet=true',
      valorCalculado: 13200.0,
      unidad: 'kg (13.2 Ton)',
      criterio: 'Aproximación solo con barras longitudinales inclinadas sin refuerzo de peldaños.'
    },
    discrepanciaAbsoluta: +1600.0,
    discrepanciaPorcentual: +12.12,
    estado: 'Conciliado y Rectificado',
    diagnosticoRectificacion: 'La App 2 omitió las horquillas de peldaños y la doble capa en descansos intermedios. Se rectifica oficialmente con los 14.8 Ton de la App 4.'
  }
];

// =========================================================================
// 5. RENDIMIENTOS DE MANO DE OBRA Y EQUIPOS EN HORAS-HOMBRE (HH)
// =========================================================================
export const LABOR_PRODUCTIVITY_DATA: LaborProductivityItem[] = [
  // Subestructura
  {
    id: 'PRD-SUB-01',
    actividad: 'Excavación y Anillado de Pilas Caissons (-22m)',
    sistema: 'Subestructura',
    frenteOElemento: 'F01-F08 (Pilas Ø1.20m)',
    unidad: 'm³',
    cuadrillaTipo: '1 Oficial Pocero + 2 Ayudantes de Malacate',
    tamanoCuadrillaPersonas: 3,
    rendimientoUnitarioHH: 0.65,
    duracionJornadaHoras: 8.0,
    produccionDiariaEsperada: 15.6,
    unidadProduccionDiaria: 'm³/día',
    equipoPrincipal: 'Trípode con Malacate Eléctrico + Bomba Sumergible',
    cuelloDeBotella: 'Nivel freático y retiro de escombros en baldes'
  },
  {
    id: 'PRD-SUB-02',
    actividad: 'Armado y Canastas de Acero DLnet para Pilas',
    sistema: 'Subestructura',
    frenteOElemento: 'F01 (Canastas Long. #8 + Espiral #4)',
    unidad: 'kg',
    cuadrillaTipo: '1 Oficial Fierrero + 1 Ayudante',
    tamanoCuadrillaPersonas: 2,
    rendimientoUnitarioHH: 42.5,
    duracionJornadaHoras: 8.0,
    produccionDiariaEsperada: 680.0,
    unidadProduccionDiaria: 'kg/día',
    equipoPrincipal: 'Plataforma de Armado + Grúa Móvil para Izafe',
    cuelloDeBotella: 'Rigidez de la canasta cilíndrica de 22 metros'
  },
  {
    id: 'PRD-SUB-03',
    actividad: 'Vaciado de Concreto Tremie en Pilas',
    sistema: 'Subestructura',
    frenteOElemento: 'F01-F08 (28 MPa Tremie)',
    unidad: 'm³',
    cuadrillaTipo: '1 Oficial + 3 Ayudantes + Operador Tremie',
    tamanoCuadrillaPersonas: 4,
    rendimientoUnitarioHH: 4.2,
    duracionJornadaHoras: 4.0,
    produccionDiariaEsperada: 67.2,
    unidadProduccionDiaria: 'm³/jornada',
    equipoPrincipal: 'Tubería Tremie 10" + Camión Mixer 7m³',
    cuelloDeBotella: 'Tráfico de mixers y continuidad sin juntas frías'
  },
  // Superestructura
  {
    id: 'PRD-SUP-01',
    actividad: 'Colocación de Acero Figurado en Muros M01-M15A',
    sistema: 'Superestructura',
    frenteOElemento: 'FV-1 a FV-6 (Frentes Diarios)',
    unidad: 'kg',
    cuadrillaTipo: '2 Oficiales Fierreros + 2 Ayudantes',
    tamanoCuadrillaPersonas: 4,
    rendimientoUnitarioHH: 38.0,
    duracionJornadaHoras: 8.0,
    produccionDiariaEsperada: 1216.0,
    unidadProduccionDiaria: 'kg/día',
    equipoPrincipal: 'Grúa Torre para Descargue + Amarradoras Neumáticas',
    cuelloDeBotella: 'Densidad de estribos en cabezales de confinamiento'
  },
  {
    id: 'PRD-SUP-02',
    actividad: 'Encofrado y Desencofrado Formaleta de Aluminio',
    sistema: 'Superestructura',
    frenteOElemento: 'FV-1 a FV-6 (Paneles H=2.80m Forsa/Alsina)',
    unidad: 'm²',
    cuadrillaTipo: '4 Encofradores + 2 Ayudantes de Limpieza',
    tamanoCuadrillaPersonas: 6,
    rendimientoUnitarioHH: 3.15,
    duracionJornadaHoras: 7.5,
    produccionDiariaEsperada: 141.75,
    unidadProduccionDiaria: 'm²/día (Rotación 400m²/ciclo)',
    equipoPrincipal: 'Juego de Formaleta de Aluminio + Desmoldante',
    cuelloDeBotella: 'Alineación y plomada de corbatas de 15cm'
  },
  {
    id: 'PRD-SUP-03',
    actividad: 'Vaciado de Concreto Fluido con Bomba Telescópica 36m',
    sistema: 'Superestructura',
    frenteOElemento: 'FV-1 a FV-6 (38 a 42 m³/día)',
    unidad: 'm³',
    cuadrillaTipo: '1 Oficial Vaciador + 4 Ayudantes + 1 Operador Bomba',
    tamanoCuadrillaPersonas: 6,
    rendimientoUnitarioHH: 6.8,
    duracionJornadaHoras: 5.5,
    produccionDiariaEsperada: 224.4,
    unidadProduccionDiaria: 'm³/jornada (Capacidad máx.)',
    equipoPrincipal: 'Autobomba Telescópica 36m + 2 Vibradores Alta Frecuencia',
    cuelloDeBotella: 'Velocidad de colocación y control de presiones'
  },
  {
    id: 'PRD-SUP-04',
    actividad: 'Armado de Acero en Escaleras Estructurales',
    sistema: 'Superestructura',
    frenteOElemento: 'Tramos Inclinados y Descansos (20 Pisos)',
    unidad: 'kg',
    cuadrillaTipo: '1 Oficial Fierrero + 1 Ayudante',
    tamanoCuadrillaPersonas: 2,
    rendimientoUnitarioHH: 22.0,
    duracionJornadaHoras: 8.0,
    produccionDiariaEsperada: 352.0,
    unidadProduccionDiaria: 'kg/día',
    equipoPrincipal: 'Dobladoras Manuales + Plantillas de Peldaños',
    cuelloDeBotella: 'Espacio reducido en caja de escaleras'
  }
];

// =========================================================================
// 6. FICHAS TÉCNICAS DISCRIMINADAS POR ELEMENTO (ACERO + CONCRETO + TENOR + RENDIMIENTOS)
// =========================================================================
export interface ElementDetailCard {
  id: string;
  key: string;
  nombre: string;
  subtitulo: string;
  sistema: 'Subestructura' | 'Superestructura';
  sector: string;
  geometriaResumen: string;
  concretoM3: number;
  resistenciaFc: string;
  desperdicioConcretoPorc: number;
  mixersEstimados: number;
  aceroKg: number;
  aceroTon: number;
  calibresPrincipales: string[];
  tenorElementoKgM3: number;
  benchmarkTenorKgM3: string;
  estadoTenor: 'optimo' | 'moderado' | 'alto' | 'alerta';
  costoEstimadoCOP: {
    aceroCOP: number;
    concretoCOP: number;
    totalCOP: number;
  };
  rendimientos: {
    actividad: string;
    unidad: string;
    cuadrilla: string;
    rendimientoHH: number;
    duracionJornadaHoras: number;
    produccionDiaria: string;
    equipoCritico: string;
    cuelloDeBotella: string;
  }[];
  appAutoridad: {
    nombre: string;
    url: string;
    tag: string;
    rol: string;
  };
  planoReferencia: string;
  observacionTecnica: string;
}

export const SUBSTRUCTURE_ELEMENT_DETAILS: ElementDetailCard[] = [
  {
    id: 'SUB-ELEM-PILAS',
    key: 'pilas',
    nombre: 'Pilas Caissons de Cimentación Profunda',
    subtitulo: '40 Pilas excavadas y anilladas a cota -22.00m',
    sistema: 'Subestructura',
    sector: 'Sectores F01 a F08 (Malla Perimetral y Central)',
    geometriaResumen: '40 Pilas cilíndricas Ø 1.20m x Profundidad 22.00m',
    concretoM3: 1045.2,
    resistenciaFc: '28 MPa Tremie (Asentamiento 8-9 pulg)',
    desperdicioConcretoPorc: 5,
    mixersEstimados: 150,
    aceroKg: 43480.5,
    aceroTon: 43.48,
    calibresPrincipales: ['#8 Longitudinal', '#4 Espiral confinamiento'],
    tenorElementoKgM3: 41.6,
    benchmarkTenorKgM3: '38.0 - 45.0 kg/m³ (NSR-10 Cimentación Profunda)',
    estadoTenor: 'optimo',
    costoEstimadoCOP: {
      aceroCOP: 43480.5 * 5200,
      concretoCOP: 1045.2 * 585000,
      totalCOP: (43480.5 * 5200) + (1045.2 * 585000)
    },
    rendimientos: [
      {
        actividad: 'Excavación manual y anillado de fuste Ø1.20m',
        unidad: 'm³',
        cuadrilla: '1 Oficial Pocero + 2 Ayudantes',
        rendimientoHH: 0.65,
        duracionJornadaHoras: 8.0,
        produccionDiaria: '15.6 m³/día',
        equipoCritico: 'Trípode con Malacate Eléctrico + Bomba Sumergible',
        cuelloDeBotella: 'Control de nivel freático y retiro de baldes'
      },
      {
        actividad: 'Armado de canastas DLnet (#8 long. + #4 espiral)',
        unidad: 'kg',
        cuadrilla: '1 Oficial Fierrero + 1 Ayudante',
        rendimientoHH: 42.5,
        duracionJornadaHoras: 8.0,
        produccionDiaria: '680 kg/día',
        equipoCritico: 'Plataforma de figuración + Grúa Móvil para izaje',
        cuelloDeBotella: 'Rigidez torsional de la canasta de 22 metros'
      },
      {
        actividad: 'Vaciado continuo de concreto Tremie',
        unidad: 'm³',
        cuadrilla: '1 Oficial + 3 Ayudantes + Operador',
        rendimientoHH: 4.2,
        duracionJornadaHoras: 4.0,
        produccionDiaria: '67.2 m³/jornada',
        equipoCritico: 'Tubería Tremie 10" + Camión Mixer 7m³',
        cuelloDeBotella: 'Continuidad de suministro sin juntas frías'
      }
    ],
    appAutoridad: {
      nombre: 'App 2: Vigas, Pilas y Cimentación',
      url: 'https://ai.studio/apps/1e49f7db-9fd1-42d5-a061-57c58724dd8f?fullscreenApplet=true',
      tag: 'App 2',
      rol: 'Autoridad Canónica de Cimentación Profunda'
    },
    planoReferencia: 'EST-CIM-01',
    observacionTecnica: '40 pilotes excavados a cielo abierto. Las canastas de acero se empalman con traslapo soldado según NSR-10 C.21.'
  },
  {
    id: 'SUB-ELEM-VIGAS',
    key: 'vigas_cimentacion',
    nombre: 'Vigas de Amarre y Cimentación (VC)',
    subtitulo: '24 Vigas de amarre sismorresistente entre cabezales y dados',
    sistema: 'Subestructura',
    sector: 'Sectores F01 a F08 (Retícula Ortogonal)',
    geometriaResumen: '24 Vigas 0.40m x 0.60m x Longitud total 380m',
    concretoM3: 178.6,
    resistenciaFc: '28 MPa Vigas (Bombeado)',
    desperdicioConcretoPorc: 4,
    mixersEstimados: 26,
    aceroKg: 16840.0,
    aceroTon: 16.84,
    calibresPrincipales: ['#6 Superior/Inferior', '#5 Intermedio', '#3 Estribos cerrados a 135°'],
    tenorElementoKgM3: 94.3,
    benchmarkTenorKgM3: '85.0 - 105.0 kg/m³ (NSR-10 Vigas de Enlace)',
    estadoTenor: 'optimo',
    costoEstimadoCOP: {
      aceroCOP: 16840.0 * 5200,
      concretoCOP: 178.6 * 585000,
      totalCOP: (16840.0 * 5200) + (178.6 * 585000)
    },
    rendimientos: [
      {
        actividad: 'Encofrado de costados con formaleta modular',
        unidad: 'm²',
        cuadrilla: '1 Oficial Carpintero + 1 Ayudante',
        rendimientoHH: 1.85,
        duracionJornadaHoras: 8.0,
        produccionDiaria: '29.6 m²/día',
        equipoCritico: 'Tableros de Madera Fenólica / Metal',
        cuelloDeBotella: 'Apuntalamiento y zanjas de cimentación'
      },
      {
        actividad: 'Armado de acero longitudinal y estribos en viga',
        unidad: 'kg',
        cuadrilla: '2 Oficiales Fierreros + 1 Ayudante',
        rendimientoHH: 34.0,
        duracionJornadaHoras: 8.0,
        produccionDiaria: '816 kg/día',
        equipoCritico: 'Bancos de figuración y amarradoras',
        cuelloDeBotella: 'Nudos de confinamiento con dados'
      },
      {
        actividad: 'Vaciado directo con canaleta y vibrado',
        unidad: 'm³',
        cuadrilla: '1 Oficial + 3 Ayudantes',
        rendimientoHH: 5.5,
        duracionJornadaHoras: 8.0,
        produccionDiaria: '44.0 m³/día',
        equipoCritico: 'Vibradores de inmersión 2 pulg',
        cuelloDeBotella: 'Accesibilidad perimetral del mixer'
      }
    ],
    appAutoridad: {
      nombre: 'App 2: Vigas y Planillas de Figuración',
      url: 'https://ai.studio/apps/1e49f7db-9fd1-42d5-a061-57c58724dd8f?fullscreenApplet=true',
      tag: 'App 2',
      rol: 'Planillas exactas DLnet con estribos a 135°'
    },
    planoReferencia: 'EST-CIM-03',
    observacionTecnica: 'Vigas de enlace que garantizan comportamiento como diafragma rígido a nivel de cimentación.'
  },
  {
    id: 'SUB-ELEM-CABEZALES',
    key: 'cabezales',
    nombre: 'Cabezales y Dados de Cimentación (CAB)',
    subtitulo: '12 Cabezales masivos sobre grupos de caissons',
    sistema: 'Subestructura',
    sector: 'Sectores F01 a F04 (Puntos de Concentración de Carga)',
    geometriaResumen: '12 Dados prismáticos 2.40m x 2.40m x H=1.10m',
    concretoM3: 186.4,
    resistenciaFc: '28 MPa Bombeado',
    desperdicioConcretoPorc: 4,
    mixersEstimados: 27,
    aceroKg: 14250.0,
    aceroTon: 14.25,
    calibresPrincipales: ['#6 Malla inferior ortogonal', '#5 Canastilla perimetral en U'],
    tenorElementoKgM3: 76.4,
    benchmarkTenorKgM3: '70.0 - 85.0 kg/m³ (NSR-10 Dados Masivos)',
    estadoTenor: 'optimo',
    costoEstimadoCOP: {
      aceroCOP: 14250.0 * 5200,
      concretoCOP: 186.4 * 585000,
      totalCOP: (14250.0 * 5200) + (186.4 * 585000)
    },
    rendimientos: [
      {
        actividad: 'Armado de canastillas en U y parrillas dobles',
        unidad: 'kg',
        cuadrilla: '1 Oficial Fierrero + 1 Ayudante',
        rendimientoHH: 38.5,
        duracionJornadaHoras: 8.0,
        produccionDiaria: '616 kg/día',
        equipoCritico: 'Grúa torre para descarga de paquetes',
        cuelloDeBotella: 'Peso de barras #6 y anclaje con fuste'
      },
      {
        actividad: 'Vaciado masivo con bomba y control de calor de hidratación',
        unidad: 'm³',
        cuadrilla: '1 Oficial + 4 Ayudantes',
        rendimientoHH: 6.2,
        duracionJornadaHoras: 6.0,
        produccionDiaria: '186.4 m³/jornada',
        equipoCritico: 'Bomba telescópica 36m + Curador térmico',
        cuelloDeBotella: 'Control térmico para evitar fisuración'
      }
    ],
    appAutoridad: {
      nombre: 'App 2: Vigas y Cimentación',
      url: 'https://ai.studio/apps/1e49f7db-9fd1-42d5-a061-57c58724dd8f?fullscreenApplet=true',
      tag: 'App 2',
      rol: 'Cálculo de Canastillas y Zapatas de Amarre'
    },
    planoReferencia: 'EST-CIM-02',
    observacionTecnica: 'Transfieren la carga axial de las pantallas de muros a las pilas profundas.'
  },
];

export const SUPERSTRUCTURE_ELEMENT_DETAILS: ElementDetailCard[] = [
  {
    id: 'SUP-ELEM-MUROS',
    key: 'muros',
    nombre: 'Muros Estructurales Vaciados M01 a M15A (20 Pisos)',
    subtitulo: 'Pantallas estructurales monolíticas de concreto reforzado',
    sistema: 'Superestructura',
    sector: 'Frentes FV-1 a FV-6 (Pisos 1 al 20)',
    geometriaResumen: 'Muros e=0.15m y e=0.20m (núcleo) H=2.80m Longitud 218m/piso',
    concretoM3: 760.0,
    resistenciaFc: '21 MPa Fluido (Asentamiento 7-8 pulg)',
    desperdicioConcretoPorc: 3,
    mixersEstimados: 110,
    aceroKg: 98200.0,
    aceroTon: 98.20,
    calibresPrincipales: ['#4 Vertical', '#3 Horizontal', 'Grapas 6mm', '#5 en Cabezales'],
    tenorElementoKgM3: 129.2,
    benchmarkTenorKgM3: '115.0 - 140.0 kg/m³ (NSR-10 Muros Industrializados DMO/DES)',
    estadoTenor: 'optimo',
    costoEstimadoCOP: {
      aceroCOP: 98200.0 * 5200,
      concretoCOP: 760.0 * 585000,
      totalCOP: (98200.0 * 5200) + (760.0 * 585000)
    },
    rendimientos: [
      {
        actividad: 'Armado, plomada y amarre de parrillas en barras y cabezales',
        unidad: 'kg',
        cuadrilla: '2 Oficiales Fierreros + 2 Ayudantes',
        rendimientoHH: 38.0,
        duracionJornadaHoras: 8.0,
        produccionDiaria: '1,216 kg/día',
        equipoCritico: 'Grúa torre para descarga de paquetes + Amarradoras',
        cuelloDeBotella: 'Densidad de estribos en cabezales de muros de borde'
      },
      {
        actividad: 'Encofrado formaleta de aluminio manoportable Forsa/Alsina',
        unidad: 'm²',
        cuadrilla: '4 Encofradores + 2 Ayudantes',
        rendimientoHH: 3.15,
        duracionJornadaHoras: 7.5,
        produccionDiaria: '141.75 m²/cuadrilla (Rotación 400 m²/día total)',
        equipoCritico: 'Juego de paneles de aluminio H=2.80m',
        cuelloDeBotella: 'Alineación de corbatas y colocación de desmoldante'
      },
      {
        actividad: 'Vaciado de concreto fluido con bomba telescópica 36m',
        unidad: 'm³',
        cuadrilla: '1 Oficial + 4 Ayudantes + Operador',
        rendimientoHH: 6.8,
        duracionJornadaHoras: 5.5,
        produccionDiaria: '38 a 42 m³/jornada (Frente diario de 2 aptos)',
        equipoCritico: 'Autobomba 36m + 2 Vibradores de alta frecuencia',
        cuelloDeBotella: 'Control de presión sobre la formaleta (máx 60 kN/m²)'
      }
    ],
    appAutoridad: {
      nombre: 'App 1: Muros Estructurales (20 Niveles)',
      url: 'https://ai.studio/apps/a86132b1-403b-4e44-ab8e-70a7f321a6f9?fullscreenApplet=true',
      tag: 'App 1',
      rol: 'Autoridad Canónica de Despiece de Muros'
    },
    planoReferencia: 'EST-M01 a EST-M15A',
    observacionTecnica: 'Elemento principal de resistencia sismo-resistente en sistema de muros de carga.'
  },
  {
    id: 'SUP-ELEM-VIGAS',
    key: 'vigas_aereas',
    nombre: 'Vigas Aéreas de Entrepiso y Corona (20 Pisos)',
    subtitulo: 'Vigas de confinamiento, dinteles de puertas y corona superior',
    sistema: 'Superestructura',
    sector: 'Frentes FV-1 a FV-6 (Pisos 1 al 20)',
    geometriaResumen: 'Vigas 0.20m x 0.35m y Dinteles 0.15m x 0.30m',
    concretoM3: 420.0,
    resistenciaFc: '28 MPa Vigas (Bombeado)',
    desperdicioConcretoPorc: 4,
    mixersEstimados: 60,
    aceroKg: 56110.0,
    aceroTon: 56.11,
    calibresPrincipales: ['#5 y #4 Longitudinal', '#3 Estribos cerrados sísmicos a 135°'],
    tenorElementoKgM3: 133.6,
    benchmarkTenorKgM3: '120.0 - 145.0 kg/m³ (NSR-10 Vigas DMO)',
    estadoTenor: 'optimo',
    costoEstimadoCOP: {
      aceroCOP: 56110.0 * 5200,
      concretoCOP: 420.0 * 585000,
      totalCOP: (56110.0 * 5200) + (420.0 * 585000)
    },
    rendimientos: [
      {
        actividad: 'Armado de canastas longitudinales y estribos de confinamiento',
        unidad: 'kg',
        cuadrilla: '2 Oficiales Fierreros + 1 Ayudante',
        rendimientoHH: 35.5,
        duracionJornadaHoras: 8.0,
        produccionDiaria: '852 kg/día',
        equipoCritico: 'Grúa torre para izaje de vigas armadas',
        cuelloDeBotella: 'Intersección con armadura vertical de muros'
      },
      {
        actividad: 'Encofrado de fondo y costados con apeos metálicos',
        unidad: 'm²',
        cuadrilla: '1 Oficial Carpintero + 1 Ayudante',
        rendimientoHH: 2.4,
        duracionJornadaHoras: 8.0,
        produccionDiaria: '38.4 m²/día',
        equipoCritico: 'Puntales telescópicos y vigas H20',
        cuelloDeBotella: 'Nivelación de contraflechas'
      }
    ],
    appAutoridad: {
      nombre: 'App 2: Vigas y Planillas de Figuración',
      url: 'https://ai.studio/apps/1e49f7db-9fd1-42d5-a061-57c58724dd8f?fullscreenApplet=true',
      tag: 'App 2',
      rol: 'Autoridad Canónica de Vigas y Cartillas DLnet'
    },
    planoReferencia: 'EST-V01 a EST-V20',
    observacionTecnica: 'Cálculo rectificado canónico: 56.11 Ton de acero (resuelve discrepancia con App 1).'
  },
  {
    id: 'SUP-ELEM-LOSAS',
    key: 'losas',
    nombre: 'Losas Macizas de Entrepiso (20 Pisos)',
    subtitulo: '20 Diafragmas rígidos horizontales e=0.14m (360 m²/piso)',
    sistema: 'Superestructura',
    sector: 'Frentes FV-1 a FV-6 (Pisos 1 al 20)',
    geometriaResumen: 'Área total techada 7,200 m² x Espesor 0.14m (50.4 m³/piso x 20)',
    concretoM3: 1008.0,
    resistenciaFc: '21 MPa Fluido',
    desperdicioConcretoPorc: 3,
    mixersEstimados: 144,
    aceroKg: 46065.0,
    aceroTon: 46.07,
    calibresPrincipales: ['Mallas Electrosoldadas D-106 sup. / D-84 inf.', '#3 / #4 Bastones negativos'],
    tenorElementoKgM3: 45.7,
    benchmarkTenorKgM3: '40.0 - 55.0 kg/m³ (NSR-10 Losas Macizas)',
    estadoTenor: 'optimo',
    costoEstimadoCOP: {
      aceroCOP: 46065.0 * 5200,
      concretoCOP: 1008.0 * 585000,
      totalCOP: (46065.0 * 5200) + (1008.0 * 585000)
    },
    rendimientos: [
      {
        actividad: 'Tendido de mallas D-106/D-84 y bastones de momento negativo',
        unidad: 'kg',
        cuadrilla: '2 Oficiales + 2 Ayudantes',
        rendimientoHH: 48.0,
        duracionJornadaHoras: 8.0,
        produccionDiaria: '1,536 kg/día',
        equipoCritico: 'Separadores de losa tipo torre 25mm',
        cuelloDeBotella: 'Pases de tuberías eléctricas e hidrosanitarias'
      },
      {
        actividad: 'Vaciado simultáneo losa-muro con bomba telescópica',
        unidad: 'm³',
        cuadrilla: '1 Oficial + 4 Ayudantes',
        rendimientoHH: 7.2,
        duracionJornadaHoras: 5.5,
        produccionDiaria: '198 m³/jornada',
        equipoCritico: 'Reglas de aluminio y helicópteros de acabado',
        cuelloDeBotella: 'Acabado superficial antes de fraguado inicial'
      }
    ],
    appAutoridad: {
      nombre: 'App 3: Optimización 2D & Malla Electrosoldada',
      url: 'https://ai.studio/apps/9ad5e69d-bcc5-4911-96ef-e723637fd074?fullscreenApplet=true',
      tag: 'App 3',
      rol: 'Nesting 2D con Merma Controlada al 1.82%'
    },
    planoReferencia: 'EST-P01 a EST-P20',
    observacionTecnica: 'La optimización 2D de la App 3 ahorra 590 m² de malla en las 20 plantas.'
  },
  {
    id: 'SUP-ELEM-ESCALERAS',
    key: 'escaleras',
    nombre: 'Escaleras Estructurales (20 Pisos)',
    subtitulo: '40 Tramos inclinados, 40 descansos y 360 peldaños monolíticos',
    sistema: 'Superestructura',
    sector: 'Núcleo Central de Evacuación (Pisos 1 al 20)',
    geometriaResumen: 'Tramos inclinados garganta e=0.15m + Descansos e=0.15m',
    concretoM3: 150.0,
    resistenciaFc: '28 MPa Bombeado',
    desperdicioConcretoPorc: 4,
    mixersEstimados: 22,
    aceroKg: 14800.0,
    aceroTon: 14.80,
    calibresPrincipales: ['#4 Longitudinal rampa', '#3 Transversal peldaños y horquillas'],
    tenorElementoKgM3: 98.7,
    benchmarkTenorKgM3: '90.0 - 110.0 kg/m³ (NSR-10 Escaleras Sísmicas)',
    estadoTenor: 'optimo',
    costoEstimadoCOP: {
      aceroCOP: 14800.0 * 5200,
      concretoCOP: 150.0 * 585000,
      totalCOP: (14800.0 * 5200) + (150.0 * 585000)
    },
    rendimientos: [
      {
        actividad: 'Armado de acero longitudinal, transversal y horquillas de peldaños',
        unidad: 'kg',
        cuadrilla: '1 Oficial Fierrero + 1 Ayudante',
        rendimientoHH: 22.0,
        duracionJornadaHoras: 8.0,
        produccionDiaria: '352 kg/día',
        equipoCritico: 'Dobladoras manuales + Plantillas de peldaños',
        cuelloDeBotella: 'Espacio reducido dentro de la caja de escaleras'
      },
      {
        actividad: 'Encofrado de rampa inferior y contrahuellas con madera/aluminio',
        unidad: 'm²',
        cuadrilla: '1 Oficial Encofrador + 1 Ayudante',
        rendimientoHH: 1.6,
        duracionJornadaHoras: 8.0,
        produccionDiaria: '25.6 m²/día',
        equipoCritico: 'Puntales telescópicos y moldes de contrahuella',
        cuelloDeBotella: 'Plomada y altura uniforme de huellas/contrahuellas'
      },
      {
        actividad: 'Vaciado y afinado de peldaños con concreto de consistencia plástica',
        unidad: 'm³',
        cuadrilla: '1 Oficial + 2 Ayudantes',
        rendimientoHH: 4.5,
        duracionJornadaHoras: 4.0,
        produccionDiaria: '18.0 m³/jornada',
        equipoCritico: 'Vibradores de aguja 1 pulg + Llanas metálicas',
        cuelloDeBotella: 'Escurrimiento del concreto en pendiente inclinada'
      }
    ],
    appAutoridad: {
      nombre: 'App 4: Escaleras Estructurales',
      url: 'https://ai.studio/apps/707fd56e-56dc-47ee-9460-5887d5f5ebc8?fullscreenApplet=true',
      tag: 'App 4',
      rol: 'Autoridad Canónica de Despiece de Escaleras'
    },
    planoReferencia: 'EST-ESC-01 a EST-ESC-20',
    observacionTecnica: 'Cálculo rectificado: 14.8 Ton de acero (la App 2 estimaba 13.2 Ton omitiendo horquillas de peldaños).'
  },
  {
    id: 'SUP-ELEM-FORMALETA',
    key: 'formaleta',
    nombre: 'Formaleta y Encofrados de Aluminio Forsa/Alsina',
    subtitulo: 'Sistema industrializado manoportable de muros y losa simultánea',
    sistema: 'Superestructura',
    sector: 'Frentes FV-1 a FV-6 (Rotación Diaria)',
    geometriaResumen: 'Área total de contacto en 20 pisos: 18,450 m²',
    concretoM3: 0, // Elemento de soporte/encofrado
    resistenciaFc: 'N/A (Equipo de Encofrado)',
    desperdicioConcretoPorc: 0,
    mixersEstimados: 0,
    aceroKg: 0,
    aceroTon: 0,
    calibresPrincipales: ['Paneles de Aluminio H=2.80m', 'Corbatas de 15cm', 'Pines y Cuñas'],
    tenorElementoKgM3: 0,
    benchmarkTenorKgM3: '380 - 420 m²/día por ciclo de planta',
    estadoTenor: 'optimo',
    costoEstimadoCOP: {
      aceroCOP: 0,
      concretoCOP: 0,
      totalCOP: 18450 * 45000 // Costo estimado de alquiler y mantenimiento
    },
    rendimientos: [
      {
        actividad: 'Desencofrado, limpieza y aplicación de desmoldante',
        unidad: 'm²',
        cuadrilla: '2 Operarios de limpieza + 2 Ayudantes',
        rendimientoHH: 4.5,
        duracionJornadaHoras: 4.0,
        produccionDiaria: '200 m²/media jornada',
        equipoCritico: 'Espátulas de bronce + Desmoldante biodegradable',
        cuelloDeBotella: 'Adherencia de lechadas de concreto'
      },
      {
        actividad: 'Armado y nivelación de paneles verticales de muro',
        unidad: 'm²',
        cuadrilla: '4 Encofradores + 2 Ayudantes',
        rendimientoHH: 3.15,
        duracionJornadaHoras: 7.5,
        produccionDiaria: '400 m²/día (Ciclo Completo)',
        equipoCritico: 'Alineadores metálicos y plomadas láser',
        cuelloDeBotella: 'Ajuste de pasadores y esquineros'
      }
    ],
    appAutoridad: {
      nombre: 'Módulo de Formaleta y Encofrados',
      url: 'https://ai.studio/apps/2a217500-5c47-4e5a-8280-1382ebea02ff',
      tag: 'Formaleta',
      rol: 'Control de Rotación y Frentes de Vaciado'
    },
    planoReferencia: 'FOR-P01 a FOR-P06',
    observacionTecnica: 'Rotación diaria garantizada: 1 frente de 2 apartamentos por día (6 días por piso).'
  }
];

// =========================================================================
// 7. MÓDULO 2B: SECTORIZACIÓN Y PROGRAMA SEMANAL DE PRODUCCIÓN
// =========================================================================
export interface SectorHierarchyItem {
  id: string;
  sistema: 'Subestructura' | 'Superestructura';
  codigoSector: string;
  nombreSector: string;
  ubicacionEjes: string;
  elementosIncluidos: string[];
  concretoTotalM3: number;
  aceroTotalKg: number;
}

export interface WeeklyScheduleItem {
  id: string;
  dia: string;
  sistema: 'Subestructura' | 'Superestructura';
  sector: string;
  actividad: string;
  cantidadProgramada: number;
  unidadMedida: string;
  cuadrillaAsignada: string;
  horasHombreHH: number;
  equipoPrincipal: string;
  estado: 'Programado' | 'En Ejecución' | 'Completado';
}

export const SECTOR_HIERARCHY_DATA: SectorHierarchyItem[] = [
  {
    id: 'SEC-SUB-01',
    sistema: 'Subestructura',
    codigoSector: 'F01',
    nombreSector: 'Sector Norte - Cimentación Profunda',
    ubicacionEjes: 'Ejes A-C / 1-4',
    elementosIncluidos: ['10 Pilas Caissons Ø1.20m', '3 Cabezales', '6 Vigas de Amarre VC'],
    concretoTotalM3: 352.5,
    aceroTotalKg: 21450.0
  },
  {
    id: 'SEC-SUB-02',
    sistema: 'Subestructura',
    codigoSector: 'F02-F03',
    nombreSector: 'Sector Oriente - Cimentación',
    ubicacionEjes: 'Ejes C-E / 4-8',
    elementosIncluidos: ['14 Pilas Caissons Ø1.20m', '4 Cabezales', '8 Vigas de Amarre VC'],
    concretoTotalM3: 485.2,
    aceroTotalKg: 28920.0
  },
  {
    id: 'SEC-SUB-03',
    sistema: 'Subestructura',
    codigoSector: 'F04-F08',
    nombreSector: 'Sector Sur & Núcleo Central',
    ubicacionEjes: 'Ejes E-G / 8-12',
    elementosIncluidos: ['16 Pilas Caissons Ø1.20m', '5 Cabezales', '10 Vigas de Amarre VC'],
    concretoTotalM3: 572.5,
    aceroTotalKg: 34200.5
  },
  {
    id: 'SEC-SUP-01',
    sistema: 'Superestructura',
    codigoSector: 'FV-1',
    nombreSector: 'Frente 1 - Apartamentos 01-02 (Pisos 1-20)',
    ubicacionEjes: 'Ejes A-B / 1-4',
    elementosIncluidos: ['Muros M01-M04', 'Losas Macizas', 'Vigas Aéreas'],
    concretoTotalM3: 318.0,
    aceroTotalKg: 31200.0
  },
  {
    id: 'SEC-SUP-02',
    sistema: 'Superestructura',
    codigoSector: 'FV-2',
    nombreSector: 'Frente 2 - Apartamentos 03-04 (Pisos 1-20)',
    ubicacionEjes: 'Ejes B-C / 4-8',
    elementosIncluidos: ['Muros M05-M06', 'Losas Macizas', 'Vigas Aéreas'],
    concretoTotalM3: 294.0,
    aceroTotalKg: 28900.0
  },
  {
    id: 'SEC-SUP-03',
    sistema: 'Superestructura',
    codigoSector: 'FV-3',
    nombreSector: 'Frente 3 - Núcleo de Ascensores & Escaleras',
    ubicacionEjes: 'Ejes C-D / Núcleo Central',
    elementosIncluidos: ['Muros M07 Núcleo', 'Escaleras Contra Incendio', 'Losas Núcleo'],
    concretoTotalM3: 458.0,
    aceroTotalKg: 49800.0
  },
  {
    id: 'SEC-SUP-04',
    sistema: 'Superestructura',
    codigoSector: 'FV-4_6',
    nombreSector: 'Frentes 4 a 6 - Apartamentos 07-12 (Pisos 1-20)',
    ubicacionEjes: 'Ejes D-G / 8-12',
    elementosIncluidos: ['Muros M08-M15A', 'Losas Macizas', 'Vigas de Corona'],
    concretoTotalM3: 848.0,
    aceroTotalKg: 79165.0
  }
];

export const WEEKLY_PRODUCTION_SCHEDULE: WeeklyScheduleItem[] = [
  {
    id: 'SCH-01',
    dia: 'Lunes',
    sistema: 'Subestructura',
    sector: 'Sector F01 (Norte)',
    actividad: 'Vaciado de Concreto Tremie en Pilas Caissons (Ø1.20m)',
    cantidadProgramada: 125.0,
    unidadMedida: 'm³',
    cuadrillaAsignada: 'Cuadrilla Cimentación #1 (4 personas)',
    horasHombreHH: 32.0,
    equipoPrincipal: 'Bomba de Concreto + Mixer 7m³',
    estado: 'Completado'
  },
  {
    id: 'SCH-02',
    dia: 'Martes',
    sistema: 'Subestructura',
    sector: 'Sector F02-F03 (Oriente)',
    actividad: 'Armado de acero y encofrado en Vigas de Cimentación (VC)',
    cantidadProgramada: 42.0,
    unidadMedida: 'm³',
    cuadrillaAsignada: 'Cuadrilla Fierreros & Carpinteros #2 (6 personas)',
    horasHombreHH: 48.0,
    equipoPrincipal: 'Grúa Móvil + Dobladoras',
    estado: 'Completado'
  },
  {
    id: 'SCH-03',
    dia: 'Miércoles',
    sistema: 'Superestructura',
    sector: 'Frente FV-1 (Niveles 5-6)',
    actividad: 'Armado de Muros Estructurales M01 a M04',
    cantidadProgramada: 38.0,
    unidadMedida: 'm³',
    cuadrillaAsignada: 'Cuadrilla Industrializada #1 (6 personas)',
    horasHombreHH: 45.0,
    equipoPrincipal: 'Grúa Torre + Formaleta Aluminio',
    estado: 'En Ejecución'
  },
  {
    id: 'SCH-04',
    dia: 'Jueves',
    sistema: 'Superestructura',
    sector: 'Frente FV-2 (Niveles 5-6)',
    actividad: 'Tendido de Mallas D-106/D-84 y Vaciado de Losa de Entrepiso',
    cantidadProgramada: 50.4,
    unidadMedida: 'm³',
    cuadrillaAsignada: 'Cuadrilla Vaciado Losas #3 (8 personas)',
    horasHombreHH: 56.0,
    equipoPrincipal: 'Autobomba Telescópica 36m + Helicóptero',
    estado: 'Programado'
  },
  {
    id: 'SCH-05',
    dia: 'Viernes',
    sistema: 'Superestructura',
    sector: 'Frente FV-3 (Núcleo Central)',
    actividad: 'Desencofrado y rotación de formaleta en muros de núcleo',
    cantidadProgramada: 400.0,
    unidadMedida: 'm²',
    cuadrillaAsignada: 'Cuadrilla Formaleta #4 (6 personas)',
    horasHombreHH: 42.0,
    equipoPrincipal: 'Paneles Aluminio + Desmoldante',
    estado: 'Programado'
  },
  {
    id: 'SCH-06',
    dia: 'Sábado',
    sistema: 'Superestructura',
    sector: 'Núcleo Central de Escaleras',
    actividad: 'Armado de Acero y Vaciado de Escaleras Contra Incendio',
    cantidadProgramada: 7.5,
    unidadMedida: 'm³',
    cuadrillaAsignada: 'Cuadrilla Especializada Escaleras #5 (4 personas)',
    horasHombreHH: 32.0,
    equipoPrincipal: 'Grúa Torre + Plantillas de Peldaños',
    estado: 'Programado'
  }
];
