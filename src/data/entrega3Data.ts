/**
 * APPPAL ESTRUCTURAL - TORRE 1 MONTAÑA
 * DATOS CANÓNICOS ENTREGA 3 (NUMERALES 3.1 A 3.7)
 * Reconciliado con CANTIDADES__31ccc25d (4,973.96 m³ · 318.03 Ton · 19 Niveles + Cubierta)
 * Equipos de Izaje/Bombeo: ÚNICAMENTE Torre Grúa + Bomba Estacionaria
 * Aligerantes: N/A (Losa maciza estructural e = 0.15 m)
 */

import { ProcessingPlantConfig } from './earthworkAndFormworkData';

// ============================================================================
// 3.1 OBRAS PROVISIONALES, CRITERIOS DE UBICACIÓN Y ACCESOS
// ============================================================================
export interface ProvisionalFacility {
  id: string;
  nombre: string;
  categoria: 'Logística' | 'Almacenamiento' | 'Administración & QA/QC' | 'SST & Ambiental';
  ubicacionCriterio: string;
  areaM2: number;
  servicios: string;
  criterioTecnico: string;
}

export interface SiteAccessDefinition {
  id: string;
  tipo: 'Acceso Vehicular Pesado' | 'Acceso Peatonal y Emergencias';
  ubicacion: string;
  anchoLibreM: string;
  pendienteMax: string;
  horarioOperacion: string;
  controlAcceso: string;
  criteriosSeguridad: string[];
}

export interface FlowStepItem {
  paso: number;
  titulo: string;
  subtitulo: string;
  responsable: string;
  criterio: string;
}

export const OBRAS_PROVISIONALES_DATA = {
  resumen: {
    areaImplantacionM2: 685.0,
    frentesAtendidos: 'Frentes 1 a 4 (Ejes 1 a 34)',
    puertaVehicular: 'Costado Nor-Oriental (Eje 1 - Bahía Mixers/Mulas)',
    puertaPeatonal: 'Costado Sur-Occidental (Separada 18 m de vía pesada)'
  },
  flujoImplantacion: [
    {
      paso: 1,
      titulo: '1. Cerramiento y Portería',
      subtitulo: 'Valla perimetral 2.4 m y separación total de flujos',
      responsable: 'Residente SST / Obra',
      criterio: 'Aislamiento físico entre acceso vehicular pesado y sendero peatonal cubierto.'
    },
    {
      paso: 2,
      titulo: '2. Oficinas, Vestier y QA/QC',
      subtitulo: 'Zona administrativa fuera del radio de izaje crítico',
      responsable: 'Dirección de Obra',
      criterio: 'Módulos prefabricados en costado Sur-Occidental con laboratorio de probetas.'
    },
    {
      paso: 3,
      titulo: '3. Patios de Acopio y Plantas',
      subtitulo: 'Bending Yard (Eje 1) + Taller Formaleta + Estación Bombeo (Eje 17)',
      responsable: 'Logística de Patio',
      criterio: 'Ubicados dentro del radio de 45 m de la Torre Grúa para evitar doble acarreo.'
    },
    {
      paso: 4,
      titulo: '4. Servicios e Hidrosanitario',
      subtitulo: 'Acometida provisional 220V/440V trifásica y batea ecológica',
      responsable: 'Ing. Residente',
      criterio: 'Batea de lavado con trampa de sedimentos y recirculación de agua alcalina.'
    },
    {
      paso: 5,
      titulo: '5. Rutas de Evacuación',
      subtitulo: 'Senderos demarcados, punto de encuentro y camilla/botiquín',
      responsable: 'Coordinador SST',
      criterio: 'Señalización fotoluminiscente libre de obstáculos en todo el perímetro.'
    }
  ] as FlowStepItem[],
  instalaciones: [
    {
      id: 'PROV-01',
      nombre: 'Cerramiento Perimetral y Garita de Control',
      categoria: 'SST & Ambiental',
      ubicacionCriterio: 'Linderos totales del lote · Portería principal en Eje 1 y garita peatonal Sur-Occidental',
      areaM2: 32.0,
      servicios: 'Energía 110V, iluminación LED nocturna, circuito cerrado CCTV',
      criterioTecnico: 'Lámina metálica galvanizada h=2.40 m con polisombra superior anti-polvo y control biométrico.'
    },
    {
      id: 'PROV-02',
      nombre: 'Oficina Técnica, Dirección de Obra y Laboratorio QA/QC',
      categoria: 'Administración & QA/QC',
      ubicacionCriterio: 'Costado Sur-Occidental (fuera de zona de caída de carga de Torre Grúa)',
      areaM2: 78.0,
      servicios: 'Energía 110V, red datos, tanque de curado de cilindros de concreto con termostato',
      criterioTecnico: 'Incluye mesa de planos, tablero de seguimiento de ciclos 7 días y piscina de curado NTC 550.'
    },
    {
      id: 'PROV-03',
      nombre: 'Almacén General, Cuarto de Herramientas y Bodega de Aditivos',
      categoria: 'Almacenamiento',
      ubicacionCriterio: 'Contiguo a oficina técnica con bahía de entrega de herramienta menor',
      areaM2: 95.0,
      servicios: 'Ventilación cruzada, estibas plásticas, dique de contención para desmoldantes y aditivos',
      criterioTecnico: 'Control diario por kardex de vibradores, taladros, corbatas, alambre negro y EPP.'
    },
    {
      id: 'PROV-04',
      nombre: 'Patio de Acero (Bending Yard) y Racks de 12 m',
      categoria: 'Logística',
      ubicacionCriterio: 'Costado Nor-Oriental frente a Eje 1 · Acceso directo desde bahía de tractomulas',
      areaM2: 210.0,
      servicios: 'Acometida trifásica 220V para cizalla CEL-45 y dobladora DEL-36, cubierta liviana',
      criterioTecnico: 'Alineado con radio efectivo de Torre Grúa (22 m al fuste) para izaje directo sin acarreos.'
    },
    {
      id: 'PROV-05',
      nombre: 'Patio de Acondicionamiento de Formaletas y Taller Menor',
      categoria: 'Logística',
      ubicacionCriterio: 'Costado Nor-Occidental junto a Torre Grúa (distancia <= 28 m de pluma)',
      areaM2: 145.0,
      servicios: 'Energía 110/220V, punto de agua a presión, piso en placa huella drenante',
      criterioTecnico: 'Área de raspado, aplicación de desmoldante y reparación de paneles Drop-Head y túnel.'
    },
    {
      id: 'PROV-06',
      nombre: 'Estación de Bombeo de Concreto y Batea de Lavado Ecológico',
      categoria: 'SST & Ambiental',
      ubicacionCriterio: 'Costado Sur frente a Eje 17 · Conexión directa a columna montante vertical Sch 80',
      areaM2: 85.0,
      servicios: 'Acometida 440V/diésel, agua industrial, sedimentador de 3 cámaras y neutralizador pH',
      criterioTecnico: 'Bahía de posicionamiento para mixer 8 m³ con radio de giro >= 12 m sin obstruir vía pública.'
    },
    {
      id: 'PROV-07',
      nombre: 'Campamento de Personal: Vestieres, Comedor y Baterías Sanitarias',
      categoria: 'SST & Ambiental',
      ubicacionCriterio: 'Costado Sur-Occidental adyacente al acceso peatonal seguro',
      areaM2: 40.0,
      servicios: 'Agua potable, descarga alcantarillado temporal, 1 sanitario/15 trabajadores (Res. 2400)',
      criterioTecnico: 'Separado de zonas de polvo y ruido; garantiza flujo limpio ingreso -> cambio EPP -> frente.'
    }
  ] as ProvisionalFacility[],
  accesos: [
    {
      id: 'ACC-VEH',
      tipo: 'Acceso Vehicular Pesado',
      ubicacion: 'Costado Nor-Oriental (Frente a Eje 1 y vía colectora)',
      anchoLibreM: '6.50 m libre (portón doble hoja + bahía de desaceleración)',
      pendienteMax: '4.0% afirmado compactado con placa huella en acceso',
      horarioOperacion: '07:00 – 17:00 h (Mixers programados en ventana continua de vaciado)',
      controlAcceso: 'Vigilante + Paletero certificado + Lista de remisión / pesaje',
      criteriosSeguridad: [
        'Prohibida la circulación peatonal por la rampa vehicular.',
        'Lava-llantas obligatorio en salida para evitar arrastre de lodos a vía pública.',
        'Zona de espera para máximo 1 mixer en bahía interna sin invadir carril externo.'
      ]
    },
    {
      id: 'ACC-PEA',
      tipo: 'Acceso Peatonal y Emergencias',
      ubicacion: 'Costado Sur-Occidental (separado 18 m del portón de carga pesada)',
      anchoLibreM: '2.20 m con túnel de protección superior (techo anti-objetos)',
      pendienteMax: '2.5% sendero en concreto escobillado con pasamanos metálico',
      horarioOperacion: '06:30 – 18:00 h (Registro biométrico y validación ARL vigente)',
      controlAcceso: 'Torniquete biométrico + Inspección diaria de EPP básico',
      criteriosSeguridad: [
        'Conexión directa desde portería hacia vestieres, oficina SST y punto de encuentro.',
        'Paso peatonal señalizado con barreras Jersey respecto al patio de maniobras.',
        'Acceso expedito para ambulancia en caso de emergencia médica sin cruzar obra activa.'
      ]
    }
  ] as SiteAccessDefinition[]
};

