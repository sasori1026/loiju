import { ModuleNode, StoredProjectFile } from '../types/moduleTree';

export const OFFICIAL_MODULES_TREE: ModuleNode[] = [
  {
    code: '01',
    id: 'caso-estudio',
    title: 'Módulo 01 · Caso de Estudio',
    subtitle: 'Proyecto Piloto: Sonora Montana – Valle Residencial (Caldas, Antioquia)',
    badge: 'Piloto Activo',
    folderPath: '/01_Caso_Estudio_Sonora_Montana/',
    color: 'blue',
    iconName: 'Building2',
    submodules: [
      {
        code: '1.1',
        id: 'presentacion',
        title: 'Presentación y Ficha Técnica de la Obra',
        subtitle: 'Presentación ejecutiva (PowerPoint/PDF), memoria descriptiva y datos generales',
        folderPath: '/01_Caso_Estudio_Sonora_Montana/1.1_Presentacion_Ficha_Tecnica/',
        iconName: 'Presentation',
        hasInteractiveApp: true,
        acceptedFileTypes: ['.pptx', '.ppt', '.pdf', '.docx'],
        description: 'Alberga la presentación oficial del proyecto en PowerPoint, fichas técnicas de localización, comercialización y parámetros urbanísticos.'
      },
      {
        code: '1.2',
        id: 'inventario',
        title: 'Inventario de Planos y Especificaciones',
        subtitle: 'Planos arquitectónicos, estructurales, hidrosanitarios, eléctricos y de ventas',
        folderPath: '/01_Caso_Estudio_Sonora_Montana/1.2_Inventario_Planos_Especificaciones/',
        iconName: 'FileText',
        acceptedFileTypes: ['.dwg', '.pdf', '.rvt', '.ifc', '.xlsx'],
        description: 'Repositorio y control de versiones de planos vigentes para construcción según NSR-10 y especificaciones técnicas de Coninsa.'
      },
      {
        code: '1.3',
        id: 'edt-wbs',
        title: 'Estructura de Desglose del Trabajo (EDT / WBS)',
        subtitle: 'Descomposición jerárquica en 366 entregables interactivos y avances de obra',
        folderPath: '/01_Caso_Estudio_Sonora_Montana/1.3_EDT_WBS_Operativa/',
        iconName: 'Workflow',
        hasInteractiveApp: true,
        acceptedFileTypes: ['.json', '.mpp', '.xml', '.xlsx'],
        description: 'Base de datos del árbol de la EDT con 366 paquetes de trabajo, ponderaciones, porcentajes de avance y enlaces de control.'
      },
      {
        code: '1.4',
        id: 'fichas',
        title: 'Diccionario de la WBS (366 Fichas Técnicas)',
        subtitle: 'Fichas técnicas oficiales, criterios de aceptación, recursos y normatividad',
        folderPath: '/01_Caso_Estudio_Sonora_Montana/1.4_Diccionario_WBS_Fichas/',
        iconName: 'BookOpen',
        hasInteractiveApp: true,
        acceptedFileTypes: ['.pdf', '.docx', '.json'],
        description: 'Documentación técnica de detalle que describe el alcance específico de cada uno de los 366 entregables de la obra.'
      },
      {
        code: '1.5',
        id: 'formatos',
        title: 'Bitácora y Formatos de Control',
        subtitle: 'Actas de inicio, control de cambios, RFI/RFA, ensayos de concreto y liberación',
        folderPath: '/01_Caso_Estudio_Sonora_Montana/1.5_Bitacora_Formatos_Control/',
        iconName: 'ClipboardCheck',
        acceptedFileTypes: ['.pdf', '.xlsx', '.docx'],
        description: 'Formatos estandarizados de control de obra, protocolos de calidad y seguimiento diario de frentes de trabajo.'
      }
    ]
  },
  {
    code: '02',
    id: 'planificacion',
    title: 'Módulo 02 · Planificación y Programación',
    subtitle: 'Cronograma maestro, línea base, flujo de caja y gestión de riesgos',
    badge: 'Control Temporal',
    folderPath: '/02_Planificacion_Programacion/',
    color: 'emerald',
    iconName: 'CalendarRange',
    submodules: [
      {
        code: '2.1',
        id: 'cronograma',
        title: 'Cronograma Maestro y Línea Base (Gantt)',
        subtitle: 'Secuencia de ruta crítica, CPM y fechas contractuales de entrega',
        folderPath: '/02_Planificacion_Programacion/2.1_Cronograma_Linea_Base/',
        iconName: 'Clock',
        acceptedFileTypes: ['.mpp', '.xer', '.xlsx', '.pdf'],
        description: 'Programación de obra en Microsoft Project / Primavera P6 con hitos de Torre 1, 2 y 3.'
      },
      {
        code: '2.2',
        id: 'presupuesto',
        title: 'Presupuesto Detallado y Flujo de Caja',
        subtitle: 'Costos directos, indirectos, AIU y proyecciones financieras mensuales',
        folderPath: '/02_Planificacion_Programacion/2.2_Presupuesto_Flujo_Caja/',
        iconName: 'DollarSign',
        acceptedFileTypes: ['.xlsx', '.xls', '.pdf'],
        description: 'Presupuesto de obra por capítulos y flujo de inversión mensual proyectado.'
      },
      {
        code: '2.3',
        id: 'riesgos',
        title: 'Matriz de Gestión de Riesgos',
        subtitle: 'Identificación de riesgos geotécnicos, climáticos, sísmicos y plan de respuesta',
        folderPath: '/02_Planificacion_Programacion/2.3_Matriz_Riesgos/',
        iconName: 'AlertTriangle',
        acceptedFileTypes: ['.xlsx', '.pdf', '.docx'],
        description: 'Matriz de probabilidad e impacto según PMI y medidas de contingencia para el terreno.'
      },
      {
        code: '2.4',
        id: 'recursos',
        title: 'Plan de Asignación de Recursos y Cuadrillas',
        subtitle: 'Histograma de mano de obra (formaleteros, fierreros) y maquinaria pesada',
        folderPath: '/02_Planificacion_Programacion/2.4_Recursos_Cuadrillas/',
        iconName: 'Users',
        acceptedFileTypes: ['.xlsx', '.pdf'],
        description: 'Planificación de personal directo e indirecto y requerimiento de grúa torre y bombas de concreto.'
      },
      {
        code: '2.5',
        id: 'curva-s',
        title: 'Curvas S y Gestión del Valor Ganado (EVM)',
        subtitle: 'Monitoreo de SPI, CPI, variación de costos y proyección de finalización (EAC)',
        folderPath: '/02_Planificacion_Programacion/2.5_Curvas_S_Valor_Ganado/',
        iconName: 'TrendingUp',
        acceptedFileTypes: ['.xlsx', '.pdf'],
        description: 'Curvas de avance planificado vs ejecutado y análisis de valor ganado.'
      }
    ]
  },
  {
    code: '03',
    id: 'contratacion',
    title: 'Módulo 03 · Contratación y Adquisiciones',
    subtitle: 'Licitaciones, compras de materiales, contratos y control de subcontratistas',
    badge: 'Cadena Suministro',
    folderPath: '/03_Contratacion_Adquisiciones/',
    color: 'amber',
    iconName: 'ShoppingBag',
    submodules: [
      {
        code: '3.1',
        id: 'licitaciones',
        title: 'Cuadros Comparativos de Ofertas',
        subtitle: 'Evaluación técnica, económica y financiera de proponentes',
        folderPath: '/03_Contratacion_Adquisiciones/3.1_Cuadros_Comparativos/',
        iconName: 'Scale',
        acceptedFileTypes: ['.xlsx', '.pdf'],
        description: 'Comparación de cotizaciones para formaleta industrializada, acero y concreto premezclado.'
      },
      {
        code: '3.2',
        id: 'contratos',
        title: 'Contratos de Obra y Pólizas de Garantía',
        subtitle: 'Minutas de subcontratos, pólizas de cumplimiento, salarios y RCE',
        folderPath: '/03_Contratacion_Adquisiciones/3.2_Contratos_Polizas/',
        iconName: 'FileCheck',
        acceptedFileTypes: ['.pdf', '.docx'],
        description: 'Expedientes contractuales formalizados con pólizas aprobadas por interventoría.'
      },
      {
        code: '3.3',
        id: 'proveedores',
        title: 'Directorio y Evaluación de Proveedores',
        subtitle: 'Registro de proveedores calificados, certificados de calidad y estados',
        folderPath: '/03_Contratacion_Adquisiciones/3.3_Directorio_Proveedores/',
        iconName: 'Truck',
        acceptedFileTypes: ['.xlsx', '.pdf'],
        description: 'Base de datos de proveedores de materiales e insumos de la región.'
      },
      {
        code: '3.4',
        id: 'pedidos',
        title: 'Órdenes de Compra y Despacho',
        subtitle: 'Control de remisiones de mixer, acero figurado y materiales de acabados',
        folderPath: '/03_Contratacion_Adquisiciones/3.4_Ordenes_Compra_Despachos/',
        iconName: 'PackageCheck',
        acceptedFileTypes: ['.pdf', '.xlsx'],
        description: 'Trazabilidad de remisiones recibidas en almacén de obra.'
      },
      {
        code: '3.5',
        id: 'actas-vecindad',
        title: 'Actas de Vecindad y Entorno',
        subtitle: 'Registro fotográfico y actas notariales de edificaciones colindantes',
        folderPath: '/03_Contratacion_Adquisiciones/3.5_Actas_Vecindad/',
        iconName: 'Camera',
        acceptedFileTypes: ['.pdf', '.zip'],
        description: 'Inspección previa al inicio de excavaciones y movimiento de tierras.'
      }
    ]
  },
  {
    code: '04',
    id: 'ejecucion',
    title: 'Módulo 04 · Ejecución, Calidad y SST',
    subtitle: 'Protocolos de liberación, roturas de concreto, topografía y plan ambiental',
    badge: 'QA / QC & SST',
    folderPath: '/04_Ejecucion_Calidad_SST/',
    color: 'rose',
    iconName: 'ShieldAlert',
    submodules: [
      {
        code: '4.1',
        id: 'ensayos',
        title: 'Ensayos y Roturas de Concreto (NSR-10)',
        subtitle: 'Certificados de resistencia a 7, 14 y 28 días (PSI / MPa) y esclerometría',
        folderPath: '/04_Ejecucion_Calidad_SST/4.1_Ensayos_Roturas_Concreto/',
        iconName: 'Activity',
        acceptedFileTypes: ['.pdf', '.xlsx'],
        description: 'Curvas de maduración del concreto vaciado en muros y losas de rotación diaria.'
      },
      {
        code: '4.2',
        id: 'liberacion',
        title: 'Protocolos de Liberación de Elementos',
        subtitle: 'Checklist pre-vaciado y post-vaciado de acero, formaleta e instalaciones',
        folderPath: '/04_Ejecucion_Calidad_SST/4.2_Protocolos_Liberacion/',
        iconName: 'CheckSquare',
        acceptedFileTypes: ['.pdf', '.docx', '.xlsx'],
        description: 'Firmas de visto bueno de residencia e interventoría previas al vaciado de concreto.'
      },
      {
        code: '4.3',
        id: 'topografia',
        title: 'Control Topográfico y Plomadas de Muros',
        subtitle: 'Trazados, verificación de ejes, cotas de losas y verticalidad de torre',
        folderPath: '/04_Ejecucion_Calidad_SST/4.3_Control_Topografico/',
        iconName: 'Compass',
        acceptedFileTypes: ['.pdf', '.xlsx', '.dwg'],
        description: 'Informes de plomada y asentamientos milimétricos durante la subida de pisos.'
      },
      {
        code: '4.4',
        id: 'sst',
        title: 'Seguridad y Salud en el Trabajo (SST)',
        subtitle: 'Matriz de peligros, permisos de alturas, charlas de seguridad y EPP',
        folderPath: '/04_Ejecucion_Calidad_SST/4.4_Seguridad_Salud_SST/',
        iconName: 'HardHat',
        acceptedFileTypes: ['.pdf', '.docx', '.xlsx'],
        description: 'Gestión preventiva para trabajo en alturas y operación segura de formaleta.'
      },
      {
        code: '4.5',
        id: 'ambiental',
        title: 'Plan de Manejo Ambiental (PMA / RCD)',
        subtitle: 'Disposición certificada de escombros, puntos ecológicos y ahorro de agua',
        folderPath: '/04_Ejecucion_Calidad_SST/4.5_Manejo_Ambiental_RCD/',
        iconName: 'Leaf',
        acceptedFileTypes: ['.pdf', '.xlsx'],
        description: 'Certificados de escombreras autorizadas en el Valle de Aburrá.'
      }
    ]
  },
  {
    code: '05',
    id: 'cierre',
    title: 'Módulo 05 · Cierre y Transferencia',
    subtitle: 'Planos As-Built, manuales de usuario, entrega a copropiedad y lecciones aprendidas',
    badge: 'Entrega Final',
    folderPath: '/05_Cierre_Transferencia/',
    color: 'purple',
    iconName: 'Award',
    submodules: [
      {
        code: '5.1',
        id: 'as-built',
        title: 'Planos Récord / As-Built',
        subtitle: 'Planos actualizados con modificaciones reales ejecutadas en obra',
        folderPath: '/05_Cierre_Transferencia/5.1_Planos_As_Built/',
        iconName: 'FolderArchive',
        acceptedFileTypes: ['.dwg', '.pdf', '.ifc'],
        description: 'Planos definitivos de arquitectura, estructura e instalaciones hidrosanitarias y eléctricas.'
      },
      {
        code: '5.2',
        id: 'manuales',
        title: 'Manuales de Operación, Equipos y Garantías',
        subtitle: 'Fichas de motobombas, ascensores, plantas eléctricas y pintura exterior',
        folderPath: '/05_Cierre_Transferencia/5.2_Manuales_Garantias/',
        iconName: 'Book',
        acceptedFileTypes: ['.pdf'],
        description: 'Dossier de mantenimiento preventivo para la administración del conjunto residencial.'
      },
      {
        code: '5.3',
        id: 'entregas',
        title: 'Actas de Recibo y Entrega de Apartamentos',
        subtitle: 'Formatos de inspección con compradores y entrega de zonas comunes',
        folderPath: '/05_Cierre_Transferencia/5.3_Actas_Entrega/',
        iconName: 'Key',
        acceptedFileTypes: ['.pdf', '.xlsx'],
        description: 'Actas firmadas a satisfacción de cada una de las unidades de vivienda.'
      },
      {
        code: '5.4',
        id: 'liquidacion',
        title: 'Liquidación Económica de Contratos',
        subtitle: 'Paz y salvos finales de subcontratistas y devolución de retenciones',
        folderPath: '/05_Cierre_Transferencia/5.4_Liquidacion_Contratos/',
        iconName: 'Receipt',
        acceptedFileTypes: ['.pdf', '.xlsx'],
        description: 'Cierres de cuentas y actas de liquidación definitiva de obra.'
      },
      {
        code: '5.5',
        id: 'lecciones',
        title: 'Dossier de Lecciones Aprendidas',
        subtitle: 'Banco de buenas prácticas, mejoras en rotación de formaleta y optimizaciones',
        folderPath: '/05_Cierre_Transferencia/5.5_Lecciones_Aprendidas/',
        iconName: 'Lightbulb',
        acceptedFileTypes: ['.pdf', '.docx'],
        description: 'Documento de capitalización de conocimiento para futuros proyectos VIS de la constructora.'
      }
    ]
  }
];

