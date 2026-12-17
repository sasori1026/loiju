/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  WBSNode, 
  WBSDictionaryEntry, 
  TypicalCycleActivity, 
  RACIMapping, 
  ITPItem, 
  APUItem,
  BudgetChapter,
  DailyLogEntry,
  FloorState
} from '../types';

// Tree hierarchical WBS
export const WBS_TREAT_DATA: WBSNode[] = [
  {
    id: 'A',
    code: 'A',
    name: 'Preliminares y Movimiento de Tierras',
    children: [
      { id: 'A.1', code: 'A.1', name: 'Obras provisionales (Instalación cubierta temporal tipo invernadero)', responsable: 'Residente Obra', duration: '12 días' },
      { id: 'A.2', code: 'A.2', name: 'Manejo de aguas superficiales y achique (Motobombas)', responsable: 'Auxiliar Técnico', duration: 'Permanente' },
      { id: 'A.3', code: 'A.3', name: 'Cerramiento y señalización perimetral temporal', responsable: 'SST', duration: '5 días' },
      { id: 'A.4', code: 'A.4', name: 'Descapote y limpieza (Retiro capa vegetal)', responsable: 'Maestro Cimentación', duration: '7 días' },
      { id: 'A.5', code: 'A.5', name: 'Nivelación general del terreno y compactación preliminar', responsable: 'Topógrafo', duration: '6 días' },
      { id: 'A.6', code: 'A.6', name: 'Topografía y replanteo de ejes principales', responsable: 'Topógrafo', isCritical: true, duration: '4 días' },
      { id: 'A.7', code: 'A.7', name: 'Plataformas de soporte y vías de acceso temporales', responsable: 'Residente Obra', duration: '8 días' }
    ]
  },
  {
    id: 'B',
    code: 'B',
    name: 'Subestructura (Cimentación Profunda)',
    children: [
      { id: 'B.1', code: 'B.1', name: 'Excavación manual y anillado de pilas (Cota de desplante)', responsable: 'Maestro de Cimentación', isCritical: true, duration: '25 días' },
      { id: 'B.2', code: 'B.2', name: 'Perfilado, izaje de canasta y vaciado de núcleo Tremie (f\'c = 28 MPa)', responsable: 'Ing. Estructural / QA-QC', isCritical: true, duration: '20 días' },
      { id: 'B.3', code: 'B.3', name: 'Descabezado de pilas (Demolición controlada)', responsable: 'Maestro General', duration: '5 días' },
      { id: 'B.4', code: 'B.4', name: 'Solados de limpieza (5 cm) y vigas de cimentación', responsable: 'Residente Obra', isCritical: true, duration: '15 días' },
      { id: 'B.5', code: 'B.5', name: 'Instalación de barras de espera (“pelos”) para muros estructurales', responsable: 'Inspector QA/QC', isCritical: true, duration: '6 días' },
      { id: 'B.6', code: 'B.6', name: 'Redes sanitarias e hidráulicas embebidas bajo contrapiso', responsable: 'Residente MEP', duration: '10 días' },
      { id: 'B.7', code: 'B.7', name: 'Contrapiso estructural (Vaciado losa f\'c = 21 MPa - Diafragma base)', responsable: 'Maestro Estructuras', isCritical: true, duration: '10 días' },
      { id: 'B.8', code: 'B.8', name: 'Rellenos compactados y barreras plásticas de protección', responsable: 'SST / Maestro General', duration: '7 días' }
    ]
  },
  {
    id: 'C',
    code: 'C',
    name: 'Superestructura (Ciclos Tipos Piso 1 a 19)',
    children: Array.from({ length: 19 }, (_, i) => ({
      id: `C.${i + 1}`,
      code: `C.${i + 1}`,
      name: `Ciclo Estructura Tipo — Piso ${i + 1}`,
      responsable: 'Coordinador de Estructuras',
      duration: '7 días/ciclo',
      children: [
        { id: `C.${i + 1}.1`, code: `C.${i + 1}.1`, name: 'Replanteo estructural y topografía de arranques', responsable: 'Topógrafo', duration: '1 día' },
        { id: `C.${i + 1}.2`, code: `C.${i + 1}.2`, name: 'Limpieza y liberación de barras de espera ("pelos")', responsable: 'Inspector QA/QC', duration: '0.5 días' },
        { id: `C.${i + 1}.3`, code: `C.${i + 1}.3`, name: 'Armado de acero vertical de muros estructurales', responsable: 'Maestro Fierrero', isCritical: true, duration: '2 días' },
        { id: `C.${i + 1}.4`, code: `C.${i + 1}.4`, name: 'Instalación de tuberías, ductos y cajas MEP embebidas en muros', responsable: 'Residente MEP', isCritical: true, duration: '1.5 días' },
        { id: `C.${i + 1}.5`, code: `C.${i + 1}.5`, name: 'Cierre de formaleta industrializada muros y plomeo', responsable: 'Maestro Formaletero', duration: '1 día' },
        { id: `C.${i + 1}.6`, code: `C.${i + 1}.6`, name: 'Vaciado de concreto fluido de muros f\'c = 21 MPa', responsable: 'Inspector Concretos', duration: '1 día' },
        { id: `C.${i + 1}.7`, code: `C.${i + 1}.7`, name: 'Desencofrado de muros y mantenimiento de formaleta', responsable: 'Maestro General', duration: '1 día' },
        { id: `C.${i + 1}.8`, code: `C.${i + 1}.8`, name: 'Armado de acero de refuerzo de losa de entrepiso', responsable: 'Maestro Fierrero', isCritical: true, duration: '1.5 días' },
        { id: `C.${i + 1}.9`, code: `C.${i + 1}.9`, name: 'Instalaciones hidráulicas, eléctricas y de iluminación embebidas en losa', responsable: 'Residente MEP', isCritical: true, duration: '1.5 días' },
        { id: `C.${i + 1}.10`, code: `C.${i + 1}.10`, name: 'Vaciado de losa estructural f\'c = 21 MPa con nivelación', responsable: 'Coordinador Estructuras', duration: '1 día' },
        { id: `C.${i + 1}.11`, code: `C.${i + 1}.11`, name: 'Curado por inundación continua (Encharque - 7 días)', responsable: 'Auxiliar Concretos', duration: '7 días (paralelo)' },
        { id: `C.${i + 1}.12`, code: `C.${i + 1}.12`, name: 'Desencofrado de losa y rotación para el siguiente nivel', responsable: 'Maestro General', duration: '1 día' }
      ]
    }))
  },
  {
    id: 'D',
    code: 'D',
    name: 'Redes y Sistemas Complementarios',
    children: [
      { id: 'D.1', code: 'D.1', name: 'Red hidrosanitaria (Bajantes principales, acometidas y presiones)', responsable: 'Residente MEP', duration: '40 días' },
      { id: 'D.2', code: 'D.2', name: 'Red eléctrica central y sistema de tableros por piso', responsable: 'Supervisor Eléctrico', duration: '45 días' },
      { id: 'D.3', code: 'D.3', name: 'Ductería de telecomunicaciones y cableado de datos', responsable: 'Supervisor MEP', duration: '30 días' },
      { id: 'D.4', code: 'D.4', name: 'Ductería mecánica de ventilación y shafts HVAC', responsable: 'Supervisor HVAC', duration: '25 días' },
      { id: 'D.5', code: 'D.5', name: 'Red contra incendio y sistema de rociadores pasivos', responsable: 'Residente MEP', duration: '35 días' },
      { id: 'D.6', code: 'D.6', name: 'Mallas de puesta a tierra y pararrayos central', responsable: 'Inspector Eléctrico', duration: '10 días' },
      { id: 'D.7', code: 'D.7', name: 'Pruebas generales de estanqueidad, hermeticidad e iluminación', responsable: 'QA/QC MEP', duration: '15 días' }
    ]
  },
  {
    id: 'E',
    code: 'E',
    name: 'Acabados y Arquitectura',
    children: [
      { id: 'E.1', code: 'E.1', name: 'Mampostería liviana y muros secos divisores internivel', responsable: 'Maestro Acabados', duration: '50 días' },
      { id: 'E.2', code: 'E.2', name: 'Estucos, pañetes finos y preparación de muros', responsable: 'Subcontratista Acabados', duration: '45_dias' },
      { id: 'E.3', code: 'E.3', name: 'Enchapes, pisos cerámicos y porcelanatos en áreas comunes y apartamentos', responsable: 'Maestro Acabados', duration: '60 días' },
      { id: 'E.4', code: 'E.4', name: 'Carpintería de madera (Puertas, clósets, cocinas integrales)', responsable: 'Carpintero Jefe', duration: '40 días' },
      { id: 'E.5', code: 'E.5', name: 'Pintura interior de vinilo y recubrimientos de fachada texturizados', responsable: 'Subcontratista Pintura', duration: '30 días' },
      { id: 'E.6', code: 'E.6', name: 'Cielos rasos en drywall con pases de iluminación decorativa', responsable: 'Instalador Drywall', duration: '25 días' },
      { id: 'E.7', code: 'E.7', name: 'Fachadas flotantes, ventanería y ventanales panorámicos', responsable: 'Supervisor Fachadas', duration: '35 días' }
    ]
  },
  {
    id: 'F',
    code: 'F',
    name: 'Cierre y Entrega Técnico-Administrativa',
    children: [
      { id: 'F.1', code: 'F.1', name: 'Pruebas finales de funcionamiento y barrido de redes', responsable: 'Interventoría', duration: '10 días' },
      { id: 'F.2', code: 'F.2', name: 'Confección del libro de Punch List (Detalles de entrega)', responsable: 'QA/QC', duration: '8 días' },
      { id: 'F.3', code: 'F.3', name: 'Levantamiento y entrega de planos récord (As-Built)', responsable: 'Dibujante CAD / Residente', duration: '15 días' },
      { id: 'F.4', code: 'F.4', name: 'Consolidación de manuales de uso, certificados de calibración y garantías', responsable: 'Administrador Obra', duration: '10 días' },
      { id: 'F.5', code: 'F.5', name: 'Entrega final y recibo oficial del cliente interventor', responsable: 'Director de Proyecto', duration: '5 días' }
    ]
  }
];