// ============================================================================
// 3.2 DEFINICIÓN DE FORMALETAS, ESPECIFICACIONES, CANTIDAD Y ROTACIÓN
// ============================================================================
export const FORMALETAS_TECNICA_EXT = {
  resumen: {
    sistemaPrincipal: 'Formaleta Industrializada de Aluminio Tipo Túnel + Losas Drop-Head',
    areaContactoTotalM2: 39322.0,
    areaContactoPisoTipoM2: 2018.0,
    consumoDesmoldanteTotalGal: 1966.1,
    cicloRotacionDias: 7,
    desencofradoMurosHoras: 14,
    desencofradoLosasHoras: 36
  },
  especificacionesGenerales: [
    {
      sistema: 'Formaleta Vertical Muros M1–M15',
      aleacionMaterial: 'Aluminio estructural 6061-T6 extruido · Placa contacto 4.0 mm',
      cantidadEnObra: '1 juego completo (1,300 m² contacto/piso) + 1/4 juego compensación culatas',
      rotacionCiclo: 'Rotación diaria por frente (F1→F4) cada 24h · Desencofrado a 14h (f\'c >= 8.5 MPa)',
      vidaUtilCiclos: '400+ usos garantizados con limpieza y desmoldante por ciclo'
    },
    {
      sistema: 'Formaleta Horizontal Losas (Drop-Head)',
      aleacionMaterial: 'Marcos de aluminio con tablero fenólico 18 mm y cabezal caída rápida',
      cantidadEnObra: '1 juego en planta (591 m²) + 2 niveles completos de reapuntalamiento (580 puntales)',
      rotacionCiclo: 'Desencofrado de tableros a 36h (f\'c >= 14.0 MPa) manteniendo puntales 14 días',
      vidaUtilCiclos: '250+ usos en bastidor · Recambio de lámina fenólica según inspección QA/QC'
    },
    {
      sistema: 'Formaleta Nudos Monolíticos 42 MPa',
      aleacionMaterial: 'Moldes metálicos rigidizados con cinta expansiva de neopreno',
      cantidadEnObra: '1 juego dedicado (85 m²/piso) para extremos sísmicos Frentes 1 y 4',
      rotacionCiclo: 'Desencofrado a 24h (f\'c >= 18.0 MPa) · Rotación piso a piso cada 7 días',
      vidaUtilCiclos: '300+ usos'
    },
    {
      sistema: 'Formaleta Monobloque Escaleras ESC-1',
      aleacionMaterial: 'Acero estructural A-36 con peldañeado basculante integrado',
      cantidadEnObra: '1 juego completo (42 m²/tramo) con tensores de zanca',
      rotacionCiclo: 'Desencofrado a 18h (f\'c >= 12.0 MPa) · Ascenso sincrónico cada 7 días',
      vidaUtilCiclos: '500+ usos'
    },
    {
      sistema: 'Testeros y Tableros Vigas VF (Subestructura)',
      aleacionMaterial: 'Tablero marino fenólico 18 mm bastidor metálico / madera inmunizada',
      cantidadEnObra: '1 juego rotado en 4 frentes (980 m² contacto total cimentación)',
      rotacionCiclo: 'Desencofrado lateral a 24h (f\'c >= 10.0 MPa) · Frentes F1→F4 Semanas 3-4',
      vidaUtilCiclos: '35 usos en subestructura'
    }
  ],
  flujoCicloRotacion: [
    {
      paso: 1,
      titulo: 'Día 1–2 · Armado Muros Frente 1–2',
      subtitulo: 'Limpieza, desmoldante 0.05 gal/m² y cierre con corbatas cónicas',
      responsable: 'Cuadrilla Formaleta (11 pers.)',
      criterio: 'Verificación de plomo <= 3 mm y vanos MEP liberados antes de vaciado.'
    },
    {
      paso: 2,
      titulo: 'Día 2–3 · Vaciado & Desencofrado 14h',
      subtitulo: 'Vaciado f\'c 35–42 MPa · Retiro de paneles verticales tras f\'c >= 8.5 MPa',
      responsable: 'Encofrado + Calidad QA/QC',
      criterio: 'Rotación inmediata del panel vertical hacia Frentes 3 y 4.'
    },
    {
      paso: 3,
      titulo: 'Día 4–5 · Montaje Losa Drop-Head',
      subtitulo: 'Vigas maestras + 290 puntales + tableros 591 m² en planta',
      responsable: 'Oficiales de Losa (6 pers.)',
      criterio: 'Nivel láser en fondo de losa e = 0.15 m y marcos de buitrones.'
    },
    {
      paso: 4,
      titulo: 'Día 6 · Vaciado Losa 21 MPa & Nudos 42 MPa',
      subtitulo: 'Fundición monolítica tras liberación de mallas D-106 / D-84',
      responsable: 'Bomba + Vibradores',
      criterio: 'Nivelación láser y curado húmedo inmediato.'
    },
    {
      paso: 5,
      titulo: 'Día 7 · Drop-Head 36h + Reshoring',
      subtitulo: 'Recuperación de tableros de losa dejando 2 pisos reapuntalados',
      responsable: 'Cuadrilla Formaleta',
      criterio: 'Cierre de ciclo semanal (19 semanas de torre tipo).'
    }
  ] as FlowStepItem[]
};

