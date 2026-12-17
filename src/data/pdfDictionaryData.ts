import { TechnicalDictionaryEntry } from '../types';
import { DICTIONARY_PART_1 } from './dictionaryPart1';
import { DICTIONARY_PART_2 } from './dictionaryPart2';
import { DICTIONARY_PART_3 } from './dictionaryPart3';
import { DICTIONARY_PART_4 } from './dictionaryPart4';
import { DICTIONARY_PART_5 } from './dictionaryPart5';
import { DICTIONARY_PART_6 } from './dictionaryPart6';
import { DICTIONARY_PART_7 } from './dictionaryPart7';
import { DICTIONARY_PART_8 } from './dictionaryPart8';
import { getNodeNormativaAndCriteria } from './normativaData';
import { DATA } from './edtData';

export interface GeneralStandardSection {
  article: number;
  title: string;
  summary: string;
  content: string[];
  table?: { role: string; person: string }[];
}

export const GENERAL_STANDARDS: GeneralStandardSection[] = [
  {
    article: 18,
    title: 'Criterio General de Responsabilidades',
    summary: 'Para todo el proyecto se mantendrá una separación funcional rigurosa de responsabilidades.',
    content: [
      'Responsable de recepción: persona o rol encargado de recibir, revisar inicialmente y dejar constancia de la llegada de materiales, equipos o elementos necesarios para la actividad.',
      'Responsable de inspección: persona o rol encargado de verificar que los trabajos, materiales y condiciones de ejecución cumplan con planos, especificaciones, procedimientos y criterios de calidad.',
      'Responsable de ejecución: persona o equipo encargado de realizar físicamente las operaciones constructivas.',
      'La asignación específica de una persona, cuadrilla o subcontratista se determinará posteriormente.',
    ],
    table: [
      { role: 'Recepción de materiales', person: 'Almacenista / encargado de almacén' },
      { role: 'Verificación documental de materiales', person: 'Almacenista + residente' },
      { role: 'Inspección técnica', person: 'Residente / profesional correspondiente' },
      { role: 'Inspección estructural', person: 'Profesional estructural / residente' },
      { role: 'Control geométrico', person: 'Topógrafo' },
      { role: 'Control de calidad', person: 'Inspector / responsable de calidad' },
      { role: 'Seguridad y Salud (SST)', person: 'Responsable SST' },
      { role: 'Ejecución de acero', person: 'Armadores' },
      { role: 'Ejecución de formaleta', person: 'Formaleteros' },
      { role: 'Ejecución de concreto', person: 'Oficiales y ayudantes de concreto' },
      { role: 'Excavación', person: 'Excavadores / operadores' },
      { role: 'Instalaciones embebidas', person: 'Personal especializado' },
      { role: 'Logística', person: 'Encargado de logística' },
      { role: 'Documentación', person: 'Residente / control documental' },
      { role: 'Correcciones', person: 'Equipo responsable del elemento' },
      { role: 'Liberación', person: 'Residente / responsable técnico' },
    ],
  },
  {
    article: 19,
    title: 'Criterio General de Materiales',
    summary: 'Los materiales del diccionario se expresan en términos generales cualitativos.',
    content: [
      'No se establecen en esta etapa cantidades, pesos, volúmenes, longitudes, diámetros, espesores, resistencias, marcas, proveedores o rendimientos.',
      'Estos datos se determinarán posteriormente mediante la integración de: Planos estructurales → especificaciones → matriz de elementos → cantidades → recursos → rendimientos → costos.',
    ],
  },
  {
    article: 20,
    title: 'Criterio de Trazabilidad',
    summary: 'Todo elemento estructural deberá relacionarse con una identificación única unívoca.',
    content: [
      'Cadena de trazabilidad general: Código EDT → sistema → nivel → elemento → plano → geometría → material → proceso → actividad → responsable → inspección → ejecución → cantidad → evidencia → estado.',
      'Para el sistema de muros portantes DMO: Nivel → ID del muro → plano → configuración geométrica → refuerzo → embebidos → formaleta → concreto → inspección → evidencia.',
      'Esto permite diferenciar elementos aunque pertenezcan a plantas aparentemente repetitivas.',
    ],
  },
  {
    article: 21,
    title: 'Criterio de Terminación de la EDT',
    summary: 'Una partida de la EDT NO se considerará terminada únicamente porque se haya ejecutado físicamente (Ejecutar ≠ terminar).',
    content: [
      '1. Se ejecutaron las operaciones correspondientes.',
      '2. Se utilizaron los materiales previstos.',
      '3. Se verificaron las condiciones técnicas aplicables.',
      '4. Se realizaron las inspecciones requeridas.',
      '5. Se corrigieron las desviaciones identificadas.',
      '6. Se registraron las evidencias correspondientes.',
      '7. Se cumplió el criterio de aceptación.',
      '8. Se realizó la liberación cuando corresponda.',
      'Por lo tanto: La terminación de una actividad implica ejecución + verificación + aceptación + registro.',
    ],
  },
  {
    article: 22,
    title: 'Límites del Diccionario',
    summary: 'Alcance circunscrito estrictamente a la estructura de concreto reforzado DMO.',
    content: [
      'No incorpora como sistemas independientes: Arquitectura, mampostería, muros divisorios, cerramientos arquitectónicos, acabados, pórticos, columnas, vigas de pórtico, instalaciones completas, mobiliario ni equipamiento no estructural.',
      'Las redes, cajas, reservas, pasamuros y elementos similares solamente se incorporan cuando su presencia requiere coordinación con la estructura o cuando forman parte de la preparación para ejecutar un elemento estructural.',
    ],
  },
  {
    article: 23,
    title: 'Función del Diccionario dentro del Modelo de Gestión',
    summary: 'Base semántica para la programación, costos y control de obra.',
    content: [
      'Evolución del flujo de gestión: EDT → Diccionario EDT → Matriz de elementos → Planos y referencias → Identificación por nivel → Cantidades de obra → Recursos → Rendimientos → Productividad → Programación → CPM / PERT / SPERT / LOB → ACU / APU / SACU → Costos → Curva S → Control de ejecución → Evidencias → Seguimiento y cierre.',
    ],
  },
];

