/**
 * APPPAL ESTRUCTURAL - TORRE 1 MONTAÑA
 * Definición Geométrica y Metrados por Nivel derivados del Plano Arquitectónico
 * Archivo fuente: Sin_t_tulo_7d4836d6.png (Planta Arquitectónica Torre 1 Montaña)
 * 4 Frentes de Trabajo (Ejes 1 al 34) · 19 Pisos Habitables + 1 Cubierta + Subestructura
 */

import { MASTER_OLED_DATABASE } from './verifiedMasterData';

export interface Level3DInfo {
  id: string; // ej: 'P-01', 'P-02', ..., 'P-20', 'SUBESTRUCTURA'
  nivelNumero: number; // 0: Subestructura, 1 a 20: Losas
  nombre: string;
  tipo: 'Subestructura' | 'Contrapiso' | 'Losa Maciza Típica' | 'Losa de Cubierta Técnica';
  alturaZ: number; // elevación en metros
  espesorLosaM: number;
  alturaPisoM: number;
  concretoLosaM3: number;
  aceroLosaKg: number;
  concretoMurosM3: number;
  aceroMurosKg: number;
  concretoTotalNivelM3: number;
  aceroTotalNivelKg: number;
  areaBrutaM2: number;
  areaNetaM2: number;
  cuantiaKgM3: number;
  cuantiaKgM2: number;
  fcMPa: string;
  frentes: string[];
  murosPrincipales: string[];
  edtNodeCode: string;
  detallesTecnicos: string;
}

