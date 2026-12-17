/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// =========================================================================
// INTERFACES Y MODELOS DE DATOS PARA ENTREGA 2 (MÓDULOS 2A Y 2B)
// CON METADATOS DE TRAZABILIDAD (FUENTE, VERSIÓN, FECHA)
// =========================================================================

export interface TraceabilityMetadata {
  fuenteOrigen: string; // ej. 'App 1: Muros Estructurales', 'App 2: Cimentación', 'App 3: Optimización 2D'
  versionModelo: string; // ej. 'v2.4-RC'
  fechaActualizacion: string; // ej. '2026-10-22'
  responsableIngenieria: string; // ej. 'Ing. Estructural / Residente de Obra'
  estadoValidacion: 'Conciliado y Rectificado' | 'Validado en Plano' | 'Pendiente';
}

// =========================================================================
// MÓDULO 2A: CANTIDADES, UNIDADES, TENORES Y ELEMENTOS ESTRUCTURALES
// =========================================================================

export interface Entrega2AItem {
  id: string;
  sistemaEstructural: 'Subestructura' | 'Superestructura';
  nivel: string; // ej. 'Cimentación (-22m)' o 'Pisos 1-20'
  zona: string; // ej. 'Sector F01 (Norte)' o 'Frente FV-1'
  elemento: string; // ej. 'Pilas Caissons Ø1.20m', 'Muros M01-M04', 'Losas Macizas'
  cantidadConcretoM3: number;
  unidadConcreto: string; // 'm³'
  resistenciaFc: string; // '28 MPa Tremie', '21 MPa Fluido', etc.
  cantidadAceroKg: number;
  unidadAcero: string; // 'kg' o 'Ton'
  calibresPrincipales: string[]; // ['#8', '#4', '#3', '6mm']
  tenorKgM3: number; // kg acero / m3 concreto
  trazabilidad: TraceabilityMetadata;
  planoReferencia: string; // ej. 'EST-CIM-01', 'EST-M01'
}

export interface Entrega2A {
  proyecto: string; // ej. 'Edificio Montaña'
  modulo: '2A - Cantidades y Tenores' | '2A';
  versionEntrega: string; // 'Entrega 2 - Versión Definitiva'
  fechaEmision: string;
  trazabilidadGeneral: TraceabilityMetadata;
  resumenGlobal: {
    volumenConcretoTotalM3: number;
    aceroTotalKg: number;
    aceroTotalTon: number;
    tenorPromedioGeneralKgM3: number;
  };
  elementos: Entrega2AItem[];
}

// =========================================================================
// MÓDULO 2B: SECTORIZACIÓN, ACTIVIDADES, RENDIMIENTOS, CUADRILLAS HH Y PRODUCCIÓN
// =========================================================================

export interface CuadrillaRecursosItem {
  id: string;
  tipoCuadrilla: string; // ej. '1 Oficial Fierrero + 1 Ayudante'
  tamanoPersonal: number; // número de personas
  rendimientoUnitarioHH: number; // producción por hora-hombre
  duracionJornadaHoras: number; // horas por jornada (ej. 8.0)
  produccionDiariaEsperada: number;
  unidadProduccion: string; // 'kg/día', 'm³/día', 'm²/día'
  equipoPrincipal: string; // ej. 'Grúa Torre + Amarradoras Neumáticas'
  cuelloDeBotella: string; // descripción del factor limitante
}

export interface SectorFrenteItem {
  id: string;
  sistema: 'Subestructura' | 'Superestructura';
  codigoSector: string; // ej. 'F01' o 'FV-1'
  nombreSector: string; // ej. 'Sector Norte - Cimentación Profunda'
  ubicacionEjes: string; // ej. 'Ejes A-C / 1-4'
  elementosIncluidos: string[];
  concretoTotalM3: number;
  aceroTotalKg: number;
  rendimientoPromedioHH: number;
  estadoSector: 'Programado' | 'En Ejecución' | 'Completado';
  trazabilidad: TraceabilityMetadata;
}

export type Entrega2BSectorItem = SectorFrenteItem;

export interface ProduccionDiariaItem {
  id: string;
  diaCiclo: string; // ej. 'Día 1', 'Día 2' ... 'Día 6'
  sistema: 'Subestructura' | 'Superestructura';
  sector: string; // ej. 'FV-1' o 'F01'
  actividadConstructiva: string; // ej. 'Armado de Muros en Barras y Losas en Malla D-106/D-84'
  cantidadProgramada: number;
  unidadMedida: string; // 'kg', 'm³', 'm²'
  cuadrillaAsignada: string;
  horasHombreHH: number; // total HH requeridas
  equipoPrincipal: string;
  trazabilidad: TraceabilityMetadata;
  estadoActividad: 'Programado' | 'En Ejecución' | 'Completado';
}

export interface Entrega2B {
  proyecto: string;
  modulo: '2B - Sectorización y Producción' | '2B';
  versionEntrega: string;
  fechaEmision: string;
  trazabilidadGeneral: TraceabilityMetadata;
  frentesTrabajo: SectorFrenteItem[];
  recursosCuadrillas: CuadrillaRecursosItem[];
  programaSemanalProduccion: ProduccionDiariaItem[];
}