// ============================================================================
// 3.3 DISEÑO DE FORMALETERÍA
// ============================================================================
export const DISENO_FORMALETERIA_DATA = {
  resumen: {
    presionDisenoMurosKNM2: 60.0,
    cargaDisenoLosaKNM2: 6.5,
    factorSeguridadPuntales: 'FS >= 2.50',
    toleranciaPlomoMm: '+- 3.0 mm en 2.60 m'
  },
  criteriosDiseno: [
    {
      codigo: 'DF-01',
      componente: 'Paredes y Pantallas M1 a M15 (h = 2.60 m)',
      criterioCarga: 'Presión lateral hidrostática máx. 60 kN/m² (ritmo vaciado <= 2.0 m/h)',
      modulado: 'Paneles modulares 0.60 m / 0.90 m / 1.20 m + esquineros internos 0.15x0.15 m y compensadores',
      fijacionYApuntalamiento: 'Corbatas cónicas Ø15 mm con tubo PVC cada 0.60 m horiz. x 0.90 m vert. + 96 puntales de aplome',
      estanqueidad: 'Alineadores metálicos de escuadra en juntas y banquillos inferiores sellados'
    },
    {
      codigo: 'DF-02',
      componente: 'Losas Macizas e = 0.15 m (591 m² netos/piso)',
      criterioCarga: 'Carga total diseño 6.50 kN/m² (3.60 kN/m² concreto + 1.50 kN/m² viva + 1.40 kN/m² equipo/impacto)',
      modulado: 'Grilla de vigas maestras cada 1.80 m con paneles Drop-Head 1.80x0.90 m y ajustes perimetrales',
      fijacionYApuntalamiento: '290 puntales telescópicos activos por nivel (espaciamiento 1.80 x 1.20 m) + 2 pisos en reshoring',
      estanqueidad: 'Guardacantos perimetrales de borde h=0.15 m y marcos en vacíos de buitrones (36 m²/piso)'
    },
    {
      codigo: 'DF-03',
      componente: 'Nudos Monolíticos de Borde (42 MPa)',
      criterioCarga: 'Presión confinada 75 kN/m² por diferencia de resistencia y alta fluidez (Slump 8")',
      modulado: 'Cajas metálicas rigidizadas con doble costilla vertical para extremos sísmicos Frentes 1 y 4',
      fijacionYApuntalamiento: 'Tornillos micrométricos de ajuste fino y mordazas de alta carga en cruce muro-losa',
      estanqueidad: 'Cinta expansiva de neopreno 20x10 mm antisalida de lechada en zona de transición 42/21 MPa'
    },
    {
      codigo: 'DF-04',
      componente: 'Vigas de Cimentación VF y Escaleras ESC-1',
      criterioCarga: 'Vigas VF: empuje lateral 40 kN/m² (h <= 1.20 m) · ESC-1: carga inclinada 8.2 kN/m²',
      modulado: 'Testeros fenólicos modulares en VF; molde monobloque basculante con 14 contrahuellas en ESC-1',
      fijacionYApuntalamiento: 'Estacas y tornapuntas en VF; 8 tensores de tracción y 16 puntales dobles en mesetas ESC-1',
      estanqueidad: 'Polietileno calibre 6 en fondo de zanja VF y sellado de zanca contra muro núcleo'
    }
  ],
  flujoDisenoAprobacion: [
    {
      paso: 1,
      titulo: '1. Levantamiento Geométrico',
      subtitulo: 'Lectura de ejes 1–34, espesores M1–M15 y buitrones',
      responsable: 'Ing. Diseño Formaleta',
      criterio: 'Compatibilización 100% con planos estructurales y redes MEP embebidas.'
    },
    {
      paso: 2,
      titulo: '2. Cálculo de Cargas y Puntales',
      subtitulo: 'Verificación de empujes 60 kN/m² y carga de losa 6.5 kN/m²',
      responsable: 'Calculista Proveedor',
      criterio: 'Factor de seguridad >= 2.5 en corbatas y puntales telescópicos.'
    },
    {
      paso: 3,
      titulo: '3. Modulación por Frentes F1–F4',
      subtitulo: 'Numeración única de paneles, compensadores y accesorios',
      responsable: 'Coordinación BIM / CAD',
      criterio: 'Planos de armado codificados para eliminar cortes improvisados en obra.'
    },
    {
      paso: 4,
      titulo: '4. Revisión de Juntas y Desmolde',
      subtitulo: 'Detalles de nudos 42 MPa y cabezales Drop-Head',
      responsable: 'Residente Estructura',
      criterio: 'Estanqueidad sin fugas de lechada ni desportillamiento en desencofrado.'
    },
    {
      paso: 5,
      titulo: '5. Protocolo de Reshoring',
      subtitulo: 'Mantenimiento de 2 niveles reapuntalados bajo losa vaciada',
      responsable: 'Interventoría QA/QC',
      criterio: 'Transferencia segura de cargas sin fisuración temprana de losas.'
    }
  ] as FlowStepItem[]
};