// Structural dictionary for specific activities
export const WBS_DICTIONARY_DATA: Record<string, WBSDictionaryEntry> = {
  'A.1.1': {
    code: 'A.1.1',
    name: 'Instalación de cubierta provisional tipo invernadero',
    description: 'Montaje de una cubierta plástica temporal de alta resistencia sobre una estructura tubular ligera, diseñada para proteger la zona de excavación de pilas y cimentaciones contra precipitaciones que afecten la cohesión del suelo.',
    scope: [
      'Montaje de andamiaje y soportes metálicos tubulares externos.',
      'Instalación de lona/polietileno calibre industrial impermeable con amarre elástico reforzado.',
      'Habilitación de canalizaciones perimetrales para la evacuación inmediata de aguas combinadas.',
      'Prueba de resistencia a viento e impermeabilidad antes de iniciar excavación.'
    ],
    responsable: 'Ingeniero Residente de Estructuras',
    labor: ['Oficiales de montaje (2)', 'Ayudantes de obra civil (3)'],
    materials: ['Soporte tubular metálico de 2"', 'Plástico invernadero calibre 6 de alta resistencia', 'Grava para filtros temporales'],
    equipment: ['Andamios certificados', 'Herramientas menores', 'Martillo neumático ligero'],
    predecessor: 'Localización e instalaciones administrativas preliminares',
    successor: 'A.2.1 Descapote y limpieza de lote',
    risks: ['Desgarro de la cubierta por vientos ráfaga mayores a 40 km/h.', 'Acumulación de bolsas de agua por pendiente deficiente.', 'Colapso estructural del marco por sobrecarga.'],
    restrictions: ['No alterar el perfil de flujo natural de escorrentía hacia el exterior del predio.', 'Respetar límites de altura de redes eléctricas de media tensión colindantes.'],
    qaqc: ['Verificación visual de escurrimiento de aguas sin filtraciones.', 'Certificado de andamiaje seguro.', 'Anclaje antiviento inspeccionado.'],
    acceptanceCriteria: ['Cobertura protectora del 100% del área de pilas asignada.', 'Presencia de diques de desvío pluvial funcionales.', 'Estabilidad estructural estática validada ante empuje.'],
    normative: 'NSR-10 Título J / OSHA 1926.451',
    holdPoint: 'HP-EXC-01 (Aprobación de la estructura antes de excavar pilas)',
    deliverables: ['Planilla de liberación del andamio', 'Acta de inspección visual de cubierta plástica']
  },
  'B.1.3': {
    code: 'B.1.3',
    name: 'Excavación manual de tramos sucesivos de pila',
    description: 'Excavación manual controlada de las pilas de cimentación profunda de la torre civil, realizada en avances métricos sucesivos con apuntalamiento mecánico y vaciado secuencial de anillos protectores de concreto armado (anillado seco) hasta alcanzar la cota rocosa de desplante estipulada.',
    scope: [
      'Excavación manual por pica y pala de suelo en módulos de 1.0 m profundo.',
      'Habilitación de formaletas anulares metálicas.',
      'Armado de malla de acero de refuerzo para el anillo.',
      'Vaciado de concreto de 21 MPa para conformar el anillo protector en un ciclo diario de 24h.',
      'Bombeo continuo asistido en caso de infiltraciones del nivel freático.'
    ],
    responsable: 'Maestro Especialista de Cimentaciones / Residente Geotécnico',
    labor: ['Excavadores certificados en espacios confinados (2 por pila)', 'Ayudantes en boca de pozo (2)', 'Winchetero calificado (1)'],
    materials: ['Anillos de acero corrugado fy=420 MPa', 'Malla electrosoldada', 'Concreto fluido de fraguado rápido (21 MPa)', 'Madera inmunizada para apuntalamientos imprevistos'],
    equipment: ['Trípode certificado de izaje', 'Winche eléctrico con microfreno de seguridad', 'Detector multigas portátil (O2, CO, H2S)', 'Extractor de aire centrífugo', 'Bombas de achique sumergibles de 2HP'],
    predecessor: 'B.1.1 Trazado topográfico de centros de pila',
    successor: 'B.1.4 Inspección geológica de fondo de excavación',
    risks: ['Atmósfera deficiente en oxígeno o presencia de gases nocivos en pozo.', 'Colapso de taludes no anillados o fallas en el anillo de concreto.', 'Caída de objetos pesados al interior de la excavación.'],
    restrictions: ['Solo excavar un máximo de 1.0 m continuo sin vaciar el respectivo anillo de concreto.', 'Nivel de agua freática superior debe ser controlado por bombeo antes de descender operarios.'],
    qaqc: ['Monitoreo continuo de gases en foso con bitácora cada hora.', 'Inspección de verticalidad de excavación por plomada de foso.', 'Ensayos de compresión del concreto del anillado.'],
    acceptanceCriteria: ['Desviación del eje de la pila menor al 1% del diámetro estipulado.', 'Espesor uniforme de los anillos metálicos y de concreto de mínimo 10 cm.', 'Inexistencia de fallas visuales, fisuración o desprendimiento en el recubrimiento de los anillos.'],
    normative: 'NSR-10 Título Ca. (Estructuras de Cimentación) / Resolución 4272/2021 (Trabajo en Alturas)',
    holdPoint: 'HP-EXC-02 (Liberación de sello y excavación por Geotecnista)',
    deliverables: ['Registro diario de monitoreo de atmósferas con testigo multigas', 'Acta de replanteo vertical e inspección de desplome de pila']
  },
  'B.3.5': {
    code: 'B.3.5',
    name: 'Instalación de barras de espera (“pelos”) para muros estructurales',
    description: 'Ubicación, alineación y rigidización de las armaduras de refuerzo vertical que nacerán monolíticamente desde las vigas de fundación para dar continuidad de tracción y corte a los muros principales de la superestructura, evitando anclajes epóxicos posteriores y garantizando empalmes mecánicos óptimos antes de verter el concreto del contrapiso.',
    scope: [
      'Replanteo topográfico de alta precisión de los ejes de muros estructurales sobre la parrilla de vigas.',
      'Habilitación de guías estructurales metálicas soldados o amarrados para estabilizar verticalmente las barras de espera.',
      'Colocación del acero en longitudes de desarrollo indicadas por la norma NSR-10.',
      'Protección anticorrosiva temporal y envoltura de las puntas roscadas o lisas superiores.'
    ],
    responsable: 'Ingeniero Calculista / Coordinador Estructural QA/QC',
    labor: ['Oficiales de armadura calificados (3)', 'Ayudantes de refilado (4)'],
    materials: ['Barras de acero corrugado de 3/4" y 1" Grado 60', 'Plástico de protección tubular contra curado y lechada', 'Alambre recocido de calibre 18'],
    equipment: ['Estación Total Topográfica / Nivel de Precisión', 'Cizallas y dobladoras manuales', 'Herramientas menores'],
    predecessor: 'B.3.4 Armado de refuerzo de vigas de cimentación',
    successor: 'B.3.8 Vaciado de vigas de fundación y contrapiso base',
    risks: ['Desplazamiento horizontal de las barras durante el vaciado del concreto de vigas.', 'Longitudes de traslape insuficientes menores a la especificación estructural.', 'Contaminación de las barras con aditivos desmoldantes o lechada de concreto endurecido.'],
    restrictions: ['No se permite enderezar en frío barras dobladas con soplete de calor excesivo.', 'Bajo ninguna circunstancia se omitirá el amarre a la parrilla inferior de la cimentación.'],
    qaqc: ['Verificación milimétrica de la ubicación con estación topográfica por doble lectura.', 'Inspección visual del 100% de los ganchos inferiores de anclaje.'],
    acceptanceCriteria: ['Hito crítico de tolerancia posicional de barras de waiting: máximo ±3mm.', 'Consistencia en la longitud libre superior igual o mayor a 60 diámetros de la barra (60d).', 'Amarre rígido que impida vibración del acero sin deformación permanente.'],
    normative: 'NSR-10 Capítulo C.21 / ACI 318-19 Section 25.4 (Development & Splices)',
    holdPoint: 'HP-STR-01 (Liberación e Inspección previa a vaciados de cimentación)',
    deliverables: ['Acta topográfica firmada de replanteo de barras', 'Reporte de liberación de acero estructural de la interventoría']
  },
  'C.1.3': {
    code: 'C.1.3',
    name: 'Armado de acero vertical y horizontal de muros estructurales',
    description: 'Habilitación, amarre y colocación de armaduras estructurales de tracción (acero longitudinal y estribos de confinamiento a 135°) para los muros de concreto del edificio residencial, asegurando el cumplimiento de la transferencia de esfuerzos a cortante y cargas gravitacionales.',
    scope: [
      'Transporte interno vertical y horizontal de barras de acero fy = 420 MPa por ganchos de elevación.',
      'Amarre de estribos cruzados y barras longitudinales según planos detallados estructurales.',
      'Colocación de separadores plásticos de recubrimiento mínimo (3 cm).',
      'Aseguramiento de traslapes obligatorios con los arranques dejados en la cimentación o nivel inferior.'
    ],
    responsable: 'Inspector de Estructuras Civil / Residente Técnico',
    labor: ['Oficiales armadores de acero (4)', 'Ayudantes de transporte de material (4)'],
    materials: ['Barras de acero de refuerzo corrugado grado 60', 'Separadores de hule / botones plásticos de espesor 30mm', 'Alambre dulce calibre 18 para amarre'],
    equipment: ['Cortadora de acero eléctrica portátil', 'Ganchos de elevación seguros', 'Andamios de caballete certificados'],
    predecessor: 'C.1.1 Replanteo y topografía de arranques de muros',
    successor: 'C.1.4 Instalación de ducterías y pases técnicos MEP embebidos',
    risks: ['Pérdida de recubrimiento de diseño por empuje de la formaleta.', 'Traslapes mal distribuidos en la misma sección crítica del muro.', 'Congestión de acero que impida el libre flujo del concreto fluido.'],
    restrictions: ['Prohibido calentar el acero estructural para generar dobleces en el sitio.', 'No iniciar el armado de muros sin contar con el acta aprobada de liberación del piso inmediatamente inferior.'],
    qaqc: ['Chequeo visual exhaustivo del espaciamiento entre conectores sísmicos y estribos confinados.', 'Medición de recubrimientos de caras anterior y posterior.'],
    acceptanceCriteria: ['Número exacto de barras principales y estribos según diseño estructural.', 'Separación regular de estribos con ganchos cerrados a 135 grados funcionales.', 'Alineación perfecta del eje del muro respecto al replanteo base.'],
    normative: 'NSR-10 / ACI 318 Estructuras Sismorresistentes Especiales (DES)',
    holdPoint: 'HP-STR-03 (Liberación de armadura de muros antes del cierre de formaleta)',
    deliverables: ['Planilla de control de figuración de acero', 'Lista de verificación de armado de muros aprobada por Interventoría']
  },
  'C.1.4': {
    code: 'C.1.4',
    name: 'Instalaciones de redes y pases MEP embebidos en muros estructurales',
    description: 'Instalación técnica previa al vaciado de tuberías eléctricas EMT, ductos de conducción sanitaria de PVC, pases de ventilación y cajas octagonales/2x4 embebidas rígidamente en el espesor del muro estructural antes del cierre de la formaleta.',
    scope: [
      'Fijación de ducterías plásticas e hidráulicas mediante abrazaderas plásticas y soldaduras a la armadura de acero del muro.',
      'Sellado hermético de acoples y terminales de cajas de paso para prevenir intrusión de lechada de cemento.',
      'Instalación de pasamuros metálicos y camisas (sleeves) de protección en pases de tuberías de presión.',
      'Prueba de continuidad de ductos eléctricos mediante guataca / guías pasacables.'
    ],
    responsable: 'Residente Especialista MEP / Supervisor Eléctrico',
    labor: ['Electricistas especialistas (2)', 'Plomeros certificados (2)', 'Ayudantes de redes (2)'],
    materials: ['Tubería rígida PVC Conduit para redes eléctricas', 'Cajas de chapa metálicas galvanizadas reforzadas 2x4 y 4x4', 'Accesorios de acoplamiento de pegamento PVC / soldadura rápida', 'Cinta plástica industrial de obturación'],
    equipment: ['Dobladora de tubos EMT manual', 'Soplete de aire térmico', 'Guía pasachapas de nylon', 'Nivel digital de burbuja'],
    predecessor: 'C.1.3 Armado de acero de refuerzo de muros',
    successor: 'C.1.5 Cierre de formaleta de muros',
    risks: ['Flotación o desplazamiento de ducterías por empuje hidrostático del concreto fluido.', 'Aplastamiento o rotura de tuberías plásticas Conduit durante el vibrado mecánico.', 'Obstrucción interna por ingreso accidental de mezcla plástica de mortero.'],
    restrictions: ['No colocar tuberías de diámetro exterior mayor a un tercio (1/3) del espesor total del muro de concreto.', 'No dañar o reubicar barras estructurales principales de la armadura para acomodar cajas eléctricas.'],
    qaqc: ['Prueba hidrostática preliminar bajo presión de tuberías hidráulicas embebidas.', 'Prueba de soplado con compresor en ductos eléctricos.'],
    acceptanceCriteria: ['Pinchado y amarrado firme de todas las tuberías que impida movimiento accidental.', 'Hermeticidad de cada empalme verificada visualmente.', 'Cajas eléctricas embebidas alineadas a plomo de la futura cara exterior del muro.'],
    normative: 'Código Eléctrico Nacional (NTC 2050 / RETIE) / NSR-10 Título K',
    holdPoint: 'HP-MEP-01 (Liberación conjunta de Redes Embebidas bajo inspección)',
    deliverables: ['Checklist de liberación preliminar de redes de acoplamiento', 'Certificado de continuidad de ductería eléctrica y taponeo seguro']
  },
  'C.1.10': {
    code: 'C.1.10',
    name: 'Vaciado de concreto fluido de losa y vigas f\'c = 21 MPa',
    description: 'Vaciado masivo continuo de concreto estructural premezclado de baja viscosidad y alta manejabilidad para la losa maciza de entrepiso y vigas perimetrales, utilizando bombeo estacionario neumático y vibrado mecánico profundo de consolidación.',
    scope: [
      'Inspección previa de estanqueidad, apuntalamientos inferiores de la formaleta de losa.',
      'Recepción, toma de temperatura y ensayo de revenimiento (slump) de los camisones mezcladores (mixers).',
      'Vaciado por tramos sistemáticos de concreto bombeado de f\'c = 21 MPa.',
      'Reglado, nivelado superficial mediante regla vibratoria y nivel óptico.',
      'Toma de testigos cilíndricos para ensayos de compresión acelerados a 7 y 28 días.'
    ],
    responsable: 'Coordinador de Concretos y Estructuras / Ingeniero de Control Calidad',
    labor: ['Operadores de bomba y manguera de llenado (2)', 'Operadores de vibrador de aguja (2)', 'Oficiales de reglado y nivelación (3)', 'Laboratorista de cilindros (1)'],
    materials: ['Concreto premezclado dosificado f\'c=21 MPa con aditivo plastificante', 'Membrana protectora de evaporación rápida / aditivo curador', 'Agua potable civil'],
    equipment: ['Bomba estacionaria de concreto hidráulica telescópica', 'Vibradores de aguja excéntricos excéntricos de 1.5"', 'Regla vibratoria de perfil de aluminio de 3m', 'Fondeadora rotatoria de acabado plano'],
    predecessor: 'C.1.9 Liberación final de refuerzos y MEP en losa de entrepiso',
    successor: 'C.1.11 Proceso de curado por inundación continua (Diques de arena)',
    risks: ['Generación de juntas frías por detención de bombeo mayor a 45 minutos.', 'Segregación severa de agregados por vibrado excesivo de los operarios.', 'Fisuración plástica por contracción de fraguado ante viento y sol fuertes.'],
    restrictions: ['Prohibido agregar agua adicional al canal de descarga del camión mixer en obra.', 'No vaciar concreto con asentamientos menores a 6 pulgadas para evitar vacíos internos en el acero.'],
    qaqc: ['Ensayo de revenimiento (Slump) de cada camión de entrega en sitio.', 'Medición y registro diario del número de cilindros tomados por lote de mezclado.'],
    acceptanceCriteria: ['Nivelación superficial máxima de tolerancia de ±5 mm en cualquier vano de 3m.', 'Ausencia total de hormigueros calados en la cara inferior de vigas y losas al desencofrar.', 'Resistencia de especificación probada por informes del laboratorio acreditado de roturas.'],
    normative: 'ACI 301 (Specifications for Structural Concrete) / ASTM C31 & C39 (Cylinder Compression Tests)',
    holdPoint: 'HP-CON-01 (Autorización definitiva de vaciado de losa por Interventor)',
    deliverables: ['Planilla de control de vaciado (Volumen total, Slump, Temperatura)', 'Resultados preliminares de resistencia de cilindros a los 7 días']
  }
};

