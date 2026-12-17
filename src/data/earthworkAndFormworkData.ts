/**
 * APPPAL ESTRUCTURAL - TORRE 1 MONTAÑA
 * Metrados Canónicos de Excavación, Movimiento de Tierras y Formaleta de Vaciado
 * Datos técnicos integrados con los 4 Frentes de Trabajo (F1 a F4)
 * CERO OMISIONES · FIDELIDAD TOTAL DE UNIDADES Y METRADOS
 */

// 1. DATOS DE EXCAVACIÓN Y MOVIMIENTO DE TIERRAS
export interface ExcavacionItem {
  id: string;
  actividad: string;
  frente: 'Frente 1 (Ejes 1-9)' | 'Frente 2 (Ejes 10-17)' | 'Frente 3 (Ejes 18-25)' | 'Frente 4 (Ejes 26-34)' | 'General Obra';
  ejes: string;
  tipoMaterial: string;
  volumenBancoM3: number;
  factorEsponjamiento: number;
  volumenSueltoM3: number;
  equipoPrincipal: string;
  rendimientoCuadrilla: string;
  duracionEstimadaDias: number;
  destinoMaterial: 'Botadero Oficial' | 'Reutilización Relleno' | 'Acopio Temporal' | 'Acopio Temporal / Botadero';
  viajesVolqueta15M3: number;
  observaciones: string;
}

