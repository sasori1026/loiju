/**
 * APPPAL ESTRUCTURAL - TORRE 1 MONTAÑA
 * Datos Canónicos Base de la ENTREGA 4 (Numerales 4.1 a 4.5)
 * 4.1 Programación de Ejecución (MS Project: precedentes FC, simultáneas CC, paralelas FF)
 * 4.2 Definición de APU - Costos Directos (COP, vinculados a cantidades Entrega 2)
 * 4.3 Definición y Planificación de Medidas de Seguridad Industrial (SST)
 * 4.4 Identificación de Planos de Ejecución utilizados - Modelado 5D
 * 4.5 Modelo 5D y Recopilación en Trabajo Escrito
 *
 * Reglas Torre 1 Montaña:
 * - Solo Torre Grúa (pluma 50m) + Bomba Estacionaria Sch 80 (sin malacates).
 * - Aligerantes = N/A (Losa Maciza estructural e=0.15 m).
 */

export type PrecedenceType = 'FC' | 'CC' | 'FF';

export interface TaskPredecessor {
  taskId: string;
  tipo: PrecedenceType; // FC: Fin-Comienzo, CC: Comienzo-Comienzo (simultánea), FF: Fin-Fin (paralela)
  lagDias: number;
}

export interface ProjectScheduleTask {
  id: string;
  wbs: string;
  nombre: string;
  capitulo: '0. Gestión & Preliminares' | '1. Subestructura' | '2. Contrapiso & Arranques' | '3. Superestructura Pisos' | '4. Cubierta & Cierre';
  frente: 'Torre General' | 'Frente 1 (Ejes 1-9)' | 'Frente 2 (Ejes 10-17)' | 'Frente 3 (Ejes 18-25)' | 'Frente 4 (Ejes 26-34)';
  niveles3D: string[];
  duracionDias: number;
  predecesoras: TaskPredecessor[];
  esHito?: boolean;
  esSimultanea: boolean;
  esParalela: boolean;
  cuadrillaAsignada: string;
  responsable: string;
  codigoAPURef: string;
  pesoCostoPorcentaje: number;
  notasProject: string;
}

export type Entrega2QuantityLink =
  | 'excavacionM3'
  | 'pilasM3'
  | 'vigasVFM3'
  | 'murosM3'
  | 'losasM3'
  | 'escalerasTalonesM3'
  | 'aceroBarrasKg'
  | 'aceroMallasKg'
  | 'formaletaContactoM2'
  | 'fijo';

export type APUResourceCategory = 'Materiales' | 'Mano de Obra' | 'Equipos y Herramienta' | 'Transporte';

export interface APUInsumo {
  id: string;
  categoria: APUResourceCategory;
  descripcion: string;
  unidad: string;
  cantidadUnitaria: number;
  desperdicioPct: number;
  precioUnitarioCOP: number;
}

export interface APUItem {
  codigo: string;
  capitulo: string;
  descripcion: string;
  unidad: string;
  enlaceE2: Entrega2QuantityLink;
  cantidadFijaBase: number;
  etiquetaOrigenCantidad: string;
  rendimientoCuadrilla: string;
  insumos: APUInsumo[];
}

export interface SSTControlMeasure {
  id: string;
  actividad: string;
  numeralRelacionado: string;
  peligroPrincipal: string;
  nivelRiesgo: 'Crítico' | 'Alto' | 'Medio';
  normativaAplicable: string;
  controlesIngenieria: string;
  controlesAdministrativos: string;
  eppObligatorio: string[];
  frecuenciaInspeccion: string;
  responsableSST: string;
}

export interface Blueprint5DMapping {
  id: string;
  codigoPlano: string;
  tituloPlano: string;
  revisionVigente: string;
  disciplina: 'Estructural' | 'Arquitectónico' | 'Cimentación' | 'Logística';
  fase5D: string;
  niveles3D: string[];
  tareasProjectIds: string[];
  codigosAPU: string[];
  elementosCubiertos: string;
  estadoTrazabilidad: 'Verificado 5D' | 'En Coordinación';
}

export interface WrittenReportChapter {
  id: string;
  numero: string;
  titulo: string;
  entregaOrigen: 'Consolidado' | 'Entrega 1' | 'Entrega 2' | 'Entrega 3' | 'Entrega 4';
  resumenBase: string;
  puntosClave: string[];
}

export interface Entrega4Dataset {
  version: string;
  fechaBase: string;
  trmReferenciaCOP: number;
  tareasProject: ProjectScheduleTask[];
  apusDirectos: APUItem[];
  medidasSST: SSTControlMeasure[];
  planos5D: Blueprint5DMapping[];
  capitulosEscrito: WrittenReportChapter[];
}