// Returns initial floor configurations for the tower including Preliminaries and Substructure
export function generateInitialFloors(): FloorState[] {
  const floors: FloorState[] = [];

  // 1. Obras Preliminares (Level -2)
  floors.push({
    level: -2,
    status: 'completed',
    progress: 100,
    layerType: 'preliminar',
    displayName: 'Preliminares: Obra & Lote',
    cycleActivities: [
      { id: 'L-2-A1', code: 'A.1.1', name: 'Descapote y retiro de capa vegetal de lote', day: 1, status: 'completed', progress: 100, responsable: 'Operador Retroexcavadora', checklist: [{ label: 'Capa vegetal retirada', done: true }, { label: 'Material transportado a escombrera autorizada', done: true }] },
      { id: 'L-2-A2', code: 'A.1.2', name: 'Cerramientos de obra y campamentos provisionales', day: 3, status: 'completed', progress: 100, responsable: 'Residente Obra', checklist: [{ label: 'Valla del proyecto y cerramiento rígido', done: true }, { label: 'Campamentos de personal e interventoría', done: true }] },
      { id: 'L-2-A3', code: 'A.1.3', name: 'Replanteo general del lote y linderos topográficos', day: 4, status: 'completed', progress: 100, responsable: 'Topógrafo de Obra', checklist: [{ label: 'Puntos base referenciados IGAC', done: true }, { label: 'Acta civil de colindancias firmada', done: true }] },
      { id: 'L-2-A4', code: 'A.1.4', name: 'Acometidas provisionales de agua y luz de red pública', day: 5, status: 'completed', progress: 100, responsable: 'Instalador MEP', checklist: [{ label: 'Contador de agua operativo', done: true }, { label: 'Caja de distribución y polo a tierra listos', done: true }] }
    ]
  });

  // 2. Subestructura Pilas (Level -1)
  floors.push({
    level: -1,
    status: 'completed',
    progress: 100,
    layerType: 'subestructura',
    displayName: 'Subestructura: Pilas',
    cycleActivities: [
      { id: 'L-1-A1', code: 'B.1.1', name: 'Excavación manual e instalación de anillos sismo', day: 1, status: 'completed', progress: 100, responsable: 'Operario de Pilas', checklist: [{ label: 'Pilas excavadas bajo profundidad de rechazo', done: true }, { label: 'Anillados de concreto fraguados', done: true }] },
      { id: 'L-1-A2', code: 'B.1.2', name: 'Armaduras longitudinales de canasta estructural', day: 4, status: 'completed', progress: 100, responsable: 'Maestro Fierrero', checklist: [{ label: 'Traslapos en zona de corte amarrados', done: true }, { label: 'Separadores tipo botón instalados', done: true }] },
      { id: 'L-1-A3', code: 'B.1.3', name: 'Arranque vertical de pelos de conectores para muros', day: 5, status: 'completed', progress: 100, responsable: 'Topógrafo', checklist: [{ label: 'Ejes centrados con estación total', done: true }] },
      { id: 'L-1-A4', code: 'B.1.4', name: 'Vaciado de concreto nucleo Tremie f\'c = 28 MPa', day: 6, status: 'completed', progress: 100, responsable: 'Inspector Concretos', checklist: [{ label: 'Toma de cilindros de prueba', done: true }, { label: 'Slump promedio 8 pulgadas verificado', done: true }] }
    ]
  });

  // 3. Subestructura Vigas (Level 0)
  floors.push({
    level: 0,
    status: 'completed',
    progress: 100,
    layerType: 'subestructura',
    displayName: 'Subestructura: Vigas & Losa',
    cycleActivities: [
      { id: 'L0-A1', code: 'B.2.1', name: 'Excavación de zanjas y perfilamiento de vigas de amarre', day: 1, status: 'completed', progress: 100, responsable: 'Oficial Rigger', checklist: [{ label: 'Cota de excavación aprobada', done: true }] },
      { id: 'L0-A2', code: 'B.2.2', name: 'Armado de canastas de vigas de cimentación y nudos', day: 3, status: 'completed', progress: 100, responsable: 'Maestro Fierrero', checklist: [{ label: 'Acero longitudinal grado 60', done: true }, { label: 'Confinamiento de estribos según NSR-10', done: true }] },
      { id: 'L0-A3', code: 'B.2.3', name: 'Paso de redes principales MEP bajo contrapiso', day: 4, status: 'completed', progress: 100, responsable: 'Residente MEP', checklist: [{ label: 'Tuberías de drenaje con pendientes de 2%', done: true }] },
      { id: 'L0-A4', code: 'B.2.4', name: 'Vaciado de concreto premezclado de vigas y losa contrapiso', day: 6, status: 'completed', progress: 100, responsable: 'Coordinador Estructuras', checklist: [{ label: 'Concreto f\'c = 21 MPa vaciado y reglado', done: true }, { label: 'Espesor mínimo de 15cm verificado', done: true }] }
    ]
  });

  // 4. Superestructura (Levels 1 to 19)
  for (let l = 1; l <= 19; l++) {
    // Determine an offset starting state depending on level to represent a realistic ongoing project
    let status: 'pending' | 'in_progress' | 'completed' | 'qa_qc' | 'blocked' = 'pending';
    let progress = 0;
    
    if (l <= 5) {
      status = 'completed';
      progress = 100;
    } else if (l === 6) {
      status = 'qa_qc';
      progress = 90;
    } else if (l === 7) {
      status = 'in_progress';
      progress = 45;
    } else if (l === 8) {
      status = 'blocked';
      progress = 25;
    } else {
      status = 'pending';
      progress = 0;
    }

    const cycleActivities: TypicalCycleActivity[] = [
      { id: `L${l}-A1`, code: `C.${l}.1`, name: 'Replanteo estructural y topografía de arranques', day: 1, status: l <= 5 ? 'completed' : l === 6 ? 'completed' : l === 7 ? 'completed' : l === 8 ? 'completed' : 'pending', progress: l <= 5 ? 100 : l === 6 ? 100 : l === 7 ? 100 : l === 8 ? 100 : 0, responsable: 'Topógrafo', checklist: [{ label: 'Ejes verificados con Estación', done: l <= 7 }, { label: 'Acta de replanteo firmada', done: l <= 7 }] },
      { id: `L${l}-A2`, code: `C.${l}.2`, name: 'Limpieza y liberación de barras de espera ("pelos")', day: 2, status: l <= 5 ? 'completed' : l === 6 ? 'completed' : l === 7 ? 'completed' : l === 8 ? 'in_progress' : 'pending', progress: l <= 5 ? 100 : l === 6 ? 100 : l === 7 ? 100 : l === 8 ? 40 : 0, responsable: 'Inspector QA/QC', checklist: [{ label: 'Pelos liberados de óxido/lechada', done: l <= 7 }, { label: 'Longitud de traslape verificada', done: l <= 7 }] },
      { id: `L${l}-A3`, code: `C.${l}.3`, name: 'Armado de acero vertical de muros estructurales', day: 2, status: l <= 5 ? 'completed' : l === 6 ? 'completed' : l === 7 ? 'completed' : l === 8 ? 'pending' : 'pending', progress: l <= 5 ? 100 : l === 6 ? 100 : l === 7 ? 100 : 0, responsable: 'Maestro Fierrero', checklist: [{ label: 'Diámetro e hilos de barras correctos', done: l <= 7 }, { label: 'Estribos confinados amarrados a 135°', done: l <= 7 }] },
      { id: `L${l}-A4`, code: `C.${l}.4`, name: 'Instalación de tuberías, ductos y cajas MEP embebidas', day: 3, status: l <= 5 ? 'completed' : l === 6 ? 'completed' : l === 7 ? 'in_progress' : 'pending', progress: l <= 5 ? 100 : l === 6 ? 100 : l === 7 ? 60 : 0, responsable: 'Residente MEP', checklist: [{ label: 'Tuberías PVC conduits aseguradas', done: l <= 5 || l === 6 }, { label: 'Cajas protegidas contra mezcla', done: l <= 5 || l === 6 }] },
      { id: `L${l}-A5`, code: `C.${l}.5`, name: 'Cierre de formaleta industrializada muros y plomeo', day: 4, status: l <= 5 ? 'completed' : l === 6 ? 'completed' : l === 7 ? 'pending' : 'pending', progress: l <= 5 ? 100 : l === 6 ? 100 : 0, responsable: 'Maestro Formaletero', checklist: [{ label: 'Alineación y plomadas validadas', done: l <= 5 || l === 6 }, { label: 'Desmoldante aplicado homogéneo', done: l <= 5 || l === 6 }] },
      { id: `L${l}-A6`, code: `C.${l}.6`, name: 'Vaciado de concreto de muros f\'c = 21 MPa', day: 4, status: l <= 5 ? 'completed' : l === 6 ? 'completed' : l === 7 ? 'pending' : 'pending', progress: l <= 5 ? 100 : l === 6 ? 100 : 0, responsable: 'Inspector Concretos', checklist: [{ label: 'Slump ensayado en mixer', done: l <= 5 || l === 6 }, { label: 'Vibrado uniforme ejecutado', done: l <= 5 || l === 6 }] },
      { id: `L${l}-A7`, code: `C.${l}.7`, name: 'Desencofrado de muros y mantenimiento de formaleta', day: 5, status: l <= 5 ? 'completed' : l === 6 ? 'completed' : l === 7 ? 'pending' : 'pending', progress: l <= 5 ? 100 : l === 6 ? 100 : 0, responsable: 'Maestro General', checklist: [{ label: 'Desencofre manual sin cuñas agresivas', done: l <= 5 || l === 6 }, { label: 'Limpieza y aceitado de paneles', done: l <= 5 || l === 6 }] },
      { id: `L${l}-A8`, code: `C.${l}.8`, name: 'Armado de acero de refuerzo de losa de entrepiso', day: 5, status: l <= 5 ? 'completed' : l === 6 ? 'completed' : l === 7 ? 'pending' : 'pending', progress: l <= 5 ? 100 : l === 6 ? 100 : 0, responsable: 'Maestro Fierrero', checklist: [{ label: 'Parrillas amarradas uniformes', done: l <= 5 || l === 6 }, { label: 'Refuerzos colocados en ductos', done: l <= 5 || l === 6 }] },
      { id: `L${l}-A9`, code: `C.${l}.9`, name: 'Instalaciones hidráulicas, eléctricas y de luz en losa', day: 6, status: l <= 5 ? 'completed' : l === 6 ? 'completed' : l === 7 ? 'pending' : 'pending', progress: l <= 5 ? 100 : l === 6 ? 100 : 0, responsable: 'Residente MEP', checklist: [{ label: 'Pases sanitarios herméticos', done: l <= 5 || l === 6 }, { label: 'Guías de continuidad eléctrica OK', done: l <= 5 || l === 6 }] },
      { id: `L${l}-A10`, code: `C.${l}.10`, name: 'Vaciado de losa estructural f\'c = 21 MPa con nivelación', day: 6, status: l <= 5 ? 'completed' : l === 6 ? 'completed' : l === 7 ? 'pending' : 'pending', progress: l <= 5 ? 100 : l === 6 ? 100 : 0, responsable: 'Coordinador Estructuras', checklist: [{ label: 'Cota superior nivelada', done: l <= 5 || l === 6 }, { label: 'Cilindros rotulados para laboratorio', done: l <= 5 || l === 6 }] },
      { id: `L${l}-A11`, code: `C.${l}.11`, name: 'Curado por inundación continua (Encharque - 7 días)', day: 7, status: l <= 5 ? 'completed' : l === 6 ? 'in_progress' : l === 7 ? 'pending' : 'pending', progress: l <= 5 ? 100 : l === 6 ? 50 : 0, responsable: 'Auxiliar Concretos', checklist: [{ label: 'Espejo constante de agua activo', done: l <= 5 }] },
      { id: `L${l}-A12`, code: `C.${l}.12`, name: 'Desencofrado de losa and rotación para el siguiente nivel', day: 7, status: l <= 4 ? 'completed' : l === 5 ? 'completed' : l === 6 ? 'pending' : 'pending', progress: l <= 4 ? 100 : l === 5 ? 100 : 0, responsable: 'Maestro General', checklist: [{ label: 'Soportes de seguridad cargados', done: l <= 5 }, { label: 'Paneles apilados ordenados', done: l <= 5 }] }
    ];

    // Compute actual average progress based on completed activities
    const totProgress = cycleActivities.reduce((acc, curr) => acc + curr.progress, 0);
    const calculatedProgress = Math.round(totProgress / cycleActivities.length);

    floors.push({
      level: l,
      status: status,
      progress: calculatedProgress,
      cycleActivities: cycleActivities,
      notes: l === 8 ? 'Retraso en entrega del pedido de acero grado 60 de la distribuidora perimetral.' : l === 6 ? 'Curado continuo activo en losa, pendiente remoción de formaleta y liberación' : undefined,
      layerType: 'piso',
      displayName: `Superestructura: Piso ${l}`
    });
  }

  return floors;
}

