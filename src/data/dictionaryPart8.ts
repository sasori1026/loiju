import { TechnicalDictionaryEntry } from '../types';

export const DICTIONARY_PART_8: Record<string, TechnicalDictionaryEntry> = {
  "07.02.01": {
    "code": "07.02.01",
    "name": "Posicionamiento y anclaje de dovelas de arranque de muros DMO",
    "level": "Operación",
    "definition": "Inserción y anclaje vertical de barras de refuerzo corrugadas Grado 60 en las vigas de cimentación con pata de anclaje a 90° embebida bajo la armadura superior.",
    "scope": "Las dovelas deben materializar exactamente el eje del muro de concreto portante, garantizando la longitud de desarrollo (Ld) y la longitud de traslape según NSR-10 C.12.",
    "responsibles": {
      "reception": "Residente de acero.",
      "inspection": "Inspector estructural e interventoría.",
      "execution": "Oficiales armadores de hierro."
    },
    "materials": [
      "Barras corrugadas W60 (No. 4, No. 5 según diseño)",
      "Alambre recocido calibre 18",
      "Plantillas de madera o metálicas para espaciamiento"
    ],
    "operations": [
      "Presentar la plantilla de modulación de arranques sobre la armadura de la viga.",
      "Colocar las dovelas con su gancho de pata estándar apoyado sobre el acero inferior.",
      "Amarrar con nudo cruzado a las barras longitudinales y estribos de la viga.",
      "Comprobar que la longitud libre de la dovela sobresaliente cumpla con la longitud de traslape de diseño (mínimo 50 diámetros de barra)."
    ],
    "terminationCriterion": "Dovelas ancladas con pata estándar, espaciadas y con longitud libre reglamentaria.",
    "associatedControl": "Comprobación de longitud de traslape vertical y gancho de anclaje inferior.",
    "evidence": [
      "Planilla de figuración de dovelas",
      "Protocolo de inspección de acero en vigas"
    ]
  },
  "07.02.02": {
    "code": "07.02.02",
    "name": "Amarre con alambre recocido a la canasta de viga de amarre",
    "level": "Operación",
    "definition": "Fijación mecánica rígida de cada dovela individual mediante doble vuelta de alambre recocido contra los estribos y barras de la viga para impedir desplazamientos durante el vaciado.",
    "scope": "Aseguramiento en mínimo 3 puntos de contacto dentro del peralte de la viga para soportar la presión del flujo de concreto premezclado y la vibración.",
    "responsibles": {
      "reception": "Oficial armador.",
      "inspection": "Supervisor de calidad.",
      "execution": "Cuadrilla de armadores."
    },
    "materials": [
      "Alambre negro recocido calibre 18",
      "Bichero o pinzas de armador"
    ],
    "operations": [
      "Efectuar amarre con doble vuelta de alambre en el cruce con el acero inferior.",
      "Amarrar en el cruce intermedio y superior de la viga.",
      "Apretar con firmeza doblando las puntas de alambre hacia el interior de la sección.",
      "Verificar rigidez aplicando fuerza manual a cada barra."
    ],
    "terminationCriterion": "Dovelas completamente inmóviles ante empuje manual lateral.",
    "associatedControl": "Inspección de nudos de amarre y ausencia de holguras mecánicas.",
    "evidence": [
      "Checklist de estabilidad de dovelas",
      "Registro fotográfico"
    ]
  },
  "07.02.03": {
    "code": "07.02.03",
    "name": "Verificación de longitudes de empalme por traslape según NSR-10",
    "level": "Operación",
    "definition": "Medición con flexómetro de la altura libre de cada varilla que sobresale por encima de la cota de rasante de la viga para empalmar con la armadura del muro del nivel superior.",
    "scope": "Para barras a tracción clase B en elementos DMO con f'c 21/28 MPa y fy 420 MPa, la longitud mínima de traslape debe ser de 60 a 70 cm para No. 4 y 75 a 90 cm para No. 5.",
    "responsibles": {
      "reception": "Inspector de calidad.",
      "inspection": "Interventoría técnica estructural.",
      "execution": "Topógrafo y residente estructural."
    },
    "materials": [
      "Flexómetro calibrado",
      "Marcador indeleble",
      "Tabla de traslapes NSR-10 de planos"
    ],
    "operations": [
      "Medir la longitud vertical libre desde la cota teórica de rasante hasta el extremo superior de la barra.",
      "Contrastar con la tabla de empalmes especificada en la portada de los planos estructurales.",
      "Marcar con tiza las barras cortas que requieran suplemento de empalme antes de fundir.",
      "Registrar las mediciones en la ficha de control de dovelas."
    ],
    "terminationCriterion": "100% de dovelas con longitud de traslape mayor o igual a la mínima de norma.",
    "associatedControl": "Tolerancia en longitud de traslape: -0 mm / +50 mm.",
    "evidence": [
      "Ficha de medición de arranques de muro",
      "Aval de interventoría"
    ]
  },
  "07.03.01": {
    "code": "07.03.01",
    "name": "Control topográfico de alineación de arranques con estación total",
    "level": "Operación",
    "definition": "Comprobación de la línea teórica de los muros mediante puntería láser de estación total sobre las dovelas antes y después del vaciado del concreto de la viga.",
    "scope": "Garantizar que las dovelas no queden desfasadas del espesor del muro (habitualmente 10 o 12 cm), lo que obligaría a dobleces posteriores no permitidos.",
    "responsibles": {
      "reception": "Topógrafo de obra.",
      "inspection": "Topógrafo de interventoría.",
      "execution": "Comisión de topografía."
    },
    "materials": [
      "Estación total de alta precisión",
      "Mini prisma de replanteo",
      "Plomada óptica"
    ],
    "operations": [
      "Estacionar el equipo topográfico en los puntos de control certificados.",
      "Disparar a los extremos de cada línea de dovelas y registrar las coordenadas X, Y.",
      "Calcular el desvío respecto al eje analítico del plano estructural.",
      "Alinear en tiempo real las barras hasta dejarlas en el eje teórico exacto."
    ],
    "terminationCriterion": "Desviación del eje de dovelas menor a 3 mm respecto al plano.",
    "associatedControl": "Tolerancia de replanteo según norma ACI 117.",
    "evidence": [
      "Cartera de coordenadas de dovelas de arranque",
      "Reporte topográfico"
    ]
  },
  "07.03.02": {
    "code": "07.03.02",
    "name": "Comprobación de verticalidad y separación entre barras",
    "level": "Operación",
    "definition": "Verificación del plomo y espaciamiento entre varillas consecutivas mediante nivel de burbuja y regla milimétrica graduada.",
    "scope": "Asegurar que las barras no interfieran con la colocación de la malla electrosoldada del muro ni con las cajas eléctricas o tuberías sanitarias.",
    "responsibles": {
      "reception": "Oficial armador.",
      "inspection": "Inspector estructural.",
      "execution": "Cuadrilla de armadores."
    },
    "materials": [
      "Nivel de mano tubular de 60 cm",
      "Regla de aluminio graduada",
      "Listón de madera calibrado para espaciamiento"
    ],
    "operations": [
      "Colocar el nivel en ambas direcciones ortogonales sobre cada barra.",
      "Ajustar la plomada de las barras que presenten inclinación.",
      "Comprobar con la regla graduada que la distancia centro a centro coincida con el despiece (típicamente 20 o 25 cm).",
      "Instalar una guía provisional de madera o alambre superior que mantenga el paralelismo."
    ],
    "terminationCriterion": "Barras perfectamente verticales a plomo y con separación conforme a diseño.",
    "associatedControl": "Desviación de verticalidad menor a 1/200 de la altura libre.",
    "evidence": [
      "Registro de verificación de plomo de arranques",
      "Fotos de dovelas aplomadas"
    ]
  },
  "07.04.01": {
    "code": "07.04.01",
    "name": "Instalación de capuchones de seguridad tipo hongo en extremos",
    "level": "Operación",
    "definition": "Colocación obligatoria de protectores plásticos o metálicos de seguridad certificados contra empalamiento en la punta superior de cada barra vertical expuesta.",
    "scope": "Cumplimiento estricto de las normas de seguridad ocupacional (OSHA 1926.701 / Res. 2400) para prevenir lesiones graves o mortales a los operarios en caso de tropiezos o caídas.",
    "responsibles": {
      "reception": "Almacenista SST.",
      "inspection": "Inspector SST e interventoría.",
      "execution": "Cuadrilla de armadores y auxiliar SST."
    },
    "materials": [
      "Capuchones plásticos protectores tipo hongo con alma de acero certificados contra empalamiento",
      "Tablas de madera protectoras perimetrales"
    ],
    "operations": [
      "Inspeccionar que los capuchones cuenten con placa metálica interna anti-penetración.",
      "Insertar a presión un capuchón en la punta de cada dovela vertical.",
      "En tramos continuos, colocar opcionalmente canales de madera en U aseguradas a las barras.",
      "Verificar diariamente que ningún arranque quede desprotegido durante el tránsito de personal."
    ],
    "terminationCriterion": "100% de puntas de acero verticales cubiertas con capuchón certificado.",
    "associatedControl": "Inspección diaria de SST con reporte de cero dovelas desnudas.",
    "evidence": [
      "Ficha técnica de certificación de capuchones",
      "Checklist diario de seguridad"
    ]
  },
  "07.04.02": {
    "code": "07.04.02",
    "name": "Aplicación de protección temporal anticorrosiva en barras expuestas",
    "level": "Operación",
    "definition": "Protección del acero de refuerzo que permanecerá a la intemperie mediante lechada de cemento con polímeros o pintura anticorrosiva de fácil remoción.",
    "scope": "Evitar la formación de herrumbre picante o descamaciones corrosivas en periodos de lluvia prolongados antes del armado de los muros.",
    "responsibles": {
      "reception": "Residente de calidad.",
      "inspection": "Inspector de calidad.",
      "execution": "Cuadrilla de mantenimiento de acero."
    },
    "materials": [
      "Lechada de cemento Portland con aditivo inhibidor de corrosión",
      "Brochas de cerda",
      "Plásticos de polietileno para encamisado"
    ],
    "operations": [
      "Limpiar previamente cualquier residuo de polvo o barro de las varillas.",
      "Aplicar una capa delgada de lechada inhibidora sobre el fuste de las barras.",
      "Encamisar con fundas plásticas si se prevén periodos de suspensión de frentes mayores a 15 días.",
      "Verificar la adherencia y estado del recubrimiento protector."
    ],
    "terminationCriterion": "Acero protegido sin presencia de óxido perjudicial ni picaduras superficiales.",
    "associatedControl": "Inspección visual de ausencia de corrosión picante según norma ASTM A706.",
    "evidence": [
      "Ficha de preservación de acero expuesto",
      "Registro fotográfico"
    ]
  },
  "07.05.01": {
    "code": "07.05.01",
    "name": "Inspección técnica visual y dimensional de dovelas",
    "level": "Operación",
    "definition": "Revisión final exhaustiva punto por punto del conjunto de arranques de muros antes de autorizar el vaciado del concreto de la viga de amarre.",
    "scope": "Verificación de cantidad de barras por muro, diámetros, posición respecto a esquinas y vanos de puertas, rigidez del amarre y limpieza general.",
    "responsibles": {
      "reception": "Residente estructural.",
      "inspection": "Inspector de calidad e interventoría.",
      "execution": "Maestro general y oficial armador."
    },
    "materials": [
      "Planos de despiece estructural aprobados",
      "Flexómetro",
      "Formato de liberación de acero"
    ],
    "operations": [
      "Confrontar visualmente cada paquete de dovelas contra el plano de muros del piso.",
      "Verificar que en los extremos de muro existan las barras de confinamiento requeridas.",
      "Comprobar que en los vanos de puertas no se hayan instalado dovelas indebidas.",
      "Limpiar las varillas retirando salpicaduras de barro o tierra."
    ],
    "terminationCriterion": "Conformidad total de cantidad, geometría y especificación del acero de arranque.",
    "associatedControl": "Lista de chequeo de armadura de dovelas conforme al 100%.",
    "evidence": [
      "Checklist de inspección dimensional de dovelas",
      "Fotos de conjunto"
    ]
  },
  "07.05.02": {
    "code": "07.05.02",
    "name": "Firma de acta de liberación formal para vaciado de vigas",
    "level": "Operación",
    "definition": "Suscripción del protocolo formal de liberación técnica por parte del residente de obra y el interventor estructural, autorizando el cierre del encofrado y la fundición.",
    "scope": "Documento legal indispensable sin el cual la planta de concreto no puede despachar la mezcla de vigas de cimentación.",
    "responsibles": {
      "reception": "Director de obra.",
      "inspection": "Interventor estructural residente.",
      "execution": "Residente de cimentación."
    },
    "materials": [
      "Protocolo de liberación oficial foliado",
      "Bitácora de obra"
    ],
    "operations": [
      "Revisar el cumplimiento de todos los puntos de control topográficos y dimensionales.",
      "Registrar cualquier observación menor y su subsanación inmediata.",
      "Firmar el acta por duplicado consignando fecha, hora exacta y número de mixer autorizado.",
      "Entregar copia al despachador de concreto para inicio de colocación."
    ],
    "terminationCriterion": "Acta firmada y radicada autorizando la colocación de concreto.",
    "associatedControl": "Verificación de firmas de interventoría y residente en el protocolo.",
    "evidence": [
      "Acta de liberación de dovelas y vigas firmada",
      "Anotación en bitácora de obra"
    ]
  },
  "08.01.01": {
    "code": "08.01.01",
    "name": "Retiro de escombros, lodos y material orgánico en cajuela",
    "level": "Operación",
    "definition": "Limpieza y extracción manual y mecánica de todos los residuos de construcción, restos de formaleta, alambres, basuras y suelos reblandecidos del área entre vigas.",
    "scope": "Garantizar que el terreno natural de apoyo del terraplén o relleno esté completamente libre de materia vegetal o escombros que puedan degradarse y causar asentamientos.",
    "responsibles": {
      "reception": "Residente de obra.",
      "inspection": "Inspector geotécnico y ambiental.",
      "execution": "Cuadrilla de tierra y limpieza."
    },
    "materials": [
      "Palas, rastrillos y carretillas",
      "Minicargador con balde",
      "Contenedores de escombros"
    ],
    "operations": [
      "Inspeccionar el fondo de los recintos confinados entre vigas de cimentación.",
      "Palar y cargar en carretillas todos los fragmentos de concreto endurecido y madera.",
      "Retirar la capa superficial de suelo si presenta lodo o acumulación de agua estancada.",
      "Transportar los residuos a la zona de acopio de RCD para su disposición legal."
    ],
    "terminationCriterion": "Cajuela limpia, sin residuos sólidos, escombros ni materia orgánica.",
    "associatedControl": "Inspección visual del 100% de la superficie de fondo de cajuela.",
    "evidence": [
      "Registro fotográfico de cajuela limpia",
      "Manifiesto de retiro de escombros"
    ]
  },
  "08.01.02": {
    "code": "08.01.02",
    "name": "Escarificado y homogenización del terreno natural de soporte",
    "level": "Operación",
    "definition": "Rotura superficial del suelo natural a una profundidad de 5 a 10 cm con escarificador o rastrillo para romper costras secas y facilitar la trabazón con el material de relleno.",
    "scope": "Acondicionamiento del plano de contacto entre el suelo existente y la primera capa de relleno granular seleccionado.",
    "responsibles": {
      "reception": "Oficial de terracería.",
      "inspection": "Inspector geotécnico.",
      "execution": "Operador de minicargador o cuadrilla de tierra."
    },
    "materials": [
      "Escarificador de minicargador / picas manuales",
      "Rastrillo agrícola de púas gruesas"
    ],
    "operations": [
      "Escarificar uniformemente el terreno natural en pasadas paralelas.",
      "Retirar piedras de tamaño superior a 3 pulgadas desenterradas durante la labor.",
      "Humectar ligeramente si el suelo se encuentra excesivamente seco.",
      "Pasar una compactadora liviana para homogeneizar la densidad de la subrasante."
    ],
    "terminationCriterion": "Subrasante escarificada, nivelada y lista para recibir la primera capa de relleno.",
    "associatedControl": "Profundidad de escarificación uniforme (5 a 10 cm).",
    "evidence": [
      "Registro de inspección de subrasante preparada",
      "Fotos de terreno escarificado"
    ]
  },
  "08.02.01": {
    "code": "08.02.01",
    "name": "Extendido de material seleccionado en capas sueltas de 15 a 20 cm",
    "level": "Operación",
    "definition": "Descarga, esparcido y conformación uniforme de material granular clasificado (recebo B-200 o similar) en capas horizontales de espesor máximo no compactado de 20 cm.",
    "scope": "El control estricto del espesor suelto garantiza que la energía de los equipos de compactación manuales alcance la base de la capa sin dejar zonas flojas.",
    "responsibles": {
      "reception": "Residente de urbanismo y cimentación.",
      "inspection": "Inspector de calidad e interventoría.",
      "execution": "Operador de minicargador y cuadrilla de extendido."
    },
    "materials": [
      "Material granular seleccionado tipo recebo B-200 / subbase",
      "Minicargador",
      "Reglas niveladoras y estacas de nivel"
    ],
    "operations": [
      "Verificar que el material cumpla con los límites de Atterberg y granulometría de especificación.",
      "Descargar el material en montículos distribuidos dentro de la cajuela.",
      "Extender con pala y rastrillo manteniendo un espesor uniforme de 15 a 20 cm suelto.",
      "Controlar el nivel superior mediante estacas graduadas clavadas en el terreno."
    ],
    "terminationCriterion": "Capa extendida uniformemente con espesor suelto controlado ≤ 20 cm.",
    "associatedControl": "Verificación de espesor suelto con estacas testigo.",
    "evidence": [
      "Remisiones de suministro de material granular",
      "Ficha de inspección de extendido"
    ]
  },
  "08.02.02": {
    "code": "08.02.02",
    "name": "Control de humedad óptima mediante aspersión homogénea",
    "level": "Operación",
    "definition": "Adición controlada de agua mediante manguera con boquilla de aspersión fina hasta alcanzar la humedad óptima determinada por el ensayo Proctor Modificado (±1.5%).",
    "scope": "La humedad adecuada es indispensable para lubricar las partículas de suelo y alcanzar la máxima densidad seca con el menor número de pasadas del compactador.",
    "responsibles": {
      "reception": "Oficial de terracería.",
      "inspection": "Laboratorista de suelos.",
      "execution": "Cuadrilla de humectación."
    },
    "materials": [
      "Manguera de 1 pulgada con boquilla de llovizna",
      "Tanque o red de agua a presión",
      "Pala para homogenización"
    ],
    "operations": [
      "Tomar muestra rápida de suelo para evaluar la humedad natural mediante ensayo Speedy o secado.",
      "Calcular el volumen de agua necesario por metro cuadrado según la curva Proctor.",
      "Aspersar el agua de manera homogénea evitando encharcamientos puntuales.",
      "Mezclar con rastrillo o pala para que la humedad penetre en todo el espesor de la capa."
    ],
    "terminationCriterion": "Humedad de la capa dentro del rango de tolerancia (w óptima ± 1.5%).",
    "associatedControl": "Medición de humedad en campo con equipo Speedy o medidor nuclear.",
    "evidence": [
      "Registro de humedad en campo",
      "Curva de compactación Proctor Modificado de referencia"
    ]
  },
  "08.03.01": {
    "code": "08.03.01",
    "name": "Pasadas uniformes de vibrocompactador de rodillo o plancha",
    "level": "Operación",
    "definition": "Densificación mecánica del material extendido mediante pasadas traslapadas de equipo vibratorio (rodillo tándem guiado manualmente o plancha compactadora de alta energía).",
    "scope": "Ejecución del patrón de pasadas (mínimo 4 a 6 pasadas por punto con traslape del 20%) hasta lograr la rigidez superficial requerida sin provocar trituración de agregados.",
    "responsibles": {
      "reception": "Maestro de obra.",
      "inspection": "Inspector de compactación.",
      "execution": "Operadores de equipos menores de compactación."
    },
    "materials": [
      "Rodillo vibrocompactador autopropulsado de 1 a 2 ton / Plancha vibratoria de 100 kg",
      "Combustible y aceite de motor"
    ],
    "operations": [
      "Iniciar el recorrido en los bordes avanzando hacia el centro del recuadro.",
      "Mantener velocidad constante del equipo de compactación sin aceleraciones bruscas.",
      "Traslapar cada pasada longitudinal mínimo 20 cm sobre la huella anterior.",
      "Verificar la ausencia de rebote excesivo o ahuellamiento visible bajo el rodillo."
    ],
    "terminationCriterion": "Capa completamente densificada, sin huellas de rodillo ni zonas blandas.",
    "associatedControl": "Verificación de ausencia de deflexión visible al paso de maquinaria pesada.",
    "evidence": [
      "Bitácora de pasadas de compactación",
      "Registro de equipo utilizado"
    ]
  },
  "08.03.02": {
    "code": "08.03.02",
    "name": "Compactación con pisón mecánico en bordes adyacentes a vigas",
    "level": "Operación",
    "definition": "Compactación intensiva en las esquinas, bordes y zonas de difícil acceso junto a las vigas de amarre utilizando pisón mecánico tipo rana (canguro saltarín).",
    "scope": "Las ranas compactadoras entregan alta energía de impacto concentrada para garantizar la misma densidad en los límites perimetrales donde los rodillos no pueden entrar.",
    "responsibles": {
      "reception": "Oficial compactador.",
      "inspection": "Inspector geotécnico.",
      "execution": "Operador de vibropisón."
    },
    "materials": [
      "Pisón mecánico tipo rana de 70 a 80 kg (fuerza de impacto ≥ 14 kN)",
      "Protección auditiva y botas con puntera"
    ],
    "operations": [
      "Operar el canguro siguiendo el perímetro de las vigas y dados de cimentación.",
      "Cuidar de no golpear directamente la estructura de concreto de las vigas.",
      "Efectuar mínimo 5 pasadas continuas sobre el borde perimetral.",
      "Comprobar que el material no se desplace lateralmente ni quede suelto en las esquinas."
    ],
    "terminationCriterion": "Bordes y esquinas perimetrales compactados con idéntica densidad que el centro.",
    "associatedControl": "Comprobación de dureza superficial con penetrómetro dinámico o golpe de barra.",
    "evidence": [
      "Registro fotográfico de compactación en bordes",
      "Checklist de zonas críticas"
    ]
  },
  "08.04.01": {
    "code": "08.04.01",
    "name": "Toma de densidad en campo con cono de arena (≥95% Proctor Modificado)",
    "level": "Operación",
    "definition": "Determinación in situ de la densidad seca y porcentaje de compactación alcanzado en cada capa mediante el método del cono de arena (ASTM D1556) o densímetro nuclear (ASTM D6938).",
    "scope": "La norma técnica exige que el 100% de los puntos evaluados alcancen mínimo el 95% de la densidad máxima seca obtenida en el laboratorio (Proctor Modificado NTC 1917).",
    "responsibles": {
      "reception": "Residente de calidad.",
      "inspection": "Ingeniero de suelos e interventoría.",
      "execution": "Laboratorista de suelos certificado."
    },
    "materials": [
      "Aparato de cono de arena con placa base y arena calibrada Ottawa",
      "Balanza electrónica de 0.1 g",
      "Bandejas, cincel y bolsas plásticas herméticas"
    ],
    "operations": [
      "Fijar la placa base en la superficie compactada y excavar un orificio cilíndrico de 15 cm.",
      "Pesar todo el material extraído y protegerlo en bolsa hermética para medir su humedad.",
      "Abrir la válvula del cono de arena y permitir que la arena fluya libremente hasta llenar el hueco.",
      "Calcular la densidad seca en campo y el porcentaje de compactación obtenido."
    ],
    "terminationCriterion": "Densidad seca en campo ≥ 95% del Proctor Modificado en todos los puntos.",
    "associatedControl": "Frecuencia mínima: 1 ensayo cada 100 m² o mínimo 2 por cada recinto confinado.",
    "evidence": [
      "Reportes oficiales de laboratorio de densidad de campo firmados",
      "Gráfica de control"
    ]
  },
  "08.04.02": {
    "code": "08.04.02",
    "name": "Nivelación final y rasanteo topográfico de la superficie compactada",
    "level": "Operación",
    "definition": "Comprobación topográfica con nivel óptico de las cotas finales de la subbase compactada, asegurando el espacio exacto para el espesor de la placa de contrapiso.",
    "scope": "Corte de excesos o recebado menor para dejar la plataforma terminada a la cota teórica con tolerancia milimétrica antes de la colocación del polietileno y acero.",
    "responsibles": {
      "reception": "Topógrafo de obra.",
      "inspection": "Inspector estructural.",
      "execution": "Auxiliar de topografía y cuadrilla de rasanteo."
    },
    "materials": [
      "Nivel óptico de precisión",
      "Mira milimétrica",
      "Regla de aluminio de 3 m con nivel"
    ],
    "operations": [
      "Realizar una cuadrícula de nivelación cada 3 metros en ambas direcciones.",
      "Identificar puntos altos y bajos respecto a la cota de fondo de placa.",
      "Perfilar con rastrillo y compactar suavemente las zonas rectificadas.",
      "Aprobar formalmente la rasante de la plataforma para inicio de la fase de contrapiso."
    ],
    "terminationCriterion": "Superficie rasanteada a la cota de plano con tolerancia ±10 mm.",
    "associatedControl": "Comprobación de planitud con regla de 3 metros (luz máxima < 8 mm).",
    "evidence": [
      "Cartera topográfica de niveles de rasante de subbase",
      "Acta de entrega de terreno"
    ]
  },
  "09.01.01": {
    "code": "09.01.01",
    "name": "Suministro y extendido de recebo granular o base estabilizada",
    "level": "Operación",
    "definition": "Acarreo, descarga y extendido uniforme de material granular clasificado de subbase o recebo B-600 sobre la rasante compactada en espesor de diseño (10 a 15 cm).",
    "scope": "El material de base actúa como capa amortiguadora, regularizadora de tensiones y rompe-capilaridad bajo la placa de contrapiso.",
    "responsibles": {
      "reception": "Residente de urbanismo y estructura.",
      "inspection": "Inspector de materiales e interventoría.",
      "execution": "Cuadrilla de terracería y maquinaria menor."
    },
    "materials": [
      "Material granular clasificado para base / recebo B-600",
      "Carretillas o minicargador",
      "Reglas y palas"
    ],
    "operations": [
      "Verificar que el viaje de volqueta cuente con certificado de cantera aprobada.",
      "Distribuir el material en capas homogéneas controlando el nivel con maestras.",
      "Esparcir con rastrillo evitando la segregación de gruesos en esquinas.",
      "Perfilar la superficie con regla de borde recto para lograr planitud homogénea."
    ],
    "terminationCriterion": "Capa granular extendida con espesor uniforme de 10 a 15 cm según planos.",
    "associatedControl": "Control de granulometría y ausencia de sobretamaños (> 1.5 pulgadas).",
    "evidence": [
      "Remisiones de cantera autorizada",
      "Registro fotográfico de extendido"
    ]
  },
  "09.01.02": {
    "code": "09.01.02",
    "name": "Compactación y verificación de espesor uniforme de 10 a 15 cm",
    "level": "Operación",
    "definition": "Densificación de la capa granular mediante plancha vibradora pesada o rodillo de 1 ton hasta obtener una superficie rígida, indeformable y a cota exacta.",
    "scope": "Comprobación del espesor final compactado mediante perforación de calicatas testigo y nivelación geométrica cerrada.",
    "responsibles": {
      "reception": "Maestro de obra.",
      "inspection": "Inspector geotécnico e interventoría.",
      "execution": "Operador de equipo de compactación."
    },
    "materials": [
      "Plancha compactadora de 120 kg con motor a gasolina",
      "Calibre de profundidad",
      "Nivel óptico"
    ],
    "operations": [
      "Compactar en mínimo 4 pasadas cruzadas humectando ligeramente la superficie.",
      "Medir el espesor compactado introduciendo varilla graduada o mediante zanjas testigo.",
      "Verificar con nivel óptico que las cotas de rasante cumplan con el fondo de placa.",
      "Sellar la superficie pasando el equipo sin vibración para evitar desprendimientos."
    ],
    "terminationCriterion": "Base compactada con densidad ≥ 95% y espesor continuo especificado.",
    "associatedControl": "Tolerancia en espesor de base: ±5 mm respecto al diseño.",
    "evidence": [
      "Reporte de densidades de base",
      "Planilla de espesores verificados"
    ]
  },
  "09.02.01": {
    "code": "09.02.01",
    "name": "Prueba hidrostática de estanqueidad en tuberías sanitarias enterradas",
    "level": "Operación",
    "definition": "Llenado con agua de todas las redes de desagüe de aguas servidas y lluvias enterradas bajo el contrapiso, aplicando presión hidrostática de columna de agua durante 24 horas.",
    "scope": "Detección obligatoria de cualquier fuga en uniones soldadas, campanas o accesorios antes de cubrir las zanjas y vaciar la placa de concreto.",
    "responsibles": {
      "reception": "Residente hidrosanitario.",
      "inspection": "Interventoría hidrosanitaria.",
      "execution": "Oficiales plomeros calificados."
    },
    "materials": [
      "Tapones de prueba mecánicos o neumáticos",
      "Manómetro / columna de agua de mínimo 3 metros",
      "Agua potable"
    ],
    "operations": [
      "Instalar tapones herméticos en las salidas más bajas de las cajas de inspección.",
      "Llenar el sistema completo con agua hasta la cota superior del punto más alto (mínimo 3 m de cabeza hidrostática).",
      "Dejar reposar durante 2 horas para expulsar aire y marcar el nivel de agua en la boca de carga.",
      "Monitorear el nivel durante 24 horas consecutivas verificando que no exista descenso alguno."
    ],
    "terminationCriterion": "Cero fugas ni descenso de nivel de agua tras 24 horas continuas de prueba.",
    "associatedControl": "Presión hidrostática constante certificada sin caídas de columna.",
    "evidence": [
      "Acta oficial de prueba hidrostática de redes sanitarias",
      "Registro fotográfico"
    ]
  },
  "09.02.02": {
    "code": "09.02.02",
    "name": "Protección de ductos con cama de arena y cinta reflectiva de advertencia",
    "level": "Operación",
    "definition": "Confinamiento de las tuberías sanitarias y ductos eléctricos enterrados con un colchón de arena limpia de 10 cm y colocación de cinta plástica de señalización a media altura.",
    "scope": "La arena previene roturas de tuberías por contacto directo con piedras de la base granular, y la cinta alerta sobre la presencia de redes en excavaciones futuras.",
    "responsibles": {
      "reception": "Oficial plomero/electricista.",
      "inspection": "Inspector de instalaciones.",
      "execution": "Cuadrilla de redes y relleno."
    },
    "materials": [
      "Arena limpia de peña lavada",
      "Cintas de señalización plástica reflectiva (verde para aguas, amarilla para eléctrica)",
      "Palas"
    ],
    "operations": [
      "Tender una cama de arena de 5 a 10 cm bajo las tuberías antes de su asentamiento.",
      "Arropar los costados y lomo de las tuberías con arena hasta cubrir 10 cm sobre la clave.",
      "Compactar manualmente la arena con pisón de madera liviano.",
      "Tender la cinta plástica de advertencia continua a 15 cm por encima del lomo del ducto."
    ],
    "terminationCriterion": "Ductos protegidos completamente con cama de arena y cinta instalada.",
    "associatedControl": "Inspección visual de ausencia de piedras en contacto con tuberías de PVC.",
    "evidence": [
      "Checklist de protección de ductos enterrados",
      "Fotos de cinta y cama de arena"
    ]
  },
  "09.03.01": {
    "code": "09.03.01",
    "name": "Colocación de polietileno de alta densidad como barrera de vapor",
    "level": "Operación",
    "definition": "Extendido de una lámina continua de polietileno de baja/alta densidad de calibre 6 o 8 mils (150 a 200 micras) sobre toda la base granular antes del vaciado del contrapiso.",
    "scope": "La barrera de vapor impide el ascenso capilar de humedad freática hacia la placa y evita la pérdida rápida de agua de amasado del concreto hacia la subbase.",
    "responsibles": {
      "reception": "Almacenista.",
      "inspection": "Inspector de calidad e impermeabilización.",
      "execution": "Cuadrilla de contrapiso."
    },
    "materials": [
      "Plástico polietileno calibre 6 mils (150 µm) en rollos de 3 a 4 m de ancho",
      "Cinta adhesiva de polietileno de 5 cm de ancho"
    ],
    "operations": [
      "Barrer la base granular retirando piedras afiladas que puedan punzonar el plástico.",
      "Desenrollar la lámina de polietileno cubriendo toda el área de fundición.",
      "Garantizar traslapes longitudinales y transversales mínimos de 20 cm entre rollos adyacentes.",
      "Sellar herméticamente todas las uniones y perímetros de pasamuros con cinta adhesiva."
    ],
    "terminationCriterion": "Lámina de polietileno continua, sellada herméticamente y sin roturas ni perforaciones.",
    "associatedControl": "Inspección minuciosa de ausencia de rasgaduras antes de tender la malla.",
    "evidence": [
      "Ficha técnica del polietileno",
      "Registro fotográfico de barrera de vapor"
    ]
  },
  "09.03.02": {
    "code": "09.03.02",
    "name": "Tendido de malla electrosoldada con silletas plásticas de elevación",
    "level": "Operación",
    "definition": "Colocación de paneles de malla electrosoldada de acero grafilado de alta resistencia (NTC 2310) apoyados sobre separadores para ubicarlos en el tercio superior de la losa.",
    "scope": "La malla controla la fisuración por retracción plástica y cambios de temperatura en el contrapiso, requiriendo traslape mínimo de dos cuadrículas completas.",
    "responsibles": {
      "reception": "Residente estructural.",
      "inspection": "Inspector estructural e interventoría.",
      "execution": "Cuadrilla de armadores."
    },
    "materials": [
      "Malla electrosoldada tipo D-106 / D-84 en paneles planos (solo losas)",
      "Silletas plásticas de elevación tipo clip (altura 50 mm)",
      "Alambre de amarre"
    ],
    "operations": [
      "Tender los paneles de malla asegurando que no queden ondulados ni doblados.",
      "Traslapar los bordes de los paneles mínimo dos cuadrículas (aprox. 30 cm) y amarrar con alambre.",
      "Colocar silletas plásticas a razón de 1 separador por m² bajo las intersecciones de la malla.",
      "Verificar que la malla no se hunda al ser pisada durante las labores de vaciado."
    ],
    "terminationCriterion": "Malla suspendida a la altura de diseño (recubrimiento superior 25 a 30 mm) y amarrada.",
    "associatedControl": "Posición vertical del refuerzo dentro de la mitad superior del espesor del contrapiso.",
    "evidence": [
      "Planilla de control de malla electrosoldada",
      "Protocolo de liberación de acero"
    ]
  },
  "09.04.01": {
    "code": "09.04.01",
    "name": "Instalación de tiras de aislamiento perimetral de poliestireno",
    "level": "Operación",
    "definition": "Fijación de tiras de poliestireno expandido (icopor de alta densidad) o espuma de polietileno de 10 mm de espesor en todo el perímetro de muros y columnas.",
    "scope": "La junta de aislamiento desacopla mecánicamente la losa de contrapiso de los elementos verticales de la estructura para permitir dilataciones y asentamientos diferenciales independientes.",
    "responsibles": {
      "reception": "Oficial formaletero.",
      "inspection": "Inspector de acabados.",
      "execution": "Cuadrilla de encofrados de piso."
    },
    "materials": [
      "Tiras de poliestireno expandido o espuma elastomérica de 10 mm x altura de placa",
      "Adhesivo de contacto o cinta de doble faz"
    ],
    "operations": [
      "Limpiar las caras de muros y columnas que entrarán en contacto con el contrapiso.",
      "Adherir las tiras de aislamiento a lo largo de todo el perímetro vertical sin dejar discontinuidades.",
      "Asegurar que la parte superior de la tira coincida con el nivel de acabado de piso.",
      "Proteger la tira para evitar que se desplace o aplaste durante el vertido del concreto."
    ],
    "terminationCriterion": "Aislamiento perimetral completo instalado en el 100% de los elementos confinados.",
    "associatedControl": "Inspección de continuidad de la banda elástica perimetral.",
    "evidence": [
      "Checklist de juntas perimetrales",
      "Fotos de tiras colocadas"
    ]
  },
  "09.04.02": {
    "code": "09.04.02",
    "name": "Nivelación y fijación de maestras y testeros de confinamiento",
    "level": "Operación",
    "definition": "Instalación de perfiles metálicos o reglas guía a la cota teórica de piso para delimitar los paños de fundición y servir de apoyo a la regla vibratoria enrasadora.",
    "scope": "Los testeros deben resistir el empuje del concreto y garantizar juntas de construcción rectas machihembradas o con pasadores de cortante según diseño.",
    "responsibles": {
      "reception": "Maestro de obra.",
      "inspection": "Topógrafo e inspector estructural.",
      "execution": "Oficiales formaleteros."
    },
    "materials": [
      "Reglas metálicas tubulares de 10x5 cm / testeros metálicos",
      "Estacas de fijación y cuñas",
      "Nivel láser rotativo"
    ],
    "operations": [
      "Calcular y trazar la modulación de paños de vaciado (tableros de máximo 20 a 25 m²).",
      "Instalar las reglas maestras alineadas con nivel láser rotativo de precisión.",
      "Fijar firmemente los testeros con estacas y puntales para que no vibren ni cedan.",
      "Aplicar desmoldante en las caras internas de los perfiles metálicos."
    ],
    "terminationCriterion": "Testeros nivelados a cota ±2 mm, rectos, firmes y modulación aprobada.",
    "associatedControl": "Comprobación de niveles con láser rotativo a lo largo de toda la maestra.",
    "evidence": [
      "Cartera topográfica de cotas de maestras de contrapiso",
      "Registro fotográfico"
    ]
  },
  "10.01.01": {
    "code": "10.01.01",
    "name": "Limpieza de la superficie de soporte y soplado de partículas",
    "level": "Operación",
    "definition": "Aspirado y soplado con compresor de aire de alta presión sobre el polietileno y armadura de la placa de contrapiso para eliminar todo polvo, colillas, recortes de alambre y basuras.",
    "scope": "Garantizar que no existan contaminantes que interfieran con la adherencia o generen oquedades en la base del contrapiso.",
    "responsibles": {
      "reception": "Oficial de contrapiso.",
      "inspection": "Inspector de calidad.",
      "execution": "Cuadrilla de limpieza."
    },
    "materials": [
      "Compresor de aire con manguera de alta presión",
      "Aspiradora industrial",
      "Escobas de cerda suave"
    ],
    "operations": [
      "Barrer cuidadosamente la superficie de la malla y polietileno.",
      "Soplar con aire comprimido los rincones, esquinas y traslapes de malla.",
      "Aspirar cualquier elemento metálico o residuo orgánico atrapado bajo la armadura.",
      "Comprobar la total limpieza visual antes de emitir la orden de inicio de bombeo."
    ],
    "terminationCriterion": "Superficie de apoyo 100% limpia, seca y libre de polvo o partículas extrañas.",
    "associatedControl": "Inspección visual exhaustiva previa a la autorización de fundición.",
    "evidence": [
      "Checklist de aseo previo a vaciado",
      "Registro fotográfico"
    ]
  },
  "10.01.02": {
    "code": "10.01.02",
    "name": "Verificación de cotas de acabado y traslapes de malla",
    "level": "Operación",
    "definition": "Chequeo con nivel topográfico de las cabezas de las maestras y comprobación física de que la malla electrosoldada mantenga su recubrimiento superior sin deformarse.",
    "scope": "Verificar que el espesor de diseño de la losa (habitualmente 10 o 12 cm) se cumpla en la totalidad del área sin reducciones locales.",
    "responsibles": {
      "reception": "Topógrafo de obra.",
      "inspection": "Inspector estructural e interventoría.",
      "execution": "Residente estructural."
    },
    "materials": [
      "Nivel óptico / receptor láser",
      "Regla de medición de espesor",
      "Flexómetro"
    ],
    "operations": [
      "Verificar con el receptor láser la altura de las maestras cada 2 metros.",
      "Medir la distancia libre entre la malla y la cota de acabado de piso (mínimo 25 mm).",
      "Comprobar que los traslapes de malla estén correctamente atados con alambre.",
      "Firmar el acta de liberación previa al vaciado de la placa de contrapiso."
    ],
    "terminationCriterion": "Cotas y espesores liberados conformes con tolerancia ±3 mm.",
    "associatedControl": "Comprobación de nivelación y recubrimientos en el 100% de los paños.",
    "evidence": [
      "Protocolo de liberación de contrapiso",
      "Planilla de niveles"
    ]
  },
  "10.02.01": {
    "code": "10.02.01",
    "name": "Bombeo continuo de concreto f'c 21 MPa con fibra de polipropileno",
    "level": "Operación",
    "definition": "Suministro y colocación de concreto premezclado f'c 21 MPa (3.000 psi) adicionado en planta con microfibra sintética de polipropileno (600 g/m³) mediante tubería o pluma de bombeo.",
    "scope": "La microfibra dispersa tridimensionalmente en la masa reduce drásticamente la fisuración por retracción plástica durante las primeras horas de fraguado.",
    "responsibles": {
      "reception": "Inspector de calidad.",
      "inspection": "Supervisor técnico e interventoría.",
      "execution": "Cuadrilla de bombeo y vaciado."
    },
    "materials": [
      "Concreto f'c 21 MPa con fibra de polipropileno dosificada a 0.6 kg/m³",
      "Bomba estacionaria / autobomba",
      "Canales de distribución"
    ],
    "operations": [
      "Verificar en remisión la dosificación de fibra de polipropileno certificada por la concretera.",
      "Realizar ensayo de asentamiento (slump 6\" a 7\") y temperatura antes de autorizar bombeo.",
      "Distribuir el concreto en franjas continuas de manera homogénea evitando montículos altos.",
      "Mantener ritmo de colocación continuo para evitar juntas frías imprevistas entre viajes."
    ],
    "terminationCriterion": "Concreto vaciado en su totalidad sin interrupciones ni juntas frías.",
    "associatedControl": "Monitoreo de tiempo entre cargue y descarga (< 90 minutos) y slump.",
    "evidence": [
      "Remisiones con certificación de fibra incorporada",
      "Planilla de control de vaciado"
    ]
  },
  "10.02.02": {
    "code": "10.02.02",
    "name": "Reglado con regla vibratoria y compactación superficial",
    "level": "Operación",
    "definition": "Extendido, compactación superficial y enrasado del concreto fresco mediante regla vibratoria autopropulsada apoyada sobre las maestras de nivelación.",
    "scope": "La acción vibratoria de alta frecuencia expulsa las burbujas de aire superficiales, hace emerger la pasta de cemento para el acabado y enrasa perfectamente el paño.",
    "responsibles": {
      "reception": "Maestro concretero.",
      "inspection": "Inspector estructural.",
      "execution": "Operadores de regla vibratoria."
    },
    "materials": [
      "Regla vibratoria de perfil de aluminio de 3 a 4 metros con motor 4 tiempos",
      "Rastrillos de concreto (come-alongs)"
    ],
    "operations": [
      "Acomodar el concreto delante de la regla dejando un pequeño lomo de exceso de 1 a 2 cm.",
      "Avanzar lentamente con la regla vibratoria en pasadas continuas y velocidad uniforme.",
      "No detener la regla sobre un mismo punto para evitar ondulaciones o exceso de lechada.",
      "Retirar las maestras temporales y rellenar las huellas con concreto fresco de inmediato."
    ],
    "terminationCriterion": "Superficie compactada, cerrada, plana y alineada a las cotas de proyecto.",
    "associatedControl": "Comprobación de planitud inicial antes del fraguado (luz < 5 mm con regla de 3 m).",
    "evidence": [
      "Registro fotográfico de reglado vibratorio",
      "Checklist de compactación"
    ]
  },
  "10.03.01": {
    "code": "10.03.01",
    "name": "Flotado con llana de magnesio de mango largo para sellar poros",
    "level": "Operación",
    "definition": "Pase cruzado de llana metálica basculante de magnesio (bull float) sobre el concreto fresco inmediatamente después del paso de la regla vibratoria.",
    "scope": "Corte de crestas, llenado de valles, sellado de poros superficiales e inmersión de los agregados gruesos para dejar una película de pasta fina lista para el allanado mecánico.",
    "responsibles": {
      "reception": "Oficial allanador.",
      "inspection": "Inspector de acabados.",
      "execution": "Operador de llana de magnesio."
    },
    "materials": [
      "Llana de magnesio de 1.2 m de ancho con cabezal articulado",
      "Tubos de extensión de mango de aluminio"
    ],
    "operations": [
      "Pasar la llana en sentido transversal al reglado manteniendo un ángulo de inclinación suave.",
      "Invertir la inclinación del cabezal al jalar la llana de regreso.",
      "Realizar una segunda pasada perpendicular para garantizar planitud bidireccional.",
      "Suspender el trabajo cuando aparezca el agua de exudación (bleeding) y dejar reposar."
    ],
    "terminationCriterion": "Superficie flotada homogéneamente sin marcas de regla ni poros abiertos.",
    "associatedControl": "Planitud preliminar y ausencia de agregados expuestos en superficie.",
    "evidence": [
      "Inspección visual de acabado flotado",
      "Fotos de cuadrilla allanando"
    ]
  },
  "10.03.02": {
    "code": "10.03.02",
    "name": "Allanado mecánico rotativo (helicóptero) para acabado semipulido",
    "level": "Operación",
    "definition": "Fratasado y pulido de la superficie mediante llanas mecánicas rotativas (helicópteros de allanado) una vez que el concreto ha iniciado el fraguado (resiste la pisada con huella < 5 mm).",
    "scope": "Cierre hermético de la superficie, densificación extrema de la capa de rodadura y eliminación de microporos para lograr un acabado liso, resistente al desgaste y al tráfico ligero.",
    "responsibles": {
      "reception": "Maestro de pisos industriales.",
      "inspection": "Inspector de calidad e interventoría.",
      "execution": "Operador especializado de helicóptero."
    },
    "materials": [
      "Allanadora mecánica rotativa de 36 o 48 pulgadas (helicóptero)",
      "Platos flotadores y aspas de acabado de acero templado"
    ],
    "operations": [
      "Iniciar el fratasado con plato flotador cuando la huella de la bota no supere 5 mm de profundidad.",
      "Retirar el plato y colocar las aspas de acabado con inclinación progresiva a medida que endurece.",
      "Efectuar pasadas cruzadas continuas aumentando las revoluciones del motor.",
      "Detener el pulido cuando la superficie adquiera brillo semipulido sin quemar el concreto."
    ],
    "terminationCriterion": "Piso allanado mecánicamente, liso, denso, resistente al desgaste y sin rebabas.",
    "associatedControl": "Medición de números F de planitud y nivelación (FF ≥ 25, FL ≥ 20) según ASTM E1155.",
    "evidence": [
      "Reporte de planitud y acabado de piso",
      "Registro fotográfico del helicóptero"
    ]
  },
  "10.04.01": {
    "code": "10.04.01",
    "name": "Aplicación de compuesto de curado formador de membrana",
    "level": "Operación",
    "definition": "Aspersión uniforme de un agente químico curador base solvente o parafínico (ASTM C309 Tipo 1-D / 2) inmediatamente después de concluido el allanado mecánico superficial.",
    "scope": "La membrana sella herméticamente los poros evitando la evaporación prematura del agua de mezclado y reteniendo más del 90% de la humedad durante los primeros 7 días.",
    "responsibles": {
      "reception": "Inspector de calidad.",
      "inspection": "Interventoría técnica.",
      "execution": "Operador de aspersión de curador."
    },
    "materials": [
      "Compuesto de curado químico reflectivo blanco o transparente (ASTM C309)",
      "Bomba aspersora de mochila con manómetro"
    ],
    "operations": [
      "Agitar el envase del producto para homogenizar los sólidos en suspensión.",
      "Calibrar la boquilla para una pulverización en abanico fino.",
      "Aplicar en dos capas cruzadas a razón de 5 a 6 m² por litro según especificación del fabricante.",
      "Verificar que toda la superficie presente un velo uniforme sin zonas desprotegidas."
    ],
    "terminationCriterion": "Membrana de curado continua aplicada al 100% de la losa de contrapiso.",
    "associatedControl": "Rendimiento de aplicación por m² y cobertura uniforme.",
    "evidence": [
      "Ficha técnica del producto de curado",
      "Planilla de aplicación y verificación"
    ]
  },
  "10.04.02": {
    "code": "10.04.02",
    "name": "Corte de juntas de contracción a 1/3 del espesor antes de 24 horas",
    "level": "Operación",
    "definition": "Ejecución de ranuras rectas con cortadora de disco diamantado en un patrón modular (paños cuadrados de máximo 3 a 4 metros) entre las 6 y 18 horas posteriores al vaciado.",
    "scope": "El corte crea un plano de debilidad controlado que induce la fisura por retracción dentro de la ranura, impidiendo el agrietamiento errático y descontrolado de la losa.",
    "responsibles": {
      "reception": "Residente estructural.",
      "inspection": "Inspector de calidad e interventoría.",
      "execution": "Operador de cortadora de piso de concreto."
    },
    "materials": [
      "Cortadora de concreto a gasolina de 9 a 13 HP",
      "Disco diamantado de corte verde / curado de 14 pulgadas",
      "Tiralíneas con polvo marcador"
    ],
    "operations": [
      "Trazar la modulación de juntas según el plano de diseño (panos L/B < 1.25, espaciamiento ≤ 30 veces el espesor).",
      "Monitorear la dureza del concreto; iniciar el corte en cuanto el disco corte sin desportillar aristas.",
      "Cortar a una profundidad estricta de 1/3 del espesor de la placa (mínimo 35 a 40 mm).",
      "Limpiar el polvo y lodo de corte con aire a presión y proteger la junta contra suciedad."
    ],
    "terminationCriterion": "100% de juntas cortadas a 1/3 del espesor dentro de la ventana de corte óptima.",
    "associatedControl": "Comprobación de profundidad de corte con calibre y ausencia de fisuras fuera de junta.",
    "evidence": [
      "Plano récord de modulación de juntas cortadas",
      "Fotos de cortes rectos limpios"
    ]
  },
  "11.02.01": {
    "code": "11.02.01",
    "name": "Picado y escarificado mecánico de la base de concreto del muro",
    "level": "Operación",
    "definition": "Remoción mecánica de la capa superficial de pasta de cemento y lechada en la huella de contacto del muro sobre la losa o viga de cimentación.",
    "scope": "Generar una rugosidad intencional mínima de 6 mm según NSR-10 C.11.7.9 para garantizar la transferencia de cortante basal por fricción entre pisos.",
    "responsibles": {
      "reception": "Residente estructural.",
      "inspection": "Inspector de calidad.",
      "execution": "Oficiales de picado."
    },
    "materials": [
      "Cinceles planos de acero templado",
      "Martillos electro-neumáticos de 5 kg",
      "Gafas y respirador de polvo"
    ],
    "operations": [
      "Marcar con tiralíneas el ancho exacto del muro a lo largo del eje.",
      "Picar en toda el área entre dovelas hasta exponer las caras del agregado grueso.",
      "Cuidar de no golpear ni deformar las dovelas de acero verticales.",
      "Verificar que la amplitud de rugosidad promedio sea igual o superior a 6 mm."
    ],
    "terminationCriterion": "Junta escarificada con rugosidad ≥ 6 mm y agregados expuestos firmes.",
    "associatedControl": "Medición visual y táctil de la rugosidad en toda la longitud de la junta.",
    "evidence": [
      "Checklist de inspección de junta de muro",
      "Registro fotográfico"
    ]
  },
  "11.02.02": {
    "code": "11.02.02",
    "name": "Limpieza exhaustiva con aire comprimido de lechada suelta",
    "level": "Operación",
    "definition": "Soplado a presión de la superficie escarificada y lavado con chorro de agua para remover totalmente el polvillo, fragmentos de mortero y suciedad acumulada.",
    "scope": "Cualquier polvo o residuo suelto actúa como desmoldante natural impidiendo la unión monolítica del concreto del nuevo muro.",
    "responsibles": {
      "reception": "Oficial de cuadrilla de muros.",
      "inspection": "Inspector estructural.",
      "execution": "Ayudantes de limpieza."
    },
    "materials": [
      "Compresor de aire industrial",
      "Manguera de agua a presión con boquilla regulable",
      "Aspiradora de lodos"
    ],
    "operations": [
      "Soplar intensamente la base del muro dirigiendo los residuos hacia las aberturas o vanos.",
      "Lavar con chorro de agua a presión para eliminar partículas adheridas.",
      "Aspirar o secar el agua empozada para dejar la superficie saturada superficialmente seca (SSS).",
      "Inspeccionar que no queden basuras atrapadas entre las barras de acero."
    ],
    "terminationCriterion": "Base de junta completamente limpia, sin polvo, lodo ni residuos.",
    "associatedControl": "Inspección con frotamiento de guante limpio (sin manchas de polvo).",
    "evidence": [
      "Inspección previa a colocación de formaleta",
      "Fotografías de base limpia"
    ]
  },
  "11.02.03": {
    "code": "11.02.03",
    "name": "Alineación y rectificación de plomada de dovelas de arranque",
    "level": "Operación",
    "definition": "Alineamiento y rectificación vertical de las varillas de arranque que sobresalen del piso inferior antes de amarrar las mallas y barras del muro superior.",
    "scope": "Las barras deben quedar en el plano medio exacto del espesor del muro (para armadura simple) o paralelas en ambas caras (para armadura doble), respetando el recubrimiento libre de 20 mm.",
    "responsibles": {
      "reception": "Oficial armador.",
      "inspection": "Topógrafo e inspector estructural.",
      "execution": "Cuadrilla de armadores."
    },
    "materials": [
      "Tubo enderezador manual",
      "Nivel de mano de 60 cm",
      "Guía metálica de alineación"
    ],
    "operations": [
      "Trazar la línea de eje del muro con tiralíneas sobre el concreto limpio.",
      "Comprobar la posición de cada varilla respecto al eje central con cinta métrica.",
      "Enderezar suavemente las barras desalineadas sin sobrepasar la pendiente 1:6 permitida.",
      "Fijar un alambre o varilla guía provisional en la parte superior para amarrar la alineación."
    ],
    "terminationCriterion": "Dovelas aplomadas, alineadas en el plano del muro y en posición de diseño.",
    "associatedControl": "Desviación de alineación de arranques menor a 3 mm.",
    "evidence": [
      "Verificación topográfica de alineación de dovelas",
      "Fotos de varillas aplomadas"
    ]
  },
  "12.02.01": {
    "code": "12.02.01",
    "name": "Colocación y traslape de mallas electrosoldadas inferiores y superiores",
    "level": "Operación",
    "definition": "Extendido, posicionamiento y amarre de las mallas electrosoldadas de refuerzo principal superior e inferior sobre los paneles de formaleta de losa maciza industrializada.",
    "scope": "Cumplimiento de las longitudes de traslape reglamentarias (mínimo dos cuadrículas = 30 cm) y amarre en esquinas y bordes para conformar un diafragma rígido continuo.",
    "responsibles": {
      "reception": "Residente de acero.",
      "inspection": "Inspector estructural e interventoría.",
      "execution": "Cuadrilla de armadores de losa."
    },
    "materials": [
      "Mallas electrosoldadas grafiladas (NTC 1925 / NTC 2310) tipo D-106 (sup.) / D-84 (inf.)",
      "Alambre recocido calibre 18",
      "Bicheros"
    ],
    "operations": [
      "Desplegar los paneles de malla inferior sobre la formaleta limpia y desmoldada.",
      "Traslapar los bordes longitudinales y transversales mínimo dos cuadrículas completas.",
      "Amarrar con nudos de alambre cada 50 cm a lo largo de las zonas de traslape.",
      "Colocar las armaduras superiores de negativos sobre caballetes o separadores altos."
    ],
    "terminationCriterion": "Mallas extendidas, traslapadas según norma y rígidamente amarradas.",
    "associatedControl": "Comprobación de longitud de traslape de malla (≥ 300 mm).",
    "evidence": [
      "Planilla de colocación de mallas de losa",
      "Protocolo de inspección de acero"
    ]
  },
  "12.02.02": {
    "code": "12.02.02",
    "name": "Armado de refuerzo adicional en zonas de apoyo y punzonamiento",
    "level": "Operación",
    "definition": "Instalación de bastones de acero corrugado Grado 60, refuerzo perimetral en bordes de losa, aberturas de shafts y cabezales de muros sometidos a cortante y punzonamiento.",
    "scope": "Disposición precisa de barras longitudinales adicionales y grapas de confinamiento conforme a los planos estructurales de detalles típicos NSR-10.",
    "responsibles": {
      "reception": "Oficial armador de losas.",
      "inspection": "Supervisor estructural e interventoría.",
      "execution": "Cuadrilla de armadores."
    },
    "materials": [
      "Barras corrugadas W60 (No. 4, No. 5)",
      "Grapas y estribos de confinamiento",
      "Alambre recocido"
    ],
    "operations": [
      "Identificar en planos los sectores con refuerzo de punzonamiento y bastones negativos.",
      "Colocar las barras adicionales atándolas firmemente sobre la malla superior.",
      "Instalar refuerzo diagonal de 2 barras No. 4 a 45° en esquinas de vanos de shafts.",
      "Verificar las longitudes de anclaje dentro de los muros portantes de apoyo."
    ],
    "terminationCriterion": "Refuerzo adicional y de punzonamiento instalado al 100% según diseño.",
    "associatedControl": "Comprobación de diámetros, cantidades y longitudes de anclaje de bastones.",
    "evidence": [
      "Checklist de refuerzo adicional de losa",
      "Fotografías de nudos reforzados"
    ]
  },
  "12.02.03": {
    "code": "12.02.03",
    "name": "Instalación de separadores plásticos para garantizar recubrimiento",
    "level": "Operación",
    "definition": "Colocación de silletas plásticas circulares y caballetes metálicos para garantizar el recubrimiento libre de concreto inferior (20 mm) y superior (20 mm) en la losa de 10-12 cm.",
    "scope": "Asegurar que la armadura no descienda al ser transitada por el personal de vaciado ni quede expuesta en el cielo raso inferior tras desencofrar.",
    "responsibles": {
      "reception": "Almacenista.",
      "inspection": "Inspector de calidad.",
      "execution": "Cuadrilla de armadores."
    },
    "materials": [
      "Silletas plásticas de disco o rueda para formaleta de aluminio (h = 20 mm)",
      "Caballetes o banquetas de varilla para separación entre mallas"
    ],
    "operations": [
      "Instalar separadores plásticos de 20 mm bajo la malla inferior a razón de 4 unidades por m².",
      "Colocar caballetes de elevación para soportar la malla y bastones superiores cada 80 cm.",
      "Verificar con flexómetro el recubrimiento libre en toda la extensión de la losa.",
      "Asegurar que los separadores queden trabados en las varillas para que no rueden."
    ],
    "terminationCriterion": "Recubrimiento libre de 20 mm garantizado abajo y arriba en toda la losa.",
    "associatedControl": "Medición física de recubrimientos antes de la autorización de vaciado.",
    "evidence": [
      "Checklist de recubrimientos de losa",
      "Registro fotográfico"
    ]
  },
  "12.03.01": {
    "code": "12.03.01",
    "name": "Fijación de cajas de salida y tubería eléctrica Conduit sobre formaleta",
    "level": "Operación",
    "definition": "Ubicación, anclaje y trazado de cajas octogonales para luminarias y ductos de tubería Conduit corrugada o lisa embebida dentro del espesor de la losa de concreto.",
    "scope": "Fijación segura de cajas a la formaleta mediante imanes o tornillos cortos, sellado de accesos para evitar ingreso de lechada y cruce por encima de la malla inferior.",
    "responsibles": {
      "reception": "Residente eléctrico.",
      "inspection": "Inspector eléctrico e interventoría.",
      "execution": "Oficiales electricistas calificados (con tarjeta CONTE)."
    },
    "materials": [
      "Cajas de paso y octogonales de polipropileno autoextinguible / metálicas",
      "Tubería Conduit corrugada flexible de 1/2\" y 3/4\"",
      "Tapas de sellado de cajas",
      "Pegante para PVC / alambre"
    ],
    "operations": [
      "Trazar sobre la formaleta la ubicación de los centros de iluminación según plano eléctrico.",
      "Fijar las cajas octogonales a la formaleta asegurando su inmovilidad.",
      "Tender la tubería entre cajas asegurándola con alambre a la malla de acero cada 1 metro.",
      "Sellar herméticamente todas las entradas y tapas de cajas con cinta o tapones."
    ],
    "terminationCriterion": "Red eléctrica embebida instalada, amarrada y sellada conforme a planos y RETIE.",
    "associatedControl": "Sonda de paso previa y posterior al vaciado para descartar estrangulamientos.",
    "evidence": [
      "Plano récord de instalaciones eléctricas en losa",
      "Protocolo de liberación eléctrica"
    ]
  },
  "12.03.02": {
    "code": "12.03.02",
    "name": "Colocación de pases hidrosanitarios y mangas de ventilación",
    "level": "Operación",
    "definition": "Instalación de pasamuros verticales de PVC para bajantes de aguas negras, lluvias, ventilaciones y acometidas hidráulicas a través del espesor de la losa.",
    "scope": "Alineación milimétrica con los ductos de los pisos inferiores y sellado perimetral contra la formaleta para evitar que el concreto escurra o mueva el accesorio.",
    "responsibles": {
      "reception": "Residente hidrosanitario.",
      "inspection": "Residente estructural e interventoría.",
      "execution": "Cuadrilla de plomería."
    },
    "materials": [
      "Mangas de PVC sanitario de diámetros 2\", 3\" y 4\"",
      "Plantillas de fijación a formaleta",
      "Tapas de protección temporal"
    ],
    "operations": [
      "Revisar las coordenadas de los shafts y bajantes en los planos hidrosanitarios.",
      "Fijar las mangas a la formaleta mediante platina base o tornillo de ajuste.",
      "Comprobar la verticalidad de cada pase con plomada o nivel de mano.",
      "Tapar herméticamente la boca superior de la manga con cinta o tapón de fábrica."
    ],
    "terminationCriterion": "Todos los pases hidrosanitarios ubicados en cota de plano, fijados y tapados.",
    "associatedControl": "Verificación de alineación vertical plomo con el piso inferior.",
    "evidence": [
      "Checklist de pases en losa",
      "Registro fotográfico"
    ]
  },
  "12.07.01": {
    "code": "12.07.01",
    "name": "Retiro ordenado de paneles de encofrado sin impactos dinámicos",
    "level": "Operación",
    "definition": "Desacople paulatino de los paneles de aluminio del fondo de losa tras verificar que el concreto haya alcanzado la resistencia mínima de desencofrado (típicamente ≥ 70% de f'c, entre 24 y 48 horas).",
    "scope": "Descenso cuidadoso de los paneles mediante despinado controlado, sin propinar golpes de porra o palancas violentas que fisuren la losa tierna recién fundida.",
    "responsibles": {
      "reception": "Maestro de formaleta.",
      "inspection": "Inspector de seguridad y calidad.",
      "execution": "Cuadrilla especializada de desencofrado de losa."
    },
    "materials": [
      "Palancas extractoras autorizadas por el fabricante del sistema",
      "Martillos con cabeza plástica / goma",
      "Carros porta-paneles"
    ],
    "operations": [
      "Constatar en los reportes de rotura a 24 horas que el concreto alcance la resistencia de desencofrado.",
      "Aflojar los pines y cuñas de los perfiles de soporte de borde.",
      "Bajar los paneles uno a uno recibiéndolos entre dos operarios para evitar caídas bruscas.",
      "Trasladar y limpiar inmediatamente los paneles para el siguiente ciclo de vaciado."
    ],
    "terminationCriterion": "Formaleta de losa desmontada sin impactos dinámicos ni desportilladuras.",
    "associatedControl": "Inspección visual inmediata del cielo raso verificando ausencia de deflexiones o fisuras.",
    "evidence": [
      "Autorización de desencofrado con reporte de resistencia temprana",
      "Checklist visual"
    ]
  },
  "12.07.02": {
    "code": "12.07.02",
    "name": "Colocación inmediata de puntales de reapuntalamiento estructural",
    "level": "Operación",
    "definition": "Instalación sistemática de puntales metálicos de reapuntalamiento (re-shoring) bajo la losa inmediatamente después del retiro de los paneles de formaleta.",
    "scope": "Mantener apuntalada la losa en mínimo dos pisos inmediatamente inferiores para redistribuir las cargas de la losa superior durante su fundición según NSR-10 C.6.2.",
    "responsibles": {
      "reception": "Residente estructural.",
      "inspection": "Calculista estructural e interventoría.",
      "execution": "Cuadrilla de reapuntalamiento."
    },
    "materials": [
      "Puntales telescópicos metálicos certificados de alta capacidad",
      "Trípodes de soporte y cabezales de reparto de madera"
    ],
    "operations": [
      "Revisar el esquema de reapuntalamiento aprobado por el ingeniero calculista.",
      "Instalar los puntales en las posiciones calculadas (retícula típica de 1.20 x 1.20 m).",
      "Ajustar la rosca de los puntales a mano con apriete firme sin sobretensar ni levantar la losa.",
      "Mantener los puntales durante el tiempo especificado (mínimo 14 a 21 días o dos niveles)."
    ],
    "terminationCriterion": "Reapuntalamiento instalado según memoria de cálculo en los niveles requeridos.",
    "associatedControl": "Comprobación de verticalidad y torque de apriete en el 100% de los puntales.",
    "evidence": [
      "Plano de distribución de reapuntalamiento firmado",
      "Checklist de verificación de puntales"
    ]
  },
  "13.03.01": {
    "code": "13.03.01",
    "name": "Armado de parrilla inferior y superior en rampa inclinada",
    "level": "Operación",
    "definition": "Disposición y amarre de las barras longitudinales y transversales de refuerzo de flexión y cortante a lo largo de la rampa inclinada de la escalera de concreto.",
    "scope": "Ensamble de la parrilla inferior con separadores de 20 mm y barras superiores de refuerzo negativo en los apoyos de quiebre superior e inferior.",
    "responsibles": {
      "reception": "Residente de acero.",
      "inspection": "Inspector estructural e interventoría.",
      "execution": "Cuadrilla de armadores."
    },
    "materials": [
      "Barras corrugadas W60 (No. 4, No. 5)",
      "Alambre recocido calibre 18",
      "Silletas plásticas de 20 mm"
    ],
    "operations": [
      "Trazar la posición de las barras principales en la formaleta de la rampa.",
      "Colocar las barras longitudinales inferiores dobladas con el ángulo de quiebre de la escalera.",
      "Amarrar las barras de repartición transversales con alambre en cada intersección.",
      "Instalar silletas plásticas para garantizar el recubrimiento libre en toda la rampa."
    ],
    "terminationCriterion": "Armadura de rampa inclinada armada, amarrada y con recubrimiento libre verificado.",
    "associatedControl": "Espaciamiento de barras y ángulo de doblado de quiebres de escalera.",
    "evidence": [
      "Planilla de despiece de acero de escaleras",
      "Protocolo de inspección"
    ]
  },
  "13.03.02": {
    "code": "13.03.02",
    "name": "Colocación de armadura de descansos y ganchos de anclaje",
    "level": "Operación",
    "definition": "Armado de las parrillas horizontal de los descansos intermedios y de piso, empalmando las barras longitudinales con los muros portantes adyacentes mediante dovelas o anclajes a 90°.",
    "scope": "El detalle de nudo en el cambio de pendiente (quiebre de descanso) debe extender las barras en tracción hacia la cara opuesta para evitar el empuje hacia el vacío (splitting).",
    "responsibles": {
      "reception": "Oficial armador.",
      "inspection": "Supervisor estructural.",
      "execution": "Cuadrilla de armadores."
    },
    "materials": [
      "Barras figuradas con patín a 90°",
      "Alambre recocido",
      "Separadores de acero"
    ],
    "operations": [
      "Empalmar las barras de la rampa con las dovelas de espera de los muros de caja de escalera.",
      "Armar la doble parrilla del descanso intermedio respetando los espaciamientos de diseño.",
      "Verificar que las barras que quiebran en tracción se crucen hacia la cara contraria según NSR-10.",
      "Comprobar la rigidez estructural del conjunto antes del cierre de testeros de contrapeldaños."
    ],
    "terminationCriterion": "Armadura de descansos y nudos de quiebre anclados rígidamente según planos.",
    "associatedControl": "Comprobación de longitud de desarrollo de anclajes en descansos (≥ Ld).",
    "evidence": [
      "Checklist de verificación de nudos de quiebre de escalera",
      "Fotografías de acero"
    ]
  },
  "13.05.01": {
    "code": "13.05.01",
    "name": "Desencofrado de testeros de contrapeldaños a las 24 horas",
    "level": "Operación",
    "definition": "Retiro cuidadoso de los tableros verticales que conforman los contrapeldaños (huellas) una vez transcurridas 24 horas desde la fundición del concreto.",
    "scope": "Permite iniciar el allanado y remate de las aristas y filos de los peldaños con llana esquinera antes de que el concreto complete su endurecimiento final.",
    "responsibles": {
      "reception": "Oficial formaletero.",
      "inspection": "Inspector de acabados.",
      "execution": "Cuadrilla de formaleta y remates."
    },
    "materials": [
      "Palancas manuales de madera",
      "Llana esquinera curva de acero (bordeador)",
      "Llana metálica plana"
    ],
    "operations": [
      "Retirar los tornillos y listones de fijación de los testeros de contrahuella.",
      "Desprender los paneles de contrapeldaño de abajo hacia arriba con cuidado.",
      "Perfilar y bolear las aristas de los escalones con la llana bordeador curva.",
      "Resanar pequeñas oquedades con mortero de reparación de fraguado rápido."
    ],
    "terminationCriterion": "Testeros desencofrados a las 24 h y peldaños perfilados con aristas boleadas.",
    "associatedControl": "Verificación de escuadra y plomada de contrahuellas (90° ± 1°).",
    "evidence": [
      "Acta de desencofrado de contrapeldaños",
      "Fotos de escalones perfilados"
    ]
  },
  "13.05.02": {
    "code": "13.05.02",
    "name": "Curado húmedo continuo con arpillera saturada durante 7 días",
    "level": "Operación",
    "definition": "Cobertura completa de todos los escalones, descansos y rampas con mantas de yute o arpillera permanentemente saturadas de agua potable durante mínimo 7 días consecutivos.",
    "scope": "Las escaleras son elementos sometidos a tránsito de obra temprano; el curado estricto evita el desmoronamiento superficial de las aristas y garantiza la durabilidad del concreto.",
    "responsibles": {
      "reception": "Residente de calidad.",
      "inspection": "Interventoría técnica.",
      "execution": "Oficial de curado de obra."
    },
    "materials": [
      "Mantas de arpillera / costales de yute limpios",
      "Manguera de agua potable con rociador",
      "Plástico negro de cobertura"
    ],
    "operations": [
      "Colocar las mantas de yute sobre todos los peldaños inmediatamente después del perfilado.",
      "Saturar con agua por aspersión suave mínimo 3 veces al día para mantener humedad constante.",
      "Cubrir con lámina de plástico negro para evitar la evaporación acelerada por corrientes de aire.",
      "Mantener los puntales de fondo de rampa colocados durante mínimo 14 días."
    ],
    "terminationCriterion": "Curado húmedo ininterrumpido durante 7 días y apuntalamiento inferior mantenido.",
    "associatedControl": "Comprobación diaria de humedad de las mantas en toda la escalera.",
    "evidence": [
      "Planilla diaria de control de curado de escaleras",
      "Registro fotográfico"
    ]
  },
  "10": {
    "code": "10",
    "name": "10.0 Losa de Contrapiso y Acabado de Piso",
    "level": "Actividad",
    "definition": "Construcción integral de la losa de contrapiso sobre terreno compactado, incluyendo barrera de vapor, refuerzo con malla electrosoldada y fibras, fundición de concreto f'c 21 MPa, allanado mecánico y corte de juntas.",
    "scope": "Abarca desde la preparación final del recebo granular hasta el sellado de juntas de contracción y curado químico para los pisos de sótano y primer nivel.",
    "responsibles": {
      "reception": "Residente de obra y supervisor de suelos.",
      "inspection": "Interventoría técnica y supervisor técnico independiente.",
      "execution": "Cuadrilla especializada de pisos industriales y contrapisos."
    },
    "materials": [
      "Concreto f'c 21 MPa con fibra sintética",
      "Malla electrosoldada NTC 2310",
      "Polietileno calibre 6 mils",
      "Membrana de curado ASTM C309",
      "Sello elastomérico de poliuretano"
    ],
    "operations": [
      "Preparar y recibir la base granular con ensayo de densidad ≥95% Proctor Modificado.",
      "Instalar barrera de vapor de polietileno traslapada y sellada.",
      "Tender malla electrosoldada sobre silletas de elevación.",
      "Colocar y reglar concreto f'c 21 MPa con regla vibratoria.",
      "Allanar mecánicamente con helicóptero y aplicar membrana de curado.",
      "Ejecutar cortes de juntas de contracción a 1/3 del espesor dentro de las 24 horas."
    ],
    "terminationCriterion": "Losa de contrapiso fundida, allanada a cota de proyecto, juntas cortadas y curado continuo verificado.",
    "associatedControl": "Control de planitud (FF/FL ASTM E1155) y resistencia de probetas cilíndricas a 28 días.",
    "evidence": [
      "Reporte de densidades de base",
      "Resultados de rotura de probetas de concreto",
      "Plano récord de modulación de juntas"
    ]
  },
  "12": {
    "code": "12",
    "name": "12.0 Losa Maciza de Entrepiso y Cubierta",
    "level": "Actividad",
    "definition": "Construcción del sistema de diafragma horizontal monolítico de entrepiso y cubierta en concreto reforzado vaciado simultáneamente con muros o en ciclo independiente mediante encofrado de aluminio.",
    "scope": "Comprende apuntalamiento, modulación de formaleta, colocación de malla electrosoldada y bastones, redes eléctricas y sanitarias embebidas, vaciado, vibrado, desencofrado y reapuntalamiento estructural.",
    "responsibles": {
      "reception": "Director de obra y residente estructural.",
      "inspection": "Interventoría técnica y supervisor técnico independiente (Ley 1796).",
      "execution": "Cuadrilla de estructura de losas y contratista de formaleta."
    },
    "materials": [
      "Concreto estructural f'c 28/35 MPa",
      "Acero corrugado Grado 60 y mallas electrosoldadas",
      "Formaleta de aluminio modular",
      "Puntales metálicos de reapuntalamiento"
    ],
    "operations": [
      "Montar y nivelar el encofrado de losa con puntales y cabezales.",
      "Armar mallas inferiores y superiores con separadores de 20 mm.",
      "Fijar redes eléctricas y pasamuros sanitarios.",
      "Vaciar y vibrar concreto premezclado en franjas continuas.",
      "Allanar superficie y aplicar curado húmedo o químico.",
      "Desencofrar a las 24-48 horas e instalar de inmediato los puntales de reapuntalamiento."
    ],
    "terminationCriterion": "Losa de entrepiso vaciada a cota, sin deflexiones fuera de norma, curada y con reapuntalamiento verificado.",
    "associatedControl": "Control topográfico de flechas, resistencia a 24 horas para desencofrado y rotura a 28 días.",
    "evidence": [
      "Protocolo de liberación de losa firmado",
      "Reportes de resistencia de concreto",
      "Planilla de reapuntalamiento"
    ]
  },
  "13": {
    "code": "13",
    "name": "13.0 Escaleras Macizas en Concreto Reforzado",
    "level": "Actividad",
    "definition": "Ejecución monolítica de las rampas inclinadas, peldaños y descansos de las escaleras de emergencia y circulación vertical del edificio en concreto estructural f'c 28 MPa.",
    "scope": "Trazado topográfico de contrahuellas y huellas, encofrado de rampa y testeros, armado de refuerzo continuo longitudinal y transversal, vaciado, perfilado de aristas y curado.",
    "responsibles": {
      "reception": "Residente estructural.",
      "inspection": "Inspector estructural e interventoría.",
      "execution": "Cuadrilla de escaleras y formaleteros."
    },
    "materials": [
      "Concreto estructural f'c 28 MPa",
      "Barras corrugadas W60 (No. 4, No. 5)",
      "Tableros de formaleta para contrapeldaños",
      "Curador químico / mantas de yute"
    ],
    "operations": [
      "Trazar los peldaños en los muros perimetrales de la caja de escalera.",
      "Armar el encofrado de fondo de rampa con puntales telescópicos.",
      "Colocar y amarrar la armadura inferior y superior con ganchos de anclaje en descansos.",
      "Fijar los testeros de contrapeldaño a plomo y escuadra.",
      "Vaciar concreto de consistencia plástica vibrando cuidadosamente cada peldaño.",
      "Desencofrar testeros a las 24 horas y perfilar aristas con llana esquinera."
    ],
    "terminationCriterion": "Escalera construida conforme a dimensiones de huella/contrahuella de planos arquitectónicos y resistencia verificada.",
    "associatedControl": "Tolerancia en dimensiones de peldaño: ±3 mm; verticalidad y paralelismo de aristas.",
    "evidence": [
      "Verificación geométrica de huellas y contrahuellas",
      "Remisión y cilindros de concreto f'c 28 MPa"
    ]
  },
  "14": {
    "code": "14",
    "name": "14.0 Culatas, Remates y Antepechos de Cubierta",
    "level": "Actividad",
    "definition": "Construcción de los elementos estructurales y de confinamiento perimetral en el nivel superior del edificio para remate de fachada, soporte de cubierta y muros cortafuego.",
    "scope": "Encofrado aéreo, armado de acero de refuerzo perimetral, anclajes para estructura de cubierta, vaciado de concreto y desencofrado con medidas de seguridad contra caídas en altura.",
    "responsibles": {
      "reception": "Residente general.",
      "inspection": "Inspector de calidad y residente SST.",
      "execution": "Cuadrilla de estructura y especialistas en trabajo en alturas."
    },
    "materials": [
      "Concreto f'c 21/28 MPa",
      "Acero corrugado Grado 60",
      "Formaleta modular y andamios certificados",
      "Líneas de vida temporales"
    ],
    "operations": [
      "Instalar líneas de vida y sistemas de protección contra caídas perimetrales en cubierta.",
      "Encofrar los antepechos y culatas respetando pendientes de desagüe.",
      "Armar acero longitudinal y dovelas de confinamiento.",
      "Vaciar y vibrar concreto cuidando recubrimientos libres de 20 mm.",
      "Desencofrar y curar mediante compuesto de membrana reflectiva."
    ],
    "terminationCriterion": "Culatas y antepechos fundidos a plomo y cota, con anclajes embebidos y curado verificado.",
    "associatedControl": "Verificación de verticalidad, impermeabilidad de juntas y cota de rasante superior.",
    "evidence": [
      "Permiso de trabajo en alturas firmado",
      "Protocolo de liberación de remates de cubierta"
    ]
  },
  "15": {
    "code": "15",
    "name": "15.0 Tanques de Almacenamiento de Agua Potable y RCI",
    "level": "Actividad",
    "definition": "Construcción de la estructura estanca en concreto reforzado para reserva de agua potable de consumo y red contra incendio (RCI), con aditivo hidrófugo y sellos hidroexpansivos en juntas.",
    "scope": "Incluye solado, losa de fondo, muros perimetrales estancos, pantallas divisorias, losa de tapa, pases hidromecánicos con brida rompe-aguas y prueba de estanqueidad de 72 horas.",
    "responsibles": {
      "reception": "Director técnico de proyecto.",
      "inspection": "Interventoría técnica y supervisor técnico independiente.",
      "execution": "Cuadrilla especializada de estructuras hidráulicas."
    },
    "materials": [
      "Concreto impermeable f'c 28/35 MPa con aditivo cristalino (tipo Xypex / Sika WT)",
      "Bandas Waterstop hidroexpansivas de cloruro de polivinilo / bentonita",
      "Acero corrugado W60",
      "Mortero impermeable de sellado"
    ],
    "operations": [
      "Colocar solado y armar la losa de fondo del tanque con foso de succión.",
      "Instalar banda Waterstop centrada en la junta fría entre fondo y muros perimetrales.",
      "Armar doble malla de acero y colocar pases con bridas rompe-aguas soldadas.",
      "Encofrar con paneles limpios y tensores con tapón hermético.",
      "Vaciar concreto impermeable en ciclo continuo vibrando intensamente.",
      "Curar húmedamente durante 14 días continuos.",
      "Efectuar prueba de estanqueidad hidrostática llenando a capacidad máxima durante 72 horas."
    ],
    "terminationCriterion": "Tanque fundido, estanco al 100%, sin filtraciones ni descenso de nivel tras 72 horas de prueba.",
    "associatedControl": "Inspección de fugas en juntas y esquinas, medición de nivel de agua con escala milimétrica.",
    "evidence": [
      "Acta formal de prueba de estanqueidad hidrostática",
      "Reportes de rotura de cilindros f'c 28 MPa"
    ]
  },
  "16": {
    "code": "16",
    "name": "16.0 Acabados Arquitectónicos Estructurales y Despunte",
    "level": "Actividad",
    "definition": "Tratamiento, desbaste de rebabas, saneamiento superficial y resane de orificios de pasadores en muros y losas de concreto a la vista o preparados para estuco.",
    "scope": "Recorrido sistemático por todos los niveles desencofrados para sellar perforaciones de tensores con mortero impermeable, pulir aristas y retirar salpicaduras de concreto.",
    "responsibles": {
      "reception": "Residente de acabados.",
      "inspection": "Interventoría técnica y calidad.",
      "execution": "Cuadrilla especializada de resanes y pulido de concreto."
    },
    "materials": [
      "Mortero de reparación estructural sin retracción (SikaTop / Euco)",
      "Tapones cónicos de caucho/plástico",
      "Pulidora angular con copa diamantada",
      "Imprimante acrílico"
    ],
    "operations": [
      "Retirar restos de corbatas y desmoldante de las caras de concreto.",
      "Insertar tapón cónico en el centro del orificio del pasador.",
      "Rellenar y enrasar el orificio con mortero de reparación estructural de alta adherencia.",
      "Desbastar con copa diamantada las rebabas o desalineaciones en juntas de panel.",
      "Limpiar con cepillo y dejar la superficie lisa y uniforme."
    ],
    "terminationCriterion": "100% de orificios de corbata sellados, rebabas pulidas y caras de concreto conformes.",
    "associatedControl": "Inspección visual y frotado táctil de planitud en uniones de encofrado.",
    "evidence": [
      "Checklist de inspección de concreto terminado piso por piso",
      "Registro fotográfico"
    ]
  },
  "17": {
    "code": "17",
    "name": "17.0 Cierre Técnico, Dossier y Entrega de Estructura",
    "level": "Actividad",
    "definition": "Consolidación documental, levantamiento topográfico As-Built final, balance técnico y suscripción del acta de recibo y liquidación de la estructura del proyecto.",
    "scope": "Abarca la recopilación de todas las pruebas de laboratorio, certificados de calidad de materiales, planos récord firmados por el calculista y entrega a gerencia e interventoría.",
    "responsibles": {
      "reception": "Gerente de proyecto y propietario.",
      "inspection": "Supervisor técnico independiente (Ley 1796) e interventoría.",
      "execution": "Director de obra y equipo de calidad."
    },
    "materials": [
      "Dossier técnico foliado en medio físico y magnético",
      "Planos As-Built en poliéster y DWG/PDF",
      "Certificación técnica de ocupación"
    ],
    "operations": [
      "Compilar la totalidad de cilindros ensayados a 28 días y generar el análisis estadístico NSR-10.",
      "Anexar las actas de liberación de acero, formaleta y vaciado de todos los niveles.",
      "Elaborar y visar los planos As-Built con base en los levantamientos topográficos finales.",
      "Obtener la Certificación Técnica de Ocupación expedida por la supervisión técnica independiente.",
      "Suscribir el Acta Final de Recibo a Satisfacción de la Estructura."
    ],
    "terminationCriterion": "Certificación Técnica de Ocupación emitida y Acta Final de Entrega firmada sin pendientes.",
    "associatedControl": "Índice de completitud del dossier de calidad al 100% y aprobación del diseñador estructural.",
    "evidence": [
      "Certificación Técnica de Ocupación (Ley 1796)",
      "Dossier de calidad estructural",
      "Acta final de liquidación"
    ]
  },
  "03": {
    "code": "03",
    "name": "3.0 Conexión Pilas - Vigas de Cimentación",
    "level": "Actividad",
    "definition": "Interconexión estructural monolítica entre la cabeza de las pilas profundas tipo Caisson y las vigas de amarre de la cimentación superficial.",
    "scope": "Descabezado de concreto contaminado, saneamiento de dovelas de acero, picado de rugosidad para cortante por fricción y aplicación de puente de adherencia.",
    "responsibles": {
      "reception": "Residente de cimentación.",
      "inspection": "Inspector estructural e interventoría.",
      "execution": "Cuadrilla de demolición controlada y armadores."
    },
    "materials": [
      "Puente de adherencia epóxico",
      "Martillos demoledores livianos",
      "Gratas de alambre",
      "Nivel óptico"
    ],
    "operations": [
      "Trazar cota de descabece y ejecutar corte perimetral con disco diamantado.",
      "Demoler mecánicamente la cabeza de concreto hasta cota de proyecto.",
      "Limpiar y cepillar con grata las barras longitudinales expuestas.",
      "Escarificar la superficie para lograr rugosidad ≥ 6 mm según NSR-10.",
      "Aplicar puente de adherencia epóxico antes del vaciado de la viga."
    ],
    "terminationCriterion": "Cabeza de pila descabezada a cota de diseño, barras limpias, superficie rugosa y puente aplicado.",
    "associatedControl": "Cota altimétrica de rasante de pila (±5 mm) y rugosidad superficial.",
    "evidence": [
      "Cartera topográfica de cotas de descabece",
      "Protocolo de liberación de conexión pila-viga"
    ]
  },
  "04": {
    "code": "04",
    "name": "4.0 Replanteo y Trazado de Vigas de Cimentación",
    "level": "Actividad",
    "definition": "Materialización y verificación en terreno de los ejes estructurales, anchos y profundidades de las vigas de amarre y dados de cimentación del proyecto.",
    "scope": "Instalación de caballetes de replanteo, bajada de líneas de eje con plomada o estación total, demarcación de anchos y control de cotas de excavación.",
    "responsibles": {
      "reception": "Topógrafo de obra.",
      "inspection": "Topógrafo de interventoría.",
      "execution": "Comisión de topografía y auxiliares."
    },
    "materials": [
      "Estación total de precisión",
      "Prismas y jalones",
      "Caballetes de madera",
      "Tiralíneas y pintura"
    ],
    "operations": [
      "Verificar las coordenadas de las bases topográficas del proyecto (BM).",
      "Trazar los ejes principales longitudinales y transversales.",
      "Bajar alineamientos a las zanjas y marcar bordes teóricos de vigas.",
      "Controlar las cotas de fondo y espesor de solado de limpieza."
    ],
    "terminationCriterion": "Ejes y bordes de vigas trazados con error milimétrico menor a 3 mm y cotas aprobadas.",
    "associatedControl": "Error de cierre poligonal y altimétrico conforme a normas topográficas.",
    "evidence": [
      "Cartera de campo de replanteo",
      "Acta de liberación topográfica de ejes"
    ]
  },
  "05": {
    "code": "05",
    "name": "5.0 Redes Hidrosanitarias y Pasamuros Embebidos en Cimentación",
    "level": "Actividad",
    "definition": "Instalación de mangas, pasantes y tuberías de desagüe pluvial, sanitario y ventilación que atraviesan o quedan enterradas bajo las vigas de cimentación.",
    "scope": "Cruce de planos de instalaciones contra planos estructurales, colocación de camisas de pase en vigas, refuerzo diagonal en aberturas y pruebas de hermeticidad.",
    "responsibles": {
      "reception": "Residente hidrosanitario.",
      "inspection": "Residente estructural e interventoría.",
      "execution": "Cuadrilla de plomería y armadores."
    },
    "materials": [
      "Mangas de PVC sanitario",
      "Refuerzo de acero diagonal Grado 60",
      "Tapones de prueba",
      "Espuma expansiva"
    ],
    "operations": [
      "Superponer planos sanitarios y estructurales para definir ubicación de pases.",
      "Instalar mangas en el tercio central del peralte de las vigas.",
      "Colocar refuerzo perimetral diagonal en aberturas mayores a 4 pulgadas.",
      "Sellar herméticamente las bocas de tubería para evitar entrada de lechada.",
      "Efectuar pruebas hidrostáticas en redes enterradas."
    ],
    "terminationCriterion": "Pases y redes instalados en cotas de diseño, asegurados rígidamente y probados herméticamente.",
    "associatedControl": "Comprobación de no invasión de zonas de confinamiento por cortante y pruebas de presión.",
    "evidence": [
      "Plano récord de pases en cimentación",
      "Acta de prueba hidrostática"
    ]
  },
  "06": {
    "code": "06",
    "name": "6.0 Vigas de Amarre y Confinamiento de Cimentación",
    "level": "Actividad",
    "definition": "Construcción integral de la retícula de vigas de amarre aéreas o enterradas que amarran los dados de pilotes y pilas para formar un sistema sismorresistente cerrado.",
    "scope": "Solado de limpieza, armado de canastas de acero longitudinal y estribos de confinamiento a 135°, encofrado, vaciado de concreto f'c 28 MPa, vibrado, desencofrado y curado.",
    "responsibles": {
      "reception": "Director de obra y residente de cimentación.",
      "inspection": "Supervisor estructural e interventoría técnica.",
      "execution": "Cuadrillas de acero, formaleta y concreto."
    },
    "materials": [
      "Concreto premezclado f'c 28 MPa",
      "Acero corrugado W60",
      "Silletas de 75 mm",
      "Formaleta lateral modular",
      "Membrana de curado"
    ],
    "operations": [
      "Limpiar zanjas y vaciar solado de limpieza de 5 cm en concreto pobre.",
      "Armar canastas de acero con estribos de confinamiento según NSR-10.",
      "Instalar silletas para garantizar recubrimiento libre de 75 mm.",
      "Encofrar con paneles rígidos apuntalados lateralmente.",
      "Vaciar concreto por capas y compactar con vibrador de inmersión.",
      "Desencofrar a las 24 horas y curar continuamente durante 7 días."
    ],
    "terminationCriterion": "Vigas fundidas con concreto f'c 28 MPa, dimensiones conformes, dovelas alineadas y curado certificado.",
    "associatedControl": "Tolerancias dimensionales ACI 117 y control estadístico de resistencia de probetas.",
    "evidence": [
      "Protocolo de liberación de vigas de amarre",
      "Reportes de rotura de cilindros"
    ]
  },
  "07": {
    "code": "07",
    "name": "7.0 Dovelas y Arranques de Muros Portantes DMO",
    "level": "Actividad",
    "definition": "Instalación y verificación de la totalidad de varillas verticales de acero corrugado ancladas en las vigas de cimentación para empalmar con los muros portantes del primer piso.",
    "scope": "Posicionamiento con plantilla, anclaje inferior con pata a 90°, amarre rígido, control topográfico de verticalidad, colocación de capuchones de protección y liberación formal.",
    "responsibles": {
      "reception": "Residente de estructura.",
      "inspection": "Inspector estructural e interventoría.",
      "execution": "Cuadrilla de armadores de hierro."
    },
    "materials": [
      "Barras corrugadas W60 (No. 4, No. 5)",
      "Alambre recocido calibre 18",
      "Capuchones protectores tipo hongo certificados",
      "Plantillas de modulación"
    ],
    "operations": [
      "Presentar plantilla de replanteo sobre la armadura de la viga.",
      "Colocar las dovelas con su pata apoyada sobre el acero inferior.",
      "Amarrar firmemente en mínimo tres puntos a la canasta de la viga.",
      "Comprobar verticalidad y alineación con estación total.",
      "Instalar capuchones de seguridad en todos los extremos expuestos.",
      "Suscribir acta de liberación antes de fundir las vigas."
    ],
    "terminationCriterion": "100% de dovelas colocadas en eje teórico, con longitudes de traslape conformes y protegidas con capuchones.",
    "associatedControl": "Verificación de longitud de desarrollo Ld y tolerancia de eje < 3 mm.",
    "evidence": [
      "Checklist de inspección dimensional de dovelas",
      "Acta formal de liberación"
    ]
  },
  "08": {
    "code": "08",
    "name": "8.0 Relleno y Compactación de Terreno en Cajuela",
    "level": "Actividad",
    "definition": "Ejecución por capas compactadas del relleno granular seleccionado en los espacios confinados entre vigas de cimentación hasta la cota de subbase del contrapiso.",
    "scope": "Limpieza de cajuelas, extendido de material en capas sueltas de máximo 20 cm, humectación óptima, compactación con rodillo y rana mecánica, y control de densidad.",
    "responsibles": {
      "reception": "Residente de suelos y terracería.",
      "inspection": "Inspector geotécnico e interventoría.",
      "execution": "Operadores de maquinaria y cuadrilla de compactación."
    },
    "materials": [
      "Material granular clasificado tipo recebo B-200 / subbase",
      "Rodillo vibrocompactador de 1-2 ton",
      "Vibropisón tipo canguro",
      "Agua de humectación"
    ],
    "operations": [
      "Retirar escombros y lodos del fondo de las cajuelas.",
      "Extender el material en capas de 15 a 20 cm de espesor suelto.",
      "Humectar mediante aspersión homogénea a la humedad óptima del Proctor.",
      "Compactar con pasadas cruzadas de rodillo y rana en bordes adyacentes a vigas.",
      "Ejecutar ensayos de densidad de campo con cono de arena (≥95% Proctor Modificado).",
      "Nivelar y rasantear topográficamente la superficie final."
    ],
    "terminationCriterion": "Relleno conformado a cota de subbase con 100% de densidades de campo ≥ 95% del Proctor Modificado.",
    "associatedControl": "Ensayos de densidad in situ cada 100 m² y control altimétrico de rasante.",
    "evidence": [
      "Reportes oficiales de laboratorio de densidades",
      "Cartera topográfica de rasante"
    ]
  },
  "09": {
    "code": "09",
    "name": "9.0 Subbase Granular y Acondicionamiento para Contrapiso",
    "level": "Actividad",
    "definition": "Suministro, compactación de base granular de 10-15 cm, tendido de barrera de vapor, colocación de malla electrosoldada e instalación de juntas perimetrales de aislamiento.",
    "scope": "Acondicionamiento integral de la plataforma de soporte para la placa de contrapiso, garantizando aislamiento hidrófugo y desacople mecánico de muros.",
    "responsibles": {
      "reception": "Residente de contrapiso.",
      "inspection": "Inspector de calidad e interventoría.",
      "execution": "Cuadrilla de contrapiso y encofradores."
    },
    "materials": [
      "Recebo B-600 / grava de base",
      "Polietileno de 6 mils",
      "Malla electrosoldada NTC 2310",
      "Tiras de poliestireno de 10 mm",
      "Silletas plásticas"
    ],
    "operations": [
      "Extender y compactar capa de base granular de 10 a 15 cm.",
      "Efectuar pruebas hidrostáticas en redes hidrosanitarias enterradas.",
      "Tender lámina de polietileno traslapada 20 cm y sellada con cinta adhesiva.",
      "Colocar malla electrosoldada sobre silletas para garantizar elevación.",
      "Instalar tiras de aislamiento perimetral en contacto con muros y columnas.",
      "Fijar testeros de confinamiento a cota de acabado de piso."
    ],
    "terminationCriterion": "Plataforma con base compactada, barrera de vapor continua, malla suspendida y aislamiento colocado.",
    "associatedControl": "Inspección de hermeticidad de barrera de vapor y nivelación de maestras.",
    "evidence": [
      "Checklist de liberación de plataforma de contrapiso",
      "Registro fotográfico"
    ]
  },
  "01.01.01": {
    "code": "01.01.01",
    "name": "Diseño y Aprobación de Plan de Calidad de Cimentación",
    "level": "Paquete de Trabajo",
    "definition": "Elaboración, revisión técnica y visado formal del Plan de Control de Calidad específico para las fases de excavación profunda y cimentaciones.",
    "scope": "Definición de frecuencias de muestreo, criterios de aceptación/rechazo y formatos de liberación obligatorios para pilas, vigas y contrapiso.",
    "responsibles": {
      "reception": "Director de Obra.",
      "inspection": "Interventor Líder.",
      "execution": "Ingeniero de Calidad."
    },
    "materials": [
      "Formatos de inspección técnica",
      "Norma ISO 9001 / NSR-10 Título C"
    ],
    "operations": [
      "Redactar protocolos de liberación.",
      "Consensuar puntos de parada obligatorios (Hold Points).",
      "Aprobar por parte de la interventoría técnica."
    ],
    "terminationCriterion": "Plan de Calidad aprobado por la interventoría y socializado al personal.",
    "associatedControl": "Auditoría interna de calidad semanal.",
    "evidence": [
      "Plan de aseguramiento de calidad firmado",
      "Acta de socialización"
    ]
  },
  "01.01.02": {
    "code": "01.01.02",
    "name": "Calibración y Certificación de Equipos de Ensayo Geotécnico",
    "level": "Paquete de Trabajo",
    "definition": "Verificación metrológica y certificación de vigencia de prensas de rotura, conos de arena, balanzas y densímetros en laboratorios acreditados.",
    "scope": "Acreditación ONAC o equivalente de los equipos utilizados para control de calidad de suelos y concretos.",
    "responsibles": {
      "reception": "Ingeniero de Calidad.",
      "inspection": "Interventoría.",
      "execution": "Laboratorio de calibración certificado."
    },
    "materials": [
      "Certificados de calibración de patrones",
      "Etiquetas de inspección metrológica"
    ],
    "operations": [
      "Enviar equipos a laboratorio acreditado.",
      "Revisar curvas de calibración.",
      "Colocar sellos de vigencia en los equipos."
    ],
    "terminationCriterion": "100% de equipos con certificado de calibración vigente menor a 1 año.",
    "associatedControl": "Inspección de etiquetas y certificados antes de cada campaña.",
    "evidence": [
      "Certificados metrológicos ONAC",
      "Hoja de vida de equipos"
    ]
  },
  "01.01.03": {
    "code": "01.01.03",
    "name": "Plan de Muestreo y Ensayos de Suelos y Concretos",
    "level": "Paquete de Trabajo",
    "definition": "Programación sistemática de tomas de cilindros, viguetas, muestras de suelo Proctor y ensayos de cono de arena según metros cúbicos y áreas.",
    "scope": "Establecer lotes de control conforme a NSR-10 C.5.6 (mínimo 1 muestra por cada 40 m³ o 200 m² de losa).",
    "responsibles": {
      "reception": "Residente de Calidad.",
      "inspection": "Interventoría Técnica.",
      "execution": "Laboratorista residente."
    },
    "materials": [
      "Formatos de toma de muestras",
      "Moldes para probetas cilíndricas"
    ],
    "operations": [
      "Calcular lotes de vaciado según cronograma.",
      "Establecer frecuencias mínimas de muestreo.",
      "Consignar en bitácora de calidad."
    ],
    "terminationCriterion": "Cronograma y matriz de ensayos aprobada y vigente.",
    "associatedControl": "Control de frecuencia de muestreo NSR-10 C.5.6.",
    "evidence": [
      "Matriz de ensayos programados vs ejecutados",
      "Planillas de toma"
    ]
  },
  "01.06": {
    "code": "01.06",
    "name": "Control de Calidad del Acero de Refuerzo",
    "level": "Subactividad",
    "definition": "Inspección técnica, ensayos mecánicos de tracción y doblado, y trazabilidad por colada del acero corrugado Grado 60 y mallas electrosoldadas.",
    "scope": "Verificación de certificados de conformidad ICONTEC/ASTM y ensayos de laboratorio por cada 20 toneladas de acero ingresado a obra.",
    "responsibles": {
      "reception": "Almacenista y Residente de Acero.",
      "inspection": "Inspector de Calidad e Interventoría.",
      "execution": "Proveedor siderúrgico y cuadrilla de figurado."
    },
    "materials": [
      "Barras corrugadas Grado 60 (NSR-10 C.3.5)",
      "Mallas electrosoldadas NTC 2310"
    ],
    "operations": [
      "Comprobar número de colada y resaltes de corruga.",
      "Muestrear barras para ensayo de fluencia y tracción.",
      "Verificar radios de doblado en frío."
    ],
    "terminationCriterion": "Acero con ensayos mecánicos conformes fy ≥ 420 MPa y relación fu/fy ≥ 1.25.",
    "associatedControl": "Ensayos de laboratorio acreditado por lote de recepción.",
    "evidence": [
      "Certificados de molino siderúrgico",
      "Reportes de ensayo de tracción"
    ]
  },
  "01.06.01": {
    "code": "01.06.01",
    "name": "Recepción y Trazabilidad por Colada de Acero Grado 60",
    "level": "Paquete de Trabajo",
    "definition": "Control de ingreso de atados de varilla, verificación de etiquetas de fábrica y asignación de código interno de lote por colada.",
    "scope": "Inspección de diámetros nominales, ausencia de oxidación picante y archivo sistemático de certificados.",
    "responsibles": {
      "reception": "Almacenista técnico.",
      "inspection": "Residente de calidad.",
      "execution": "Auxiliar de almacén."
    },
    "materials": [
      "Atados de barras corrugadas",
      "Etiquetas de trazabilidad"
    ],
    "operations": [
      "Cotejar etiqueta física con remisión.",
      "Medir diámetro con calibrador pie de rey.",
      "Archivar certificado de molino."
    ],
    "terminationCriterion": "100% de atados identificados y con certificado conforme.",
    "associatedControl": "Inspección física de corrugas y marcado de barras.",
    "evidence": [
      "Remisiones de entrega",
      "Certificado de calidad de fabricante"
    ]
  },
  "01.06.02": {
    "code": "01.06.02",
    "name": "Ensayos de Tracción y Doblado en Laboratorio Acreditado",
    "level": "Paquete de Trabajo",
    "definition": "Ejecución de ensayos destructivos de tensión, límite elástico y doblado en probetas de varilla extraídas en obra.",
    "scope": "Ensayo de 1 juego de probetas por cada diámetro y por cada 20 toneladas de acero según NSR-10 C.3.5.",
    "responsibles": {
      "reception": "Residente de calidad.",
      "inspection": "Interventoría.",
      "execution": "Laboratorio acreditado ONAC."
    },
    "materials": [
      "Probetas de barra de 1 metro de longitud",
      "Máquina universal de ensayos"
    ],
    "operations": [
      "Extraer muestras aleatorias en presencia de interventoría.",
      "Rotular y enviar a laboratorio.",
      "Analizar diagrama esfuerzo-deformación."
    ],
    "terminationCriterion": "Valores de fy ≥ 420 MPa, fu ≥ 525 MPa y elongación > 12% conformes.",
    "associatedControl": "Criterios de aceptación NSR-10 Título C.",
    "evidence": [
      "Reporte oficial de ensayo de tracción y doblado",
      "Curvas esfuerzo-deformación"
    ]
  },
  "01.07": {
    "code": "01.07",
    "name": "Control de Calidad del Concreto Estructural",
    "level": "Subactividad",
    "definition": "Monitoreo técnico de la mezcla de concreto premezclado en estado fresco (asentamiento, temperatura, masa unitaria) y endurecido (rotura de probetas cilíndricas a 7, 14 y 28 días).",
    "scope": "Aplica a todos los elementos estructurales fundidos en obra: caissons, vigas de cimentación, muros y losas.",
    "responsibles": {
      "reception": "Laboratorista de obra.",
      "inspection": "Interventoría técnica independiente.",
      "execution": "Planta concretera y cuadrilla de vaciado."
    },
    "materials": [
      "Concretos premezclados f'c 21, 28 y 35 MPa",
      "Cono de Abrams (NTC 396)",
      "Moldes cilíndricos 10x20 cm / 15x30 cm"
    ],
    "operations": [
      "Verificar hora de cargue en remisión (< 90 minutos).",
      "Realizar ensayo de asentamiento (slump).",
      "Moldear mínimo 4 probetas cilíndricas por cada vaciado.",
      "Curar en pileta a 23°C ± 2°C.",
      "Ensayar a compresión a 7 y 28 días."
    ],
    "terminationCriterion": "Resistencia promedio de probetas a 28 días f'cr ≥ f'c + 1.34s según NSR-10 C.5.6.",
    "associatedControl": "Evaluación estadística de resistencia y control de rechazo de concreto no conforme.",
    "evidence": [
      "Remisiones de concreto premezclado",
      "Planilla de toma de cilindros",
      "Informes de rotura a 28 días"
    ]
  },
  "01.07.01": {
    "code": "01.07.01",
    "name": "Ensayos en Estado Fresco (Slump, Temperatura, Rendimiento)",
    "level": "Paquete de Trabajo",
    "definition": "Determinación de la trabajabilidad, temperatura de mezcla y masa unitaria a la llegada de cada camión mixer a pie de obra.",
    "scope": "Ensayo de asentamiento con cono de Abrams según NTC 396 antes de descargar el camión.",
    "responsibles": {
      "reception": "Inspector de concreto.",
      "inspection": "Interventor de vaciado.",
      "execution": "Laboratorista de obra."
    },
    "materials": [
      "Cono de Abrams con varilla punta de bala",
      "Termómetro digital bimetálico",
      "Recipiente volumétrico calibrado"
    ],
    "operations": [
      "Llenar el cono en tres capas apisonando 25 veces por capa.",
      "Medir el descenso en pulgadas.",
      "Verificar que la temperatura no supere 32°C."
    ],
    "terminationCriterion": "Asentamiento dentro de la tolerancia de diseño (ej. 6\" ± 1\").",
    "associatedControl": "Rechazo inmediato de viajes que excedan asentamiento o tiempo de viaje.",
    "evidence": [
      "Planilla de control de concreto fresco por camión mixer",
      "Fotos de slump"
    ]
  },
  "01.07.02": {
    "code": "01.07.02",
    "name": "Moldeo, Curado y Fallado de Probetas a 7, 14 y 28 Días",
    "level": "Paquete de Trabajo",
    "definition": "Fabricación de cilindros normalizados, almacenamiento en tanque de curado húmedo con cal y ensayo de compresión en prensa hidráulica.",
    "scope": "Mínimo 1 juego de cilindros (4 unidades) por cada 40 m³ de concreto colocado en la estructura.",
    "responsibles": {
      "reception": "Laboratorista.",
      "inspection": "Interventoría.",
      "execution": "Técnico de laboratorio acreditado."
    },
    "materials": [
      "Moldes cilíndricos estándar",
      "Tanque de curado con agua saturada de cal",
      "Prensa hidráulica calibrada"
    ],
    "operations": [
      "Moldear probetas compactando por apisonado o vibrado.",
      "Desmoldar a las 24 horas e ingresar al tanque de curado.",
      "Fallar 1 probeta a 7 días, 1 a 14 días y 2 a 28 días.",
      "Calcular esfuerzo de rotura en MPa."
    ],
    "terminationCriterion": "Resistencia a 28 días conforme al criterio de aceptación NSR-10 C.5.6.3.",
    "associatedControl": "Prensa calibrada y velocidad de carga controlada (0.25 MPa/s).",
    "evidence": [
      "Reportes oficiales de rotura de cilindros",
      "Gráficas de resistencia vs tiempo"
    ]
  },
  "01.08": {
    "code": "01.08",
    "name": "Topografía y Control Geométrico",
    "level": "Subactividad",
    "definition": "Servicios topográficos permanentes para materialización de ejes, traslados de cotas, plomos verticales y levantamientos As-Built de la estructura.",
    "scope": "Abarca desde la monumentación de BM de referencia hasta el control de verticalidad de muros y niveles de losa en cada piso.",
    "responsibles": {
      "reception": "Topógrafo líder.",
      "inspection": "Topógrafo de interventoría.",
      "execution": "Comisión de topografía."
    },
    "materials": [
      "Estación total de 1\"",
      "Nivel óptico de precisión",
      "Prismas, jalones y miras"
    ],
    "operations": [
      "Monumentar vértices y puntos de control BM.",
      "Replantear ejes estructurales con estación total.",
      "Nivelar cabezas de formaleta y cotas de vaciado.",
      "Levantar verticalidad de muros tras desencofrar."
    ],
    "terminationCriterion": "Desviaciones dimensionales y de plomo dentro de las tolerancias ACI 117.",
    "associatedControl": "Cierre angular y lineal de poligonales de control.",
    "evidence": [
      "Carteras de topografía firmadas",
      "Planos de replanteo y verticalidad"
    ]
  },
  "01.08.01": {
    "code": "01.08.01",
    "name": "Monumentación de Puntos de Control y BM Geodésicos",
    "level": "Paquete de Trabajo",
    "definition": "Construcción de mojones de concreto con placa de bronce amarrados a la red geodésica del IGAC para el control de coordenadas del proyecto.",
    "scope": "Mínimo 3 mojones protegidos fuera del área de influencia de excavaciones.",
    "responsibles": {
      "reception": "Topógrafo.",
      "inspection": "Interventoría.",
      "execution": "Comisión de topografía."
    },
    "materials": [
      "Mojones de concreto f'c 21 MPa",
      "Plaquetas de bronce",
      "Receptor GNSS de doble frecuencia"
    ],
    "operations": [
      "Fundir mojones en terreno firme.",
      "Posicionar con GPS diferencial en modo estático.",
      "Certificar coordenadas Magna-Sirgas."
    ],
    "terminationCriterion": "Mojones protegidos con coordenadas y cotas certificadas.",
    "associatedControl": "Precisión milimétrica del enlace geodésico.",
    "evidence": [
      "Certificación de puntos BM y vértices geodésicos",
      "Fotos de mojones"
    ]
  },
  "01.08.02": {
    "code": "01.08.02",
    "name": "Replanteo de Ejes y Niveles con Estación Total",
    "level": "Paquete de Trabajo",
    "definition": "Traslado y marcado de las líneas de eje y puntos guía para excavaciones, armaduras y encofrados en cada fase de obra.",
    "scope": "Trazado con estación total de precisión milimétrica.",
    "responsibles": {
      "reception": "Oficial de obra.",
      "inspection": "Topógrafo de interventoría.",
      "execution": "Topógrafo de obra."
    },
    "materials": [
      "Estación total",
      "Cintas métricas de acero",
      "Pintura y clavos de acero"
    ],
    "operations": [
      "Estacionar sobre vértice certificado.",
      "Disparar coordenadas de los ejes proyectados.",
      "Materializar puntos sobre caballetes o losas de concreto."
    ],
    "terminationCriterion": "Ejes marcados con tolerancia < 2 mm respecto al plano.",
    "associatedControl": "Chequeo de diagonales y cierre perimetral.",
    "evidence": [
      "Cartera de campo de replanteo",
      "Acta de entrega de ejes"
    ]
  },
  "01.08.03": {
    "code": "01.08.03",
    "name": "Control de Plomos y Verticalidad de Elementos Estructurales",
    "level": "Paquete de Trabajo",
    "definition": "Medición sistemática del plomo de muros portantes y columnas en cada nivel antes y después del vaciado del concreto.",
    "scope": "Verificación de que el desplome no supere h/500 ni 25 mm en la altura total del edificio (ACI 117).",
    "responsibles": {
      "reception": "Residente estructural.",
      "inspection": "Interventor estructural.",
      "execution": "Comisión de topografía."
    },
    "materials": [
      "Estación total / plomada óptica",
      "Regla de plomada milimétrica"
    ],
    "operations": [
      "Disparar a la base y coronación del muro.",
      "Calcular la desviación horizontal dx y dy.",
      "Verificar contra las tolerancias de ACI 117."
    ],
    "terminationCriterion": "Desplome menor a 5 mm por piso y acumulado menor a 20 mm.",
    "associatedControl": "Inspección de plomo antes y después de cada ciclo de vaciado.",
    "evidence": [
      "Planilla de control de plomos de muros piso por piso",
      "Gráfica de desplome"
    ]
  },
  "01.09": {
    "code": "01.09",
    "name": "Monitoreo Geotécnico e Instrumentación",
    "level": "Subactividad",
    "definition": "Seguimiento instrumental de deformaciones del terreno, niveles freáticos y asentamientos en estructuras colindantes durante la excavación y cimentación.",
    "scope": "Lectura de piezómetros, inclinómetros y dianas topográficas de asentamiento.",
    "responsibles": {
      "reception": "Ingeniero Geotécnico.",
      "inspection": "Interventoría Geotécnica.",
      "execution": "Especialista en instrumentación."
    },
    "materials": [
      "Piezómetros de casagrande / cuerda vibrante",
      "Dianas reflectivas de deformación",
      "Inclinómetro digital"
    ],
    "operations": [
      "Instalar sensores e hitos de deformación.",
      "Tomar lecturas de línea base antes de excavar.",
      "Monitorear semanalmente desplazamientos y presiones de poro.",
      "Emitir alertas si se alcanzan umbrales límite."
    ],
    "terminationCriterion": "Valores de deformación y nivel freático dentro de los límites de seguridad geotécnica.",
    "associatedControl": "Umbrales de alerta amarilla y roja según modelo geomecánico.",
    "evidence": [
      "Boletines semanales de monitoreo geotécnico",
      "Gráficas de deformación vs tiempo"
    ]
  },
  "01.09.01": {
    "code": "01.09.01",
    "name": "Lectura de Piezómetros y Control de Nivel Freático",
    "level": "Paquete de Trabajo",
    "definition": "Medición periódica de la cota freática y presión de poros en el macizo de suelo para evaluar la efectividad del sistema de abatimiento (wellpoints).",
    "scope": "Lecturas diarias durante excavación profunda.",
    "responsibles": {
      "reception": "Geotécnico.",
      "inspection": "Interventor.",
      "execution": "Técnico de instrumentación."
    },
    "materials": [
      "Sonda piezométrica sonora",
      "Piezómetros instalados"
    ],
    "operations": [
      "Introducir la sonda hasta el contacto con agua.",
      "Registrar la profundidad respecto a la boca del pozo.",
      "Calcular la cota piezométrica."
    ],
    "terminationCriterion": "Nivel freático deprimido mínimo 1 metro por debajo del fondo de excavación.",
    "associatedControl": "Comprobación de abatimiento de nivel freático continuo.",
    "evidence": [
      "Planilla de lecturas piezométricas",
      "Curva de abatimiento freático"
    ]
  },
  "01.09.02": {
    "code": "01.09.02",
    "name": "Control de Asentamientos con Dianas y Nivel Digital",
    "level": "Paquete de Trabajo",
    "definition": "Monitoreo de movimientos verticales y asentamientos en edificaciones y vías colindantes mediante nivel digital y miras de invar.",
    "scope": "Precisión submimlimétrica (±0.1 mm) en dianas instaladas en predios vecinos.",
    "responsibles": {
      "reception": "Topógrafo especialista.",
      "inspection": "Interventor de patología.",
      "execution": "Comisión de nivelación de precisión."
    },
    "materials": [
      "Nivel digital de alta precisión",
      "Miras con cinta de Invar",
      "Dianas adhesivas prismáticas"
    ],
    "operations": [
      "Establecer circuito de nivelación cerrado desde BM lejano.",
      "Medir cotas de dianas en fachadas vecinas.",
      "Calcular asentamientos diferenciales acumulados."
    ],
    "terminationCriterion": "Asentamientos en colindancias inferiores a los límites de daño arquitectónico (< 5 mm).",
    "associatedControl": "Tolerancias de deformación de acuerdo con el estudio de suelos.",
    "evidence": [
      "Informe de monitoreo de asentamientos en colindancias",
      "Actas de vecindad periódicas"
    ]
  },
  "01.10": {
    "code": "01.10",
    "name": "Dossier de Calidad y Supervisión Técnica",
    "level": "Subactividad",
    "definition": "Recopilación estructurada, validación y archivo físico/digital de todos los registros de calidad, certificados y ensayos de la cimentación.",
    "scope": "Conformación del expediente para la certificación de la Supervisión Técnica Independiente (Ley 1796 de 2016).",
    "responsibles": {
      "reception": "Director de Proyecto.",
      "inspection": "Supervisor Técnico Independiente.",
      "execution": "Ingeniero de Calidad."
    },
    "materials": [
      "Carpetas AZ foliadas",
      "Plataforma digital de gestión documental"
    ],
    "operations": [
      "Compilar actas de liberación por elemento.",
      "Verificar completitud de cilindros ensayados.",
      "Emitir informe mensual de supervisión técnica."
    ],
    "terminationCriterion": "Dossier de cimentación completo y aprobado por la supervisión técnica.",
    "associatedControl": "Matriz de control de documentos de calidad al 100%.",
    "evidence": [
      "Dossier técnico de cimentación radicado",
      "Concepto favorable de supervisión técnica"
    ]
  },
  "11.13.20": {
    "code": "11.13.20",
    "name": "Control de Acero en Muros Portantes DMO",
    "level": "Operación",
    "definition": "Inspección técnica de la armadura vertical, horizontal, mallas electrosoldadas y elementos de borde (columnillas de confinamiento) en muros estructurales.",
    "scope": "Verificación de traslapes según NSR-10 C.12, ganchos sísmicos a 135°, separadores de recubrimiento y confinamiento de bordes.",
    "responsibles": {
      "reception": "Residente estructural.",
      "inspection": "Inspector estructural e interventoría.",
      "execution": "Cuadrilla de armadores."
    },
    "materials": [
      "Mallas electrosoldadas grafiladas",
      "Barras corrugadas W60",
      "Separadores plásticos tipo rueda de 20 mm",
      "Alambre calibre 18"
    ],
    "operations": [
      "Verificar el traslape vertical de dovelas (mínimo 60 diámetros de barra).",
      "Colocar mallas asegurando recubrimiento de 20 mm a cada cara.",
      "Instalar estribos y grapas suplementarias en bordes de muro.",
      "Comprobar rigidez del conjunto antes de encofrar."
    ],
    "terminationCriterion": "Armadura de muro colocada conforme a planos estructurales y liberada formalmente.",
    "associatedControl": "Lista de chequeo de armadura de muros NSR-10 conforme al 100%.",
    "evidence": [
      "Protocolo de liberación de acero de muros",
      "Registro fotográfico"
    ]
  }
};