export const TECHNICAL_DICTIONARY: Record<string, TechnicalDictionaryEntry> = {
  '00': {
    code: '00',
    name: 'PROYECTO SONORA MONTANA – ETAPA 1',
    level: 'Proyecto',
    definition:
      'Conjunto integral de actividades necesarias para la ejecución, control, seguimiento, terminación y entrega de los sistemas estructurales contemplados dentro del proyecto, desde la habilitación inicial del frente de trabajo hasta la liberación y entrega de la estructura ejecutada.',
    scope:
      'Comprende la organización general del trabajo estructural, ejecución de preliminares, cimentación, subestructura, elementos de conexión, preparación del terreno, sistema vertical de muros portantes, losas, escaleras estructurales, cubierta, elementos estructurales de cubierta, controles de calidad, documentación y cierre.',
    responsibles: {
      reception: 'Residente de obra, encargado de almacén y responsables de suministro.',
      inspection:
        'Dirección de obra, residente de obra, profesional estructural, inspector de calidad y responsables de control según corresponda.',
      execution:
        'Personal operativo de obra, oficiales, ayudantes, operadores, personal especializado y subcontratistas autorizados según la actividad.',
    },
    materials: [
      'Materiales estructurales',
      'Acero de refuerzo',
      'Concreto premezclado',
      'Formaletas industrializadas',
      'Elementos de fijación',
      'Materiales de protección',
      'Materiales de replanteo',
      'Materiales provisionales',
      'Elementos de seguridad SST',
      'Materiales auxiliares',
    ],
    operations: [
      'Organización general del trabajo y habilitación del frente de obra',
      'Ejecución secuencial de preliminares e implantación de obra',
      'Construcción de cimentación profunda en pilas tipo Caisson y zanjas',
      'Ejecución de vigas de amarre, redes y arranques de muros DMO',
      'Fundición industrializada de muros portantes y losas de entrepiso (Nivel 1 al 19)',
      'Ejecución de escaleras y elementos estructurales de cubierta',
      'Aseguramiento de calidad, ensayos y protocolos de liberación por nivel',
      'Cierre documental, levantamiento As-Built y entrega final técnica',
    ],
    terminationCriterion:
      'El proyecto se considera terminado cuando los sistemas incluidos en el alcance han sido ejecutados, inspeccionados, corregidos cuando corresponda, documentados y formalmente liberados para entrega.',
    associatedControl:
      'Control integral de alcance, calidad, ejecución, documentación, seguridad, geometría, materiales y liberaciones.',
    evidence: [
      'Planos aprobados y vigentes',
      'Registros de inspección y protocolos',
      'Fotografías y trazabilidad visual',
      'Ensayos destructivos y no destructivos de concreto y acero',
      'Actas de avance y cierre',
      'Registros de recepción y certificados de calidad',
      'Documentos de liberación formal por nivel',
      'Dossier de documentación final',
    ],
    exclusions: [
      'Actividades arquitectónicas y acabados no estructurales',
      'Mampostería y muros divisorios no portantes',
      'Columnas, pórticos y vigas de pórtico independientes',
      'Redes hidrosanitarias y eléctricas fuera de pases/embebidos estructurales',
      'Actividades que no pertenezcan al alcance estructural definido',
    ],
  },

  // 01 PRELIMINARES
  '01': {
    code: '01',
    name: 'PRELIMINARES Y HABILITACIÓN DE OBRA',
    level: 'Sistema',
    definition:
      'Conjunto de trabajos iniciales destinados a preparar, organizar, proteger y acondicionar el área de construcción para permitir la ejecución ordenada, segura y controlada de los sistemas estructurales.',
    scope:
      'Incluye cerramiento provisional, implantación, accesos, circulaciones, almacenamiento, logística, limpieza, manejo temporal de aguas, protección frente a lluvia, control topográfico, seguridad, señalización y preparación final del frente de cimentación.',
    responsibles: {
      reception: 'Almacenista, residente de obra y encargado de logística.',
      inspection: 'Residente de obra, responsable de seguridad SST, topógrafo e inspector de calidad.',
      execution: 'Oficiales, ayudantes, personal de logística, personal de obra provisional y personal especializado.',
    },
    materials: [
      'Elementos de cerramiento provisional',
      'Señalización y avisos reglamentarios',
      'Elementos de protección colectiva e individual',
      'Materiales para adecuación temporal y campamentos',
      'Elementos de almacenamiento y estibas',
      'Materiales de drenaje y bombeo provisional',
      'Herramientas e instrumentos de replanteo topográfico',
      'Materiales auxiliares',
    ],
    operations: [
      'Delimitación física y cerramiento perimetral de obra',
      'Implantación general y adecuación de obras provisionales',
      'Habilitación de accesos viales, peatonales y circulaciones internas',
      'Configuración de zonas de acopio de acero y formaleta industrializada',
      'Limpieza inicial y manejo programado de residuos',
      'Manejo temporal de escorrentías y aguas lluvias',
      'Instalación de protecciones contra intemperie y frentes de trabajo',
      'Materialización de red geodésica de control topográfico',
      'Disposición de señalización y cerramientos de seguridad SST',
      'Liberación formal y entrega del frente de cimentación',
    ],
    terminationCriterion:
      'El área de trabajo se encuentra delimitada, organizada, accesible, señalizada, protegida y disponible para iniciar la ejecución de la cimentación.',
    associatedControl: 'Control de implantación, accesibilidad, seguridad y adecuación operativa.',
    evidence: [
      'Acta de entrega del terreno',
      'Informe fotográfico de preliminares',
      'Cartera de topografía de linderos',
      'Plan de seguridad y señalización aprobado',
    ],
    exclusions: ['Obras de urbanismo exterior definitivo', 'Acometidas definitivas de servicios públicos'],
  },
  '2.1': {
    code: '2.1',
    name: 'Pilas (Caissons)',
    level: 'Componente',
    definition:
      'Cimentación profunda conformada por pozos excavados manualmente protegidos con anillos sucesivos de concreto armado, ensanche basal de campana en estrato competente, armadura longitudinal en jaula izada y vaciado continuo de concreto fluido mediante tubería Tremie.',
    scope:
      'Comprende replanteo y brocal guía (2.1.1), excavación manual a tramos sucesivos con anillado progresivo de protección y ensanche de campana (2.1.2), armado, izaje, verticalidad y descenso de la jaula de refuerzo (2.1.3), y vaciado sumergido continuo con tubo Tremie hasta cota de sobre-vaciado (2.1.4).',
    responsibles: {
      reception: 'Almacenista y residente de cimentación.',
      inspection: 'Ingeniero geotecnista, ingeniero residente, topógrafo y supervisor SST.',
      execution: 'Cuadrilla de poceros/excavadores, armadores de canastilla y equipo de vaciado Tremie.',
    },
    materials: [
      'Acero de refuerzo corrugado ASTM A706 Grado 60 (barras longitudinales y zunchos helicoidales)',
      'Formaleta metálica circular modular para anillos de protección (h=1.0 m a 1.5 m)',
      'Concreto para anillos de protección f’c 21 MPa de fraguado rápido',
      'Concreto premezclado fluido f’c 28 MPa para Tremie (slump 8"-9" con aditivo plastificante y retardante)',
      'Tubería Tremie de acero de 8"-10" con juntas estancas y tolva de descarga',
      'Separadores plásticos tipo rueda de alta resistencia (recubrimiento mín. 75 mm)',
      'Torno manual/eléctrico, baldes, poleas y equipos de aireación para espacios confinados',
    ],
    operations: [
      '2.1.1 Replanteo topográfico del eje del fuste y fundición del brocal guía superficial',
      '2.1.2 Excavación de fuste y anillado: excavación manual por tramos de 1.0 m a 1.5 m, acarreo y botada de tierra, colocación de armadura del anillo, encofrado metálico circular, vaciado de concreto del anillo, desencofrado al día siguiente para avanzar el siguiente tramo, y ensanche final de campana en estrato competente',
      '2.1.3 Armado de la jaula de refuerzo en banco, colocación de separadores, izaje con pluma/grúa, descenso vertical centrado y verificación de nivel de coronación',
      '2.1.4 Instalación de tubería Tremie hasta el fondo, cebado con tapón viajero, vaciado continuo de concreto fluido manteniendo el tubo sumergido mín. 1.5 m, y sobre-vaciado para posterior saneo',
    ],
    terminationCriterion:
      'Pila excavada hasta estrato portante certificado por geotecnia, campana perfilada, jaula de acero aplomada y centrada, y vaciado de concreto continuo ejecutado sin interrupción ni segregación.',
    associatedControl:
      'Verticalidad del fuste (desviación < 1%), cota y estrato de desplante geotécnico, espesor y fraguado de anillos, recubrimiento de jaula (≥ 75 mm) y resistencia a compresión del concreto.',
    evidence: [
      'Acta de aprobación geotécnica del estrato de apoyo y campana firmada por el especialista',
      'Planilla de topografía con verticalidad y centrado de la pila',
      'Reporte de vaciado Tremie (volumen teórico vs. real y cota final de concreto)',
      'Certificados de rotura de probetas de concreto a 7, 14 y 28 días',
    ],
  },
  '2.1.2': {
    code: '2.1.2',
    name: 'Excavación de fuste y anillado',
    level: 'Subactividad',
    definition:
      'Ciclo constructivo progresivo de excavación manual por etapas descendentes estabilizadas mediante anillos perimetrales de concreto armado. El procedimiento consiste en excavar el tramo (1.0 m a 1.5 m), evacuar el material sobrante, instalar el acero del anillo, colocar la formaleta metálica circular y vaciar el concreto del anillo; al día siguiente se desencofrará la formaleta y se iniciará la excavación del siguiente tramo descendente, repitiendo el ciclo hasta el fondo donde se perfila el ensanche de campana.',
    scope:
      'Excavación manual con pala y pica en espacio confinado, acarreo interno con baldes y torno, botada de tierra a escombrera autorizada, armadura y formaleta de anillo, fundición del concreto de contención, desencofrado a 24 horas y excavación manual controlada de la campana de apoyo.',
    responsibles: {
      reception: 'Residente de obra.',
      inspection: 'Ingeniero geotecnista y profesional de seguridad SST.',
      execution: 'Cuadrilla de excavadores de pozo (poceros), operadores de torno y personal de superficie.',
    },
    materials: [
      'Formaleta metálica modular cilíndrica de dos semicírculos acoplables con pasadores',
      'Mallas o barras de refuerzo perimetral para anillos con traslape vertical',
      'Concreto f’c 21 MPa con acelerante de fraguado',
      'Baldes de lona/acero reforzados, guayas de acero y trípode de seguridad',
      'Lámparas estancas antiexplosión y extractor de aire con manguera flexible',
    ],
    operations: [
      '2.1.2.1 Excavación manual descendente del tramo de fuste (profundidad 1.0 m a 1.5 m según estabilidad del suelo)',
      '2.1.2.2 Extracción de tierra con balde y torno, acarreo interno y cargue para botada a sitio autorizado',
      '2.1.2.3 Instalación del acero de refuerzo perimetral del anillo con empalmes trabados a los arranques del anillo superior',
      '2.1.2.4 Montaje, alineación y arriostramiento de la formaleta metálica circular del anillo',
      '2.1.2.5 Vaciado del concreto del anillo compactado manualmente para asegurar contacto total con el terreno',
      '2.1.2.6 Al día siguiente (24 h): desencofrado cuidadoso de los paneles metálicos e inicio de la excavación del siguiente tramo',
      '2.1.2.7 Al alcanzar la cota de fundación: replanteo y excavación manual del ensanche de campana conforme al ángulo geotécnico',
    ],
    terminationCriterion:
      'Fuste de pila completado hasta la profundidad de diseño, anillos de contención continuos y estables sin desmoronamientos, fondo limpio y campana ensanchada liberada por geotecnia.',
    associatedControl:
      'Diámetro interior de anillos, verticalidad del eje de excavación, resistencia del concreto del anillo antes de desencofrar, y capacidad de soporte del fondo de campana.',
    evidence: [
      'Registro diario de profundidad y avance por anillo',
      'Acta de liberación del estrato de apoyo y campana por el ingeniero geotecnista',
      'Bitácora de seguridad y monitoreo de gases en espacio confinado',
    ],
  },
  '2.1.3': {
    code: '2.1.3',
    name: 'Armado y colocación de acero jaula',
    level: 'Subactividad',
    definition:
      'Habilitación y montaje de la canastilla cilíndrica de refuerzo de la pila, izaje, descenso al interior del fuste anillado, aplomado milimétrico y colocación de separadores para garantizar el recubrimiento estructural.',
    scope:
      'Figurado de barras longitudinales y zunchos helicoidales, armado en banco de trabajo, rigidización interior para izaje seguro, descenso con grúa/torno, verificación de concentricidad respecto al eje de la pila y fijación en cota superior.',
    responsibles: {
      reception: 'Almacenista y residente de armaduras.',
      inspection: 'Topógrafo, residente estructural e interventoría técnica.',
      execution: 'Cuadrilla de armadores de hierro y maniobristas de izaje.',
    },
    materials: [
      'Barras de acero de refuerzo corrugado ASTM A706 Grado 60',
      'Alambre recocido negro calibre 18 y puntos de soldadura en aros rigidizadores',
      'Separadores plásticos tipo rueda o rodillos de mortero de alta densidad (75 mm de espesor)',
      'Eslingas certificadas, grilletes y yugo de izaje',
    ],
    operations: [
      '2.1.3.1 Armado de la canastilla en banco exterior con espaciamiento reglamentario de barras y zunchos',
      '2.1.3.2 Colocación de ruedas separadoras perimetrales cada 2 metros a lo largo de toda la jaula',
      '2.1.3.3 Enganche seguro e izaje de la jaula en posición vertical mediante grúa o pluma de carga',
      '2.1.3.4 Descenso lento al interior del pozo evitando golpes contra los anillos de concreto',
      '2.1.3.5 Verificación topográfica de verticalidad, centrado respecto al eje del fuste y anclaje superior de suspensión',
    ],
    terminationCriterion:
      'Jaula de refuerzo suspendida en su posición final, concéntrica con el fuste, con recubrimiento de 75 mm garantizado en todo su perímetro y cota de coronación aprobada.',
    associatedControl:
      'Espaciamiento de barras y paso de zuncho, número y disposición de separadores, excentricidad (< 20 mm) y cota de cabeza de armadura.',
    evidence: [
      'Lista de chequeo de armadura de pila aprobada previa al vaciado',
      'Registro fotográfico de la canastilla con separadores y aplome verificado',
    ],
  },
  '2.1.4': {
    code: '2.1.4',
    name: 'Vaciado de concreto mediante tubo Tremie',
    level: 'Subactividad',
    definition:
      'Colocación sumergida continua de concreto premezclado de alta fluidez a través de tubería Tremie hermética introducida hasta el fondo del pozo, garantizando el desplazamiento ascendente del concreto sin segregación ni contaminación.',
    scope:
      'Montaje de tubería seccionada y tolva, colocación de tapón viajero, descarga ininterrumpida de concreto fluido (slump 8"-9"), monitoreo continuo del nivel de concreto respecto a la punta del tubo (inmersión mín. 1.5 m), retiro de tramos y sobre-vaciado de 30-50 cm sobre la cota final para posterior saneo.',
    responsibles: {
      reception: 'Residente y laboratorista de concreto.',
      inspection: 'Ingeniero residente, interventoría y supervisor técnico.',
      execution: 'Cuadrilla de vaciado Tremie y operadores de mixer/bomba.',
    },
    materials: [
      'Concreto premezclado f’c 28 MPa autonivelante/fluido con retardante de fraguado extendido',
      'Tubos metálicos Tremie de 200 a 250 mm de diámetro con acoples rápidos herméticos',
      'Tolva cónica superior de carga y tapón de caucho / pelota de vaciado inicial',
      'Sonda de medición de nivel y cinta métrica con plomada de peso',
    ],
    operations: [
      '2.1.4.1 Instalación de la columna Tremie apoyada a 10-15 cm del fondo del pozo y tolva en superficie',
      '2.1.4.2 Colocación del tapón compresible e inicio de vaciado continuo para expulsar aire y agua',
      '2.1.4.3 Vaciado ascendente continuo manteniendo la punta del tubo permanentemente embebida al menos 1.5 a 3.0 m dentro del concreto fresco',
      '2.1.4.4 Medición periódica del nivel de concreto y retiro ordenado de secciones superiores de tubo sin descebar',
      '2.1.4.5 Sobre-vaciado del fuste entre 30 y 50 cm por encima de la cota teórica de corte para garantizar concreto sano tras descabece',
    ],
    terminationCriterion:
      'Pila completamente fundida en una sola jornada continua, libre de vacíos o cortes de vaciado, con cabeza de concreto denso por encima de la cota de descabezado.',
    associatedControl:
      'Asentamiento (slump) y temperatura del concreto por cada viaje de mixer, inmersión continua de la tubería Tremie, curva de volumen teórico vs. real y toma de cilindros de prueba.',
    evidence: [
      'Planilla de registro de vaciado Tremie (curva de inmersión y volumen por mixer)',
      'Remisiones de despacho del concreto con slump y aditivos certificados',
      'Ensayos de compresión de probetas tomadas durante el vaciado',
    ],
  },
  '2.2': {
    code: '2.2',
    name: 'Vigas de amarre e instalaciones',
    level: 'Componente',
    definition:
      'Construcción de la retícula de vigas de amarre y fundación que arriostra la cabeza de las pilas y confina la subestructura, integrando la demolición del primer anillo para conexión estructural, la excavación de zanjas, el tendido de redes y cajas de inspección hidrosanitarias, y el anclaje directo de los arranques de acero de muros que amarran la losa de contrapiso.',
    scope:
      'Comprende demolición y descabezado del primer anillo de las pilas (2.2.1), excavación de zanjas y solado de limpieza (2.2.2), pases técnicos y cajas de inspección (2.2.3), armado de canastillas de viga y anclaje de bastones/dovelas de muros portantes embebidos (2.2.4), encofrado lateral, vaciado de concreto estructural y curado (2.2.5).',
    responsibles: {
      reception: 'Almacenista y residente de estructura.',
      inspection: 'Ingeniero residente, topógrafo, interventoría e inspector hidrosanitario.',
      execution: 'Cuadrillas de demolición, excavadores, plomeros/fontaneros, armadores, formaleteros y concreteros.',
    },
    materials: [
      'Barras corrugadas de acero ASTM A706 Grado 60 y alambre recocido calibre 18',
      'Concreto estructural premezclado f’c 28 MPa (4000 psi) y solado pobre f’c 14 MPa',
      'Tuberías y accesorios sanitarios y de ventilación PVC corrugado / liso',
      'Ladrillo recocido, mortero impermeabilizado y tapas de concreto para cajas de inspección',
      'Formaleta lateral de madera/metal, tensores y separadores plásticos para recubrimiento',
      'Membrana química de curado base agua',
    ],
    operations: [
      '2.2.1 Demolición controlada del primer anillo y descabezado de cabeza de pilas hasta cota de enlace estructural',
      '2.2.2 Excavación de zanjas de viga, perfilado manual de fondo y vaciado de solado de limpieza en concreto pobre',
      '2.2.3 Tendido de tuberías sanitarias enterradas, pases pasamuros en vigas y construcción de cajas de inspección hidrosanitarias con marco y tapa',
      '2.2.4 Armado de refuerzo longitudinal y estribos cerrados a 135°, e instalación de arranques de acero para muros (bastones con pata a 90° anclados al lecho inferior de la viga)',
      '2.2.5 Montaje de formaleta lateral, vaciado de concreto estructural preservando los arranques de muros, vibrado por inmersión y curado',
    ],
    terminationCriterion:
      'Vigas de amarre fundidas y conectadas monolíticamente a las pilas, redes y cajas de inspección herméticas probadas, y 100% de arranques de muros rígidamente aplomados sobresaliendo la altura reglamentaria a través de la futura losa de contrapiso.',
    associatedControl:
      'Cota de descabezado de pilas, pendientes hidráulicas mínimas en redes enterradas (1.5% - 2%), posición geométrica de arranques de muros (±5 mm) y resistencia del concreto a 28 días.',
    evidence: [
      'Acta de descabezado de pilas y recepción de armadura de conexión',
      'Prueba hidrostática de estanqueidad de tuberías sanitarias enterradas antes del vaciado',
      'Protocolo de liberación de armadura de vigas y arranques de muros firmado por interventoría',
      'Reporte de resistencia a compresión de probetas de concreto',
    ],
  },
  '2.2.1': {
    code: '2.2.1',
    name: 'Demolición de primer anillo de pilas para conexión',
    level: 'Subactividad',
    definition:
      'Demolición controlada del primer anillo perimetral y descabezado mecánico de la cabeza de concreto sobre-vaciada de la pila hasta la cota de fondo de las vigas de amarre, saneando el concreto contaminado y descubriendo el acero de refuerzo para lograr la conexión monolítica.',
    scope:
      'Corte perimetral con disco diamantado en cota de proyecto, demolición con martillo neumático/eléctrico ligero, retiro de escombros, limpieza con hidrolavadora y enderezado de las barras de acero longitudinales para anclaje a las vigas.',
    responsibles: {
      reception: 'Residente de obra.',
      inspection: 'Topógrafo y residente estructural.',
      execution: 'Operadores de martillo demoledor y cuadrilla de limpieza.',
    },
    materials: ['Discos diamantados de corte', 'Herramientas menores de puntero y cincel', 'Agua a presión'],
    operations: [
      '2.2.1.1 Trazado perimetral con nivel láser de la cota de descabezado sobre el primer anillo de la pila',
      '2.2.1.2 Corte perimetral con disco para evitar fisuraciones por debajo de la cota de enlace',
      '2.2.1.3 Demolición del concreto del primer anillo y sobre-vaciado mediante martillos neumáticos livianos (máx. 15 kg)',
      '2.2.1.4 Retiro y evacuación de escombros, sopleteado y lavado a presión de la superficie de contacto',
      '2.2.1.5 Enderezado y cepillado de los pelos de acero longitudinales de la pila para su traslape en la viga',
    ],
    terminationCriterion:
      'Cabeza de pila descabezada exactamente a cota de diseño, superficie de concreto rugosa y sana libre de lechada, y barras de refuerzo intactas con longitud de empalme reglamentaria.',
    associatedControl:
      'Cota topográfica de descabezado (tolerancia ±10 mm), ausencia de microfisuras en el fuste inferior y longitud libre de barras longitudinales.',
    evidence: ['Cartera topográfica de cotas de descabezado y registro fotográfico de saneo.'],
  },
  '2.2.4': {
    code: '2.2.4',
    name: 'Acero de vigas de amarre y anclaje de arranques de muros',
    level: 'Subactividad',
    definition:
      'Armado y colocación de las canastillas de acero de refuerzo de las vigas de amarre y anclaje simultáneo de las barras verticales (dovelas / bastones) de arranque de los muros de carga DMO, las cuales nacen con patas a 90° trabadas al lecho inferior de la viga y sobresalen hacia arriba para amarrar la losa de contrapiso.',
    scope:
      'Trazado de paramentos sobre solado, armado de barras principales y estribos sísmicos a 135°, fijación rígida de bastones de muros en su posición geométrica exacta con separadores, y verificación de longitud de desarrollo vertical.',
    responsibles: {
      reception: 'Residente estructural y almacenista.',
      inspection: 'Topógrafo, residente de obra e interventoría técnica.',
      execution: 'Cuadrilla especializada de armadores de hierro.',
    },
    materials: [
      'Barras de acero de refuerzo corrugado ASTM A706 Grado 60',
      'Alambre negro recocido calibre 18 para amarre doble',
      'Separadores plásticos tipo bloque/panelas de concreto para recubrimiento',
      'Peines o guías temporales de alineación para dovelas de muros',
    ],
    operations: [
      '2.2.4.1 Colocación de armadura longitudinal continua de vigas y amarre de estribos cerrados a 135°',
      '2.2.4.2 Replanteo milimétrico de los ejes de muros de carga sobre la canastilla de las vigas de amarre',
      '2.2.4.3 Instalación y anclaje de los bastones/dovelas de muros con pata a 90° trabada al lecho inferior de la viga',
      '2.2.4.4 Aplomado de dovelas verticales y colocación de separadores para garantizar recubrimiento y alineación',
      '2.2.4.5 Verificación de longitud de saliente libre vertical para cruzar y amarrar el contrapiso y traslapar en muros L1',
    ],
    terminationCriterion:
      'Armadura de vigas y arranques de muros instalados conforme a despiece estructural, perfectamente amarrados y rigidizados para no desplazarse durante el vaciado.',
    associatedControl:
      'Recubrimiento de viga (≥ 50 mm sobre solado), espaciamiento de estribos sísmicos y alineación de arranques de muros (±5 mm).',
    evidence: [
      'Planilla de chequeo de armadura de vigas y arranques de muros aprobada por interventoría',
      'Registro fotográfico de alta resolución previo al cierre de formaleta',
    ],
  },
  '2.3': {
    code: '2.3',
    name: 'Losa de contrapiso',
    level: 'Componente',
    definition:
      'Construcción de la plataforma horizontal de concreto sobre terreno que conforma el piso del primer nivel, integrando el relleno granular compactado mecánicamente por capas, subbase rasada, barrera de vapor en polietileno, encofrado perimetral y testeros de contrapiso, malla electrosoldada amarrada a los arranques de muros emergentes de las vigas de amarre, fajas maestras, vaciado de concreto, afinado superficial con helicóptero y corte modulado de juntas.',
    scope:
      'Comprende relleno granular y compactación por capas (2.3.1), subbase rasada con barrera de vapor (2.3.2), encofrado perimetral y testeros de contrapiso (2.3.3), colocación de malla electrosoldada amarrada a arranques de muros (2.3.4), vaciado de concreto con aditivo reductor de retracción, reglado vibratorio, afinado mecánico, curado químico y corte de juntas de contracción (2.3.5).',
    responsibles: {
      reception: 'Almacenista y residente de obra.',
      inspection: 'Ingeniero residente, topógrafo, inspector de suelos/geotecnia e interventoría.',
      execution: 'Cuadrilla de movimiento de tierras, compactadores, carpinteros/formaleteros, armadores de malla y allanadores de piso industrial.',
    },
    materials: [
      'Material granular clasificado tipo subbase (B-200 / afirmado)',
      'Película de polietileno virgen de alta densidad calibre 6-8 mils (barrera de vapor)',
      'Testeros metálicos o de madera cepillada con estacas y tensores de alineación',
      'Malla electrosoldada de acero grafilado Grado 50 / barras de refuerzo',
      'Concreto premezclado f’c 21 a 28 MPa con aditivo reductor de retracción o microfibras sintéticas',
      'Separadores plásticos tipo torre/panelas de mortero para apoyo de malla',
      'Sellador elastomérico de poliuretano para juntas de contracción y cordón de respaldo',
      'Membrana curadora base agua para pisos industriales',
    ],
    operations: [
      '2.3.1 Extendido de material granular en capas de 15 cm y compactación mecánica con saltarín/vibrocompactador al 95% del Proctor Modificado',
      '2.3.2 Rasado y nivelación milimétrica de subbase granular y tendido continuo de polietileno de alta densidad traslapado 20 cm y sellado',
      '2.3.3 Montaje, alineación y fijación de encofrado perimetral y testeros de contrapiso con estacas a cota exacta de vaciado',
      '2.3.4 Instalación de malla electrosoldada elevada con separadores, amarrada estructuralmente a los arranques de muros emergentes y colocación de fajas maestras',
      '2.3.5 Vaciado de concreto bombeado, enrase con regla vibratoria, allanado mecánico con helicóptero para acabado liso, aplicación de curador y corte de juntas con disco a un tercio del espesor',
    ],
    terminationCriterion:
      'Losa de contrapiso fundida a nivel de proyecto, con encofrados perimetrales perfectamente alineados y desencofrados sin rebabas, superficie lisa sin agrietamientos por retracción plástica, juntas cortadas a tiempo y arranques de muros limpios y libres para el ciclo de superestructura.',
    associatedControl:
      'Ensayos de densidad en sitio (cono de arena / densímetro nuclear ≥ 95% Proctor), cota y rigidez del encofrado perimetral, espesor constante de losa (10 a 12 cm), planeidad superficial (Ff/Fl) y resistencia del concreto.',
    evidence: [
      'Reporte de densidades de compactación de subbase certificado por laboratorio',
      'Acta de liberación de encofrado perimetral y cotas topográficas',
      'Certificados de calidad de polietileno, malla electrosoldada y concreto',
      'Planillas de ensayo de compresión de cilindros a 7 y 28 días',
      'Protocolo topográfico de niveles de piso terminado y corte de juntas',
    ],
  },
  '2.3.3': {
    code: '2.3.3',
    name: 'Encofrado perimetral y testeros de contrapiso',
    level: 'Subactividad',
    definition:
      'Instalación, alineación y fijación de los testeros perimetrales y guías de contención de concreto (metálicos o de madera) que delimitan el perímetro de la losa de contrapiso y las fajas de fundición, garantizando la cota de acabado, la estanqueidad lateral y la uniformidad geométrica de los bordes.',
    scope:
      'Replanteo altimétrico de cotas con nivel óptico/láser, colocación de testeros rígidos a borde de losa y juntas de construcción, hincado de estacas de arriostramiento, colocación de tensores y sellado del borde inferior contra la subbase para impedir fuga de lechada.',
    responsibles: {
      reception: 'Almacenista de obra.',
      inspection: 'Topógrafo y residente de obra.',
      execution: 'Cuadrilla de carpinteros y ayudantes de formaleta.',
    },
    materials: [
      'Testeros perimetrales metálicos o cuartones de madera cepillada de sección acorde al espesor de losa',
      'Estacas metálicas o de madera y cuñas de fijación',
      'Desmoldante para encofrados de piso',
      'Cordón de sellado o mortero de sello de pie de testero',
    ],
    operations: [
      '2.3.3.1 Replanteo topográfico milimétrico de líneas de borde y cotas superiores de vaciado con nivel láser',
      '2.3.3.2 Montaje y alineación de testeros perimetrales asegurando plomada y rectitud en aristas',
      '2.3.3.3 Fijación con estacas exteriores fuertemente arriostradas y sellado de la base para evitar filtración de lechada de concreto',
    ],
    terminationCriterion:
      'Encofrado perimetral completamente instalado, nivelado a cota de piso terminado (tolerancia ±2 mm), rígidamente apuntalado para soportar el empuje del concreto y la vibración de la regla sin deformarse.',
    associatedControl:
      'Cota de enrase superior de testeros, rectitud y plomada de bordes, estanqueidad de la junta con la subbase y aplicación adecuada de desmoldante.',
    evidence: [
      'Registro topográfico de verificación de niveles de testeros',
      'Lista de chequeo de formaleta perimetral previa al vaciado',
    ],
  },
  '3.1': {
    code: '3.1',
    name: 'Muros de carga',
    level: 'Componente',
    definition:
      'Construcción industrializada de muros estructurales de concreto reforzado con disipación moderada de energía (DMO), que inicia con la continuación y traslape de armaduras emergentes y comprende el armado de acero, embebidos técnicos, encofrado modular de aluminio, vaciado fluido, desencofrado temprano y curado acelerado.',
    scope:
      'Comprende replanteo y traslape de dovelas (3.1.1), acero de refuerzo (3.1.2), instalaciones embebidas (3.1.3), formaleta industrializada (3.1.4), alineación y aplome (3.1.5), vaciado y vibrado (3.1.6), y desencofrado con curado químico (3.1.7).',
    responsibles: {
      reception: 'Almacenista y residente de estructura.',
      inspection: 'Ingeniero residente, topógrafo e interventoría técnica.',
      execution: 'Cuadrillas de armadores, instaladores, formaleteros y concreteros.',
    },
    materials: [
      'Acero corrugado ASTM A706 Grado 60 y mallas electrosoldadas',
      'Concreto premezclado fluido f’c 28 MPa (slump 8"-9")',
      'Paneles de formaleta de aluminio industrializada y desmoldante',
      'Corbatas planas, pasadores, pines y cuñas de alta resistencia',
      'Separadores plásticos tipo rueda y membrana curadora base agua',
    ],
    operations: [
      '3.1.1 Continuación y traslape de muros (replanteo, limpieza de arranques y topes guía)',
      '3.1.2 Armado de acero de refuerzo vertical, horizontal y confinamientos en extremos',
      '3.1.3 Instalación de cajas eléctricas, tuberías conduit y pases hidrosanitarios embebidos',
      '3.1.4 Montaje y sellado de paneles de formaleta de aluminio con desmoldante homogéneo',
      '3.1.5 Alineación, aplomado micrométrico con láser y apuntalamiento con tornapuntas',
      '3.1.6 Vaciado de concreto fluido bombeado por capas con vibrado de inmersión sistemático',
      '3.1.7 Desencofrado a edad temprana (12-16 h), recuperación de formaleta y aplicación de curador',
    ],
    terminationCriterion:
      'Muros de concreto fundidos sin hormigueros ni desaplomes (> 3 mm en 3 m), tolerancias dimensionales conformes a NSR-10 Capítulo C.21, y certificados de resistencia a compresión aprobados.',
    associatedControl:
      'Verticalidad con plomada láser, espesor de muro (10, 12, 15 cm), recubrimiento mínimo (20 mm) y resistencia del concreto a 28 días.',
    evidence: [
      'Protocolo de liberación de armadura y formaleta previo al vaciado',
      'Registro topográfico de plomos y espesores post-desencofrado',
      'Reporte de rotura de cilindros de concreto a 3, 7 y 28 días',
    ],
  },
  '3.1.1': {
    code: '3.1.1',
    name: 'Continuación y traslape de muros',
    level: 'Subactividad',
    definition:
      'Actividad inicial del ciclo de muros de carga que comprende la localización topográfica de ejes, verificación, enderezado y limpieza de las dovelas de acero emergentes, comprobación de longitud de traslape y colocación de guías de alineación para la formaleta.',
    scope:
      'Trazado de paramentos sobre la losa vaciada, cepillado de lechada en arranques, empalme por traslape con longitud de desarrollo reglamentaria y fijación de ángulos o topes de pie de muro.',
    responsibles: {
      reception: 'Residente estructural.',
      inspection: 'Topógrafo de obra y supervisor de calidad.',
      execution: 'Cuadrilla de topografía y armadores de refuerzo.',
    },
    materials: ['Alambre negro calibre 18', 'Pintura y tiralíneas para replanteo', 'Topes metálicos / ángulos guía'],
    operations: [
      '3.1.1.1 Replanteo topográfico milimétrico de ejes e hilos de muro sobre la losa',
      '3.1.1.2 Verificación de arranques, limpieza de lechada y comprobación de traslape según NSR-10',
      '3.1.1.3 Fijación de topes guía y sellado de junta fría de pie de muro con cordón estanco',
    ],
    terminationCriterion:
      'Ejes de muros trazados con precisión ±2 mm, arranques limpios y alineados con la longitud de empalme reglamentaria completa.',
    associatedControl:
      'Longitud de traslapo de barras, coincidencia de ejes respecto al plano estructural y estanqueidad del pie de muro.',
    evidence: ['Cartera de topografía de ejes y lista de chequeo de traslapes aprobada.'],
  },
  '3.2': {
    code: '3.2',
    name: 'Losas de entrepiso',
    level: 'Componente',
    definition:
      'Construcción de losas macizas o aligeradas en concreto reforzado que actúan como diafragmas rígidos entre los muros de carga portantes, desde la transición L1 hasta el Nivel 19.',
    scope:
      'Encofrado horizontal con puntales y viguetas, armado de refuerzo inferior y superior, mallas electrosoldadas, pases de tuberías hidrosanitarias y eléctricas, vaciado de concreto bombeado, reglado superficial y curado.',
    responsibles: {
      reception: 'Almacenista y residente.',
      inspection: 'Ingeniero residente, inspector técnico e interventoría.',
      execution: 'Cuadrilla de formaleteros de losa, armadores y concreteros.',
    },
    materials: [
      'Paneles de formaleta de losa de aluminio y puntales telescópicos',
      'Acero figurado Grado 60 y mallas electrosoldadas',
      'Concreto estructural premezclado f’c 28 MPa',
      'Separadores plásticos tipo torre y membrana curadora',
    ],
    operations: [
      '3.2.1 Losa Nivel 1 (L1) - Transición sobre cimentación y redes',
      '3.2.2 Losa Nivel 2 (L2) - Encofrado, ejes, armadura de vigas cinta y vaciado',
      '3.2.3 Losas Nivel 3 al 19 - Ciclo típico repetitivo industrializado (encofrado, acero, embebidos, vaciado)',
    ],
    terminationCriterion:
      'Losas fundidas a cota de nivel correcta, con deflexiones dentro de tolerancias admisibles (L/360), acabado liso para piso y curado mínimo de 7 días.',
    associatedControl:
      'Nivelación topográfica de superficie, espesor de losa constante, recubrimiento de acero y resistencia del concreto.',
    evidence: [
      'Planillas de vaciado y probetas de concreto ensayadas a compresión',
      'Registro topográfico de cotas de entrepiso',
    ],
  },
  '3.3': {
    code: '3.3',
    name: 'Escaleras',
    level: 'Componente',
    definition:
      'Construcción de losas inclinadas y peldaños monolíticos de concreto reforzado integrados a la caja de escaleras de la torre para garantizar la evacuación y conectividad vertical segura.',
    scope:
      'Replanteo de huellas y contrahuellas, encofrado inclinado de rampa, armado de acero de refuerzo con anclajes sísmicos a los muros, vaciado de concreto de consistencia plástica, perfilado de aristas y curado.',
    responsibles: {
      reception: 'Almacén de obra.',
      inspection: 'Topógrafo, residente de obra e interventoría.',
      execution: 'Armadores, carpinteros/formaleteros y concreteros.',
    },
    materials: [
      'Madera o paneles metálicos para testeros de huella y contrahuella',
      'Acero corrugado ASTM A706 Grado 60',
      'Concreto f’c 28 MPa de baja relación agua/cemento',
      'Membrana de curado y protectores de aristas',
    ],
    operations: [
      '3.3.1 Replanteo y trazado de huellas y contrahuellas sobre paramento de muro',
      '3.3.2 Encofrado de rampa inferior y testeros de peldaño',
      '3.3.3 Armado de acero longitudinal, transversal y anclaje a muros perimetrales',
      '3.3.4 Vaciado ascendente de concreto, afinado manual de huellas y curado húmedo',
    ],
    terminationCriterion:
      'Escalera terminada con dimensiones uniformes de huella (28 cm) y contrahuella (17-18 cm) sin fisuras ni desportilladuras.',
    associatedControl:
      'Uniformidad geométrica de peldaños, adherencia en juntas frías y resistencia mecánica del concreto.',
    evidence: [
      'Protocolo de liberación geométrica de peldaños',
      'Certificados de rotura de probetas de concreto',
    ],
  },
  '3.4': {
    code: '3.4',
    name: 'Cuartos técnicos',
    level: 'Componente',
    definition:
      'Construcción de la infraestructura superior de remate de la torre: losa de cubierta, antepechos perimetrales, cuarto de máquinas de ascensores, cuartos electromecánicos y bancadas de soporte para tanque elevado de reserva y red contra incendios.',
    scope:
      'Losa de cubierta con pendientes hacia sumideros, muros estructurales de cuarto de máquinas, vigas corona perimetrales, losa de soporte de maquinaria de tracción y pruebas de estanqueidad.',
    responsibles: {
      reception: 'Almacenista y residente de estructura.',
      inspection: 'Ingeniero residente, topógrafo y especialista electromecánico.',
      execution: 'Cuadrilla de muros, losas e impermeabilización.',
    },
    materials: [
      'Concreto premezclado f’c 28 MPa con aditivo impermeabilizante integral',
      'Acero de refuerzo figurado Grado 60',
      'Pernos de anclaje de alta resistencia para bancadas de ascensor',
      'Impermeabilización bituminosa / membrana poliuretánica',
    ],
    operations: [
      '3.4.1 Losa de cubierta y antepechos perimetrales con pendientes a bajantes pluviales',
      '3.4.2 Muros y losas reforzadas para cuarto de máquinas de ascensores y subestación',
      '3.4.3 Viga corona, impermeabilización integral, goteros y remates estancos de cubierta',
    ],
    terminationCriterion:
      'Cuartos técnicos y cubierta terminados, impermeabilizados, con pruebas de estanqueidad de 72 horas aprobadas y liberados para montaje electromecánico.',
    associatedControl:
      'Estanqueidad de cubierta y tanque, verticalidad de caja de ascensor, tolerancias de bancadas de tracción.',
    evidence: [
      'Acta de prueba de estanqueidad hidráulica de cubierta y tanque',
      'Protocolo de entrega de foso y sobrepaso a la empresa de ascensores',
      'Registro fotográfico de remates y goteros',
    ],
  },
  '01.01': {
    code: '01.01',
    name: 'Cerramiento y control del perímetro',
    level: 'Componente',
    definition:
      'Preparación, instalación y conservación del cerramiento provisional destinado a delimitar físicamente el área de obra y controlar el acceso.',
    scope:
      'Comprende la localización del perímetro, preparación de puntos de instalación, montaje del cerramiento y mantenimiento de sus condiciones durante la ejecución.',
    responsibles: {
      reception: 'Encargado de almacén y residente de obra.',
      inspection: 'Residente de obra y responsable de seguridad.',
      execution: 'Oficiales y ayudantes.',
    },
    materials: [
      'Paneles o láminas de cerramiento provisional',
      'Postes y parales de soporte',
      'Elementos de fijación, anclaje y soportes',
      'Señalización de obra y materiales auxiliares',
    ],
    operations: [
      'Localización y replanteo de linderos perimetrales',
      'Preparación del terreno y anclaje de postes verticales',
      'Montaje de paneles y elementos de cerramiento',
      'Instalación de portones y controles de acceso',
      'Inspección y conservación continua del cerramiento',
    ],
    terminationCriterion: 'Perímetro correctamente delimitado, estable, continuo, señalizado y funcional.',
    associatedControl: 'Estabilidad, continuidad, accesos y señalización.',
    evidence: ['Registro de replanteo', 'Registro fotográfico', 'Inspección de seguridad'],
  },
  '01.01.01': {
    code: '01.01.01',
    name: 'Replanteo del cerramiento',
    level: 'Operación',
    definition: 'Localización en campo de la posición del cerramiento provisional de acuerdo con la implantación de obra.',
    operations: [
      'Revisar la implantación.',
      'Identificar límites del área.',
      'Localizar puntos de referencia.',
      'Marcar alineamientos.',
      'Verificar distancias y posiciones.',
      'Señalizar los puntos de instalación.',
    ],
    responsibles: {
      reception: 'Residente de obra.',
      inspection: 'Topógrafo y residente.',
      execution: 'Topógrafo y auxiliares.',
    },
    materials: ['Elementos de marcación', 'Pintura', 'Estacas', 'Cordeles y materiales auxiliares'],
    terminationCriterion: 'Alineamiento del cerramiento claramente localizado y verificado.',
    associatedControl: 'Posición, alineación y correspondencia con la implantación.',
    evidence: ['Registro de replanteo y evidencia fotográfica.'],
  },
  '01.01.02': {
    code: '01.01.02',
    name: 'Instalación del cerramiento provisional',
    level: 'Operación',
    definition: 'Fijación y montaje físico de elementos perimetrales, postes y puertas provisorias.',
    operations: [
      'Preparar puntos de instalación.',
      'Ubicar elementos verticales.',
      'Instalar paneles o elementos de cerramiento.',
      'Fijar los componentes.',
      'Revisar estabilidad.',
      'Instalar accesos provisionales.',
      'Incorporar señalización.',
    ],
    responsibles: {
      reception: 'Almacenista.',
      inspection: 'Residente y seguridad.',
      execution: 'Oficiales y ayudantes.',
    },
    materials: ['Elementos de cerramiento', 'Postes', 'Fijaciones', 'Puertas provisionales y señalización.'],
    terminationCriterion: 'Cerramiento instalado, estable y funcional.',
    associatedControl: 'Estabilidad, continuidad, accesos y señalización.',
    evidence: ['Registro fotográfico e inspección de obra.'],
  },
  '01.01.03': {
    code: '01.01.03',
    name: 'Conservación del cerramiento',
    level: 'Operación',
    definition: 'Mantenimiento de condiciones de estabilidad, continuidad e imagen del cerramiento perimetral.',
    operations: [
      'Inspeccionar periódicamente.',
      'Identificar daños.',
      'Reparar o reemplazar componentes.',
      'Revisar fijaciones.',
      'Mantener accesos funcionales.',
      'Mantener señalización visible.',
    ],
    responsibles: {
      reception: 'Encargado de mantenimiento.',
      inspection: 'Residente y seguridad.',
      execution: 'Personal de mantenimiento y obra.',
    },
    materials: ['Elementos de reparación', 'Fijaciones', 'Señalización y materiales auxiliares.'],
    terminationCriterion: 'Cerramiento estable y funcional durante la ejecución.',
    associatedControl: 'Inspección de integridad física y accesibilidad.',
    evidence: ['Bitácora de mantenimiento y registros fotográficos.'],
  },
  '01.02': {
    code: '01.02',
    name: 'Implantación y obras provisionales',
    level: 'Componente',
    definition: 'Organización física de instalaciones temporales necesarias para el funcionamiento de la obra.',
    operations: [
      'Definir ubicación.',
      'Preparar áreas.',
      'Instalar elementos provisionales.',
      'Organizar servicios temporales.',
      'Señalizar instalaciones.',
      'Verificar funcionamiento.',
    ],
    responsibles: {
      reception: 'Residente y logística.',
      inspection: 'Residente y seguridad.',
      execution: 'Personal de obra provisional y técnicos especializados.',
    },
    materials: ['Elementos provisionales', 'Conexiones', 'Soportes', 'Señalización y materiales auxiliares.'],
    terminationCriterion: 'Instalaciones provisionales organizadas, funcionales y seguras.',
  },
  '01.02.01': {
    code: '01.02.01',
    name: 'Organización de instalaciones provisionales',
    level: 'Operación',
    definition: 'Montaje de campamentos, oficinas, vestieres y baterías de servicios para el personal.',
    operations: [
      'Definir ubicación de módulos.',
      'Nivelar y preparar bases.',
      'Montar módulos provisionales.',
      'Conectar servicios provisionales (agua/energía).',
      'Instalar señalética institucional y de seguridad.',
      'Verificar habitabilidad y operatividad.',
    ],
    responsibles: {
      reception: 'Residente y logística.',
      inspection: 'Residente y seguridad.',
      execution: 'Personal de obra provisional.',
    },
    materials: ['Módulos prefabricados', 'Tuberías y cableado provisional', 'Sanitarios portátiles'],
    terminationCriterion: 'Campamento operativo y habilitado.',
  },
  '01.03': {
    code: '01.03',
    name: 'Accesos y circulaciones',
    level: 'Componente',
    definition: 'Adecuación y organización de las rutas utilizadas por vehículos, peatones y personal dentro de la obra.',
    operations: [
      'Definir rutas de transporte pesado y peatonal.',
      'Acondicionar superficies de rodadura con material de afirmado.',
      'Segregar senderos peatonales seguros con barandas.',
      'Instalar señalización de tránsito y límites de velocidad.',
    ],
    responsibles: {
      reception: 'Logística.',
      inspection: 'Residente y seguridad SST.',
      execution: 'Operadores de maquinaria y oficiales.',
    },
    materials: ['Material granular subbase/afirmado', 'Cintas de señalización', 'Barandas y conos'],
    terminationCriterion: 'Rutas internas transitables y seguras.',
  },
  '01.03.01': {
    code: '01.03.01',
    name: 'Acceso vehicular',
    level: 'Operación',
    definition: 'Adecuación y control del acceso para mixer, camiones de acero y maquinaria pesada.',
    operations: [
      'Preparar acceso.',
      'Acondicionar superficie.',
      'Organizar control de ingreso.',
      'Señalizar y verificar transitabilidad.',
    ],
    responsibles: { reception: 'Logística.', inspection: 'Residente y seguridad.', execution: 'Personal de obra y operadores.' },
    materials: ['Material granular', 'Elementos de señalización', 'Materiales auxiliares'],
    terminationCriterion: 'Vía de ingreso vehicular habilitada.',
  },
  '01.03.02': {
    code: '01.03.02',
    name: 'Acceso peatonal',
    level: 'Operación',
    definition: 'Habilitación de pasillos seguros y delimitados para el personal de obra y visitas.',
    operations: [
      'Localizar recorrido.',
      'Adecuar superficie.',
      'Instalar elementos de protección.',
      'Señalizar y verificar seguridad.',
    ],
    responsibles: { reception: 'Logística.', inspection: 'Seguridad y residente.', execution: 'Oficiales y ayudantes.' },
    materials: ['Elementos de circulación', 'Protección', 'Señalización y materiales auxiliares'],
    terminationCriterion: 'Sendero peatonal protegido y señalizado.',
  },
  '01.03.03': {
    code: '01.03.03',
    name: 'Circulación interna',
    level: 'Operación',
    definition: 'Gestión de rutas interiores para acarreo de materiales y desplazamiento.',
    operations: [
      'Definir rutas.',
      'Organizar recorridos.',
      'Mantener superficies.',
      'Retirar obstáculos.',
      'Señalizar y controlar interferencias.',
    ],
    responsibles: { reception: 'Logística.', inspection: 'Residente y seguridad.', execution: 'Personal de obra.' },
    materials: ['Señalización', 'Elementos de protección', 'Materiales de adecuación'],
    terminationCriterion: 'Circulaciones internas libres de obstáculos.',
  },
  '01.04': {
    code: '01.04',
    name: 'Almacenamiento, acopios y logística',
    level: 'Componente',
    definition: 'Organización de áreas y procedimientos para recibir, almacenar, proteger y movilizar materiales y elementos necesarios para la ejecución.',
    responsibles: { reception: 'Almacenista.', inspection: 'Residente y logística.', execution: 'Almacenista y auxiliares.' },
    materials: ['Estibas', 'Soportes de madera', 'Carpas y cubiertas', 'Señalización'],
    operations: [
      'Delimitación de áreas de acopio.',
      'Acondicionamiento de patios de acero.',
      'Organización de zona de limpieza y desmoldado de formaleta.',
      'Gestión de flujos logísticos de izaje y transporte.',
    ],
    terminationCriterion: 'Zonas de acopio señalizadas y acondicionadas.',
  },
  '01.04.01': {
    code: '01.04.01',
    name: 'Zonas de almacenamiento',
    level: 'Operación',
    operations: ['Seleccionar áreas.', 'Preparar superficies.', 'Delimitar zonas.', 'Señalar y organizar materiales.'],
    responsibles: { reception: 'Almacenista.', inspection: 'Residente y logística.', execution: 'Almacenista y auxiliares.' },
    materials: ['Elementos de almacenamiento', 'Soportes', 'Estibas', 'Cubiertas y señalización.'],
    terminationCriterion: 'Patios y bodegas operativas.',
  },
  '01.04.02': {
    code: '01.04.02',
    name: 'Almacenamiento de acero',
    level: 'Operación',
    operations: [
      'Recibir acero.',
      'Verificar identificación.',
      'Organizar por características y diámetros.',
      'Separar del suelo sobre estibas.',
      'Proteger de la intemperie y mantener trazabilidad.',
    ],
    responsibles: { reception: 'Almacenista.', inspection: 'Responsable de calidad / residente.', execution: 'Almacenista y auxiliares.' },
    materials: ['Acero de refuerzo', 'Elementos de soporte de madera', 'Protección plástica / lona', 'Señalización.'],
    terminationCriterion: 'Acero correctamente apilado, aislado de humedad y con etiqueta de colada legible.',
  },
  '01.04.03': {
    code: '01.04.03',
    name: 'Área de formaleta industrializada',
    level: 'Operación',
    operations: [
      'Definir área.',
      'Preparar superficie plana.',
      'Organizar paneles por tipo y modulación.',
      'Separar accesorios (corbatas, pines, chavetas).',
      'Proteger componentes y establecer zona de mantenimiento/limpieza.',
    ],
    responsibles: { reception: 'Almacenista.', inspection: 'Residente.', execution: 'Personal de formaleta y logística.' },
    materials: ['Paneles de formaleta', 'Accesorios de ensamble', 'Elementos de soporte y mantenimiento.'],
    terminationCriterion: 'Patio de formaleta organizado y sectorizado.',
  },
  '01.04.04': {
    code: '01.04.04',
    name: 'Manipulación y logística',
    level: 'Operación',
    operations: [
      'Planificar movimientos.',
      'Preparar rutas de izaje y acarreo.',
      'Movilizar materiales con equipo adecuado.',
      'Controlar entregas internas y firmas de remisión.',
      'Ubicar materiales en punto de uso y retirar residuos de embalaje.',
    ],
    responsibles: { reception: 'Logística.', inspection: 'Residente.', execution: 'Operadores, oficiales y ayudantes.' },
    materials: ['Elementos de transporte interno', 'Accesorios de izaje (eslingas, grilletes)', 'Materiales auxiliares.'],
    terminationCriterion: 'Distribución eficiente y segura de insumos en frentes activos.',
  },
  '01.05': {
    code: '01.05',
    name: 'Manejo de residuos y limpieza',
    level: 'Componente',
    operations: ['01.05.01 Limpieza inicial', '01.05.02 Manejo durante la obra'],
    responsibles: { reception: 'Encargado de residuos.', inspection: 'Residente y seguridad SST.', execution: 'Ayudantes y cuadrilla de limpieza.' },
    materials: ['Canecas rotuladas', 'Bolsas de alta resistencia', 'Herramientas de barrido y pala.'],
    terminationCriterion: 'Obra limpia y clasificada según código de colores ambiental.',
  },
  '01.05.01': {
    code: '01.05.01',
    name: 'Limpieza inicial',
    level: 'Operación',
    operations: ['Retirar residuos.', 'Despejar áreas de trabajo.', 'Separar materiales aprovechables.', 'Acondicionar superficies y disponer residuos en escombrera autorizada.'],
    responsibles: { reception: 'Encargado de residuos.', inspection: 'Residente y seguridad.', execution: 'Ayudantes y personal de limpieza.' },
    materials: ['Elementos de recolección', 'Herramientas', 'Señalización.'],
    terminationCriterion: 'Área libre de escombros y malezas.',
  },
  '01.05.02': {
    code: '01.05.02',
    name: 'Manejo durante la obra',
    level: 'Operación',
    operations: ['Recoger residuos diariamente.', 'Clasificar en recipientes designados.', 'Transportar internamente.', 'Mantener zonas despejadas y realizar disposición final certificada.'],
    responsibles: { reception: 'Encargado de residuos.', inspection: 'Residente.', execution: 'Personal de obra.' },
    materials: ['Recipientes', 'Bolsas', 'Elementos de transporte interno.'],
    terminationCriterion: 'Frente de obra ordenado y con trazabilidad de disposición.',
  },
  '01.06': {
    code: '01.06',
    name: 'Manejo temporal de aguas',
    level: 'Componente',
    operations: ['01.06.01 Manejo de escorrentías', '01.06.02 Control de acumulaciones'],
    responsibles: { reception: 'Residente / logística.', inspection: 'Residente.', execution: 'Oficiales y cuadrilla de bombeo.' },
    materials: ['Zanjas de coronación', 'Geotextil', 'Electrobombas sumergibles', 'Mangueras de descarga.'],
    terminationCriterion: 'Frente de cimentación seco y libre de encharcamientos.',
  },
  '01.06.01': {
    code: '01.06.01',
    name: 'Manejo de escorrentías',
    level: 'Operación',
    operations: ['Identificar recorridos de aguas superficiales.', 'Establecer canales o cunetas perimetrales.', 'Conducir aguas fuera del frente activo.', 'Revisar funcionamiento ante precipitaciones.'],
    responsibles: { reception: 'Residente / logística.', inspection: 'Residente.', execution: 'Oficiales y ayudantes.' },
    materials: ['Cunetas', 'Tubos de conducción', 'Material granular.'],
    terminationCriterion: 'Escorrentías desviadas eficientemente.',
  },
  '01.06.02': {
    code: '01.06.02',
    name: 'Control de acumulaciones',
    level: 'Operación',
    operations: ['Identificar acumulaciones y pozas.', 'Instalar bombas de achique y extraer agua.', 'Acondicionar fondos y mantener drenajes operativos.'],
    responsibles: { reception: 'Logística.', inspection: 'Residente.', execution: 'Personal de obra y operadores.' },
    materials: ['Equipos de extracción de lodo/agua', 'Mangueras', 'Combustible / energía.'],
    terminationCriterion: 'Excavaciones secas para trabajo seguro.',
  },
  '01.07': {
    code: '01.07',
    name: 'Protección temporal contra lluvia',
    level: 'Componente',
    operations: ['01.07.01 Protección de frentes', '01.07.02 Protección de materiales'],
    responsibles: { reception: 'Almacenista.', inspection: 'Residente y seguridad.', execution: 'Oficiales y ayudantes.' },
    materials: ['Plásticos de polietileno', 'Carpas de lona impermeable', 'Amarres y pesos.'],
    terminationCriterion: 'Taludes y materiales protegidos del lavado y saturación por lluvia.',
  },
  '01.07.01': {
    code: '01.07.01',
    name: 'Protección de frentes',
    level: 'Operación',
    operations: ['Identificar zonas expuestas.', 'Instalar cubiertas provisionales.', 'Fijar anclajes contra viento.', 'Revisar estabilidad y retirar cuando corresponda.'],
    responsibles: { reception: 'Almacenista.', inspection: 'Residente y seguridad.', execution: 'Oficiales y ayudantes.' },
    materials: ['Lonas impermeables', 'Puntales', 'Cuerdas de amarre.'],
    terminationCriterion: 'Frentes protegidos de erosión pluvial.',
  },
  '01.07.02': {
    code: '01.07.02',
    name: 'Protección de materiales',
    level: 'Operación',
    operations: ['Identificar materiales sensibles (cemento, acero, paneles).', 'Cubrir con doble carpa.', 'Separar del suelo con tarimas.', 'Revisar periódicamente estanqueidad.'],
    responsibles: { reception: 'Almacenista.', inspection: 'Residente.', execution: 'Almacenista y auxiliares.' },
    materials: ['Cubiertas', 'Lonas', 'Soportes de madera.'],
    terminationCriterion: 'Insumos preservados sin daño por intemperie.',
  },
  '01.08': {
    code: '01.08',
    name: 'Control topográfico y geométrico',
    level: 'Componente',
    operations: ['01.08.01 Red de control', '01.08.02 Replanteo general', '01.08.03 Replanteo de cimentación'],
    responsibles: { reception: 'Residente.', inspection: 'Topógrafo oficial e interventoría.', execution: 'Topógrafo y cadeneros.' },
    materials: ['Estación total calibrada', 'Prismas', 'Mojones de concreto', 'Pintura y estacas.'],
    terminationCriterion: 'Red georreferenciada amarrada y ejes replanteados con tolerancia milimétrica.',
  },
  '01.08.01': {
    code: '01.08.01',
    name: 'Red de control',
    level: 'Operación',
    operations: ['Identificar referencias geodésicas oficiales.', 'Establecer puntos de control (BMs) protegidos.', 'Verificar estabilidad e intervisibilidad.', 'Registrar coordenadas y cotas.', 'Proteger físicamente los mojones.'],
    responsibles: { reception: 'Residente.', inspection: 'Profesional / topógrafo.', execution: 'Topógrafo y auxiliares.' },
    materials: ['Instrumentos topográficos', 'Mojones de concreto', 'Placas metálicas.'],
    terminationCriterion: 'BMs establecidos y certificados.',
  },
  '01.08.02': {
    code: '01.08.02',
    name: 'Replanteo general',
    level: 'Operación',
    operations: ['Revisar planos estructurales y arquitectónicos vigentes.', 'Localizar ejes ortogonales principales.', 'Transferir referencias a caballetes perimetrales.', 'Marcar puntos de plomada y verificar distancias.'],
    responsibles: { reception: 'Residente.', inspection: 'Topógrafo / residente.', execution: 'Topógrafo y auxiliares.' },
    materials: ['Pintura en aerosol', 'Tiras de madera', 'Clavos', 'Hilos nylon.'],
    terminationCriterion: 'Ejes estructurales replanteados y comprobados.',
  },
  '01.08.03': {
    code: '01.08.03',
    name: 'Replanteo de cimentación',
    level: 'Operación',
    operations: ['Localizar centros de pilas caisson y zanjas de cimiento.', 'Marcar diámetros exteriores con cal/pintura.', 'Verificar cotas de terreno natural.', 'Documentar cartera de campo y liberar.'],
    responsibles: { reception: 'Residente.', inspection: 'Topógrafo y profesional estructural.', execution: 'Topógrafo y auxiliares.' },
    materials: ['Cal', 'Estacas', 'Cintas métricas de precisión.'],
    terminationCriterion: 'Puntos de excavación autorizados y señalados.',
  },
  '01.09': {
    code: '01.09',
    name: 'Seguridad y señalización',
    level: 'Componente',
    operations: ['01.09.01 Señalización', '01.09.02 Protección de zonas de trabajo'],
    responsibles: { reception: 'Responsable SST.', inspection: 'Responsable SST / Residente.', execution: 'Cuadrilla SST y brigadistas.' },
    materials: ['Avisos normativos', 'Líneas de vida', 'Malla naranja perimetral', 'Cintas de peligro.'],
    terminationCriterion: 'Protocolo de seguridad industrial 100% implementado.',
  },
  '01.09.01': {
    code: '01.09.01',
    name: 'Señalización',
    level: 'Operación',
    operations: ['Identificar riesgos en cada zona.', 'Seleccionar señalética informativa y restrictiva.', 'Instalar a alturas reglamentarias.', 'Verificar visibilidad continua y reponer piezas dañadas.'],
    responsibles: { reception: 'Responsable SST.', inspection: 'Responsable SST.', execution: 'Personal de seguridad y obra.' },
    materials: ['Señales fotoluminiscentes', 'Avisos de EPP obligatorio', 'Cintas reflectivas.'],
    terminationCriterion: 'Señalización integral visible y en buen estado.',
  },
  '01.09.02': {
    code: '01.09.02',
    name: 'Protección de zonas de trabajo',
    level: 'Operación',
    operations: ['Delimitar excavaciones profundas y huecos.', 'Instalar barandas rígidas perimetrales a 1m de altura.', 'Revisar escaleras y accesos.', 'Controlar ingreso de personal no autorizado.'],
    responsibles: { reception: 'SST.', inspection: 'SST / residente.', execution: 'Oficiales y ayudantes.' },
    materials: ['Barandas rígidas', 'Malla protectora', 'Rodapiés de madera.'],
    terminationCriterion: 'Zonas de excavación protegidas contra caídas.',
  },
  '01.10': {
    code: '01.10',
    name: 'Preparación final del frente de cimentación',
    level: 'Componente',
    definition: 'Condicionamiento final del área donde comenzará la ejecución de la cimentación.',
    operations: [
      'Retirar obstáculos y sobrantes.',
      'Verificar accesos para grúa y bombas de concreto.',
      'Verificar canales de drenaje activos.',
      'Confirmar replanteo de cada caisson.',
      'Organizar materiales al pie del pozo.',
      'Revisar condiciones de seguridad en espacio confinado.',
      'Confirmar disponibilidad de tornos, trípodes y equipos.',
      'Liberar formalmente el frente de trabajo.',
    ],
    responsibles: {
      reception: 'Residente y logística.',
      inspection: 'Residente, topógrafo y SST.',
      execution: 'Personal de obra.',
    },
    materials: ['Materiales de adecuación', 'Señalización', 'Elementos de protección y materiales auxiliares.'],
    terminationCriterion: 'Frente de cimentación preparado y formalmente disponible para iniciar trabajos.',
    evidence: ['Acta de liberación de frente de cimentación', 'Registro fotográfico'],
  },

  // 02 CIMENTACIÓN PROFUNDA
  '02': {
    code: '02',
    name: 'CIMENTACIÓN PROFUNDA – PILAS TIPO CAISSON',
    level: 'Sistema',
    definition:
      'Sistema de cimentación profunda compuesto por elementos verticales excavados que transfieren las cargas de la estructura hacia estratos resistentes del terreno y que requieren estabilización progresiva durante su ejecución.',
    scope:
      'Comprende replanteo, preparación del frente, excavación, instalación secuencial de anillos, eventual ejecución de campana o ensanche cuando esté contemplado, limpieza, manejo del material excavado, acero de refuerzo y colocación de concreto mediante sistema Tremie.',
    responsibles: {
      reception: 'Residente, almacenista y responsables de suministro.',
      inspection:
        'Residente, profesional geotécnico, profesional estructural, topógrafo, inspector de calidad y responsable SST.',
      execution:
        'Oficiales, ayudantes, excavadores, armadores, operadores y personal especializado.',
    },
    materials: [
      'Anillos de entibación (concreto o metálicos)',
      'Acero de refuerzo longitudinal y estribos espirales',
      'Concreto estructural para tremie (alta trabajabilidad / slump)',
      'Elementos de separación y recubrimiento (panelas plásticas)',
      'Materiales de señalización perimetral',
      'Elementos auxiliares de excavación (trípodes, baldes, plomos)',
      'Materiales para limpieza de fondo',
    ],
    operations: [
      '02.01 Replanteo y localización de pilas',
      '02.02 Preparación del frente de caisson y seguridad en pozo',
      '02.03 Excavación manual/mecánica inicial de primer tramo',
      '02.04 Instalación, plomeo y vaciado del primer anillo de protección',
      '02.05 Excavación secuencial e instalación de anillos sucesivos',
      '02.06 Ensayos de estrato de apoyo y excavación de campana / ensanche',
      '02.07 Terminación, perfilado y limpieza exhaustiva del fondo del pozo',
      '02.08 Manejo y evacuación del material excavado a botadero',
      '02.09 Habilitación, izaje e instalación de la canastilla de acero de refuerzo',
      '02.10 Vaciado de concreto sumergido/seco mediante tubería Tremie',
    ],
    terminationCriterion:
      'Pila completamente excavada, entibada, aprobada por geotecnia, armada con acero de refuerzo y concretada hasta la cota de descabece, con ensayos de concreto aprobados.',
    associatedControl: 'Verticalidad, diámetro, cota de apoyo geológico, recubrimientos y continuidad del concreto.',
    evidence: [
      'Registro estratigráfico y liberación geotécnica',
      'Cartera topográfica de verticalidad y centroide',
      'Protocolo de inspección de acero y separadores',
      'Tiquetes de concreto y ensayos de resistencia a 7, 14 y 28 días',
    ],
    exclusions: ['Descabezado de pilas (pertenece a 03.01)', 'Vigas de conexión (pertenece a 06)'],
  },

  // 03 CONEXIÓN
  '03': {
    code: '03',
    name: 'CONEXIÓN DE PILAS Y SUBESTRUCTURA',
    level: 'Sistema',
    definition:
      'Conjunto de operaciones destinadas a realizar la unión monolítica estructural entre la cabeza de las pilas y los elementos de la subestructura.',
    scope: 'Descabezado controlado de pilas, acondicionamiento de superficie, limpieza de acero y amarre.',
    responsibles: {
      reception: 'Residente.',
      inspection: 'Estructural / residente / calidad.',
      execution: 'Oficiales de demolición y armadores.',
    },
    materials: ['Herramientas de demolición controlada', 'Cepillos de alambre', 'Concreto de nivelación', 'Acero de empalme'],
    operations: [
      '03.01 Descabezado de pilas y retiro de concreto contaminado',
      '03.02 Preparación, saneado y limpieza de la superficie de conexión',
      '03.03 Encofrado, refuerzo y fundición de elementos de conexión de cimentación',
    ],
    terminationCriterion: 'Cabezas de pilas descabezadas a cota exacta, concreto sano expuesto y armaduras de empalme listas.',
  },

  // 04 EXCAVACIÓN DE ZANJAS
  '04': {
    code: '04',
    name: 'EXCAVACIÓN DE ZANJAS',
    level: 'Sistema',
    definition: 'Excavaciones longitudinales para alojar vigas de fundación, redes hidrosanitarias enterradas y zapatas.',
    responsibles: {
      reception: 'Residente / logística.',
      inspection: 'Topógrafo, residente y geotecnia.',
      execution: 'Retroexcavadora, operadores, oficiales y ayudantes.',
    },
    materials: ['Herramientas de corte', 'Equipo de entibación temporal', 'Geotextil de fondo.'],
    operations: [
      '04.01 Replanteo de ejes y anchos de zanjas',
      '04.02 Excavación mecánica y perfilado manual de paredes',
      '04.03 Limpieza, compactación y verificación del fondo de zanja',
    ],
    terminationCriterion: 'Zanjas excavadas con dimensiones de plano, fondo compactado y liberado.',
  },

  // 05 REDES ENTERRADAS
  '05': {
    code: '05',
    name: 'REDES ENTERRADAS, PASES, RESERVAS Y PASAMUROS',
    level: 'Sistema',
    definition: 'Instalación y coordinación de ductos, tuberías hidrosanitarias y pases bajo la losa sobre terreno y a través de vigas.',
    responsibles: {
      reception: 'Encargado de instalaciones / almacén.',
      inspection: 'Residente e ingenieros especialistas de instalaciones.',
      execution: 'Personal técnico calificado de instalaciones hidrosanitarias y eléctricas.',
    },
    materials: ['Tuberías PVC sanitarias y conduit', 'Accesorios y codos', 'Pasamuros y mangas metálicas', 'Soportes.'],
    operations: [
      '05.01 Replanteo e instalación de redes sanitarias y eléctricas enterradas',
      '05.02 Colocación y fijación rígida de pases, reservas y pasamuros en elementos estructurales',
      '05.03 Pruebas de estanqueidad y coordinación interdisciplinar con la estructura',
    ],
    terminationCriterion: 'Redes instaladas, probadas a presión/estanqueidad y protegidas contra colapso durante el vaciado.',
  },

  // 06 VIGAS DE FUNDACIÓN Y AMARRE
  '06': {
    code: '06',
    name: 'VIGAS DE FUNDACIÓN Y AMARRE',
    level: 'Sistema',
    definition: 'Elementos horizontales de concreto reforzado que amarran las pilas y distribuyen las cargas basales hacia el suelo.',
    responsibles: {
      reception: 'Almacenista y residente.',
      inspection: 'Estructural, calidad y topografía.',
      execution: 'Armadores, formaleteros y cuadrilla de concreto.',
    },
    materials: ['Concreto estructural', 'Acero de refuerzo longitudinal y estribos cerrados', 'Formaleta de madera/metal', 'Desmoldante.'],
    operations: [
      '06.01 Preparación y solado de limpieza',
      '06.02 Armado e instalación del acero de refuerzo de vigas',
      '06.03 Encofrado y apuntalamiento de vigas de amarre',
      '06.04 Concretado, vibrado y nivelación superior',
      '06.05 Desencofrado y curado continuo',
    ],
    terminationCriterion: 'Vigas fundidas monolíticamente, sin hormigueros, con cotas de rasante verificadas.',
  },

  // 07 HILOS Y ARRANQUES DE MUROS DMO
  '07': {
    code: '07',
    name: 'HILOS Y ARRANQUES DE MUROS DMO',
    level: 'Sistema',
    definition: 'Trazado topográfico de precisión de los muros portantes e instalación de los aceros de arranque (dovelas) empotrados en la cimentación.',
    responsibles: {
      reception: 'Residente.',
      inspection: 'Topógrafo oficial, ingeniero estructural y calidad.',
      execution: 'Topógrafo, oficiales y cuadrilla de armadores.',
    },
    materials: ['Barras de acero de refuerzo con longitud de traslape y pata de anclaje', 'Alambre negro', 'Separadores', 'Pintura.'],
    operations: [
      '07.01 Replanteo topográfico milimétrico de ejes y caras de muros',
      '07.02 Colocación y amarre de arranques de refuerzo vertical respetando empotramientos',
      '07.03 Control geométrico de verticalidad, espaciamiento y ortogonalidad',
      '07.04 Protección de espigas contra contaminación de concreto o doblado accidental',
      '07.05 Liberación formal previa al vaciado de cimentación / losa',
    ],
    terminationCriterion: 'Arranques de muros fijados rígidamente en su posición teórica según plano estructural, con longitudes de anclaje normativas.',
  },

  // 08 RELLENOS Y COMPACTACIÓN
  '08': {
    code: '08',
    name: 'RELLENOS Y COMPACTACIÓN',
    level: 'Sistema',
    definition: 'Relleno de zanjas y adecuación de niveles interiores con material seleccionado compactado por capas.',
    responsibles: {
      reception: 'Almacenista / logística.',
      inspection: 'Inspector de calidad y laboratorio de suelos.',
      execution: 'Operadores de rana/vibrocompactador, oficiales y ayudantes.',
    },
    materials: ['Material de relleno seleccionado', 'Agua para hidratación', 'Equipos de compactación dinámica.'],
    operations: [
      '08.01 Limpieza del fondo y retiro de materia orgánica',
      '08.02 Extendido de material en capas homogéneas de espesor controlado (máx. 20 cm)',
      '08.03 Compactación mecánica y control de humedad óptima',
      '08.04 Ensayos de densidad de campo (cono de arena / densímetro nuclear) y terminación superficial',
    ],
    terminationCriterion: 'Capas compactadas al 95% o más del Proctor Modificado, según diseño geotécnico.',
  },

  // 09 PREPARACIÓN PARA LOSA SOBRE TERRENO
  '09': {
    code: '09',
    name: 'PREPARACIÓN PARA LOSA SOBRE TERRENO',
    level: 'Sistema',
    definition: 'Adecuación de la subbase granular, barrera de vapor, malla de refuerzo y complementos previos a la losa de piso.',
    responsibles: {
      reception: 'Logística y almacenista.',
      inspection: 'Calidad, topografía y residente.',
      execution: 'Operadores y cuadrilla de armado.',
    },
    materials: ['Subbase granular seleccionada', 'Polietileno de alta densidad (barrera de vapor)', 'Malla electrosoldada o varillas', 'Juntas premoldeadas.'],
    operations: [
      '09.01 Extendido y compactación de subbase granular con pendiente',
      '09.02 Colocación de barrera de vapor con traslapes sellados',
      '09.03 Instalación de refuerzo de losa sobre separadores plásticos',
      '09.04 Montaje de juntas de dilatación, construcción y pases perimetrales',
    ],
    terminationCriterion: 'Subbase y refuerzo listos, sin perforaciones en barrera de vapor, autorizados para concreto.',
  },

  // 10 LOSA SOBRE TERRENO
  '10': {
    code: '10',
    name: 'LOSA SOBRE TERRENO',
    level: 'Sistema',
    definition: 'Vaciado, acabado y curado de la losa inferior de concreto que conforma el piso estructural inicial de la edificación.',
    responsibles: {
      reception: 'Encargado de concreto.',
      inspection: 'Residente de obra e inspector de calidad.',
      execution: 'Personal especializado de pisos de concreto y llaneros.',
    },
    materials: ['Concreto premezclado de diseño', 'Fibra estructural si aplica', 'Compuesto de curado químico', 'Endurecedor superficial.'],
    operations: [
      '10.01 Verificación preconcreto de niveles, juntas y arranques pasantes',
      '10.02 Colocación y extendido con regla vibratoria',
      '10.03 Allanado mecánico helicóptero para acabado superficial liso y plano',
      '10.04 Corte de juntas de contracción con disco diamantado y aplicación de curador',
    ],
    terminationCriterion: 'Losa nivelada, con juntas cortadas a la profundidad requerida y curado aplicado oportunamente.',
  },

  // 11 MUROS PORTANTES DMO
  '11': {
    code: '11',
    name: 'SISTEMA ESTRUCTURAL VERTICAL – MUROS PORTANTES DE CARGA / DMO',
    level: 'Sistema',
    definition:
      'Sistema estructural vertical principal de la edificación compuesto por muros portantes de concreto reforzado destinados a recibir y transferir las cargas verticales y acciones laterales hacia los elementos inferiores de la estructura.\n\nEl sistema se ejecuta mediante una secuencia industrializada que comprende replanteo, continuidad de refuerzo, colocación de acero, instalación de elementos embebidos, montaje de formaleta, control geométrico, inspección, colocación del concreto, curado, desencofrado y control posterior.',
    scope: 'Incluye exclusivamente los elementos estructurales verticales definidos como muros portantes en los documentos estructurales.',
    responsibles: {
      reception: 'Residente de obra y encargado de almacén/suministros.',
      inspection:
        'Residente de obra, profesional estructural, inspector de calidad y topógrafo.',
      execution:
        'Armadores, formaleteros, cuadrilla de concretos, oficiales y ayudantes.',
    },
    materials: [
      'Acero de refuerzo vertical y horizontal corrugado',
      'Concreto fluido estructural premezclado',
      'Formaleta metálica industrializada modulada con accesorios',
      'Desmoldante biodegradable de base química',
      'Separadores de concreto o plástico de alta densidad',
      'Tuberías y cajas eléctricas embebidas certificadas',
      'Compuestos de curado de membrana',
    ],
    operations: [
      '11.01 Replanteo y control geométrico del nivel (ejes, caras y plomos)',
      '11.02 Preparación y limpieza de arranques de refuerzo',
      '11.03 Armado de mallas de refuerzo vertical y horizontal',
      '11.04 Disposición de refuerzos especiales en zonas de borde y dinteles',
      '11.05 Colocación de ductos eléctricos, cajas y reservas de paso',
      '11.06 Montaje y ensamble de formaleta industrializada por paneles',
      '11.07 Alineación, aplome con tensores y apuntalamiento rígido',
      '11.08 Inspección previa de armaduras, formaleta y liberación formal',
      '11.09 Vaciado de concreto con manguera de bomba y vibrado simultáneo',
      '11.10 Curado de muros y mantenimiento de humedad',
      '11.11 Desencofrado controlado y recuperación de formaleta',
      '11.12 Control posterior: inspección visual, geométrica y registro de defectos',
      '11.13 Control individualizado por nivel piso a piso (Niveles 1 al 19 y Cubierta Técnica)',
    ],
    terminationCriterion:
      'Muros desencofrados con verticalidad en tolerancia (máx. 5mm), sin nidos de grava ni coqueras, con acero embebido en recubrimiento especificado y probetas de concreto aprobadas.',
    associatedControl: 'Plomada, alineamiento, espesor de muro, resistencia a compresión f\'c, posición de cajas eléctricas.',
    evidence: [
      'Protocolos de liberación de armadura y encofrado por nivel',
      'Cartillas de ensayos de compresión de cilindros',
      'Registro fotográfico de ambas caras desencofradas',
      'Ficha de no conformidades cerradas',
    ],
    exclusions: [
      'Pórticos, columnas y vigas de pórtico independientes',
      'Mampostería y muros divisorios de ladrillo/yeso',
      'Cerramientos y acabados arquitectónicos',
    ],
  },

  // 12 LOSAS DE ENTREPISO
  '12': {
    code: '12',
    name: 'LOSAS DE ENTREPISO',
    level: 'Sistema',
    definition:
      'Sistema horizontal estructural destinado a recibir las cargas correspondientes a cada nivel y transmitirlas al sistema resistente vertical, además de cumplir las funciones estructurales de diafragma rígido definidas por el diseño.',
    scope: 'Preparación, formaleta, acero, reservas, embebidos, inspección, concreto, curado, desencofrado y control geométrico.',
    responsibles: {
      reception: 'Encargado de formaleta y almacenista.',
      inspection: 'Profesional estructural, residente y calidad.',
      execution: 'Formaleteros, armadores y cuadrilla de concreto.',
    },
    materials: [
      'Paneles de losa de formaleta de aluminio/acero',
      'Puntales telescópicos y vigas de soporte',
      'Acero de refuerzo longitudinal y superior de momentos negativos',
      'Concreto premezclado de alta resistencia inicial',
      'Membrana de curado.',
    ],
    operations: [
      '12.01 Montaje de formaleta de fondo de losa, nivelación y apuntalamiento',
      '12.02 Armado de acero de refuerzo inferior, superior y refuerzo de cortante',
      '12.03 Colocación de pases para instalaciones sanitarias y cajas de iluminación',
      '12.04 Inspección técnica previa y liberación de vaciado',
      '12.05 Vaciado de concreto, reglado y consolidación vibrada',
      '12.06 Curado temprano continuo',
      '12.07 Desencofrado modulado manteniendo reapuntalamiento reglamentario',
      '12.08 Control de deflexiones, fisuración y registro topográfico de niveles',
    ],
    terminationCriterion: 'Losa ejecutada y curada con resistencia requerida para retiro de puntales, sin flechas excesivas.',
  },

  // 13 ESCALERAS ESTRUCTURALES
  '13': {
    code: '13',
    name: 'ESCALERAS ESTRUCTURALES',
    level: 'Sistema',
    definition: 'Elementos estructurales inclinados de concreto armado que comunican verticalmente los distintos niveles.',
    responsibles: {
      reception: 'Almacenista.',
      inspection: 'Topógrafo, residente y calidad.',
      execution: 'Armadores, carpinteros/formaleteros y personal de vaciado.',
    },
    materials: ['Formaleta de huellas y contrahuellas', 'Acero corrugado', 'Concreto bombeado.', 'Separadores.'],
    operations: [
      '13.01 Replanteo geométrico de descansos, huellas y contrahuellas',
      '13.02 Armado de formaleta inferior y tablas de peldaños',
      '13.03 Colocación de armadura de rampa y anclajes a muros',
      '13.04 Vaciado de concreto de baja fluidez para evitar descolgamiento',
      '13.05 Curado húmedo y desencofrado cuidadoso de aristas',
      '13.06 Control dimensional de alturas y pasos',
    ],
    terminationCriterion: 'Peldaños uniformes conforme a norma de sismorresistencia y seguridad de evacuación.',
  },

  // 14 CUBIERTA ESTRUCTURAL
  '14': {
    code: '14',
    name: 'CUBIERTA ESTRUCTURAL',
    level: 'Sistema',
    definition: 'Conjunto de elementos estructurales horizontales o inclinados que cierran superiormente la edificación.',
    responsibles: {
      reception: 'Almacenista / logística.',
      inspection: 'Residente, estructural y calidad.',
      execution: 'Formaleteros, armadores y cuadrilla de concreto.',
    },
    materials: ['Formaleta para pendientes', 'Concreto impermeable con aditivo', 'Acero de refuerzo', 'Barreras de soporte.'],
    operations: [
      '14.01 Replanteo y armado de elementos estructurales de cubierta',
      '14.02 Fundición de losa de cubierta con pendientes hacia sifones',
      '14.03 Instalación de pases para bajantes pluviales y ventilaciones',
      '14.04 Preparación superficial del concreto para impermeabilización',
      '14.05 Inspección de estanqueidad y liberación de cubierta',
    ],
    terminationCriterion: 'Losa de cubierta estanca, con pendientes mínimas del 2% y superficie libre de rugosidades cortantes.',
  },

  // 15 CUARTOS DE MÁQUINAS
  '15': {
    code: '15',
    name: 'CUARTOS DE MÁQUINAS Y ELEMENTOS ESTRUCTURALES DE CUBIERTA',
    level: 'Sistema',
    definition: 'Muros, losas y pedestales sobre cubierta destinados a soportar tanques de agua, cuartos de ascensores y equipos mecánicos.',
    responsibles: {
      reception: 'Almacén / residente.',
      inspection: 'Estructural, calidad y topógrafo.',
      execution: 'Armadores, formaleteros y oficiales de concreto.',
    },
    materials: ['Concreto estructural', 'Acero de refuerzo', 'Formaleta', 'Anclajes para maquinaria.'],
    operations: [
      '15.01 Replanteo de muros de caja de ascensor y cuarto de bombas',
      '15.02 Encofrado y fundición de muros portantes superiores',
      '15.03 Construcción de losas de remate y bases de tanques de reserva',
      '15.04 Colocación de pernos de anclaje embebidos para maquinaria',
      '15.05 Inspección de tolerancias de plomada en foso y sobrepaso de ascensor',
    ],
    terminationCriterion: 'Estructuras de remate culminadas y liberadas para instalación de equipos de elevación y bombeo.',
  },

  // 16 CONTROLES, INSPECCIONES Y LIBERACIONES
  '16': {
    code: '16',
    name: 'CONTROLES, INSPECCIONES Y LIBERACIONES',
    level: 'Sistema Transversal',
    definition:
      'Sistema transversal de aseguramiento y control destinado a verificar que los materiales, procedimientos, elementos ejecutados y registros cumplan las condiciones establecidas para el proyecto.',
    responsibles: {
      reception: 'Residente y control documental.',
      inspection: 'Dirección de obra, especialista estructural, laboratorio acreditado y calidad.',
      execution: 'Inspectores de calidad y responsables técnicos de frente.',
    },
    materials: ['Formatos de protocolo', 'Equipos de ensayo (cono de Abrams, esclerómetro)', 'Planos As-Built', 'Dossier de calidad.'],
    operations: [
      '16.01 Control y recepción técnica de materiales con certificados de molino',
      '16.02 Control topográfico y geométrico sistemático de plomos y cotas',
      '16.03 Control estructural: revisión de planos vigentes y amarres de acero',
      '16.04 Control del concreto: asentamiento, temperatura, toma de cilindros y roturas',
      '16.05 Control de formaleta: rigidez, sellado, desmoldante y estanqueidad',
      '16.06 Control de pases y reservas de instalaciones antes del vaciado',
      '16.07 Documentación técnica: protocolos, bitácora y archivo fotográfico',
      '16.08 Gestión y tratamiento de no conformidades y acciones correctivas',
      '16.09 Liberación formal por fases y firma de actas de aceptación',
    ],
    terminationCriterion: '100% de los protocolos diligenciados, ensayos conformes y no conformidades subsanadas.',
  },

  // 17 CIERRE ESTRUCTURAL Y ENTREGA
  '17': {
    code: '17',
    name: 'CIERRE ESTRUCTURAL Y ENTREGA',
    level: 'Sistema',
    definition:
      'Conjunto de actividades destinadas a verificar la terminación de los sistemas estructurales, resolver pendientes, consolidar información final y formalizar la entrega.',
    responsibles: {
      reception: 'Dirección de obra y cliente / gerencia de proyecto.',
      inspection: 'Dirección de obra, profesional estructural, interventoría y calidad.',
      execution: 'Responsables de cada sistema y control documental.',
    },
    materials: ['Planos As-Built finales firmados', 'Dossier de calidad completo', 'Actas de entrega técnica.'],
    operations: [
      '17.01 Inspección final visual y geométrica de toda la estructura ejecutada',
      '17.02 Levantamiento de lista de pendientes (punch list) y ejecución de correcciones',
      '17.03 Consolidación de documentación final y elaboración de planos As-Built definitivos',
      '17.04 Firma del acta de liberación técnica y entrega formal de la estructura para acabados',
    ],
    terminationCriterion:
      'El sistema se considera entregado cuando los elementos incluidos en el alcance han sido ejecutados, inspeccionados, corregidos, documentados y formalmente liberados.',
    evidence: [
      'Acta de terminación y entrega de obra estructural',
      'Dossier de calidad con 100% de probetas liberadas',
      'Planos récord As-Built sellados por el calculista',
    ],
  },
};