// Global RACI Matrix Data
export const RACI_MATRIX_DATA: RACIMapping[] = [
  { activity: 'Excavaciones de Pilas (B.1)', residente: 'A', qaqc: 'C', maestro: 'R', sst: 'C', contratista: 'R' },
  { activity: 'Perfilado y Vaciado Núcleo Tremie (B.2)', residente: 'A', qaqc: 'C', maestro: 'R', sst: 'C', contratista: 'R' },
  { activity: 'Descabezado de Pilas (B.3)', residente: 'A', qaqc: 'I', maestro: 'R', sst: 'I', contratista: 'R' },
  { activity: 'Armado de Acero Vigas de Fundación (B.4)', residente: 'A', qaqc: 'C', maestro: 'R', sst: 'I', contratista: 'R' },
  { activity: 'Colocación Barras de Espera "Pelos" (B.5)', residente: 'A', qaqc: 'C', maestro: 'R', sst: 'I', contratista: 'R' },
  { activity: 'Armado de Acero Muros (Piso Tipo) (C.X.3)', residente: 'A', qaqc: 'C', maestro: 'R', sst: 'I', contratista: 'R' },
  { activity: 'Instalaciones MEP Embebidas en Muro (C.X.4)', residente: 'C', qaqc: 'I', maestro: 'I', sst: 'I', contratista: 'R' },
  { activity: 'Vaciado Concreto de Muros f\'c = 21 MPa (C.X.6)', residente: 'A', qaqc: 'C', maestro: 'R', sst: 'C', contratista: 'R' },
  { activity: 'Armado de Refuerzo Losa (C.X.8)', residente: 'A', qaqc: 'C', maestro: 'R', sst: 'I', contratista: 'R' },
  { activity: 'Vaciado Losa de Entrepiso (C.X.10)', residente: 'A', qaqc: 'C', maestro: 'R', sst: 'C', contratista: 'R' },
  { activity: 'Curado de Losa por Encharque (C.X.11)', residente: 'A', qaqc: 'C', maestro: 'R', sst: 'I', contratista: 'I' },
  { activity: 'Sellos Cortafuego MEP (D.5)', residente: 'C', qaqc: 'C', maestro: 'I', sst: 'I', contratista: 'R' }
];