export const ENTREGA4_BASELINE_DATA: Entrega4Dataset = {
  version: 'Base Oficial MS Project + APU + SST + 5D (Torre 1 Montaña)',
  fechaBase: '2026-04-01',
  trmReferenciaCOP: 4150,
  tareasProject: [
    {
      id: 'T-01',
      wbs: '1.1',
      nombre: 'Implantación Provisional, Cerramiento y Replanteo Topográfico',
      capitulo: '0. Gestión & Preliminares',
      frente: 'Torre General',
      niveles3D: ['SUBESTRUCTURA'],
      duracionDias: 10,
      predecesoras: [],
      esSimultanea: false,
      esParalela: false,
      cuadrillaAsignada: 'Topografía + Cuadrilla Preliminares (8 op.)',
      responsable: 'Residente General',
      codigoAPURef: 'APU-01',
      pesoCostoPorcentaje: 1.8,
      notasProject: 'Habilitación de accesos vehicular/peatonal independientes (685 m²).'
    },
    {
      id: 'T-02',
      wbs: '1.2',
      nombre: 'Montaje Torre Grúa (Pluma 50m) y Patio Bending Yard Acero',
      capitulo: '0. Gestión & Preliminares',
      frente: 'Torre General',
      niveles3D: ['SUBESTRUCTURA'],
      duracionDias: 8,
      predecesoras: [{ taskId: 'T-01', tipo: 'CC', lagDias: 4 }],
      esSimultanea: true,
      esParalela: false,
      cuadrillaAsignada: 'Montadores Certificados + Patio Acero',
      responsable: 'Coord. Equipos',
      codigoAPURef: 'APU-09',
      pesoCostoPorcentaje: 1.2,
      notasProject: 'Inicia simultáneamente en día 5 de preliminares (CC +4d). Sin malacates.'
    },
    {
      id: 'T-03',
      wbs: '2.1',
      nombre: 'Excavación y Perforación 40 Pilas Profundas (h=22.0m) - Frentes F1 & F2',
      capitulo: '1. Subestructura',
      frente: 'Frente 1 (Ejes 1-9)',
      niveles3D: ['SUBESTRUCTURA'],
      duracionDias: 18,
      predecesoras: [{ taskId: 'T-01', tipo: 'FC', lagDias: 0 }],
      esSimultanea: false,
      esParalela: true,
      cuadrillaAsignada: '2 Cuadrillas Caissoneros + Bomba Tremie',
      responsable: 'Ing. Cimentación',
      codigoAPURef: 'APU-02',
      pesoCostoPorcentaje: 8.5,
      notasProject: '20 pilas en sector occidental (F1+F2) con concreto Tremie 28 MPa.'
    },
    {
      id: 'T-04',
      wbs: '2.2',
      nombre: 'Excavación y Perforación 40 Pilas Profundas (h=22.0m) - Frentes F3 & F4',
      capitulo: '1. Subestructura',
      frente: 'Frente 3 (Ejes 18-25)',
      niveles3D: ['SUBESTRUCTURA'],
      duracionDias: 18,
      predecesoras: [{ taskId: 'T-03', tipo: 'CC', lagDias: 4 }],
      esSimultanea: true,
      esParalela: true,
      cuadrillaAsignada: '2 Cuadrillas Caissoneros + Bending Yard',
      responsable: 'Ing. Cimentación',
      codigoAPURef: 'APU-02',
      pesoCostoPorcentaje: 8.5,
      notasProject: 'Ejecución paralela en sector oriental (F3+F4) tras desfase de 4 días (CC +4d).'
    },
    {
      id: 'T-05',
      wbs: '2.3',
      nombre: 'Excavación Vigas de Cimentación y Descabece de Pilas',
      capitulo: '1. Subestructura',
      frente: 'Torre General',
      niveles3D: ['SUBESTRUCTURA'],
      duracionDias: 10,
      predecesoras: [
        { taskId: 'T-03', tipo: 'FC', lagDias: -4 },
        { taskId: 'T-04', tipo: 'CC', lagDias: 10 }
      ],
      esSimultanea: true,
      esParalela: false,
      cuadrillaAsignada: 'Retroexcavadora + 6 Oficiales',
      responsable: 'Ing. Cimentación',
      codigoAPURef: 'APU-01',
      pesoCostoPorcentaje: 3.0,
      notasProject: 'Traslape controlado con cierre de pilas F3-F4.'
    },
    {
      id: 'T-06',
      wbs: '2.4',
      nombre: 'Figurado, Armado y Vaciado Vigas de Amarre VF y Talones (28 MPa)',
      capitulo: '1. Subestructura',
      frente: 'Frente 2 (Ejes 10-17)',
      niveles3D: ['SUBESTRUCTURA'],
      duracionDias: 16,
      predecesoras: [
        { taskId: 'T-05', tipo: 'FC', lagDias: 0 },
        { taskId: 'T-02', tipo: 'FC', lagDias: 0 }
      ],
      esSimultanea: false,
      esParalela: false,
      cuadrillaAsignada: '14 Acero + 18 Encofrado/Concreto',
      responsable: 'Residente Estructural',
      codigoAPURef: 'APU-03',
      pesoCostoPorcentaje: 12.0,
      notasProject: 'Incluye barras #8/#10, anillo perimetral y puntos de espera nudos.'
    },
    {
      id: 'T-07',
      wbs: '2.5',
      nombre: 'Hito: Entrega Subestructura & Arranque Torre',
      capitulo: '1. Subestructura',
      frente: 'Torre General',
      niveles3D: ['SUBESTRUCTURA'],
      duracionDias: 0,
      predecesoras: [{ taskId: 'T-06', tipo: 'FC', lagDias: 0 }],
      esHito: true,
      esSimultanea: false,
      esParalela: false,
      cuadrillaAsignada: 'Interventoría & QA/QC',
      responsable: 'Director de Obra',
      codigoAPURef: 'APU-03',
      pesoCostoPorcentaje: 0.0,
      notasProject: 'Hito contractual de cierre de cimentación profunda.'
    },
    {
      id: 'T-08',
      wbs: '3.1',
      nombre: 'Placa Contrapiso P-01 y Arranques de Muros M1–M15',
      capitulo: '2. Contrapiso & Arranques',
      frente: 'Torre General',
      niveles3D: ['P-01'],
      duracionDias: 8,
      predecesoras: [{ taskId: 'T-07', tipo: 'FC', lagDias: 0 }],
      esSimultanea: false,
      esParalela: false,
      cuadrillaAsignada: 'Cuadrilla Piso Industrializado (50 op.)',
      responsable: 'Residente Estructural',
      codigoAPURef: 'APU-05',
      pesoCostoPorcentaje: 4.2,
      notasProject: 'Placa maciza con malla D-84 y dovelas de anclaje en muros.'
    },
    {
      id: 'T-09',
      wbs: '4.1',
      nombre: 'Superestructura Ciclo Bajo: Niveles P-02 a P-05 (Tren F1→F4)',
      capitulo: '3. Superestructura Pisos',
      frente: 'Frente 1 (Ejes 1-9)',
      niveles3D: ['P-02', 'P-03', 'P-04', 'P-05'],
      duracionDias: 28,
      predecesoras: [{ taskId: 'T-08', tipo: 'FC', lagDias: 0 }],
      esSimultanea: false,
      esParalela: false,
      cuadrillaAsignada: 'Tren Industrializado Aluminio (7 días/piso)',
      responsable: 'Residente Superestructura',
      codigoAPURef: 'APU-04',
      pesoCostoPorcentaje: 12.8,
      notasProject: 'Curva de aprendizaje inicial 7 días hábiles por nivel completo (4 frentes).'
    },
    {
      id: 'T-10',
      wbs: '4.2',
      nombre: 'Prefactibilidad y Corte/Figurado Acero Pisos P-02 a P-10 (En Paralelo)',
      capitulo: '3. Superestructura Pisos',
      frente: 'Torre General',
      niveles3D: ['P-02', 'P-03', 'P-04', 'P-05', 'P-06', 'P-07', 'P-08', 'P-09', 'P-10'],
      duracionDias: 45,
      predecesoras: [{ taskId: 'T-08', tipo: 'CC', lagDias: 0 }],
      esSimultanea: true,
      esParalela: true,
      cuadrillaAsignada: 'Planta Bending Yard (14 op.)',
      responsable: 'Jefe Patio Acero',
      codigoAPURef: 'APU-07',
      pesoCostoPorcentaje: 9.5,
      notasProject: 'Abastecimiento continuo paralelo en banco de figurado + Torre Grúa.'
    },
    {
      id: 'T-11',
      wbs: '4.3',
      nombre: 'Superestructura Ciclo Estabilizado: Niveles P-06 a P-10',
      capitulo: '3. Superestructura Pisos',
      frente: 'Frente 2 (Ejes 10-17)',
      niveles3D: ['P-06', 'P-07', 'P-08', 'P-09', 'P-10'],
      duracionDias: 30,
      predecesoras: [{ taskId: 'T-09', tipo: 'FC', lagDias: 0 }],
      esSimultanea: false,
      esParalela: false,
      cuadrillaAsignada: 'Tren Industrializado (6 días/piso)',
      responsable: 'Residente Superestructura',
      codigoAPURef: 'APU-04',
      pesoCostoPorcentaje: 13.5,
      notasProject: 'Muros 28 MPa, losa maciza 21 MPa y nudos monolíticos 42 MPa.'
    },
    {
      id: 'T-12',
      wbs: '4.4',
      nombre: 'Escaleras Macizas ESC-1 y Ductos Verticales (Tramo P-01 a P-10)',
      capitulo: '3. Superestructura Pisos',
      frente: 'Frente 3 (Ejes 18-25)',
      niveles3D: ['P-02', 'P-04', 'P-06', 'P-08', 'P-10'],
      duracionDias: 32,
      predecesoras: [{ taskId: 'T-09', tipo: 'CC', lagDias: 7 }],
      esSimultanea: true,
      esParalela: true,
      cuadrillaAsignada: 'Cuadrilla Especializada Escaleras (6 op.)',
      responsable: 'Residente Superestructura',
      codigoAPURef: 'APU-06',
      pesoCostoPorcentaje: 2.5,
      notasProject: 'Vaciado simultáneo con desfase de 1 piso bajo losa principal (CC +7d).'
    },
    {
      id: 'T-13',
      wbs: '4.5',
      nombre: 'Superestructura Ciclo Alto: Niveles P-11 a P-15',
      capitulo: '3. Superestructura Pisos',
      frente: 'Frente 3 (Ejes 18-25)',
      niveles3D: ['P-11', 'P-12', 'P-13', 'P-14', 'P-15'],
      duracionDias: 30,
      predecesoras: [{ taskId: 'T-11', tipo: 'FC', lagDias: 0 }],
      esSimultanea: false,
      esParalela: false,
      cuadrillaAsignada: 'Tren Industrializado + Bomba Alta Presión',
      responsable: 'Residente Superestructura',
      codigoAPURef: 'APU-05',
      pesoCostoPorcentaje: 10.5,
      notasProject: 'Instalación de mallas D-106 sup. y D-84 inf. con reshoring 2 pisos abajo.'
    },
    {
      id: 'T-14',
      wbs: '4.6',
      nombre: 'Superestructura Cierre Pisos Tipo: Niveles P-16 a P-19',
      capitulo: '3. Superestructura Pisos',
      frente: 'Frente 4 (Ejes 26-34)',
      niveles3D: ['P-16', 'P-17', 'P-18', 'P-19'],
      duracionDias: 24,
      predecesoras: [{ taskId: 'T-13', tipo: 'FC', lagDias: 0 }],
      esSimultanea: false,
      esParalela: false,
      cuadrillaAsignada: 'Tren Industrializado (6 días/piso)',
      responsable: 'Residente Superestructura',
      codigoAPURef: 'APU-08',
      pesoCostoPorcentaje: 7.5,
      notasProject: 'Últimos 4 niveles habitacionales con control de verticalidad láser.'
    },
    {
      id: 'T-15',
      wbs: '4.7',
      nombre: 'Escaleras ESC-1 Tramo Superior (P-11 a Cubierta) en Paralelo',
      capitulo: '3. Superestructura Pisos',
      frente: 'Frente 4 (Ejes 26-34)',
      niveles3D: ['P-12', 'P-14', 'P-16', 'P-18'],
      duracionDias: 26,
      predecesoras: [
        { taskId: 'T-12', tipo: 'FC', lagDias: 0 },
        { taskId: 'T-14', tipo: 'FF', lagDias: 0 }
      ],
      esSimultanea: false,
      esParalela: true,
      cuadrillaAsignada: 'Cuadrilla Escaleras (6 op.)',
      responsable: 'Residente Superestructura',
      codigoAPURef: 'APU-06',
      pesoCostoPorcentaje: 1.5,
      notasProject: 'Cierre paralelo Fin-Fin (FF) con la losa del Piso 19.'
    },
    {
      id: 'T-16',
      wbs: '5.1',
      nombre: 'Losa de Cubierta Técnica P-20, Cuarto Máquinas y Antepechos',
      capitulo: '4. Cubierta & Cierre',
      frente: 'Torre General',
      niveles3D: ['P-20'],
      duracionDias: 10,
      predecesoras: [
        { taskId: 'T-14', tipo: 'FC', lagDias: 0 },
        { taskId: 'T-15', tipo: 'FC', lagDias: 0 }
      ],
      esSimultanea: false,
      esParalela: false,
      cuadrillaAsignada: 'Cuadrilla Completa Torre + Bomba Sch 80',
      responsable: 'Director de Obra',
      codigoAPURef: 'APU-05',
      pesoCostoPorcentaje: 3.0,
      notasProject: 'Vaciado de losa cubierta, bordes técnicos y retiro programado de apuntalamiento.'
    },
    {
      id: 'T-17',
      wbs: '5.2',
      nombre: 'Desmontaje Torre Grúa, Limpieza Final y Entrega Estructural',
      capitulo: '4. Cubierta & Cierre',
      frente: 'Torre General',
      niveles3D: ['P-20'],
      duracionDias: 6,
      predecesoras: [{ taskId: 'T-16', tipo: 'FC', lagDias: 3 }],
      esSimultanea: false,
      esParalela: false,
      cuadrillaAsignada: 'Desmontaje Especializado + QA/QC Final',
      responsable: 'Director de Obra',
      codigoAPURef: 'APU-09',
      pesoCostoPorcentaje: 0.0,
      notasProject: 'Desmonte tras 3 días de curado de cubierta (FC +3d).'
    }
  ],

  apusDirectos: [
    {
      codigo: 'APU-01',
      capitulo: '1. Preliminares & Excavación',
      descripcion: 'Excavación mecánica y manual para vigas de cimentación y cajeo',
      unidad: 'm³',
      enlaceE2: 'excavacionM3',
      cantidadFijaBase: 1004.78,
      etiquetaOrigenCantidad: 'Ref. E2 · Excavación Total',
      rendimientoCuadrilla: '65 m³/día (Retroexcavadora + 4 ayudantes)',
      insumos: [
        { id: 'I-01-1', categoria: 'Equipos y Herramienta', descripcion: 'Retroexcavadora sobre orugas 130 HP (incl. combustible)', unidad: 'h', cantidadUnitaria: 0.14, desperdicioPct: 0, precioUnitarioCOP: 215000 },
        { id: 'I-01-2', categoria: 'Mano de Obra', descripcion: 'Cuadrilla perfilado manual de talud y fondo', unidad: 'jrn', cantidadUnitaria: 0.12, desperdicioPct: 0, precioUnitarioCOP: 98000 },
        { id: 'I-01-3', categoria: 'Transporte', descripcion: 'Retiro y disposición final de sobrantes en escombrera', unidad: 'm³', cantidadUnitaria: 1.25, desperdicioPct: 0, precioUnitarioCOP: 36000 }
      ]
    },
    {
      codigo: 'APU-02',
      capitulo: '2. Subestructura Profunda',
      descripcion: 'Pilas pre-excavadas h=22.0m con campana, concreto Tremie 28 MPa',
      unidad: 'm³',
      enlaceE2: 'pilasM3',
      cantidadFijaBase: 706.0,
      etiquetaOrigenCantidad: 'Ref. E2 · 40 Pilas (22m)',
      rendimientoCuadrilla: '24 m³/día (2 cuadrillas + Bomba Tremie)',
      insumos: [
        { id: 'I-02-1', categoria: 'Materiales', descripcion: 'Concreto premezclado Tremie f’c = 28 MPa (4,000 psi)', unidad: 'm³', cantidadUnitaria: 1.0, desperdicioPct: 5, precioUnitarioCOP: 545000 },
        { id: 'I-02-2', categoria: 'Mano de Obra', descripcion: 'Cuadrilla excavación profunda de caissons y vaciado', unidad: 'm³', cantidadUnitaria: 1.0, desperdicioPct: 0, precioUnitarioCOP: 165000 },
        { id: 'I-02-3', categoria: 'Equipos y Herramienta', descripcion: 'Malacate de trípode de excavación + extractor de aire + tubo tremie', unidad: 'm³', cantidadUnitaria: 1.0, desperdicioPct: 0, precioUnitarioCOP: 58000 },
        { id: 'I-02-4', categoria: 'Transporte', descripcion: 'Servicio de bombeo y acarreo interno de lodos/tierra', unidad: 'm³', cantidadUnitaria: 1.0, desperdicioPct: 0, precioUnitarioCOP: 42000 }
      ]
    },
    {
      codigo: 'APU-03',
      capitulo: '2. Subestructura Profunda',
      descripcion: 'Vigas de cimentación y amarre VF en concreto f’c = 28 MPa',
      unidad: 'm³',
      enlaceE2: 'vigasVFM3',
      cantidadFijaBase: 562.01,
      etiquetaOrigenCantidad: 'Ref. E2 · Vigas VF (VF-J a VF-33)',
      rendimientoCuadrilla: '32 m³/día (Bomba estacionaria)',
      insumos: [
        { id: 'I-03-1', categoria: 'Materiales', descripcion: 'Concreto premezclado estructural f’c = 28 MPa', unidad: 'm³', cantidadUnitaria: 1.0, desperdicioPct: 4, precioUnitarioCOP: 525000 },
        { id: 'I-03-2', categoria: 'Materiales', descripcion: 'Solado de limpieza e=0.05m y separadores plásticos', unidad: 'm³', cantidadUnitaria: 0.08, desperdicioPct: 0, precioUnitarioCOP: 380000 },
        { id: 'I-03-3', categoria: 'Mano de Obra', descripcion: 'Vaciado, vibrado y acabado superficial de vigas', unidad: 'm³', cantidadUnitaria: 1.0, desperdicioPct: 0, precioUnitarioCOP: 78000 },
        { id: 'I-03-4', categoria: 'Equipos y Herramienta', descripcion: 'Bomba estacionaria Sch 80 + vibradores alta frecuencia', unidad: 'm³', cantidadUnitaria: 1.0, desperdicioPct: 0, precioUnitarioCOP: 46000 }
      ]
    },
    {
      codigo: 'APU-04',
      capitulo: '3. Superestructura',
      descripcion: 'Muros y pantallas estructurales DMO en concreto 28–42 MPa',
      unidad: 'm³',
      enlaceE2: 'murosM3',
      cantidadFijaBase: 2299.65,
      etiquetaOrigenCantidad: 'Ref. E2 · Muros M1 a M15',
      rendimientoCuadrilla: '38 m³/día (Bomba + Pluma Spider 12m)',
      insumos: [
        { id: 'I-04-1', categoria: 'Materiales', descripcion: 'Concreto estructural fluido 28–42 MPa con superplastificante', unidad: 'm³', cantidadUnitaria: 1.0, desperdicioPct: 3.5, precioUnitarioCOP: 560000 },
        { id: 'I-04-2', categoria: 'Materiales', descripcion: 'Curador químico de membrana y puente de adherencia en juntas', unidad: 'm³', cantidadUnitaria: 1.0, desperdicioPct: 0, precioUnitarioCOP: 14500 },
        { id: 'I-04-3', categoria: 'Mano de Obra', descripcion: 'Cuadrilla vaciado, vibrado externo/interno y resane de muros', unidad: 'm³', cantidadUnitaria: 1.0, desperdicioPct: 0, precioUnitarioCOP: 84000 },
        { id: 'I-04-4', categoria: 'Equipos y Herramienta', descripcion: 'Bombeo vertical en torre hasta +55m + pluma distribuidora', unidad: 'm³', cantidadUnitaria: 1.0, desperdicioPct: 0, precioUnitarioCOP: 52000 }
      ]
    },
    {
      codigo: 'APU-05',
      capitulo: '3. Superestructura',
      descripcion: 'Losas macizas de entrepiso (e=0.15m, 21 MPa) y nudos monolíticos (42 MPa)',
      unidad: 'm³',
      enlaceE2: 'losasM3',
      cantidadFijaBase: 1327.02,
      etiquetaOrigenCantidad: 'Ref. E2 · 20 Losas (Aligerantes N/A)',
      rendimientoCuadrilla: '42 m³/día (Pluma distribuidora + helicóptero)',
      insumos: [
        { id: 'I-05-1', categoria: 'Materiales', descripcion: 'Concreto 21 MPa losa maciza + 12% nudos 42 MPa ponderado', unidad: 'm³', cantidadUnitaria: 1.0, desperdicioPct: 3.5, precioUnitarioCOP: 495000 },
        { id: 'I-05-2', categoria: 'Mano de Obra', descripcion: 'Cuadrilla extendido, nivelación láser y allanado mecánico', unidad: 'm³', cantidadUnitaria: 1.0, desperdicioPct: 0, precioUnitarioCOP: 76000 },
        { id: 'I-05-3', categoria: 'Equipos y Herramienta', descripcion: 'Allanadora doble, regla vibratoria y bomba estacionaria', unidad: 'm³', cantidadUnitaria: 1.0, desperdicioPct: 0, precioUnitarioCOP: 48000 }
      ]
    },
    {
      codigo: 'APU-06',
      capitulo: '3. Superestructura',
      descripcion: 'Escaleras macizas ESC-1, talones de anclaje y elementos especiales',
      unidad: 'm³',
      enlaceE2: 'escalerasTalonesM3',
      cantidadFijaBase: 79.28,
      etiquetaOrigenCantidad: 'Ref. E2 · Escaleras + Talones',
      rendimientoCuadrilla: '10 m³/día (Formaleta madera + Torre Grúa)',
      insumos: [
        { id: 'I-06-1', categoria: 'Materiales', descripcion: 'Concreto estructural 28 MPa de asentamiento controlado', unidad: 'm³', cantidadUnitaria: 1.0, desperdicioPct: 4, precioUnitarioCOP: 525000 },
        { id: 'I-06-2', categoria: 'Mano de Obra', descripcion: 'Carpintería de peldaños, vaciado y acabado antideslizante', unidad: 'm³', cantidadUnitaria: 1.0, desperdicioPct: 0, precioUnitarioCOP: 155000 },
        { id: 'I-06-3', categoria: 'Equipos y Herramienta', descripcion: 'Izaje con balde concretero Torre Grúa + vibrador aguja', unidad: 'm³', cantidadUnitaria: 1.0, desperdicioPct: 0, precioUnitarioCOP: 44000 }
      ]
    },
    {
      codigo: 'APU-07',
      capitulo: '4. Acero de Refuerzo',
      descripcion: 'Acero figurado en barra corrugada fy=420 MPa (#3 a #10)',
      unidad: 'kg',
      enlaceE2: 'aceroBarrasKg',
      cantidadFijaBase: 263903.4,
      etiquetaOrigenCantidad: 'Ref. E2 · Acero Barras Corrugadas',
      rendimientoCuadrilla: '2,650 kg/día (14 op. Patio Bending Yard)',
      insumos: [
        { id: 'I-07-1', categoria: 'Materiales', descripcion: 'Acero corrugado NTC 2289 fy=420 MPa figurado (#3 a #10)', unidad: 'kg', cantidadUnitaria: 1.0, desperdicioPct: 3, precioUnitarioCOP: 4150 },
        { id: 'I-07-2', categoria: 'Materiales', descripcion: 'Alambre negro recocido calibre 18 + distanciadores', unidad: 'kg', cantidadUnitaria: 0.018, desperdicioPct: 0, precioUnitarioCOP: 6800 },
        { id: 'I-07-3', categoria: 'Mano de Obra', descripcion: 'Corte, figuración en banco, izaje y amarre en frente', unidad: 'kg', cantidadUnitaria: 1.0, desperdicioPct: 0, precioUnitarioCOP: 980 },
        { id: 'I-07-4', categoria: 'Equipos y Herramienta', descripcion: 'Dobladora/cizalla eléctrica + Torre Grúa (gancho)', unidad: 'kg', cantidadUnitaria: 1.0, desperdicioPct: 0, precioUnitarioCOP: 210 }
      ]
    },
    {
      codigo: 'APU-08',
      capitulo: '4. Acero de Refuerzo',
      descripcion: 'Malla electrosoldada D-106 (sup.) y D-84 (inf.) en losas macizas',
      unidad: 'kg',
      enlaceE2: 'aceroMallasKg',
      cantidadFijaBase: 54129.52,
      etiquetaOrigenCantidad: 'Ref. E2 · Mallas Electrosoldadas',
      rendimientoCuadrilla: '1,800 kg/día (Izaje en paquetes Torre Grúa)',
      insumos: [
        { id: 'I-08-1', categoria: 'Materiales', descripcion: 'Paneles malla electrosoldada NTC 5806 (D-106 / D-84)', unidad: 'kg', cantidadUnitaria: 1.0, desperdicioPct: 4, precioUnitarioCOP: 4650 },
        { id: 'I-08-2', categoria: 'Mano de Obra', descripcion: 'Modulación, corte ajustado y traslapo en lecho sup/inf', unidad: 'kg', cantidadUnitaria: 1.0, desperdicioPct: 0, precioUnitarioCOP: 740 },
        { id: 'I-08-3', categoria: 'Transporte', descripcion: 'Izaje vertical en paquete certificado por Torre Grúa', unidad: 'kg', cantidadUnitaria: 1.0, desperdicioPct: 0, precioUnitarioCOP: 165 }
      ]
    },
    {
      codigo: 'APU-09',
      capitulo: '5. Formaletería & Equipos',
      descripcion: 'Sistema formaleta aluminio túnel + Drop-Head, desmoldante y apuntalamiento',
      unidad: 'm²',
      enlaceE2: 'formaletaContactoM2',
      cantidadFijaBase: 39322.0,
      etiquetaOrigenCantidad: 'Ref. E3 · Área Contacto Total (7d)',
      rendimientoCuadrilla: '240 m²/día (20 op. armado/desencofrado)',
      insumos: [
        { id: 'I-09-1', categoria: 'Equipos y Herramienta', descripcion: 'Alquiler y amortización formaleta aluminio + reshoring FS>=2.5', unidad: 'm²', cantidadUnitaria: 1.0, desperdicioPct: 0, precioUnitarioCOP: 14800 },
        { id: 'I-09-2', categoria: 'Materiales', descripcion: 'Desmoldante sintético biodegradable (0.05 gal/m²) + corbatas/conos', unidad: 'm²', cantidadUnitaria: 1.0, desperdicioPct: 2, precioUnitarioCOP: 3150 },
        { id: 'I-09-3', categoria: 'Mano de Obra', descripcion: 'Armado, aplome láser, desencofrado 14h/36h y limpieza', unidad: 'm²', cantidadUnitaria: 1.0, desperdicioPct: 0, precioUnitarioCOP: 16400 },
        { id: 'I-09-4', categoria: 'Equipos y Herramienta', descripcion: 'Operación Torre Grúa (pluma 50m) por ciclo de traslado', unidad: 'm²', cantidadUnitaria: 1.0, desperdicioPct: 0, precioUnitarioCOP: 4200 }
      ]
    }
  ],

  medidasSST: [
    {
      id: 'SST-01',
      actividad: 'Excavación Profunda de 40 Pilas / Caissons (h = 22.0 m)',
      numeralRelacionado: '3.1 / 4.1 Subestructura',
      peligroPrincipal: 'Derrumbe, deficiencia de oxígeno, acumulación de gases y caída a distinto nivel',
      nivelRiesgo: 'Crítico',
      normativaAplicable: 'Res. 0491 de 2020 (Espacios Confinados) · Res. 4272 de 2021',
      controlesIngenieria: 'Anillos de entibado progresivo en concreto cada 1.20 m, ventilación forzada continua y detector multigas 4 gases.',
      controlesAdministrativos: 'Permiso de trabajo en espacios confinados, vigía permanente en boca de pila y plan de rescate con trípode certificado.',
      eppObligatorio: ['Arnés rescate cuerpo entero', 'Detector multigas personal', 'Casco con barbuquejo', 'Botas caña alta puntera', 'Línea de vida vertical'],
      frecuenciaInspeccion: 'Antes de cada descenso (Diaria / Turno)',
      responsableSST: 'Residente SST + Vigía de Caisson'
    },
    {
      id: 'SST-02',
      actividad: 'Izaje de Cargas Verticales con Torre Grúa (Pluma 50 m)',
      numeralRelacionado: '3.4 Transporte Vertical',
      peligroPrincipal: 'Caída de carga suspendida (paquetes de acero, paneles formaleta), golpe por giro o sobrecarga por viento',
      nivelRiesgo: 'Crítico',
      normativaAplicable: 'Res. 2400 de 1979 · ASME B30.3 (Grúas Torre) · Dec. 1072/2015',
      controlesIngenieria: 'Anemómetro calibrado con alarma a >45 km/h, limitadores de momento de carga y final de carrera operativos.',
      controlesAdministrativos: 'Prohibido transitar bajo cargas suspendidas; señalero (Rigger) certificado con radio dedicado; plan de izaje diario.',
      eppObligatorio: ['Chaleco alta visibilidad Rigger', 'Casco clase E con barbuquejo', 'Guantes vaqueta reforzada', 'Radios canal exclusivo'],
      frecuenciaInspeccion: 'Preoperacional diaria grúa, eslingas y grilletes',
      responsableSST: 'Operador Torre Grúa + Rigger Certificado'
    },
    {
      id: 'SST-03',
      actividad: 'Trabajo en Alturas en Borde de Losa y Desencofrado (P-02 a P-20)',
      numeralRelacionado: '3.2 / 3.3 Formaletería',
      peligroPrincipal: 'Caída libre desde borde abierto de losa (hasta +55 m) o caída de paneles por desencofrado prematuro',
      nivelRiesgo: 'Crítico',
      normativaAplicable: 'Resolución 4272 de 2021 (Reglamento Trabajo en Alturas)',
      controlesIngenieria: 'Barandas rígidas perimetrales metálicas a 1.10 m, redes anticaída certificadas 1 piso abajo y puntos de anclaje 5,000 lb.',
      controlesAdministrativos: 'Permiso de alturas diario, certificado de coordinador de alturas y restricción de acceso en bordes sin losa.',
      eppObligatorio: ['Arnés multipropósito D-ring', 'Eslinga doble con absorbedor', 'Casco barbuquejo 4 puntos', 'Mosquetones auto-bloqueo'],
      frecuenciaInspeccion: 'Diaria previa a ingreso a losa',
      responsableSST: 'Coordinador de Trabajo en Alturas'
    },
    {
      id: 'SST-04',
      actividad: 'Bombeo de Concreto Alta Presión (Bomba Estacionaria Sch 80 Ø5")',
      numeralRelacionado: '3.4 / 3.6 Planta Concreto',
      peligroPrincipal: 'Latigazo de manguera por taponamiento, ruptura de acople, quemadura alcalina en piel/ojos y ruido',
      nivelRiesgo: 'Alto',
      normativaAplicable: 'Decreto 1072 de 2015 · Norma ACI 304R Bombeo',
      controlesIngenieria: 'Cadenas de seguridad (whip checks) en todas las uniones de tubería, válvulas de alivio y manómetro en bomba.',
      controlesAdministrativos: 'Despeje del radio de 3 m de la manguera terminal al iniciar bombeo; comunicación directa bombero-operador.',
      eppObligatorio: ['Gafas selladas anti-salpicadura', 'Careta facial en boquilla', 'Guantes neopreno impermeables', 'Botas pantaneras puntera', 'Protección auditiva'],
      frecuenciaInspeccion: 'Preoperacional previa a cada vaciado',
      responsableSST: 'Residente SST + Operador Bomba'
    },
    {
      id: 'SST-05',
      actividad: 'Corte, Figuración y Colocación de Acero (#3 a #10 y Mallas)',
      numeralRelacionado: '3.5 / 3.6 Patio Bending Yard',
      peligroPrincipal: 'Empalamiento con puntas expuestas (arranques), atrapamiento en dobladora eléctrica y sobreesfuerzo lumbar',
      nivelRiesgo: 'Alto',
      normativaAplicable: 'Res. 2400 de 1979 · GTC 45 Matriz IPEVR',
      controlesIngenieria: 'Guardas mecánicas en cizalla/dobladora, botón paro de emergencia y capuchones plásticos tipo hongo en el 100% de arranques.',
      controlesAdministrativos: 'Manejo de cargas máximo 25 kg/persona; pausas activas; señalización de zona de corte y chispas.',
      eppObligatorio: ['Guantes anticorte nivel 5', 'Gafas seguridad + careta esmeril', 'Delantal carnaza en corte', 'Botas puntera acero'],
      frecuenciaInspeccion: 'Diaria en patio de acero y frente activo',
      responsableSST: 'Inspector SST + Jefe Patio Acero'
    },
    {
      id: 'SST-06',
      actividad: 'Circulación Vehicular Mixers, Bombas y Peatones en Obra',
      numeralRelacionado: '3.1 Accesos e Implantación',
      peligroPrincipal: 'Atropellamiento por punto ciego de mixers y volquetas en maniobra de reversa o descarga',
      nivelRiesgo: 'Medio',
      normativaAplicable: 'Plan Estratégico de Seguridad Vial (PESV) · Res. 40595/2022',
      controlesIngenieria: 'Sendero peatonal segregado con barreras jersey plásticas y espejos convexos en giro de portería vehicular.',
      controlesAdministrativos: 'Velocidad máxima interna 10 km/h, paletero obligatorio en reversa y prohibición de uso de celular en zonas de tráfico.',
      eppObligatorio: ['Chaleco reflectivo', 'Botas seguridad', 'Casco obligatorio en todo el lote'],
      frecuenciaInspeccion: 'Continua en portería y bahía de descarga',
      responsableSST: 'Auxiliar Tráfico SST + Portería'
    }
  ],

  planos5D: [
    {
      id: 'P5D-01',
      codigoPlano: 'EST-CIM-01',
      tituloPlano: 'Planta General de Cimentación, Caissons (40 Pilas) y Frentes F01–F08',
      revisionVigente: 'Rev. C (APO)',
      disciplina: 'Cimentación',
      fase5D: 'Fase 1 · Subestructura Profunda (Semanas 1–8)',
      niveles3D: ['SUBESTRUCTURA'],
      tareasProjectIds: ['T-01', 'T-03', 'T-04', 'T-05', 'T-06', 'T-07'],
      codigosAPU: ['APU-01', 'APU-02', 'APU-03'],
      elementosCubiertos: '40 Pilas 22m, Vigas VF-J a VF-33, Talones y Anclajes',
      estadoTrazabilidad: 'Verificado 5D'
    },
    {
      id: 'P5D-02',
      codigoPlano: 'EST-V01',
      tituloPlano: 'Despiece Vigas y Muros Piso 1 a Piso 8',
      revisionVigente: 'Rev. 02 (APO)',
      disciplina: 'Estructural',
      fase5D: 'Fase 2 · Contrapiso y Torre Baja P-01 a P-08 (Semanas 9–17)',
      niveles3D: ['P-01', 'P-02', 'P-03', 'P-04', 'P-05', 'P-06', 'P-07', 'P-08'],
      tareasProjectIds: ['T-08', 'T-09', 'T-10', 'T-11'],
      codigosAPU: ['APU-04', 'APU-05', 'APU-07'],
      elementosCubiertos: 'Muros M1–M15, Vigas de enlace, Nudos monolíticos 42 MPa',
      estadoTrazabilidad: 'Verificado 5D'
    },
    {
      id: 'P5D-03',
      codigoPlano: 'EST-L01',
      tituloPlano: 'Planta de Modulado de Mallas D-106 / D-84 y Bastones en Losas Macizas (e=0.15m)',
      revisionVigente: 'Rev. 03 (APO)',
      disciplina: 'Estructural',
      fase5D: 'Fase 3 · Ciclo Típico Entrepisos P-02 a P-19 (Semanas 10–30)',
      niveles3D: ['P-02', 'P-05', 'P-08', 'P-10', 'P-13', 'P-16', 'P-19'],
      tareasProjectIds: ['T-09', 'T-11', 'T-13', 'T-14'],
      codigosAPU: ['APU-05', 'APU-08', 'APU-09'],
      elementosCubiertos: '20 Losas macizas (Aligerantes N/A), Malla sup D-106 e inf D-84',
      estadoTrazabilidad: 'Verificado 5D'
    },
    {
      id: 'P5D-04',
      codigoPlano: 'EST-ESC-01',
      tituloPlano: 'Despiece de Escaleras Macizas ESC-1 y Núcleo Rígido',
      revisionVigente: 'Rev. 01 (APO)',
      disciplina: 'Estructural',
      fase5D: 'Fase 4 · Circulación Vertical Paralela (Semanas 12–29)',
      niveles3D: ['P-02', 'P-06', 'P-10', 'P-14', 'P-18'],
      tareasProjectIds: ['T-12', 'T-15'],
      codigosAPU: ['APU-06', 'APU-07'],
      elementosCubiertos: 'Tramos escalera ESC-1, descansos y muros de núcleo',
      estadoTrazabilidad: 'Verificado 5D'
    },
    {
      id: 'P5D-05',
      codigoPlano: 'ARQ-CUB-01',
      tituloPlano: 'Planta de Cubierta Técnica P-20, Cuarto de Máquinas y Silueta Torre',
      revisionVigente: 'Rev. 02 (APO)',
      disciplina: 'Arquitectónico',
      fase5D: 'Fase 5 · Cierre Estructural y Cubierta P-20 (Semanas 31–34)',
      niveles3D: ['P-19', 'P-20'],
      tareasProjectIds: ['T-16', 'T-17'],
      codigosAPU: ['APU-05', 'APU-09'],
      elementosCubiertos: 'Losa P-20, antepechos, remate caja ascensores y buitrones',
      estadoTrazabilidad: 'Verificado 5D'
    }
  ],

  capitulosEscrito: [
    {
      id: 'CAP-01',
      numero: 'Capítulo 1',
      titulo: 'Alcance Estructural, Planificación EDT y Especificaciones (Entrega 1)',
      entregaOrigen: 'Entrega 1',
      resumenBase:
        'Presenta la definición integral del proyecto Torre 1 Montaña (19 pisos habitables + cubierta técnica + cimentación profunda a -22.0 m), la Estructura de Desglose del Trabajo (EDT/WBS), el inventario y trazabilidad de planos APO y las especificaciones técnicas NSR-10 para concretos (21, 28 y 42 MPa) y aceros (fy = 420 MPa), junto con los planes de inspección y ensayo (ITP).',
      puntosClave: [
        'Sistema estructural industrializado de muros de carga DMO y losa maciza e=0.15 m.',
        'Control de calidad ITP con puntos de parada obligatorios previos a cada vaciado.',
        'Trazabilidad documental entre inventario de planos y paquetes de trabajo EDT.'
      ]
    },
    {
      id: 'CAP-02',
      numero: 'Capítulo 2',
      titulo: 'Sectorización, Cantidades de Obra, Tenores y Suministros (Entrega 2)',
      entregaOrigen: 'Entrega 2',
      resumenBase:
        'Consolida la sectorización operativa en 4 Frentes de Trabajo (Ejes 1–34) y las cantidades totales del libro CANTIDADES: 4,973.96 m³ de concreto estructural, 318.03 Ton de acero de refuerzo (263.90 Ton en barras + 54.13 Ton en mallas D-106/D-84), 39,322 m² de área de contacto de formaleta y tenores de control de 63.94 kg/m³ y 25.95 kg/m².',
      puntosClave: [
        'Cimentación profunda (40 pilas h=22m + vigas VF) representa el 26.4% del volumen de concreto.',
        'Modulado de mallas D-106 superior y D-84 inferior sobre 20 niveles sin aligerantes.',
        'Programa de suministros con holgura del 5% y stock mínimo de 3 días en planta.'
      ]
    },
    {
      id: 'CAP-03',
      numero: 'Capítulo 3',
      titulo: 'Implantación de Obra, Formaletería, Transporte y Plantas (Entrega 3)',
      entregaOrigen: 'Entrega 3',
      resumenBase:
        'Describe la logística de sitio: obras provisionales (685 m²), accesos segregados vehicular y peatonal, diseño y rotación semanal (ciclo 7 días) de formaleta aluminio túnel con reshoring FS>=2.5, operación vertical exclusiva con Torre Grúa (pluma 50m) y Bomba Estacionaria Sch 80 (sin malacates), cuadrillas de 50 operarios, tres plantas en sitio y flujos previos sin aligerantes (N/A).',
      puntosClave: [
        'Equipo vertical exclusivamente Torre Grúa + Bomba Estacionaria (eliminación de malacates).',
        'Formaleta aluminio 39,322 m² con desencofrado a 14h en muros y 36h en losa.',
        'Flujos previos sincronizados de 14 días a 30 minutos antes del vaciado.'
      ]
    },
    {
      id: 'CAP-04',
      numero: 'Capítulo 4',
      titulo: 'Programación MS Project, APU Directos, SST y Modelo 5D (Entrega 4)',
      entregaOrigen: 'Entrega 4',
      resumenBase:
        'Integra la programación detallada de ejecución con ruta crítica y actividades paralelas/simultáneas en MS Project, la estructuración de Análisis de Precios Unitarios (APU) de costos directos vinculados dinámicamente a las cantidades de obra, la matriz de Seguridad Industrial (SST) bajo Res. 4272 y Dec. 1072, y la simulación 5D (3D + Tiempo + Costo Curva S) sobre Torre 1 Montaña.',
      puntosClave: [
        'Ruta crítica gobernada por Subestructura (Pilas+VF) y tren secuencial P-01 a P-20.',
        'Cálculo automático de Costo Directo Total en COP cruzando Cantidades E2 × APU.',
        'Simulador 5D conectado nivel por nivel al visor arquitectónico 3D extruido.'
      ]
    },
    {
      id: 'CAP-05',
      numero: 'Capítulo 5',
      titulo: 'Conclusiones Ejecutivas y Validación Integral del Proyecto',
      entregaOrigen: 'Consolidado',
      resumenBase:
        'Sintetiza la viabilidad técnica, logística, financiera y de seguridad industrial de Torre 1 Montaña, verificando la coherencia entre la capacidad instalada de las plantas en obra, el ritmo de ciclo semanal de formaleta, la Curva S de inversión directa y los protocolos obligatorios SST.',
      puntosClave: [
        'Coherencia verificada entre volumen diario bombeable, patio de acero y cronograma.',
        'Trazabilidad completa 5D desde plano APO hasta costo unitario ejecutado.',
        'Documento compilado listo para comité directivo y aprobación de interventoría.'
      ]
    }
  ]
};