// Populate common level 11.13 sub-items (Nivel 1 al 19 y Cubierta)
for (let i = 1; i <= 19; i++) {
  const code = `11.13.${i.toString().padStart(2, '0')}`;
  TECHNICAL_DICTIONARY[code] = {
    code,
    name: `Nivel ${i}`,
    level: 'Subactividad - Unidad de Trazabilidad',
    definition: `Se controlan individualmente todos los muros portantes y elementos estructurales verticales correspondientes al Nivel ${i} del proyecto Sonora Montana.`,
    scope: `Comprende la trazabilidad total del Nivel ${i}: identificación de cada muro, plano, geometría, acero, embebidos, formaleta, concreto, inspección y evidencia.`,
    responsibles: {
      reception: 'Residente y responsables de almacén/suministro.',
      inspection: 'Residente, profesional estructural, calidad y topógrafo.',
      execution: 'Armadores, formaleteros, oficiales, ayudantes y personal especializado.',
    },
    materials: [
      'Acero de refuerzo específico de Nivel ' + i,
      'Concreto fluido estructural',
      'Formaleta industrializada',
      'Elementos embebidos y cajas',
      'Separadores y desmoldante',
    ],
    operations: [
      'Identificación del nivel y de cada muro en plano.',
      'Replanteo topográfico de ejes y comprobación de espesores.',
      'Armado y fijación del refuerzo con traslapes reglamentarios.',
      'Instalación y protección de ductos y cajas embebidas.',
      'Montaje de formaleta, alineación y aplome con tensores.',
      'Inspección previa y liberación formal para concreto.',
      'Vaciado de concreto, vibrado y muestreo de cilindros.',
      'Curado y desencofrado con registro de edad.',
      'Inspección visual posterior y registro fotográfico.',
    ],
    terminationCriterion: `Nivel ${i} completamente fundido, desencofrado, sin irregularidades y liberado en protocolo oficial.`,
    associatedControl: 'Aplome, espesor de muro, resistencia a compresión y recubrimiento de armadura.',
    evidence: [
      `Protocolo de liberación de acero Nivel ${i}`,
      `Protocolo de liberación de encofrado Nivel ${i}`,
      `Informe de resistencia de cilindros Nivel ${i}`,
      `Registro fotográfico de ambas caras de los muros del Nivel ${i}`,
    ],
  };
}

