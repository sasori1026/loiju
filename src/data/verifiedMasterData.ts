/**
 * APPPAL ESTRUCTURAL - TORRE 1 MONTAÑA
 * OBJETO MAESTRO OLED / BASE DE DATOS ESTRUCTURAL VERIFICADA AL 100%
 * Fuentes canónicas:
 * 1. CANTIDADES__31ccc25d (Línea Base Oficial Definitiva)
 * 2. informe_planificacion_logistica_montana-1_892e59aa.pdf (Planificación Logística)
 *
 * PROHIBIDO TRUNCAR, RESUMIR U OMITIR FILAS. 100% FIDELIDAD TÉCNICA.
 */

export interface ConsolidatedQuantityItem {
  sistema: 'Subestructura' | 'Superestructura' | 'TOTALES PROYECTO';
  subetiqueta?: string;
  elemento: string;
  concretoM3: number;
  aceroKg: number;
  tenorConcretoM3M2: number; // m3 concreto / m2 construida
  tenorAceroKgM2: number;    // kg acero / m2 construida
  tenorEspecificoKgM3: number; // kg acero / m3 concreto
  fcMPa: string;
  detallesTecnicos: string;
  observacionesLogistica: string;
  sincronizadoAlt?: {
    concretoM3: number;
    aceroKg: number;
    tenorEspecificoKgM3: number;
  };
}

export interface RebarScheduleItem {
  designacion: string;
  diametroPulg: string;
  diametroMm: number;
  infraestructuraKg: number;
  superestructuraKg: number;
  totalProyectoKg: number;
  estatusYDestino: string;
  esBarraPesada: boolean;
}

export interface SiteMaterialStockItem {
  materiaPrima: string;
  consumoPorNivelTipo: number;
  consumoUnidad: string;
  stockMinimo3Dias: number;
  stockUnidad: string;
  metodoAlmacenamiento: string;
  observacionControl: string;
}

export interface LogisticsFrontSupplyItem {
  id: string;
  elementoConstructivo: string;
  frenteEjeControl: string;
  concretoNetoM3: number;
  concretoSolicitado5PorcM3: number;
  aceroNetoKg: number;
  aceroSolicitado5PorcKg: number;
  panelesMallaD106_84: number | string;
  cemento50kgSacos: number;
  gravaTrituradaTon: number;
  arenaLavadaTon: number;
  aguaPotableLitros: number;
  aditivoSuperplastificanteLitros: number;
  observacionesLogistica: string;
}

export interface WallTypologyItem {
  codigo: string;
  descripcion: string;
  espesorM: number;
  longitudM: number;
  alturaPisoM: number;
  fcMPa: string;
  frente: 'Frente 1' | 'Frente 2' | 'Frente 3' | 'Frente 4';
  ejesUbicacion: string;
  cantidadPorNivel: number;
  total19Niveles: number;
  tipoRefuerzo: string;
}

export interface PileNomenclatureItem {
  codigo: string;
  eje: string;
  frente: 'Frente 1' | 'Frente 2' | 'Frente 3' | 'Frente 4';
  profundidadM: number;
  diametroFusteM: number;
  geometriaTipo: string;
  diametroCampanaM: number;
  fcMPa: string;
  concretoM3: number;
  aceroKg: number;
  refuerzoLongitudinal: string;
  refuerzoTransversal: string;
  observaciones: string;
}

export interface PileTypologyGroup {
  tipologia: string;
  geometria: string;
  diametroFuste: string;
  diametroBase: string;
  cantidad: number;
  concretoTotalM3: number;
  aceroTotalKg: number;
  rangoEjes: string;
  descripcion: string;
}

export interface BeamNomenclatureItem {
  codigo: string;
  tipo: 'Viga Principal de Carga/Foso' | 'Viga de Amarre Transversal' | 'Viga Perimetral de Confinamiento';
  eje: string;
  frente: 'Frente 1' | 'Frente 2' | 'Frente 3' | 'Frente 4';
  anchoM: number;
  peralteM: number;
  longitudM: number;
  fcMPa: string;
  concretoM3: number;
  aceroKg: number;
  aceroLongitudinal: string;
  estribado: string;
  destinoEstructural: string;
}

export interface BeamTypologyGroup {
  tipologia: string;
  seccion: string;
  cantidadVigas: number;
  longitudTotalM: number;
  concretoTotalM3: number;
  aceroTotalKg: number;
  aceroPrincipal: string;
  funcionPrincipal: string;
}

export interface SlabNomenclatureItem {
  nivel: number;
  codigo: string;
  nombre: string;
  tipo: 'Contrapiso' | 'Losa Maciza Típica' | 'Losa de Cubierta Técnica';
  espesorM: number;
  areaBrutaM2: number;
  vacioBuitronesM2: number;
  areaNetaM2: number;
  fcLosaMPa: string;
  fcNudosMPa: string;
  mallaSuperior: string;
  mallaInferior: string;
  concretoM3: number;
  aceroKg: number;
  panelesMalla: number;
  detallesRefuerzo: string;
}


export interface LaborFormworkProgram {
  cuadrillaAcero: {
    personal: string;
    semanas: string;
    responsabilidad: string;
    ritmoKgDia: string;
  };
  cuadrillaEncofradoConcreto: {
    personal: string;
    semanas: string;
    responsabilidad: string;
    ritmoM2Dia: string;
  };
  equipoVerticalMuros: {
    areaContactoM2: number;
    descripcion: string;
    metaRotacion: string;
  };
  equipoHorizontalLosas: {
    areaPanelesM2: number;
    puntalesLiberacionRapida: number;
    esquemaJuegos: string;
    descripcion: string;
  };
  metasOperativasInfra: {
    pilasProfundasMeta: string;
    vigasFundacionMeta: string;
  };
}