// Generación consolidada de los 21 niveles estructurales (Subestructura + 20 Losas/Pisos)
// Calibrado con la Línea Base Oficial CANTIDADES__31ccc25d: 4,973.96 m³ Concreto · 318,032.92 kg Acero
export const LEVELS_3D_DATA: Level3DInfo[] = [
  // 0. SUBESTRUCTURA (Cimentación Profunda 40 Pilas + Vigas VF + Talones)
  {
    id: 'SUBESTRUCTURA',
    nivelNumero: 0,
    nombre: 'Subestructura y Cimentación (Pilas 22m & Vigas VF)',
    tipo: 'Subestructura',
    alturaZ: -4.5,
    espesorLosaM: 0.80,
    alturaPisoM: 3.5,
    concretoLosaM3: 609.13, // Vigas VF (562.01 m³) + Talones/Anclajes (47.12 m³)
    aceroLosaKg: 80941.24,  // Acero VF (69,539.24 kg) + Talones/Anclajes (11,402.00 kg)
    concretoMurosM3: 706.00, // 40 Pilas profundas a 22m
    aceroMurosKg: 44524.32,  // Acero 40 Pilas
    concretoTotalNivelM3: 1315.13,
    aceroTotalNivelKg: 125465.56,
    areaBrutaM2: 667.50,
    areaNetaM2: 591.00,
    cuantiaKgM3: 95.40,
    cuantiaKgM2: 187.96,
    fcMPa: '28 MPa (Pilas y Vigas VF)',
    frentes: ['Frente 1', 'Frente 2', 'Frente 3', 'Frente 4'],
    murosPrincipales: ['40 Pilas Profundas (h=22m)', 'VF-J a VF-33 (Vigas de Amarre)', 'Talones, Anclajes y Anillo'],
    edtNodeCode: '2.1',
    detallesTecnicos: '40 pilas de 22m de fuste (39 con campana Ø1.40-2.60m, 1 fuste cilíndrico) + Vigas de cimentación VF con acero #10 y #8 + Talones de anclaje.'
  },

  // 1. NIVEL 1 - CONTRAPISO Y ARRANQUES
  {
    id: 'P-01',
    nivelNumero: 1,
    nombre: 'Nivel 01 - Placa Contrapiso y Arranques Muros',
    tipo: 'Contrapiso',
    alturaZ: 0.0,
    espesorLosaM: 0.15,
    alturaPisoM: 2.60,
    concretoLosaM3: 69.43,
    aceroLosaKg: 3471.88,
    concretoMurosM3: 119.58,
    aceroMurosKg: 6483.48,
    concretoTotalNivelM3: 189.01,
    aceroTotalNivelKg: 9955.36,
    areaBrutaM2: 636.90,
    areaNetaM2: 612.75,
    cuantiaKgM3: 52.67,
    cuantiaKgM2: 15.63,
    fcMPa: '21 MPa (Losa) / 42 MPa (Nudos)',
    frentes: ['Frente 1', 'Frente 2', 'Frente 3', 'Frente 4'],
    murosPrincipales: ['M-01 a M-15 (Muros portantes)', 'Dovelas de empotramiento', 'Caja ESC-1'],
    edtNodeCode: '2.2.1',
    detallesTecnicos: 'Placa contrapiso sobre relleno granular compactado con malla D-84 y juntas de dilatación a 4m.'
  },

  // 2 A 19. NIVELES 2 A 19 - PISOS TÍPICOS HABITACIONALES
  ...Array.from({ length: 18 }, (_, idx) => {
    const num = idx + 2;
    const cod = `P-${num < 10 ? '0' + num : num}`;
    const z = 2.60 * (num - 1);
    return {
      id: cod,
      nivelNumero: num,
      nombre: `Nivel ${num < 10 ? '0' + num : num} - Losa Entrepiso Típica`,
      tipo: 'Losa Maciza Típica' as const,
      alturaZ: z,
      espesorLosaM: 0.12,
      alturaPisoM: 2.60,
      concretoLosaM3: 69.43,
      aceroLosaKg: 3471.88,
      concretoMurosM3: 119.58,
      aceroMurosKg: 6483.48,
      concretoTotalNivelM3: 189.01,
      aceroTotalNivelKg: 9955.36,
      areaBrutaM2: 636.90,
      areaNetaM2: 612.75,
      cuantiaKgM3: 52.67,
      cuantiaKgM2: 15.63,
      fcMPa: num <= 10 ? '42 MPa (Muros) / 21 MPa (Losa)' : '35 a 28 MPa (Muros) / 21 MPa (Losa)',
      frentes: ['Frente 1', 'Frente 2', 'Frente 3', 'Frente 4'],
      murosPrincipales: ['M-01 Fachada', 'M-03/M-04 Núcleo Ascensores', 'M-06 ESC-1', 'M-07 Muro Carga', 'M-11 Rigidez'],
      edtNodeCode: '2.2.2',
      detallesTecnicos: 'Losa maciza e=0.12m con doble malla electrosoldada (D-106 superior y D-84 inferior) + muros portantes en ciclo diario de 24h.'
    };
  }),

  // 20. NIVEL 20 - CUBIERTA TÉCNICA Y TANQUES
  {
    id: 'P-20',
    nivelNumero: 20,
    nombre: 'Nivel 20 - Losa de Cubierta Técnica y Cuartos de Máquinas',
    tipo: 'Losa de Cubierta Técnica',
    alturaZ: 2.60 * 19,
    espesorLosaM: 0.15,
    alturaPisoM: 3.00,
    concretoLosaM3: 67.64,
    aceroLosaKg: 3415.52,
    concretoMurosM3: 0.0,
    aceroMurosKg: 0.0,
    concretoTotalNivelM3: 67.64,
    aceroTotalNivelKg: 3415.52,
    areaBrutaM2: 636.90,
    areaNetaM2: 612.75,
    cuantiaKgM3: 50.49,
    cuantiaKgM2: 5.36,
    fcMPa: '21 MPa (Losa) / 28 MPa (Remates)',
    frentes: ['Frente 1', 'Frente 2', 'Frente 3', 'Frente 4'],
    murosPrincipales: ['Antepechos perimetrales', 'Cuarto de ascensores', 'Base de tanques de reserva'],
    edtNodeCode: '2.2.3',
    detallesTecnicos: 'Cubierta impermeabilizada con pendiente 2%, sobrecargas reforzadas para salas de bombeo y tanques de reserva.'
  }
];