// Initial ITP Items with real context
export const INITIAL_ITP_DATA: ITPItem[] = [
  { id: 'ITP-01', activityName: 'Excavación profunda de pilas', inspectionType: 'Geométrica y Geotécnica', frequency: 'Por cada pila', responsable: 'Geotecnista / Interventor', holdPointCode: 'HP-EXC-01', holdPointRequired: true, status: 'approved', inspector: 'Ing. Carlos Mendoza (Interventor)', recordFile: 'ACTA-EXC-PILAS-012.pdf' },
  { id: 'ITP-02', activityName: 'Instalación de canasta y refuerzo de pilas', inspectionType: 'Armado de Acero y Separadores', frequency: 'Por cada pila', responsable: 'QA/QC Estructural', holdPointCode: 'HP-EXC-02', holdPointRequired: true, status: 'approved', inspector: 'Ing. Laura Ruiz', recordFile: 'ACTA-ACERO-PILAS-005.pdf' },
  { id: 'ITP-03', activityName: 'Vaciado de concreto de vigas de cimentación', inspectionType: 'Revenimiento y Temperatura', frequency: 'Cada camión mixer', responsable: 'Inspector de Concretos', holdPointCode: 'HP-CON-01', holdPointRequired: true, status: 'approved', inspector: 'Tec. Germán Ospina', recordFile: 'LAB-REPORTE-MIX-45.pdf' },
  { id: 'ITP-04', activityName: 'Armado de acero de muros (Piso 5)', inspectionType: 'Alineación y Espaciamiento Barras', frequency: 'Por cada muro', responsable: 'Coordinador QA/QC', holdPointCode: 'HP-STR-03', holdPointRequired: true, status: 'approved', inspector: 'Ing. Laura Ruiz', recordFile: 'CHECK-P05-MUROS-ACERO.pdf' },
  { id: 'ITP-05', activityName: 'MEP Embebido en muros (Piso 6)', inspectionType: 'Continuidad eléctrica e hidráulica', frequency: 'Por cada sección', responsable: 'Residente MEP', holdPointCode: 'HP-MEP-01', holdPointRequired: true, status: 'approved', inspector: 'Ing. Andrés Torres', recordFile: 'CHECK-P06-MEP-EMB.pdf' },
  { id: 'ITP-06', activityName: 'Vaciado de losa estructural (Piso 6)', inspectionType: 'Asentamiento y Toma de Probetas', frequency: 'Por cada vaciado', responsable: 'Residente Estructuras', holdPointCode: 'HP-CON-01', holdPointRequired: true, status: 'pending', inspector: 'Ing. Carlos Mendoza (Interventor)' },
  { id: 'ITP-07', activityName: 'Curado de losa por inundación (Piso 6)', inspectionType: 'Inspección del espejo de agua', frequency: 'Diario por 7 días', responsable: 'Auxiliar Concretos', holdPointRequired: false, status: 'pending' },
  { id: 'ITP-08', activityName: 'Instalación de sellos pasivos cortafuego', inspectionType: 'Cumplimiento de material certificado', frequency: 'Por cada pase vertical/losa', responsable: 'Supervisor Redes MEP', holdPointCode: 'HP-MEP-07', holdPointRequired: true, status: 'pending' }
];