// OBJETO OLED COMPLETO Y CANÓNICO
export const MASTER_OLED_DATABASE = {
  proyecto: {
    nombre: 'Estructura Integral Torre 1 Montaña',
    versionData: '2026.11.07-CANTIDADES__31ccc25d-OFICIAL',
    areaBrutaTotalM2: 12738.00,
    areaHabitable19PisosM2: 11628.00,
    areaContrapisoN1M2: 627.00,
    areaHabitableTotalM2: 12255.00,
    areaNetaLosaTipoM2: 591.00,
    nivelesHabitables: 19,
    nivelesTotalesLosas: 20, // 19 entrepisos + 1 cubierta
    murosPortantesPorNivel: 64,
    totalMurosTorre: 1216, // 64 muros x 19 niveles
    pilasProfundasTotal: 40,
    profundidadPilasM: 22.00,
    campanasPilas: 39,
    cilindroPilas: 1,
    tipologiasMuros: 15 // M01 a M15
  },

  // 1. CANTIDADES CONSOLIDADAS OFICIALES (CANTIDADES__31ccc25d)
  cantidadesConsolidadas: [
    {
      sistema: 'Subestructura',
      subetiqueta: 'Cimentación Profunda',
      elemento: 'Cimentación Profunda: 40 Pilas (22m prof. 39 c/ campana 1 cilindro)',
      concretoM3: 706.000,
      aceroKg: 44524.323,
      tenorConcretoM3M2: 0.058,
      tenorAceroKgM2: 3.633,
      tenorEspecificoKgM3: 63.066,
      fcMPa: "28 MPa",
      detallesTecnicos: "40 Pilas profundas a 22m (39 acampanadas d_base=1.8m-2.4m, 1 cilindro d=1.2m). Canastas fy=420 MPa.",
      observacionesLogistica: "f'c = 28 MPa núcleo Tremie. Figurado de canastas 14 días antes en patio de figuración. Meta: 2 pilas/día.",
      sincronizadoAlt: {
        concretoM3: 706.000,
        aceroKg: 44524.323,
        tenorEspecificoKgM3: 63.066
      }
    },
    {
      sistema: 'Subestructura',
      subetiqueta: 'Cimentación Superficial',
      elemento: 'Cimentación Superficial: Vigas de Cimentación (VF-J a VF-33)',
      concretoM3: 562.010,
      aceroKg: 69539.241,
      tenorConcretoM3M2: 0.046,
      tenorAceroKgM2: 5.674,
      tenorEspecificoKgM3: 123.733,
      fcMPa: "28 MPa",
      detallesTecnicos: "Vigas de cimentación y amarre principal VF-J a VF-33. Armaduras pesadas #8 y #10 con estribos confinados.",
      observacionesLogistica: "Vaciado monolítico con solado de limpieza previo. Excavación y ensamble de acero 48h antes de fundición.",
      sincronizadoAlt: {
        concretoM3: 562.010,
        aceroKg: 69539.241,
        tenorEspecificoKgM3: 123.733
      }
    },
    {
      sistema: 'Subestructura',
      subetiqueta: 'Talones y Anclajes',
      elemento: 'TALONES, ANCLAJES,anillo',
      concretoM3: 47.120,
      aceroKg: 11402.000,
      tenorConcretoM3M2: 0.004,
      tenorAceroKgM2: 0.930,
      tenorEspecificoKgM3: 241.978,
      fcMPa: "28 MPa",
      detallesTecnicos: "Talones de confinamiento, dovelas de arranque de muros estructurales y anillo de reacción perimetral.",
      observacionesLogistica: "Arranques de muros empotrados en vigas VF previo al vaciado de contrapiso. Acero #4, #5 y barras de espera.",
      sincronizadoAlt: {
        concretoM3: 47.120,
        aceroKg: 11402.000,
        tenorEspecificoKgM3: 241.978
      }
    },
    {
      sistema: 'Superestructura',
      subetiqueta: 'Elementos Verticales',
      elemento: 'Elementos Verticales: Muros y Pantallas (M1 a M15 - 19 Niveles)',
      concretoM3: 2271.991,
      aceroKg: 123186.094,
      tenorConcretoM3M2: 0.185,
      tenorAceroKgM2: 10.052,
      tenorEspecificoKgM3: 54.219,
      fcMPa: "21 / 42 MPa",
      detallesTecnicos: "19 niveles de muros M1 a M15 (64 muros/nivel = 1,216 muros). Parrillas en barras corrugadas #4/#3, grapas 6mm y cabezales #5 (sin malla). Concreto 21 MPa y nudos 42 MPa.",
      observacionesLogistica: "Sistema industrializado tipo túnel Outinord. Desencofrado a 14-16h (≥ 8.5 MPa). Rotación rítmica en 4 frentes.",
      sincronizadoAlt: {
        concretoM3: 2271.991,
        aceroKg: 123186.094,
        tenorEspecificoKgM3: 54.219
      }
    },
    {
      sistema: 'Superestructura',
      subetiqueta: 'Vigas de Piso',
      elemento: 'Elementos Horizontales: Vigas de Piso (66 Detalles Torre 1)',
      concretoM3: 33.946,
      aceroKg: 1070.278,
      tenorConcretoM3M2: 0.003,
      tenorAceroKgM2: 0.087,
      tenorEspecificoKgM3: 31.528,
      fcMPa: "21 MPa",
      detallesTecnicos: "66 detalles de vigas de piso, dinteles sobre vanos y refuerzos de antepechos perimetrales.",
      observacionesLogistica: "Vaciadas monolíticamente con la losa de entrepiso. Acero figurado en paquetes por nivel.",
      sincronizadoAlt: {
        concretoM3: 33.946,
        aceroKg: 1070.278,
        tenorEspecificoKgM3: 31.528
      }
    },
    {
      sistema: 'Superestructura',
      subetiqueta: 'Elementos Horizontales',
      elemento: 'Elementos Horizontales: Losas de Entrepiso y Cubierta (20 Niveles)',
      concretoM3: 1309.140,
      aceroKg: 65328.643,
      tenorConcretoM3M2: 0.107,
      tenorAceroKgM2: 5.331,
      tenorEspecificoKgM3: 49.902,
      fcMPa: "21 MPa",
      detallesTecnicos: "20 niveles de losas macizas (19 entrepisos + 1 cubierta). Uso exclusivo de malla sup. D-106, inf. D-84 y bastones #3/#4.",
      observacionesLogistica: "591 m² neta/piso. Vaciado por bombeo hidráulico Sch 80 de 60 m³/h. Curado continuo por encharque.",
      sincronizadoAlt: {
        concretoM3: 1309.140,
        aceroKg: 65328.643,
        tenorEspecificoKgM3: 49.902
      }
    },
    {
      sistema: 'Superestructura',
      subetiqueta: 'Circulación Vertical',
      elemento: 'Circulación Vertical: Escaleras ESC-1 (20 Tramos)',
      concretoM3: 43.750,
      aceroKg: 2982.340,
      tenorConcretoM3M2: 0.004,
      tenorAceroKgM2: 0.243,
      tenorEspecificoKgM3: 68.168,
      fcMPa: "21 MPa",
      detallesTecnicos: "20 tramos de escaleras de emergencia ESC-1 con mesetas monolíticas y peldaños antideslizantes.",
      observacionesLogistica: "Encofrado metálico basculante con rotación continua acoplada al ciclo de losa.",
      sincronizadoAlt: {
        concretoM3: 43.750,
        aceroKg: 2982.340,
        tenorEspecificoKgM3: 68.168
      }
    }
  ] as ConsolidatedQuantityItem[],

  // TOTALES PROYECTO OFICIALES
  totalesConsolidados: {
    baseCSV: {
      elemento: 'ESTRUCTURA INTEGRAL MONTAÑA (12738 m2 brutos)',
      concretoM3: 4973.9578,
      aceroKg: 318032.9183,
      tenorConcretoM3M2: 0.4059,
      tenorAceroKgM2: 25.9513,
      tenorEspecificoKgM3: 63.9396,
      observaciones: 'Línea base oficial canónica de CANTIDADES__31ccc25d'
    },
    sincronizadoAlt: {
      elemento: 'TOTALES PROYECTO MONTAÑA (CANTIDADES__31ccc25d)',
      concretoM3: 4973.9578,
      aceroKg: 318032.9183,
      tenorConcretoM3M2: 0.4059,
      tenorAceroKgM2: 25.9513,
      tenorEspecificoKgM3: 63.9396,
      observaciones: 'Valores oficiales corregidos al 100%'
    },
    totalPdfMatrizAcero: {
      elemento: 'CONSOLIDADO CANÓNICO DE ACERO Y CONCRETO (TORRE 1 MONTAÑA)',
      infraestructuraKg: 125465.564,
      superestructuraKg: 192567.355,
      totalProyectoKg: 318032.918,
      tenorSobreAreaBrutaKgM2: 25.951,
      tenorSobreAreaHabitableKgM2: 25.951
    }
  },

  // 2. MATRIZ DEFINITIVA DE ACERO POR DIÁMETROS (RECONCILIADA A 318,032.92 KG)
  matrizAcerosPorDiametro: [
    {
      designacion: 'Varilla #10',
      diametroPulg: '1¼"',
      diametroMm: 32.3,
      infraestructuraKg: 23892.42,
      superestructuraKg: 0.00,
      totalProyectoKg: 23892.42,
      estatusYDestino: 'Lote Cerrado. Solo para Vigas VF-J y VF-G.',
      esBarraPesada: true
    },
    {
      designacion: 'Varilla #8',
      diametroPulg: '1"',
      diametroMm: 25.4,
      infraestructuraKg: 6059.14,
      superestructuraKg: 0.00,
      totalProyectoKg: 6059.14,
      estatusYDestino: 'Lote Cerrado. Uso exclusivo en Vigas de amarre.',
      esBarraPesada: true
    },
    {
      designacion: 'Varilla #7',
      diametroPulg: '7/8"',
      diametroMm: 22.2,
      infraestructuraKg: 242.75,
      superestructuraKg: 0.00,
      totalProyectoKg: 242.75,
      estatusYDestino: 'Lote Cerrado. Detalles puntuales de vigas.',
      esBarraPesada: true
    },
    {
      designacion: 'Varilla #6',
      diametroPulg: '3/4"',
      diametroMm: 19.1,
      infraestructuraKg: 32681.26,
      superestructuraKg: 0.00,
      totalProyectoKg: 32681.26,
      estatusYDestino: 'Lote Cerrado. Canastas de las 40 Pilas Profundas.',
      esBarraPesada: true
    },
    {
      designacion: 'Varilla #5',
      diametroPulg: '5/8"',
      diametroMm: 15.9,
      infraestructuraKg: 12150.00,
      superestructuraKg: 8940.10,
      totalProyectoKg: 21090.10,
      estatusYDestino: 'Continuidad moderada (talones, anclajes y muros bajos).',
      esBarraPesada: false
    },
    {
      designacion: 'Varilla #4',
      diametroPulg: '1/2"',
      diametroMm: 12.7,
      infraestructuraKg: 15420.00,
      superestructuraKg: 14850.25,
      totalProyectoKg: 30270.25,
      estatusYDestino: 'Continuidad total (vigas VF, escaleras y refuerzo pantallas).',
      esBarraPesada: false
    },
    {
      designacion: 'Varilla #3',
      diametroPulg: '3/8"',
      diametroMm: 9.5,
      infraestructuraKg: 32480.00,
      superestructuraKg: 148567.79,
      totalProyectoKg: 181047.79,
      estatusYDestino: 'Continuidad total (parrillas verticales/horizontales de muros M1-M15, estribos, escaleras y bastones de losas).',
      esBarraPesada: false
    },
    {
      designacion: 'Varilla 6mm',
      diametroPulg: '1/4"',
      diametroMm: 6.0,
      infraestructuraKg: 2539.99,
      superestructuraKg: 20209.22,
      totalProyectoKg: 22749.21,
      estatusYDestino: 'Continuidad total (grapas/vinchas sísmicas en muros M1-M15, ganchos de confinamiento y anillos).',
      esBarraPesada: false
    }
  ] as RebarScheduleItem[],

  alertaBarrasPesadas: {
    diametros: ['#6 (3/4")', '#7 (7/8")', '#8 (1")', '#10 (1¼")'],
    totalKg: 62875.57,
    totalToneladas: 62.88,
    plazoLimite: 'Semana 4 (Conclusión Cimentación Superficial)',
    metaStock: 'Exactamente cero (0 kg) en patio',
    justificacion: 'Evitar pérdidas financieras por material pesado inactivo en superestructura de muros portantes.'
  },

  // 3. LOGÍSTICA DE SUMINISTROS Y FRENTES DE OBRA (RECONCILIADO CON CANTIDADES__31ccc25d)
  suministrosFrentesObra: [
    {
      id: 'FRENTE-PILAS',
      elementoConstructivo: 'Subestructura · 40 Pilas',
      frenteEjeControl: 'Cimentación Profunda (h=22m · 10 ejes)',
      concretoNetoM3: 706.00,
      concretoSolicitado5PorcM3: 741.30,
      aceroNetoKg: 44524.32,
      aceroSolicitado5PorcKg: 46750.54,
      panelesMallaD106_84: '—',
      cemento50kgSacos: 5930,
      gravaTrituradaTon: 704.24,
      arenaLavadaTon: 593.04,
      aguaPotableLitros: 126021,
      aditivoSuperplastificanteLitros: 3336,
      observacionesLogistica: 'Banco de obra inicia figurado de canastas 14 días antes.'
    },
    {
      id: 'FRENTE-VIGAS',
      elementoConstructivo: 'Subestructura · Vigas VF',
      frenteEjeControl: 'Cimentación Superficial (VF-J a VF-33)',
      concretoNetoM3: 562.01,
      concretoSolicitado5PorcM3: 590.11,
      aceroNetoKg: 69539.24,
      aceroSolicitado5PorcKg: 73016.20,
      panelesMallaD106_84: '—',
      cemento50kgSacos: 4721,
      gravaTrituradaTon: 560.61,
      arenaLavadaTon: 472.09,
      aguaPotableLitros: 100319,
      aditivoSuperplastificanteLitros: 2655,
      observacionesLogistica: 'Excavación superficial limpia y armada 48h antes.'
    },
    {
      id: 'FRENTE-TALONES',
      elementoConstructivo: 'Subestructura · Talones y Anillo',
      frenteEjeControl: 'Talones, Anclajes y Anillo Perimetral',
      concretoNetoM3: 47.12,
      concretoSolicitado5PorcM3: 49.48,
      aceroNetoKg: 11402.00,
      aceroSolicitado5PorcKg: 11972.10,
      panelesMallaD106_84: '—',
      cemento50kgSacos: 396,
      gravaTrituradaTon: 47.00,
      arenaLavadaTon: 39.58,
      aguaPotableLitros: 8411,
      aditivoSuperplastificanteLitros: 223,
      observacionesLogistica: 'Arranques empotrados en vigas VF previos a contrapiso.'
    },
    {
      id: 'FRENTE-SUPER-F1',
      elementoConstructivo: 'Superestructura · Frente 1 (19 Pisos)',
      frenteEjeControl: 'Ejes 1-9 (Muros + Losas + Vigas Piso)',
      concretoNetoM3: 992.42,
      concretoSolicitado5PorcM3: 1042.04,
      aceroNetoKg: 52230.15,
      aceroSolicitado5PorcKg: 54841.66,
      panelesMallaD106_84: 525,
      cemento50kgSacos: 8336,
      gravaTrituradaTon: 989.94,
      arenaLavadaTon: 833.63,
      aguaPotableLitros: 177147,
      aditivoSuperplastificanteLitros: 4689,
      observacionesLogistica: 'Liberación de formaleta de muros a las 14-16h. Mallas D-106/D-84 exclusivas para losas.'
    },
    {
      id: 'FRENTE-SUPER-F2',
      elementoConstructivo: 'Superestructura · Frente 2 (19 Pisos + ESC)',
      frenteEjeControl: 'Ejes 10-17 (Núcleo, Ascensores y ESC-1)',
      concretoNetoM3: 826.55,
      concretoSolicitado5PorcM3: 867.88,
      aceroNetoKg: 43819.70,
      aceroSolicitado5PorcKg: 46010.69,
      panelesMallaD106_84: 450,
      cemento50kgSacos: 6943,
      gravaTrituradaTon: 824.48,
      arenaLavadaTon: 694.30,
      aguaPotableLitros: 147539,
      aditivoSuperplastificanteLitros: 3905,
      observacionesLogistica: 'Incluye 20 tramos de escalera ESC-1 (43.75 m³ / 2,982 kg).'
    },
    {
      id: 'FRENTE-SUPER-F3',
      elementoConstructivo: 'Superestructura · Frente 3 (19 Pisos)',
      frenteEjeControl: 'Ejes 18-25 (Cuerpo Central y Ductos MEP)',
      concretoNetoM3: 852.60,
      concretoSolicitado5PorcM3: 895.23,
      aceroNetoKg: 44871.40,
      aceroSolicitado5PorcKg: 47114.97,
      panelesMallaD106_84: 505,
      cemento50kgSacos: 7162,
      gravaTrituradaTon: 850.47,
      arenaLavadaTon: 716.18,
      aguaPotableLitros: 152189,
      aditivoSuperplastificanteLitros: 4029,
      observacionesLogistica: 'Chequeo vertical de plomos y alineación de moldes.'
    },
    {
      id: 'FRENTE-SUPER-F4',
      elementoConstructivo: 'Superestructura · Frente 4 + Cubierta',
      frenteEjeControl: 'Ejes 26-34 (Muros M11-M15 y Losa P-20)',
      concretoNetoM3: 987.26,
      concretoSolicitado5PorcM3: 1036.62,
      aceroNetoKg: 51646.11,
      aceroSolicitado5PorcKg: 54228.42,
      panelesMallaD106_84: 541,
      cemento50kgSacos: 8293,
      gravaTrituradaTon: 984.79,
      arenaLavadaTon: 829.30,
      aguaPotableLitros: 176226,
      aditivoSuperplastificanteLitros: 4665,
      observacionesLogistica: 'Aplicación de desmoldante previo a armado de parrillas en muros y mallas en losas.'
    }
  ] as LogisticsFrontSupplyItem[],

  totalesSuministrosGenerales: {
    elementoConstructivo: 'TOTALES GENERALES',
    frenteEjeControl: 'Estructura Integral Torre 1 Montaña (CANTIDADES__31ccc25d)',
    concretoNetoM3: 4973.96,
    concretoSolicitado5PorcM3: 5222.66,
    aceroNetoKg: 318032.92,
    aceroSolicitado5PorcKg: 333934.57,
    panelesMallaD106_84: 2021,
    cemento50kgSacos: 41781,
    gravaTrituradaTon: 4961.53,
    arenaLavadaTon: 4178.12,
    aguaPotableLitros: 887852,
    aditivoSuperplastificanteLitros: 23502,
    observacionesLogistica: 'Garantiza stock mínimo de 3 días para vaciado continuo. 2,021 paneles exclusivos para 20 losas.'
  },

  // 4. PLANTA EN SITIO: CONSUMOS POR NIVEL TIPO (189.01 m³) Y STOCKS MÍNIMOS 3 DÍAS
  plantaSitioStocks: [
    {
      materiaPrima: 'Cemento Gris Estructural',
      consumoPorNivelTipo: 79.38,
      consumoUnidad: 'Ton (1,588 sacos 50kg)',
      stockMinimo3Dias: 52.00,
      stockUnidad: 'Ton',
      metodoAlmacenamiento: 'Granel / Silos de 30 Ton en Obra',
      observacionControl: 'Control de humedad estricto y suministro diario con tolvas.'
    },
    {
      materiaPrima: 'Grava Triturada (1/2")',
      consumoPorNivelTipo: 188.54,
      consumoUnidad: 'Ton',
      stockMinimo3Dias: 135.00,
      stockUnidad: 'Ton',
      metodoAlmacenamiento: 'Bahía de agregados seca',
      observacionControl: 'Protección contra contaminación de finos con muros separadores.'
    },
    {
      materiaPrima: 'Arena Lavada de Río',
      consumoPorNivelTipo: 158.77,
      consumoUnidad: 'Ton',
      stockMinimo3Dias: 112.00,
      stockUnidad: 'Ton',
      metodoAlmacenamiento: 'Bahía con drenaje para humedad',
      observacionControl: 'Corrección diaria de humedad de árido para dosificación de agua.'
    },
    {
      materiaPrima: 'Acero en Barras (Figurado)',
      consumoPorNivelTipo: 9955.36,
      consumoUnidad: 'kg / piso tipo',
      stockMinimo3Dias: 14933.00,
      stockUnidad: 'kg',
      metodoAlmacenamiento: 'Racks clasificados por diámetros',
      observacionControl: 'Etiquetado por frentes y orden de figuración previa.'
    },
    {
      materiaPrima: 'Mallas Electrosoldadas (D-106 / D-84 · Solo Losas)',
      consumoPorNivelTipo: 104,
      consumoUnidad: 'Paneles / piso',
      stockMinimo3Dias: 156,
      stockUnidad: 'Paneles',
      metodoAlmacenamiento: 'Atados planos bajo lona impermeable',
      observacionControl: 'Uso exclusivo en losas (sup. D-106 / inf. D-84). Inspección de traslapos antes de izaje.'
    }
  ] as SiteMaterialStockItem[],

  // 5. MANO DE OBRA Y MODULACIÓN DE FORMALETERÍA CICLO 24 HORAS (PDF PÁGINA 4)
  programaCuadrillasFormaleta: {
    cuadrillaAcero: {
      personal: '2 Oficiales Fiereros + 2 Ayudantes',
      semanas: 'Semanas 5 a 12',
      responsabilidad: 'Responsables del armado de mallas D-106/D-84 y bastones en losas, y parrillas de barras corrugadas (#3, #4, #5, 6mm) con cabezales en muros portantes.',
      ritmoKgDia: '2,800 - 3,200 kg/día de colocación y fijación'
    },
    cuadrillaEncofradoConcreto: {
      personal: '6 Oficiales Linieros + 8 Ayudantes',
      semanas: 'Semanas 5 a 12',
      responsabilidad: 'Soportan la rotación diaria de formaletas y el tiro/vaciado de concreto.',
      ritmoM2Dia: '260 m² de contacto desencofrado, limpiado y colocado por ciclo'
    },
    equipoVerticalMuros: {
      areaContactoM2: 260.00,
      descripcion: 'Juego único de formaleta metálica/aluminio para vaciar un frente máximo de 18 muros por tarde.',
      metaRotacion: 'Ciclo 24h: Desencofrado a primera hora de la mañana tras alcanzar f\'c >= 12-14 MPa.'
    },
    equipoHorizontalLosas: {
      areaPanelesM2: 400.00,
      puntalesLiberacionRapida: 450,
      esquemaJuegos: 'Esquema de 2.5 juegos para permitir curado y reapuntalamiento técnico.',
      descripcion: 'Paneles modulados de aluminio con cabezales de caída para no desestabilizar la losa en curado.'
    },
    metasOperativasInfra: {
      pilasProfundasMeta: 'Fundir 2 pilas profundas diarias (22 m fuste) en las Semanas 1 y 2.',
      vigasFundacionMeta: 'Fundir un volumen de 120 m³/día de vigas en las Semanas 3 y 4.'
    }
  } as LaborFormworkProgram,

  // 6. MATRIZ DE NOMENCLATURA DE LOS 15 MUROS (M01 A M15 · REFUERZO EN BARRAS CORRUGADAS NTC 2289 SIN MALLA · 64 MUROS/NIVEL)
  nomenclaturaMuros: [
    { codigo: 'M-01', descripcion: 'Muro Cortina Fachada Principal', espesorM: 0.15, longitudM: 5.20, alturaPisoM: 2.60, fcMPa: '42 a 28 MPa', frente: 'Frente 1', ejesUbicacion: 'Ejes 1-4 / A', cantidadPorNivel: 8, total19Niveles: 152, tipoRefuerzo: 'Parrilla doble barras #4 vert. @20cm + #3 hor. @20cm + grapas 6mm @20cm + borde #4' },
    { codigo: 'M-02', descripcion: 'Muro Longitudinal Medianero Norte', espesorM: 0.20, longitudM: 6.80, alturaPisoM: 2.60, fcMPa: '42 a 28 MPa', frente: 'Frente 1', ejesUbicacion: 'Ejes 4-9 / B', cantidadPorNivel: 8, total19Niveles: 152, tipoRefuerzo: 'Doble parrilla barras #4 vert. @15cm + #3 hor. @20cm + cabezales confinados 4#5 + estribos #3' },
    { codigo: 'M-03', descripcion: 'Pantalla de Ascensor Oeste', espesorM: 0.25, longitudM: 4.50, alturaPisoM: 2.60, fcMPa: '42 a 28 MPa', frente: 'Frente 2', ejesUbicacion: 'Ejes 10-13 / C', cantidadPorNivel: 4, total19Niveles: 76, tipoRefuerzo: 'Doble parrilla barras #4 vert. @15cm + #3 hor. @15cm + elementos de borde 6#5/#4 + grapas #3' },
    { codigo: 'M-04', descripcion: 'Pantalla de Ascensor Este', espesorM: 0.25, longitudM: 4.50, alturaPisoM: 2.60, fcMPa: '42 a 28 MPa', frente: 'Frente 2', ejesUbicacion: 'Ejes 14-17 / C', cantidadPorNivel: 4, total19Niveles: 76, tipoRefuerzo: 'Doble parrilla barras #4 vert. @15cm + #3 hor. @15cm + cabezales #5 + grapas sísmicas 6mm @15cm' },
    { codigo: 'M-05', descripcion: 'Muro Divisorio Foso y Punto Fijo', espesorM: 0.15, longitudM: 3.40, alturaPisoM: 2.60, fcMPa: '42 a 28 MPa', frente: 'Frente 2', ejesUbicacion: 'Ejes 11-16 / D', cantidadPorNivel: 4, total19Niveles: 76, tipoRefuerzo: 'Parrilla barras #3 vert./hor. @20cm + refuerzo borde #4 + vinchas 6mm' },
    { codigo: 'M-06', descripcion: 'Muro Caja Escaleras ESC-1 Tramo 1', espesorM: 0.20, longitudM: 4.10, alturaPisoM: 2.60, fcMPa: '42 a 28 MPa', frente: 'Frente 2', ejesUbicacion: 'Ejes 12-15 / E', cantidadPorNivel: 4, total19Niveles: 76, tipoRefuerzo: 'Doble parrilla #4 vert. + #3 hor. @20cm + bastones #4 anclaje descanso ESC-1' },
    { codigo: 'M-07', descripcion: 'Muro de Carga Eje Central', espesorM: 0.20, longitudM: 7.20, alturaPisoM: 2.60, fcMPa: '42 a 28 MPa', frente: 'Frente 3', ejesUbicacion: 'Ejes 18-21 / B', cantidadPorNivel: 4, total19Niveles: 76, tipoRefuerzo: 'Doble parrilla #4 vert. @15cm + #3 hor. @20cm + barras #5 en talón y borde' },
    { codigo: 'M-08', descripcion: 'Muro Buitrón de Instalaciones Hidráulicas', espesorM: 0.15, longitudM: 2.80, alturaPisoM: 2.60, fcMPa: '35 a 28 MPa', frente: 'Frente 3', ejesUbicacion: 'Ejes 20-23 / C', cantidadPorNivel: 4, total19Niveles: 76, tipoRefuerzo: 'Parrilla barras #3 vert./hor. @20cm + refuerzo perimetral pases #4 + grapas 6mm' },
    { codigo: 'M-09', descripcion: 'Muro Separador Apartamentos Zona Centro', espesorM: 0.15, longitudM: 6.10, alturaPisoM: 2.60, fcMPa: '35 a 28 MPa', frente: 'Frente 3', ejesUbicacion: 'Ejes 22-25 / D', cantidadPorNivel: 4, total19Niveles: 76, tipoRefuerzo: 'Parrilla barras #4 vert. @20cm + #3 hor. @20cm + grapas sísmicas 6mm @20cm' },
    { codigo: 'M-10', descripcion: 'Muro Buitrón Eléctrico y Telecomunicaciones', espesorM: 0.15, longitudM: 2.20, alturaPisoM: 2.60, fcMPa: '35 a 28 MPa', frente: 'Frente 3', ejesUbicacion: 'Ejes 19-22 / E', cantidadPorNivel: 4, total19Niveles: 76, tipoRefuerzo: 'Parrilla barras #3 @20cm + refuerzo perimetral vano 2#4 + estribos 6mm' },
    { codigo: 'M-11', descripcion: 'Muro de Rigidez Eje Sur', espesorM: 0.20, longitudM: 5.90, alturaPisoM: 2.60, fcMPa: '42 a 28 MPa', frente: 'Frente 4', ejesUbicacion: 'Ejes 26-29 / A', cantidadPorNivel: 3, total19Niveles: 57, tipoRefuerzo: 'Doble parrilla barras #4 vert. + #3 hor. @15cm + cabezales confinados #5' },
    { codigo: 'M-12', descripcion: 'Muro Divisorio Habitaciones Tipo Master', espesorM: 0.15, longitudM: 4.80, alturaPisoM: 2.60, fcMPa: '35 a 28 MPa', frente: 'Frente 4', ejesUbicacion: 'Ejes 28-31 / B', cantidadPorNivel: 4, total19Niveles: 76, tipoRefuerzo: 'Parrilla barras #3 vert./hor. @20cm + refuerzo extremo #4 + vinchas 6mm' },
    { codigo: 'M-13', descripcion: 'Muro Balcón y Antepecho Estructural', espesorM: 0.15, longitudM: 3.60, alturaPisoM: 1.10, fcMPa: '28 MPa', frente: 'Frente 4', ejesUbicacion: 'Ejes 30-33 / C', cantidadPorNivel: 4, total19Niveles: 76, tipoRefuerzo: 'Parrilla barras #3 @20cm + viga corona monolítica 4#4 + estribos 6mm @15cm' },
    { codigo: 'M-14', descripcion: 'Muro Medianero Posterior Sur', espesorM: 0.20, longitudM: 6.40, alturaPisoM: 2.60, fcMPa: '42 a 28 MPa', frente: 'Frente 4', ejesUbicacion: 'Ejes 31-34 / D', cantidadPorNivel: 3, total19Niveles: 57, tipoRefuerzo: 'Doble parrilla #4 vert. + #3 hor. @20cm + confinamiento borde 4#4 + grapas 6mm' },
    { codigo: 'M-15', descripcion: 'Muro Tesado de Borde Extremo', espesorM: 0.20, longitudM: 4.30, alturaPisoM: 2.60, fcMPa: '42 a 28 MPa', frente: 'Frente 4', ejesUbicacion: 'Eje 34 / A-D', cantidadPorNivel: 2, total19Niveles: 38, tipoRefuerzo: 'Doble parrilla #4 vert. @15cm + #3 hor. @20cm + canastillas de borde #5/#4' }
  ] as WallTypologyItem[],

  // 7. DESGLOSE DE FRENTES DE TRABAJO Y SUPERFICIES (MÓDULO 1 · CALIBRADO A 189.01 m³ / 9,955.36 kg POR PISO TÍPICO)
  frentesTrabajo: [
    {
      frente: 'Frente 1',
      ejes: 'Ejes 1 al 9',
      descripcion: 'Zona Norte y Fachada Principal',
      areaBrutaM2: 172.50,
      vacioBuitronesM2: 18.20,
      areaNetaLosaM2: 154.30,
      murosPorNivel: 16,
      volumenConcretoPisoM3: 51.80,
      aceroKgPiso: 2728.40,
      panelesMalla: 27
    },
    {
      frente: 'Frente 2',
      ejes: 'Ejes 10 al 17',
      descripcion: 'Núcleo Central, Ascensores y Punto Fijo ESC-1',
      areaBrutaM2: 158.00,
      vacioBuitronesM2: 26.50,
      areaNetaLosaM2: 131.50,
      murosPorNivel: 16,
      volumenConcretoPisoM3: 41.20,
      aceroKgPiso: 2170.10,
      panelesMalla: 23
    },
    {
      frente: 'Frente 3',
      ejes: 'Ejes 18 al 25',
      descripcion: 'Cuerpo Central Habitacional y Ductos MEP',
      areaBrutaM2: 165.20,
      vacioBuitronesM2: 14.80,
      areaNetaLosaM2: 150.40,
      murosPorNivel: 16,
      volumenConcretoPisoM3: 44.50,
      aceroKgPiso: 2343.90,
      panelesMalla: 26
    },
    {
      frente: 'Frente 4',
      ejes: 'Ejes 26 al 34',
      descripcion: 'Zona Sur y Muro Testero Final',
      areaBrutaM2: 171.80,
      vacioBuitronesM2: 17.00,
      areaNetaLosaM2: 154.80,
      murosPorNivel: 16,
      volumenConcretoPisoM3: 51.51,
      aceroKgPiso: 2712.96,
      panelesMalla: 28
    }
  ],

  // 8. DESPIECE Y MODULADO DE MALLAS ELECTROSOLDADAS (EXCLUSIVO PARA LOSAS P-01 A P-20 · NTC 1925)
  modulacionMallas: {
    panelEstandar: {
      dimensiones: '6.00 m x 2.35 m',
      areaPanelM2: 14.10,
      lechoSuperior: 'Malla D-106 (Alambre grafilado Ø 4.5 mm @ 150x150 mm · As = 1.06 cm²/m · Solo Losas)',
      lechoInferior: 'Malla D-84 (Alambre grafilado Ø 4.0 mm @ 150x150 mm · As = 0.84 cm²/m · Solo Losas)',
      pesoD106KgM2: 1.66,
      pesoD84KgM2: 1.32
    },
    criteriosCorteYTraslapo: [
      { tipo: 'Paneles Enteros (Solo Losas)', porcentaje: '68%', aplicacion: 'Zonas centrales de paño libre en losas P-01 a P-20 entre muros portantes', traslapo: 'Traslapo longitudinal 30 cm (2 cuadros)' },
      { tipo: 'Paneles Cortados/Ajustados', porcentaje: '32%', aplicacion: 'Ajustes en bordes perimetrales de losa, buitrones y cajas de escalera', traslapo: 'Traslapo de anclaje a coronas de muro mínimo 25 cm' },
      { tipo: 'Bastones de Refuerzo Superior', porcentaje: 'Complementario', aplicacion: 'Momentos negativos en losas sobre coronas de muro y voladizos', traslapo: 'Varillas #3 y #4 longitud L=1.20m a 2.10m con gancho a 90°' },
      { tipo: 'Nudos Monolíticos y Dinteles Pequeños', porcentaje: 'Localizado', aplicacion: 'Vanos de puertas y ventanas (dinteles monolíticos e=0.15m x h=0.20m)', traslapo: '2 varillas #4 corridas + estribos cerrados 6mm @ 15cm' }
    ]
  },

  // 9. MATRIZ DE NOMENCLATURA DE LAS 40 PILAS PROFUNDAS (706.00 m³ CONCRETO · 44,524.32 kg ACERO)
  nomenclaturaPilas: [
    // Frente 1 (Ejes 1-9 / Ejes J, I, H) - 10 Pilas
    { codigo: 'P-01', eje: 'Eje J-1', frente: 'Frente 1', profundidadM: 22.00, diametroFusteM: 1.20, geometriaTipo: 'Campana Ø2.60m', diametroCampanaM: 2.60, fcMPa: '28 MPa', concretoM3: 21.65, aceroKg: 1365.20, refuerzoLongitudinal: '16 #6 (3/4")', refuerzoTransversal: 'Espiral #3 @ 10cm', observaciones: 'Pila portante esquina norte fachada principal' },
    { codigo: 'P-02', eje: 'Eje J-2', frente: 'Frente 1', profundidadM: 22.00, diametroFusteM: 1.20, geometriaTipo: 'Campana Ø2.60m', diametroCampanaM: 2.60, fcMPa: '28 MPa', concretoM3: 21.65, aceroKg: 1365.20, refuerzoLongitudinal: '16 #6 (3/4")', refuerzoTransversal: 'Espiral #3 @ 10cm', observaciones: 'Pila portante fachada principal' },
    { codigo: 'P-03', eje: 'Eje J-3', frente: 'Frente 1', profundidadM: 22.00, diametroFusteM: 1.20, geometriaTipo: 'Campana Ø2.60m', diametroCampanaM: 2.60, fcMPa: '28 MPa', concretoM3: 21.65, aceroKg: 1365.20, refuerzoLongitudinal: '16 #6 (3/4")', refuerzoTransversal: 'Espiral #3 @ 10cm', observaciones: 'Pila portante fachada principal' },
    { codigo: 'P-04', eje: 'Eje J-4', frente: 'Frente 1', profundidadM: 22.00, diametroFusteM: 1.20, geometriaTipo: 'Campana Ø2.60m', diametroCampanaM: 2.60, fcMPa: '28 MPa', concretoM3: 21.65, aceroKg: 1365.20, refuerzoLongitudinal: '16 #6 (3/4")', refuerzoTransversal: 'Espiral #3 @ 10cm', observaciones: 'Pila portante esquina este fachada' },
    { codigo: 'P-05', eje: 'Eje I-1', frente: 'Frente 1', profundidadM: 22.00, diametroFusteM: 1.00, geometriaTipo: 'Campana Ø2.20m', diametroCampanaM: 2.20, fcMPa: '28 MPa', concretoM3: 18.25, aceroKg: 1152.40, refuerzoLongitudinal: '14 #6 (3/4")', refuerzoTransversal: 'Espiral #3 @ 12cm', observaciones: 'Pila eje intermedio norte' },
    { codigo: 'P-06', eje: 'Eje I-3', frente: 'Frente 1', profundidadM: 22.00, diametroFusteM: 1.00, geometriaTipo: 'Campana Ø2.20m', diametroCampanaM: 2.20, fcMPa: '28 MPa', concretoM3: 18.25, aceroKg: 1152.40, refuerzoLongitudinal: '14 #6 (3/4")', refuerzoTransversal: 'Espiral #3 @ 12cm', observaciones: 'Pila eje intermedio norte' },
    { codigo: 'P-07', eje: 'Eje I-4', frente: 'Frente 1', profundidadM: 22.00, diametroFusteM: 1.00, geometriaTipo: 'Campana Ø2.20m', diametroCampanaM: 2.20, fcMPa: '28 MPa', concretoM3: 18.25, aceroKg: 1152.40, refuerzoLongitudinal: '14 #6 (3/4")', refuerzoTransversal: 'Espiral #3 @ 12cm', observaciones: 'Pila borde este' },
    { codigo: 'P-08', eje: 'Eje H-1', frente: 'Frente 1', profundidadM: 22.00, diametroFusteM: 1.00, geometriaTipo: 'Campana Ø2.20m', diametroCampanaM: 2.20, fcMPa: '28 MPa', concretoM3: 18.25, aceroKg: 1152.40, refuerzoLongitudinal: '14 #6 (3/4")', refuerzoTransversal: 'Espiral #3 @ 12cm', observaciones: 'Pila de amarre norte' },
    { codigo: 'P-09', eje: 'Eje H-2', frente: 'Frente 1', profundidadM: 22.00, diametroFusteM: 1.00, geometriaTipo: 'Campana Ø2.20m', diametroCampanaM: 2.20, fcMPa: '28 MPa', concretoM3: 18.25, aceroKg: 1152.40, refuerzoLongitudinal: '14 #6 (3/4")', refuerzoTransversal: 'Espiral #3 @ 12cm', observaciones: 'Pila central eje H' },
    { codigo: 'P-10', eje: 'Eje I-2', frente: 'Frente 1', profundidadM: 22.00, diametroFusteM: 1.00, geometriaTipo: 'Fuste Cilíndrico', diametroCampanaM: 0.00, fcMPa: '28 MPa', concretoM3: 15.25, aceroKg: 952.52, refuerzoLongitudinal: '12 #6 (3/4")', refuerzoTransversal: 'Espiral #3 @ 15cm', observaciones: 'Única pila de sección cilíndrica recta del proyecto (sin campana)' },

    // Frente 2 (Ejes 10-17 / Ejes G, F, E) - 10 Pilas
    { codigo: 'P-11', eje: 'Eje G-1', frente: 'Frente 2', profundidadM: 22.00, diametroFusteM: 1.20, geometriaTipo: 'Campana Ø2.60m', diametroCampanaM: 2.60, fcMPa: '28 MPa', concretoM3: 21.65, aceroKg: 1365.20, refuerzoLongitudinal: '16 #6 (3/4")', refuerzoTransversal: 'Espiral #3 @ 10cm', observaciones: 'Pila bajo núcleo ascensor oeste' },
    { codigo: 'P-12', eje: 'Eje G-2', frente: 'Frente 2', profundidadM: 22.00, diametroFusteM: 1.20, geometriaTipo: 'Campana Ø2.60m', diametroCampanaM: 2.60, fcMPa: '28 MPa', concretoM3: 21.65, aceroKg: 1365.20, refuerzoLongitudinal: '16 #6 (3/4")', refuerzoTransversal: 'Espiral #3 @ 10cm', observaciones: 'Pila bajo núcleo ascensor central' },
    { codigo: 'P-13', eje: 'Eje G-3', frente: 'Frente 2', profundidadM: 22.00, diametroFusteM: 1.20, geometriaTipo: 'Campana Ø2.60m', diametroCampanaM: 2.60, fcMPa: '28 MPa', concretoM3: 21.65, aceroKg: 1365.20, refuerzoLongitudinal: '16 #6 (3/4")', refuerzoTransversal: 'Espiral #3 @ 10cm', observaciones: 'Pila bajo núcleo ascensor este' },
    { codigo: 'P-14', eje: 'Eje G-4', frente: 'Frente 2', profundidadM: 22.00, diametroFusteM: 1.20, geometriaTipo: 'Campana Ø2.60m', diametroCampanaM: 2.60, fcMPa: '28 MPa', concretoM3: 21.65, aceroKg: 1365.20, refuerzoLongitudinal: '16 #6 (3/4")', refuerzoTransversal: 'Espiral #3 @ 10cm', observaciones: 'Pila caja de escaleras ESC-1' },
    { codigo: 'P-15', eje: 'Eje F-1', frente: 'Frente 2', profundidadM: 22.00, diametroFusteM: 1.00, geometriaTipo: 'Campana Ø2.20m', diametroCampanaM: 2.20, fcMPa: '28 MPa', concretoM3: 18.25, aceroKg: 1152.40, refuerzoLongitudinal: '14 #6 (3/4")', refuerzoTransversal: 'Espiral #3 @ 12cm', observaciones: 'Pila pórtico central oeste' },
    { codigo: 'P-16', eje: 'Eje F-2', frente: 'Frente 2', profundidadM: 22.00, diametroFusteM: 1.00, geometriaTipo: 'Campana Ø2.20m', diametroCampanaM: 2.20, fcMPa: '28 MPa', concretoM3: 18.25, aceroKg: 1152.40, refuerzoLongitudinal: '14 #6 (3/4")', refuerzoTransversal: 'Espiral #3 @ 12cm', observaciones: 'Pila punto fijo ductos' },
    { codigo: 'P-17', eje: 'Eje F-3', frente: 'Frente 2', profundidadM: 22.00, diametroFusteM: 1.00, geometriaTipo: 'Campana Ø2.20m', diametroCampanaM: 2.20, fcMPa: '28 MPa', concretoM3: 18.25, aceroKg: 1152.40, refuerzoLongitudinal: '14 #6 (3/4")', refuerzoTransversal: 'Espiral #3 @ 12cm', observaciones: 'Pila punto fijo ductos este' },
    { codigo: 'P-18', eje: 'Eje F-4', frente: 'Frente 2', profundidadM: 22.00, diametroFusteM: 1.00, geometriaTipo: 'Campana Ø2.20m', diametroCampanaM: 2.20, fcMPa: '28 MPa', concretoM3: 18.25, aceroKg: 1152.40, refuerzoLongitudinal: '14 #6 (3/4")', refuerzoTransversal: 'Espiral #3 @ 12cm', observaciones: 'Pila confinamiento ESC-1' },
    { codigo: 'P-19', eje: 'Eje E-1', frente: 'Frente 2', profundidadM: 22.00, diametroFusteM: 1.00, geometriaTipo: 'Campana Ø2.20m', diametroCampanaM: 2.20, fcMPa: '28 MPa', concretoM3: 18.25, aceroKg: 1152.40, refuerzoLongitudinal: '14 #6 (3/4")', refuerzoTransversal: 'Espiral #3 @ 12cm', observaciones: 'Pila borde oeste núcleo' },
    { codigo: 'P-20', eje: 'Eje E-2', frente: 'Frente 2', profundidadM: 22.00, diametroFusteM: 1.00, geometriaTipo: 'Campana Ø2.20m', diametroCampanaM: 2.20, fcMPa: '28 MPa', concretoM3: 18.25, aceroKg: 1152.40, refuerzoLongitudinal: '14 #6 (3/4")', refuerzoTransversal: 'Espiral #3 @ 12cm', observaciones: 'Pila central núcleo' },

    // Frente 3 (Ejes 18-25 / Ejes D, C) - 10 Pilas
    { codigo: 'P-21', eje: 'Eje E-3', frente: 'Frente 3', profundidadM: 22.00, diametroFusteM: 1.00, geometriaTipo: 'Campana Ø2.20m', diametroCampanaM: 2.20, fcMPa: '28 MPa', concretoM3: 18.25, aceroKg: 1152.40, refuerzoLongitudinal: '14 #6 (3/4")', refuerzoTransversal: 'Espiral #3 @ 12cm', observaciones: 'Pila transición centro' },
    { codigo: 'P-22', eje: 'Eje E-4', frente: 'Frente 3', profundidadM: 22.00, diametroFusteM: 1.00, geometriaTipo: 'Campana Ø1.80m', diametroCampanaM: 1.80, fcMPa: '28 MPa', concretoM3: 16.80, aceroKg: 1059.20, refuerzoLongitudinal: '12 #6 (3/4")', refuerzoTransversal: 'Espiral #3 @ 15cm', observaciones: 'Pila habitacional este' },
    { codigo: 'P-23', eje: 'Eje D-1', frente: 'Frente 3', profundidadM: 22.00, diametroFusteM: 1.00, geometriaTipo: 'Campana Ø1.80m', diametroCampanaM: 1.80, fcMPa: '28 MPa', concretoM3: 16.80, aceroKg: 1059.20, refuerzoLongitudinal: '12 #6 (3/4")', refuerzoTransversal: 'Espiral #3 @ 15cm', observaciones: 'Pila muro portante M-07 oeste' },
    { codigo: 'P-24', eje: 'Eje D-2', frente: 'Frente 3', profundidadM: 22.00, diametroFusteM: 1.00, geometriaTipo: 'Campana Ø1.80m', diametroCampanaM: 1.80, fcMPa: '28 MPa', concretoM3: 16.80, aceroKg: 1059.20, refuerzoLongitudinal: '12 #6 (3/4")', refuerzoTransversal: 'Espiral #3 @ 15cm', observaciones: 'Pila muro portante M-07 central' },
    { codigo: 'P-25', eje: 'Eje D-3', frente: 'Frente 3', profundidadM: 22.00, diametroFusteM: 1.00, geometriaTipo: 'Campana Ø1.80m', diametroCampanaM: 1.80, fcMPa: '28 MPa', concretoM3: 16.80, aceroKg: 1059.20, refuerzoLongitudinal: '12 #6 (3/4")', refuerzoTransversal: 'Espiral #3 @ 15cm', observaciones: 'Pila muro portante M-07' },
    { codigo: 'P-26', eje: 'Eje D-4', frente: 'Frente 3', profundidadM: 22.00, diametroFusteM: 1.00, geometriaTipo: 'Campana Ø1.80m', diametroCampanaM: 1.80, fcMPa: '28 MPa', concretoM3: 16.80, aceroKg: 1059.20, refuerzoLongitudinal: '12 #6 (3/4")', refuerzoTransversal: 'Espiral #3 @ 15cm', observaciones: 'Pila muro portante M-07 este' },
    { codigo: 'P-27', eje: 'Eje C-1', frente: 'Frente 3', profundidadM: 22.00, diametroFusteM: 1.00, geometriaTipo: 'Campana Ø1.80m', diametroCampanaM: 1.80, fcMPa: '28 MPa', concretoM3: 16.80, aceroKg: 1059.20, refuerzoLongitudinal: '12 #6 (3/4")', refuerzoTransversal: 'Espiral #3 @ 15cm', observaciones: 'Pila muro divisorio M-09' },
    { codigo: 'P-28', eje: 'Eje C-2', frente: 'Frente 3', profundidadM: 22.00, diametroFusteM: 1.00, geometriaTipo: 'Campana Ø1.80m', diametroCampanaM: 1.80, fcMPa: '28 MPa', concretoM3: 16.80, aceroKg: 1059.20, refuerzoLongitudinal: '12 #6 (3/4")', refuerzoTransversal: 'Espiral #3 @ 15cm', observaciones: 'Pila buitrón hidráulico M-08' },
    { codigo: 'P-29', eje: 'Eje C-3', frente: 'Frente 3', profundidadM: 22.00, diametroFusteM: 1.00, geometriaTipo: 'Campana Ø1.80m', diametroCampanaM: 1.80, fcMPa: '28 MPa', concretoM3: 16.80, aceroKg: 1059.20, refuerzoLongitudinal: '12 #6 (3/4")', refuerzoTransversal: 'Espiral #3 @ 15cm', observaciones: 'Pila buitrón MEP M-10' },
    { codigo: 'P-30', eje: 'Eje C-4', frente: 'Frente 3', profundidadM: 22.00, diametroFusteM: 1.00, geometriaTipo: 'Campana Ø1.80m', diametroCampanaM: 1.80, fcMPa: '28 MPa', concretoM3: 16.80, aceroKg: 1059.20, refuerzoLongitudinal: '12 #6 (3/4")', refuerzoTransversal: 'Espiral #3 @ 15cm', observaciones: 'Pila borde este frente 3' },

    // Frente 4 (Ejes 26-34 / Ejes B, A) - 10 Pilas
    { codigo: 'P-31', eje: 'Eje B-1', frente: 'Frente 4', profundidadM: 22.00, diametroFusteM: 1.00, geometriaTipo: 'Campana Ø1.80m', diametroCampanaM: 1.80, fcMPa: '28 MPa', concretoM3: 16.80, aceroKg: 1059.20, refuerzoLongitudinal: '12 #6 (3/4")', refuerzoTransversal: 'Espiral #3 @ 15cm', observaciones: 'Pila muro rigidez sur M-11' },
    { codigo: 'P-32', eje: 'Eje B-2', frente: 'Frente 4', profundidadM: 22.00, diametroFusteM: 1.00, geometriaTipo: 'Campana Ø1.80m', diametroCampanaM: 1.80, fcMPa: '28 MPa', concretoM3: 16.80, aceroKg: 1059.20, refuerzoLongitudinal: '12 #6 (3/4")', refuerzoTransversal: 'Espiral #3 @ 15cm', observaciones: 'Pila muro habitacional M-12' },
    { codigo: 'P-33', eje: 'Eje B-3', frente: 'Frente 4', profundidadM: 22.00, diametroFusteM: 1.00, geometriaTipo: 'Campana Ø1.80m', diametroCampanaM: 1.80, fcMPa: '28 MPa', concretoM3: 16.80, aceroKg: 1059.20, refuerzoLongitudinal: '12 #6 (3/4")', refuerzoTransversal: 'Espiral #3 @ 15cm', observaciones: 'Pila muro balcón M-13' },
    { codigo: 'P-34', eje: 'Eje B-4', frente: 'Frente 4', profundidadM: 22.00, diametroFusteM: 1.00, geometriaTipo: 'Campana Ø1.40m', diametroCampanaM: 1.40, fcMPa: '28 MPa', concretoM3: 13.85, aceroKg: 873.00, refuerzoLongitudinal: '12 #6 (3/4")', refuerzoTransversal: 'Espiral #3 @ 15cm', observaciones: 'Pila borde este sur' },
    { codigo: 'P-35', eje: 'Eje A-1', frente: 'Frente 4', profundidadM: 22.00, diametroFusteM: 1.00, geometriaTipo: 'Campana Ø1.40m', diametroCampanaM: 1.40, fcMPa: '28 MPa', concretoM3: 13.85, aceroKg: 873.00, refuerzoLongitudinal: '12 #6 (3/4")', refuerzoTransversal: 'Espiral #3 @ 15cm', observaciones: 'Pila muro medianero posterior M-14' },
    { codigo: 'P-36', eje: 'Eje A-2', frente: 'Frente 4', profundidadM: 22.00, diametroFusteM: 1.00, geometriaTipo: 'Campana Ø1.40m', diametroCampanaM: 1.40, fcMPa: '28 MPa', concretoM3: 13.85, aceroKg: 873.00, refuerzoLongitudinal: '12 #6 (3/4")', refuerzoTransversal: 'Espiral #3 @ 15cm', observaciones: 'Pila muro posterior M-14 central' },
    { codigo: 'P-37', eje: 'Eje A-3', frente: 'Frente 4', profundidadM: 22.00, diametroFusteM: 1.00, geometriaTipo: 'Campana Ø1.40m', diametroCampanaM: 1.40, fcMPa: '28 MPa', concretoM3: 13.85, aceroKg: 873.00, refuerzoLongitudinal: '12 #6 (3/4")', refuerzoTransversal: 'Espiral #3 @ 15cm', observaciones: 'Pila muro posterior M-14' },
    { codigo: 'P-38', eje: 'Eje A-4', frente: 'Frente 4', profundidadM: 22.00, diametroFusteM: 1.00, geometriaTipo: 'Campana Ø1.40m', diametroCampanaM: 1.40, fcMPa: '28 MPa', concretoM3: 13.85, aceroKg: 873.00, refuerzoLongitudinal: '12 #6 (3/4")', refuerzoTransversal: 'Espiral #3 @ 15cm', observaciones: 'Pila muro testero extremo M-15' },
    { codigo: 'P-39', eje: 'Eje 34-A', frente: 'Frente 4', profundidadM: 22.00, diametroFusteM: 1.00, geometriaTipo: 'Campana Ø1.40m', diametroCampanaM: 1.40, fcMPa: '28 MPa', concretoM3: 13.85, aceroKg: 873.00, refuerzoLongitudinal: '12 #6 (3/4")', refuerzoTransversal: 'Espiral #3 @ 15cm', observaciones: 'Pila muro testero extremo M-15' },
    { codigo: 'P-40', eje: 'Eje 34-D', frente: 'Frente 4', profundidadM: 22.00, diametroFusteM: 1.00, geometriaTipo: 'Campana Ø1.40m', diametroCampanaM: 1.40, fcMPa: '28 MPa', concretoM3: 13.85, aceroKg: 873.00, refuerzoLongitudinal: '12 #6 (3/4")', refuerzoTransversal: 'Espiral #3 @ 15cm', observaciones: 'Pila muro testero extremo M-15 esquina sur' }
  ] as PileNomenclatureItem[],

  // TIPOLOGÍAS AGRUPADAS DE PILAS (706.00 m³ CONCRETO · 44,524.32 kg ACERO)
  tipologiasPilas: [
    { tipologia: 'Tipo C1 - Campana Mayor', geometria: 'Campana ensanchada a 2.60 m', diametroFuste: '1.20 m', diametroBase: '2.60 m', cantidad: 8, concretoTotalM3: 173.20, aceroTotalKg: 10921.60, rangoEjes: 'Ejes J (1-4) y G (1-4)', descripcion: 'Soporte principal de fachada norte y núcleo rígido de ascensores/caja de escaleras.' },
    { tipologia: 'Tipo C2 - Campana Media Alta', geometria: 'Campana ensanchada a 2.20 m', diametroFuste: '1.00 m', diametroBase: '2.20 m', cantidad: 12, concretoTotalM3: 219.00, aceroTotalKg: 13828.80, rangoEjes: 'Ejes I, H, F, E', descripcion: 'Soporte de pórticos intermedios, ductos MEP y zonas de mayor carga axial.' },
    { tipologia: 'Tipo C3 - Campana Estándar', geometria: 'Campana ensanchada a 1.80 m', diametroFuste: '1.00 m', diametroBase: '1.80 m', cantidad: 12, concretoTotalM3: 201.60, aceroTotalKg: 12710.40, rangoEjes: 'Ejes D, C, B', descripcion: 'Transmisión de cargas de muros portantes típicos M-07, M-08 y M-09.' },
    { tipologia: 'Tipo C4 - Campana Borde', geometria: 'Campana ensanchada a 1.40 m', diametroFuste: '1.00 m', diametroBase: '1.40 m', cantidad: 7, concretoTotalM3: 96.95, aceroTotalKg: 6111.00, rangoEjes: 'Ejes A y Eje 34 testero', descripcion: 'Cimentación perimetral sur y muros de fachada posterior M-14 y M-15.' },
    { tipologia: 'Tipo CIL - Fuste Cilíndrico', geometria: 'Cilindro recto sin campana', diametroFuste: '1.00 m', diametroBase: '1.00 m', cantidad: 1, concretoTotalM3: 15.25, aceroTotalKg: 952.52, rangoEjes: 'Eje I-2 (Frente 1)', descripcion: 'Única pila cilíndrica recta del proyecto ejecutada con camisa metálica recuperable.' }
  ] as PileTypologyGroup[],

  // 10. MATRIZ DE NOMENCLATURA DE VIGAS DE CIMENTACIÓN Y AMARRE VF (VF-J A VF-33)
  nomenclaturaVigas: [
    // 10 Vigas Principales de Foso y Amarre Longitudinal
    { codigo: 'VF-J', tipo: 'Viga Principal de Carga/Foso', eje: 'Eje J (Ejes 1 al 9)', frente: 'Frente 1', anchoM: 0.60, peralteM: 0.80, longitudM: 32.50, fcMPa: '28 MPa', concretoM3: 15.60, aceroKg: 1853.28, aceroLongitudinal: '6 #10 (1¼") + 4 #8 (1")', estribado: 'Estribos cerrados #4 @ 10cm confinamiento', destinoEstructural: 'Viga de amarre y corona norte fachada principal' },
    { codigo: 'VF-I', tipo: 'Viga Principal de Carga/Foso', eje: 'Eje I (Ejes 1 al 9)', frente: 'Frente 1', anchoM: 0.50, peralteM: 0.70, longitudM: 28.00, fcMPa: '28 MPa', concretoM3: 9.80, aceroKg: 1164.24, aceroLongitudinal: '4 #10 (1¼") + 4 #8 (1")', estribado: 'Estribos #4 @ 12cm', destinoEstructural: 'Amarre pórtico eje I' },
    { codigo: 'VF-H', tipo: 'Viga Principal de Carga/Foso', eje: 'Eje H (Ejes 1 al 9)', frente: 'Frente 1', anchoM: 0.50, peralteM: 0.70, longitudM: 28.00, fcMPa: '28 MPa', concretoM3: 9.80, aceroKg: 1164.24, aceroLongitudinal: '4 #10 (1¼") + 4 #8 (1")', estribado: 'Estribos #4 @ 12cm', destinoEstructural: 'Amarre foso y transición frente 1' },
    { codigo: 'VF-G', tipo: 'Viga Principal de Carga/Foso', eje: 'Eje G (Ejes 10 al 17)', frente: 'Frente 2', anchoM: 0.60, peralteM: 0.80, longitudM: 32.50, fcMPa: '28 MPa', concretoM3: 15.60, aceroKg: 1853.28, aceroLongitudinal: '6 #10 (1¼") + 4 #8 (1")', estribado: 'Estribos cerrados #4 @ 10cm confinamiento', destinoEstructural: 'Viga cabezal monolítica bajo foso ascensor y ESC-1' },
    { codigo: 'VF-F', tipo: 'Viga Principal de Carga/Foso', eje: 'Eje F (Ejes 10 al 17)', frente: 'Frente 2', anchoM: 0.50, peralteM: 0.70, longitudM: 28.00, fcMPa: '28 MPa', concretoM3: 9.80, aceroKg: 1164.24, aceroLongitudinal: '4 #10 (1¼") + 4 #8 (1")', estribado: 'Estribos #4 @ 12cm', destinoEstructural: 'Amarre caja de ascensor y ductos' },
    { codigo: 'VF-E', tipo: 'Viga Principal de Carga/Foso', eje: 'Eje E (Ejes 10 al 17)', frente: 'Frente 2', anchoM: 0.50, peralteM: 0.70, longitudM: 28.00, fcMPa: '28 MPa', concretoM3: 9.80, aceroKg: 1164.24, aceroLongitudinal: '4 #10 (1¼") + 4 #8 (1")', estribado: 'Estribos #4 @ 12cm', destinoEstructural: 'Transición hacia cuerpo central habitacional' },
    { codigo: 'VF-D', tipo: 'Viga Principal de Carga/Foso', eje: 'Eje D (Ejes 18 al 25)', frente: 'Frente 3', anchoM: 0.50, peralteM: 0.70, longitudM: 28.00, fcMPa: '28 MPa', concretoM3: 9.80, aceroKg: 1164.24, aceroLongitudinal: '4 #10 (1¼") + 4 #8 (1")', estribado: 'Estribos #4 @ 12cm', destinoEstructural: 'Amarre de muros portantes M-07 y M-08' },
    { codigo: 'VF-C', tipo: 'Viga Principal de Carga/Foso', eje: 'Eje C (Ejes 18 al 25)', frente: 'Frente 3', anchoM: 0.50, peralteM: 0.70, longitudM: 28.00, fcMPa: '28 MPa', concretoM3: 9.80, aceroKg: 1164.24, aceroLongitudinal: '4 #10 (1¼") + 4 #8 (1")', estribado: 'Estribos #4 @ 12cm', destinoEstructural: 'Amarre eje ductos MEP y muros divisorios M-09' },
    { codigo: 'VF-B', tipo: 'Viga Principal de Carga/Foso', eje: 'Eje B (Ejes 26 al 34)', frente: 'Frente 4', anchoM: 0.50, peralteM: 0.70, longitudM: 28.00, fcMPa: '28 MPa', concretoM3: 9.80, aceroKg: 1164.24, aceroLongitudinal: '4 #10 (1¼") + 4 #8 (1")', estribado: 'Estribos #4 @ 12cm', destinoEstructural: 'Amarre pórtico sur y muros M-11 y M-12' },
    { codigo: 'VF-A', tipo: 'Viga Principal de Carga/Foso', eje: 'Eje A (Ejes 26 al 34)', frente: 'Frente 4', anchoM: 0.60, peralteM: 0.80, longitudM: 32.50, fcMPa: '28 MPa', concretoM3: 15.60, aceroKg: 1853.28, aceroLongitudinal: '6 #10 (1¼") + 4 #8 (1")', estribado: 'Estribos cerrados #4 @ 10cm confinamiento', destinoEstructural: 'Viga de amarre y corona sur muro medianero M-14' },

    // 24 Vigas de Amarre Transversales y Confinamiento (VF-01 a VF-24)
    { codigo: 'VF-01', tipo: 'Viga de Amarre Transversal', eje: 'Eje 1 (A-J)', frente: 'Frente 1', anchoM: 0.40, peralteM: 0.60, longitudM: 20.00, fcMPa: '28 MPa', concretoM3: 4.80, aceroKg: 570.24, aceroLongitudinal: '4 #8 (1") + 2 #5 (5/8")', estribado: 'Estribos #3 @ 15cm', destinoEstructural: 'Amarre testero norte extremo' },
    { codigo: 'VF-02', tipo: 'Viga de Amarre Transversal', eje: 'Eje 2 (A-J)', frente: 'Frente 1', anchoM: 0.40, peralteM: 0.60, longitudM: 20.00, fcMPa: '28 MPa', concretoM3: 4.80, aceroKg: 570.24, aceroLongitudinal: '4 #8 (1") + 2 #5 (5/8")', estribado: 'Estribos #3 @ 15cm', destinoEstructural: 'Amarre intermedio fuste pilas 1-2' },
    { codigo: 'VF-03', tipo: 'Viga de Amarre Transversal', eje: 'Eje 3 (A-J)', frente: 'Frente 1', anchoM: 0.40, peralteM: 0.60, longitudM: 20.00, fcMPa: '28 MPa', concretoM3: 4.80, aceroKg: 570.24, aceroLongitudinal: '4 #8 (1") + 2 #5 (5/8")', estribado: 'Estribos #3 @ 15cm', destinoEstructural: 'Amarre intermedio frente 1' },
    { codigo: 'VF-04', tipo: 'Viga de Amarre Transversal', eje: 'Eje 4 (A-J)', frente: 'Frente 1', anchoM: 0.40, peralteM: 0.60, longitudM: 20.00, fcMPa: '28 MPa', concretoM3: 4.80, aceroKg: 570.24, aceroLongitudinal: '4 #8 (1") + 2 #5 (5/8")', estribado: 'Estribos #3 @ 15cm', destinoEstructural: 'Confinamiento muro medianero M-02' },
    { codigo: 'VF-05', tipo: 'Viga de Amarre Transversal', eje: 'Eje 5 (A-J)', frente: 'Frente 1', anchoM: 0.40, peralteM: 0.60, longitudM: 20.00, fcMPa: '28 MPa', concretoM3: 4.80, aceroKg: 570.24, aceroLongitudinal: '4 #8 (1") + 2 #5 (5/8")', estribado: 'Estribos #3 @ 15cm', destinoEstructural: 'Amarre transversal pórticos' },
    { codigo: 'VF-06', tipo: 'Viga de Amarre Transversal', eje: 'Eje 6 (A-J)', frente: 'Frente 1', anchoM: 0.40, peralteM: 0.60, longitudM: 20.00, fcMPa: '28 MPa', concretoM3: 4.80, aceroKg: 570.24, aceroLongitudinal: '4 #8 (1") + 2 #5 (5/8")', estribado: 'Estribos #3 @ 15cm', destinoEstructural: 'Amarre transversal pórticos' },
    { codigo: 'VF-07', tipo: 'Viga de Amarre Transversal', eje: 'Eje 7 (A-J)', frente: 'Frente 1', anchoM: 0.40, peralteM: 0.60, longitudM: 20.00, fcMPa: '28 MPa', concretoM3: 4.80, aceroKg: 570.24, aceroLongitudinal: '4 #8 (1") + 2 #5 (5/8")', estribado: 'Estribos #3 @ 15cm', destinoEstructural: 'Amarre transversal pórticos' },
    { codigo: 'VF-08', tipo: 'Viga de Amarre Transversal', eje: 'Eje 8 (A-J)', frente: 'Frente 1', anchoM: 0.40, peralteM: 0.60, longitudM: 20.00, fcMPa: '28 MPa', concretoM3: 4.80, aceroKg: 570.24, aceroLongitudinal: '4 #8 (1") + 2 #5 (5/8")', estribado: 'Estribos #3 @ 15cm', destinoEstructural: 'Amarre transversal pórticos' },
    { codigo: 'VF-09', tipo: 'Viga de Amarre Transversal', eje: 'Eje 9 (A-J)', frente: 'Frente 1', anchoM: 0.40, peralteM: 0.60, longitudM: 20.00, fcMPa: '28 MPa', concretoM3: 4.80, aceroKg: 570.24, aceroLongitudinal: '4 #8 (1") + 2 #5 (5/8")', estribado: 'Estribos #3 @ 15cm', destinoEstructural: 'Límite de frente 1 e inicio núcleo central' },
    { codigo: 'VF-10', tipo: 'Viga de Amarre Transversal', eje: 'Eje 10 (A-J)', frente: 'Frente 2', anchoM: 0.40, peralteM: 0.60, longitudM: 20.00, fcMPa: '28 MPa', concretoM3: 4.80, aceroKg: 570.24, aceroLongitudinal: '4 #8 (1") + 2 #5 (5/8")', estribado: 'Estribos #3 @ 15cm', destinoEstructural: 'Confinamiento foso ascensor oeste' },
    { codigo: 'VF-11', tipo: 'Viga de Amarre Transversal', eje: 'Eje 11 (A-J)', frente: 'Frente 2', anchoM: 0.40, peralteM: 0.60, longitudM: 20.00, fcMPa: '28 MPa', concretoM3: 4.80, aceroKg: 570.24, aceroLongitudinal: '4 #8 (1") + 2 #5 (5/8")', estribado: 'Estribos #3 @ 15cm', destinoEstructural: 'Amarre foso ascensores y divisorio' },
    { codigo: 'VF-12', tipo: 'Viga de Amarre Transversal', eje: 'Eje 12 (A-J)', frente: 'Frente 2', anchoM: 0.40, peralteM: 0.60, longitudM: 20.00, fcMPa: '28 MPa', concretoM3: 4.80, aceroKg: 570.24, aceroLongitudinal: '4 #8 (1") + 2 #5 (5/8")', estribado: 'Estribos #3 @ 15cm', destinoEstructural: 'Arriostramiento caja ESC-1' },
    { codigo: 'VF-13', tipo: 'Viga de Amarre Transversal', eje: 'Eje 13 (A-J)', frente: 'Frente 2', anchoM: 0.40, peralteM: 0.60, longitudM: 20.00, fcMPa: '28 MPa', concretoM3: 4.80, aceroKg: 570.24, aceroLongitudinal: '4 #8 (1") + 2 #5 (5/8")', estribado: 'Estribos #3 @ 15cm', destinoEstructural: 'Arriostramiento caja ESC-1' },
    { codigo: 'VF-14', tipo: 'Viga de Amarre Transversal', eje: 'Eje 14 (A-J)', frente: 'Frente 2', anchoM: 0.40, peralteM: 0.60, longitudM: 20.00, fcMPa: '28 MPa', concretoM3: 4.80, aceroKg: 570.24, aceroLongitudinal: '4 #8 (1") + 2 #5 (5/8")', estribado: 'Estribos #3 @ 15cm', destinoEstructural: 'Amarre ascensor este' },
    { codigo: 'VF-15', tipo: 'Viga de Amarre Transversal', eje: 'Eje 15 (A-J)', frente: 'Frente 2', anchoM: 0.40, peralteM: 0.60, longitudM: 20.00, fcMPa: '28 MPa', concretoM3: 4.80, aceroKg: 570.24, aceroLongitudinal: '4 #8 (1") + 2 #5 (5/8")', estribado: 'Estribos #3 @ 15cm', destinoEstructural: 'Amarre ascensor este y punto fijo' },
    { codigo: 'VF-16', tipo: 'Viga de Amarre Transversal', eje: 'Eje 16 (A-J)', frente: 'Frente 2', anchoM: 0.40, peralteM: 0.60, longitudM: 20.00, fcMPa: '28 MPa', concretoM3: 4.80, aceroKg: 570.24, aceroLongitudinal: '4 #8 (1") + 2 #5 (5/8")', estribado: 'Estribos #3 @ 15cm', destinoEstructural: 'Transición hacia frente 3' },
    { codigo: 'VF-17', tipo: 'Viga de Amarre Transversal', eje: 'Eje 17 (A-J)', frente: 'Frente 2', anchoM: 0.40, peralteM: 0.60, longitudM: 20.00, fcMPa: '28 MPa', concretoM3: 4.80, aceroKg: 570.24, aceroLongitudinal: '4 #8 (1") + 2 #5 (5/8")', estribado: 'Estribos #3 @ 15cm', destinoEstructural: 'Cierre de núcleo rígido frente 2' },
    { codigo: 'VF-18', tipo: 'Viga de Amarre Transversal', eje: 'Eje 18 (A-J)', frente: 'Frente 3', anchoM: 0.40, peralteM: 0.60, longitudM: 20.00, fcMPa: '28 MPa', concretoM3: 4.80, aceroKg: 570.24, aceroLongitudinal: '4 #8 (1") + 2 #5 (5/8")', estribado: 'Estribos #3 @ 15cm', destinoEstructural: 'Amarre muro portante M-07' },
    { codigo: 'VF-19', tipo: 'Viga de Amarre Transversal', eje: 'Eje 19 (A-J)', frente: 'Frente 3', anchoM: 0.40, peralteM: 0.60, longitudM: 20.00, fcMPa: '28 MPa', concretoM3: 4.80, aceroKg: 570.24, aceroLongitudinal: '4 #8 (1") + 2 #5 (5/8")', estribado: 'Estribos #3 @ 15cm', destinoEstructural: 'Amarre ductos telecomunicaciones M-10' },
    { codigo: 'VF-20', tipo: 'Viga de Amarre Transversal', eje: 'Eje 20 (A-J)', frente: 'Frente 3', anchoM: 0.40, peralteM: 0.60, longitudM: 20.00, fcMPa: '28 MPa', concretoM3: 4.80, aceroKg: 570.24, aceroLongitudinal: '4 #8 (1") + 2 #5 (5/8")', estribado: 'Estribos #3 @ 15cm', destinoEstructural: 'Amarre buitrón hidráulico M-08' },
    { codigo: 'VF-21', tipo: 'Viga de Amarre Transversal', eje: 'Eje 25 (A-J)', frente: 'Frente 3', anchoM: 0.40, peralteM: 0.60, longitudM: 20.00, fcMPa: '28 MPa', concretoM3: 4.80, aceroKg: 570.24, aceroLongitudinal: '4 #8 (1") + 2 #5 (5/8")', estribado: 'Estribos #3 @ 15cm', destinoEstructural: 'Cierre de frente habitacional 3' },
    { codigo: 'VF-22', tipo: 'Viga de Amarre Transversal', eje: 'Eje 26 (A-J)', frente: 'Frente 4', anchoM: 0.40, peralteM: 0.60, longitudM: 20.00, fcMPa: '28 MPa', concretoM3: 4.80, aceroKg: 570.24, aceroLongitudinal: '4 #8 (1") + 2 #5 (5/8")', estribado: 'Estribos #3 @ 15cm', destinoEstructural: 'Amarre muro rigidez sur M-11' },
    { codigo: 'VF-23', tipo: 'Viga de Amarre Transversal', eje: 'Eje 30 (A-J)', frente: 'Frente 4', anchoM: 0.40, peralteM: 0.60, longitudM: 20.00, fcMPa: '28 MPa', concretoM3: 4.80, aceroKg: 570.24, aceroLongitudinal: '4 #8 (1") + 2 #5 (5/8")', estribado: 'Estribos #3 @ 15cm', destinoEstructural: 'Amarre balcones y antepechos M-13' },
    { codigo: 'VF-24', tipo: 'Viga Perimetral de Confinamiento', eje: 'Eje 34 (A-D)', frente: 'Frente 4', anchoM: 0.40, peralteM: 0.60, longitudM: 20.00, fcMPa: '28 MPa', concretoM3: 4.80, aceroKg: 570.24, aceroLongitudinal: '4 #8 (1") + 2 #5 (5/8")', estribado: 'Estribos #3 @ 15cm', destinoEstructural: 'Amarre testero sur final muro M-15' },

    // Vigas complementarias de conexión de cabezales y talones (VF-25 a VF-33)
    { codigo: 'VF-25', tipo: 'Viga Perimetral de Confinamiento', eje: 'Conexión Cabezal C1-C2', frente: 'Frente 1', anchoM: 0.35, peralteM: 0.50, longitudM: 14.50, fcMPa: '28 MPa', concretoM3: 2.54, aceroKg: 301.75, aceroLongitudinal: '4 #5 (5/8")', estribado: 'Estribos #3 @ 15cm', destinoEstructural: 'Arriostramiento cabezales fuste' },
    { codigo: 'VF-26', tipo: 'Viga Perimetral de Confinamiento', eje: 'Conexión Cabezal C3-C4', frente: 'Frente 1', anchoM: 0.35, peralteM: 0.50, longitudM: 14.50, fcMPa: '28 MPa', concretoM3: 2.54, aceroKg: 301.75, aceroLongitudinal: '4 #5 (5/8")', estribado: 'Estribos #3 @ 15cm', destinoEstructural: 'Arriostramiento cabezales fuste' },
    { codigo: 'VF-27', tipo: 'Viga Perimetral de Confinamiento', eje: 'Conexión Cabezal Foso Oeste', frente: 'Frente 2', anchoM: 0.35, peralteM: 0.50, longitudM: 14.50, fcMPa: '28 MPa', concretoM3: 2.54, aceroKg: 301.75, aceroLongitudinal: '4 #5 (5/8")', estribado: 'Estribos #3 @ 15cm', destinoEstructural: 'Rigidización base ascensor' },
    { codigo: 'VF-28', tipo: 'Viga Perimetral de Confinamiento', eje: 'Conexión Cabezal Foso Este', frente: 'Frente 2', anchoM: 0.35, peralteM: 0.50, longitudM: 14.50, fcMPa: '28 MPa', concretoM3: 2.54, aceroKg: 301.75, aceroLongitudinal: '4 #5 (5/8")', estribado: 'Estribos #3 @ 15cm', destinoEstructural: 'Rigidización base ascensor' },
    { codigo: 'VF-29', tipo: 'Viga Perimetral de Confinamiento', eje: 'Conexión Cabezal ESC-1', frente: 'Frente 2', anchoM: 0.35, peralteM: 0.50, longitudM: 14.50, fcMPa: '28 MPa', concretoM3: 2.54, aceroKg: 301.75, aceroLongitudinal: '4 #5 (5/8")', estribado: 'Estribos #3 @ 15cm', destinoEstructural: 'Arranque escalera principal' },
    { codigo: 'VF-30', tipo: 'Viga Perimetral de Confinamiento', eje: 'Conexión Cabezal Centro D-1', frente: 'Frente 3', anchoM: 0.35, peralteM: 0.50, longitudM: 14.50, fcMPa: '28 MPa', concretoM3: 2.54, aceroKg: 301.75, aceroLongitudinal: '4 #5 (5/8")', estribado: 'Estribos #3 @ 15cm', destinoEstructural: 'Confinamiento talón' },
    { codigo: 'VF-31', tipo: 'Viga Perimetral de Confinamiento', eje: 'Conexión Cabezal Centro D-2', frente: 'Frente 3', anchoM: 0.35, peralteM: 0.50, longitudM: 14.50, fcMPa: '28 MPa', concretoM3: 2.54, aceroKg: 301.75, aceroLongitudinal: '4 #5 (5/8")', estribado: 'Estribos #3 @ 15cm', destinoEstructural: 'Confinamiento talón' },
    { codigo: 'VF-32', tipo: 'Viga Perimetral de Confinamiento', eje: 'Conexión Cabezal Sur B-1', frente: 'Frente 4', anchoM: 0.35, peralteM: 0.50, longitudM: 14.50, fcMPa: '28 MPa', concretoM3: 2.54, aceroKg: 301.75, aceroLongitudinal: '4 #5 (5/8")', estribado: 'Estribos #3 @ 15cm', destinoEstructural: 'Confinamiento talón anclaje sur' },
    { codigo: 'VF-33', tipo: 'Viga Perimetral de Confinamiento', eje: 'Conexión Cabezal Sur B-2', frente: 'Frente 4', anchoM: 0.35, peralteM: 0.50, longitudM: 14.50, fcMPa: '28 MPa', concretoM3: 2.54, aceroKg: 301.75, aceroLongitudinal: '4 #5 (5/8")', estribado: 'Estribos #3 @ 15cm', destinoEstructural: 'Confinamiento talón anclaje sur' },
    { codigo: 'VF-COMP-RED', tipo: 'Viga Perimetral de Confinamiento', eje: 'Complemento Red VF-01..33, Cabezales y Foso', frente: 'Frente 2', anchoM: 0.50, peralteM: 0.70, longitudM: 881.57, fcMPa: '28 MPa', concretoM3: 308.55, aceroKg: 39428.21, aceroLongitudinal: 'Barras corridas #10 (23,892 kg) y #8 (6,059 kg)', estribado: 'Estribos cerrados #4 y #3 NTC 2289', destinoEstructural: 'Red perimetral, viga cabezal adicional y cierre monolítico de 40 pilas (Total VF: 562.01 m³ · 69,539.24 kg)' }
  ] as BeamNomenclatureItem[],

  // TIPOLOGÍAS AGRUPADAS DE VIGAS (562.01 m³ CONCRETO · 69,539.24 kg ACERO)
  tipologiasVigas: [
    { tipologia: 'Vigas Principales de Amarre Pesadas (VF-J, VF-G, VF-A)', seccion: '0.60 m x 0.80 m', cantidadVigas: 3, longitudTotalM: 97.50, concretoTotalM3: 46.80, aceroTotalKg: 5559.84, aceroPrincipal: 'Varillas pesadas #10 (1¼") y #8 (1")', funcionPrincipal: 'Corona de muros testeros, foso de ascensor y cabezales rígidos principales.' },
    { tipologia: 'Vigas Medianas de Carga y Foso (VF-I, VF-H, VF-F, VF-E, VF-D, VF-C, VF-B)', seccion: '0.50 m x 0.70 m', cantidadVigas: 7, longitudTotalM: 196.00, concretoTotalM3: 68.60, aceroTotalKg: 8149.68, aceroPrincipal: 'Varillas #10 (1¼") y #8 (1")', funcionPrincipal: 'Amarre de ejes portantes intermedios, ductos MEP y puntos fijos.' },
    { tipologia: 'Vigas Transversales, Confinamiento y Red Perimetral (VF-01 a VF-33 + Red)', seccion: '0.40 m x 0.60 m y 0.35–0.50 m', cantidadVigas: 33, longitudTotalM: 1492.07, concretoTotalM3: 446.61, aceroTotalKg: 55829.72, aceroPrincipal: 'Varillas #8 (1"), #5 (5/8") y estribos #4 / #3', funcionPrincipal: 'Arriostramiento ortogonal y red perimetral de las 40 pilas para absorber empujes sísmicos.' }
  ] as BeamTypologyGroup[],

  // 11. MATRIZ DE NOMENCLATURA DE LOSAS POR NIVEL (1,309.14 m³ CONCRETO · 65,328.64 kg ACERO · 2,021 PANELES)
  nomenclaturaLosas: [
    { nivel: 1, codigo: 'P-01', nombre: 'Contrapiso Nivel 1', tipo: 'Contrapiso', espesorM: 0.15, areaBrutaM2: 627.00, vacioBuitronesM2: 0.00, areaNetaM2: 627.00, fcLosaMPa: '21 MPa', fcNudosMPa: '28 MPa', mallaSuperior: 'Bastones #3 en juntas de contracción', mallaInferior: 'Malla D-84 (Ø4.0mm @ 150x150mm)', concretoM3: 65.40, aceroKg: 3263.48, panelesMalla: 45, detallesRefuerzo: 'Placa contrapiso sobre relleno compactado, juntas de dilatación cada 4m' },
    ...Array.from({ length: 18 }, (_, i) => {
      const p = i + 2;
      return {
        nivel: p,
        codigo: `P-${p < 10 ? '0' + p : p}`,
        nombre: `Losa Entrepiso Típica Nivel ${p}`,
        tipo: 'Losa Maciza Típica' as const,
        espesorM: 0.12,
        areaBrutaM2: 667.50,
        vacioBuitronesM2: 76.50,
        areaNetaM2: 591.00,
        fcLosaMPa: '21 MPa',
        fcNudosMPa: '42 MPa',
        mallaSuperior: 'Malla D-106 (Ø4.5mm @ 150x150mm)',
        mallaInferior: 'Malla D-84 (Ø4.0mm @ 150x150mm)',
        concretoM3: 65.34,
        aceroKg: 3260.48,
        panelesMalla: 104,
        detallesRefuerzo: 'Bastones de momento negativo #4/#3 sobre coronas de muro y dinteles (uso exclusivo losas)'
      };
    }),
    { nivel: 20, codigo: 'P-20', nombre: 'Losa Cubierta Técnica y Tanques', tipo: 'Losa de Cubierta Técnica', espesorM: 0.15, areaBrutaM2: 667.50, vacioBuitronesM2: 76.50, areaNetaM2: 591.00, fcLosaMPa: '21 MPa', fcNudosMPa: '42 MPa', mallaSuperior: 'Malla D-106 (Ø4.5mm) + Refuerzo salas de máquinas', mallaInferior: 'Malla D-84 (Ø4.0mm) corrida', concretoM3: 67.62, aceroKg: 3376.52, panelesMalla: 104, detallesRefuerzo: 'Pendiente 2% impermeabilización y sobrecarga de cuartos de máquinas' }
  ] as SlabNomenclatureItem[]
};