TECHNICAL_DICTIONARY['11.13.20'] = {
  code: '11.13.20',
  name: 'Cubierta / nivel técnico',
  level: 'Subactividad - Unidad de Trazabilidad',
  definition:
    'Se controlan individualmente los elementos verticales estructurales correspondientes a la cubierta o nivel técnico, según los documentos del proyecto.',
  scope: 'Muros y apoyos verticales sobre cubierta de remate y caseta de máquinas.',
  responsibles: {
    reception: 'Residente y responsables de almacén.',
    inspection: 'Residente, profesional estructural, calidad y topógrafo.',
    execution: 'Armadores, formaleteros, oficiales y personal de concreto.',
  },
  materials: ['Acero de refuerzo', 'Concreto estructural', 'Formaleta', 'Embebidos'],
  operations: [
    'Identificación de muros de nivel técnico en plano.',
    'Replanteo topográfico.',
    'Armado y colocación de acero.',
    'Encofrado, alineación y plomada.',
    'Inspección preconcreto y liberación.',
    'Vaciado, curado y desencofrado.',
    'Inspección final y registro fotográfico.',
  ],
  terminationCriterion: 'Elementos verticales de cubierta concluidos y liberados.',
};

// Merge all specialized qualitative dictionary modules
Object.assign(
  TECHNICAL_DICTIONARY,
  DICTIONARY_PART_1,
  DICTIONARY_PART_2,
  DICTIONARY_PART_3,
  DICTIONARY_PART_4,
  DICTIONARY_PART_5,
  DICTIONARY_PART_6,
  DICTIONARY_PART_7,
  DICTIONARY_PART_8
);