/**
 * PUNTOS DEL CONTORNO POLIGONAL EXTERIOR ESCALONADO DE LA PLANTA ARQUITECTÓNICA
 * Extraído fielmente de Sin_t_tulo_7d4836d6.png
 * El edificio tiene una longitud aproximada de 64 metros (Ejes 1 al 34) y un ancho de 16 metros.
 * Se normaliza con origen en el centro del corredor principal (X: -32 a +32 m, Y: -8 a +8 m).
 */
export interface Point2D {
  x: number;
  y: number;
}

// Silueta poligonal exterior del edificio (recorrido cerrado en sentido horario)
export const TOWER_OUTER_POLYGON: Point2D[] = [
  // 1. Testero Oeste / Escalera Saliente Izquierda (ESC-2)
  { x: -33.5, y: -1.2 },
  { x: -33.5, y: 1.2 },
  { x: -30.5, y: 1.2 },
  { x: -30.5, y: 2.5 },
  
  // 2. FRENTE 1 NORTE (Ejes 1-9) - Módulos escalonados de habitaciones y balcones
  { x: -29.0, y: 2.5 },
  { x: -29.0, y: 7.2 },
  { x: -24.8, y: 7.2 },
  { x: -24.8, y: 6.4 },
  { x: -22.2, y: 6.4 },
  { x: -22.2, y: 7.0 },
  { x: -17.5, y: 7.0 },
  { x: -17.5, y: 6.2 },
  { x: -16.0, y: 6.2 },
  { x: -16.0, y: 3.5 },

  // 3. FRENTE 2 NORTE (Ejes 10-17) - Saliente de Ascensores y Punto Fijo
  { x: -15.0, y: 3.5 },
  { x: -15.0, y: 7.0 },
  { x: -11.2, y: 7.0 },
  { x: -11.2, y: 7.5 },
  { x: -9.0,  y: 7.5 },
  { x: -9.0,  y: 5.8 },
  { x: -6.5,  y: 5.8 },
  { x: -6.5,  y: 7.2 },
  { x: -1.0,  y: 7.2 },
  { x: -1.0,  y: 3.8 },

  // 4. FRENTE 3 NORTE (Ejes 18-25) - Módulos habitacionales centrales
  { x: 1.0,  y: 3.8 },
  { x: 1.0,  y: 7.0 },
  { x: 6.0,  y: 7.0 },
  { x: 6.0,  y: 6.3 },
  { x: 8.5,  y: 6.3 },
  { x: 8.5,  y: 7.2 },
  { x: 14.5, y: 7.2 },
  { x: 14.5, y: 5.6 },
  { x: 16.0, y: 5.6 },
  { x: 16.0, y: 3.5 },

  // 5. FRENTE 4 NORTE (Ejes 26-34) - Zona Norte-Este
  { x: 17.5, y: 3.5 },
  { x: 17.5, y: 7.2 },
  { x: 22.5, y: 7.2 },
  { x: 22.5, y: 6.3 },
  { x: 25.0, y: 6.3 },
  { x: 25.0, y: 7.2 },
  { x: 29.5, y: 7.2 },
  { x: 29.5, y: 2.5 },
  { x: 30.5, y: 2.5 },

  // 6. Testero Este / Escalera Saliente Derecha (ESC-1)
  { x: 30.5, y: 1.2 },
  { x: 33.5, y: 1.2 },
  { x: 33.5, y: -1.2 },
  { x: 30.5, y: -1.2 },
  { x: 30.5, y: -2.5 },

  // 7. FRENTE 4 SUR (Ejes 26-34) - Escalonamientos y quiebres sur
  { x: 29.5, y: -2.5 },
  { x: 29.5, y: -7.2 },
  { x: 25.0, y: -7.2 },
  { x: 25.0, y: -6.3 },
  { x: 22.5, y: -6.3 },
  { x: 22.5, y: -7.2 },
  { x: 17.5, y: -7.2 },
  { x: 17.5, y: -3.5 },
  { x: 16.0, y: -3.5 },

  // 8. FRENTE 3 SUR (Ejes 18-25)
  { x: 14.5, y: -3.5 },
  { x: 14.5, y: -7.0 },
  { x: 8.5,  y: -7.0 },
  { x: 8.5,  y: -6.2 },
  { x: 6.0,  y: -6.2 },
  { x: 6.0,  y: -7.2 },
  { x: 1.0,  y: -7.2 },
  { x: 1.0,  y: -3.8 },

  // 9. FRENTE 2 SUR (Ejes 10-17) - Acceso central y ductos
  { x: -1.0, y: -3.8 },
  { x: -1.0, y: -7.2 },
  { x: -6.5, y: -7.2 },
  { x: -6.5, y: -6.2 },
  { x: -9.0, y: -6.2 },
  { x: -9.0, y: -7.5 },
  { x: -11.2, y: -7.5 },
  { x: -11.2, y: -7.0 },
  { x: -15.0, y: -7.0 },
  { x: -15.0, y: -3.5 },

  // 10. FRENTE 1 SUR (Ejes 1-9) - Fachada sur inicial
  { x: -16.0, y: -3.5 },
  { x: -16.0, y: -6.2 },
  { x: -17.5, y: -6.2 },
  { x: -17.5, y: -7.0 },
  { x: -22.2, y: -7.0 },
  { x: -22.2, y: -6.4 },
  { x: -24.8, y: -6.4 },
  { x: -24.8, y: -7.2 },
  { x: -29.0, y: -7.2 },
  { x: -29.0, y: -2.5 },
  { x: -30.5, y: -2.5 },
  { x: -30.5, y: -1.2 }
];