// ============================================================================
// 3.4 EQUIPO DE TRANSPORTE VERTICAL Y HORIZONTAL (SOLO TORRE GRÚA + BOMBA)
// ============================================================================
export const TRANSPORTE_OBRA_DATA = {
  resumen: {
    equipoIzajeVertical: 'Torre Grúa (Pluma 50 m · Radio Operativo 45 m)',
    equipoBombeoConcreto: 'Bomba Estacionaria Putzmeister BSA 1409 D + Tubería Sch 80 Ø5"',
    notaAlcance: 'Configuración exclusiva Torre Grúa + Bomba (sin malacates adicionales)',
    coberturaPlanta: '100% de la huella de Torre 1 Montaña (Frentes 1 a 4)'
  },
  equiposVerticales: [
    {
      id: 'TV-01',
      equipo: 'Torre Grúa de Pluma Horizontal',
      modeloCapacidad: 'Pluma 50 m (Radio útil 45 m) · Carga máx. 6.0 Ton / Punta 1.8 Ton · Altura 68 m',
      ubicacionCriterio: 'Eje 10–12 Costado Occidental (cimentación independiente sobre zapata/pilas, libre de líneas eléctricas)',
      materialesTransportados: 'Paquetes de acero figurado (<= 1.6 Ton), mallas D-106/D-84, paneles de formaleta túnel y accesorios',
      ciclosRendimiento: '18 – 22 izajes/hora · Tiempo promedio de izaje por paquete: 12–18 min hasta Piso 19'
    },
    {
      id: 'TV-02',
      equipo: 'Bomba Estacionaria de Concreto + Columna Montante',
      modeloCapacidad: 'Putzmeister BSA 1409 D · 60 m³/h nominal / 35 m³/h efectivo · Presión máx. 106 bar · Tubería Sch 80 Ø5"',
      ubicacionCriterio: 'Eje 17 Costado Sur junto a batea ecológica · Columna ascendente fijada en buitrón central con abrazaderas',
      materialesTransportados: 'Concreto premezclado f\'c 21, 28, 35 y 42 MPa (Slump 8" +- 1") desde mixer hasta frente en losa',
      ciclosRendimiento: '35 m³/h en pisos 15–19 (15 min por mixer de 8 m³) + pluma distribuidora Spider 12 m'
    }
  ],
  equiposHorizontales: [
    {
      id: 'TH-01',
      equipo: 'Polipasto Auxiliar Yale 2.0 Ton + Carros de Patio',
      ambito: 'Horizontal en Patio (Nivel 0)',
      recorridoCriterio: 'Movimiento de atados de varilla y tableros dentro del Bending Yard y Taller de Formaleta (< 18 m)',
      restricciones: 'Pasillos demarcados de 1.80 m de ancho, piso nivelado y carga máxima controlada.'
    },
    {
      id: 'TH-02',
      equipo: 'Pluma Distribuidora Hidráulica Spider 12 m',
      ambito: 'Horizontal en Losa Activa (Pisos 1–19)',
      recorridoCriterio: 'Giro 360° sobre pedestal central en losa para vaciar Frentes 1 a 4 sin arrastrar tubería pesada',
      restricciones: 'Anclaje verificado sobre losa con reshoring activo en 2 niveles inferiores.'
    },
    {
      id: 'TH-03',
      equipo: 'Acarreo Manual Asistido y Portapaneles en Losa',
      ambito: 'Horizontal entre Frentes F1↔F4',
      recorridoCriterio: 'Traslado corto (< 20 m) de paneles de aluminio, mallas D-106/D-84 y puntales dentro del piso activo',
      restricciones: 'Cargas manuales <= 25 kg/operario o en pareja con ganchos portapaneles.'
    }
  ],
  flujoRecorridos: [
    {
      paso: 1,
      titulo: '1. Arribo en Bahía Eje 1 / Eje 17',
      subtitulo: 'Mulas de acero/formaleta en Eje 1 · Mixers de concreto en Eje 17',
      responsable: 'Control Logístico',
      criterio: 'Cero interferencia entre camiones de carga seca y descarga de mixers.'
    },
    {
      paso: 2,
      titulo: '2. Acopio bajo Radio de Grúa',
      subtitulo: 'Estiba en Bending Yard y Patio de Formaletas (< 45 m del fuste)',
      responsable: 'Rigger / Patio',
      criterio: 'Todo bulto etiquetado por frente (F1–F4) y nivel destino.'
    },
    {
      paso: 3,
      titulo: '3. Elevación Vertical Dual',
      subtitulo: 'Torre Grúa para sólidos (acero/formaleta) · Bomba Sch 80 para concreto',
      responsable: 'Operador Grúa / Bomba',
      criterio: 'Priorización horaria: mañana izaje de acero/formaleta, tarde vaciado continuo.'
    },
    {
      paso: 4,
      titulo: '4. Distribución Horizontal en Piso',
      subtitulo: 'Pluma Spider 360° en vaciado y traspaleo corto entre F1–F4',
      responsable: 'Cuadrillas de Piso',
      criterio: 'Zonas de descarga temporal con sobrecarga <= 250 kg/m² sobre losa curada.'
    },
    {
      paso: 5,
      titulo: '5. Retorno de Desperdicio/Equipo',
      subtitulo: 'Bajada de formaleta excedente o chatarra de acero en canastilla de grúa',
      responsable: 'Rigger Certificado',
      criterio: 'Prohibido arrojar materiales por ductos o fachada.'
    }
  ] as FlowStepItem[]
};

// ============================================================================
// 3.5 PERSONAL OPERATIVO Y HERRAMIENTA POR ACTIVIDAD
// ============================================================================
export interface ActivityLaborTooling {
  id: 'formaletas' | 'acero' | 'concreto';
  actividad: string;
  totalPersonal: number;
  cuadrillas: { cargo: string; cantidad: number; frenteOperacion: string; funcionClave: string }[];
  herramientasEquipos: { herramienta: string; cantidad: string; tipo: 'Equipo Mayor' | 'Herramienta Eléctrica' | 'Herramienta Manual / Medición' | 'EPP Específico'; usoActividad: string }[];
  rendimientoObjetivo: string;
}

