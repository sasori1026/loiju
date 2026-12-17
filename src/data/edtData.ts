import { EdtNode, MacroPhase } from '../types';

export const PHASES: Record<string, MacroPhase> = {
  F0: {
    code: 'F0',
    name: '0.0 GESTIÓN',
    subtitle: 'Gestión integral, planeación, control y cierre',
    kind: 'macro',
    children: ['0.1', '0.2', '0.3', '0.4', '0.5'],
  },
  F1: {
    code: 'F1',
    name: '1.0 PRELIMINARES',
    subtitle: 'Demolición, movimiento de tierras, recalces y habilitación',
    kind: 'macro',
    children: ['1.1', '1.2', '1.3', '1.4', '1.5'],
  },
  F2: {
    code: 'F2',
    name: '2.0 SUB-ESTRUCTURA',
    subtitle: 'Pilas (Caissons), vigas de amarre e instalaciones y losa de contrapiso',
    kind: 'macro',
    children: ['2.1', '2.2', '2.3'],
  },
  F3: {
    code: 'F3',
    name: '3.0 SUPER-ESTRUCTURA',
    subtitle: 'Muros de carga DMO, losas de entrepiso, escaleras y cuartos técnicos',
    kind: 'macro',
    children: ['3.1', '3.2', '3.3', '3.4'],
  },
};

export const MACRO_CHILDREN: Record<string, string[]> = {
  '00': ['F0', 'F1', 'F2', 'F3'],
  F0: ['0.1', '0.2', '0.3', '0.4', '0.5'],
  F1: ['1.1', '1.2', '1.3', '1.4', '1.5'],
  F2: ['2.1', '2.2', '2.3'],
  F3: ['3.1', '3.2', '3.3', '3.4'],
};

export const CHILDREN: Record<string, string[]> = {
  // Nivel 0 (Proyecto Global)
  '00': ['F0', 'F1', 'F2', 'F3'],

  // Nivel 1 (Sistemas / Macro-Fases en Fila 2)
  'F0': ['0.1', '0.2', '0.3', '0.4', '0.5'],
  'F1': ['1.1', '1.2', '1.3', '1.4', '1.5'],
  'F2': ['2.1', '2.2', '2.3'],
  'F3': ['3.1', '3.2', '3.3', '3.4'],

  // --------------------------------------------------------------------------
  // 0.0 GESTIÓN
  // --------------------------------------------------------------------------
  '0.1': ['0.1.1', '0.1.2', '0.1.3'],
  '0.1.1': ['0.1.1.1', '0.1.1.2'],
  '0.1.2': ['0.1.2.1', '0.1.2.2'],
  '0.1.3': ['0.1.3.1', '0.1.3.2'],

  '0.2': ['0.2.1', '0.2.2', '0.2.3'],
  '0.2.1': ['0.2.1.1', '0.2.1.2'],
  '0.2.2': ['0.2.2.1', '0.2.2.2'],
  '0.2.3': ['0.2.3.1', '0.2.3.2'],

  '0.3': ['0.3.1', '0.3.2', '0.3.3'],
  '0.3.1': ['0.3.1.1', '0.3.1.2'],
  '0.3.2': ['0.3.2.1', '0.3.2.2'],
  '0.3.3': ['0.3.3.1', '0.3.3.2'],

  '0.4': ['0.4.1', '0.4.2', '0.4.3'],
  '0.4.1': ['0.4.1.1', '0.4.1.2'],
  '0.4.2': ['0.4.2.1', '0.4.2.2'],
  '0.4.3': ['0.4.3.1', '0.4.3.2'],

  '0.5': ['0.5.1', '0.5.2', '0.5.3'],
  '0.5.1': ['0.5.1.1', '0.5.1.2'],
  '0.5.2': ['0.5.2.1', '0.5.2.2'],
  '0.5.3': ['0.5.3.1', '0.5.3.2'],

  // --------------------------------------------------------------------------
  // 1.0 PRELIMINARES
  // --------------------------------------------------------------------------
  '1.1': ['1.1.1', '1.1.2', '1.1.3'],
  '1.1.1': ['1.1.1.1', '1.1.1.2', '1.1.1.3'],
  '1.1.2': ['1.1.2.1', '1.1.2.2'],
  '1.1.3': ['1.1.3.1', '1.1.3.2'],

  '1.2': ['1.2.1', '1.2.2', '1.2.3'],
  '1.2.1': ['1.2.1.1', '1.2.1.2'],
  '1.2.2': ['1.2.2.1', '1.2.2.2'],
  '1.2.3': ['1.2.3.1', '1.2.3.2'],

  '1.3': ['1.3.1', '1.3.2', '1.3.3'],
  '1.3.1': ['1.3.1.1', '1.3.1.2'],
  '1.3.2': ['1.3.2.1', '1.3.2.2'],
  '1.3.3': ['1.3.3.1', '1.3.3.2'],

  '1.4': ['1.4.1', '1.4.2', '1.4.3'],
  '1.4.1': ['1.4.1.1', '1.4.1.2'],
  '1.4.2': ['1.4.2.1', '1.4.2.2'],
  '1.4.3': ['1.4.3.1', '1.4.3.2'],

  '1.5': ['1.5.1', '1.5.2', '1.5.3'],
  '1.5.1': ['1.5.1.1', '1.5.1.2'],
  '1.5.2': ['1.5.2.1', '1.5.2.2'],
  '1.5.3': ['1.5.3.1', '1.5.3.2'],

  // --------------------------------------------------------------------------
  // 2.0 SUB-ESTRUCTURA
  // (2.1 Pilas -> 2.2 Vigas de amarre e instalaciones -> 2.3 Losa de contrapiso)
  // --------------------------------------------------------------------------
  '2.1': ['2.1.1', '2.1.2', '2.1.3', '2.1.4'],
  '2.1.1': ['2.1.1.1', '2.1.1.2'],
  '2.1.2': ['2.1.2.1', '2.1.2.2', '2.1.2.3', '2.1.2.4'],
  '2.1.3': ['2.1.3.1', '2.1.3.2', '2.1.3.3'],
  '2.1.4': ['2.1.4.1', '2.1.4.2', '2.1.4.3'],

  '2.2': ['2.2.1', '2.2.2', '2.2.3', '2.2.4', '2.2.5'],
  '2.2.1': ['2.2.1.1', '2.2.1.2'],
  '2.2.2': ['2.2.2.1', '2.2.2.2'],
  '2.2.3': ['2.2.3.1', '2.2.3.2'],
  '2.2.4': ['2.2.4.1', '2.2.4.2', '2.2.4.3'],
  '2.2.5': ['2.2.5.1', '2.2.5.2', '2.2.5.3'],

  '2.3': ['2.3.1', '2.3.2', '2.3.3', '2.3.4', '2.3.5'],
  '2.3.1': ['2.3.1.1', '2.3.1.2'],
  '2.3.2': ['2.3.2.1', '2.3.2.2', '2.3.2.3'],
  '2.3.3': ['2.3.3.1', '2.3.3.2', '2.3.3.3'],
  '2.3.4': ['2.3.4.1', '2.3.4.2', '2.3.4.3'],
  '2.3.5': ['2.3.5.1', '2.3.5.2', '2.3.5.3'],

  // --------------------------------------------------------------------------
  // 3.0 SUPER-ESTRUCTURA
  // (3.1 Muros de carga -> 3.2 Losas de entrepiso -> 3.3 Escaleras -> 3.4 Cuartos técnicos)
  // --------------------------------------------------------------------------
  '3.1': ['3.1.1', '3.1.2', '3.1.3', '3.1.4', '3.1.5', '3.1.6', '3.1.7'],
  '3.1.1': ['3.1.1.1', '3.1.1.2', '3.1.1.3'],
  '3.1.2': ['3.1.2.1', '3.1.2.2', '3.1.2.3', '3.1.2.4'],
  '3.1.3': ['3.1.3.1', '3.1.3.2', '3.1.3.3', '3.1.3.4'],
  '3.1.4': ['3.1.4.1', '3.1.4.2', '3.1.4.3', '3.1.4.4'],
  '3.1.5': ['3.1.5.1', '3.1.5.2', '3.1.5.3'],
  '3.1.6': ['3.1.6.1', '3.1.6.2', '3.1.6.3', '3.1.6.4'],
  '3.1.7': ['3.1.7.1', '3.1.7.2', '3.1.7.3', '3.1.7.4'],

  '3.2': ['3.2.1', '3.2.2', '3.2.3'],
  '3.2.1': ['3.2.1.1', '3.2.1.2', '3.2.1.3', '3.2.1.4'],
  '3.2.2': ['3.2.2.1', '3.2.2.2', '3.2.2.3', '3.2.2.4'],
  '3.2.2.1': ['3.2.2.1.1', '3.2.2.1.2'],
  '3.2.2.2': ['3.2.2.2.1', '3.2.2.2.2'],
  '3.2.2.3': ['3.2.2.3.1', '3.2.2.3.2'],
  '3.2.2.4': ['3.2.2.4.1', '3.2.2.4.2'],
  '3.2.3': ['3.2.3.1', '3.2.3.2', '3.2.3.3', '3.2.3.4'],

  '3.3': ['3.3.1', '3.3.2', '3.3.3', '3.3.4'],
  '3.3.1': ['3.3.1.1', '3.3.1.2'],
  '3.3.2': ['3.3.2.1', '3.3.2.2'],
  '3.3.3': ['3.3.3.1', '3.3.3.2'],
  '3.3.4': ['3.3.4.1', '3.3.4.2', '3.3.4.3'],

  '3.4': ['3.4.1', '3.4.2', '3.4.3'],
  '3.4.1': ['3.4.1.1', '3.4.1.2'],
  '3.4.2': ['3.4.2.1', '3.4.2.2'],
  '3.4.3': ['3.4.3.1', '3.4.3.2'],
};