// APU Real Breakdown Template
export const APU_ITEMS_DATA: APUItem[] = [
  {
    code: 'EST-MUR-ACERO',
    description: 'Acero de refuerzo fy=420 MPa para muros estructurales principales',
    unit: 'kg',
    quantity: 120, // targeted per cubic meter approx
    unitCost: 12500, // COP
    breakdown: [
      { type: 'Mano de Obra', description: 'Cuadrilla de Fierreros (1 Oficial + 1 Ayudante)', unit: 'HH', yield: 0.12, unitCost: 45000 },
      { type: 'Material', description: 'Barra de acero corrugado grado 60', unit: 'kg', yield: 1.05, unitCost: 5800 },
      { type: 'Material', description: 'Alambre recocido calibre 18', unit: 'kg', yield: 0.03, unitCost: 9500 },
      { type: 'Material', description: 'Separador de polietileno tipo botón 30mm', unit: 'und', yield: 2.5, unitCost: 1200 },
      { type: 'Equipo', description: 'Cortadora e cizalladora hidráulica para barras', unit: 'HE', yield: 0.05, unitCost: 15000 },
      { type: 'Herramienta/Otros', description: 'Herramienta menor (5% de la Mano de Obra)', unit: 'GLO', yield: 1, unitCost: 2700 }
    ]
  },
  {
    code: 'EST-MUR-FORMALETA',
    description: 'Encofrado metálico industrializado para muros estructurales monolíticos',
    unit: 'm2',
    quantity: 1,
    unitCost: 38200,
    breakdown: [
      { type: 'Mano de Obra', description: 'Cuadrilla de Formaleteros (1 Oficial + 2 Ayudantes)', unit: 'HH', yield: 0.85, unitCost: 22000 },
      { type: 'Material', description: 'Aditivo desmoldante químico biodegradable', unit: 'gal', yield: 0.05, unitCost: 48000 },
      { type: 'Material', description: 'Accesorios consumibles (pines, corbatas, cuñas)', unit: 'und', yield: 4.0, unitCost: 1500 },
      { type: 'Equipo', description: 'Formaleta industrializada modular auto-soportante (Alquiler prorrateado)', unit: 'm2/día', yield: 1.0, unitCost: 8500 }
    ]
  },
  {
    code: 'EST-MUR-CONCRETO',
    description: 'Concreto fluido premezclado de alta manejabilidad f\'c=21 MPa para muros',
    unit: 'm3',
    quantity: 1,
    unitCost: 620000,
    breakdown: [
      { type: 'Mano de Obra', description: 'Cuadrilla de Concreteros (2 Oficiales + 4 Ayudantes)', unit: 'HH', yield: 0.45, unitCost: 35000 },
      { type: 'Material', description: 'Concreto premezclado f\'c=21 MPa modulado para bombeo', unit: 'm3', yield: 1.03, unitCost: 510000 },
      { type: 'Equipo', description: 'Bomba estacionaria de concreto telescópica de 60 m3/h', unit: 'm3/bombeo', yield: 1.0, unitCost: 65000 },
      { type: 'Equipo', description: 'Vibrador de inmersión excéntrico eléctrico de aguja 1.5"', unit: 'm3/vibrado', yield: 1.0, unitCost: 5000 }
    ]
  }
];