export const PERSONAL_HERRAMIENTA_DATA: {
  flujoAsignacion: FlowStepItem[];
  actividades: ActivityLaborTooling[];
} = {
  flujoAsignacion: [
    {
      paso: 1,
      titulo: '1. Charla Pre-Turno y EPP',
      subtitulo: 'Verificación de aptitud, arnés en bordes y permisos de trabajo en altura',
      responsable: 'Inspector SST',
      criterio: '100% del personal con dotación específica por actividad antes de iniciar.'
    },
    {
      paso: 2,
      titulo: '2. Retiro de Herramienta (Almacén)',
      subtitulo: 'Entrega con vale diario de equipos eléctricos calibrados y herramienta manual',
      responsable: 'Almacenista',
      criterio: 'Inspección visual de cables, extensiones con polo a tierra y guardas.'
    },
    {
      paso: 3,
      titulo: '3. Ejecución por Frente (F1–F4)',
      subtitulo: 'Despliegue simultáneo de cuadrillas de formaleta, acero y vaciado',
      responsable: 'Maestros de Frente',
      criterio: 'Cada cuadrilla respeta las metas diarias del ciclo de 7 días.'
    },
    {
      paso: 4,
      titulo: '4. Limpieza, Calibración y Devolución',
      subtitulo: 'Lavado de vibradores, herramientas de corte y almacenamiento seguro',
      responsable: 'Oficiales / Operadores',
      criterio: 'Cero equipo con concreto fraguado al cierre de jornada.'
    }
  ],
  actividades: [
    {
      id: 'formaletas',
      actividad: 'Armado, Aplome y Desencofrado de Formaletas',
      totalPersonal: 22,
      rendimientoObjetivo: '288.28 m²/día de contacto rotado (1 piso completo cada 7 días)',
      cuadrillas: [
        { cargo: 'Maestro General de Formaleta', cantidad: 1, frenteOperacion: 'Torre Completa (F1–F4)', funcionClave: 'Modulación, verificación de cotas y liberación de ejes.' },
        { cargo: 'Oficiales Encofradores de Muro Túnel', cantidad: 4, frenteOperacion: 'Muros M1–M15', funcionClave: 'Cierre de paneles, instalación de corbatas y alineadores.' },
        { cargo: 'Ayudantes de Formaleta Muros', cantidad: 6, frenteOperacion: 'Muros M1–M15 + Taller', funcionClave: 'Limpieza, aplicación de desmoldante y acarreo corto.' },
        { cargo: 'Oficiales de Losa Drop-Head', cantidad: 2, frenteOperacion: 'Losas Entrepiso (591 m²)', funcionClave: 'Trazado de vigas maestras, cabezales y Drop-Head.' },
        { cargo: 'Ayudantes de Losa y Reshoring', cantidad: 4, frenteOperacion: 'Piso activo + 2 pisos abajo', funcionClave: 'Instalación de 290 puntales y reapuntalamiento.' },
        { cargo: 'Oficial Precisión Nudos (42 MPa) + Ayudante', cantidad: 2, frenteOperacion: 'Frentes 1 y 4', funcionClave: 'Sellado con cinta de neopreno y tornillos micrométricos.' },
        { cargo: 'Cuadrilla Escalera ESC-1 (1 Of. + 2 Ay.)', cantidad: 3, frenteOperacion: 'Núcleo F2–F3', funcionClave: 'Posicionamiento y nivelación de encofrado monobloque.' }
      ],
      herramientasEquipos: [
        { herramienta: 'Niveles láser rotativos autonivelantes + miras', cantidad: '2 und', tipo: 'Herramienta Manual / Medición', usoActividad: 'Control de nivel de fondos de losa e=0.15 m y arranques.' },
        { herramienta: 'Atornilladores de impacto inalámbricos 20V (copas 19/24mm)', cantidad: '6 und', tipo: 'Herramienta Eléctrica', usoActividad: 'Ajuste rápido de tuercas de corbata y mordazas.' },
        { herramienta: 'Llaves de trinquete / rache, barras sacapuntillas y palancas', cantidad: '12 juegos', tipo: 'Herramienta Manual / Medición', usoActividad: 'Desencofrado cuidadoso sin dañar bordes ni paneles.' },
        { herramienta: 'Macetas de caucho pesado y bronce antichispa', cantidad: '10 und', tipo: 'Herramienta Manual / Medición', usoActividad: 'Ajuste de cuñas y pasadores en aluminio sin deformar marcos.' },
        { herramienta: 'Aspersores manuales presurizados 15 L', cantidad: '4 und', tipo: 'Herramienta Manual / Medición', usoActividad: 'Aplicación uniforme de desmoldante base acuosa (0.05 gal/m²).' },
        { herramienta: 'Plomadas de centro punto + cinta métrica acero 30 m', cantidad: '6 juegos', tipo: 'Herramienta Manual / Medición', usoActividad: 'Verificación de verticalidad <= 3 mm antes de vaciado.' },
        { herramienta: 'Arnés cuerpo entero con doble eslinga y línea de vida', cantidad: '22 juegos', tipo: 'EPP Específico', usoActividad: 'Trabajo seguro en bordes de losa y andamios de fachada.' }
      ]
    },
    {
      id: 'acero',
      actividad: 'Figuración, Modulado de Mallas y Colocación de Acero',
      totalPersonal: 19,
      rendimientoObjetivo: '5.5 Ton/día en régimen continuo de torre (318.03 Ton totales)',
      cuadrillas: [
        { cargo: 'Maestro Especialista en Acero y Despieces', cantidad: 1, frenteOperacion: 'Bending Yard + Losa', funcionClave: 'Control de planillas, traslapos y mallas D-106 / D-84.' },
        { cargo: 'Oficiales Operadores de Patio (Cizalla/Dobladora)', cantidad: 3, frenteOperacion: 'Bending Yard (Eje 1)', funcionClave: 'Corte y doblado reglamentario a 90° y 135° NSR-10.' },
        { cargo: 'Ayudantes de Patio, Clasificación y Estiba', cantidad: 4, frenteOperacion: 'Bending Yard (Eje 1)', funcionClave: 'Marcado con tags de frente, armadura de canastas y estiba.' },
        { cargo: 'Oficiales Armadores en Muros y Losas', cantidad: 6, frenteOperacion: 'Piso Activo (F1–F4)', funcionClave: 'Colocación de refuerzo M1–M15, bastones, ganchos y mallas.' },
        { cargo: 'Ayudantes de Amarre y Traslapos en Piso', cantidad: 4, frenteOperacion: 'Piso Activo (F1–F4)', funcionClave: 'Distribución de paneles, separadores plásticos y amarre.' },
        { cargo: 'Aparejador Rigger Certificado', cantidad: 1, frenteOperacion: 'Zona Carga Torre Grúa', funcionClave: 'Eslingado de paquetes de acero y mallas para izaje seguro.' }
      ],
      herramientasEquipos: [
        { herramienta: 'Cizalla Eléctrica Rotativa SIMA CEL-45 (hasta #10)', cantidad: '1 und', tipo: 'Equipo Mayor', usoActividad: 'Corte mecánico de barras #3 a #10 en Bending Yard.' },
        { herramienta: 'Dobladora Digital Programable SIMA DEL-36', cantidad: '1 und', tipo: 'Equipo Mayor', usoActividad: 'Figurado de ganchos sísmicos 135° con mandril normativo.' },
        { herramienta: 'Mesa de Modulado y Corte de Mallas (6.0 x 2.4 m)', cantidad: '1 und', tipo: 'Equipo Mayor', usoActividad: 'Ajuste de paneles electrosoldados D-106 y D-84.' },
        { herramienta: 'Polipasto Eléctrico Yale 2.0 Ton', cantidad: '1 und', tipo: 'Equipo Mayor', usoActividad: 'Movilización de atados de 12 m dentro del patio.' },
        { herramienta: 'Pulidoras / Tronzadoras de disco 14" y 9" para malla', cantidad: '3 und', tipo: 'Herramienta Eléctrica', usoActividad: 'Corte de ajuste de mallas en buitrones y bordes.' },
        { herramienta: 'Bichiroques / Amarradores giratorios + tenazas fierrero', cantidad: '14 juegos', tipo: 'Herramienta Manual / Medición', usoActividad: 'Amarre de alambre negro calibre 18 en nudos y mallas.' },
        { herramienta: 'Grifas de mano (#3, #4, #5) + cizallas manuales 36"', cantidad: '8 juegos', tipo: 'Herramienta Manual / Medición', usoActividad: 'Ajustes menores de bastones y arranques en sitio.' },
        { herramienta: 'Guantes carnaza caña larga, careta y peto de cuero', cantidad: '19 juegos', tipo: 'EPP Específico', usoActividad: 'Protección contra corte, chispas de pulidora y manipulación.' }
      ]
    },
    {
      id: 'concreto',
      actividad: 'Bombeo, Vaciado, Vibrado y Curado de Concreto',
      totalPersonal: 9,
      rendimientoObjetivo: '35 – 60 m³/h efectivos de bombeo (4,973.96 m³ totales del proyecto)',
      cuadrillas: [
        { cargo: 'Operador Certificado de Bomba Estacionaria', cantidad: 1, frenteOperacion: 'Estación Bombeo Eje 17', funcionClave: 'Control presión línea Sch 80, cebado y limpieza final.' },
        { cargo: 'Inspector de Calidad QA/QC Concretos', cantidad: 1, frenteOperacion: 'Recepción Mixers Eje 17', funcionClave: 'Slump 8" +- 1", temperatura y moldeo de 4 probetas/mixer.' },
        { cargo: 'Oficiales Concreteros en Punta de Manguera', cantidad: 2, frenteOperacion: 'Pluma Spider en Losa', funcionClave: 'Guía de pluma, vaciado por capas 50 cm en muros y losa.' },
        { cargo: 'Operadores Calificados de Vibrador', cantidad: 3, frenteOperacion: 'Muros y Nudos 42 MPa', funcionClave: 'Consolidación vertical sin tocar formaleta ni ductos MEP.' },
        { cargo: 'Oficiales Llaveros y Acabado de Losa', cantidad: 2, frenteOperacion: 'Losa Entrepiso (591 m²)', funcionClave: 'Regleado láser, allanado, texturizado y aplicación curador.' }
      ],
      herramientasEquipos: [
        { herramienta: 'Bomba Estacionaria Putzmeister BSA 1409 D + Tubería Sch 80', cantidad: '1 sistema', tipo: 'Equipo Mayor', usoActividad: 'Impulsión vertical de concreto hasta cubierta (Piso 19).' },
        { herramienta: 'Pluma Distribuidora Giratoria Spider 12 m', cantidad: '1 und', tipo: 'Equipo Mayor', usoActividad: 'Colocación radial 360° sobre la losa de entrepiso.' },
        { herramienta: 'Vibradores eléctricos alta frecuencia Wacker IRFU 57 mm (+1 respaldo)', cantidad: '4 und', tipo: 'Herramienta Eléctrica', usoActividad: 'Compactación en muros delgados y nudos densamente armados.' },
        { herramienta: 'Regla vibratoria de aluminio 3.0 m + llanas de fresno', cantidad: '2 juegos', tipo: 'Herramienta Eléctrica', usoActividad: 'Nivelación y acabado plano de losas macizas e=0.15 m.' },
        { herramienta: 'Kit QA/QC: Cono de Abrams, varilla 5/8", termómetro y 24 moldes', cantidad: '2 kits', tipo: 'Herramienta Manual / Medición', usoActividad: 'Control obligatorio por cada mixer recibido.' },
        { herramienta: 'Fumigadora para curador químico + manguera curado húmedo', cantidad: '2 und', tipo: 'Herramienta Manual / Medición', usoActividad: 'Protección contra retracción plástica post-fraguado.' },
        { herramienta: 'Botas caucho puntera acero, traje impermeable y careta facial', cantidad: '9 juegos', tipo: 'EPP Específico', usoActividad: 'Prevención de quemaduras alcalinas y salpicaduras a presión.' }
      ]
    }
  ]
};