// Archivos predeterminados vinculados al proyecto piloto Sonora Montaña
export const SONORA_MONTANA_PILOT_FILES: StoredProjectFile[] = [
  {
    id: 'sm-file-1-1-pptx',
    projectId: 'sonora-montana',
    moduleCode: '01',
    submoduleCode: '1.1',
    folderPath: '/01_Caso_Estudio_Sonora_Montana/1.1_Presentacion_Ficha_Tecnica/',
    name: 'Sonora_Montana_Taller_1_Presentacion_Obra.pptx',
    size: '14.8 MB',
    type: 'pptx',
    uploadDate: '2026-03-20',
    uploadedBy: 'Sebastian Tabares & Cristina Rios',
    notes: 'Presentación ejecutiva de 14 láminas con carátula, comercialización, geología, planos de tipologías y zonas comunes.',
    isDefaultPilotFile: true
  },
  {
    id: 'sm-file-1-1-memoria',
    projectId: 'sonora-montana',
    moduleCode: '01',
    submoduleCode: '1.1',
    folderPath: '/01_Caso_Estudio_Sonora_Montana/1.1_Presentacion_Ficha_Tecnica/',
    name: 'Memoria_Descriptiva_Sonora_Montana_Caldas.pdf',
    size: '3.4 MB',
    type: 'pdf',
    uploadDate: '2026-03-18',
    uploadedBy: 'Arq. Constructor Sebastian Tabares',
    notes: 'Memoria general con especificaciones urbanísticas, límites de lote y parámetros de diseño Coninsa.',
    isDefaultPilotFile: true
  },
  {
    id: 'sm-file-1-2-planos-arq',
    projectId: 'sonora-montana',
    moduleCode: '01',
    submoduleCode: '1.2',
    folderPath: '/01_Caso_Estudio_Sonora_Montana/1.2_Inventario_Planos_Especificaciones/',
    name: 'PLN-ARQ-TIPOLOGIAS-1-2-3-R1.pdf',
    size: '8.2 MB',
    type: 'pdf',
    uploadDate: '2026-03-15',
    uploadedBy: 'Cristina Rios',
    notes: 'Planos acotados de las 3 tipologías de apartamentos (50.90 m², 51.13 m², 51.66 m²).',
    isDefaultPilotFile: true
  },
  {
    id: 'sm-file-1-3-wbs-json',
    projectId: 'sonora-montana',
    moduleCode: '01',
    submoduleCode: '1.3',
    folderPath: '/01_Caso_Estudio_Sonora_Montana/1.3_EDT_WBS_Operativa/',
    name: 'WBS_Sonora_Montana_366_Nodos_Oficial.json',
    size: '420 KB',
    type: 'json',
    uploadDate: '2026-03-22',
    uploadedBy: 'Sistema CONSTRUNALMED',
    notes: 'Dataset íntegro de los 366 entregables organizados en Fases F0 a F3 con pesos y dependencias.',
    isDefaultPilotFile: true
  },
  {
    id: 'sm-file-1-4-diccionario',
    projectId: 'sonora-montana',
    moduleCode: '01',
    submoduleCode: '1.4',
    folderPath: '/01_Caso_Estudio_Sonora_Montana/1.4_Diccionario_WBS_Fichas/',
    name: 'Diccionario_EDT_Sonora_Montana_366_Fichas.pdf',
    size: '12.6 MB',
    type: 'pdf',
    uploadDate: '2026-03-19',
    uploadedBy: 'Edwin Vargas',
    notes: 'Compendio de fichas técnicas con criterios de aceptación y normativas NSR-10 aplicadas.',
    isDefaultPilotFile: true
  }
];