// Huecos de buitrones / ductos de ventilación e instalaciones (perforaciones en losas)
export const TOWER_SHAFTS_HOLES: Point2D[][] = [
  // Buitrón Frente 1 Norte
  [
    { x: -21.0, y: 1.8 },
    { x: -19.5, y: 1.8 },
    { x: -19.5, y: 3.2 },
    { x: -21.0, y: 3.2 }
  ],
  // Buitrón Frente 1 Sur
  [
    { x: -21.0, y: -3.2 },
    { x: -19.5, y: -3.2 },
    { x: -19.5, y: -1.8 },
    { x: -21.0, y: -1.8 }
  ],
  // Foso de Ascensores Central Frente 2
  [
    { x: -4.5, y: 1.6 },
    { x: -0.5, y: 1.6 },
    { x: -0.5, y: 4.8 },
    { x: -4.5, y: 4.8 }
  ],
  // Buitrón MEP Frente 3 Norte
  [
    { x: 3.5, y: 1.8 },
    { x: 5.0, y: 1.8 },
    { x: 5.0, y: 3.2 },
    { x: 3.5, y: 3.2 }
  ],
  // Buitrón MEP Frente 3 Sur
  [
    { x: 3.5, y: -3.2 },
    { x: 5.0, y: -3.2 },
    { x: 5.0, y: -1.8 },
    { x: 3.5, y: -1.8 }
  ],
  // Buitrón Frente 4 Norte
  [
    { x: 20.0, y: 1.8 },
    { x: 21.5, y: 1.8 },
    { x: 21.5, y: 3.2 },
    { x: 20.0, y: 3.2 }
  ],
  // Buitrón Frente 4 Sur
  [
    { x: 20.0, y: -3.2 },
    { x: 21.5, y: -3.2 },
    { x: 21.5, y: -1.8 },
    { x: 20.0, y: -1.8 }
  ]
];