// ============================================================================
// 3.6 PLANTA DE FORMALETAS (COMPLEMENTO PARA COMPLETAR FORMALETAS, ACEROS Y CONCRETOS)
// ============================================================================
export const PLANTA_FORMALETAS_CONFIG: ProcessingPlantConfig = {
  id: 'PLANTA-FORMALETAS-ACOND',
  nombre: 'Taller y Patio de Procesamiento de Formaletas',
  ubicacionObra: 'Costado Nor-Occidental del lote dentro del radio de 28 m de la Torre Grúa',
  capacidadNominal: '320 m² / día de paneles limpios, calibrados y tratados',
  capacidadEfectiva: '288.28 m² / día sincronizados al ciclo semanal de 7 días (2,018 m²/piso)',
  equiposPrincipales: [
    { equipo: 'Hidrolavadora Industrial Alta Presión', modelo: 'Karcher HD 10/25-4 S', capacidad: '250 bar · Limpieza de lechada adherida en marcos aluminio', estado: 'Operativo' },
    { equipo: 'Mesa de Inspección, Escuadra y Reparación', modelo: 'Banco Metálico 4.0 x 2.0 m', capacidad: 'Cambio de lámina fenólica 18 mm y enderezado de costillas', estado: 'Operativo' },
    { equipo: 'Equipo de Pintura / Desmoldante Presurizado', modelo: 'Tanque Airless 30 L + Lanzas', capacidad: 'Dosificación controlada 0.05 gal/m² (1,966 gal proyecto)', estado: 'Operativo' },
    { equipo: 'Racks Verticales de Almacenaje de Paneles', modelo: 'Caballetes Acero 2.5 Ton', capacidad: 'Clasificación ordenada por ancho (0.60, 0.90, 1.20 m) y frente', estado: 'Operativo' }
  ],
  personalRequerido: [
    { cargo: 'Oficial de Mantenimiento de Formaleta', cantidad: 1, funciones: 'Cambio de tableros fenólicos deteriorados, soldadura menor y revisión de cabezales Drop-Head' },
    { cargo: 'Ayudantes de Limpieza y Desmoldante', cantidad: 2, funciones: 'Raspado con espátula plástica/bronce, lavado a presión y aplicación de desmoldante' },
    { cargo: 'Controlador de Inventario de Accesorios', cantidad: 1, funciones: 'Conteo y recuperación de corbatas, cuñas, pasadores y cabezales en cada bajada de piso' }
  ],
  normasOperativas: [
    'Prohibido usar picas o cinceles de acero sobre la cara de aluminio para evitar rayaduras que afecten el acabado arquitectónico',
    'Aplicación de desmoldante mínimo 4 horas antes del izaje y antes de colocar el acero de refuerzo para no contaminar varillas',
    'Recuperación y conteo de pasadores y cuñas en canastillas al 100% por cada frente desencofrado'
  ],
  protocolosSeguridad: [
    'Almacenamiento de paneles en caballetes inclinados a 80° con cadenas de retención anti-volcamiento',
    'Uso de gafas de seguridad, careta en hidrolavado, guantes resistentes a químicos y botas antideslizantes',
    'Contención de aguas de lavado hacia la sedimentadora evitando vertimientos de aceite o desmoldante al suelo'
  ],
  buffersYContingencias: 'Stock de contingencia equivalente al 15% adicional de accesorios fungibles (corbatas cónicas, pasadores, cuñas y 12 tableros fenólicos 18 mm de repuesto) para reposición inmediata sin detener el ciclo de 7 días.',
  flujoOperativoPasoAPaso: [
    { paso: 1, accion: 'Recepción de paneles bajados por Torre Grúa o rotados desde frente liberado', responsable: 'Rigger + Ayudantes Patio', tiempoPromedio: '20 min / lote' },
    { paso: 2, accion: 'Raspado suave e hidrolavado de bordes, perforaciones y caras de contacto', responsable: 'Ayudantes de Limpieza', tiempoPromedio: '45 min / lote' },
    { paso: 3, accion: 'Inspección de planitud, reparación de juntas y recambio de lámina fenólica', responsable: 'Oficial Mantenimiento', tiempoPromedio: '30 min según daño' },
    { paso: 4, accion: 'Aplicación uniforme de desmoldante ecológico y secado superficial', responsable: 'Ayudantes Patio', tiempoPromedio: '25 min / lote' },
    { paso: 5, accion: 'Clasificación en racks etiquetados por Frente (F1–F4) y armado de kit de pasadores', responsable: 'Controlador Accesorios', tiempoPromedio: '20 min' },
    { paso: 6, accion: 'Izaje con Torre Grúa directo al frente de armado programado', responsable: 'Operador Grúa + Rigger', tiempoPromedio: '15 min / paquete' }
  ]
};