export const PARENT_MAP: Record<string, string> = {};
Object.entries(CHILDREN).forEach(([p, cs]) => {
  cs.forEach((c) => {
    PARENT_MAP[c] = p;
  });
});

export const DATA: Record<string, EdtNode> = {
  // Nivel 0
  '00': { code: '00', name: 'TORRE SONORA MONTAÑA – ETAPA 1', depth: 0 },

  // Nivel 1 (Sistemas / 4 Columnas Principales en Fila 2)
  'F0': { code: 'F0', name: '0.0 GESTIÓN', depth: 1 },
  'F1': { code: 'F1', name: '1.0 PRELIMINARES', depth: 1 },
  'F2': { code: 'F2', name: '2.0 SUB-ESTRUCTURA', depth: 1 },
  'F3': { code: 'F3', name: '3.0 SUPER-ESTRUCTURA', depth: 1 },

  // --------------------------------------------------------------------------
  // 0.0 GESTIÓN
  // --------------------------------------------------------------------------
  '0.1': { code: '0.1', name: 'Planeación', depth: 2 },
  '0.1.1': { code: '0.1.1', name: 'Licencias y coordinación técnica', depth: 3 },
  '0.1.1.1': { code: '0.1.1.1', name: 'Tramitación y verificación de licencias', depth: 4 },
  '0.1.1.2': { code: '0.1.1.2', name: 'Coordinación técnica e interferencias', depth: 4 },
  '0.1.2': { code: '0.1.2', name: 'Plan de aseguramiento de calidad (PAC)', depth: 3 },
  '0.1.2.1': { code: '0.1.2.1', name: 'Fichas técnicas y protocolos de calidad', depth: 4 },
  '0.1.2.2': { code: '0.1.2.2', name: 'Plan de inspección y ensayos (PIE NSR-10)', depth: 4 },
  '0.1.3': { code: '0.1.3', name: 'Cronograma maestro y programación', depth: 3 },
  '0.1.3.1': { code: '0.1.3.1', name: 'Ruta crítica y ciclos diarios de ciclo', depth: 4 },
  '0.1.3.2': { code: '0.1.3.2', name: 'Planificación de cuadrillas y rendimientos', depth: 4 },

  '0.2': { code: '0.2', name: 'Preparación', depth: 2 },
  '0.2.1': { code: '0.2.1', name: 'Contratación y conformación de cuadrillas', depth: 3 },
  '0.2.1.1': { code: '0.2.1.1', name: 'Selección de personal calificado', depth: 4 },
  '0.2.1.2': { code: '0.2.1.2', name: 'Inducción técnica en sistema industrializado', depth: 4 },
  '0.2.2': { code: '0.2.2', name: 'Suministro de formaleta industrializada', depth: 3 },
  '0.2.2.1': { code: '0.2.2.1', name: 'Modulación y despacho de paneles', depth: 4 },
  '0.2.2.2': { code: '0.2.2.2', name: 'Certificación de grúa, bombas y vibradores', depth: 4 },
  '0.2.3': { code: '0.2.3', name: 'Logística de acopios y patio de maniobras', depth: 3 },
  '0.2.3.1': { code: '0.2.3.1', name: 'Patios de corte, figuración y desmoldante', depth: 4 },
  '0.2.3.2': { code: '0.2.3.2', name: 'Abastecimiento de concreto premezclado', depth: 4 },

  '0.3': { code: '0.3', name: 'Control', depth: 2 },
  '0.3.1': { code: '0.3.1', name: 'Control de materiales y ensayos', depth: 3 },
  '0.3.1.1': { code: '0.3.1.1', name: 'Probetas de concreto y rotura a 7, 14 y 28 días', depth: 4 },
  '0.3.1.2': { code: '0.3.1.2', name: 'Certificados de tracción del acero', depth: 4 },
  '0.3.2': { code: '0.3.2', name: 'Control topográfico y verticalidad', depth: 3 },
  '0.3.2.1': { code: '0.3.2.1', name: 'Verificación de plomos, ejes y espesores', depth: 4 },
  '0.3.2.2': { code: '0.3.2.2', name: 'Registro de tolerancias en bitácora', depth: 4 },
  '0.3.3': { code: '0.3.3', name: 'Protocolos de liberación técnica', depth: 3 },
  '0.3.3.1': { code: '0.3.3.1', name: 'Checklist previa al vaciado', depth: 4 },
  '0.3.3.2': { code: '0.3.3.2', name: 'Firma formal de autorización con interventoría', depth: 4 },

  '0.4': { code: '0.4', name: 'Ejecución', depth: 2 },
  '0.4.1': { code: '0.4.1', name: 'Seguridad y Salud en el Trabajo (SST)', depth: 3 },
  '0.4.1.1': { code: '0.4.1.1', name: 'Permisos de trabajo en alturas e izajes', depth: 4 },
  '0.4.1.2': { code: '0.4.1.2', name: 'Líneas de vida, barandas y EPP certificado', depth: 4 },
  '0.4.2': { code: '0.4.2', name: 'Plan de Manejo Ambiental (PMA)', depth: 3 },
  '0.4.2.1': { code: '0.4.2.1', name: 'Clasificación y disposición de RCD', depth: 4 },
  '0.4.2.2': { code: '0.4.2.2', name: 'Lavado de mixer y trampas de sedimentos', depth: 4 },
  '0.4.3': { code: '0.4.3', name: 'Coordinación diaria de ciclo industrial', depth: 3 },
  '0.4.3.1': { code: '0.4.3.1', name: 'Secuencia diaria desencofrado-armado-vaciado', depth: 4 },
  '0.4.3.2': { code: '0.4.3.2', name: 'Sincronización de redes embebidas', depth: 4 },

  '0.5': { code: '0.5', name: 'Cierre', depth: 2 },
  '0.5.1': { code: '0.5.1', name: 'Levantamiento As-Built y planos récord', depth: 3 },
  '0.5.1.1': { code: '0.5.1.1', name: 'Verificación geométrica final de torre', depth: 4 },
  '0.5.1.2': { code: '0.5.1.2', name: 'Actualización de planos As-Built', depth: 4 },
  '0.5.2': { code: '0.5.2', name: 'Dossier de calidad y punch list', depth: 3 },
  '0.5.2.1': { code: '0.5.2.1', name: 'Consolidación de ensayos de resistencia', depth: 4 },
  '0.5.2.2': { code: '0.5.2.2', name: 'Liquidación de detalles y observaciones', depth: 4 },
  '0.5.3': { code: '0.5.3', name: 'Certificación técnica y entrega final', depth: 3 },
  '0.5.3.1': { code: '0.5.3.1', name: 'Certificación Técnica de Ocupación', depth: 4 },
  '0.5.3.2': { code: '0.5.3.2', name: 'Acta de recibo formal de la estructura', depth: 4 },

  // --------------------------------------------------------------------------
  // 1.0 PRELIMINARES
  // --------------------------------------------------------------------------
  '1.1': { code: '1.1', name: 'Demolición', depth: 2 },
  '1.1.1': { code: '1.1.1', name: 'Cerramiento provisional perimetral', depth: 3 },
  '1.1.1.1': { code: '1.1.1.1', name: 'Replanteo de cerramiento perimetral', depth: 4 },
  '1.1.1.2': { code: '1.1.1.2', name: 'Instalación de postes, paneles y polisombra', depth: 4 },
  '1.1.1.3': { code: '1.1.1.3', name: 'Mantenimiento y conservación perimetral', depth: 4 },
  '1.1.2': { code: '1.1.2', name: 'Descapote y retiro de capa vegetal', depth: 3 },
  '1.1.2.1': { code: '1.1.2.1', name: 'Descapote mecánico de suelo orgánico', depth: 4 },
  '1.1.2.2': { code: '1.1.2.2', name: 'Acopio y retiro a botadero autorizado', depth: 4 },
  '1.1.3': { code: '1.1.3', name: 'Demoliciones y desmontes previos', depth: 3 },
  '1.1.3.1': { code: '1.1.3.1', name: 'Demolición mecánica de pavimentos y estructuras', depth: 4 },
  '1.1.3.2': { code: '1.1.3.2', name: 'Clasificación, cargue y evacuación de escombros', depth: 4 },

  '1.2': { code: '1.2', name: 'Mov. de tierras', depth: 2 },
  '1.2.1': { code: '1.2.1', name: 'Excavación masiva de plataformas', depth: 3 },
  '1.2.1.1': { code: '1.2.1.1', name: 'Excavación mecánica a cota de subrasante', depth: 4 },
  '1.2.1.2': { code: '1.2.1.2', name: 'Perfilado manual de fondo y taludes', depth: 4 },
  '1.2.2': { code: '1.2.2', name: 'Transporte y disposición de sobrantes', depth: 3 },
  '1.2.2.1': { code: '1.2.2.1', name: 'Cargue de volquetas con maquinaria', depth: 4 },
  '1.2.2.2': { code: '1.2.2.2', name: 'Control de manifiestos y botadero oficial', depth: 4 },
  '1.2.3': { code: '1.2.3', name: 'Manejo de aguas y escorrentías', depth: 3 },
  '1.2.3.1': { code: '1.2.3.1', name: 'Zanjas de coronación y cunetas de desagüe', depth: 4 },
  '1.2.3.2': { code: '1.2.3.2', name: 'Pozos de bombeo y evacuación de lluvias', depth: 4 },

  '1.3': { code: '1.3', name: 'Recalce', depth: 2 },
  '1.3.1': { code: '1.3.1', name: 'Estabilización de taludes y bermas', depth: 3 },
  '1.3.1.1': { code: '1.3.1.1', name: 'Perfilado manual de cara de talud', depth: 4 },
  '1.3.1.2': { code: '1.3.1.2', name: 'Colocación de polietileno / geotextil protector', depth: 4 },
  '1.3.2': { code: '1.3.2', name: 'Malla electrosoldada y mortero de protección', depth: 3 },
  '1.3.2.1': { code: '1.3.2.1', name: 'Anclaje de malla electrosoldada con varillas', depth: 4 },
  '1.3.2.2': { code: '1.3.2.2', name: 'Aplicación de mortero lanzado de protección', depth: 4 },
  '1.3.3': { code: '1.3.3', name: 'Monitoreo de estabilidad y linderos', depth: 3 },
  '1.3.3.1': { code: '1.3.3.1', name: 'Instalación de testigos en edificaciones vecinas', depth: 4 },
  '1.3.3.2': { code: '1.3.3.2', name: 'Lecturas topográficas periódicas', depth: 4 },

  '1.4': { code: '1.4', name: 'Pre-operativos', depth: 2 },
  '1.4.1': { code: '1.4.1', name: 'Red de control topográfico y mojones BM', depth: 3 },
  '1.4.1.1': { code: '1.4.1.1', name: 'Amarre a coordenadas y cota BM oficial', depth: 4 },
  '1.4.1.2': { code: '1.4.1.2', name: 'Materialización de mojones fijos de concreto', depth: 4 },
  '1.4.2': { code: '1.4.2', name: 'Replanteo general y localización de ejes', depth: 3 },
  '1.4.2.1': { code: '1.4.2.1', name: 'Trazado de ejes maestros y paramentos', depth: 4 },
  '1.4.2.2': { code: '1.4.2.2', name: 'Colocación de caballetes y plomadas fijas', depth: 4 },
  '1.4.3': { code: '1.4.3', name: 'Accesos vehiculares y peatonales', depth: 3 },
  '1.4.3.1': { code: '1.4.3.1', name: 'Conformación de vía afirmada para mixer', depth: 4 },
  '1.4.3.2': { code: '1.4.3.2', name: 'Senderos peatonales seguros y pasarelas', depth: 4 },

  '1.5': { code: '1.5', name: 'Instalaciones provisionales', depth: 2 },
  '1.5.1': { code: '1.5.1', name: 'Campamento, oficinas y servicios higiénicos', depth: 3 },
  '1.5.1.1': { code: '1.5.1.1', name: 'Montaje modular de oficinas e interventoría', depth: 4 },
  '1.5.1.2': { code: '1.5.1.2', name: 'Vestieres, comedor y baterías sanitarias', depth: 4 },
  '1.5.2': { code: '1.5.2', name: 'Redes provisionales de agua y energía', depth: 3 },
  '1.5.2.1': { code: '1.5.2.1', name: 'Acometida hidráulica y tanques de almacenamiento', depth: 4 },
  '1.5.2.2': { code: '1.5.2.2', name: 'Tableros eléctricos con disyuntores de seguridad', depth: 4 },
  '1.5.3': { code: '1.5.3', name: 'Patios de acopio de acero y formaleta', depth: 3 },
  '1.5.3.1': { code: '1.5.3.1', name: 'Bancadas de corte, figuración y estibas de acero', depth: 4 },
  '1.5.3.2': { code: '1.5.3.2', name: 'Patio de limpieza, mantenimiento y desmoldante', depth: 4 },

  // --------------------------------------------------------------------------
  // 2.0 SUB-ESTRUCTURA
  // --------------------------------------------------------------------------
  '2.1': { code: '2.1', name: 'Pilas (Caissons)', depth: 2 },
  '2.1.1': { code: '2.1.1', name: 'Replanteo y localización', depth: 3 },
  '2.1.1.1': { code: '2.1.1.1', name: 'Localización topográfica del centro de fuste y ejes', depth: 4 },
  '2.1.1.2': { code: '2.1.1.2', name: 'Verificación de plomo y cota de inicio del brocal guía', depth: 4 },
  '2.1.2': { code: '2.1.2', name: 'Excavación de fuste y anillado', depth: 3 },
  '2.1.2.1': { code: '2.1.2.1', name: 'Excavación manual a tramos sucesivos (1.0 m a 1.5 m)', depth: 4 },
  '2.1.2.2': { code: '2.1.2.2', name: 'Acarreo interno y botada de tierra a botadero autorizado', depth: 4 },
  '2.1.2.3': { code: '2.1.2.3', name: 'Instalación de anillos (acero, formaleta, vaciado y desencofrado al día siguiente)', depth: 4 },
  '2.1.2.4': { code: '2.1.2.4', name: 'Ensanche de campana en estrato competente de apoyo', depth: 4 },
  '2.1.3': { code: '2.1.3', name: 'Armado y colocación de acero jaula', depth: 3 },
  '2.1.3.1': { code: '2.1.3.1', name: 'Armado de la jaula de refuerzo longitudinal y zunchos', depth: 4 },
  '2.1.3.2': { code: '2.1.3.2', name: 'Izaje y colocación de la canastilla en el fuste', depth: 4 },
  '2.1.3.3': { code: '2.1.3.3', name: 'Verificación de verticalidad, centrado y separadores de recubrimiento', depth: 4 },
  '2.1.4': { code: '2.1.4', name: 'Vaciado de concreto mediante tubo Tremie', depth: 3 },
  '2.1.4.1': { code: '2.1.4.1', name: 'Instalación de tubería Tremie y tolva hasta el fondo', depth: 4 },
  '2.1.4.2': { code: '2.1.4.2', name: 'Vaciado continuo de concreto fluido sumergido (slump 8"-9")', depth: 4 },
  '2.1.4.3': { code: '2.1.4.3', name: 'Retiro progresivo de tubos y control de sobre-vaciado para saneo', depth: 4 },

  '2.2': { code: '2.2', name: 'Vigas de amarre e instalaciones', depth: 2 },
  '2.2.1': { code: '2.2.1', name: 'Demolición de primer anillo de pilas para conexión', depth: 3 },
  '2.2.1.1': { code: '2.2.1.1', name: 'Demolición y descabezado del primer anillo de pilas', depth: 4 },
  '2.2.1.2': { code: '2.2.1.2', name: 'Saneo y adecuación de arranques de acero para conexión', depth: 4 },
  '2.2.2': { code: '2.2.2', name: 'Excavación de zanjas y solado de fondo', depth: 3 },
  '2.2.2.1': { code: '2.2.2.1', name: 'Excavación mecánica y refine manual a fondo de zanjas', depth: 4 },
  '2.2.2.2': { code: '2.2.2.2', name: 'Vaciado de solado de limpieza en concreto pobre e=5 cm', depth: 4 },
  '2.2.3': { code: '2.2.3', name: 'Instalaciones de cajas de inspección y pases de servicios', depth: 3 },
  '2.2.3.1': { code: '2.2.3.1', name: 'Pases estructurales y tendido de redes sanitarias enterradas', depth: 4 },
  '2.2.3.2': { code: '2.2.3.2', name: 'Construcción de cajas de inspección hidrosanitarias con marco y tapa', depth: 4 },
  '2.2.4': { code: '2.2.4', name: 'Acero de vigas de amarre y anclaje de arranques de muros', depth: 3 },
  '2.2.4.1': { code: '2.2.4.1', name: 'Armado de refuerzo longitudinal y estribos cerrados a 135°', depth: 4 },
  '2.2.4.2': { code: '2.2.4.2', name: 'Anclaje y fijación de arranques de acero para muros (embebidos en viga)', depth: 4 },
  '2.2.4.3': { code: '2.2.4.3', name: 'Colocación de separadores plásticos y verificación de recubrimiento', depth: 4 },
  '2.2.5': { code: '2.2.5', name: 'Formaleta lateral, vaciado de concreto y curado', depth: 3 },
  '2.2.5.1': { code: '2.2.5.1', name: 'Montaje de testeros laterales de formaleta y apuntalamiento', depth: 4 },
  '2.2.5.2': { code: '2.2.5.2', name: 'Vaciado de concreto estructural con preservación de arranques de muros', depth: 4 },
  '2.2.5.3': { code: '2.2.5.3', name: 'Vibrado sistemático, desencofrado lateral y curado continuo', depth: 4 },

  '2.3': { code: '2.3', name: 'Losa de contrapiso', depth: 2 },
  '2.3.1': { code: '2.3.1', name: 'Relleno granular y compactación por capas', depth: 3 },
  '2.3.1.1': { code: '2.3.1.1', name: 'Extendido de material granular clasificado en capas de 15 cm', depth: 4 },
  '2.3.1.2': { code: '2.3.1.2', name: 'Compactación mecánica al 95% del Proctor Modificado', depth: 4 },
  '2.3.2': { code: '2.3.2', name: 'Subbase rasada, barrera de vapor y pases de redes', depth: 3 },
  '2.3.2.1': { code: '2.3.2.1', name: 'Rasado y nivelación de la subbase granular', depth: 4 },
  '2.3.2.2': { code: '2.3.2.2', name: 'Tendido de polietileno de alta densidad (barrera de vapor)', depth: 4 },
  '2.3.2.3': { code: '2.3.2.3', name: 'Verificación y sellado de salidas de tubería pasantes', depth: 4 },
  '2.3.3': { code: '2.3.3', name: 'Encofrado perimetral y testeros de contrapiso', depth: 3 },
  '2.3.3.1': { code: '2.3.3.1', name: 'Replanteo topográfico de niveles y cotas de vaciado', depth: 4 },
  '2.3.3.2': { code: '2.3.3.2', name: 'Montaje y alineación de testeros perimetrales (madera/metálicos)', depth: 4 },
  '2.3.3.3': { code: '2.3.3.3', name: 'Fijación de estacas, apuntalamiento lateral y sellado inferior', depth: 4 },
  '2.3.4': { code: '2.3.4', name: 'Malla electrosoldada, amarre a arranques y fajas', depth: 3 },
  '2.3.4.1': { code: '2.3.4.1', name: 'Colocación de malla electrosoldada sobre panelas y amarre a arranques de muros', depth: 4 },
  '2.3.4.2': { code: '2.3.4.2', name: 'Instalación de maestras y fajas de nivelación con nivel óptico', depth: 4 },
  '2.3.4.3': { code: '2.3.4.3', name: 'Modulación y replanteo de juntas de contracción/dilatación', depth: 4 },
  '2.3.5': { code: '2.3.5', name: 'Vaciado, reglado, afinado y curado', depth: 3 },
  '2.3.5.1': { code: '2.3.5.1', name: 'Vaciado de concreto con aditivo reductor de retracción hidráulica', depth: 4 },
  '2.3.5.2': { code: '2.3.5.2', name: 'Nivelación con regla vibratoria y afinado con helicóptero/llana mecánica', depth: 4 },
  '2.3.5.3': { code: '2.3.5.3', name: 'Aplicación de curador químico de membrana y corte de juntas con disco', depth: 4 },

  // --------------------------------------------------------------------------
  // 3.0 SUPER-ESTRUCTURA
  // --------------------------------------------------------------------------
  '3.1': { code: '3.1', name: 'Muros de carga', depth: 2 },
  '3.1.1': { code: '3.1.1', name: 'Continuación y traslape de muros', depth: 3 },
  '3.1.1.1': { code: '3.1.1.1', name: 'Replanteo topográfico de ejes e hilos de muro', depth: 4 },
  '3.1.1.2': { code: '3.1.1.2', name: 'Verificación de arranques de refuerzo vertical y longitud traslape', depth: 4 },
  '3.1.1.3': { code: '3.1.1.3', name: 'Topes guía y sellado de pie de muro', depth: 4 },
  '3.1.2': { code: '3.1.2', name: 'Armado de acero de refuerzo vertical y horizontal', depth: 3 },
  '3.1.2.1': { code: '3.1.2.1', name: 'Amarre de barras verticales con alambre negro cal. 18', depth: 4 },
  '3.1.2.2': { code: '3.1.2.2', name: 'Distribución de refuerzo horizontal con ganchos a 135°', depth: 4 },
  '3.1.2.3': { code: '3.1.2.3', name: 'Confinamiento especial en cabezas de muro y vanos', depth: 4 },
  '3.1.2.4': { code: '3.1.2.4', name: 'Separadores plásticos tipo rueda (recubrimiento min.)', depth: 4 },
  '3.1.3': { code: '3.1.3', name: 'Instalaciones eléctricas e hidrosanitarias embebidas', depth: 3 },
  '3.1.3.1': { code: '3.1.3.1', name: 'Fijación de cajas eléctricas plásticas al refuerzo', depth: 4 },
  '3.1.3.2': { code: '3.1.3.2', name: 'Enrutamiento de ductos flexibles conduit / PVC', depth: 4 },
  '3.1.3.3': { code: '3.1.3.3', name: 'Pases y tuberías hidrosanitarias en zonas húmedas', depth: 4 },
  '3.1.3.4': { code: '3.1.3.4', name: 'Tapones de protección en cajas para evitar taponamiento', depth: 4 },
  '3.1.4': { code: '3.1.4', name: 'Montaje de formaleta industrializada', depth: 3 },
  '3.1.4.1': { code: '3.1.4.1', name: 'Limpieza y aplicación homogénea de desmoldante', depth: 4 },
  '3.1.4.2': { code: '3.1.4.2', name: 'Montaje modular de paneles de aluminio/acero', depth: 4 },
  '3.1.4.3': { code: '3.1.4.3', name: 'Colocación de corbatas planas y fundas espaciadoras', depth: 4 },
  '3.1.4.4': { code: '3.1.4.4', name: 'Cierre perimetral con pasadores, pines y cuñas', depth: 4 },
  '3.1.5': { code: '3.1.5', name: 'Alineación, aplome y apuntalamiento', depth: 3 },
  '3.1.5.1': { code: '3.1.5.1', name: 'Instalación de puntales telescópicos y tornapuntas', depth: 4 },
  '3.1.5.2': { code: '3.1.5.2', name: 'Aplomado micrométrico con láser en esquinas y vanos', depth: 4 },
  '3.1.5.3': { code: '3.1.5.3', name: 'Ajuste de alineadores horizontales y verificación rigidez', depth: 4 },
  '3.1.6': { code: '3.1.6', name: 'Vaciado de concreto, consolidación y vibrado', depth: 3 },
  '3.1.6.1': { code: '3.1.6.1', name: 'Humectación previa y revisión de estanqueidad', depth: 4 },
  '3.1.6.2': { code: '3.1.6.2', name: 'Bombeo de concreto fluido (slump 8-9" / autocompactante)', depth: 4 },
  '3.1.6.3': { code: '3.1.6.3', name: 'Vaciado por capas sistemáticas de 50 cm de altura', depth: 4 },
  '3.1.6.4': { code: '3.1.6.4', name: 'Consolidación con aguja vibradora y mazo de goma', depth: 4 },
  '3.1.7': { code: '3.1.7', name: 'Desencofrado, curado y recuperación de formaleta', depth: 3 },
  '3.1.7.1': { code: '3.1.7.1', name: 'Retiro de pines, cuñas y corbatas a edad temprana (12-16 h)', depth: 4 },
  '3.1.7.2': { code: '3.1.7.2', name: 'Despegue cuidadoso de paneles sin desportillar aristas', depth: 4 },
  '3.1.7.3': { code: '3.1.7.3', name: 'Aplicación inmediata de membrana de curado base agua', depth: 4 },
  '3.1.7.4': { code: '3.1.7.4', name: 'Limpieza, raspado y lubricación para siguiente turno', depth: 4 },

  '3.2': { code: '3.2', name: 'Losas de entrepiso', depth: 2 },
  '3.2.1': { code: '3.2.1', name: 'Losa Nivel 1 (L1)', depth: 3 },
  '3.2.1.1': { code: '3.2.1.1', name: 'Encofrado, apuntalamiento y niveles L1', depth: 4 },
  '3.2.1.2': { code: '3.2.1.2', name: 'Acero de refuerzo y mallas L1', depth: 4 },
  '3.2.1.3': { code: '3.2.1.3', name: 'Embebidos y pases técnicos L1', depth: 4 },
  '3.2.1.4': { code: '3.2.1.4', name: 'Vaciado de concreto, vibrado y curado L1', depth: 4 },

  '3.2.2': { code: '3.2.2', name: 'Losa Nivel 2 (L2)', depth: 3 },
  '3.2.2.1': { code: '3.2.2.1', name: 'Encofrado L2', depth: 4 },
  '3.2.2.1.1': { code: '3.2.2.1.1', name: 'Montaje de paneles de losa, vigetas y puntales', depth: 5 },
  '3.2.2.1.2': { code: '3.2.2.1.2', name: 'Nivelación micrométrica de cotas superiores de losa', depth: 5 },
  '3.2.2.2': { code: '3.2.2.2', name: 'Ejes e hilos L2', depth: 4 },
  '3.2.2.2.1': { code: '3.2.2.2.1', name: 'Trazado topográfico de niveles, perímetros y ductos', depth: 5 },
  '3.2.2.2.2': { code: '3.2.2.2.2', name: 'Verificación de verticalidad transferida desde L1', depth: 5 },
  '3.2.2.3': { code: '3.2.2.3', name: 'Acero de vigas y losa L2', depth: 4 },
  '3.2.2.3.1': { code: '3.2.2.3.1', name: 'Armado de vigas cinta y vigas embebidas de amarre', depth: 5 },
  '3.2.2.3.2': { code: '3.2.2.3.2', name: 'Malla electrosoldada superior e inferior sobre calzas', depth: 5 },
  '3.2.2.4': { code: '3.2.2.4', name: 'Concreto L2', depth: 4 },
  '3.2.2.4.1': { code: '3.2.2.4.1', name: 'Bombeo de concreto, extendido y vibrado sistemático', depth: 5 },
  '3.2.2.4.2': { code: '3.2.2.4.2', name: 'Nivelado con regla, acabado superficial y curado', depth: 5 },

  '3.2.3': { code: '3.2.3', name: 'Losas Nivel 3 al 19 (Ciclo típico)', depth: 3 },
  '3.2.3.1': { code: '3.2.3.1', name: 'Ciclo típico de encofrado y apuntalamiento', depth: 4 },
  '3.2.3.2': { code: '3.2.3.2', name: 'Ciclo típico de acero de refuerzo y mallas', depth: 4 },
  '3.2.3.3': { code: '3.2.3.3', name: 'Ciclo típico de instalaciones embebidas y reservas', depth: 4 },
  '3.2.3.4': { code: '3.2.3.4', name: 'Ciclo típico de vaciado de concreto y curado', depth: 4 },

  '3.3': { code: '3.3', name: 'Escaleras', depth: 2 },
  '3.3.1': { code: '3.3.1', name: 'Replanteo y trazado de huellas y contrahuellas', depth: 3 },
  '3.3.1.1': { code: '3.3.1.1', name: 'Marcado de descansos y tramos inclinados en muro', depth: 4 },
  '3.3.1.2': { code: '3.3.1.2', name: 'Comprobación de pendientes y cotas reglamentarias', depth: 4 },
  '3.3.2': { code: '3.3.2', name: 'Encofrado de rampa y peldaños', depth: 3 },
  '3.3.2.1': { code: '3.3.2.1', name: 'Apuntalamiento y fondo inclinado de madera/metal', depth: 4 },
  '3.3.2.2': { code: '3.3.2.2', name: 'Montaje y fijación de testeros de contrahuella', depth: 4 },
  '3.3.3': { code: '3.3.3', name: 'Acero de refuerzo longitudinal y de peldaños', depth: 3 },
  '3.3.3.1': { code: '3.3.3.1', name: 'Barras principales y ganchos de anclaje a muro/losa', depth: 4 },
  '3.3.3.2': { code: '3.3.3.2', name: 'Armado de estribos y refuerzo de peldaños', depth: 4 },
  '3.3.4': { code: '3.3.4', name: 'Concreto, afinado, desencofrado y curado', depth: 3 },
  '3.3.4.1': { code: '3.3.4.1', name: 'Vaciado de concreto seco ascendente peldaño a peldaño', depth: 4 },
  '3.3.4.2': { code: '3.3.4.2', name: 'Afinado manual de huellas y perfilado de aristas', depth: 4 },
  '3.3.4.3': { code: '3.3.4.3', name: 'Desencofrado de testeros y curado húmedo con plástico', depth: 4 },

  '3.4': { code: '3.4', name: 'Cuartos técnicos', depth: 2 },
  '3.4.1': { code: '3.4.1', name: 'Losa de cubierta y antepechos perimetrales', depth: 3 },
  '3.4.1.1': { code: '3.4.1.1', name: 'Encofrado de losa superior con pendientes a sumideros', depth: 4 },
  '3.4.1.2': { code: '3.4.1.2', name: 'Vaciado de antepechos perimetrales de concreto reforzado', depth: 4 },
  '3.4.2': { code: '3.4.2', name: 'Cuarto de máquinas de ascensores y tanque elevado', depth: 3 },
  '3.4.2.1': { code: '3.4.2.1', name: 'Muros de concreto reforzado para cuarto electromecánico', depth: 4 },
  '3.4.2.2': { code: '3.4.2.2', name: 'Losa reforzada para bancadas de tracción de ascensor', depth: 4 },
  '3.4.3': { code: '3.4.3', name: 'Viga corona, impermeabilización y remates', depth: 3 },
  '3.4.3.1': { code: '3.4.3.1', name: 'Remates perimetrales, media caña y goteros', depth: 4 },
  '3.4.3.2': { code: '3.4.3.2', name: 'Ensayos de estanqueidad y entrega de envolvente', depth: 4 },
};