// Coordenadas aproximadas de las 40 Pilas Profundas para visualización de cimentación
export type FrenteId = 'Frente 1' | 'Frente 2' | 'Frente 3' | 'Frente 4';
export type SectorBandId = 'Norte' | 'Corredor' | 'Sur';

export interface Frente3DConfig {
  id: FrenteId;
  shortLabel: string;
  ejes: string;
  xMin: number;
  xMax: number;
  colorHex: number;
  colorCss: string;
  lightHex: number;
  lightCss: string;
  darkCss: string;
  sectorShades: Record<SectorBandId, number>;
  sectorShadeCss: Record<SectorBandId, string>;
  descripcion: string;
}

export const FRENTES_3D_CONFIG: Frente3DConfig[] = [
  {
    id: 'Frente 1',
    shortLabel: 'F1',
    ejes: 'Ejes 1–9',
    xMin: -34.0,
    xMax: -15.5,
    colorHex: 0x06b6d4,
    colorCss: '#06b6d4',
    lightHex: 0x67e8f9,
    lightCss: '#67e8f9',
    darkCss: '#083344',
    sectorShades: { Norte: 0x06b6d4, Corredor: 0x0891b2, Sur: 0x22d3ee },
    sectorShadeCss: { Norte: '#06b6d4', Corredor: '#0891b2', Sur: '#22d3ee' },
    descripcion: 'Zona Norte, Fachada Principal y Testero ESC-2'
  },
  {
    id: 'Frente 2',
    shortLabel: 'F2',
    ejes: 'Ejes 10–17',
    xMin: -15.5,
    xMax: 0.0,
    colorHex: 0x3b82f6,
    colorCss: '#3b82f6',
    lightHex: 0x93c5fd,
    lightCss: '#93c5fd',
    darkCss: '#172554',
    sectorShades: { Norte: 0x3b82f6, Corredor: 0x2563eb, Sur: 0x60a5fa },
    sectorShadeCss: { Norte: '#3b82f6', Corredor: '#2563eb', Sur: '#60a5fa' },
    descripcion: 'Núcleo Central, Foso de Ascensores y Punto Fijo ESC-1'
  },
  {
    id: 'Frente 3',
    shortLabel: 'F3',
    ejes: 'Ejes 18–25',
    xMin: 0.0,
    xMax: 16.5,
    colorHex: 0xf59e0b,
    colorCss: '#f59e0b',
    lightHex: 0xfcd34d,
    lightCss: '#fcd34d',
    darkCss: '#451a03',
    sectorShades: { Norte: 0xf59e0b, Corredor: 0xd97706, Sur: 0xfbbf24 },
    sectorShadeCss: { Norte: '#f59e0b', Corredor: '#d97706', Sur: '#fbbf24' },
    descripcion: 'Cuerpo Central Habitacional y Buitrones MEP'
  },
  {
    id: 'Frente 4',
    shortLabel: 'F4',
    ejes: 'Ejes 26–34',
    xMin: 16.5,
    xMax: 34.0,
    colorHex: 0x10b981,
    colorCss: '#10b981',
    lightHex: 0x6ee7b7,
    lightCss: '#6ee7b7',
    darkCss: '#022c22',
    sectorShades: { Norte: 0x10b981, Corredor: 0x059669, Sur: 0x34d399 },
    sectorShadeCss: { Norte: '#10b981', Corredor: '#059669', Sur: '#34d399' },
    descripcion: 'Zona Sur, Balcones y Muro Testero Final ESC-1'
  }
];

export const SECTOR_BANDS_3D: Array<{ id: SectorBandId; label: string; yMin: number; yMax: number }> = [
  { id: 'Norte', label: 'Sector Norte (Habitacional / Ascensores)', yMin: 1.55, yMax: 9.0 },
  { id: 'Corredor', label: 'Sector Corredor Central / Testeros', yMin: -1.55, yMax: 1.55 },
  { id: 'Sur', label: 'Sector Sur (Habitacional / Balcones)', yMin: -9.0, yMax: -1.55 }
];

