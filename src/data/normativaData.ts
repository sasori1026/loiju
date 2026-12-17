export interface NodeNormativa {
  tecnica: string[];
  sst: string[];
  ambiental: string[];
}

export interface NodeCriterios {
  aceptacion: string[];
  tolerancias: string[];
  rechazo: string[];
  seguridad: string[];
}

export interface NormativaCriteriaSet {
  normativa: NodeNormativa;
  criterios: NodeCriterios;
}

// System-specific normative and criteria catalog (NSR-10, NTC, ACI, RETIE, SST)
export const SYSTEM_NORMATIVA_MAP: Record<string, NormativaCriteriaSet> = {
  '00': {
    normativa: {
      tecnica: [
        'Ley 1796 de 2016 (Ley de Vivienda Segura - Inspección y Calidad Estructural)',
        'NSR-10 Título I (Supervisión Técnica Itinerante y Continua)',
        'ISO 9001:2015 (Sistemas de Gestión de Calidad en Construcción)',
        'Guía PMBOK 7ma Edición (Gestión del Alcance y EDT de Proyecto)',
      ],
      sst: [
        'Decreto 1072 de 2015 (SG-SST Sector Construcción)',
        'Resolución 0312 de 2019 (Estándares Mínimos del SG-SST)',
      ],
      ambiental: [
        'Ley 99 de 1993 (Normativa Ambiental Nacional)',
        'Resolución 0472 de 2017 (Gestión Integral de Residuos de Construcción y Demolición - RCD)',
      ],
    },
    criterios: {
      aceptacion: [
        'Aprobación de la línea base del alcance y EDT por la Gerencia y la Interventoría.',
        'Implementación activa del protocolo de control de cambios técnicos.',
        'Dossier de calidad y bitácora técnica digitalizados y firmados diariamente.',
      ],
      tolerancias: [
        'Desviación en cronograma de ruta crítica: 0 días sin justificación técnica aprobada.',
        'Cumplimiento de indicadores de calidad documental: 100% de protocolos radicados en plazo.',
      ],
      rechazo: [
        'Ejecución de actividades constructivas sin planos sellados "Aprobado para Construcción".',
        'Falta de firma de autorización previa de la Interventoría en fases críticas.',
      ],
      seguridad: [
        'Matriz de identificación de peligros y valoración de riesgos (GTC 45) socializada al 100% del personal.',
        'Plan de emergencias y brigada de obra activos y certificados.',
      ],
    },
  },
  '01': {
    normativa: {
      tecnica: [
        'Decreto 1077 de 2015 (Reglamentación de Licencias Urbanísticas y Construcción)',
        'NTC 1461 (Colores y Señales de Seguridad en Obras)',
        'Resolución 2400 de 1979 (Estatuto de Seguridad e Higiene Industrial en la Construcción)',
      ],
      sst: [
        'Resolución 2400 de 1979 (Instalaciones provisionales, campamentos y servicios higiénicos)',
        'Resolución 0312 de 2019 (Inducción obligatoria SST para ingreso a obra)',
      ],
      ambiental: [
        'Resolución 0472 de 2017 (Puntos limpios y separación en la fuente de RCD)',
        'Decreto 1076 de 2015 (Control de emisiones de polvo y ruido perimetral)',
      ],
    },
    criterios: {
      aceptacion: [
        'Cerramiento perimetral ciego y continuo instalado con altura reglamentaria mínima.',
        'Puntos de acopio temporal debidamente delimitados y señalizados.',
        'Punto de lavado de llantas para volquetas operativo en el acceso principal.',
      ],
      tolerancias: [
        'Alineación perimetral del cerramiento: ±10 mm respecto a linderos de licencia.',
        'Nivelación de plataformas de campamento: tolerancia máxima de desnivel ±15 mm.',
      ],
      rechazo: [
        'Invasión de espacio público no autorizado por la Secretaría de Movilidad.',
        'Falta de cerramiento en frentes abiertos con riesgo de caída a terceros.',
      ],
      seguridad: [
        'Cero circulación de personal o visitantes sin EPP completo (casco, botas dielectricas, chaleco reflectivo).',
        'Vías de evacuación peatonal y vehicular independientes y sin obstáculos.',
      ],
    },
  },
  '02': {
    normativa: {
      tecnica: [
        'NSR-10 Título H (Estudios Geotécnicos y Cimentaciones Profundas)',
        'NTC 4000 (Formaletas y Encofrados para Concreto Estructural)',
        'NTC 3318 (Concreto Premezclado - Producción y Transporte)',
        'NTC 2289 (Barras Corrugadas de Acero para Refuerzo Estructural)',
        'NTC 396 (Método de Ensayo para Asentamiento del Concreto - Slump)',
        'NTC 550 / 673 (Elaboración y Curado de Especímenes / Ensayo de Resistencia a Compresión)',
      ],
      sst: [
        'Resolución 0491 de 2020 (Trabajo Seguro en Espacios Confinados)',
        'Resolución 4272 de 2021 (Trabajo Seguro en Alturas y Pozos)',
      ],
      ambiental: [
        'Resolución 0472 de 2017 (Disposición de lodos y tierras de excavación)',
        'Control de nivel freático y vertimiento de aguas de bombeo a sedimentadores.',
      ],
    },
    criterios: {
      aceptacion: [
        'Validación in situ del estrato de apoyo por parte del Ingeniero Geotécnico de la obra.',
        'Monitoreo atmosférico continuo con detector multigas certificado en el pozo (O2 entre 19.5% y 23.5%, CO < 25 ppm, H2S < 10 ppm, LEL 0%).',
        'Vaciado de concreto mediante tubería Tremie para evitar la segregación por caída libre.',
      ],
      tolerancias: [
        'Desviación en la verticalidad del fuste del caisson: inferior al 1.0% de la profundidad.',
        'Desviación del centroide de la pila respecto al eje teórico de diseño: máximo 20 mm.',
        'Asentamiento de concreto fresco en cono de Abrams: ±25 mm respecto al valor de diseño.',
      ],
      rechazo: [
        'Excavación sin sostenimiento de anillos en estratos inestables o presencia de agua sin entibar.',
        'Ingreso de operarios sin arnés de rescate, trípode con malacate certificado y vigía de seguridad.',
        'Presencia de lodo o suelo suelto en el fondo del caisson antes del vaciado.',
      ],
      seguridad: [
        'Permiso de trabajo en espacios confinados diligenciado y firmado antes de cada turno.',
        'Ventilación forzada mecánica continua de aire limpio durante toda la jornada.',
      ],
    },
  },
  '03': {
    normativa: {
      tecnica: [
        'NSR-10 Título H.5 (Diseño y Construcción de Excavaciones y Estabilidad de Taludes)',
        'Manual de Interventoría de Obras Civiles y Geotecnia',
      ],
      sst: [
        'Resolución 2400 de 1979 Título IX (Excavaciones y Zanjas)',
        'Decreto 1072 de 2015 (Plan de contingencia para atrapamientos en excavación)',
      ],
      ambiental: [
        'Resolución 0472 de 2017 (Certificados de disposición final de RCD en escombreras oficiales)',
        'Cubrimiento obligatorio con lona de volquetas para transporte de material.',
      ],
    },
    criterios: {
      aceptacion: [
        'Perfilado de taludes con pendientes de reposo aprobadas en el estudio de suelos o entibados certificados.',
        'Fondo de excavación compactado y sellado inmediatamente con solado de protección.',
        'Drenajes perimetrales activos para desvío de escorrentías pluviales.',
      ],
      tolerancias: [
        'Cota de rasante en fondo de excavación: +0 mm / -20 mm respecto al nivel de solado.',
        'Sobre-excavación máxima permitida: 50 mm (debe rellenarse con concreto pobre, no con suelo).',
      ],
      rechazo: [
        'Acopio de tierras o tránsito de maquinaria pesada a menos de 1.0 metro del borde de la excavación.',
        'Presencia de grietas de tensión en la corona del talud sin tratamiento inmediato.',
      ],
      seguridad: [
        'Líneas de acceso y salida seguras (escaleras cada 7.5 m en zanjas de más de 1.2 m de profundidad).',
        'Inspección diaria del estado del talud por parte del vigía SST antes del ingreso del personal.',
      ],
    },
  },
  '04': {
    normativa: {
      tecnica: [
        'NSR-10 Título C.15 (Zapatas y Cabezales) y C.21 (Vigas de Enlace Sísmico en DMO/DES)',
        'NTC 2289 (Acero con Resistencia a la Fluencia Nominal fy = 420 MPa)',
        'NTC 4000 (Encofrados y Apuntalamiento)',
        'NTC 3318 (Requisitos de Durabilidad y Relación Agua/Cemento)',
      ],
      sst: [
        'Resolución 2400 de 1979 (Manejo de cargas y figurado de acero)',
        'Resolución 4272 de 2021 (Prevención de caídas en zanjas)',
      ],
      ambiental: [
        'Manejo de aguas de lavado de canaletas de mixer en piscinas de sedimentación autorizadas.',
      ],
    },
    criterios: {
      aceptacion: [
        'Recubrimiento libre de concreto mínimo de 75 mm contra terreno y 50 mm con solado (NSR-10 C.7.7.1).',
        'Ganchos sísmicos a 135° con extensión mínima de 6 diámetros de barra o 75 mm en estribos.',
        'Amarre y traslape alternado del refuerzo longitudinal garantizando la longitud de desarrollo C.12.',
      ],
      tolerancias: [
        'Espaciamiento entre estribos en zonas de confinamiento: ±10 mm.',
        'Posición del acero respecto a formaletas: ±5 mm.',
        'Ancho y peralte de la viga: +10 mm / -5 mm.',
      ],
      rechazo: [
        'Armaduras en contacto directo con tierra o sin separadores plásticos certificados.',
        'Presencia de óxido suelto, grasa o lodo sobre las barras de refuerzo en el momento del vaciado.',
      ],
      seguridad: [
        'Uso de capuchones plásticos de protección (setas) en todos los arranques y varillas salientes.',
        'Inspección de herramientas de vibrado eléctrico con conexión a tierra e interruptor diferencial.',
      ],
    },
  },
  '05': {
    normativa: {
      tecnica: [
        'NSR-10 Título C.7.12 (Refuerzo por Retracción y Temperatura)',
        'NTC 1925 / NTC 2310 (Mallas Soldadas de Alambre de Acero para Concreto)',
        'NTC 5245 (Geotextiles para Filtración y Separación de Capas Granulares)',
        'ACI 302.1R (Guía para Construcción de Losas de Piso de Concreto)',
      ],
      sst: ['Resolución 2400 de 1979 (Higiene y posturas ergonómicas en vaciado)'],
      ambiental: ['Control de escorrentías y uso de aditivos base acuosa ecológicos'],
    },
    criterios: {
      aceptacion: [
        'Capa granular de base compactada con proctor modificado mínimo al 95%.',
        'Geotextil no tejido y polietileno de barrera de vapor continuos con traslapes de 300 mm.',
        'Corte de juntas de dilatación/retracción a 1/3 del espesor en las primeras 12-18 horas.',
      ],
      tolerancias: [
        'Espesor de losa de contrapiso: +10 mm / -5 mm.',
        'Planitud superficial (FF / FL): desnivel máximo 5 mm en regla de 3 metros.',
      ],
      rechazo: [
        'Malla electrosoldada aplastada en el fondo del piso sin distanciadores.',
        'Vaciado de concreto sobre base granular saturada de agua o sin compactar.',
      ],
      seguridad: ['Botas de caucho con puntera dieléctrica y guantes de nitrilo para contacto con concreto fresco.'],
    },
  },
  '06': {
    normativa: {
      tecnica: [
        'NSR-10 Título C.14 (Muros de Concreto) y Título H (Empuje de Tierras)',
        'ACI 318 (Requisitos de Código Estructural para Concreto)',
        'NTC 4000 (Presión de Concreto en Formaleta Vertical)',
      ],
      sst: ['Resolución 4272 de 2021 (Trabajo en Alturas para armado y vaciado vertical)'],
      ambiental: ['Impermeabilizantes de bajo contenido de COV (Compuestos Orgánicos Volátiles)'],
    },
    criterios: {
      aceptacion: [
        'Barbacanas de drenaje colocadas con pendiente hacia el exterior y filtro de grava con geotextil.',
        'Junta de construcción con impermeabilizante o cinta waterstop continua.',
        'Vibrado sistemático por capas de 40 a 50 cm para evitar coqueras o nidos de abeja.',
      ],
      tolerancias: [
        'Desplome vertical del muro: máximo 5 mm por piso.',
        'Espesor del muro de contención: +8 mm / -5 mm.',
      ],
      rechazo: [
        'Segregación visible del concreto o vacíos profundos que expongan el acero de refuerzo.',
        'Retiro prematuro de formaletas antes de alcanzar la resistencia requerida para empuje.',
      ],
      seguridad: ['Líneas de vida horizontales certificadas en la coronación de muros de contención.'],
    },
  },
  '07': {
    normativa: {
      tecnica: [
        'NTC 1500 (Código Colombiano de Fontanería)',
        'RAS 2017 (Reglamento Técnico del Sector de Agua Potable y Saneamiento Básico)',
        'ASTM D2665 / ASTM D3034 (Tuberías y Accesorios de PVC Sanitario)',
      ],
      sst: ['Resolución 2400 de 1979 (Seguridad en zanjas e inhalación de vapores de soldadura PVC)'],
      ambiental: ['Prueba hidráulica a cero vertimientos y reciclaje de sobrantes de PVC'],
    },
    criterios: {
      aceptacion: [
        'Prueba de estanqueidad hidrostática a columna de agua durante mínimo 2 horas a cero fugas.',
        'Pendiente longitudinal mínima del 1.5% o 2.0% continua y verificada con nivel óptico.',
        'Cama de apoyo en arena de peña o gravilla compactada envolviendo el tubo hasta la clave.',
      ],
      tolerancias: [
        'Cota de rasante de tubería: ±5 mm.',
        'Pendiente: desviación máxima ±0.2% respecto a la pendiente calculada.',
      ],
      rechazo: [
        'Cualquier fuga en uniones, fisuras en accesorios o contrapendientes.',
        'Relleno de zanjas con piedras angulares o escombros que puedan perforar la tubería.',
      ],
      seguridad: ['Uso de mascarilla para vapores orgánicos al aplicar soldadura líquida PVC en zanjas.'],
    },
  },
  '08': {
    normativa: {
      tecnica: [
        'NSR-10 Título C.12 (Longitudes de Desarrollo y Empalmes de Refuerzo)',
        'NSR-10 C.21 (Requisitos de Ductilidad para Muros Estructurales DMO)',
      ],
      sst: ['Resolución 2400 de 1979 (Capuchones y protección ante empalamiento)'],
      ambiental: ['Retiro y aspirado de lechada de concreto y residuos sin vertimiento a alcantarillado'],
    },
    criterios: {
      aceptacion: [
        'Dovelas de arranque alineadas exactamente con el eje estructural de los muros de la torre.',
        'Longitud de traslape mínima normativo según diámetro especificado en cartilla de despiece.',
        'Tratamiento de la junta fría: picado y soplado del concreto para eliminar lechada superficial.',
      ],
      tolerancias: [
        'Posición de dovelas de arranque respecto al eje teórico: máximo ±6 mm.',
        'Verticalidad de las barras de traslape: dentro de plomo para encajar en formaletas.',
      ],
      rechazo: [
        'Dovelas dobladas en frío para forzarlas a entrar en el encofrado del muro superior.',
        'Longitud de anclaje inferior a la requerida por cálculo sismorresistente.',
      ],
      seguridad: ['100% de los arranques con capuchones de seguridad certificados instalados.'],
    },
  },
  '09': {
    normativa: {
      tecnica: [
        'Ley 1796 de 2016 (Supervisión Técnica Independiente)',
        'NSR-10 Capítulo I.2 (Control de Calidad de los Materiales Estructurales)',
        'ACI 311 (Guía para Inspección de Obras de Concreto)',
      ],
      sst: ['Resolución 0312 de 2019 (Auditoría de estándares SST en frentes de trabajo)'],
      ambiental: ['Resolución 0472 de 2017 (Consolidado de certificados de disposición final)'],
    },
    criterios: {
      aceptacion: [
        '100% de los cilindros de concreto ensayados a 28 días cumpliendo los criterios estadísticos de aceptación.',
        'Cartera de levantamiento topográfico de asentamientos de la cimentación aprobada por calculista.',
        'Acta oficial de liberación de subestructura suscrita por la Interventoría y Supervisión Técnica.',
      ],
      tolerancias: [
        'Asentamiento diferencial máximo entre pilas contiguas: inferior a L/500.',
        'Cota de rasante de cabezales y arranques: ±5 mm respecto al nivel de proyecto.',
      ],
      rechazo: [
        'Ensayos de resistencia que no alcancen el f\'c de diseño sin estudio patológico y prueba de carga.',
        'No conformidades geotécnicas abiertas sin concepto favorable del calculista de suelos.',
      ],
      seguridad: ['Cierre de frentes de cimentación con retiro total de equipos pesados antes de arranque de torre.'],
    },
  },
  '10': {
    normativa: {
      tecnica: [
        'ACI 117 (Especificaciones de Tolerancias para Construcciones de Concreto)',
        'NSR-10 Título C.4 (Durabilidad y Calidad de Construcción)',
        'NTC 4000 (Control Geométrico de Encofrados)',
      ],
      sst: ['Resolución 4272 de 2021 (Trabajo en Alturas para topografía en bordes de losa)'],
      ambiental: ['Gestión de tintas y pinturas de marcación base agua biodegradables'],
    },
    criterios: {
      aceptacion: [
        'Puntos de referencia y ejes trasladados verticalmente mediante estación total y plomada láser/cenital.',
        'Trazado nítido con tiralíneas indeleble marcando ambas caras de los muros estructurales.',
        'Fijación de pines o tacos guía en el concreto para garantizar el espesor del muro.',
      ],
      tolerancias: [
        'Desplome acumulado de la torre en altura: máximo 20 mm en toda la elevación del edificio.',
        'Desplome entre pisos consecutivos: máximo 5 mm.',
        'Espesor de muro replanteado: ±3 mm respecto al plano estructural.',
      ],
      rechazo: [
        'Inicio del armado de acero o formaletería sin liberación topográfica previa firmada.',
        'Descuadre en diagonales de recintos superior a 5 mm.',
      ],
      seguridad: ['Topógrafos asegurados a líneas de vida en bordes de placa o vacíos de ascensor.'],
    },
  },
  '11': {
    normativa: {
      tecnica: [
        'NSR-10 Título C.14 y C.21 (Muros Estructurales de Concreto Reforzado DMO)',
        'NTC 3318 (Concreto Fluido Autocompactante para Formaleta de Aluminio)',
        'NTC 2289 (Mallas Electrosoldadas y Barras de Acero Estructural)',
        'ACI 347 (Guía para Encofrados de Concreto)',
        'ACI 306R / 305R (Vaciado de Concreto en Clima Frío / Cálido)',
      ],
      sst: [
        'Resolución 4272 de 2021 (Trabajo en Alturas - Andamios adosados a formaleta)',
        'Resolución 2400 de 1979 (Manejo de paneles de aluminio y desmoldantes)',
      ],
      ambiental: [
        'Uso de desmoldantes ecológicos biodegradables de base vegetal sin solventes aromáticos',
        'Control acústico durante la alineación y desencofrado con martillos de goma',
      ],
    },
    criterios: {
      aceptacion: [
        'Separadores plásticos tipo rueda certificados instalados a razón de 4 por m² garantizando 20 mm de recubrimiento.',
        'Alineación y apriete hermético de corbatas, cuñas y pasadores de formaleta para evitar fugas de lechada.',
        'Curado químico inmediato tras desencofrado cubriendo el 100% de las caras con membrana de curado certificada.',
      ],
      tolerancias: [
        'Plomada de muro por nivel: inferior a 5 mm en la altura de entrepiso (2.40 m - 2.60 m).',
        'Espesor real del muro de concreto: variación máxima ±4 mm.',
        'Planitud de superficie: variación máxima de 3 mm bajo regla de 2.0 metros.',
      ],
      rechazo: [
        'Nidos de abeja o coqueras con exposición de mallas estructurales.',
        'Fisuras pasantes o desaplome que exceda las tolerancias normativas de la NSR-10.',
        'Uso de formaletas abolladas, torcidas o con restos de concreto adherido en caras de contacto.',
      ],
      seguridad: [
        'Uso de arnés de cuerpo entero conectado al cáncamo de formaleta en el armado de muros exteriores.',
        'Plataformas de vaciado perimetrales con barandas rígidas a 1.20 m y rodapié de 15 cm.',
      ],
    },
  },
  '12': {
    normativa: {
      tecnica: [
        'NSR-10 Título C.9 (Control de Deflexiones y Espesores Mínimos en Losas)',
        'NSR-10 Título C.13 (Losas Macizas Bidireccionales)',
        'ACI 347 (Diseño y Ciclo de Apuntalamiento y Reapuntalamiento)',
        'NTC 4000 (Encofrados Horizontales de Losas)',
      ],
      sst: [
        'Resolución 4272 de 2021 (Prevención de caídas en armado de losas superiores)',
        'Redes de seguridad perimetrales tipo horca o pantallas de protección vertical',
      ],
      ambiental: [
        'Control y recogida de aguas de curado y restos de madera/plásticos',
      ],
    },
    criterios: {
      aceptacion: [
        'Esquema de reapuntalamiento activo en mínimo dos niveles inferiores según cálculo de cargas de construcción.',
        'Armadura superior negativa y refuerzo por punzonamiento rígidamente fijados con silletas de soporte.',
        'Curado húmedo continuo o químico durante mínimo 7 días consecutivos.',
      ],
      tolerancias: [
        'Espesor de losa maciza: variación máxima +6 mm / -3 mm respecto a cota de diseño.',
        'Nivelación de fondo de losa: ±5 mm respecto a la cota de proyecto.',
        'Flecha instantánea de desencofrado: inferior a L/360.',
      ],
      rechazo: [
        'Retiro de puntales de carga sin autorización escrita basada en resistencia real de probetas.',
        'Fisuración por retracción plástica debida a secado prematuro sin curado inmediato.',
      ],
      seguridad: [
        'Líneas de vida retráctiles instaladas sobre el frente de losa antes del entablado.',
        'Bloqueo total de accesos inferiores durante el vaciado y colocación de concreto.',
      ],
    },
  },
  '13': {
    normativa: {
      tecnica: [
        'NSR-10 Título K.3 (Medios de Evacuación, Escaleras, Huellas y Contrahuellas)',
        'NSR-10 Título C.21 (Confinamiento Sísmico de Rampas de Escalera)',
        'NTC 4143 (Accesibilidad y Seguridad en Escaleras de Edificios)',
      ],
      sst: [
        'Resolución 2400 de 1979 (Barandas provisionales rígidas en rampas de escalera)',
        'Resolución 4272 de 2021 (Protección contra caídas en vacíos de circulación vertical)',
      ],
      ambiental: ['Optimización de formaleta metálica reutilizable sin desperdicio de madera'],
    },
    criterios: {
      aceptacion: [
        'Cumplimiento estricto de la ley de Blondel (2 Contrahuellas + 1 Huella = 64 cm ±2 cm).',
        'Contrahuella máxima de 18 cm y huella mínima de 28 cm constantes en todo el tramo.',
        'Anclaje monolítico de la armadura longitudinal superior e inferior en las losas de descanso.',
      ],
      tolerancias: [
        'Variación de altura de contrahuella entre peldaños consecutivos: máximo 3 mm.',
        'Variación total de contrahuella en todo el tramo: máximo 5 mm.',
        'Ancho libre de rampa de escalera: ±5 mm respecto al plano arquitectónico.',
      ],
      rechazo: [
        'Peldaños con alturas desiguales que generen peligro de tropiezo en evacuación.',
        'Falta de anclaje de estribos de confinamiento en descansos y apoyos.',
      ],
      seguridad: [
        'Instalación inmediata de pasamanos provisionales rígidos de doble listón apenas se desencofran los peldaños.',
        'Peldaños con textura antideslizante o bordes protegidos contra desportillamientos.',
      ],
    },
  },
  '14': {
    normativa: {
      tecnica: [
        'NSR-10 Título B (Cargas Vivas de Cubierta y Carga de Granizo)',
        'NSR-10 Título C (Concreto de Baja Permeabilidad)',
        'ASTM D5385 / ASTM C1202 (Resistencia a la Penetración de Agua)',
        'NTC 1500 (Dimensionamiento de Embudos y Bajantes de Aguas Pluviales)',
      ],
      sst: [
        'Resolución 4272 de 2021 (Líneas de vida permanentes certificadas de 5000 lb / 22.2 kN en cubierta)',
        'Uso de arnés y eslinga restrictiva en todo el perímetro sin antepecho terminado',
      ],
      ambiental: [
        'Gestión de escorrentías pluviales y protección contra vertimientos de aditivos',
      ],
    },
    criterios: {
      aceptacion: [
        'Pendientes mínimas hacia gárgolas o sifones del 1.5% al 2.0% continuas y sin contrapendientes.',
        'Prueba de estanqueidad por inundación con lámina de agua de 5 cm durante mínimo 48 horas sin filtraciones.',
        'Construcción de chaflanes (medias cañas) en todos los encuentros piso-muro perimetral.',
      ],
      tolerancias: [
        'Pendiente hacia bajantes: nunca inferior al 1.0% en ningún punto de la losa.',
        'Nivelación de gárgolas y embudos: perfectamente enrasados o 10 mm por debajo de la losa base.',
      ],
      rechazo: [
        'Cualquier empozamiento de agua estancada mayor a 5 mm tras desaguar.',
        'Humedades, manchas o goteo en la cara inferior de la losa de cubierta.',
      ],
      seguridad: [
        'Anclajes estructurales de línea de vida certificados y probados a tracción antes del uso.',
        'Barandas perimetrales de protección mientras se construyen los antepechos definitivos.',
      ],
    },
  },
  '15': {
    normativa: {
      tecnica: [
        'NTC 2769 / EN 81-20 (Normas de Seguridad para la Instalación de Ascensores)',
        'RETIE (Reglamento Técnico de Instalaciones Eléctricas - Puestas a Tierra y Alimentación)',
        'NSR-10 Título C (Cargas Vivas Dinámicas de Maquinaria y Tanques de Reserva Elevados)',
      ],
      sst: [
        'Resolución 0491 de 2020 (Tanques elevados como espacios confinados)',
        'Resolución 4272 de 2021 (Escaleras de gato con línea de vida fija vertical para acceso a techos)',
      ],
      ambiental: [
        'Aislamiento acústico y antivibratorio para evitar propagación de ruidos mecánicos a viviendas',
      ],
    },
    criterios: {
      aceptacion: [
        'Plantilla dimensional del fabricante de ascensores respetada al milímetro en pases de cables de tracción.',
        'Bordillos perimetrales de mínimo 100 mm alrededor de los orificios del piso de máquinas.',
        'Gancho de izaje de carga embebido en el techo con cálculo estructural y certificación de carga.',
      ],
      tolerancias: [
        'Posición de perforaciones para cables de ascensor: ±2 mm respecto a guías de cabina.',
        'Desplome de muros de cuarto de máquinas: máximo 5 mm.',
      ],
      rechazo: [
        'Entrada de agua o falta de ventilación reglamentaria en el recinto de maquinaria.',
        'Pases de tuberías ajenas a los ascensores a través del cuarto de máquinas (prohibido por NTC 2769).',
      ],
      seguridad: [
        'Puertas cortafuego con apertura hacia el exterior y cerradura de seguridad antipánico.',
        'Iluminación mínima de 200 lux a nivel de piso y tomas de corriente de mantenimiento.',
      ],
    },
  },
  '16': {
    normativa: {
      tecnica: [
        'Ley 1796 de 2016 (Supervisión Técnica Independiente - Registro de Ensayos y Controles)',
        'NSR-10 Título I (Supervisión Técnica de Obras de Concreto)',
        'ACI 214R (Guía para Evaluación de Resultados de Ensayos de Resistencia de Concreto)',
        'NTC 673 (Ensayo de Resistencia a Compresión de Cilindros de Concreto)',
        'NTC 2289 (Control de Conformidad de Barras de Acero de Refuerzo)',
      ],
      sst: ['Resolución 0312 de 2019 (Auditoría continua de seguridad en todos los frentes)'],
      ambiental: ['Gestión y disposición legal de escombros de probetas ensayadas'],
    },
    criterios: {
      aceptacion: [
        'Criterio estadístico NSR-10: El promedio de cualesquiera 3 ensayos consecutivos de resistencia a compresión debe ser ≥ f\'c.',
        'Ningún ensayo individual de resistencia puede caer más de 3.5 MPa por debajo del f\'c especificado.',
        'Todas las No Conformidades (RNC) deben tener tratamiento formal aprobado por el calculista estructural.',
      ],
      tolerancias: [
        'Calibración de prensas de laboratorio: error relativo inferior al 1.0% verificado por ONAC.',
        'Desviación estándar de producción de concreto controlada según ACI 214.',
      ],
      rechazo: [
        'Ensayos de rotura fuera de rango sin investigación técnica o núcleos de diamantina (NSR-10 C.5.6.5).',
        'Protocolos de vaciado firmados sin la presencia efectiva del inspector en obra.',
      ],
      seguridad: ['Laboratoristas con EPP auditivo, ocular y guantes durante ensayo de rotura a compresión.'],
    },
  },
  '17': {
    normativa: {
      tecnica: [
        'Ley 1796 de 2016 (Artículo 6: Certificación Técnica de Ocupación radicada en Curaduría/Notaría)',
        'Decreto 945 de 2017 (Reglamentación del Control de Calidad y Supervisión Técnica)',
        'Código Civil Colombiano (Garantía de Estabilidad de 10 Años - Responsabilidad Decenal)',
        'Planos As-Built de Estructura Conforme a Obra debidamente firmados',
      ],
      sst: ['Resolución 0312 de 2019 (Entrega de áreas de trabajo seguras con barandas definitivas)'],
      ambiental: ['Certificado consolidado de 100% de disposición de RCD en sitios autorizados'],
    },
    criterios: {
      aceptacion: [
        'Emisión formal de la Certificación Técnica de Ocupación por el Supervisor Técnico Independiente.',
        '100% de los elementos del punch list técnico subsanados y firmados por Interventoría.',
        'Entrega del manual de mantenimiento de la estructura y cargas máximas admisibles a la copropiedad.',
      ],
      tolerancias: [
        'Desviaciones globales del edificio dentro de las tolerancias fijadas en el diseño inicial.',
        'Cero pendientes restrictivos que comprometan la seguridad de vida o la estabilidad.',
      ],
      rechazo: [
        'Ocupación o inicio de acabados pesados sin la Certificación Técnica de Ocupación legalizada.',
        'Planos As-Built que no reflejen fielmente las modificaciones autorizadas durante obra.',
      ],
      seguridad: [
        'Retiro de todos los andamios de fachada, redes provisionales y apuntalamientos antes del recibo final.',
        'Desenergización de redes provisionales de obra y traspaso a acometidas definitivas.',
      ],
    },
  },
};