export const EXCAVACION_ITEMS: ExcavacionItem[] = [
  {
    id: 'EXC-01',
    actividad: 'Descapote y retiro de capa vegetal (e = 0.25 m)',
    frente: 'General Obra',
    ejes: 'Ejes 1 a 34 (Perímetro Completo)',
    tipoMaterial: 'Suelo orgánico superficial y cobertura vegetal',
    volumenBancoM3: 462.50,
    factorEsponjamiento: 1.25,
    volumenSueltoM3: 578.13,
    equipoPrincipal: 'Bulldozer D6 / Retroexcavadora CAT 320',
    rendimientoCuadrilla: '180 m³/día',
    duracionEstimadaDias: 4,
    destinoMaterial: 'Botadero Oficial',
    viajesVolqueta15M3: 39,
    observaciones: 'Retiro preliminar antes del replanteo general de ejes y plataformas de trabajo.'
  },
  {
    id: 'EXC-02',
    actividad: 'Excavación manual de Pilas Profundas (10 Pilas a 22 m)',
    frente: 'Frente 1 (Ejes 1-9)',
    ejes: 'Ejes 1 al 9 (Pilas P-01 a P-10)',
    tipoMaterial: 'Limo arcilloso duro con gravas aisladas y anillado de concreto',
    volumenBancoM3: 244.60,
    factorEsponjamiento: 1.25,
    volumenSueltoM3: 305.75,
    equipoPrincipal: 'Winche eléctrico trípode + excavación manual de pozo',
    rendimientoCuadrilla: '2.5 m³/día por cuadrilla (3 operarios)',
    duracionEstimadaDias: 18,
    destinoMaterial: 'Botadero Oficial',
    viajesVolqueta15M3: 21,
    observaciones: 'Excavación por anillos sucesivos de 1.0 m de altura con monitoreo continuo de gases.'
  },
  {
    id: 'EXC-03',
    actividad: 'Excavación manual de Pilas Profundas (10 Pilas a 22 m)',
    frente: 'Frente 2 (Ejes 10-17)',
    ejes: 'Ejes 10 al 17 (Pilas P-11 a P-20)',
    tipoMaterial: 'Limo arcilloso duro con nivel freático controlado',
    volumenBancoM3: 244.60,
    factorEsponjamiento: 1.25,
    volumenSueltoM3: 305.75,
    equipoPrincipal: 'Winche eléctrico + bombas sumergibles de achique 2HP',
    rendimientoCuadrilla: '2.5 m³/día por cuadrilla (3 operarios)',
    duracionEstimadaDias: 18,
    destinoMaterial: 'Botadero Oficial',
    viajesVolqueta15M3: 21,
    observaciones: 'Coordinación con pozo central de bombeo para abatimiento de nivel freático.'
  },
  {
    id: 'EXC-04',
    actividad: 'Excavación manual de Pilas Profundas (10 Pilas a 22 m)',
    frente: 'Frente 3 (Ejes 18-25)',
    ejes: 'Ejes 18 al 25 (Pilas P-21 a P-30)',
    tipoMaterial: 'Limo arenoso compacto de alta capacidad portante',
    volumenBancoM3: 244.60,
    factorEsponjamiento: 1.25,
    volumenSueltoM3: 305.75,
    equipoPrincipal: 'Winche eléctrico trípode + cubo de extracción de 80L',
    rendimientoCuadrilla: '2.5 m³/día por cuadrilla (3 operarios)',
    duracionEstimadaDias: 18,
    destinoMaterial: 'Botadero Oficial',
    viajesVolqueta15M3: 21,
    observaciones: 'Liberación de fondo de excavación por Ingeniero Geotecnista.'
  },
  {
    id: 'EXC-05',
    actividad: 'Excavación manual de Pilas Profundas (10 Pilas a 22 m)',
    frente: 'Frente 4 (Ejes 26-34)',
    ejes: 'Ejes 26 al 34 (Pilas P-31 a P-40)',
    tipoMaterial: 'Formación aluvial densa con cantos rodados',
    volumenBancoM3: 244.60,
    factorEsponjamiento: 1.25,
    volumenSueltoM3: 305.75,
    equipoPrincipal: 'Winche eléctrico + martillo neumático demoledor',
    rendimientoCuadrilla: '2.2 m³/día por cuadrilla (3 operarios)',
    duracionEstimadaDias: 20,
    destinoMaterial: 'Botadero Oficial',
    viajesVolqueta15M3: 21,
    observaciones: 'Frente extremo colindante con talud occidental; anillado reforzado.'
  },
  {
    id: 'EXC-06',
    actividad: 'Zanjas y excavación para Vigas de Cimentación VF',
    frente: 'Frente 1 (Ejes 1-9)',
    ejes: 'Ejes 1 al 9 (Vigas VF-1 a VF-9)',
    tipoMaterial: 'Limo arcilloso semiduro',
    volumenBancoM3: 94.60,
    factorEsponjamiento: 1.25,
    volumenSueltoM3: 118.25,
    equipoPrincipal: 'Miniretroexcavadora Bobcat + perfilado manual',
    rendimientoCuadrilla: '15 m³/día',
    duracionEstimadaDias: 7,
    destinoMaterial: 'Acopio Temporal / Botadero',
    viajesVolqueta15M3: 8,
    observaciones: 'Zanja de 0.80 m de ancho x 1.20 m de profundidad promedio.'
  },
  {
    id: 'EXC-07',
    actividad: 'Zanjas y excavación para Vigas de Cimentación VF',
    frente: 'Frente 2 (Ejes 10-17)',
    ejes: 'Ejes 10 al 17 (Vigas VF-10 a VF-17)',
    tipoMaterial: 'Limo arcilloso semiduro',
    volumenBancoM3: 94.60,
    factorEsponjamiento: 1.25,
    volumenSueltoM3: 118.25,
    equipoPrincipal: 'Miniretroexcavadora Bobcat + perfilado manual',
    rendimientoCuadrilla: '15 m³/día',
    duracionEstimadaDias: 7,
    destinoMaterial: 'Acopio Temporal / Botadero',
    viajesVolqueta15M3: 8,
    observaciones: 'Solado de limpieza de 5 cm inmediatamente posterior al perfilado.'
  },
  {
    id: 'EXC-08',
    actividad: 'Zanjas y excavación para Vigas de Cimentación VF',
    frente: 'Frente 3 (Ejes 18-25)',
    ejes: 'Ejes 18 al 25 (Vigas VF-18 a VF-25)',
    tipoMaterial: 'Limo arcilloso semiduro',
    volumenBancoM3: 94.60,
    factorEsponjamiento: 1.25,
    volumenSueltoM3: 118.25,
    equipoPrincipal: 'Miniretroexcavadora Bobcat + perfilado manual',
    rendimientoCuadrilla: '15 m³/día',
    duracionEstimadaDias: 7,
    destinoMaterial: 'Acopio Temporal / Botadero',
    viajesVolqueta15M3: 8,
    observaciones: 'Perfilado fino de taludes de zanja antes de colocar polietileno de protección.'
  },
  {
    id: 'EXC-09',
    actividad: 'Zanjas y excavación para Vigas de Cimentación VF',
    frente: 'Frente 4 (Ejes 26-34)',
    ejes: 'Ejes 26 al 34 (Vigas VF-26 a VF-34)',
    tipoMaterial: 'Limo arcilloso semiduro',
    volumenBancoM3: 94.62,
    factorEsponjamiento: 1.25,
    volumenSueltoM3: 118.28,
    equipoPrincipal: 'Miniretroexcavadora Bobcat + perfilado manual',
    rendimientoCuadrilla: '15 m³/día',
    duracionEstimadaDias: 7,
    destinoMaterial: 'Acopio Temporal / Botadero',
    viajesVolqueta15M3: 8,
    observaciones: 'Conexión con vigas de amarre y contrapiso diafragma.'
  },
  {
    id: 'EXC-10',
    actividad: 'Relleno compactado con material seleccionado (Capa e=0.20 m)',
    frente: 'General Obra',
    ejes: 'Espacios entre vigas VF y contrapiso',
    tipoMaterial: 'Recebo B-200 / Suelo granular compactable',
    volumenBancoM3: 285.60,
    factorEsponjamiento: 1.15,
    volumenSueltoM3: 328.44,
    equipoPrincipal: 'Rana compactadora / Rodillo vibratorio tándem 1.5 Ton',
    rendimientoCuadrilla: '35 m³/día',
    duracionEstimadaDias: 9,
    destinoMaterial: 'Reutilización Relleno',
    viajesVolqueta15M3: 0,
    observaciones: 'Compactación al 95% del Proctor Modificado con ensayos de densidad in-situ (Cono de arena).'
  }
];