function clipEdge(
  pts: Point2D[],
  inside: (p: Point2D) => boolean,
  intersect: (a: Point2D, b: Point2D) => Point2D
): Point2D[] {
  if (pts.length === 0) return [];
  const out: Point2D[] = [];
  let prev = pts[pts.length - 1];
  let prevIn = inside(prev);
  for (const curr of pts) {
    const currIn = inside(curr);
    if (currIn) {
      if (!prevIn) out.push(intersect(prev, curr));
      out.push(curr);
    } else if (prevIn) {
      out.push(intersect(prev, curr));
    }
    prev = curr;
    prevIn = currIn;
  }
  return out;
}

export function clipPolygonToRect(
  polygon: Point2D[],
  xMin: number,
  xMax: number,
  yMin: number,
  yMax: number
): Point2D[] {
  let pts = clipEdge(
    polygon,
    (p) => p.x >= xMin,
    (a, b) => {
      const t = (xMin - a.x) / (b.x - a.x || 1e-9);
      return { x: xMin, y: a.y + t * (b.y - a.y) };
    }
  );
  pts = clipEdge(
    pts,
    (p) => p.x <= xMax,
    (a, b) => {
      const t = (xMax - a.x) / (b.x - a.x || 1e-9);
      return { x: xMax, y: a.y + t * (b.y - a.y) };
    }
  );
  pts = clipEdge(
    pts,
    (p) => p.y >= yMin,
    (a, b) => {
      const t = (yMin - a.y) / (b.y - a.y || 1e-9);
      return { x: a.x + t * (b.x - a.x), y: yMin };
    }
  );
  pts = clipEdge(
    pts,
    (p) => p.y <= yMax,
    (a, b) => {
      const t = (yMax - a.y) / (b.y - a.y || 1e-9);
      return { x: a.x + t * (b.x - a.x), y: yMax };
    }
  );

  // Deduplicate consecutive points
  const dedup: Point2D[] = [];
  for (const p of pts) {
    const last = dedup[dedup.length - 1];
    if (!last || Math.hypot(p.x - last.x, p.y - last.y) > 1e-4) {
      dedup.push({ x: Number(p.x.toFixed(4)), y: Number(p.y.toFixed(4)) });
    }
  }
  if (dedup.length > 1 && Math.hypot(dedup[0].x - dedup[dedup.length - 1].x, dedup[0].y - dedup[dedup.length - 1].y) <= 1e-4) {
    dedup.pop();
  }
  if (dedup.length < 3) return [];

  // Compute signed area to avoid degenerate slivers
  let area2 = 0;
  for (let i = 0; i < dedup.length; i++) {
    const p1 = dedup[i];
    const p2 = dedup[(i + 1) % dedup.length];
    area2 += p1.x * p2.y - p2.x * p1.y;
  }
  return Math.abs(area2) * 0.5 > 0.05 ? dedup : [];
}

export interface FrenteSectorRegion {
  frente: FrenteId;
  sector: SectorBandId;
  outer: Point2D[];
  holes: Point2D[][];
  colorHex: number;
  colorCss: string;
  lightHex: number;
  lightCss: string;
  centroid: Point2D;
}

