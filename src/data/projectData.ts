import { ProjectData, UserProfile, ProjectFile } from '../types/projects';

export const INITIAL_USERS: UserProfile[] = [
  {
    id: 'user-sebastian-tabares',
    name: 'Arq. Constructor Sebastian Tabares',
    role: 'Arq. Constructor',
    email: 'stabaref@unal.edu.co',
    avatarColor: 'from-blue-600 to-indigo-700',
    department: 'Dirección de Obra & Gerencia',
  },
  {
    id: 'user-edwin-vargas',
    name: 'Edwin Vargas',
    role: 'Ingeniero Residente',
    email: 'evargas@construnalmed.com',
    avatarColor: 'from-emerald-600 to-teal-700',
    department: 'Residencia de Obra & Operaciones',
  },
  {
    id: 'user-cristina-rios',
    name: 'Cristina Rios',
    role: 'Interventoría & Control Calidad',
    email: 'crios@construnalmed.com',
    avatarColor: 'from-purple-600 to-pink-700',
    department: 'Control de Calidad & QA/QC',
  },
];

export const INITIAL_FILES: ProjectFile[] = [
  // 1.1 Presentación
  {
    id: 'file-1-1-memoria',
    name: 'Memoria Descriptiva y Alcance del Proyecto',
    moduleKey: '1.1',
    category: 'memoria',
    type: 'document',
    author: 'Arq. Constructor Sebastian Tabares',
    authorRole: 'Arq. Constructor',
    uploadDate: '2026-03-15',
    size: '1.8 MB',
    description: 'Documento rector del proyecto Sonora Montana Etapa 1. Detalla alcance general, zonificación, requerimientos normativos y premisas de ejecución.',
    externalLink: 'https://drive.google.com/drive/folders/construnalmed-sonora-montana',
    printableContent: {
      projectTitle: 'PROYECTO SONORA MONTANA — ETAPA 1',
      documentCode: 'MEM-SM1-GEN-001',
      revision: 'Rev. 3 (Aprobada)',
      date: '15 de Marzo de 2026',
      approvedBy: 'Arq. Constructor Sebastian Tabares / Gerencia de Obra',
      summary: 'El proyecto Sonora Montana Etapa 1 comprende la ejecución de la torre residencial de 22 niveles más 3 sótanos de parqueaderos, cimentación profunda con pantallas preexcavadas y caissons, estructura de concreto reforzado sismorresistente bajo NSR-10 y urbanismo perimetral.',
      sections: [
        {
          title: '1. OBJETIVO GENERAL Y ALCANCE CONTRACTUAL',
          body: 'Establecer los parámetros técnicos, operacionales y de calidad para la construcción integral de la Etapa 1 del desarrollo Sonora Montana, garantizando el cumplimiento de los tiempos de entrega, presupuesto asignado y estándares de sostenibilidad ambiental y seguridad y salud en el trabajo.',
          items: [
            'Área total construida en Etapa 1: 18,450 m²',
            'Altura estructural: 68.4 metros (22 pisos + cubierta técnica)',
            'Sótanos de parqueaderos y bodegas: 3 niveles bajo cota rasante (+0.00)',
            'Estructura principal: Muros y columnas en concreto 28 y 35 MPa, losas postensadas y tradicionales.',
          ],
        },
        {
          title: '2. MARCO REGULATORIO Y NORMATIVA TÉCNICA APLICABLE',
          body: 'El diseño y los procedimientos constructivos se ajustan de manera estricta al Reglamento Colombiano de Construcción Sismo Resistente NSR-10, la norma NTC 3318 para producción de concreto premezclado, NTC 2289 para barras de acero con resaltes corrugados, y el Código de Construcciones Sostenibles del Municipio de Sabaneta.',
        },
        {
          title: '3. SISTEMA DE GESTIÓN Y CONTROL DE PROYECTO (EDT / WBS)',
          body: 'El control físico, financiero y de calidad se estructura mediante la Estructura de Desglose del Trabajo (EDT) de 366 nodos distribuida en Fases F0 (Gestión), F1 (Preliminares), F2 (Subestructura) y F3 (Superestructura).',
        },
      ],
      table: {
        headers: ['Capítulo / Macrofase', 'Área / Vol.', 'Unidad', 'Avance Prog.', 'Responsable'],
        rows: [
          ['F0. Gestión Integral del Proyecto', '2,400', 'm²', '100%', 'Arq. Constructor Sebastian Tabares'],
          ['F1. Trabajos Preliminares y Demolición', '8,900', 'm³', '85%', 'Edwin Vargas (Residente)'],
          ['F2. Subestructura, Caissons y Amarres', '4,200', 'm³', '42%', 'Edwin Vargas / Cuadrilla 1'],
          ['F3. Superestructura y Muros DMO', '1,850', 'ml', '28%', 'Cristina Rios (Interventoría QA/QC)'],
        ],
      },
      notes: 'Documento controlado bajo el Sistema de Gestión de Calidad CONSTRUNALMED. Prohibida su reproducción total o parcial sin autorización de la Dirección.',
    },
  },
  {
    id: 'file-1-1-plano-implantacion',
    name: 'Plano General de Implantación y Niveles Topográficos',
    moduleKey: '1.1',
    category: 'plano',
    type: 'image',
    author: 'Edwin Vargas',
    authorRole: 'Ingeniero Residente',
    uploadDate: '2026-03-10',
    size: '4.2 MB',
    description: 'Plano arquitectónico y topográfico oficial con ubicación de torre, accesos viales, taludes estabilizados y radios de cobertura de la grúa torre.',
    externalLink: 'https://autodesk.com/viewer/sonora-montana-plano-01',
    url: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1400&q=80',
    printableContent: {
      projectTitle: 'TORRE SONORA MONTANA — PLANO GENERAL DE LOCALIZACIÓN',
      documentCode: 'PLN-ARQ-IMP-001-R2',
      revision: 'Rev. B (Apto para Construcción)',
      date: '10 de Marzo de 2026',
      approvedBy: 'Cristina Rios / Interventoría Técnica',
      summary: 'Plano de implantación urbana a escala 1:200 con indicación de mojones topográficos BM-1, BM-2, chaflanes de excavación y radio de giro de pluma de grúa torre de 45 metros.',
      sections: [
        {
          title: 'DATOS TOPOGRÁFICOS DE GEORREFERENCIACIÓN',
          body: 'Sistema Magna-Sirgas Origen Central. Coordenadas BM-1: N 1.174.520,34 / E 834.120,89. Cota de piso terminado nivel 1: +1.542,50 msnm.',
        },
      ],
      notes: 'Verificar cotas y ejes en obra con estación total calibrada antes del trazado de cimentación.',
    },
  },

  // 1.2 Inventario
  {
    id: 'file-1-2-matriz-insumos',
    name: 'Matriz Maestra de Materiales e Insumos Críticos',
    moduleKey: '1.2',
    category: 'presupuesto',
    type: 'spreadsheet',
    author: 'Edwin Vargas',
    authorRole: 'Ingeniero Residente',
    uploadDate: '2026-03-18',
    size: '2.3 MB',
    description: 'Cubicación completa de acero de refuerzo grado 60, concreto premezclado de 28/35 MPa, aditivos fluidificantes y consumibles por frente.',
    externalLink: 'https://docs.google.com/spreadsheets/d/construnalmed-matriz-insumos',
    printableContent: {
      projectTitle: 'INVENTARIO DE INSUMOS CRÍTICOS — SONORA MONTANA',
      documentCode: 'INV-MAT-002-2026',
      revision: 'Rev. 4',
      date: '18 de Marzo de 2026',
      approvedBy: 'Arq. Constructor Sebastian Tabares',
      summary: 'Listado y cubicación de los 4 insumos de mayor impacto presupuestal y ruta crítica de abastecimiento continuo.',
      table: {
        headers: ['Código', 'Descripción Insumo', 'Unidad', 'Cantidad Total', 'Proveedor Homologado', 'Lead Time'],
        rows: [
          ['INS-AC-01', 'Acero corrugado W60 fy=420 MPa', 'kg', '342,000', 'Ternium / Gerdau Diaco', '5 días hábiles'],
          ['INS-CO-02', 'Concreto 28 MPa Bombeable Tremie', 'm³', '4,850', 'Argos / Cemex', '24 horas previas'],
          ['INS-FM-03', 'Formaleta de aluminio industrializada', 'm²', '1,200', 'Forsa S.A.', 'En obra'],
          ['INS-TU-04', 'Tubería Sanitaria PVC Novafort 8"', 'ml', '850', 'Pavco Wavin', '3 días hábiles'],
        ],
      },
      sections: [
        {
          title: 'POLÍTICA DE STOCK DE SEGURIDAD EN OBRA',
          body: 'Se mantendrá permanentemente en acopio cubierto un inventario mínimo equivalente a 3 días de vaciado continuo de acero y accesorios para evitar paradas operativas.',
        },
      ],
      notes: 'Los consumos reales se concilian quincenalmente contra las cubicaciones de la EDT 1.3.',
    },
  },

  // 1.4 Fichas Técnicas
  {
    id: 'file-1-4-ficha-concreto',
    name: 'Ficha Técnica: Concreto 28 MPa Tremie para Caissons',
    moduleKey: '1.4',
    category: 'especificacion',
    type: 'document',
    author: 'Cristina Rios',
    authorRole: 'Interventoría & Control Calidad',
    uploadDate: '2026-03-12',
    size: '850 KB',
    description: 'Especificación del concreto de fuste para pilas: slump 8"-9", tamaño máximo de agregado 3/4", relación a/c <= 0.45 y aditivo retardante.',
    externalLink: 'https://construnalmed.com/docs/ficha-tecnica-concreto-tremie.pdf',
    printableContent: {
      projectTitle: 'FICHA TÉCNICA DE ESPECIFICACIÓN: CONCRETO TREMIE 28 MPa',
      documentCode: 'FT-MAT-CONC-028T',
      revision: 'Rev. 1',
      date: '12 de Marzo de 2026',
      approvedBy: 'Cristina Rios (Interventoría QA/QC)',
      summary: 'Requerimientos reológicos y mecánicos del concreto para vaciado de pilas y caissons por debajo del nivel freático según NSR-10 Título C.',
      sections: [
        {
          title: 'PROPIEDADES REOLÓGICAS EN ESTADO FRESCO',
          body: 'El concreto debe poseer alta fluidez y cohesión sin segregación ni exudación excesiva.',
          items: [
            'Asentamiento de diseño (Slump): 8 a 9 pulgadas en obra.',
            'Tiempo de manejabilidad garantizado: 2.5 horas a 24°C ambiental.',
            'Tamaño máximo nominal del árido: 19 mm (3/4").',
            'Relación agua/material cementante máxima: 0.45.',
          ],
        },
        {
          title: 'CONTROL DE ACEPTACIÓN Y RESISTENCIA A COMPRESIÓN',
          body: 'Se tomarán 4 probetas cilíndricas de 15x30 cm o 10x20 cm por cada 40 m³ o por cada pila individual vaciada. Ensayos a compresión: 1 probeta a 7 días (mínimo 70% de f\'c) y 2 probetas a 28 días (mínimo 100% de f\'c).',
        },
      ],
      notes: 'No se permite la adición de agua en obra bajo ninguna circunstancia. Toda fluidificación debe ser con aditivo hiperplastificante aprobado.',
    },
  },

  // 1.5 Formatos
  {
    id: 'file-1-5-formato-vaciado',
    name: 'Protocolo y Lista de Chequeo para Liberación de Vaciado',
    moduleKey: '1.5',
    category: 'formato',
    type: 'document',
    author: 'Cristina Rios',
    authorRole: 'Interventoría & Control Calidad',
    uploadDate: '2026-03-20',
    size: '620 KB',
    description: 'Formato oficial de verificación previa a la colocación de concreto: acero, recubrimientos, pases embebidos, limpieza y formaleta.',
    externalLink: 'https://construnalmed.com/formatos/protocolo-liberacion-vaciado.pdf',
    printableContent: {
      projectTitle: 'PROTOCOLO OFICIAL DE LIBERACIÓN DE ELEMENTOS ESTRUCTURALES',
      documentCode: 'FOR-QAQC-LIB-001',
      revision: 'Rev. 5',
      date: '20 de Marzo de 2026',
      approvedBy: 'Cristina Rios (Interventoría) & Edwin Vargas (Residente)',
      summary: 'Lista de verificación obligatoria que debe ser firmada por el Residente de Obra y la Interventoría Técnica antes de autorizar la salida de mixers.',
      sections: [
        {
          title: 'PUNTOS DE CONTROL CRÍTICO OBLIGATORIO (STOP-POINTS)',
          body: 'No se iniciará el vaciado sin la verificación satisfactoria de los siguientes 6 ítems:',
          items: [
            '[✓] Topografía: Ejes, plomos, cotas de corona y nivelación de encofrado.',
            '[✓] Acero de Refuerzo: Diámetros, espaciamientos, traslapos según despiece NSR-10.',
            '[✓] Recubrimiento: Colocación de panelas plásticas o de mortero certificadas.',
            '[✓] Redes Embebidas: Tuberías eléctricas, hidrosanitarias y pases mecánicos fijados.',
            '[✓] Limpieza y Hermeticidad: Fondo sopleteado libre de viruta, polvo o agua residual.',
            '[✓] Seguridad: Plataformas de vaciado, barandas perimetrales y línea de vida.',
          ],
        },
      ],
      notes: 'Cualquier no conformidad suspende la autorización de vaciado de forma inmediata.',
    },
  },
  {
    id: 'file-1-5-toma-muestras',
    name: 'Planilla de Control de Calidad y Ensayo de Asentamiento (Slump)',
    moduleKey: '1.5',
    category: 'formato',
    type: 'document',
    author: 'Edwin Vargas',
    authorRole: 'Ingeniero Residente',
    uploadDate: '2026-03-21',
    size: '420 KB',
    description: 'Planilla de toma de muestras de probetas cilíndricas, remisión de mixer, hora de salida de planta y ensayo de revenimiento.',
    externalLink: 'https://construnalmed.com/formatos/registro-cilindros.pdf',
    printableContent: {
      projectTitle: 'REGISTRO DE CONTROL DE CALIDAD DE CONCRETO FRESCO EN OBRA',
      documentCode: 'FOR-LAB-SLUMP-002',
      revision: 'Rev. 2',
      date: '21 de Marzo de 2026',
      approvedBy: 'Cristina Rios (Control Calidad)',
      summary: 'Planilla técnica de registro de remisiones, hora de llegada de camión revolvedor, volumen entregado, prueba de asentamiento (slump) y rotulado de cilindros.',
      sections: [
        {
          title: 'PROCEDIMIENTO DE MUESTREO (NTC 454)',
          body: 'La muestra se toma en el tercio medio de la descarga del camión mixer. Se verifica que el tiempo total transcurrido desde la carga en planta no exceda 90 minutos ni 300 revoluciones del tambor.',
        },
      ],
      table: {
        headers: ['Remisión #', 'Mixer ID', 'Elemento Vaciado', 'Slump Real', 'Temp (°C)', 'Cilindros Rotulados'],
        rows: [
          ['REM-88941', 'MX-14', 'Muro Eje 3 Entre Pisos 4 y 5', '6.5"', '23.5 °C', 'SM1-C401 a C404'],
          ['REM-88942', 'MX-08', 'Losa Nervada Piso 5 Sector Norte', '7.0"', '24.1 °C', 'SM1-C405 a C408'],
          ['REM-88945', 'MX-22', 'Columnas C-01 a C-04 Nivel 5', '6.0"', '23.8 °C', 'SM1-C409 a C412'],
        ],
      },
      notes: 'Curado inicial en pozo térmico de obra a 23°C ± 2°C durante las primeras 24 a 48 horas antes de su transporte al laboratorio acreditado.',
    },
  },

  // Módulo 2
  {
    id: 'file-mod2-planillas',
    name: 'Planilla de Cuadrillas y Asignación de Recursos',
    moduleKey: 'modulo-2',
    category: 'presupuesto',
    type: 'spreadsheet',
    author: 'Edwin Vargas',
    authorRole: 'Ingeniero Residente',
    uploadDate: '2026-03-22',
    size: '920 KB',
    description: 'Control de frentes de trabajo, distribución de oficiales, ayudantes y fierreros para subestructura y losas.',
    externalLink: 'https://docs.google.com/spreadsheets/d/construnalmed-cuadrillas-m2',
    printableContent: {
      projectTitle: 'ASIGNACIÓN DE CUADRILLAS Y RENDIMIENTO DIARIO - MÓDULO 02',
      documentCode: 'PLA-OP-CUAD-002',
      revision: 'Rev. 1',
      date: '22 de Marzo de 2026',
      approvedBy: 'Edwin Vargas (Residencia de Obra)',
      summary: 'Programación semanal de personal operativo y subcontratistas por frente de trabajo.',
      sections: [
        {
          title: 'DISTRIBUCIÓN DE FRENTES ACTIVOS',
          body: 'Frente A: Encofrado de vigas de piso 6. Frente B: Colocación de armadura en muros pantalla. Frente C: Trazado de redes hidrosanitarias en sótanos.',
        },
      ],
      notes: 'Reporte sincronizado con el bus de avance de la EDT Sonora Montana.',
    },
  },

  // Módulo 3
  {
    id: 'file-mod3-curva-s',
    name: 'Curva S y Flujo de Inversión Programado',
    moduleKey: 'modulo-3',
    category: 'informe',
    type: 'document',
    author: 'Arq. Constructor Sebastian Tabares',
    authorRole: 'Arq. Constructor',
    uploadDate: '2026-03-22',
    size: '1.4 MB',
    description: 'Informe financiero y curva S de valor ganado (EVM): Costo presupuestado de trabajo programado (PV) vs Costo real (AC).',
    externalLink: 'https://construnalmed.com/informes/curva-s-marzo.pdf',
    printableContent: {
      projectTitle: 'INFORME DE VALOR GANADO Y CONTROL PRESUPUESTAL - MÓDULO 03',
      documentCode: 'INF-FIN-EVM-003',
      revision: 'Mes 3 de Construcción',
      date: '22 de Marzo de 2026',
      approvedBy: 'Arq. Constructor Sebastian Tabares',
      summary: 'Análisis de índices de rendimiento SPI (Schedule Performance Index) = 0.98 y CPI (Cost Performance Index) = 1.02.',
      sections: [
        {
          title: 'ESTADO DE EJECUCIÓN PRESUPUESTAL',
          body: 'El proyecto se encuentra dentro del margen de varianza aceptable (-2% en tiempo, +2% en ahorro de costos directos).',
        },
      ],
      notes: 'Valores calculados sobre el presupuesto base de obra de CONSTRUNALMED.',
    },
  },
];

export const INITIAL_PROJECT: ProjectData = {
  id: 'sonora-montana',
  name: 'Sonora Montana',
  code: 'SM-ET1',
  stage: 'Etapa 1: Subestructura, Estructura y Redes',
  location: 'Sabaneta, Antioquia, Colombia',
  description: 'Proyecto de edificación en altura de 22 pisos, 3 sótanos de parqueaderos, 18,450 m² construidos, cimentación profunda y estructura sismorresistente bajo NSR-10.',
  createdAt: '2026-01-10',
  lastModified: '2026-03-22',
  createdBy: 'Arq. Constructor Sebastian Tabares',
  totalArea: '18,450 m²',
  budgetEstimated: '$ 24,800,000,000 COP',
  progressMap: {},
  files: INITIAL_FILES,
  templateType: 'sonora-montana',
};