// ============================================================================
// 3.7 FLUJOS DE MATERIAL PREVIOS A LA EJECUCIÓN
// (FORMALETAS, ALIGERANTES [N/A], ACEROS, CONCRETOS)
// ============================================================================
export interface PreExecutionMaterialFlow {
  id: 'formaletas' | 'aligerantes' | 'aceros' | 'concretos';
  material: string;
  estadoAplicacion: 'Activo en Obra' | 'N/A — Losa Maciza Estructural';
  ventanaPrevia: string;
  volumenReferencia: string;
  criterioAprobacion: string;
  etapasPrevias: {
    fase: string;
    tiempoPrevio: string;
    descripcion: string;
    responsable: string;
    puntoControl: string;
  }[];
}

export const FLUJOS_PREVIOS_DATA: {
  flujoGeneral: FlowStepItem[];
  materiales: PreExecutionMaterialFlow[];
} = {
  flujoGeneral: [
    {
      paso: 1,
      titulo: '1. Programación y Pedido (t - 7d a 14d)',
      subtitulo: 'Planilla por frente F1–F4 según cantidades CANTIDADES__31ccc25d',
      responsable: 'Residente / Logística',
      criterio: 'Confirmación de disponibilidad sin sobrantes (acero pesado 0 kg tras Semana 4).'
    },
    {
      paso: 2,
      titulo: '2. Recepción y Control QA/QC (t - 72h)',
      subtitulo: 'Certificados de calidad, pesaje de acero y verificación de paneles',
      responsable: 'Almacén + Calidad',
      criterio: 'Material rechazado o no conforme se aísla antes de ingresar a planta.'
    },
    {
      paso: 3,
      titulo: '3. Procesamiento en Planta (t - 48h)',
      subtitulo: 'Corte/doblado Bending Yard, acondicionamiento formaleta y verificación dosificación',
      responsable: 'Plantas de Sitio',
      criterio: 'Cero procesamiento improvisado sobre la losa activa.'
    },
    {
      paso: 4,
      titulo: '4. Pre-Acopio e Izaje por Frente (t - 12h)',
      subtitulo: 'Paquetes izados por Torre Grúa y línea Sch 80 lista para bombeo',
      responsable: 'Torre Grúa + Rigger',
      criterio: 'Acopio en losa distribuido sobre zonas apuntaladas <= 250 kg/m².'
    },
    {
      paso: 5,
      titulo: '5. Liberación Previa a Vaciado (t - 30m)',
      subtitulo: 'Firma de lista de chequeo ITP (formaleta, acero y recepción mixer)',
      responsable: 'Interventoría / QA-QC',
      criterio: 'Punto de parada obligatorio antes de iniciar bombeo.'
    }
  ],
  materiales: [
    {
      id: 'formaletas',
      material: 'Formaletas (Muros M1–M15, Losas Drop-Head, Nudos y ESC-1)',
      estadoAplicacion: 'Activo en Obra',
      ventanaPrevia: 't - 48h a t - 4h antes de armado',
      volumenReferencia: '2,018.00 m² contacto/piso · 39,322.00 m² totales',
      criterioAprobacion: 'Limpieza 100%, aplicación de desmoldante 0.05 gal/m² y kit completo de corbatas/cuñas.',
      etapasPrevias: [
        {
          fase: '1. Recuperación y Limpieza en Taller',
          tiempoPrevio: 't - 48h',
          descripcion: 'Hidrolavado 250 bar de paneles rotados y verificación de lámina fenólica 18 mm.',
          responsable: 'Taller de Formaleta',
          puntoControl: 'Panel sin incrustaciones de concreto ni abolladuras en bordes.'
        },
        {
          fase: '2. Aplicación de Desmoldante y Kit',
          tiempoPrevio: 't - 12h',
          descripcion: 'Rociado controlado de desmoldante y armado de canastilla con corbatas y pasadores por frente.',
          responsable: 'Almacén / Patio',
          puntoControl: 'Secado previo al contacto con acero; conteo completo de accesorios.'
        },
        {
          fase: '3. Izaje con Torre Grúa a Frente Activo',
          tiempoPrevio: 't - 4h',
          descripcion: 'Elevación de lotes codificados (F1–F4) y pre-ubicación cerca de ejes de montaje.',
          responsable: 'Operador Grúa + Rigger',
          puntoControl: 'Distribución equilibrada sin sobrecargar voladizos o zonas sin reshoring.'
        }
      ]
    },
    {
      id: 'aligerantes',
      material: 'Aligerantes (Casetón / Icopor / Bloque)',
      estadoAplicacion: 'N/A — Losa Maciza Estructural',
      ventanaPrevia: 'No Aplica (Losa Maciza e = 0.15 m)',
      volumenReferencia: '0.00 m³ de aligerante · 36.00 m²/piso de vacíos de buitrones formaleteados',
      criterioAprobacion: 'Verificación de que NO ingresen aligerantes a losa maciza; únicamente marcos de cierre para buitrones MEP.',
      etapasPrevias: [
        {
          fase: '1. Validación Estructural (Cero Aligerantes)',
          tiempoPrevio: 't - 7d',
          descripcion: 'Torre 1 Montaña emplea sistema industrializado de losa maciza de 15 cm (1,309.14 m³ totales) con mallas D-106 y D-84, por lo que los aligerantes son N/A.',
          responsable: 'Dirección Técnica',
          puntoControl: 'Confirmado en planos estructurales y libro CANTIDADES__31ccc25d.'
        },
        {
          fase: '2. Reemplazo Operativo: Formaleta de Buitrones',
          tiempoPrevio: 't - 24h',
          descripcion: 'Para los 36 m² de vacíos técnicos por piso (627 m² brutos - 591 m² netos) se preparan marcos metálicos/fenólicos recuperables en lugar de aligerante perdido.',
          responsable: 'Maestro Formaleta',
          puntoControl: 'Dimensiones exactas de pases verticales verificadas contra planos MEP.'
        },
        {
          fase: '3. Liberación de Vacíos Pre-Vaciado',
          tiempoPrevio: 't - 2h',
          descripcion: 'Sellado perimetral de cajas de buitrones para impedir fuga de concreto hacia el piso inferior.',
          responsable: 'Oficial Losa / QA-QC',
          puntoControl: 'Estanqueidad y fijación rígida antes del inicio de bombeo.'
        }
      ]
    },
    {
      id: 'aceros',
      material: 'Aceros de Refuerzo (#3 a #10 y Mallas D-106 / D-84)',
      estadoAplicacion: 'Activo en Obra',
      ventanaPrevia: 't - 14d (llegada) a t - 24h (izaje)',
      volumenReferencia: '318,032.92 kg (318.03 Ton) totales · Stock seguridad 2 pisos (~44 Ton)',
      criterioAprobacion: 'Certificado de calidad fy=420 MPa, etiquetas por frente y cero barras pesadas #6–#10 tras Semana 4.',
      etapasPrevias: [
        {
          fase: '1. Recepción, Pesaje y Certificación',
          tiempoPrevio: 't - 14d',
          descripcion: 'Ingreso por puerta vehicular Eje 1, verificación de colada/certificado NTC 2289 y estiba a >= 15 cm del suelo.',
          responsable: 'Almacenista + QA/QC',
          puntoControl: 'Cero oxidación laminar ni contaminación con grasas o barro.'
        },
        {
          fase: '2. Corte, Doblado y Modulado en Bending Yard',
          tiempoPrevio: 't - 72h',
          descripcion: 'Procesamiento en cizalla CEL-45, dobladora DEL-36 y mesa de mallas D-106/D-84 con tarjetas por frente.',
          responsable: 'Maestro Figuración',
          puntoControl: 'Longitudes de gancho 135°, traslapos y desperdicio <= 3.5%.'
        },
        {
          fase: '3. Izaje en Paquetes al Frente Activo',
          tiempoPrevio: 't - 24h',
          descripcion: 'Elevación mediante Torre Grúa en atados <= 1.6 Ton directamente al frente F1–F4 programado.',
          responsable: 'Torre Grúa + Rigger',
          puntoControl: 'Verificación de recubrimiento (separadores plásticos) antes del cierre de formaleta.'
        }
      ]
    },
    {
      id: 'concretos',
      material: 'Concretos Premezclados (21, 28, 35 y 42 MPa)',
      estadoAplicacion: 'Activo en Obra',
      ventanaPrevia: 't - 7d (programación) a t - 10m (ensayos mixer)',
      volumenReferencia: '4,973.96 m³ totales · Mixers de 8 m³ · Slump 8.0" +- 1.0"',
      criterioAprobacion: 'Tiempo desde planta <= 90 min, Slump en rango, temperatura <= 32 °C y 4 probetas moldeadas.',
      etapasPrevias: [
        {
          fase: '1. Programación de Planta Premezcladora',
          tiempoPrevio: 't - 7d / t - 24h',
          descripcion: 'Reserva de volumen por resistencia (42/35 MPa nudos/muros, 21 MPa losas) y frecuencia de despacho cada 15 min.',
          responsable: 'Residente Obra',
          puntoControl: 'Confirmación de flota de mixers y reserva con retardante ante contingencia.'
        },
        {
          fase: '2. Alistamiento y Cebado de Línea Sch 80',
          tiempoPrevio: 't - 30m',
          descripcion: 'Chequeo de abrazaderas de columna montante, guayas antichicotazo y lubricación con 2 sacos de pasta cementicia.',
          responsable: 'Operador Bomba',
          puntoControl: 'Presión de prueba estable y batea ecológica lista en Eje 17.'
        },
        {
          fase: '3. Recepción de Mixer y Ensayos QA/QC',
          tiempoPrevio: 't - 10m',
          descripcion: 'Revisión de tiquete (hora salida, diseño de mezcla), toma de Cono de Abrams, temperatura y cilindros testigo.',
          responsable: 'Inspector QA/QC',
          puntoControl: 'Autorización de descarga en tolva de bomba; rechazo inmediato si excede 90 min.'
        }
      ]
    }
  ]
};