export const FRENTE_SECTOR_REGIONS: FrenteSectorRegion[] = (() => {
  const regions: FrenteSectorRegion[] = [];
  for (const f of FRENTES_3D_CONFIG) {
    for (const s of SECTOR_BANDS_3D) {
      const clippedOuter = clipPolygonToRect(TOWER_OUTER_POLYGON, f.xMin, f.xMax, s.yMin, s.yMax);
      if (clippedOuter.length < 3) continue;
      const clippedHoles = TOWER_SHAFTS_HOLES.map((hole) =>
        clipPolygonToRect(hole, f.xMin, f.xMax, s.yMin, s.yMax)
      ).filter((h) => h.length >= 3);

      let cx = 0;
      let cy = 0;
      for (const p of clippedOuter) {
        cx += p.x;
        cy += p.y;
      }
      regions.push({
        frente: f.id,
        sector: s.id,
        outer: clippedOuter,
        holes: clippedHoles,
        colorHex: f.sectorShades[s.id],
        colorCss: f.sectorShadeCss[s.id],
        lightHex: f.lightHex,
        lightCss: f.lightCss,
        centroid: {
          x: Number((cx / clippedOuter.length).toFixed(2)),
          y: Number((cy / clippedOuter.length).toFixed(2))
        }
      });
    }
  }
  return regions;
})();