export const TOTALES_EXCAVACION = {
  volumenBancoTotalM3: 1819.32,
  volumenSueltoTotalM3: 2274.15,
  viajesTotalesVolqueta: 152,
  pilasTotalM3: 978.40,
  vigasZanjasM3: 378.42,
  descapoteM3: 462.50,
  rellenoCompactadoM3: 285.60
};

// 2. DATOS DE FORMALETA Y ENCOFRADOS DE VACIADO
export interface FormaletaItem {
  id: string;
  elemento: string;
  frente: string;
  tipoEncofrado: string;
  areaContactoPisoM2: number;
  totalPisos: number;
  areaContactoTotalM2: number;
  tiempoDesencofradoHoras: number;
  resistenciaDesencofradoMPa: number;
  consumoDesmoldanteGalPorPiso: number;
  accesoriosPorPiso: { tipo: string; cantidad: number; unidad: string }[];
  rendimientoEncofradoM2Dia: number;
  cuadrillaTipo: string;
  rotacionJuegosEnObra: string;
}

export const FORMALETA_ITEMS: FormaletaItem[] = [
  {
    id: 'FORM-01',
    elemento: 'Muros Estructurales M1 a M15 (Doble Cara)',
    frente: 'Frentes 1, 2, 3 y 4 (Torre Completa)',
    tipoEncofrado: 'Sistema Industrializado Tipo Túnel / Outinord modular de aluminio extruido de alta resistencia',
    areaContactoPisoM2: 1300.00,
    totalPisos: 19,
    areaContactoTotalM2: 24700.00,
    tiempoDesencofradoHoras: 14,
    resistenciaDesencofradoMPa: 8.5,
    consumoDesmoldanteGalPorPiso: 65.0, // 0.05 gal/m²
    accesoriosPorPiso: [
      { tipo: 'Corbatas cónicas de muro con tubo PVC', cantidad: 380, unidad: 'und' },
      { tipo: 'Pasadores y cuñas de fijación rápida', cantidad: 1200, unidad: 'und' },
      { tipo: 'Alineadores metálicos de escuadra', cantidad: 48, unidad: 'und' },
      { tipo: 'Puntales telescópicos de aplome', cantidad: 96, unidad: 'und' }
    ],
    rendimientoEncofradoM2Dia: 185.70, // 7 días ciclo de planta
    cuadrillaTipo: '1 Maestro de Formaleta + 4 Oficiales Encofradores + 6 Ayudantes',
    rotacionJuegosEnObra: '1 juego completo + 1/4 juego de compensación para muros de culata'
  },
  {
    id: 'FORM-02',
    elemento: 'Losas Macizas de Entrepiso (Cielorraso y Fondos)',
    frente: 'Frentes 1, 2, 3 y 4 (Torre Completa)',
    tipoEncofrado: 'Paneles de losa modulares de aluminio con sistema de desencofrado rápido Drop-Head',
    areaContactoPisoM2: 591.00,
    totalPisos: 19,
    areaContactoTotalM2: 11229.00,
    tiempoDesencofradoHoras: 36,
    resistenciaDesencofradoMPa: 14.0,
    consumoDesmoldanteGalPorPiso: 29.5, // 0.05 gal/m²
    accesoriosPorPiso: [
      { tipo: 'Cabezales de desencofrado rápido (Drop-Head)', cantidad: 145, unidad: 'und' },
      { tipo: 'Puntales metálicos telescópicos de carga', cantidad: 290, unidad: 'und' },
      { tipo: 'Vigas maestras de aluminio de soporte', cantidad: 72, unidad: 'und' },
      { tipo: 'Guardacantos y topes perimetrales de borde', cantidad: 38, unidad: 'und' }
    ],
    rendimientoEncofradoM2Dia: 84.42,
    cuadrillaTipo: '2 Oficiales de losa + 4 Ayudantes especializados',
    rotacionJuegosEnObra: '1 juego en planta + 2 niveles de reapuntalamiento de seguridad (reshoring)'
  },
  {
    id: 'FORM-03',
    elemento: 'Nudos Monolíticos y Zonas de Confinamiento f\'c 42 MPa',
    frente: 'Frentes 1 y 4 (Extremos sísmicos)',
    tipoEncofrado: 'Moldes especiales rigidizados con diafragmas de estanqueidad para concreto de alta resistencia',
    areaContactoPisoM2: 85.00,
    totalPisos: 19,
    areaContactoTotalM2: 1615.00,
    tiempoDesencofradoHoras: 24,
    resistenciaDesencofradoMPa: 18.0,
    consumoDesmoldanteGalPorPiso: 4.25,
    accesoriosPorPiso: [
      { tipo: 'Banquillos de sello hermético de mortero', cantidad: 18, unidad: 'und' },
      { tipo: 'Tornillos micrométricos de alineación', cantidad: 32, unidad: 'und' },
      { tipo: 'Cintas de neopreno expansivas antisalida de lechada', cantidad: 45, unidad: 'm' }
    ],
    rendimientoEncofradoM2Dia: 25.00,
    cuadrillaTipo: '1 Oficial de precisión + 1 Ayudante',
    rotacionJuegosEnObra: 'Juego permanente dedicado por nivel'
  },
  {
    id: 'FORM-04',
    elemento: 'Escaleras de Emergencia ESC-1 (Huellas, Contrahuellas y Descansos)',
    frente: 'Frente 2 y Frente 3 (Núcleo Central)',
    tipoEncofrado: 'Encofrado monobloque metálico basculante con peldañeado integrado',
    areaContactoPisoM2: 42.00,
    totalPisos: 19,
    areaContactoTotalM2: 798.00,
    tiempoDesencofradoHoras: 18,
    resistenciaDesencofradoMPa: 12.0,
    consumoDesmoldanteGalPorPiso: 2.1,
    accesoriosPorPiso: [
      { tipo: 'Tensores de tracción de zanca', cantidad: 8, unidad: 'und' },
      { tipo: 'Puntales dobles para mesetas y descansos', cantidad: 16, unidad: 'und' }
    ],
    rendimientoEncofradoM2Dia: 14.00,
    cuadrillaTipo: '1 Oficial estructurador + 2 Ayudantes',
    rotacionJuegosEnObra: '1 juego completo que asciende rítmicamente cada 7 días'
  },
  {
    id: 'FORM-05',
    elemento: 'Vigas de Cimentación y Amarre VF (Subestructura)',
    frente: 'Frentes 1 a 4 (Cota de Desplante)',
    tipoEncofrado: 'Testeros metálicos modulares y tableros marinos fenólicos de 18 mm',
    areaContactoPisoM2: 980.00,
    totalPisos: 1,
    areaContactoTotalM2: 980.00,
    tiempoDesencofradoHoras: 24,
    resistenciaDesencofradoMPa: 10.0,
    consumoDesmoldanteGalPorPiso: 49.0,
    accesoriosPorPiso: [
      { tipo: 'Estacas y tornapuntas de madera inmunizada', cantidad: 220, unidad: 'und' },
      { tipo: 'Corbatas tensoras de alambre #8 con cuñas', cantidad: 310, unidad: 'und' }
    ],
    rendimientoEncofradoM2Dia: 70.00,
    cuadrillaTipo: '2 Oficiales + 3 Ayudantes de cimentación',
    rotacionJuegosEnObra: '1 juego de subestructura rotado en 4 frentes'
  }
];

