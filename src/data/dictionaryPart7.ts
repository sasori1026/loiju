import { TechnicalDictionaryEntry } from '../types';

export const DICTIONARY_PART_7: Record<string, TechnicalDictionaryEntry> = {
  "00.01.01": {
    "code": "00.01.01",
    "name": "Revisión y verificación de licencias urbanísticas y ambientales",
    "level": "Operación",
    "definition": "Inspección minuciosa y comprobación de vigencia jurídica y técnica de la licencia de construcción en modalidad obra nueva, permisos de vertimientos, ocupación de cauce y autorizaciones ambientales aplicables al predio.",
    "scope": "Confrontación de planos radicados ante curaduría urbana contra planos de diseño estructural y arquitectónico vigentes en obra, verificando sellos, firmas y resoluciones administrativas.",
    "responsibles": {
      "reception": "Director de obra y asesor jurídico.",
      "inspection": "Interventoría técnica y legal.",
      "execution": "Residente de planeación y control contractual."
    },
    "materials": [
      "Expediente de licencia de construcción",
      "Resolución de curaduría",
      "Planos aprobados con sello seco"
    ],
    "operations": [
      "Verificar fecha de ejecutoria y vigencia de la licencia de construcción.",
      "Revisar correspondencia entre el proyecto aprobado y los diseños constructivos detallados.",
      "Verificar cumplimiento de obligaciones urbanísticas y cesiones obligatorias.",
      "Archivar copias certificadas en la bitácora técnica de obra física y digital."
    ],
    "terminationCriterion": "Licencias y permisos ambientales verificados, conformes sin objeciones y con acta de radicación en bitácora.",
    "associatedControl": "Matriz de requisitos legales y cuadro de control de vigencias.",
    "evidence": [
      "Resolución de licencia vigente",
      "Copia de planos sellados",
      "Acta de verificación jurídica"
    ]
  },
  "00.01.02": {
    "code": "00.01.02",
    "name": "Plan de manejo de tránsito (PMT) y autorizaciones viales",
    "level": "Operación",
    "definition": "Trámite, aprobación e implementación del esquema de señalización, desvíos y horarios de entrada/salida de maquinaria pesada y camiones mezcladores según la autoridad de tránsito municipal.",
    "scope": "Instalación de señalización temporal reglamentaria, delimitación de carriles de desaceleración y asignación de auxiliares de tráfico (paleteros) certificados.",
    "responsibles": {
      "reception": "Encargado de logística de obra.",
      "inspection": "Residente SST e interventoría.",
      "execution": "Cuadrilla de señalización y paleteros viales."
    },
    "materials": [
      "Vallas tipo barricada",
      "Conos viales reflectivos de 90 cm",
      "Paletas pare/siga reflectivas",
      "Chalecos de alta visibilidad"
    ],
    "operations": [
      "Radicar y obtener resolución de aprobación del PMT ante la Secretaría de Tránsito.",
      "Instalar señalización de aproximación a 100 m, 50 m y entrada de obra.",
      "Ubicar controladores de tránsito capacitados en puntos de acceso.",
      "Inspeccionar diariamente la visibilidad y estado de la señalización vial."
    ],
    "terminationCriterion": "PMT aprobado por autoridad competente, señalización instalada y operativa en vía pública.",
    "associatedControl": "Cumplimiento del Manual de Señalización Vial del Ministerio de Transporte.",
    "evidence": [
      "Acta de aprobación del PMT",
      "Registro fotográfico diario de señalización",
      "Planillas de paleteros"
    ]
  },
  "00.01.03": {
    "code": "00.01.03",
    "name": "Despiece del cronograma maestro y asignación de frentes",
    "level": "Operación",
    "definition": "Descomposición detallada de la red CPM/PERT del proyecto en paquetes de trabajo semanales (Lookahead y Plan Semanal) con balanceo de cuadrillas y ritmo de fundición por piso.",
    "scope": "Establecimiento del ciclo diario de muros y losas (takt time), nivelación de recursos y definición de la ruta crítica estructural.",
    "responsibles": {
      "reception": "Director de proyecto.",
      "inspection": "Interventoría de planeación.",
      "execution": "Ingeniero de programación y residentes de frente."
    },
    "materials": [
      "Software de programación (MS Project / Primavera)",
      "Matriz de cantidades de obra",
      "Histogramas de mano de obra"
    ],
    "operations": [
      "Modelar la secuencia constructiva piso por piso en la herramienta de programación.",
      "Definir restricciones técnicas y holguras entre frentes de trabajo.",
      "Calcular rendimientos diarios esperados para cuadrillas de acero, encofrado y concreto.",
      "Publicar y socializar el cronograma de hitos contractuales con todos los contratistas."
    ],
    "terminationCriterion": "Línea base del cronograma aprobada por dirección e interventoría y cargada en el sistema de gestión.",
    "associatedControl": "Curva S de avance planeado y control de ruta crítica estructural.",
    "evidence": [
      "Línea base del cronograma en PDF y archivo nativo",
      "Acta de aprobación de planeación"
    ]
  },
  "00.01.04": {
    "code": "00.01.04",
    "name": "Protocolo de inicio y actas de vecindad perimetral",
    "level": "Operación",
    "definition": "Levantamiento notarial y técnico del estado físico de las edificaciones colindantes, vías públicas e infraestructura vecina antes de iniciar movimientos de tierra y excavaciones.",
    "scope": "Inspección detallada de muros, pisos, fachadas y cubiertas de vecinos, registrando fisuras preexistentes con fotografías de alta resolución y firmas de propietarios.",
    "responsibles": {
      "reception": "Director de obra.",
      "inspection": "Interventoría y perito técnico.",
      "execution": "Comisión técnica de vecindad y topógrafo."
    },
    "materials": [
      "Fisurómetros graduados",
      "Cámara fotográfica de alta resolución",
      "Formatos foliados de acta de vecindad",
      "Nivel láser"
    ],
    "operations": [
      "Notificar por escrito a los propietarios y residentes de predios colindantes.",
      "Efectuar recorrido técnico registrando el estado de cada recinto e inmueble.",
      "Instalar testigos de yeso o fisurómetros de vidrio en grietas existentes.",
      "Firmar acta de vecindad por duplicado con el propietario o representante legal."
    ],
    "terminationCriterion": "100% de actas de vecindad suscritas y radicadas ante la interventoría y compañía de seguros.",
    "associatedControl": "Monitoreo periódico de testigos de yeso durante la fase de excavación.",
    "evidence": [
      "Cuadernillo de actas de vecindad firmadas",
      "Archivo fotográfico georreferenciado",
      "Póliza de responsabilidad civil extracontractual"
    ]
  },
  "00.02.01": {
    "code": "00.02.01",
    "name": "Calibración y certificación de planta de concreto premezclado",
    "level": "Operación",
    "definition": "Inspección técnica y verificación metrológica de las básculas de áridos, cemento, agua y aditivos de la planta dosificadora proveedora del concreto premezclado estructural.",
    "scope": "Revisión de certificados de pesaje con masas patrón trazables, curvas de calibración, dosificaciones aprobadas (mix designs) y tiempos de transporte a obra.",
    "responsibles": {
      "reception": "Ingeniero de calidad de obra.",
      "inspection": "Interventoría y laboratorio de control.",
      "execution": "Director técnico de la planta de concreto."
    },
    "materials": [
      "Masas patrón certificadas",
      "Formatos de calibración de básculas",
      "Diseños de mezcla f'c 21 MPa, 28 MPa y 35 MPa"
    ],
    "operations": [
      "Realizar auditoría técnica a la planta dosificadora designada.",
      "Verificar certificados de calibración vigentes con organismo acreditado (ONAC).",
      "Revisar ensayos previos de caracterización de agregados (NTC 174) y cemento (NTC 121).",
      "Aprobar formalmente los diseños de mezcla para cimentación, muros y losas."
    ],
    "terminationCriterion": "Certificados de calibración conformes y diseños de mezcla aprobados por cálculo estructural e interventoría.",
    "associatedControl": "Tolerancia en dosificación de componentes según norma ASTM C94 / NTC 3318 (±1% cemento, ±2% agregados).",
    "evidence": [
      "Certificados metrológicos ONAC",
      "Fichas técnicas de diseños de mezcla",
      "Acta de visita a planta"
    ]
  },
  "00.02.02": {
    "code": "00.02.02",
    "name": "Programación logística de suministro de acero figurado certificado",
    "level": "Operación",
    "definition": "Planificación de entregas por paquetes de obra de barras corrugadas y mallas electrosoldadas cortadas y dobladas en planta industrial bajo especificación de planos.",
    "scope": "Coordinación de despieces estructurales, órdenes de producción siderúrgica, verificación de etiquetas de trazabilidad por colada y descarga segura con grúa en obra.",
    "responsibles": {
      "reception": "Almacenista y residente de acero.",
      "inspection": "Inspector de calidad e interventoría.",
      "execution": "Proveedor siderúrgico y cuadrilla de descarga."
    },
    "materials": [
      "Acero corrugado W60 / Grado 60 (NTC 2289 / ASTM A706)",
      "Mallas electrosoldadas (NTC 2310)",
      "Eslingas de izaje certificadas"
    ],
    "operations": [
      "Remitir planillas de despiece aprobadas a la planta de figuración siderúrgica.",
      "Programar cronograma de despachos conforme al avance de fundición de elementos.",
      "Inspeccionar en descargue la integridad de etiquetas, coladas y ausencia de corrosión picante.",
      "Almacenar en caballetes de madera elevados mínimo 15 cm sobre el suelo y bajo cubierta."
    ],
    "terminationCriterion": "Acero de refuerzo recibido en obra con certificados de calidad de colada conformes a NSR-10 C.3.5.",
    "associatedControl": "Certificados de calidad de fábrica (ensayos de fluencia, tracción y doblado).",
    "evidence": [
      "Remisiones de entrega foliadas",
      "Certificados de calidad de colada siderúrgica",
      "Planillas de recepción"
    ]
  },
  "00.02.03": {
    "code": "00.02.03",
    "name": "Modulación, acopio y mantenimiento de formaleta industrializada",
    "level": "Operación",
    "definition": "Recepción, verificación dimensional, inventario y acondicionamiento del sistema de encofrado modular de aluminio para muros y losas del proyecto.",
    "scope": "Revisión de paneles, esquineros, corbatas, pasadores, cuñas y alineadores, aplicando desmoldante protector y clasificando por códigos de modulación arquitectónica.",
    "responsibles": {
      "reception": "Encargado de formaleta y almacenista.",
      "inspection": "Residente estructural.",
      "execution": "Equipo de mantenimiento de formaleta."
    },
    "materials": [
      "Paneles modulares de aluminio",
      "Accesorios de unión (cuñas, pines, pasadores)",
      "Desmoldante ecológico libre de solventes",
      "Cepillos de cerda plástica"
    ],
    "operations": [
      "Revisar el plano de modulación de formaleta para el piso típico.",
      "Inspeccionar la planitud de las caras de contacto de cada panel (flecha < 2 mm).",
      "Efectuar limpieza profunda de residuos de concreto adheridos con espátulas plásticas.",
      "Organizar los paneles por paquetes de muro y losa en área pavimentada y techada."
    ],
    "terminationCriterion": "Juego completo de formaleta modulada, limpio, inventariado y verificado en campo.",
    "associatedControl": "Verificación de escuadras, perfiles y rectitud de caras de contacto.",
    "evidence": [
      "Inventario físico firmado",
      "Checklist de inspección de paneles",
      "Plano de modulación aprobado"
    ]
  },
  "00.02.04": {
    "code": "00.02.04",
    "name": "Habilitación de redes provisionales de energía, agua y bombeo",
    "level": "Operación",
    "definition": "Instalación de la infraestructura temporal de servicios públicos requerida para la operación continua de equipos de construcción, iluminación nocturna y curado.",
    "scope": "Montaje de tablero general provisional de obra con protecciones diferenciales, tendido de acometida de agua potable para amasado y curado, e instalación de red de aire comprimido.",
    "responsibles": {
      "reception": "Residente electromecánico.",
      "inspection": "Inspector SST y residente de obra.",
      "execution": "Electricista y plomero calificados con matrícula vigente."
    },
    "materials": [
      "Tableros eléctricos herméticos IP65",
      "Tomas trifásicas y monofásicas industriales",
      "Tubería de polietileno de 1 pulgada",
      "Bomba sumergible de achique"
    ],
    "operations": [
      "Instalar acometida eléctrica provisional con transformador y puesta a tierra reglamentaria (RETIE).",
      "Distribuir tableros secundarios protegidos con breakers termomagnéticos y diferenciales (GFCI).",
      "Tender red hidráulica con tanques de almacenamiento temporal de 5.000 L para agua de curado.",
      "Instalar sistema de bombeo de achique para evacuación inmediata de aguas de lluvia."
    ],
    "terminationCriterion": "Redes provisionales energizadas y presurizadas, operando bajo normatividad RETIE y de seguridad.",
    "associatedControl": "Medición de resistencia de puesta a tierra (< 10 Ohmios) y prueba de presión hidráulica.",
    "evidence": [
      "Certificado de inspección RETIE provisional",
      "Registro fotográfico de instalaciones",
      "Bitácora de pruebas eléctricas"
    ]
  },
  "00.03.01": {
    "code": "00.03.01",
    "name": "Elaboración y socialización del Plan de Aseguramiento de Calidad (PAC)",
    "level": "Operación",
    "definition": "Redacción y puesta en marcha del documento rector del control de calidad que define criterios de aceptación, frecuencias de inspección, formatos de liberación y cadena de mando técnica.",
    "scope": "Socialización obligatoria del PAC a todo el personal técnico, jefes de cuadrilla y subcontratistas antes del inicio de fundiciones.",
    "responsibles": {
      "reception": "Director de obra.",
      "inspection": "Interventoría técnica y auditor de calidad.",
      "execution": "Coordinador de aseguramiento de calidad (QA/QC)."
    },
    "materials": [
      "Manual de Calidad del proyecto",
      "Matrices de puntos de inspección (ITP)",
      "Formatos de protocolos de liberación"
    ],
    "operations": [
      "Estructurar la matriz de puntos de inspección y ensayo (Hold Points y Witness Points).",
      "Diseñar los formatos estándar para liberación de acero, formaleta, concreto y geometría.",
      "Impartir taller de socialización a residentes, maestros y supervisores de cuadrilla.",
      "Firmar acta de adopción del PAC entre el contratista y la interventoría."
    ],
    "terminationCriterion": "PAC aprobado oficialmente por la interventoría e implementado en el sistema documental.",
    "associatedControl": "Auditorías internas de cumplimiento documental mensuales.",
    "evidence": [
      "Documento formal del PAC aprobado",
      "Listas de asistencia a socialización",
      "Folleto de procedimientos clave"
    ]
  },
  "00.03.02": {
    "code": "00.03.02",
    "name": "Protocolo de muestreo y ensayo de concreto y acero",
    "level": "Operación",
    "definition": "Definición y aplicación de las frecuencias estadísticas de muestreo en campo para el ensayo de probetas cilíndricas de concreto (NTC 550 / ASTM C31) y cupones de acero (NTC 2289).",
    "scope": "Toma de mínimo 1 juego de 4 cilindros por cada 40 m³ o por cada elemento vaciado, ensayo de asentamiento (slump), temperatura y ensayos de tracción en varillas.",
    "responsibles": {
      "reception": "Inspector de calidad de obra.",
      "inspection": "Supervisor técnico independiente e interventoría.",
      "execution": "Laboratorista certificado con acreditación ONAC."
    },
    "materials": [
      "Moldes cilíndricos normalizados 10x20 cm o 15x30 cm",
      "Cono de Abrams graduado",
      "Termómetro de inmersión digital",
      "Tanque de curado saturado con cal"
    ],
    "operations": [
      "Determinar el revenimiento y temperatura de cada viaje de mixer antes de autorizar la descarga.",
      "Tomar cilindros en tres capas con varilla punta de bala según norma NTC 550.",
      "Desmoldar a las 24 horas e ingresar inmediatamente al tanque de curado húmedo a 23°C ± 2°C.",
      "Fallar probetas a 7, 14 y 28 días en prensa hidráulica calibrada registrando la carga de rotura."
    ],
    "terminationCriterion": "Curvas de madurez y resistencia a 28 días con cumplimiento estricto del criterio NSR-10 C.5.6.",
    "associatedControl": "Criterio estadístico: promedio de 3 cilindros consecutivos ≥ f'c y ninguno < f'c - 3.5 MPa.",
    "evidence": [
      "Reportes de laboratorio firmados por ingeniero especialista",
      "Gráficas de resistencia histórica"
    ]
  },
  "00.03.03": {
    "code": "00.03.03",
    "name": "Control metrológico y calibración de prensas de laboratorio",
    "level": "Operación",
    "definition": "Validación periódica de la exactitud de los instrumentos de medición, celdas de carga y prensas de rotura utilizadas para los ensayos de control de materiales.",
    "scope": "Inspección de certificados de calibración emitidos por laboratorios metrológicos acreditados bajo norma ISO/IEC 17025.",
    "responsibles": {
      "reception": "Director de laboratorio.",
      "inspection": "Interventoría y auditor de calidad.",
      "execution": "Metrólogo especialista acreditado."
    },
    "materials": [
      "Anillos dinamométricos patrón",
      "Celdas de carga de precisión",
      "Certificados de calibración con trazabilidad"
    ],
    "operations": [
      "Verificar la vigencia de la calibración anual de la prensa de rotura de concreto.",
      "Efectuar contrastación periódica de los conos de Abrams, varillas de apisonamiento y balanzas.",
      "Registrar las cartas de control metrológico de equipos en la bitácora del laboratorio.",
      "Suspender el uso de cualquier equipo que presente desviación superior al 1.0% de la carga aplicada."
    ],
    "terminationCriterion": "Equipos de ensayo certificados, sellados y con sello de calibración vigente a la vista.",
    "associatedControl": "Incertidumbre de medición controlada según lineamientos de la ONAC.",
    "evidence": [
      "Certificado de calibración ISO 17025",
      "Etiqueta de calibración visible en prensa"
    ]
  },
  "00.03.04": {
    "code": "00.03.04",
    "name": "Auditoría de trazabilidad y gestión de no conformidades (RNC)",
    "level": "Operación",
    "definition": "Identificación, reporte, tratamiento y cierre técnico de cualquier desviación dimensional, defecto físico o incumplimiento normativo detectado durante la construcción.",
    "scope": "Apertura de Reportes de No Conformidad (RNC), análisis de causa raíz, formulación de acciones correctivas y verificación de eficacia con interventoría.",
    "responsibles": {
      "reception": "Líder de calidad de obra.",
      "inspection": "Interventoría y diseñador estructural.",
      "execution": "Residente del elemento y contratista responsable."
    },
    "materials": [
      "Formatos estandarizados de RNC",
      "Cámaras fotográficas",
      "Registro digital de no conformidades"
    ],
    "operations": [
      "Identificar la no conformidad y marcar físicamente el elemento afectado con pintura visible.",
      "Emitir reporte formal detallando la desviación geométrica o de resistencia observada.",
      "Consultar al ingeniero calculista estructural el procedimiento de reparación técnica avalado.",
      "Ejecutar la acción correctiva aprobada y someter a nueva inspección de liberación formal."
    ],
    "terminationCriterion": "100% de RNC cerrados con concepto favorable del calculista e interventoría.",
    "associatedControl": "Tiempo de respuesta a RNC (< 5 días hábiles) y erradicación de causas raíz.",
    "evidence": [
      "Expediente de RNC con fotos antes/después",
      "Aval técnico del diseñador estructural",
      "Acta de cierre"
    ]
  },
  "00.04.01": {
    "code": "00.04.01",
    "name": "Inducción SST y verificación de afiliaciones al SG-SST",
    "level": "Operación",
    "definition": "Control de acceso estricto que garantiza que todo trabajador cuente con afiliación vigente al Sistema General de Seguridad Social (ARL, EPS, AFP) e inducción de seguridad previa al ingreso a frentes.",
    "scope": "Capacitación en riesgos específicos de la obra (caídas a nivel y desnivel, atrapamientos, ruido, polvo), entrega de dotación y verificación de carnetización.",
    "responsibles": {
      "reception": "Coordinador SST de obra.",
      "inspection": "Interventoría SST.",
      "execution": "Auxiliar SST y médico laboral."
    },
    "materials": [
      "Formatos de inducción",
      "Planillas de pago PILA certificadas",
      "Carnets de identificación de obra"
    ],
    "operations": [
      "Verificar pago de planilla de seguridad social con riesgo V para construcción.",
      "Realizar inducción teórico-práctica de mínimo 2 horas sobre normas de la obra.",
      "Entregar y registrar elementos de protección personal (casco con barbuquejo, gafas, botas con puntera).",
      "Expedir carnet de ingreso con autorización expresa de actividades asignadas."
    ],
    "terminationCriterion": "100% del personal en obra carnetizado y cubierto por ARL en nivel de riesgo V.",
    "associatedControl": "Bloqueo en torniquete de acceso para personal con pago o inducción pendiente.",
    "evidence": [
      "Registros de inducción firmados",
      "Planillas PILA verificadas",
      "Listado de personal autorizado"
    ]
  },
  "00.04.02": {
    "code": "00.04.02",
    "name": "Emisión de permisos para trabajo en alturas y espacios confinados",
    "level": "Operación",
    "definition": "Validación técnica y documental previa al inicio de labores por encima de 2.0 metros o en excavaciones profundas (pilas Caisson) conforme a la Resolución 4272 de 2021.",
    "scope": "Inspección de arneses certificados, líneas de vida, puntos de anclaje, equipos de rescate vertical, ventilación forzada y medición de gases en pozos de excavación.",
    "responsibles": {
      "reception": "Coordinador de alturas / SST.",
      "inspection": "Interventoría SST.",
      "execution": "Trabajadores autorizados y rescatistas de obra."
    },
    "materials": [
      "Arnés de cuerpo entero multipropósito",
      "Eslingas con absorbedor de impacto",
      "Detector multigas calibrado (O2, CO, LEL, H2S)",
      "Trípode con malacate de rescate"
    ],
    "operations": [
      "Verificar certificados de competencia laboral vigentes para trabajo en alturas de los operarios.",
      "Inspeccionar el estado de costuras, herrajes y mosquetones de los sistemas de protección contra caídas.",
      "Realizar medición atmosférica continua en caissons y activar ventilación forzada con extractor.",
      "Diligenciar y firmar en campo el permiso de trabajo de alto riesgo para la jornada diaria."
    ],
    "terminationCriterion": "Permiso de trabajo diligenciado, firmado y visible en el frente de trabajo durante la faena.",
    "associatedControl": "Revocación inmediata del permiso ante cualquier condición insegura o cambio climático severo.",
    "evidence": [
      "Permisos diarios de trabajo seguro en alturas",
      "Checklists de inspección de EPP contra caídas"
    ]
  },
  "00.04.03": {
    "code": "00.04.03",
    "name": "Implementación del Plan de Gestión de Residuos (RCD)",
    "level": "Operación",
    "definition": "Segregación en la fuente, acopio clasificado, reutilización y disposición final legal de escombros y residuos de construcción bajo los lineamientos de la Resolución 0472 de 2017.",
    "scope": "Operación de puntos limpios dentro de obra, separación de concreto sobrante, recortes de acero, madera y plásticos, y transporte exclusivo a escombreras autorizadas.",
    "responsibles": {
      "reception": "Coordinador ambiental de obra.",
      "inspection": "Interventoría ambiental.",
      "execution": "Cuadrilla de orden y aseo y volqueteros certificados."
    },
    "materials": [
      "Contenedores rotulados por tipo de residuo",
      "Geotextil de cobertura",
      "Punto de lavado de canoas de mixer"
    ],
    "operations": [
      "Delimitar puntos de acopio temporal señalizados para RCD aprovechables y no aprovechables.",
      "Lavar las canoas de los camiones mezcladores únicamente en la piscina de decantación habilitada.",
      "Cubrir las volquetas con lona impermeable antes de su salida de la obra.",
      "Exigir y radicar los certificados de disposición final con PIN emitidos por la escombrera autorizada."
    ],
    "terminationCriterion": "Frentes de trabajo limpios, escombros retirados y certificados de disposición al 100%.",
    "associatedControl": "Verificación del PIN y licencia ambiental de la escombrera receptora.",
    "evidence": [
      "Certificados de disposición final de RCD",
      "Manifiestos de carga de volquetas",
      "Bitácora ambiental"
    ]
  },
  "00.04.04": {
    "code": "00.04.04",
    "name": "Señalización perimetral de seguridad y protocolos de emergencia",
    "level": "Operación",
    "definition": "Instalación de elementos visuales de advertencia, delimitación de zonas de riesgo de caída de objetos y conformación activa de la brigada de emergencias de obra.",
    "scope": "Colocación de mallas plásticas de seguridad naranja, avisos de uso obligatorio de EPP, demarcación de rutas de evacuación y dotación del punto de primeros auxilios.",
    "responsibles": {
      "reception": "Líder de emergencias SST.",
      "inspection": "Interventoría de seguridad.",
      "execution": "Brigadistas de obra y cuadrilla de señalización."
    },
    "materials": [
      "Malla de delimitación naranja de 1 m de altura",
      "Cintas de peligro reflectivas",
      "Botiquín tipo C dotado",
      "Camilla rígida de inmovilización",
      "Extintores multipropósito ABC"
    ],
    "operations": [
      "Cercar perimetralmente con malla rígida y cinta de advertencia todas las excavaciones abiertas.",
      "Instalar avisos reglamentarios de advertencia en accesos a zonas de izaje y vaciado de concreto.",
      "Dotar los botiquines y estaciones de emergencia en puntos estratégicos por piso.",
      "Realizar simulacros periódicos de evacuación y rescate en alturas/espacios confinados."
    ],
    "terminationCriterion": "Señalización perimetral completa, rutas despejadas y brigada de emergencia capacitada.",
    "associatedControl": "Inspección semanal de extintores, camillas y botiquines de obra.",
    "evidence": [
      "Acta de conformación de brigada",
      "Registros fotográficos de señalización",
      "Informes de simulacros"
    ]
  },
  "00.05.01": {
    "code": "00.05.01",
    "name": "Consolidación del dossier de calidad y certificados de materiales",
    "level": "Operación",
    "definition": "Compilación exhaustiva, ordenamiento y foliado de la totalidad de registros de calidad, certificados de colada de acero, reportes de rotura de cilindros y protocolos de liberación.",
    "scope": "Estructuración del archivo técnico digital y físico por niveles estructurales (Nivel 1 al 19 y Cubierta) como soporte de la garantía decenal de la estructura.",
    "responsibles": {
      "reception": "Director técnico de proyecto.",
      "inspection": "Supervisor técnico independiente (Ley 1796).",
      "execution": "Ingeniero de aseguramiento de calidad y control documental."
    },
    "materials": [
      "Software de gestión documental",
      "Archivadores tipo A-Z foliados",
      "Memorias de almacenamiento digital redundante"
    ],
    "operations": [
      "Recopilar los protocolos de liberación firmados de cada elemento estructural.",
      "Anexar las cartas de trazabilidad de rotura de concreto a 28 días con análisis estadístico.",
      "Integrar los certificados de calidad de fábrica del acero corrugado y mallas.",
      "Someter el dossier a revisión y aval formal por parte de la supervisión técnica independiente."
    ],
    "terminationCriterion": "Dossier de calidad estructural 100% completo, foliado y aprobado por la supervisión técnica.",
    "associatedControl": "Índice de completitud documental de la estructura: 100% verificado.",
    "evidence": [
      "Dossier técnico de calidad físico y digital",
      "Carta de aprobación de supervisión técnica"
    ]
  },
  "00.05.02": {
    "code": "00.05.02",
    "name": "Levantamiento y cierre de lista de pendientes (punch list)",
    "level": "Operación",
    "definition": "Inspección minuciosa conjunta entre contratista, interventoría y gerencia para detectar y corregir detalles superficiales, rebabas, orificios de corbatas y desalineaciones menores.",
    "scope": "Recorrido sistemático piso por piso con registro fotográfico, asignación de responsables de reparación y re-inspección formal hasta lograr cero pendientes.",
    "responsibles": {
      "reception": "Residente general de obra.",
      "inspection": "Interventoría técnica.",
      "execution": "Cuadrilla especializada de retoques y resanes estructurales."
    },
    "materials": [
      "Mortero de reparación estructural sin retracción (SikaTop / Euco)",
      "Pintura o sellador de poros",
      "Formatos de seguimiento de punch list"
    ],
    "operations": [
      "Efectuar recorrido conjunto piso por piso levantando el inventario de detalles.",
      "Clasificar los pendientes por severidad y fijar plazo perentorio de subsanación.",
      "Sellar orificios de pasadores y corbatas con mortero impermeable tixotrópico.",
      "Re-inspeccionar cada punto corregido y firmar el acta de levantamiento de pendientes."
    ],
    "terminationCriterion": "100% de observaciones del punch list subsanadas con concepto de recibido a satisfacción.",
    "associatedControl": "Verificación de adherencia y acabado de morteros de reparación estructural.",
    "evidence": [
      "Listado punch list firmado antes y después",
      "Registro fotográfico de detalles resanados"
    ]
  },
  "00.05.03": {
    "code": "00.05.03",
    "name": "Elaboración y entrega de planos As-Built finales",
    "level": "Operación",
    "definition": "Dibujo y actualización técnica de los planos constructivos reflejando la geometría, niveles, aberturas y refuerzos reales ejecutados en campo con aval del diseñador.",
    "scope": "Levantamiento topográfico final de verticalidad y espesores de muros y losas, incorporando notas de cambio autorizadas durante el proceso constructivo.",
    "responsibles": {
      "reception": "Gerencia técnica de proyecto.",
      "inspection": "Diseñador estructural e interventoría.",
      "execution": "Topógrafo y modelador BIM / dibujante estructural."
    },
    "materials": [
      "Estación total de precisión",
      "Software CAD / BIM (Revit)",
      "Planos estructurales récord en poliéster y digital"
    ],
    "operations": [
      "Efectuar levantamiento topográfico de control geométrico final de la estructura terminada.",
      "Consolidar todas las bitácoras y memorias de modificaciones técnicas aprobadas en obra.",
      "Actualizar los modelos y planos estructurales con la designación oficial \"As-Built / Planos Récord\".",
      "Radicar el paquete de planos ante curaduría y archivo técnico de la copropiedad."
    ],
    "terminationCriterion": "Planos As-Built firmados por el calculista, constructor y supervisor técnico independiente.",
    "associatedControl": "Confrontación entre tolerancias máximas NSR-10 / ACI 117 y cotas de planos finales.",
    "evidence": [
      "Paquete de planos As-Built en DWG y PDF firmados",
      "Acta de entrega técnica"
    ]
  },
  "00.05.04": {
    "code": "00.05.04",
    "name": "Acta final de liquidación técnica y administrativa",
    "level": "Operación",
    "definition": "Formalización legal del cierre de contratos de obra, balance final de cantidades ejecutadas, balance financiero, liberación de pólizas y traspaso formal de la estructura.",
    "scope": "Revisión final de cuentas, paz y salvo laboral, finiquito de subcontratos y suscripción del acta bilateral de entrega de la estructura a satisfacción.",
    "responsibles": {
      "reception": "Representante legal del cliente / fideicomiso.",
      "inspection": "Interventoría general.",
      "execution": "Director de obra y gerente de proyecto."
    },
    "materials": [
      "Balance de cantidades finales de obra",
      "Paz y salvos laborales",
      "Minuta de acta de liquidación final"
    ],
    "operations": [
      "Realizar conciliación volumétrica final de concreto, acero de refuerzo y encofrado.",
      "Verificar paz y salvo expedido por el Ministerio de Trabajo y entidades parafiscales.",
      "Modificar la vigencia y cobertura de las pólizas de estabilidad de la obra y calidad.",
      "Suscribir el acta de liquidación contractual y entrega material de la estructura."
    ],
    "terminationCriterion": "Acta de liquidación firmada por todas las partes sin saldos pendientes ni reclamaciones.",
    "associatedControl": "Comprobación de garantías vigentes de estabilidad decenal (Ley 1796).",
    "evidence": [
      "Acta final de liquidación contractual",
      "Paz y salvos definitivos",
      "Pólizas de estabilidad de obra"
    ]
  },
  "01.10.01": {
    "code": "01.10.01",
    "name": "Nivelación y perfilado de rasante de trabajo",
    "level": "Operación",
    "definition": "Corte, relleno menor y conformación mecánica del terreno a la cota exacta de plataforma de apoyo para equipos de perforación y excavación de pilas.",
    "scope": "Perfilado con minicargador o retroexcavadora de llantas, retiro de piedras y compactación superficial de la plataforma de trabajo.",
    "responsibles": {
      "reception": "Residente de preliminares.",
      "inspection": "Topógrafo e interventoría.",
      "execution": "Operador de maquinaria y cuadrilla de tierra."
    },
    "materials": [
      "Minicargador con balde",
      "Nivel óptico y mira",
      "Compactador de plato vibratorio"
    ],
    "operations": [
      "Comprobar bancos de nivel (BM) y puntos topográficos de referencia.",
      "Efectuar cortes y rellenos menores hasta alcanzar la cota de plataforma de trabajo ±2 cm.",
      "Compactar la superficie para garantizar capacidad portante para tránsito de camiones mixer.",
      "Verificar pendientes hacia canales perimetrales para evitar empozamientos."
    ],
    "terminationCriterion": "Plataforma nivelada, compactada, seca y con cotas aprobadas por topografía.",
    "associatedControl": "Nivelación topográfica cada 10 metros y verificación de rasante.",
    "evidence": [
      "Cartera de niveles de plataforma",
      "Registro fotográfico del terreno perfilado"
    ]
  },
  "01.10.02": {
    "code": "01.10.02",
    "name": "Verificación de cunetas y bombeo perimetral de aguas",
    "level": "Operación",
    "definition": "Excavación y mantenimiento de zanjas perimetrales de drenaje y cárcamos de captación para la evacuación inmediata de aguas de escorrentía superficial.",
    "scope": "Instalación de motobombas y electrobombas sumergibles con mangueras de descarga dirigidas hacia desarenadores temporales.",
    "responsibles": {
      "reception": "Encargado de mantenimiento.",
      "inspection": "Residente ambiental y de obra.",
      "execution": "Cuadrilla de drenaje y operador de bombas."
    },
    "materials": [
      "Bomba sumergible de 3 pulgadas para lodos",
      "Mangueras de descarga anilladas",
      "Geotextil no tejido para filtro",
      "Desarenador temporal"
    ],
    "operations": [
      "Trazar y profundizar cunetas con pendiente mínima del 1.5% hacia pozos de succión.",
      "Revestir los puntos críticos con geotextil para evitar erosión de taludes.",
      "Instalar y probar bombas sumergibles con flotador automático de nivel.",
      "Dirigir las aguas bombeadas al sistema de desarenado antes del vertimiento público."
    ],
    "terminationCriterion": "Sistema de drenaje activo y frentes de cimentación libres de inundación.",
    "associatedControl": "Inspección de turbidez de vertimiento y caudal de evacuación.",
    "evidence": [
      "Protocolo de prueba de bombeo",
      "Bitácora ambiental de aguas"
    ]
  },
  "01.10.03": {
    "code": "01.10.03",
    "name": "Liberación geotécnica y topográfica del frente de cimentación",
    "level": "Operación",
    "definition": "Inspección formal multidisciplinaria en campo para autorizar el ingreso de cuadrillas y equipos al inicio de la excavación de pilas Caisson.",
    "scope": "Comprobación de la estabilidad de taludes, ausencia de grietas de tensión, replanteo de ejes y firma del protocolo de entrega del terreno.",
    "responsibles": {
      "reception": "Residente de cimentación.",
      "inspection": "Ingeniero geotecnista e interventoría.",
      "execution": "Director de obra y topógrafo."
    },
    "materials": [
      "Estudio de suelos del proyecto",
      "Planos de cimentación vigentes",
      "Formato de entrega de terreno"
    ],
    "operations": [
      "Realizar recorrido conjunto con el asesor geotécnico por todo el frente.",
      "Verificar que los taludes de corte provisionales cuenten con la inclinación recomendada.",
      "Comprobar la materialización de los ejes principales de replanteo.",
      "Firmar el acta formal de liberación del frente para inicio de excavación profunda."
    ],
    "terminationCriterion": "Acta de liberación del frente de cimentación firmada por el geotecnista e interventoría.",
    "associatedControl": "Monitoreo de inclinómetros o testigos de talud si aplica.",
    "evidence": [
      "Acta de liberación geotécnica",
      "Informe de inspección del terreno"
    ]
  },
  "02.07.01": {
    "code": "02.07.01",
    "name": "Limpieza manual de fondo y retiro de material suelto en Caisson",
    "level": "Operación",
    "definition": "Remoción cuidadosa con pala y baldes de todos los fragmentos rocosos, arcillas reblandecidas y azolves en el fondo de la excavación de la pila.",
    "scope": "Limpieza manual minuciosa hasta dejar expuesta la roca sana o el estrato duro inalterado antes de la colocación de armaduras o solado.",
    "responsibles": {
      "reception": "Oficial de excavación profunda.",
      "inspection": "Inspector de cimentación y residente.",
      "execution": "Excavador de caisson calificado."
    },
    "materials": [
      "Palas de cabo corto",
      "Baldes plásticos de alta resistencia",
      "Cabrestante / malacate con guaya de izaje",
      "Linternas de cabeza antiexplosión"
    ],
    "operations": [
      "Descender al pozo verificando previamente la concentración de oxígeno (>19.5%).",
      "Palar y retirar todo residuo o costra de suelo disturbado en la base de la campana.",
      "Izar el material extraído mediante baldes con seguro de cierre.",
      "Barrer o raspar suavemente la superficie para permitir la inspección visual directa."
    ],
    "terminationCriterion": "Fondo del caisson completamente plano, firme, seco y libre de material suelto.",
    "associatedControl": "Espesor de material suelto residual: 0 mm en el fondo.",
    "evidence": [
      "Inspección visual del pozo",
      "Registro fotográfico con iluminación adecuada"
    ]
  },
  "02.07.02": {
    "code": "02.07.02",
    "name": "Comprobación del estrato portante con geotecnista",
    "level": "Operación",
    "definition": "Validación en campo por parte del ingeniero geotecnista de la calidad, litología, dureza y capacidad admisible del suelo de apoyo del caisson según el estudio geotécnico.",
    "scope": "Ejecución de ensayos de penetración de bolsillo, evaluación visual y táctil del estrato y medición de la profundidad real alcanzada.",
    "responsibles": {
      "reception": "Residente de cimentación.",
      "inspection": "Ingeniero especialista en geotecnia e interventoría.",
      "execution": "Topógrafo y geotecnista."
    },
    "materials": [
      "Penetrómetro de bolsillo calibrado",
      "Odómetro / cinta métrica metálica",
      "Planos de perfiles estratigráficos"
    ],
    "operations": [
      "Descender al fondo del caisson con el equipo de protección contra caídas y arnés.",
      "Comprobar la concordancia del estrato con el perfil de perforación del sondeo.",
      "Realizar pruebas de penetración para estimar la resistencia a compresión simple.",
      "Determinar si se requiere sobreexcavación o si la cota de apoyo es aceptada."
    ],
    "terminationCriterion": "Estrato portante aprobado por escrito por el geotecnista del proyecto.",
    "associatedControl": "Capacidad admisible del suelo verificada contra el valor de diseño estructural (qa ≥ valor especificado).",
    "evidence": [
      "Ficha geotécnica de fondo de pila firmada",
      "Registro de cota de apoyo alcanzada"
    ]
  },
  "02.07.03": {
    "code": "02.07.03",
    "name": "Vaciado de solado de protección en fondo de caisson",
    "level": "Operación",
    "definition": "Colocación inmediata de una capa de concreto pobre (f'c 14 MPa) de 5 a 10 cm de espesor en el fondo de la excavación para evitar la meteorización y deterioro del estrato por agua o aire.",
    "scope": "Vaciado por trompa de elefante o balde de descarga, extendido uniforme y nivelación rápida antes del inicio del armado de la canasta de acero.",
    "responsibles": {
      "reception": "Residente de obra.",
      "inspection": "Inspector de calidad.",
      "execution": "Cuadrilla de concreto de cimentación."
    },
    "materials": [
      "Concreto pobre f'c 14 MPa (2.000 psi)",
      "Tubería tremie o manga de descarga",
      "Regla de madera"
    ],
    "operations": [
      "Verificar que el fondo se encuentre seco; bombear de inmediato si hay filtraciones.",
      "Descargar el concreto mediante manga vertical evitando la segregación por caída libre excesiva.",
      "Extender la mezcla uniformemente con pala y reglar para lograr superficie plana horizontal.",
      "Dejar fraguar mínimo 12 horas antes de apoyar la canasta de refuerzo o silletas."
    ],
    "terminationCriterion": "Solado vaciado, horizontal, cubriendo el 100% de la campana con espesor ≥ 5 cm.",
    "associatedControl": "Espesor mínimo de solado verificado con varilla de medición.",
    "evidence": [
      "Registro de vaciado de solado",
      "Remisión de concreto f'c 14 MPa"
    ]
  },
  "03.01.01": {
    "code": "03.01.01",
    "name": "Trazado topográfico y corte perimetral con disco diamantado",
    "level": "Operación",
    "definition": "Marcación con nivel de precisión de la cota teórica de descabece sobre el fuste de la pila y ejecución de un corte perimetral con cortadora de disco a 3-5 cm de profundidad.",
    "scope": "El corte perimetral previene que la fractura mecánica por demolición penetre por debajo de la cota de fondo de viga de cimentación o dado.",
    "responsibles": {
      "reception": "Residente de cimentación.",
      "inspection": "Topógrafo e interventoría.",
      "execution": "Topógrafo y operador de cortadora de disco."
    },
    "materials": [
      "Estación total / nivel óptico",
      "Pintura esmalte roja de marcación",
      "Cortadora manual con disco diamantado de 14 pulgadas"
    ],
    "operations": [
      "Trasladar el nivel de cota de descabece de planos al fuste de la pila con equipo topográfico.",
      "Marcar la línea perimetral continua con tiralíneas y pintura indeleble.",
      "Ejecutar el corte con disco refrigerado con agua a una profundidad uniforme de 30 a 50 mm.",
      "Comprobar la horizontalidad y precisión del corte perimetral."
    ],
    "terminationCriterion": "Línea de descabece trazada con tolerancia ±5 mm y corte perimetral continuo ejecutado.",
    "associatedControl": "Cota de rasante verificada contra planos estructurales.",
    "evidence": [
      "Cartera topográfica de cotas de descabece",
      "Registro fotográfico del corte perimetral"
    ]
  },
  "03.01.02": {
    "code": "03.01.02",
    "name": "Demolición mecánica controlada del concreto sobre-elevado",
    "level": "Operación",
    "definition": "Ruptura y desprendimiento del concreto contaminado con lechada y lodos de la cabeza de la pila mediante martillo demoledor neumático o electro-neumático ligero (< 15 kg).",
    "scope": "Demolición descendente de arriba hacia abajo sin golpear transversalmente las barras verticales de acero para evitar fisuras internas en el fuste permanente.",
    "responsibles": {
      "reception": "Residente.",
      "inspection": "Inspector estructural e interventoría.",
      "execution": "Operadores de martillos demoledores y oficiales de demolición."
    },
    "materials": [
      "Martillos demoledores eléctricos de 10 a 15 kg",
      "Puntas y cinceles de acero templado",
      "Gafas de seguridad y protección auditiva"
    ],
    "operations": [
      "Iniciar el picado desde el centro de la cabeza hacia la periferia en cuñas controladas.",
      "Suspender el martilleo pesado a 5 cm de la cota final de corte para evitar microfisuras.",
      "Terminar los últimos 5 cm con cincel manual y maceta o martillo muy liviano.",
      "Retirar los bloques de concreto demolido fuera del pozo mediante eslingas."
    ],
    "terminationCriterion": "Concreto contaminado retirado totalmente hasta alcanzar la cota de proyecto en roca sana.",
    "associatedControl": "Inspección de ausencia de fisuración radial o transversal en el fuste inferior de la pila.",
    "evidence": [
      "Registro de inspección post-demolición",
      "Fotografías del fuste descabezado"
    ]
  },
  "03.01.03": {
    "code": "03.01.03",
    "name": "Saneamiento de superficie y enderezado de barras longitudinales",
    "level": "Operación",
    "definition": "Retiro manual de fragmentos sueltos, soplado con aire, rectificación de la posición de las barras de acero longitudinales que actuarán como dovelas de conexión.",
    "scope": "Enderezado suave de barras desviadas con tubo doblador sin sobrecalentar ni mellar el acero, dejando las longitudes de anclaje intactas.",
    "responsibles": {
      "reception": "Residente estructural.",
      "inspection": "Inspector de calidad e interventoría.",
      "execution": "Cuadrilla de armadores de hierro."
    },
    "materials": [
      "Tubo curvador de acero (perro)",
      "Cepillo de cerdas de acero",
      "Compresor de aire con manguera de alta presión"
    ],
    "operations": [
      "Soplar y aspirar el polvo y gravillas de la superficie superior de la pila.",
      "Inspeccionar cada barra de refuerzo verificando que no presente estrías ni fracturas.",
      "Enderezar con suavidad las varillas hasta dejarlas a plomo con espaciamiento uniforme.",
      "Verificar que la longitud de desarrollo expuesta cumpla con la cota de anclaje en viga."
    ],
    "terminationCriterion": "Superficie de contacto rugosa, sana y libre de polvo, con barras derechas y limpias.",
    "associatedControl": "Longitud de desarrollo de barras vertical expuesta (mínimo Ld según cálculo estructural).",
    "evidence": [
      "Checklist de liberación de cabeza de pila",
      "Registro fotográfico"
    ]
  },
  "03.02.01": {
    "code": "03.02.01",
    "name": "Limpieza mecánica y cepillado de armaduras expuestas",
    "level": "Operación",
    "definition": "Eliminación exhaustiva de mortero seco, lechada y óxido suelto adherido a las varillas de acero longitudinales de la pila mediante cepillado con grata de alambre.",
    "scope": "Garantizar el contacto directo entre el acero de refuerzo y el concreto nuevo de la viga de amarre o dado de cimentación para una adherencia óptima.",
    "responsibles": {
      "reception": "Oficial de hierro.",
      "inspection": "Inspector de calidad.",
      "execution": "Cuadrilla de limpieza de acero."
    },
    "materials": [
      "Cepillos de alambre manuales",
      "Pulidora con grata circular de alambre de acero",
      "Agua a presión"
    ],
    "operations": [
      "Cepillar con grata rotativa cada barra en toda su longitud expuesta hasta eliminar la costra.",
      "Lavar con hidrolavadora a presión para desprender partículas de polvo.",
      "Verificar que el acero presente su color metálico característico sin incrustaciones.",
      "Proteger con plástico si el vaciado de viga no se realiza el mismo día."
    ],
    "terminationCriterion": "Armaduras libres de lechada, óxido suelto, grasa o cualquier contaminante que afecte la adherencia.",
    "associatedControl": "Grado de limpieza superficial según estándar SSPC-SP 2 / SP 3.",
    "evidence": [
      "Checklist de inspección visual de acero",
      "Fotos de varillas limpias"
    ]
  },
  "03.02.02": {
    "code": "03.02.02",
    "name": "Tratamiento de rugosidad en junta fría de cabeza de pila",
    "level": "Operación",
    "definition": "Generación de una rugosidad intencional mínima de 6 mm (amplitud de rugosidad según NSR-10 C.11.7.9) en la cara superior de concreto de la pila mediante picado o escarificado.",
    "scope": "La rugosidad mecánica garantiza la transferencia de cortante por fricción (shear friction) entre la pila y la viga de amarre monolítica.",
    "responsibles": {
      "reception": "Residente estructural.",
      "inspection": "Interventoría técnica.",
      "execution": "Oficiales de picado."
    },
    "materials": [
      "Cincel de punta estrella",
      "Martillo picador neumático liviano",
      "Regla de perfil de rugosidad"
    ],
    "operations": [
      "Picar sistemáticamente la superficie de concreto hasta retirar la capa superficial de pasta.",
      "Exponer la cara de los agregados gruesos sin descalzarlos ni aflojarlos de la matriz.",
      "Comprobar que los valles y crestas de rugosidad alcancen una amplitud mínima de 6 mm.",
      "Lavar exhaustivamente con chorro de agua a presión para retirar finos."
    ],
    "terminationCriterion": "Superficie de concreto rugosa con amplitud ≥ 6 mm conforme a NSR-10 C.11.7.9.",
    "associatedControl": "Medición de la rugosidad superficial y eliminación completa de lechada superficial.",
    "evidence": [
      "Protocolo de inspección de junta de construcción",
      "Registro fotográfico macro"
    ]
  },
  "03.02.03": {
    "code": "03.02.03",
    "name": "Aplicación de puente de adherencia epóxico o lechada polimérica",
    "level": "Operación",
    "definition": "Imprimación de la junta de contacto con un adhesivo epóxico de dos componentes para pega de concreto fresco a endurecido (tipo Sikadur 32 Primer o equivalente) cuando sea exigido.",
    "scope": "Mezcla homogénea de componentes A y B, aplicación con brocha sobre superficie seca o húmeda (según ficha) y vaciado de concreto dentro del tiempo abierto (pot life) del producto.",
    "responsibles": {
      "reception": "Almacenista.",
      "inspection": "Inspector de calidad y residente.",
      "execution": "Aplicador calificado de productos químicos."
    },
    "materials": [
      "Adhesivo epóxico estructural bicomponente",
      "Brochas de cerda dura",
      "Disolvente epóxico para limpieza de herramientas",
      "Taladro mezclador"
    ],
    "operations": [
      "Verificar que la superficie esté saturada superficialmente seca (SSS) o seca según la ficha técnica.",
      "Dosificar y mezclar los componentes A y B con taladro a bajas revoluciones durante 3 minutos.",
      "Pintar la cabeza de la pila con brocha aplicando una película continua sin dejar empozamientos.",
      "Vigilar que el vaciado del concreto de la viga ocurra estrictamente mientras el epóxico esté fresco y pegajoso."
    ],
    "terminationCriterion": "Puente de adherencia aplicado uniformemente y cubierto con concreto fresco dentro del tiempo abierto.",
    "associatedControl": "Control riguroso del tiempo abierto (pot life) y temperatura ambiental.",
    "evidence": [
      "Ficha técnica del producto",
      "Certificado de lote",
      "Registro de hora de aplicación y vaciado"
    ]
  },
  "04.01.01": {
    "code": "04.01.01",
    "name": "Trazado de ejes estructurales y ancho de vigas de amarre",
    "level": "Operación",
    "definition": "Materialización en campo de los ejes alfanuméricos del proyecto sobre puentes de madera (caballetes) y bajada de plomadas para delimitar los costados de las vigas.",
    "scope": "Trazado con estación total, cordeles de nylon y pintura reflectiva sobre el solado o terreno de los anchos de viga (b) especificados en planos de detalle.",
    "responsibles": {
      "reception": "Residente de cimentación.",
      "inspection": "Topógrafo de interventoría.",
      "execution": "Comisión de topografía de obra."
    },
    "materials": [
      "Estación total de 2 segundos",
      "Prismas y jalones",
      "Puentes de madera de replanteo",
      "Alambre de nylon y tiza/pintura"
    ],
    "operations": [
      "Instalar y verificar coordenadas de caballetes de madera fuera del área de excavación.",
      "Trazar los ejes principales longitudinales y transversales con estación total.",
      "Bajar los alineamientos al fondo de la zanja mediante plomada láser o de bronce.",
      "Pintar las líneas de ancho teórico de las vigas indicando recubrimientos libres."
    ],
    "terminationCriterion": "Ejes y bordes de vigas marcados con precisión milimétrica (error < 3 mm).",
    "associatedControl": "Tolerancias geométricas de replanteo según norma ACI 117 / NSR-10.",
    "evidence": [
      "Cartera de topografía de replanteo",
      "Registro fotográfico de ejes marcados"
    ]
  },
  "04.01.02": {
    "code": "04.01.02",
    "name": "Verificación de cotas de rasante y pendientes de zanjas",
    "level": "Operación",
    "definition": "Medición altimétrica de las cotas de fondo de zanja, espesor de solado y pendiente hacia cajas de paso para evitar contrapendientes o variaciones en la altura útil de la viga.",
    "scope": "Nivelación geométrica cerrada con nivel óptico referenciado al BM principal del proyecto.",
    "responsibles": {
      "reception": "Topógrafo.",
      "inspection": "Inspector estructural.",
      "execution": "Auxiliar de topografía y oficiales de tierra."
    },
    "materials": [
      "Nivel óptico de precisión",
      "Mira milimétrica de aluminio",
      "Estacas y puntillas de acero"
    ],
    "operations": [
      "Realizar lectura de mira en el BM de control y calcular cota de visual.",
      "Tomar lecturas de nivel en los nudos de cruce y cada 5 metros a lo largo de las vigas.",
      "Marcar la cota superior del solado de limpieza en los costados de la zanja.",
      "Autorizar el vaciado del solado una vez comprobada la profundidad requerida."
    ],
    "terminationCriterion": "Cotas de fondo de viga conformes a planos con tolerancia máxima ±5 mm.",
    "associatedControl": "Error de cierre altimétrico del circuito topográfico menor a 3 mm.",
    "evidence": [
      "Planilla de nivelación cerrada",
      "Acta de liberación topográfica de zanjas"
    ]
  },
  "05.02.01": {
    "code": "05.02.01",
    "name": "Localización y fijación de mangas pasamuros en vigas",
    "level": "Operación",
    "definition": "Ubicación precisa de camisas cilíndricas de PVC o metálicas a través del alma de las vigas de amarre para permitir el paso de tuberías hidrosanitarias sin dañar el concreto.",
    "scope": "La manga debe ubicarse estrictamente en el tercio central de la viga (donde el cortante es mínimo) y respetando las distancias mínimas a barras de acero según NSR-10 C.6.3.",
    "responsibles": {
      "reception": "Residente hidrosanitario.",
      "inspection": "Residente estructural e interventoría.",
      "execution": "Oficiales de plomería y armadores."
    },
    "materials": [
      "Mangas de tubería PVC sanitaria de diámetro mayor a la red",
      "Alambre galvanizado de amarre",
      "Espuma de poliuretano expansiva"
    ],
    "operations": [
      "Identificar en planos coordinados la cota y abscisa exacta del cruce de tubería.",
      "Verificar que el diámetro del pase no exceda 1/3 del peralte de la viga de amarre.",
      "Fijar firmemente la manga a la armadura con alambre para evitar flotación o desplazamiento durante el vaciado.",
      "Sellar temporalmente los extremos de la manga con tapas para impedir el ingreso de concreto."
    ],
    "terminationCriterion": "Mangas instaladas en posición de plano, aseguradas rígidamente y selladas.",
    "associatedControl": "Posición vertical y horizontal de pases conforme a especificaciones estructurales.",
    "evidence": [
      "Plano récord de pases en cimentación",
      "Registro fotográfico antes de encofrar"
    ]
  },
  "05.02.02": {
    "code": "05.02.02",
    "name": "Sellado hermético de bocas de tubería contra lechada",
    "level": "Operación",
    "definition": "Protección de los extremos abiertos de tuberías sanitarias, eléctricas o de gas que atraviesan o terminan en elementos de cimentación para evitar obstrucciones por concreto.",
    "scope": "Colocación de tapones roscados, tapas de PVC soldadas temporalmente o sellado con cinta adhesiva industrial reforzada.",
    "responsibles": {
      "reception": "Oficial plomero.",
      "inspection": "Inspector de calidad.",
      "execution": "Cuadrilla de instalaciones embebidas."
    },
    "materials": [
      "Tapones de PVC tipo soldar/roscar",
      "Cinta de ductos de alta adherencia",
      "Bolsas plásticas de polietileno grueso"
    ],
    "operations": [
      "Limpiar las bocas de salida de todas las tuberías instaladas en la zona de vaciado.",
      "Colocar tapón hermético garantizando que resista la presión y empuje de la masa de concreto.",
      "Envolver adicionalmente con cinta de ducto y bolsa plástica para fácil retiro posterior.",
      "Verificar que ningún extremo quede abierto o desprotegido antes de dar la orden de fundición."
    ],
    "terminationCriterion": "100% de bocas de tuberías selladas herméticamente y libres de suciedad.",
    "associatedControl": "Inspección visual antes del vaciado y prueba de paso de sonda posterior.",
    "evidence": [
      "Checklist de protección de ductos",
      "Fotos de tuberías selladas"
    ]
  },
  "05.02.03": {
    "code": "05.02.03",
    "name": "Instalación de refuerzo perimetral diagonal en aberturas",
    "level": "Operación",
    "definition": "Colocación de barras diagonales de acero corrugado (mínimo 2 barras No. 4 a 45°) en las esquinas y alrededor de pases de tubería de diámetro superior a 4 pulgadas.",
    "scope": "Refuerzo de compensación sísmica para absorber concentraciones de esfuerzos de tracción diagonal generadas por la discontinuidad geométrica según NSR-10.",
    "responsibles": {
      "reception": "Residente estructural.",
      "inspection": "Supervisor estructural e interventoría.",
      "execution": "Armadores de hierro."
    },
    "materials": [
      "Barras corrugadas Grado 60 (diámetro según plano)",
      "Alambre recocido calibre 18",
      "Separadores plásticos"
    ],
    "operations": [
      "Figurar las barras diagonales con patines de anclaje a 90° conforme al detalle estructural.",
      "Amarrar las barras a 45° en las cuatro esquinas del pase o alrededor del pasamuros.",
      "Garantizar el recubrimiento libre de concreto entre la barra diagonal y el encofrado.",
      "Someter a inspección formal antes de autorizar el cierre de testeros de la viga."
    ],
    "terminationCriterion": "Refuerzo diagonal colocado rígidamente según plano de detalle estructural.",
    "associatedControl": "Comprobación de diámetro, longitud de empalme y fijación de diagonales.",
    "evidence": [
      "Detalle estructural en plano aprobado",
      "Protocolo de liberación de acero con pases"
    ]
  },
  "05.03.01": {
    "code": "05.03.01",
    "name": "Cruce dimensional entre planos hidrosanitarios y estructurales",
    "level": "Operación",
    "definition": "Superposición digital y confrontación en mesa técnica de los trazados de redes de aguas residuales, lluvias y eléctricas contra vigas de amarre y cimientos.",
    "scope": "Identificación temprana de interferencias físicas (clash detection), colisiones con estribos y definición de pases obligatorios para evitar perforaciones post-fundición.",
    "responsibles": {
      "reception": "Coordinador técnico de proyecto.",
      "inspection": "Diseñador estructural y calculista hidrosanitario.",
      "execution": "Residente técnico y modelador BIM."
    },
    "materials": [
      "Modelos BIM federados (Navisworks / Revit)",
      "Planos estructurales y de redes superpuestos",
      "Matriz de interferencias"
    ],
    "operations": [
      "Superponer las capas de cimentación y redes sanitarias en el visor de planos.",
      "Identificar puntos donde las pendientes de tubería interfieran con armaduras de acero.",
      "Ajustar cotas o generar pases con autorización escrita del calculista estructural.",
      "Emitir plano coordinado firmado \"Aprobado para vaciado\"."
    ],
    "terminationCriterion": "Cero interferencias no resueltas entre redes y estructura de cimentación.",
    "associatedControl": "Validación de distancias mínimas reglamentarias entre tuberías y refuerzo principal.",
    "evidence": [
      "Plano de coordinación de redes y cimentación",
      "Acta de comité técnico de coordinación"
    ]
  },
  "05.03.02": {
    "code": "05.03.02",
    "name": "Protocolo de liberación conjunta antes del vaciado de concreto",
    "level": "Operación",
    "definition": "Inspección final en el frente de obra realizada conjuntamente por los residentes estructural, hidrosanitario, eléctrico y la interventoría antes de vaciar las vigas.",
    "scope": "Firma mancomunada del formato de autorización de vaciado que certifica que las redes están completas, probadas y que la estructura está conforme.",
    "responsibles": {
      "reception": "Director de obra.",
      "inspection": "Interventoría técnica multidisciplinaria.",
      "execution": "Residentes de estructura e instalaciones."
    },
    "materials": [
      "Formato único de liberación de vaciado",
      "Cámara fotográfica",
      "Planos aprobados de coordinación"
    ],
    "operations": [
      "Recorrer todas las zanjas y tramos de viga a vaciar verificando redes y acero.",
      "Constatar que las pruebas de estanqueidad de tuberías hayan sido aprobadas.",
      "Verificar que los pases no hayan desplazado los estribos de confinamiento.",
      "Firmar el acta de liberación de vaciado autorizando el pedido de concreto a planta."
    ],
    "terminationCriterion": "Formato de liberación de vaciado firmado por todos los responsables técnicos.",
    "associatedControl": "Cumplimiento del 100% de ítems de la lista de chequeo previa a fundición.",
    "evidence": [
      "Protocolo de liberación multidiscliplinario firmado",
      "Permiso formal de vaciado"
    ]
  },
  "06.01.01": {
    "code": "06.01.01",
    "name": "Limpieza, perfilado y nivelación de zanjas de cimentación",
    "level": "Operación",
    "definition": "Adecuación geométrica final de las paredes laterales y fondo de las excavaciones donde se alojarán las vigas de amarre y dados de cimentación.",
    "scope": "Perfilado manual con pala recta, retiro de derrumbes, aspirado de lodos y rectificación de esquinas vivas según cotas topográficas.",
    "responsibles": {
      "reception": "Oficial de excavación.",
      "inspection": "Topógrafo e inspector estructural.",
      "execution": "Cuadrilla de tierra y perfilado."
    },
    "materials": [
      "Palas cuadradas",
      "Barras metálicas de descarne",
      "Carretillas",
      "Cintas métricas"
    ],
    "operations": [
      "Verificar los alineamientos de zanja proyectados desde los caballetes de replanteo.",
      "Perfilar a plomo las paredes verticales de tierra para garantizar el ancho de viga.",
      "Nivelar el fondo de la zanja retirando todo suelo suelto o desmoronado.",
      "Sellar y compactar suavemente el fondo con pisón manual de mano."
    ],
    "terminationCriterion": "Zanja perfilada a dimensiones teóricas, fondo nivelado y libre de escombros.",
    "associatedControl": "Tolerancia en ancho de zanja: +20 mm / -0 mm respecto a planos.",
    "evidence": [
      "Verificación topográfica de dimensiones de zanja",
      "Registro fotográfico"
    ]
  },
  "06.01.02": {
    "code": "06.01.02",
    "name": "Colocación de solado de limpieza en concreto pobre (f'c 14 MPa)",
    "level": "Operación",
    "definition": "Vaciado de una base de concreto simple de 5 cm de espesor sobre el fondo de la zanja para aislar el acero de refuerzo de la humedad y contaminación del suelo natural.",
    "scope": "Vaciado uniforme, reglado y enrasado para crear una superficie de trabajo rígida y limpia donde trazar los ejes y apoyar las silletas de recubrimiento.",
    "responsibles": {
      "reception": "Residente de cimentación.",
      "inspection": "Inspector de calidad e interventoría.",
      "execution": "Cuadrilla de concreto de obra."
    },
    "materials": [
      "Concreto f'c 14 MPa (2.000 psi)",
      "Regla de aluminio de 3 m",
      "Llana de madera"
    ],
    "operations": [
      "Colocar maestras o puntos de nivel cada 3 metros para garantizar espesor mínimo de 50 mm.",
      "Verter la mezcla de concreto pobre a lo largo de toda la zanja.",
      "Reglar y allanar con llana de madera para obtener un acabado plano y nivelado.",
      "Curar con agua durante 24 horas antes de autorizar el ingreso de cuadrillas de acero."
    ],
    "terminationCriterion": "Solado continuo de espesor uniforme ≥ 50 mm, fraguado y limpio.",
    "associatedControl": "Comprobación de espesor de solado mediante clavijas de nivel.",
    "evidence": [
      "Remisión de concreto de solado",
      "Registro de inspección de solado terminado"
    ]
  },
  "06.02.01": {
    "code": "06.02.01",
    "name": "Armado e izaje de canastas de acero longitudinal",
    "level": "Operación",
    "definition": "Ensamble de las barras longitudinales superiores e inferiores de las vigas de amarre conforme a los diámetros, longitudes y traslapes del despiece estructural.",
    "scope": "Colocación sobre caballetes de armado o directamente en zanja, respetando las zonas de traslape reglamentarias (fuera de las zonas de máximo momento).",
    "responsibles": {
      "reception": "Residente de acero.",
      "inspection": "Inspector de calidad e interventoría.",
      "execution": "Oficiales armadores de hierro."
    },
    "materials": [
      "Barras corrugadas W60 (No. 4 a No. 8)",
      "Alambre negro recocido calibre 18",
      "Grúa telescópica / torre grúa con eslingas"
    ],
    "operations": [
      "Identificar la viga en el plano estructural y seleccionar el paquete de barras rotulado.",
      "Disponer las barras superiores e inferiores sobre soportes de armado.",
      "Amarrar con nudo de corbata o cruzado las barras a los estribos guía.",
      "Izar con eslingas de dos ramales y descender suavemente la canasta dentro de la zanja sobre el solado."
    ],
    "terminationCriterion": "Canasta longitudinal posicionada en zanja, alineada y con traslapes según NSR-10 C.12.",
    "associatedControl": "Longitud de empalmes por traslape verificada contra tabla de diseño (mínimo 40 a 50 diámetros).",
    "evidence": [
      "Planilla de control de figuración de acero",
      "Protocolo de inspección de acero longitudinal"
    ]
  },
  "06.02.02": {
    "code": "06.02.02",
    "name": "Colocación y amarre de estribos cerrados con ganchos a 135°",
    "level": "Operación",
    "definition": "Instalación de estribos cerrados de confinamiento sísmico a lo largo de la viga, alternando la posición de los ganchos sísmicos a 135° en esquinas opuestas.",
    "scope": "Distribución estricta según espaciamientos especificados en planos: zona confinada (S1 = 7.5 - 10 cm) en extremos y zona no confinada (S2 = 15 - 20 cm) en centro.",
    "responsibles": {
      "reception": "Oficial armador.",
      "inspection": "Supervisor estructural.",
      "execution": "Cuadrilla de armadores."
    },
    "materials": [
      "Estribos figurados con gancho a 135° y extensión de 6 diámetros o 75 mm",
      "Alambre recocido calibre 18",
      "Cinta métrica metálica"
    ],
    "operations": [
      "Marcar con tiza sobre las barras longitudinales la modulación exacta de los estribos.",
      "Distribuir los estribos verificando la densidad requerida en las zonas de confinamiento.",
      "Amarrar firmemente cada estribo en las cuatro esquinas con alambre doble.",
      "Verificar que los ganchos queden alternados arriba y abajo a lo largo del vano."
    ],
    "terminationCriterion": "Estribos colocados a distancias de diseño con ganchos a 135° completamente amarrados.",
    "associatedControl": "Espaciamiento de estribos con tolerancia máxima ±10 mm respecto a plano.",
    "evidence": [
      "Registro de conteo y espaciamiento de estribos",
      "Fotos de nudos de confinamiento"
    ]
  },
  "06.02.03": {
    "code": "06.02.03",
    "name": "Instalación de silletas de concreto para recubrimiento de 75 mm",
    "level": "Operación",
    "definition": "Colocación de separadores rígidos de mortero de alta resistencia o plásticos certificados bajo y a los lados de la canasta de acero para garantizar el recubrimiento libre.",
    "scope": "Para elementos de concreto en contacto permanente con el suelo o fundidos contra tierra, la norma NSR-10 C.7.7 exige un recubrimiento libre mínimo de 75 mm (7.5 cm).",
    "responsibles": {
      "reception": "Almacenista.",
      "inspection": "Inspector de calidad e interventoría.",
      "execution": "Armadores de hierro."
    },
    "materials": [
      "Silletas o dados de mortero f'c ≥ 28 MPa de 75x75 mm con alambre incorporado",
      "Separadores plásticos tipo torre"
    ],
    "operations": [
      "Instalar dados de concreto bajo la armadura inferior a razón de 1 separador por metro lineal.",
      "Amarrar los dados a las barras longitudinales para evitar que se vuelquen durante el vaciado.",
      "Colocar separadores laterales entre el acero y los costados de formaleta o zanja.",
      "Verificar con flexómetro que en ningún punto el acero quede a menos de 75 mm del fondo o paredes."
    ],
    "terminationCriterion": "Recubrimiento libre de 75 mm garantizado en toda la longitud de las vigas.",
    "associatedControl": "Medición física del recubrimiento con calibrador o regla antes de vaciar.",
    "evidence": [
      "Checklist de verificación de recubrimientos",
      "Fotografía de silletas instaladas"
    ]
  },
  "06.03.01": {
    "code": "06.03.01",
    "name": "Montaje y alineación de paneles laterales de formaleta",
    "level": "Operación",
    "definition": "Ensamble y posicionamiento de tableros de madera modular o paneles metálicos en los costados de la viga cuando el terreno no actúa como encofrado natural.",
    "scope": "Fijación de paneles a las cotas de replanteo, asegurando la estanqueidad en las juntas para evitar pérdida de lechada de cemento durante la vibración.",
    "responsibles": {
      "reception": "Oficial formaletero.",
      "inspection": "Residente estructural.",
      "execution": "Cuadrilla de formaleteros."
    },
    "materials": [
      "Tableros de triplay fenólico de 15 mm / paneles metálicos",
      "Puntales y listones de madera",
      "Clavos de 2 y 2.5 pulgadas",
      "Espuma selladora de juntas"
    ],
    "operations": [
      "Embadurnar las caras de contacto con desmoldante antes de colocar los paneles.",
      "Ubicar los paneles sobre las líneas de replanteo trazadas en el solado.",
      "Unir los paneles adyacentes mediante grapas o corbatas asegurando alineación recta.",
      "Comprobar la plomada de los costados con nivel de mano o plomada de albañil."
    ],
    "terminationCriterion": "Costados de formaleta montados, alineados, a plomo y herméticos.",
    "associatedControl": "Tolerancia en ancho interno de la viga: +5 mm / -3 mm.",
    "evidence": [
      "Acta de liberación geométrica de encofrados",
      "Fotos de formaleta armada"
    ]
  },
  "06.03.02": {
    "code": "06.03.02",
    "name": "Instalación de tensores, separadores y diagonales de soporte",
    "level": "Operación",
    "definition": "Colocación de riostras de madera, tornapuntas a 45° clavadas a estacas en tierra y corbatas tensoras con separador interno para resistir el empuje hidrostático del concreto.",
    "scope": "Arriostramiento lateral rígido para impedir el abombamiento o desalineación de los encofrados durante el vaciado y vibrado continuo.",
    "responsibles": {
      "reception": "Maestro de formaleta.",
      "inspection": "Inspector de seguridad y calidad.",
      "execution": "Oficiales formaleteros."
    },
    "materials": [
      "Tornapuntas de madera de 2x3 pulgadas",
      "Estacas de madera dura de 50 cm",
      "Corbatas tensoras con tuerca mariposa"
    ],
    "operations": [
      "Clavar estacas firmes en el terreno a 1.2 metros del borde de la zanja.",
      "Instalar tornapuntas diagonales a 45° cada 80 cm a lo largo de ambos costados.",
      "Colocar separadores de madera o concreto en la parte superior para fijar el ancho exacto.",
      "Apretar las corbatas tensoras verificando que la formaleta no sufra pandeo."
    ],
    "terminationCriterion": "Sistema de soporte rígido, indeformable y seguro ante presiones de vaciado.",
    "associatedControl": "Verificación de rigidez por empuje manual y ausencia de holguras.",
    "evidence": [
      "Checklist de estabilidad de encofrados",
      "Registro fotográfico"
    ]
  },
  "06.03.03": {
    "code": "06.03.03",
    "name": "Aplicación de desmoldante biodegradable en caras de contacto",
    "level": "Operación",
    "definition": "Aspersión homogénea de un agente desencofrante químico de base vegetal sobre la cara interior de los paneles de encofrado antes de su colocación definitiva.",
    "scope": "El desmoldante evita la adherencia del concreto a la madera o metal, facilitando el desencofrado limpio y garantizando una superficie lisa sin manchas ni descascaramientos.",
    "responsibles": {
      "reception": "Almacenista.",
      "inspection": "Inspector ambiental y residente.",
      "execution": "Ayudante de formaleta."
    },
    "materials": [
      "Desmoldante químico biodegradable libre de solventes (tipo SikaForm / Euco)",
      "Bomba fumigadora de espalda con boquilla cónica"
    ],
    "operations": [
      "Limpiar previamente cualquier residuo de concreto seco de los tableros.",
      "Aspersar una película muy delgada y uniforme de desmoldante sobre las caras internas.",
      "Evitar escurrimientos o empozamientos del producto en el fondo de la formaleta.",
      "Cuidar rigurosamente que el desmoldante NO entre en contacto con el acero de refuerzo."
    ],
    "terminationCriterion": "Película homogénea aplicada en encofrados sin contaminación del acero de refuerzo.",
    "associatedControl": "Inspección visual de ausencia de aceite sobre las varillas corrugadas.",
    "evidence": [
      "Ficha técnica y ambiental del desmoldante",
      "Inspección previa al cierre"
    ]
  },
  "06.04.01": {
    "code": "06.04.01",
    "name": "Recepción, ensayo de revenimiento (slump) y toma de cilindros",
    "level": "Operación",
    "definition": "Control de calidad al camión mixer a su llegada a obra: verificación de remisión, tiempo desde cargue (< 90 minutos), medición de asentamiento con cono de Abrams y moldeo de probetas.",
    "scope": "El concreto no conforme en asentamiento o con tiempo excedido es rechazado de inmediato sin descargue conforme a NSR-10 C.5.6.",
    "responsibles": {
      "reception": "Inspector de calidad.",
      "inspection": "Supervisor técnico independiente e interventoría.",
      "execution": "Laboratorista de control de calidad."
    },
    "materials": [
      "Cono de Abrams graduado",
      "Termómetro de inmersión digital",
      "Moldes cilíndricos de 10x20 cm",
      "Varilla lisa punta redondeada"
    ],
    "operations": [
      "Revisar la remisión de la mixer (hora de cargue, volumen, f'c 28 MPa, tipo de cemento).",
      "Tomar muestra intermedia de concreto del canalón tras descargar 0.5 m³ iniciales.",
      "Llenar el cono en tres capas apisonando 25 veces por capa y medir el asentamiento obtenido.",
      "Verificar temperatura de la mezcla (entre 10°C y 32°C) y moldear mínimo 4 cilindros por viaje."
    ],
    "terminationCriterion": "Asentamiento dentro del rango especificado (slump 6\" a 8\" ± 1\") y probetas rotuladas.",
    "associatedControl": "Rechazo automático de mixers con adición de agua no autorizada en obra.",
    "evidence": [
      "Planilla de ensayo de slump y temperatura",
      "Remisión firmada con hora de recepción"
    ]
  },
  "06.04.02": {
    "code": "06.04.02",
    "name": "Vaciado por capas uniformes y vibrado mecánico de inmersión",
    "level": "Operación",
    "definition": "Colocación continua del concreto premezclado mediante bomba telescópica en capas horizontales no mayores a 40 cm, seguido de vibrado de inmersión para eliminar vacíos de aire.",
    "scope": "Inserción vertical del cabezal de vibrador (diámetro 1.5 a 2 pulgadas) a intervalos regulares, penetrando 10 cm en la capa inferior sin tocar el acero ni la formaleta.",
    "responsibles": {
      "reception": "Residente de cimentación.",
      "inspection": "Inspector estructural.",
      "execution": "Cuadrilla de vaciado (manguerero, vibradores y oficiales)."
    },
    "materials": [
      "Bomba de concreto pluma o estacionaria",
      "Vibradores de concreto a gasolina/eléctricos de alta frecuencia",
      "Palas y botas pantaneras"
    ],
    "operations": [
      "Descargar el concreto a velocidad controlada manteniendo la manguera cerca del fondo (caída < 1.5 m).",
      "Distribuir en capas de 30 a 40 cm de espesor a lo largo de la viga.",
      "Insertar el vibrador verticalmente cada 40 cm durante 5 a 15 segundos hasta ver brillo superficial.",
      "Retirar el vibrador lentamente para permitir que la masa cierre el orificio dejado por la aguja."
    ],
    "terminationCriterion": "Concreto compactado uniformemente, sin segregación y cubriendo totalmente las armaduras.",
    "associatedControl": "Tiempo de vibrado controlado para evitar exudación y segregación de agregados.",
    "evidence": [
      "Reporte de fundición con volumen colocado",
      "Registro fotográfico del vaciado"
    ]
  },
  "06.04.03": {
    "code": "06.04.03",
    "name": "Enrasado a cota de rasante y acabado rugoso para junta de muro",
    "level": "Operación",
    "definition": "Nivelación superficial del concreto de la viga a la cota teórica de fondo de muro portante DMO, dejando la superficie con rugosidad intencional para junta de construcción.",
    "scope": "Enrasado con regla de aluminio guiada por las marcas de nivel de la formaleta, seguido de rayado superficial con rastrillo o cepillo metálico en la huella del muro.",
    "responsibles": {
      "reception": "Oficial concretero.",
      "inspection": "Topógrafo e interventoría.",
      "execution": "Cuadrilla de acabado de concreto."
    },
    "materials": [
      "Regla de aluminio de 2.5 m",
      "Llana de madera",
      "Rastrillo o peine metálico de rayado"
    ],
    "operations": [
      "Cortar el exceso de concreto con regla enrasadora apoyada en los testeros de encofrado.",
      "Comprobar la cota de rasante superior con nivel topográfico en varios puntos.",
      "Pasar llana de madera para emparejar la superficie alrededor de los arranques de acero.",
      "Rayar transversalmente con rastrillo la zona donde apoyará el muro para garantizar trabazón mecánica."
    ],
    "terminationCriterion": "Cota de rasante en tolerancia ±5 mm y superficie rayada rugosa lista para muro.",
    "associatedControl": "Control altimétrico de rasante superior de vigas de cimentación.",
    "evidence": [
      "Cartera topográfica de cotas de viga fundida",
      "Fotos de acabado rugoso en junta"
    ]
  },
  "06.05.01": {
    "code": "06.05.01",
    "name": "Desencofrado lateral cuidadoso sin desportillar bordes",
    "level": "Operación",
    "definition": "Retiro paulatino de los paneles laterales de encofrado una vez alcanzada la resistencia mínima para que el concreto soporte su propio peso sin deformaciones (mínimo 24 horas).",
    "scope": "Desajuste de cuñas y tensores con palancas de madera, evitando impactos o golpes directos con barras de hierro que fracturen las aristas superiores de la viga.",
    "responsibles": {
      "reception": "Maestro de formaleta.",
      "inspection": "Inspector de calidad e interventoría.",
      "execution": "Cuadrilla de desencofrado."
    },
    "materials": [
      "Palancas y cuñas de madera",
      "Martillo de goma",
      "Carretillas para transporte de paneles"
    ],
    "operations": [
      "Verificar que hayan transcurrido mínimo 24 horas desde la finalización del vaciado.",
      "Retirar tornapuntas, estacas y tuercas de las corbatas tensoras.",
      "Desprender los paneles suavemente haciendo palanca únicamente en puntos autorizados.",
      "Limpiar de inmediato los paneles desencofrados y apilarlos en la zona de acopio."
    ],
    "terminationCriterion": "Formaleta retirada totalmente sin daños en el concreto ni desportilladuras.",
    "associatedControl": "Inspección visual inmediata de las caras de la viga verificando ausencia de hormigueros.",
    "evidence": [
      "Acta de autorización de desencofrado lateral",
      "Checklist visual post-desencofrado"
    ]
  },
  "06.05.02": {
    "code": "06.05.02",
    "name": "Curado húmedo continuo durante 7 días y membrana de curado",
    "level": "Operación",
    "definition": "Mantenimiento de la humedad y temperatura óptimas del concreto recién fundido mediante aspersión continua de agua o aplicación de compuesto formador de membrana (ASTM C309).",
    "scope": "El curado temprano es crítico durante los primeros 7 días para evitar la fisuración por retracción plástica y garantizar el desarrollo completo de la resistencia a compresión.",
    "responsibles": {
      "reception": "Residente de calidad.",
      "inspection": "Interventoría técnica.",
      "execution": "Oficial de curado de obra."
    },
    "materials": [
      "Agua limpia potable",
      "Mangueras de riego con aspersor",
      "Compuesto de curado base parafina/acrílico",
      "Mantas de geotextil no tejido"
    ],
    "operations": [
      "Iniciar el curado por aspersión inmediatamente después del fraguado inicial (aprox. 4 a 6 horas).",
      "Cubrir las caras expuestas con geotextil saturado de agua manteniendo humedad continua.",
      "Alternativamente, aplicar con aspersora una capa uniforme de membrana de curado a razón de 5 m²/litro.",
      "Mantener el proceso de humectación ininterrumpido durante mínimo 7 días consecutivos."
    ],
    "terminationCriterion": "Curado continuo verificado durante 7 días conforme a NSR-10 C.5.11.",
    "associatedControl": "Control diario del estado de humedad de las mantas o integridad de la membrana.",
    "evidence": [
      "Bitácora diaria de curado de elementos",
      "Certificado de calidad del curador químico"
    ]
  }
};