// Master Excel Chapters Data
export const BUDGET_CHAPTERS_DATA: BudgetChapter[] = [
  {
    id: 'CH-1',
    name: '1. Preliminares y Movimiento de Tierras',
    subtotal: 158000000,
    items: [
      { code: 'A.1.1', description: 'Instalación de cubierta temporal tipo invernadero', unit: 'm2', quantity: 650, unitPrice: 42000, total: 27300000 },
      { code: 'A.2.1', description: 'Motobombas de achique de aguas y filtros', unit: 'GLO', quantity: 1, unitPrice: 18500000, total: 18500000 },
      { code: 'A.4.1', description: 'Descapote y retiro de capa vegetal de lote', unit: 'm3', quantity: 1250, unitPrice: 38000, total: 47500000 },
      { code: 'A.5.1', description: 'Nivelación general del terreno', unit: 'm2', quantity: 1850, unitPrice: 35000, total: 64700000 }
    ]
  },
  {
    id: 'CH-2',
    name: '2. Subestructura (Cimentación)',
    subtotal: 585000000,
    items: [
      { code: 'B.1.3', description: 'Excavación manual de pilas anilladas', unit: 'm3', quantity: 450, unitPrice: 280000, total: 126000000 },
      { code: 'B.2.3', description: 'Vaciado de concreto de pilas núcleo tremie f\'c=28 MPa', unit: 'm3', quantity: 450, unitPrice: 650000, total: 292500000 },
      { code: 'B.4.1', description: 'Figuración y armado de acero vigas fundación', unit: 'kg', quantity: 12500, unitPrice: 6800, total: 85000000 },
      { code: 'B.7.1', description: 'Losa de contrapiso estructural de espesor 15 cm f\'c=21 MPa', unit: 'm2', quantity: 720, unitPrice: 113000, total: 81500000 }
    ]
  },
  {
    id: 'CH-3',
    name: '3. Superestructura (Pisos 1 a 19)',
    subtotal: 3125000000,
    items: [
      { code: 'C.X.3', description: 'Acero de refuerzo fy=420 MPa para muros de pisos repetitivos', unit: 'kg', quantity: 85500, unitPrice: 12500, total: 1068750000 },
      { code: 'C.X.5', description: 'Formaleta industrializada modular auto-soportada para torre', unit: 'm2', quantity: 24700, unitPrice: 38200, total: 943540000 },
      { code: 'C.X.6', description: 'Vaciado de concreto f\'c=21 MPa para muros estructurales', unit: 'm3', quantity: 1800, unitPrice: 620000, total: 1111110000 },
      { code: 'C.X.11', description: 'Actividades de curado por inundación permanente', unit: 'm2', quantity: 13680, unitPrice: 3500, total: 47880000 }
    ]
  },
  {
    id: 'CH-4',
    name: '4. Redes y MEP Complementario',
    subtotal: 920000000,
    items: [
      { code: 'D.1.1', description: 'Instalaciones hidráulicadas principales e hidrantes', unit: 'GLO', quantity: 1, unitPrice: 285000000, total: 285000000 },
      { code: 'D.2.1', description: 'Acometida eléctrica principal y subestaciones de torre', unit: 'GLO', quantity: 1, unitPrice: 420000000, total: 420000000 },
      { code: 'D.5.1', description: 'Red contra incendio seca y detectores humos', unit: 'GLO', quantity: 1, unitPrice: 215000000, total: 215000000 }
    ]
  }
];