/**
 * Returns full normative and criteria data for any node code in the EDT.
 */
export function getNodeNormativaAndCriteria(code: string, nodeName?: string): NormativaCriteriaSet {
  // If exact code is in map
  if (SYSTEM_NORMATIVA_MAP[code]) {
    return SYSTEM_NORMATIVA_MAP[code];
  }

  // Find system code (e.g., '12.01.02' -> system '12')
  const rootSys = code.split('.')[0];
  const base = SYSTEM_NORMATIVA_MAP[rootSys] || SYSTEM_NORMATIVA_MAP['00'];

  // Specialize criteria dynamically for sub-operations
  const isSlab = rootSys === '12';
  const isWall = rootSys === '11';
  const isStairs = rootSys === '13';
  const isRoof = rootSys === '14';
  const isMachine = rootSys === '15';
  const isInspection = rootSys === '16';
  const isHandover = rootSys === '17';
  const isCaisson = rootSys === '02';

  const name = nodeName || `Actividad ${code}`;

  return {
    normativa: {
      tecnica: [
        ...base.normativa.tecnica,
        `Especificación Técnica Particular del Proyecto - Ítem ${code} (${name})`,
      ],
      sst: base.normativa.sst,
      ambiental: base.normativa.ambiental,
    },
    criterios: {
      aceptacion: [
        `Verificación previa de condiciones de seguridad y liberación del frente para ${name}.`,
        `Ejecución conforme a planos de detalle estructural, dosificaciones y especificaciones de diseño.`,
        `Inspección visual y dimensional con registro fotográfico y firma del protocolo correspondiente.`,
        ...base.criterios.aceptacion.slice(0, 2),
      ],
      tolerancias: [
        ...base.criterios.tolerancias,
        `Alineación y dimensiones para ${name}: dentro de tolerancias de la norma ACI 117 / NSR-10.`,
      ],
      rechazo: [
        `Desviación geométrica o física que comprometa la integridad estructural o el acabado arquitectónico.`,
        `Falta de liberación técnica o incumplimiento del procedimiento de calidad aprobado.`,
        ...base.criterios.rechazo.slice(0, 1),
      ],
      seguridad: [
        `Uso obligatorio de EPP específico para ${name} y verificación de permisos de trabajo requeridos.`,
        ...base.criterios.seguridad,
      ],
    },
  };
}