export const phaseForCode = (code: string): string => {
  if (code.startsWith('F')) return code;
  if (code === '00') return 'F0';
  if (code.startsWith('0.')) return 'F0';
  if (code.startsWith('1.')) return 'F1';
  if (code.startsWith('2.')) return 'F2';
  if (code.startsWith('3.')) return 'F3';
  return 'F0';
};

export const phaseMeta: Record<
  string,
  { color: string; bg: string; border: string; text: string; label: string }
> = {
  F0: {
    color: '#334155',
    bg: '#f8fafc',
    border: '#475569',
    text: '#0f172a',
    label: '0.0 Gestión',
  },
  F1: {
    color: '#2563eb',
    bg: '#eff6ff',
    border: '#3b82f6',
    text: '#1d4ed8',
    label: '1.0 Preliminares',
  },
  F2: {
    color: '#0f766e',
    bg: '#f0fdfa',
    border: '#14b8a6',
    text: '#0f766e',
    label: '2.0 Sub-Estructura',
  },
  F3: {
    color: '#7c3aed',
    bg: '#f5f3ff',
    border: '#8b5cf6',
    text: '#6d28d9',
    label: '3.0 Super-Estructura',
  },
};

export function baseMaterials(code: string): string[] {
  const p = code.startsWith('F') ? code : phaseForCode(code);
  const maps: Record<string, string[]> = {
    F0: [
      'Documentación técnica del proyecto y licencias',
      'Formatos oficiales de control y actas de obra',
      'Plataforma de seguimiento y trazabilidad digital',
      'Equipos de cómputo y registro fotográfico',
    ],
    F1: [
      'Postes metálicos, tela de cerramiento y polisombra',
      'Señalización industrial y equipos de protección SST',
      'Módulos prefabricados de campamento y baterías sanitarias',
      'Equipos topográficos de alta precisión (estación total / nivel óptico)',
      'Tuberías y cableado para redes provisionales',
    ],
    F2: [
      'Acero de refuerzo corrugado (barras longitudinales y zunchos)',
      'Concreto premezclado de alta resistencia con aditivo retardante',
      'Formaleta metálica circular para anillos de protección',
      'Tubería Tremie con tolva de vaciado',
      'Tubería PVC sanitaria, de ventilación y accesorios',
      'Material granular clasificado para relleno y compactación',
      'Película de polietileno de alta densidad (barrera de vapor)',
      'Malla electrosoldada para losa de contrapiso',
    ],
    F3: [
      'Acero de refuerzo corrugado grado 60 (barras y mallas electrosoldadas)',
      'Concreto premezclado fluido / autocompactante para muros DMO y losas',
      'Sistema de formaleta industrializada modulada de aluminio o acero',
      'Corbatas planas, pasadores, pines, cuñas y alineadores push-pull',
      'Desmoldante biodegradable para paneles de formaleta',
      'Separadores plásticos tipo rueda y panelas de concreto',
      'Cajas eléctricas plásticas, ductería flexible conduit y pases técnicos',
      'Membrana química de curado base agua',
    ],
  };
  return maps[p] || [];
}