// Simulated daily logs base
export const INITIAL_DAILY_LOG_DATA: DailyLogEntry[] = [
  {
    id: 'LOG-001',
    date: '2026-05-25',
    clima: 'Soleado',
    personalCount: 48,
    activeEquipment: ['Bomba de concreto hidráulica Putzmeister', 'Estación total Topcon GTS', 'Winches de izaje (3)'],
    quantities: {
      murosVaciados: 4,
      aceroInstalado: 3.2,
      concretoVaciado: 28
    },
    incidents: [],
    restrictions: 'Ninguna restricción reportada en obra. Suministro eléctrico estable.',
    photos: ['/assets/muros_vaciados_p5.jpg']
  },
  {
    id: 'LOG-002',
    date: '2026-05-26',
    clima: 'Lluvia',
    personalCount: 42,
    activeEquipment: ['Bomba sumergible de achique 2HP', 'Vibrador de espigo eléctrico'],
    quantities: {
      murosVaciados: 1,
      aceroInstalado: 1.5,
      concretoVaciado: 8
    },
    incidents: ['Demora por tormenta eléctrica de 2.5 horas en la tarde. Se detuvo el vaciado del muro M12 del piso 6 por seguridad.'],
    restrictions: 'Humedad ambiental alta que retrasó el tiempo de fraguado inicial del concreto del anillado secundario.',
    photos: []
  }
];

// S-curve cumulative programming baseline (for 9 months project)
export const S_CURVE_BASELINE = [
  { name: 'Mes 1', programado: 5, real: 5 },
  { name: 'Mes 2', programado: 12, real: 14 },
  { name: 'Mes 3', programado: 20, real: 21 },
  { name: 'Mes 4', programado: 35, real: 38 },
  { name: 'Mes 5', programado: 50, real: 49 },
  { name: 'Mes 6', programado: 65, real: 66 },
  { name: 'Mes 7', programado: 80, real: 0 }, // Future month
  { name: 'Mes 8', programado: 92, real: 0 }, // Future month
  { name: 'Mes 9', programado: 100, real: 0 } // Future month
];