/**
 * Returns complete qualitative dictionary entry for a code or derives it seamlessly from its parent system.
 * Guaranteed to provide fully diligenced technical sheet, regulations, and criteria.
 */
export function getTechnicalDictionaryEntry(code: string): TechnicalDictionaryEntry {
  let entry: TechnicalDictionaryEntry;

  if (code === 'F1' || code === '1.0') {
    entry = {
      ...TECHNICAL_DICTIONARY['01'],
      code: '1.0',
      name: '1.0 PRELIMINARES',
      level: 'Sistema',
    };
  } else if (code === 'F0' || code === '0.0') {
    entry = {
      ...TECHNICAL_DICTIONARY['00'],
      code: '0.0',
      name: '0.0 GESTIÓN INTEGRAL',
      level: 'Sistema Transversal',
    };
  } else if (code === 'F2' || code === '2.0') {
    entry = {
      code: '2.0',
      name: '2.0 SUB-ESTRUCTURA',
      level: 'Macro-Fase',
      definition: 'Cimentación profunda, zanjas, vigas de amarre, redes enterradas y adecuación del soporte para arranque estructural.',
      scope: 'Ejecución secuencial de excavaciones, pilas tipo caisson, descabezado, vigas de amarre y preparación del terreno.',
      responsibles: {
        reception: 'Almacenista y residente de geotecnia.',
        inspection: 'Ingeniero de suelos, calculista e interventoría.',
        execution: 'Cuadrillas de excavación, armadores y cuadrilla de vaciado.',
      },
      materials: ['Concreto estructural', 'Acero de refuerzo', 'Anillos prefabricados de concreto', 'Tuberías sanitarias'],
      operations: [
        'Localización y replanteo de pozos y zanjas de cimentación',
        'Excavación manual protegida por anillos de concreto',
        'Armado e instalación de canastas de refuerzo estructural',
        'Vaciado de concreto mediante tubería Tremie',
        'Descabezado controlado a cota de arranque',
        'Fundición de vigas de conexión y amarre',
      ],
      terminationCriterion: 'Cimentación y subestructura fundidas, ensayadas y liberadas con protocolos de calidad.',
      associatedControl: 'Capacidad portante de estrato, verticalidad de fustes y resistencia del concreto a compresión.',
      evidence: ['Registros de excavación y estratigrafía', 'Ensayos de compresión de cilindros'],
    };
  } else if (code === 'F3' || code === '3.0') {
    entry = {
      code: '3.0',
      name: '3.0 SUPER-ESTRUCTURA',
      level: 'Macro-Fase',
      definition: 'Estructura portante industrializada de muros y losas macizas de concreto reforzado (DMO) del Nivel 1 al 19 y cubierta.',
      scope: 'Ciclo constructivo industrializado diario de muros portantes, losas de entrepiso, escaleras y remates de cubierta.',
      responsibles: {
        reception: 'Residente estructural y almacén.',
        inspection: 'Interventoría técnica, calidad y topógrafo.',
        execution: 'Cuadrillas de armadores, formaleteros, instaladores y concreteros.',
      },
      materials: ['Concreto fluido autocompactante/estructural', 'Mallas electrosoldadas y varillas figuradas', 'Formaleta de aluminio modular', 'Embebidos'],
      operations: [
        'Trazado topográfico de arranque de muros por nivel',
        'Armado de refuerzo vertical, horizontal y zonas de confinamiento',
        'Instalación de redes eléctricas e hidrosanitarias embebidas',
        'Encofrado modular industrializado de muros y losas',
        'Vaciado, vibrado continuo y curado acelerado',
        'Desencofrado a edad temprana y reapuntalamiento técnico',
      ],
      terminationCriterion: 'Nivel estructural completado con resistencia liberada, plomadas conformes y acta de recibo.',
      associatedControl: 'Plomada y espesor de muros, resistencia del concreto y continuidad de ductos embebidos.',
      evidence: ['Protocolo de liberación por piso', 'Curvas de madurez y resistencia del concreto'],
    };
  } else if (code === 'F4' || code === '4.0') {
    entry = {
      code: '4.0',
      name: '4.0 CIERRE Y ENTREGA',
      level: 'Macro-Fase',
      definition: 'Controles finales, inspecciones reglamentarias, levantamiento As-Built y entrega de la estructura terminada.',
      scope: 'Pruebas de servicio, cierre de no conformidades, dossier técnico de calidad y emisión de la Certificación Técnica de Ocupación.',
      responsibles: {
        reception: 'Gerencia técnica de proyecto.',
        inspection: 'Supervisor técnico independiente (Ley 1796) e interventoría.',
        execution: 'Dirección de obra y contratistas.',
      },
      materials: ['Expediente técnico de calidad', 'Planos As-Built digitalizados y físicos'],
      operations: [
        'Inspección final de la totalidad de elementos estructurales',
        'Atención y liquidación del listado de detalles pendientes (punch list)',
        'Consolidación del dossier de ensayos y certificados de materiales',
        'Emisión de planos As-Built finales',
        'Expedición de la Certificación Técnica de Ocupación',
      ],
      terminationCriterion: 'Estructura formalmente recibida por interventoría y apta para ocupación y acabados.',
      associatedControl: 'Cumplimiento integral del Reglamento Colombiano de Construcción Sismo Resistente NSR.',
      evidence: ['Certificación Técnica de Ocupación oficial', 'Acta final de recibo de estructura'],
    };
  } else if (TECHNICAL_DICTIONARY[code]) {
    entry = { ...TECHNICAL_DICTIONARY[code] };
  } else {
    // Derive from parent system and use exact name from DATA if available
    const node = DATA[code];
    const parts = code.split('.');
    const parentCode = parts[0];
    const parentEntry = TECHNICAL_DICTIONARY[parentCode] || TECHNICAL_DICTIONARY['00'];
    const nodeName = node ? node.name : `Actividad ${code}`;
    const levelName =
      node?.depth === 0 || node?.depth === 1
        ? 'Sistema'
        : node?.depth === 2
        ? 'Subactividad'
        : node?.depth === 3
        ? 'Operación'
        : parts.length >= 3
        ? 'Operación'
        : 'Subactividad';

    entry = {
      code,
      name: nodeName,
      level: levelName,
      definition: `Operación constructiva y de control técnico correspondiente a ${nodeName}, integrante del sistema ${parentEntry.name}.`,
      scope: `Ejecución física, aseguramiento de tolerancias de diseño, inspección multidisciplinaria y registro documental conforme a planos y especificaciones vigentes.`,
      responsibles: parentEntry.responsibles || {
        reception: 'Almacenista y encargado de suministros.',
        inspection: 'Residente técnico, inspector de calidad y topógrafo.',
        execution: 'Cuadrilla especializada y personal operativo calificado.',
      },
      materials: parentEntry.materials || [
        'Materiales estructurales certificados',
        'Herramientas menores',
        'Elementos de seguridad SST',
      ],
      operations: [
        `Verificación preliminar de planos técnicos y condiciones de seguridad del frente de trabajo para ${nodeName}.`,
        'Comprobación de disponibilidad de insumos, materiales certificados y equipos calibrados.',
        'Ejecución física de los trabajos siguiendo la secuencia constructiva aprobada y las tolerancias de plano.',
        'Control geométrico, verificación de alineaciones, verticalidad y cotas de rasante.',
        'Inspección formal, diligenciamiento del protocolo de liberación y registro fotográfico.',
      ],
      terminationCriterion:
        'Partida ejecutada conforme a especificaciones, inspeccionada con tolerancias aprobadas y protocolo de liberación debidamente firmado (Ejecutar ≠ terminar).',
      associatedControl:
        parentEntry.associatedControl || 'Inspección de calidad, control topográfico y ensayos reglamentarios.',
      evidence: ['Protocolo de liberación técnica firmado', 'Registro fotográfico fechado de la actividad'],
      exclusions: parentEntry.exclusions,
    };
  }

  // Ensure normative and criteria are fully diligenced for all nodes
  const normCrit = getNodeNormativaAndCriteria(code, entry.name);
  entry.normativa = {
    tecnica: entry.normativa?.tecnica || normCrit.normativa.tecnica,
    sst: entry.normativa?.sst || normCrit.normativa.sst,
    ambiental: entry.normativa?.ambiental || normCrit.normativa.ambiental,
  };
  entry.criterios = {
    aceptacion: entry.criterios?.aceptacion || normCrit.criterios.aceptacion,
    tolerancias: entry.criterios?.tolerancias || normCrit.criterios.tolerancias,
    rechazo: entry.criterios?.rechazo || normCrit.criterios.rechazo,
    seguridad: entry.criterios?.seguridad || normCrit.criterios.seguridad,
  };

  return entry;
}