export function operationTemplate(name: string): string[] {
  const n = name.toLowerCase();
  if (n.includes('replanteo') || n.includes('localización') || n.includes('trazado')) {
    return [
      'Verificar información de planos vigentes y cotas de referencia',
      'Transferir ejes y referencias topográficas al frente de obra',
      'Marcar líneas de trazado (hilos) y proteger puntos fijos de control',
      'Comprobar tolerancias geométricas y registrar en protocolo de replanteo',
    ];
  }
  if (n.includes('recepción') || n.includes('suministro')) {
    return [
      'Verificar remisión, lote y certificados de calidad del proveedor',
      'Inspeccionar condición física, apariencia y dimensiones',
      'Tomar muestras de control según plan de calidad',
      'Registrar ingreso al sistema y liberar o aislar el material',
    ];
  }
  if (n.includes('acero') || n.includes('refuerzo') || n.includes('armado') || n.includes('malla')) {
    return [
      'Seleccionar barras según despiece estructural aprobado',
      'Cortar, figurar o ensamblar canastillas y mallas con amarre doble',
      'Colocar separadores y asegurar recubrimientos mínimos especificados',
      'Inspeccionar traslapos, amarres y limpieza antes de cerrar formaleta',
    ];
  }
  if (n.includes('anillo') || n.includes('anillado')) {
    return [
      'Excavar manualmente el tramo descendente (1.0 m a 1.5 m) con acarreo y botada de tierra',
      'Instalar armadura perimetral de acero del anillo con traslape reglamentario',
      'Montar y asegurar formaleta metálica circular del anillo',
      'Vacear concreto del anillo y consolidar adecuadamente',
      'Al día siguiente: desencofrar formaleta metálica y proseguir excavación del siguiente tramo',
    ];
  }
  if (n.includes('testero') || (n.includes('encofrado') && n.includes('contrapiso'))) {
    return [
      'Replantear topográficamente las líneas de borde y cotas de vaciado del contrapiso',
      'Instalar testeros metálicos o de madera cepillada alineados a hilo y nivel',
      'Hincar estacas exteriores y colocar tensores de apuntalamiento rígido',
      'Sellar el borde inferior contra la subbase para impedir pérdidas de pasta de concreto',
    ];
  }
  if (n.includes('campana') || n.includes('ensanche')) {
    return [
      'Replantear ángulo y geometría del ensanche de campana en fondo de pila',
      'Excavar manualmente bajo supervisión geotécnica hasta estrato competente',
      'Acarrear material sobrante y efectuar limpieza exhaustiva de fondo',
      'Verificar capacidad portante admisible previa a colocación de armadura',
    ];
  }
  if (n.includes('jaula') || (n.includes('acero') && n.includes('pila'))) {
    return [
      'Armar en banco de trabajo la jaula de refuerzo longitudinal y zunchos helicoidales',
      'Colocar separadores plásticos para garantizar recubrimiento mínimo (75 mm)',
      'Izar y descender cuidadosamente la canastilla al interior del fuste excavado',
      'Verificar verticalidad, centrado respecto a ejes estructurales y nivel de coronación',
    ];
  }
  if (n.includes('tremie')) {
    return [
      'Instalar tubería Tremie hermética con tolva hasta el fondo de la excavación',
      'Verificar consistencia fluida del concreto (slump 8"-9") y colocación de tapón inicial',
      'Vacear concreto continuo manteniendo siempre la punta del tubo embebida al menos 1.5 m',
      'Desconectar tubos progresivamente y controlar nivel de sobre-vaciado para saneo',
    ];
  }
  if (n.includes('arranque') || n.includes('dovela') || n.includes('bastón')) {
    return [
      'Replantear ejes estructurales de muros sobre la canastilla de vigas de amarre',
      'Anclar bastones/dovelas con ganchos sísmicos a 90° al lecho inferior de la viga',
      'Alinear y aplomar barras verticales garantizando recubrimiento y separación entre caras',
      'Verificar longitud de desarrollo vertical para atravesar el contrapiso y permitir traslape',
      'Asegurar y rigidizar arranques con separadores para prevenir desplazamientos durante el vaciado',
    ];
  }
  if (n.includes('formaleta') || n.includes('encofrado') || n.includes('paneles')) {
    return [
      'Limpiar paneles y aplicar desmoldante de forma homogénea',
      'Montar paneles, corbatas, pines y accesorios de sujeción',
      'Alinear, aplomar y nivelar el encofrado con equipo topográfico/láser',
      'Verificar estanqueidad de juntas y rigidez del apuntalamiento',
    ];
  }
  if (n.includes('concreto') || n.includes('vaciado') || n.includes('fundición')) {
    return [
      'Acondicionar frente de vaciado (humectación y limpieza de fondo)',
      'Verificar asentamiento (slump), temperatura y hora de despacho',
      'Colocar concreto evitando segregación por capas sistemáticas',
      'Consolidar con vibrador de inmersión y martilleo externo',
      'Enrasar, nivelar y aplicar acabado superficial requerido',
    ];
  }
  if (n.includes('excavación') || n.includes('demolición') || n.includes('descapote')) {
    return [
      'Delimitar perímetro de excavación y verificar ausencia de redes activas',
      'Excavar por etapas respetando taludes de seguridad o anillos',
      'Cargar y evacuar material sobrante a zona de acopio autorizada',
      'Verificar cota de fondo y capacidad portante del estrato de apoyo',
    ];
  }
  if (n.includes('compactación') || n.includes('relleno')) {
    return [
      'Preparar y escarificar la superficie previa',
      'Extender material de relleno en capas de espesor controlado (15-20 cm)',
      'Humectar uniformemente hasta alcanzar humedad óptima',
      'Compactar mecánicamente y verificar densidad en sitio (95% Proctor)',
    ];
  }
  if (n.includes('curado')) {
    return [
      'Proteger la superficie contra pérdida rápida de humedad inicial',
      'Aplicar compuesto curador de membrana o riego continuo controlado',
      'Mantener la humedad durante el tiempo mínimo especificado por norma',
      'Registrar ciclo de curado y habilitar para desencofrado o carga',
    ];
  }
  if (n.includes('desencofrado')) {
    return [
      'Verificar edad del concreto y resistencia mínima para desencofrar',
      'Retirar accesorios y paneles de formaleta sin golpear aristas',
      'Limpiar paneles inmediatamente para su rotación al siguiente ciclo',
      'Inspeccionar estado superficial del concreto desencofrado',
    ];
  }
  if (
    n.includes('inspección') ||
    n.includes('control') ||
    n.includes('liberación') ||
    n.includes('aprobación') ||
    n.includes('ensayo')
  ) {
    return [
      'Revisar lista de chequeo y criterios de aceptación normativos NSR-10',
      'Efectuar verificación dimensional, visual y de especificaciones',
      'Registrar resultados y mediciones en protocolo oficial de calidad',
      'Firmar liberación formal o registrar hallazgo de no conformidad',
    ];
  }
  if (n.includes('limpieza') || n.includes('retiro') || n.includes('manejo') || n.includes('residuos')) {
    return [
      'Clasificar residuos en origen (escombros, reciclables, especiales)',
      'Retirar residuos y ordenar el área de trabajo',
      'Trasladar a contenedor temporal o vehículo de transporte acreditado',
      'Verificar despeje de vías de evacuación y condiciones de orden',
    ];
  }
  return [
    'Preparar el frente de trabajo, herramientas y elementos de protección',
    'Ejecutar las operaciones constructivas según procedimiento técnico',
    'Verificar tolerancias y conformidad durante la ejecución',
    'Consolidar registro y dejar el frente en condición de continuidad',
  ];
}

// Convenient alias for NODES
export const NODES = DATA;