export const TOTALES_FORMALETA = {
  areaContactoTotalEdificioM2: 39322.00,
  areaPorPisoTipoM2: 2018.00,
  consumoTotalDesmoldanteGal: 1966.10,
  rotacionCicloDias: 7,
  ritmoVaciadoM2Dia: 288.28
};

// 3. PARÁMETROS DE PLANTAS DE PROCESAMIENTO EN OBRA
export interface ProcessingPlantConfig {
  id: string;
  nombre: string;
  ubicacionObra: string;
  capacidadNominal: string;
  capacidadEfectiva: string;
  equiposPrincipales: { equipo: string; modelo: string; capacidad: string; estado: string }[];
  personalRequerido: { cargo: string; cantidad: number; funciones: string }[];
  normasOperativas: string[];
  protocolosSeguridad: string[];
  buffersYContingencias: string;
  flujoOperativoPasoAPaso: { paso: number; accion: string; responsable: string; tiempoPromedio: string }[];
}

export const PLANTAS_PROCESAMIENTO_DATA: ProcessingPlantConfig[] = [
  {
    id: 'PLANTA-ACERO-BENDING',
    nombre: 'Patio de Figuración y Armado de Acero (Bending Yard)',
    ubicacionObra: 'Costado Nor-Oriental del lote (Frente a eje 1) con acceso directo a vía de descargue',
    capacidadNominal: '8.0 Toneladas / Día de acero figurado',
    capacidadEfectiva: '5.5 Toneladas / Día en régimen continuo para torre',
    equiposPrincipales: [
      { equipo: 'Cizalla Eléctrica Rotativa Industrial', modelo: 'SIMA CEL-45', capacidad: 'Corte simultáneo hasta varillas #10 (1-1/4")', estado: 'Operativo Certificado' },
      { equipo: 'Dobladora Mecánica Digital Programable', modelo: 'SIMA DEL-36', capacidad: 'Doblado de ángulos a 90° y 135° con mandril reglamentario NSR-10', estado: 'Operativo Certificado' },
      { equipo: 'Mesa de Modulado y Corte de Mallas', modelo: 'Especial Obra 6.0m x 2.4m', capacidad: 'Corte longitudinal y transversal de paneles D-106 / D-84', estado: 'Operativo' },
      { equipo: 'Polipasto de Izaje Auxiliar', modelo: 'Yale 2.0 Ton', capacidad: 'Manipulación interna de paquetes de barras de 12 metros', estado: 'Inspeccionado' }
    ],
    personalRequerido: [
      { cargo: 'Maestro Especialista de Figuración', cantidad: 1, funciones: 'Lectura de planillas de despiece, control de longitudes de traslapo y ganchos' },
      { cargo: 'Oficiales Fierreros Operadores', cantidad: 3, funciones: 'Operación de cizalla y dobladora, amarre de canastas y estribos confinados' },
      { cargo: 'Ayudantes de Patio y Estiba', cantidad: 4, funciones: 'Clasificación por diámetro (#3 a #10), marcado con tarjeta plástica y estiba sobre durmientes' }
    ],
    normasOperativas: [
      'NSR-10 Capítulo C.7 y C.21: Diámetros de doblado mínimos obligatorios para acero sismorresistente',
      'Despiece optimizado por software para mantener el desperdicio real de barra por debajo del 3.5%',
      'Almacenamiento elevado a mínimo 15 cm del terreno natural sobre polines de madera para evitar contacto con agua o barro'
    ],
    protocolosSeguridad: [
      'Uso obligatorio de guantes de carnaza de caña larga, gafas de protección balística y protección auditiva',
      'Línea de demarcación perimetral y parada de emergencia de corte en pedal doble',
      'Área exclusiva para maniobra de izaje con la Torre Grúa delimitada y señalizada'
    ],
    buffersYContingencias: 'Stock mínimo de seguridad equivalente a 2 pisos tipo armados (aprox. 44 Toneladas de acero) en patio para mitigar posibles demoras de transporte desde planta siderúrgica.',
    flujoOperativoPasoAPaso: [
      { paso: 1, accion: 'Recepción y pesaje de camión mula con paquetes de 12m', responsable: 'Almacenista de Obra', tiempoPromedio: '45 min/camión' },
      { paso: 2, accion: 'Descarga con Torre Grúa y colocación en racks clasificados por calibre', responsable: 'Operador Grúa + Ayudantes', tiempoPromedio: '30 min' },
      { paso: 3, accion: 'Corte programado según planilla técnica del frente activo', responsable: 'Oficial Operador Cizalla', tiempoPromedio: '3.0 Ton / jornada' },
      { paso: 4, accion: 'Doblado de ganchos sísmicos a 135° y figuras normalizadas', responsable: 'Oficial Doblador', tiempoPromedio: '2.5 Ton / jornada' },
      { paso: 5, accion: 'Pre-armado de canastas de vigas VF o paquetes de muros por frente', responsable: 'Fierreros Especialistas', tiempoPromedio: '1 piso cada 3 días' },
      { paso: 6, accion: 'Izaje en paquetes identificados con tag de color al nivel en ejecución', responsable: 'Aparejador Rigger certificado', tiempoPromedio: '20 min / paquete' }
    ]
  },
  {
    id: 'PLANTA-CONCRETO-BOMBEO',
    nombre: 'Estación Central de Bombeo y Control de Concreto en Obra',
    ubicacionObra: 'Costado Sur (Junto al eje 17) con batea de lavado ecológico y shaft vertical montante',
    capacidadNominal: '60 m³ / hora nominal de bombeo hidráulico',
    capacidadEfectiva: '35 m³ / hora efectiva para vaciado de muros y losas en pisos superiores (piso 15 al 19)',
    equiposPrincipales: [
      { equipo: 'Bomba Estacionaria de Concreto de Alta Presión', modelo: 'Putzmeister BSA 1409 D', capacidad: 'Presión de bombeo hasta 106 bar en concreto / Caudal 60 m³/h', estado: 'Operativo Certificado' },
      { equipo: 'Tubería Vertical Montante de Bombeo', modelo: 'Acero Sch 80 de 5" (125 mm)', capacidad: 'Columna ascendente de 65 metros con abrazaderas de impacto en cada losa', estado: 'Inspeccionada con ultrasonido' },
      { equipo: 'Pluma Distribuidora Giratoria Hidráulica', modelo: 'Spider 12m de radio', capacidad: 'Distribución 360° en la losa de entrepiso sin mangueras pesadas', estado: 'Operativo' },
      { equipo: 'Vibradores de Inmersión Eléctricos de Alta Frecuencia', modelo: 'Wacker Neuson IRFU 57', capacidad: '3 unidades de aguja de 57 mm para compactación en formaleta túnel', estado: 'Operativos' }
    ],
    personalRequerido: [
      { cargo: 'Operador Certificado de Bomba de Concreto', cantidad: 1, funciones: 'Control de presiones de línea, lubricación con lechada inicial y limpieza final con bola esponja' },
      { cargo: 'Inspector QA/QC de Ensayos de Concreto', cantidad: 1, funciones: 'Toma de asentamiento en cono de Abrams, temperatura y moldeo de 4 probetas por mixer' },
      { cargo: 'Oficial Concretero en Punta de Manguera', cantidad: 2, funciones: 'Guía de la pluma distribuidora, control de velocidad de vaciado y capas de 50 cm' },
      { cargo: 'Vibradores Calificados', cantidad: 3, funciones: 'Vibrado vertical sin tocar la formaleta ni las tuberías embebidas de redes MEP' }
    ],
    normasOperativas: [
      'NSR-10 Capítulo C.5: Verificación estricta de tiempo de descarga (máximo 90 minutos desde salida de planta)',
      'Slump exigido en tolva: 8.0" ± 1.0" con aditivo superplastificante de policarboxilato',
      'Lavado ecológico obligatorio en batea de sedimentación y neutralización de pH con recirculación de aguas grises'
    ],
    protocolosSeguridad: [
      'Prohibido ubicarse en la línea de descarga del tubo de bombeo durante la purga inicial',
      'Cables de seguridad tipo guaya antichicotazo en todas las uniones de codos y mangueras flexibles',
      'Uso obligatorio de botas de caucho de seguridad con puntera de acero, trajes impermeables y careta contra salpicaduras'
    ],
    buffersYContingencias: 'En caso de atascamiento en tubería: activación inmediata de inversión de flujo en bomba (reversa de émbolos), desacople en válvula de purga en piso 6 y limpieza con agua presurizada a 150 bar. Mixer de reserva con retardante químico en espera.',
    flujoOperativoPasoAPaso: [
      { paso: 1, accion: 'Llegada del mixer premezclado de 8 m³ y entrega del tiquete de remesa', responsable: 'Inspector de Calidad QA/QC', tiempoPromedio: '5 min' },
      { paso: 2, accion: 'Toma de cono de Abrams (slump), temperatura y muestreo de cilindros', responsable: 'Técnico Laboratorista', tiempoPromedio: '8 min' },
      { paso: 3, accion: 'Lubricación previa de tubería vertical con 2 sacos de pasta cementicia', responsable: 'Operador de Bomba', tiempoPromedio: '10 min' },
      { paso: 4, accion: 'Vaciado continuo en capas alternadas para equilibrar empujes hidrostáticos', responsable: 'Cuadrilla de Vaciado', tiempoPromedio: '15 min/mixer' },
      { paso: 5, accion: 'Nivelación láser de losa de entrepiso y texturizado antideslizante', responsable: 'Oficiales Llaveros', tiempoPromedio: '20 min/frente' },
      { paso: 6, accion: 'Limpieza de tubería vertical mediante bola de caucho y aire presurizado', responsable: 'Operador Bomba + Auxiliar', tiempoPromedio: '25 min post-vaciado' }
    ]
  }
];