export const PILES_COORDINATES: Array<{ id: string; frente: FrenteId; x: number; y: number; diam: number; bell: number; fcMPa: string }> = [
  // Frente 1 (10 pilas)
  { id: 'P-01', frente: 'Frente 1', x: -27.5, y: 6.0, diam: 1.2, bell: 2.6, fcMPa: '28 MPa' },
  { id: 'P-02', frente: 'Frente 1', x: -23.5, y: 6.0, diam: 1.2, bell: 2.6, fcMPa: '28 MPa' },
  { id: 'P-03', frente: 'Frente 1', x: -19.5, y: 6.0, diam: 1.2, bell: 2.6, fcMPa: '28 MPa' },
  { id: 'P-04', frente: 'Frente 1', x: -16.5, y: 4.0, diam: 1.2, bell: 2.6, fcMPa: '28 MPa' },
  { id: 'P-05', frente: 'Frente 1', x: -27.5, y: 0.0, diam: 1.0, bell: 2.2, fcMPa: '28 MPa' },
  { id: 'P-06', frente: 'Frente 1', x: -23.5, y: 0.0, diam: 1.0, bell: 2.2, fcMPa: '28 MPa' },
  { id: 'P-07', frente: 'Frente 1', x: -19.5, y: 0.0, diam: 1.0, bell: 2.2, fcMPa: '28 MPa' },
  { id: 'P-08', frente: 'Frente 1', x: -27.5, y: -6.0, diam: 1.0, bell: 2.2, fcMPa: '28 MPa' },
  { id: 'P-09', frente: 'Frente 1', x: -23.5, y: -6.0, diam: 1.0, bell: 2.2, fcMPa: '28 MPa' },
  { id: 'P-10', frente: 'Frente 1', x: -19.5, y: -6.0, diam: 1.0, bell: 0.0, fcMPa: '28 MPa' }, // Única cilíndrica

  // Frente 2 (10 pilas)
  { id: 'P-11', frente: 'Frente 2', x: -13.5, y: 6.0, diam: 1.2, bell: 2.6, fcMPa: '28 MPa' },
  { id: 'P-12', frente: 'Frente 2', x: -9.5,  y: 6.0, diam: 1.2, bell: 2.6, fcMPa: '28 MPa' },
  { id: 'P-13', frente: 'Frente 2', x: -5.5,  y: 6.0, diam: 1.2, bell: 2.6, fcMPa: '28 MPa' },
  { id: 'P-14', frente: 'Frente 2', x: -2.0,  y: 6.0, diam: 1.2, bell: 2.6, fcMPa: '28 MPa' },
  { id: 'P-15', frente: 'Frente 2', x: -13.5, y: 0.0, diam: 1.0, bell: 2.2, fcMPa: '28 MPa' },
  { id: 'P-16', frente: 'Frente 2', x: -9.5,  y: 0.0, diam: 1.0, bell: 2.2, fcMPa: '28 MPa' },
  { id: 'P-17', frente: 'Frente 2', x: -5.5,  y: 0.0, diam: 1.0, bell: 2.2, fcMPa: '28 MPa' },
  { id: 'P-18', frente: 'Frente 2', x: -2.0,  y: 0.0, diam: 1.0, bell: 2.2, fcMPa: '28 MPa' },
  { id: 'P-19', frente: 'Frente 2', x: -13.5, y: -6.0, diam: 1.0, bell: 2.2, fcMPa: '28 MPa' },
  { id: 'P-20', frente: 'Frente 2', x: -9.5,  y: -6.0, diam: 1.0, bell: 2.2, fcMPa: '28 MPa' },

  // Frente 3 (10 pilas)
  { id: 'P-21', frente: 'Frente 3', x: 2.0,   y: 6.0, diam: 1.0, bell: 2.2, fcMPa: '28 MPa' },
  { id: 'P-22', frente: 'Frente 3', x: 5.5,   y: 6.0, diam: 1.0, bell: 1.8, fcMPa: '28 MPa' },
  { id: 'P-23', frente: 'Frente 3', x: 9.5,   y: 6.0, diam: 1.0, bell: 1.8, fcMPa: '28 MPa' },
  { id: 'P-24', frente: 'Frente 3', x: 13.5,  y: 6.0, diam: 1.0, bell: 1.8, fcMPa: '28 MPa' },
  { id: 'P-25', frente: 'Frente 3', x: 2.0,   y: 0.0, diam: 1.0, bell: 1.8, fcMPa: '28 MPa' },
  { id: 'P-26', frente: 'Frente 3', x: 5.5,   y: 0.0, diam: 1.0, bell: 1.8, fcMPa: '28 MPa' },
  { id: 'P-27', frente: 'Frente 3', x: 9.5,   y: 0.0, diam: 1.0, bell: 1.8, fcMPa: '28 MPa' },
  { id: 'P-28', frente: 'Frente 3', x: 13.5,  y: 0.0, diam: 1.0, bell: 1.8, fcMPa: '28 MPa' },
  { id: 'P-29', frente: 'Frente 3', x: 5.5,   y: -6.0, diam: 1.0, bell: 1.8, fcMPa: '28 MPa' },
  { id: 'P-30', frente: 'Frente 3', x: 9.5,   y: -6.0, diam: 1.0, bell: 1.8, fcMPa: '28 MPa' },

  // Frente 4 (10 pilas)
  { id: 'P-31', frente: 'Frente 4', x: 18.0,  y: 6.0, diam: 1.0, bell: 1.8, fcMPa: '28 MPa' },
  { id: 'P-32', frente: 'Frente 4', x: 21.5,  y: 6.0, diam: 1.0, bell: 1.8, fcMPa: '28 MPa' },
  { id: 'P-33', frente: 'Frente 4', x: 25.5,  y: 6.0, diam: 1.0, bell: 1.8, fcMPa: '28 MPa' },
  { id: 'P-34', frente: 'Frente 4', x: 28.5,  y: 4.0, diam: 1.0, bell: 1.4, fcMPa: '28 MPa' },
  { id: 'P-35', frente: 'Frente 4', x: 18.0,  y: 0.0, diam: 1.0, bell: 1.4, fcMPa: '28 MPa' },
  { id: 'P-36', frente: 'Frente 4', x: 21.5,  y: 0.0, diam: 1.0, bell: 1.4, fcMPa: '28 MPa' },
  { id: 'P-37', frente: 'Frente 4', x: 25.5,  y: 0.0, diam: 1.0, bell: 1.4, fcMPa: '28 MPa' },
  { id: 'P-38', frente: 'Frente 4', x: 28.5,  y: 0.0, diam: 1.0, bell: 1.4, fcMPa: '28 MPa' },
  { id: 'P-39', frente: 'Frente 4', x: 21.5,  y: -6.0, diam: 1.0, bell: 1.4, fcMPa: '28 MPa' },
  { id: 'P-40', frente: 'Frente 4', x: 26.5,  y: -6.0, diam: 1.0, bell: 1.4, fcMPa: '28 MPa' }
];
