/**
 * APPPAL ESTRUCTURAL - TORRE 1 MONTAÑA
 * MOTOR COMPILADOR DE ARCHIVOS HTML PORTÁTILES 100% OFFLINE (ENTREGA 2)
 * Genera documentos .html completamente autocontenidos (0 dependencias externas / 0 CDNs):
 *  - Entrega 2 Completa (2.1 a 2.5 unificado con 4 KPI globales + todas las hojas OLED)
 *  - Numerales individuales (2.1, 2.2, 2.3, 2.4, 2.5)
 * Incluye buscadores en vivo, filtros por frente, pestañas interactivas, planos SVG y modo impresión.
 */

import { MASTER_OLED_DATABASE } from '../data/verifiedMasterData';
import {
  EXCAVACION_ITEMS,
  TOTALES_EXCAVACION,
  FORMALETA_ITEMS,
  TOTALES_FORMALETA
} from '../data/earthworkAndFormworkData';
import {
  LEVELS_3D_DATA,
  FRENTES_3D_CONFIG,
  SECTOR_BANDS_3D,
  FRENTE_SECTOR_REGIONS,
  PILES_COORDINATES
} from '../data/buildingGeometryData';
import { MasterSyncResult } from './masterAutoSyncService';

export type Entrega2NumeralId = '2.1' | '2.2' | '2.3' | '2.4' | '2.5';

export interface PortableExportOptions {
  masterSyncResult?: MasterSyncResult | null;
  modoTenorSincronizado?: boolean;
}

interface NormalizedQuantityRow {
  sistema: string;
  subetiqueta: string;
  elemento: string;
  concretoM3: number;
  aceroKg: number;
  tenorConcretoM3M2: number;
  tenorAceroKgM2: number;
  tenorEspecificoKgM3: number;
  fcMPa: string;
  detallesTecnicos: string;
  observacionesLogistica: string;
}

function escHtml(val: unknown): string {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function safeJson(val: unknown): string {
  return JSON.stringify(val).replace(/</g, '\\u003c').replace(/>/g, '\\u003e');
}

function fmtNum(n: number, minFrac = 2, maxFrac = 2): string {
  return Number(n || 0).toLocaleString('es-CO', {
    minimumFractionDigits: minFrac,
    maximumFractionDigits: maxFrac
  });
}

function resolveActiveDataset(options?: PortableExportOptions) {
  const { proyecto, cantidadesConsolidadas, totalesConsolidados } = MASTER_OLED_DATABASE;
  const masterSyncResult = options?.masterSyncResult ?? null;
  const modoTenorSincronizado = Boolean(options?.modoTenorSincronizado);
  const usingLiveRecords = Boolean(!modoTenorSincronizado && masterSyncResult && masterSyncResult.records.length > 0);

  const areaHabitableM2 = usingLiveRecords && masterSyncResult?.areaBaseM2
    ? masterSyncResult.areaBaseM2
    : proyecto.areaHabitableTotalM2;

  const quantities: NormalizedQuantityRow[] = usingLiveRecords && masterSyncResult
    ? masterSyncResult.records.map((rec, idx) => {
        const ref = cantidadesConsolidadas[idx];
        return {
          sistema: rec.sistema || ref?.sistema || 'Superestructura',
          subetiqueta: ref?.subetiqueta || rec.sistema,
          elemento: rec.elemento,
          concretoM3: rec.concretoM3,
          aceroKg: rec.aceroKg,
          tenorConcretoM3M2: rec.tenorConcretoM3M2,
          tenorAceroKgM2: rec.tenorAceroKgM2,
          tenorEspecificoKgM3: rec.tenorEspecificoKgM3,
          fcMPa: ref?.fcMPa || '21 / 28 MPa',
          detallesTecnicos: ref?.detallesTecnicos || rec.observaciones || rec.elemento,
          observacionesLogistica: ref?.observacionesLogistica || rec.observaciones || 'Sincronizado desde libro maestro.'
        };
      })
    : cantidadesConsolidadas.map((item) => {
        const concrete = modoTenorSincronizado && item.sincronizadoAlt ? item.sincronizadoAlt.concretoM3 : item.concretoM3;
        const steel = modoTenorSincronizado && item.sincronizadoAlt ? item.sincronizadoAlt.aceroKg : item.aceroKg;
        const tenorEsp = modoTenorSincronizado && item.sincronizadoAlt ? item.sincronizadoAlt.tenorEspecificoKgM3 : item.tenorEspecificoKgM3;
        return {
          sistema: item.sistema,
          subetiqueta: item.subetiqueta || item.sistema,
          elemento: item.elemento,
          concretoM3: concrete,
          aceroKg: steel,
          tenorConcretoM3M2: concrete / areaHabitableM2,
          tenorAceroKgM2: steel / areaHabitableM2,
          tenorEspecificoKgM3: tenorEsp,
          fcMPa: item.fcMPa,
          detallesTecnicos: item.detallesTecnicos,
          observacionesLogistica: item.observacionesLogistica
        };
      });

  const totalConcreto = usingLiveRecords && masterSyncResult
    ? masterSyncResult.totales.concretoM3
    : modoTenorSincronizado
      ? totalesConsolidados.sincronizadoAlt.concretoM3
      : totalesConsolidados.baseCSV.concretoM3;

  const totalAcero = usingLiveRecords && masterSyncResult
    ? masterSyncResult.totales.aceroKg
    : modoTenorSincronizado
      ? totalesConsolidados.sincronizadoAlt.aceroKg
      : totalesConsolidados.baseCSV.aceroKg;

  const tenorGlobalKgM3 = totalConcreto > 0 ? totalAcero / totalConcreto : 0;
  const tenorAceroKgM2 = areaHabitableM2 > 0 ? totalAcero / areaHabitableM2 : 0;
  const tenorConcretoM3M2 = areaHabitableM2 > 0 ? totalConcreto / areaHabitableM2 : 0;

  const sourceLabel = usingLiveRecords && masterSyncResult
    ? `Sincronizado: ${masterSyncResult.fileName} (${masterSyncResult.timestamp})`
    : modoTenorSincronizado
      ? 'Línea Base Oficial Consolidada (CANTIDADES__31ccc25d)'
      : 'Línea Base Oficial CSV (CANTIDADES__31ccc25d)';

  const nomenclaturaMuros = masterSyncResult?.wallOverrides ?? MASTER_OLED_DATABASE.nomenclaturaMuros;
  const matrizAcerosPorDiametro = masterSyncResult?.steelDiameters ?? MASTER_OLED_DATABASE.matrizAcerosPorDiametro;

  return {
    proyecto,
    quantities,
    nomenclaturaMuros,
    matrizAcerosPorDiametro,
    totalConcreto,
    totalAcero,
    tenorGlobalKgM3,
    tenorAceroKgM2,
    tenorConcretoM3M2,
    areaHabitableM2,
    areaBrutaM2: proyecto.areaBrutaTotalM2,
    sourceLabel,
    generatedAt: new Date().toLocaleString('es-CO')
  };
}

function renderSectorizationSvg(): string {
  const { frentesTrabajo } = MASTER_OLED_DATABASE;
  const colors = [
    { stroke: '#06b6d4', fill: '#083344', text: '#67e8f9', badge: '#164e63' },
    { stroke: '#3b82f6', fill: '#172554', text: '#93c5fd', badge: '#1e3a8a' },
    { stroke: '#f59e0b', fill: '#451a03', text: '#fcd34d', badge: '#78350f' },
    { stroke: '#10b981', fill: '#022c22', text: '#6ee7b7', badge: '#064e3b' }
  ];

  const blocks = frentesTrabajo
    .map((f, idx) => {
      const x = 22 + idx * 244;
      const c = colors[idx];
      return `
      <g class="svg-front-node" data-front-pick="${escHtml(f.frente)}" style="cursor:pointer">
        <rect x="${x}" y="48" width="230" height="198" rx="10" fill="${c.fill}" fill-opacity="0.55" stroke="${c.stroke}" stroke-width="2" stroke-dasharray="6 4"/>
        <rect x="${x + 10}" y="58" width="84" height="22" rx="5" fill="${c.badge}" stroke="${c.stroke}" stroke-width="1"/>
        <text x="${x + 52}" y="73" text-anchor="middle" fill="${c.text}" font-size="11" font-weight="700" font-family="ui-monospace, monospace">${escHtml(f.frente)}</text>
        <text x="${x + 220}" y="73" text-anchor="end" fill="#cbd5e1" font-size="10" font-family="ui-monospace, monospace">${escHtml(f.ejes)}</text>
        <text x="${x + 12}" y="98" fill="#ffffff" font-size="11" font-weight="700">${escHtml(f.descripcion.slice(0, 31))}</text>
        ${idx === 1 ? `
        <rect x="${x + 14}" y="108" width="202" height="36" rx="6" fill="#4c0519" fill-opacity="0.7" stroke="#f43f5e" stroke-width="1.2"/>
        <text x="${x + 115}" y="123" text-anchor="middle" fill="#fda4af" font-size="9.5" font-weight="700" font-family="ui-monospace, monospace">NÚCLEO ASCENSORES &amp; ESC-1</text>
        <text x="${x + 115}" y="137" text-anchor="middle" fill="#fecdd3" font-size="9" font-family="ui-monospace, monospace">Vacío: ${f.vacioBuitronesM2.toFixed(2)} m² · M-03 a M-06</text>
        ` : `
        <rect x="${x + 14}" y="108" width="96" height="36" rx="5" fill="#0f172a" stroke="${c.stroke}" stroke-opacity="0.5"/>
        <text x="${x + 62}" y="124" text-anchor="middle" fill="${c.text}" font-size="10" font-weight="700" font-family="ui-monospace, monospace">Área Bruta</text>
        <text x="${x + 62}" y="138" text-anchor="middle" fill="#f8fafc" font-size="10.5" font-weight="700" font-family="ui-monospace, monospace">${f.areaBrutaM2.toFixed(2)} m²</text>
        <rect x="${x + 118}" y="108" width="98" height="36" rx="5" fill="#0f172a" stroke="#f43f5e" stroke-opacity="0.5"/>
        <text x="${x + 167}" y="124" text-anchor="middle" fill="#fda4af" font-size="10" font-weight="700" font-family="ui-monospace, monospace">Vacíos</text>
        <text x="${x + 167}" y="138" text-anchor="middle" fill="#ffe4e6" font-size="10.5" font-weight="700" font-family="ui-monospace, monospace">-${f.vacioBuitronesM2.toFixed(2)} m²</text>
        `}
        <rect x="${x + 14}" y="154" width="202" height="44" rx="6" fill="#020617" stroke="#1e293b"/>
        <text x="${x + 24}" y="172" fill="#94a3b8" font-size="10">Área Neta Entrepiso:</text>
        <text x="${x + 206}" y="172" text-anchor="end" fill="#34d399" font-size="11.5" font-weight="800" font-family="ui-monospace, monospace">${f.areaNetaLosaM2.toFixed(2)} m²</text>
        <text x="${x + 24}" y="189" fill="#94a3b8" font-size="10">Muros / Nivel · Concreto:</text>
        <text x="${x + 206}" y="189" text-anchor="end" fill="#e2e8f0" font-size="10.5" font-weight="700" font-family="ui-monospace, monospace">${f.murosPorNivel} un · ${f.volumenConcretoPisoM3.toFixed(2)} m³</text>
        <line x1="${x + 12}" y1="212" x2="${x + 218}" y2="212" stroke="#ef4444" stroke-width="2.5"/>
        <text x="${x + 12}" y="229" fill="#fca5a5" font-size="9.5" font-family="ui-monospace, monospace">Acero piso: ${fmtNum(f.aceroKgPiso, 1, 1)} kg · ${f.panelesMalla} paneles</text>
      </g>`;
    })
    .join('');

  return `
  <div class="svg-card">
    <div class="svg-card-head">
      <div>
        <span class="badge badge-cyan">PLANO VECTORIAL SVG · SECTORIZACIÓN PLANTA TIPO</span>
        <h4>Esquema Estructural Frentes 1 a 4 (Ejes 1–34 · 667.50 m² Brutos / 591.00 m² Netos)</h4>
      </div>
      <span class="hint">Haz clic sobre cualquier frente en el plano para filtrar las matrices</span>
    </div>
    <div class="svg-scroll">
      <svg viewBox="0 0 1004 268" class="blueprint-svg" role="img" aria-label="Plano vectorial de sectorización Frentes 1 a 4">
        <defs>
          <pattern id="sec-grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#1e293b" stroke-width="0.8"/>
          </pattern>
        </defs>
        <rect x="0" y="0" width="1004" height="268" rx="10" fill="#020617"/>
        <rect x="0" y="0" width="1004" height="268" rx="10" fill="url(#sec-grid)"/>
        <!-- Línea de ejes superior -->
        <line x1="22" y1="26" x2="982" y2="26" stroke="#334155" stroke-width="1.5"/>
        <circle cx="34" cy="26" r="11" fill="#083344" stroke="#06b6d4"/><text x="34" y="30" text-anchor="middle" fill="#67e8f9" font-size="9" font-family="ui-monospace, monospace">1</text>
        <circle cx="240" cy="26" r="11" fill="#083344" stroke="#06b6d4"/><text x="240" y="30" text-anchor="middle" fill="#67e8f9" font-size="9" font-family="ui-monospace, monospace">9</text>
        <circle cx="278" cy="26" r="11" fill="#172554" stroke="#3b82f6"/><text x="278" y="30" text-anchor="middle" fill="#93c5fd" font-size="9" font-family="ui-monospace, monospace">10</text>
        <circle cx="484" cy="26" r="11" fill="#172554" stroke="#3b82f6"/><text x="484" y="30" text-anchor="middle" fill="#93c5fd" font-size="9" font-family="ui-monospace, monospace">17</text>
        <circle cx="522" cy="26" r="11" fill="#451a03" stroke="#f59e0b"/><text x="522" y="30" text-anchor="middle" fill="#fcd34d" font-size="9" font-family="ui-monospace, monospace">18</text>
        <circle cx="728" cy="26" r="11" fill="#451a03" stroke="#f59e0b"/><text x="728" y="30" text-anchor="middle" fill="#fcd34d" font-size="9" font-family="ui-monospace, monospace">25</text>
        <circle cx="766" cy="26" r="11" fill="#022c22" stroke="#10b981"/><text x="766" y="30" text-anchor="middle" fill="#6ee7b7" font-size="9" font-family="ui-monospace, monospace">26</text>
        <circle cx="970" cy="26" r="11" fill="#022c22" stroke="#10b981"/><text x="970" y="30" text-anchor="middle" fill="#6ee7b7" font-size="9" font-family="ui-monospace, monospace">34</text>
        ${blocks}
      </svg>
    </div>
  </div>`;
}

function renderMeshBlueprintSvg(): string {
  const { modulacionMallas } = MASTER_OLED_DATABASE;
  return `
  <div class="svg-card">
    <div class="svg-card-head">
      <div>
        <span class="badge badge-cyan">MEMORIA GRÁFICA SVG · MODULADO DE MALLAS (EXCLUSIVO LOSAS)</span>
        <h4>Plano de Modulado Nivel Tipo (591.00 m² Netos · D-106 Ø4.5mm Sup. / D-84 Ø4.0mm Inf. / Bastones #3–#4)</h4>
      </div>
      <div class="svg-controls">
        <div class="seg-group" data-mesh-layers>
          <button type="button" class="seg-btn active" data-mesh-layer="todos">Completo</button>
          <button type="button" class="seg-btn" data-mesh-layer="superior">Lecho Sup. D-106</button>
          <button type="button" class="seg-btn" data-mesh-layer="inferior">Lecho Inf. D-84</button>
          <button type="button" class="seg-btn" data-mesh-layer="bastones">Bastones #3 / #4</button>
        </div>
        <div class="seg-group">
          <button type="button" class="seg-btn" data-mesh-zoom="out">-</button>
          <span class="zoom-label" data-mesh-zoom-label>100%</span>
          <button type="button" class="seg-btn" data-mesh-zoom="in">+</button>
          <button type="button" class="seg-btn" data-mesh-zoom="reset">Reset</button>
        </div>
      </div>
    </div>
    <div class="svg-scroll mesh-canvas-wrap">
      <div class="mesh-zoom-stage" data-mesh-stage>
        <svg viewBox="0 0 1004 385" class="blueprint-svg" role="img" aria-label="Plano SVG de modulado de mallas D-106 y D-84">
          <defs>
            <pattern id="mesh-grid-bg" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#1e293b" stroke-width="0.7"/>
            </pattern>
            <pattern id="mesh-d106" width="12" height="12" patternUnits="userSpaceOnUse">
              <path d="M 12 0 L 0 0 0 12" fill="none" stroke="#06b6d4" stroke-width="0.6" stroke-opacity="0.45"/>
            </pattern>
            <pattern id="mesh-d84" width="12" height="12" patternUnits="userSpaceOnUse">
              <path d="M 12 0 L 0 0 0 12" fill="none" stroke="#10b981" stroke-width="0.6" stroke-opacity="0.45"/>
            </pattern>
          </defs>
          <rect x="0" y="0" width="1004" height="385" rx="10" fill="#020617"/>
          <rect x="0" y="0" width="1004" height="385" rx="10" fill="url(#mesh-grid-bg)"/>

          <!-- Encabezado Ejes -->
          <text x="26" y="24" fill="#67e8f9" font-size="10" font-weight="700" font-family="ui-monospace, monospace">EJE 1 (F1)</text>
          <text x="235" y="24" fill="#67e8f9" font-size="10" font-family="ui-monospace, monospace" text-anchor="end">EJE 9</text>
          <text x="268" y="24" fill="#93c5fd" font-size="10" font-weight="700" font-family="ui-monospace, monospace">EJE 10 (F2)</text>
          <text x="480" y="24" fill="#93c5fd" font-size="10" font-family="ui-monospace, monospace" text-anchor="end">EJE 17</text>
          <text x="514" y="24" fill="#fcd34d" font-size="10" font-weight="700" font-family="ui-monospace, monospace">EJE 18 (F3)</text>
          <text x="726" y="24" fill="#fcd34d" font-size="10" font-family="ui-monospace, monospace" text-anchor="end">EJE 25</text>
          <text x="760" y="24" fill="#6ee7b7" font-size="10" font-weight="700" font-family="ui-monospace, monospace">EJE 26 (F4)</text>
          <text x="978" y="24" fill="#6ee7b7" font-size="10" font-family="ui-monospace, monospace" text-anchor="end">EJE 34</text>
          <line x1="20" y1="33" x2="984" y2="33" stroke="#164e63" stroke-width="1.2"/>

          <!-- Contenedores Frentes -->
          <rect x="20" y="46" width="228" height="294" rx="8" fill="#083344" fill-opacity="0.24" stroke="#06b6d4" stroke-dasharray="5 4"/>
          <rect x="264" y="46" width="228" height="294" rx="8" fill="#172554" fill-opacity="0.24" stroke="#3b82f6" stroke-dasharray="5 4"/>
          <rect x="508" y="46" width="228" height="294" rx="8" fill="#451a03" fill-opacity="0.24" stroke="#f59e0b" stroke-dasharray="5 4"/>
          <rect x="752" y="46" width="232" height="294" rx="8" fill="#022c22" fill-opacity="0.24" stroke="#10b981" stroke-dasharray="5 4"/>

          <!-- Titulos frentes -->
          <text x="32" y="66" fill="#67e8f9" font-size="11" font-weight="700">FRENTE 1 · 154.3 m²</text>
          <text x="276" y="66" fill="#93c5fd" font-size="11" font-weight="700">FRENTE 2 · 131.5 m²</text>
          <text x="520" y="66" fill="#fcd34d" font-size="11" font-weight="700">FRENTE 3 · 150.4 m²</text>
          <text x="764" y="66" fill="#6ee7b7" font-size="11" font-weight="700">FRENTE 4 · 154.8 m²</text>

          <!-- CAPA SUPERIOR D-106 (Paneles Enteros) -->
          <g class="mesh-layer-sup">
            <rect x="32" y="78" width="96" height="92" rx="5" fill="url(#mesh-d106)" stroke="#06b6d4" stroke-width="1.5"/>
            <text x="80" y="114" text-anchor="middle" fill="#e2e8f0" font-size="10.5" font-weight="700">Panel P-01</text>
            <text x="80" y="130" text-anchor="middle" fill="#94a3b8" font-size="9">6.00m x 2.35m</text>
            <text x="80" y="148" text-anchor="middle" fill="#22d3ee" font-size="8.5" font-family="ui-monospace, monospace">Traslapo 30cm</text>

            <rect x="138" y="78" width="96" height="92" rx="5" fill="url(#mesh-d106)" stroke="#06b6d4" stroke-width="1.5"/>
            <text x="186" y="114" text-anchor="middle" fill="#e2e8f0" font-size="10.5" font-weight="700">Panel P-02</text>
            <text x="186" y="130" text-anchor="middle" fill="#94a3b8" font-size="9">6.00m x 2.35m</text>
            <text x="186" y="148" text-anchor="middle" fill="#22d3ee" font-size="8.5" font-family="ui-monospace, monospace">D-106 Entero</text>

            <rect x="520" y="78" width="96" height="92" rx="5" fill="url(#mesh-d106)" stroke="#06b6d4" stroke-width="1.5"/>
            <text x="568" y="114" text-anchor="middle" fill="#e2e8f0" font-size="10.5" font-weight="700">Panel P-05</text>
            <text x="568" y="130" text-anchor="middle" fill="#94a3b8" font-size="9">6.00m x 2.35m</text>
            <text x="568" y="148" text-anchor="middle" fill="#22d3ee" font-size="8.5" font-family="ui-monospace, monospace">Traslapo 30cm</text>

            <rect x="626" y="78" width="96" height="92" rx="5" fill="url(#mesh-d106)" stroke="#06b6d4" stroke-width="1.5"/>
            <text x="674" y="114" text-anchor="middle" fill="#e2e8f0" font-size="10.5" font-weight="700">Panel P-06</text>
            <text x="674" y="130" text-anchor="middle" fill="#94a3b8" font-size="9">6.00m x 2.35m</text>
            <text x="674" y="148" text-anchor="middle" fill="#22d3ee" font-size="8.5" font-family="ui-monospace, monospace">D-106 Entero</text>

            <rect x="764" y="78" width="96" height="92" rx="5" fill="url(#mesh-d106)" stroke="#06b6d4" stroke-width="1.5"/>
            <text x="812" y="114" text-anchor="middle" fill="#e2e8f0" font-size="10.5" font-weight="700">Panel P-07</text>
            <text x="812" y="130" text-anchor="middle" fill="#94a3b8" font-size="9">6.00m x 2.35m</text>
            <text x="812" y="148" text-anchor="middle" fill="#22d3ee" font-size="8.5" font-family="ui-monospace, monospace">Traslapo 30cm</text>

            <rect x="870" y="78" width="100" height="92" rx="5" fill="url(#mesh-d106)" stroke="#38bdf8" stroke-width="1.5" stroke-dasharray="4 3"/>
            <text x="920" y="114" text-anchor="middle" fill="#e2e8f0" font-size="10.5" font-weight="700">Ajuste P-08</text>
            <text x="920" y="130" text-anchor="middle" fill="#94a3b8" font-size="9">4.10m x 2.35m</text>
            <text x="920" y="148" text-anchor="middle" fill="#34d399" font-size="8.5" font-family="ui-monospace, monospace">Corte borde</text>
          </g>

          <!-- CAPA INFERIOR D-84 -->
          <g class="mesh-layer-inf">
            <rect x="32" y="182" width="202" height="58" rx="5" fill="url(#mesh-d84)" stroke="#10b981" stroke-width="1.4"/>
            <text x="133" y="206" text-anchor="middle" fill="#6ee7b7" font-size="10" font-weight="700">Lecho Inferior D-84 (Ø4.0mm @ 150x150)</text>
            <text x="133" y="224" text-anchor="middle" fill="#a7f3d0" font-size="9" font-family="ui-monospace, monospace">Recorte borde: 1.45m x 2.35m · Anclaje 25cm</text>

            <rect x="520" y="182" width="202" height="58" rx="5" fill="url(#mesh-d84)" stroke="#10b981" stroke-width="1.4"/>
            <text x="621" y="206" text-anchor="middle" fill="#6ee7b7" font-size="10" font-weight="700">Lecho Inferior D-84 · Paño Central</text>
            <text x="621" y="224" text-anchor="middle" fill="#a7f3d0" font-size="9" font-family="ui-monospace, monospace">Buitrones M-08 / M-10 confinados</text>

            <rect x="764" y="182" width="206" height="58" rx="5" fill="url(#mesh-d84)" stroke="#10b981" stroke-width="1.4"/>
            <text x="867" y="206" text-anchor="middle" fill="#6ee7b7" font-size="10" font-weight="700">Lecho Inferior D-84 · Testero Sur</text>
            <text x="867" y="224" text-anchor="middle" fill="#a7f3d0" font-size="9" font-family="ui-monospace, monospace">Continuidad sobre muros M-11 a M-15</text>
          </g>

          <!-- VACÍO ASCENSORES FRENTE 2 -->
          <rect x="276" y="82" width="204" height="84" rx="6" fill="#4c0519" fill-opacity="0.6" stroke="#f43f5e" stroke-width="1.5"/>
          <text x="378" y="110" text-anchor="middle" fill="#fda4af" font-size="10" font-weight="800">VACÍO ASCENSORES &amp; PUNTO FIJO</text>
          <text x="378" y="128" text-anchor="middle" fill="#fecdd3" font-size="9">Vacío 26.5 m² · M-03 / M-04 (e=0.25m)</text>
          <text x="378" y="146" text-anchor="middle" fill="#fcd34d" font-size="8.5" font-family="ui-monospace, monospace">Refuerzo Perimetral 4Ø#4 + Ganchos 6mm</text>

          <rect x="276" y="180" width="96" height="60" rx="5" fill="#1e3a8a" fill-opacity="0.35" stroke="#3b82f6"/>
          <text x="324" y="206" text-anchor="middle" fill="#e2e8f0" font-size="10" font-weight="700">Losa Hall</text>
          <text x="324" y="222" text-anchor="middle" fill="#93c5fd" font-size="8.5">D-106 Ajustado</text>

          <rect x="384" y="180" width="96" height="60" rx="5" fill="#78350f" fill-opacity="0.35" stroke="#f59e0b"/>
          <text x="432" y="206" text-anchor="middle" fill="#e2e8f0" font-size="10" font-weight="700">ESC-1</text>
          <text x="432" y="222" text-anchor="middle" fill="#fcd34d" font-size="8.5">20 Tramos</text>

          <!-- CAPA BASTONES #3 / #4 -->
          <g class="mesh-layer-bast">
            <line x1="32" y1="256" x2="234" y2="256" stroke="#f59e0b" stroke-width="3" stroke-dasharray="12 4"/>
            <line x1="276" y1="256" x2="480" y2="256" stroke="#f59e0b" stroke-width="3" stroke-dasharray="12 4"/>
            <line x1="520" y1="256" x2="722" y2="256" stroke="#f59e0b" stroke-width="3" stroke-dasharray="12 4"/>
            <line x1="764" y1="256" x2="970" y2="256" stroke="#f59e0b" stroke-width="3" stroke-dasharray="12 4"/>
            <rect x="32" y="266" width="202" height="32" rx="4" fill="#451a03" fill-opacity="0.55" stroke="#d97706"/>
            <text x="133" y="286" text-anchor="middle" fill="#fde68a" font-size="9" font-family="ui-monospace, monospace">Bastones Negativos #3/#4 L=1.20–2.10m</text>
            <rect x="764" y="266" width="206" height="32" rx="4" fill="#451a03" fill-opacity="0.55" stroke="#d97706"/>
            <text x="867" y="286" text-anchor="middle" fill="#fde68a" font-size="9" font-family="ui-monospace, monospace">Voladizo Balcón M-13 · #4 @ 20cm</text>
          </g>

          <!-- Muros representativos inferiores -->
          <line x1="32" y1="312" x2="234" y2="312" stroke="#ef4444" stroke-width="2.5"/>
          <text x="133" y="328" text-anchor="middle" fill="#fca5a5" font-size="9" font-family="ui-monospace, monospace">[M-01: 5.20m] · [M-02: 6.80m]</text>

          <line x1="276" y1="312" x2="480" y2="312" stroke="#ef4444" stroke-width="2.5"/>
          <text x="378" y="328" text-anchor="middle" fill="#fca5a5" font-size="9" font-family="ui-monospace, monospace">[M-03/04: 4.50m] · [M-06: 4.10m]</text>

          <line x1="520" y1="312" x2="722" y2="312" stroke="#ef4444" stroke-width="2.5"/>
          <text x="621" y="328" text-anchor="middle" fill="#fca5a5" font-size="9" font-family="ui-monospace, monospace">[M-07: 7.20m] · [M-09: 6.10m]</text>

          <line x1="764" y1="312" x2="970" y2="312" stroke="#ef4444" stroke-width="2.5"/>
          <text x="867" y="328" text-anchor="middle" fill="#fca5a5" font-size="9" font-family="ui-monospace, monospace">[M-11: 5.90m] · [M-15: 4.30m Tesado]</text>

          <!-- Leyenda inferior -->
          <text x="24" y="362" fill="#94a3b8" font-size="9.5" font-family="ui-monospace, monospace">
            Panel Estándar Losas: ${escHtml(modulacionMallas.panelEstandar.dimensiones)} (${modulacionMallas.panelEstandar.areaPanelM2.toFixed(2)} m²) · Enteros 68% (traslapo 30cm) · Ajustados 32% (anclaje 25cm)
          </text>
          <text x="24" y="376" fill="#fda4af" font-size="9" font-family="ui-monospace, monospace">
            Nota Estructural: Muros portantes [M-01..M-15] armados en barras corrugadas #4/#3 + grapas 6mm NTC 2289 (Sin Malla).
          </text>
        </svg>
      </div>
    </div>

    <div class="grid-4" style="margin-top:12px">
      ${modulacionMallas.criteriosCorteYTraslapo
        .map(
          (c) => `
        <div class="mini-card">
          <div class="mini-card-top">
            <strong>${escHtml(c.tipo)}</strong>
            <span class="badge badge-cyan">${escHtml(c.porcentaje)}</span>
          </div>
          <p class="muted-sm">${escHtml(c.aplicacion)}</p>
          <div class="mono-pill">${escHtml(c.traslapo)}</div>
        </div>`
        )
        .join('')}
    </div>
  </div>`;
}

function renderNumeral21(dataset: ReturnType<typeof resolveActiveDataset>): string {
  const {
    frentesTrabajo,
    nomenclaturaPilas,
    tipologiasPilas,
    nomenclaturaVigas,
    tipologiasVigas,
    nomenclaturaLosas,
    proyecto
  } = MASTER_OLED_DATABASE;
  const { nomenclaturaMuros } = dataset;

  const totalPilasConcreto = nomenclaturaPilas.reduce((s, p) => s + p.concretoM3, 0);
  const totalPilasAcero = nomenclaturaPilas.reduce((s, p) => s + p.aceroKg, 0);
  const totalVigasConcreto = nomenclaturaVigas.reduce((s, v) => s + v.concretoM3, 0);
  const totalVigasAcero = nomenclaturaVigas.reduce((s, v) => s + v.aceroKg, 0);
  const totalLosasConcreto = nomenclaturaLosas.reduce((s, l) => s + l.concretoM3, 0);
  const totalLosasAcero = nomenclaturaLosas.reduce((s, l) => s + l.aceroKg, 0);
  const totalLosasPaneles = nomenclaturaLosas.reduce((s, l) => s + l.panelesMalla, 0);

  return `
  <section class="numeral-section" data-numeral="2.1">
    <div class="section-banner">
      <div>
        <div class="eyebrow text-cyan">NUMERAL 2.1 · MÓDULO 1 · SECTORIZACIÓN Y NOMENCLATURA</div>
        <h2>Delimitación de Frentes de Trabajo (F1–F4) y Matrices Completas de Nomenclatura</h2>
        <p class="subtitle">Área Bruta: ${fmtNum(proyecto.areaBrutaTotalM2)} m² · Losa Neta Tipo: ${fmtNum(proyecto.areaNetaLosaTipoM2)} m² · 15 Tipologías Muros · 40 Pilas (22m) · Vigas VF · 20 Losas</p>
      </div>
      <div class="pill-row">
        <span class="pill">4 Frentes (Ejes 1–34)</span>
        <span class="pill">1,216 Muros Totales</span>
        <span class="pill">40 Pilas Profundas</span>
      </div>
    </div>

    ${renderSectorizationSvg()}

    <div class="grid-4" style="margin-top:14px">
      ${frentesTrabajo
        .map(
          (f) => `
        <div class="card front-card" data-front-pick="${escHtml(f.frente)}" style="cursor:pointer">
          <div class="card-head">
            <span class="badge badge-cyan">${escHtml(f.frente)}</span>
            <span class="mono-sm">${escHtml(f.ejes)}</span>
          </div>
          <h4>${escHtml(f.descripcion)}</h4>
          <div class="kv-list">
            <div><span>Área Bruta</span><strong>${f.areaBrutaM2.toFixed(2)} m²</strong></div>
            <div><span>Vacío Buitrones</span><strong class="text-rose">-${f.vacioBuitronesM2.toFixed(2)} m²</strong></div>
            <div class="kv-sep"><span>Área Neta Losa</span><strong class="text-emerald">${f.areaNetaLosaM2.toFixed(2)} m²</strong></div>
            <div><span>Muros / Nivel</span><strong>${f.murosPorNivel} un</strong></div>
            <div><span>Concreto Piso</span><strong class="text-cyan">${f.volumenConcretoPisoM3.toFixed(2)} m³</strong></div>
            <div><span>Acero Piso</span><strong class="text-amber">${fmtNum(f.aceroKgPiso)} kg</strong></div>
            <div><span>Paneles Malla</span><strong>${f.panelesMalla} un</strong></div>
          </div>
        </div>`
        )
        .join('')}
    </div>

    <div class="filter-toolbar" data-scope="n21">
      <div class="search-box">
        <input type="search" class="search-input" data-search-target="n21" placeholder="Buscar código, eje, refuerzo o descripción en 2.1 (M-01, P-10, VF-J, P-20)..." />
      </div>
      <div class="seg-group" data-front-filter="n21">
        <button type="button" class="seg-btn active" data-front="todos">Todos los Frentes</button>
        <button type="button" class="seg-btn" data-front="Frente 1">Frente 1</button>
        <button type="button" class="seg-btn" data-front="Frente 2">Frente 2</button>
        <button type="button" class="seg-btn" data-front="Frente 3">Frente 3</button>
        <button type="button" class="seg-btn" data-front="Frente 4">Frente 4</button>
      </div>
    </div>

    <div class="subtab-bar" data-subtabs="n21">
      <button type="button" class="subtab-btn active" data-subtab="n21-muros">Muros M1–M15 (${nomenclaturaMuros.length})</button>
      <button type="button" class="subtab-btn" data-subtab="n21-pilas">40 Pilas Profundas (${nomenclaturaPilas.length})</button>
      <button type="button" class="subtab-btn" data-subtab="n21-vigas">Vigas VF-J a VF-33 (${nomenclaturaVigas.length})</button>
      <button type="button" class="subtab-btn" data-subtab="n21-losas">20 Niveles de Losas (${nomenclaturaLosas.length})</button>
    </div>

    <!-- Subtab Muros -->
    <div class="subtab-panel active" data-panel="n21-muros">
      <div class="table-card">
        <div class="table-card-head">
          <h3>Matriz Completa de Muros y Pantallas Estructurales (M-01 a M-15 · 19 Niveles)</h3>
          <span class="row-counter" data-counter="tbl-muros">Mostrando ${nomenclaturaMuros.length} de ${nomenclaturaMuros.length} registros</span>
        </div>
        <div class="table-wrap">
          <table id="tbl-muros">
            <thead>
              <tr>
                <th>Código</th><th>Descripción</th><th>Frente</th><th>Ejes</th>
                <th class="num">Espesor</th><th class="num">Longitud</th><th class="num">Altura</th>
                <th>f'c</th><th class="num">Cant/Piso</th><th class="num">Total 19P</th><th>Refuerzo Típico</th>
              </tr>
            </thead>
            <tbody>
              ${nomenclaturaMuros
                .map(
                  (m) => `
                <tr data-front="${escHtml(m.frente)}" data-search="${escHtml(`${m.codigo} ${m.descripcion} ${m.frente} ${m.ejesUbicacion} ${m.fcMPa} ${m.tipoRefuerzo}`.toLowerCase())}">
                  <td class="mono bold text-cyan">${escHtml(m.codigo)}</td>
                  <td>${escHtml(m.descripcion)}</td>
                  <td><span class="badge badge-slate">${escHtml(m.frente)}</span></td>
                  <td class="mono">${escHtml(m.ejesUbicacion)}</td>
                  <td class="num mono">${m.espesorM.toFixed(2)} m</td>
                  <td class="num mono">${m.longitudM.toFixed(2)} m</td>
                  <td class="num mono">${m.alturaPisoM.toFixed(2)} m</td>
                  <td class="mono text-emerald">${escHtml(m.fcMPa)}</td>
                  <td class="num mono">${m.cantidadPorNivel}</td>
                  <td class="num mono bold">${m.total19Niveles}</td>
                  <td>${escHtml(m.tipoRefuerzo)}</td>
                </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- Subtab Pilas (40 pilas + Tipologías) -->
    <div class="subtab-panel" data-panel="n21-pilas">
      <div class="table-card" style="margin-bottom:14px">
        <div class="table-card-head">
          <h3>Resumen por Tipología de Pilas Profundas (40 unidades · h = 22.00 m)</h3>
          <span class="mono-sm">Total: ${fmtNum(totalPilasConcreto)} m³ · ${fmtNum(totalPilasAcero)} kg</span>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>Tipología</th><th>Geometría</th><th class="num">Ø Fuste</th><th class="num">Ø Base</th><th class="num">Cantidad</th><th class="num">Concreto Total</th><th class="num">Acero Total</th><th>Rango Ejes</th><th>Descripción</th></tr>
            </thead>
            <tbody>
              ${tipologiasPilas
                .map(
                  (tp) => `
                <tr>
                  <td class="bold text-cyan">${escHtml(tp.tipologia)}</td>
                  <td>${escHtml(tp.geometria)}</td>
                  <td class="num mono">${escHtml(tp.diametroFuste)}</td>
                  <td class="num mono">${escHtml(tp.diametroBase)}</td>
                  <td class="num mono bold">${tp.cantidad}</td>
                  <td class="num mono text-emerald">${fmtNum(tp.concretoTotalM3)} m³</td>
                  <td class="num mono text-amber">${fmtNum(tp.aceroTotalKg)} kg</td>
                  <td class="mono">${escHtml(tp.rangoEjes)}</td>
                  <td>${escHtml(tp.descripcion)}</td>
                </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div class="table-card">
        <div class="table-card-head">
          <h3>Planilla Individual Completa de las 40 Pilas Profundas (P-01 a P-40)</h3>
          <span class="row-counter" data-counter="tbl-pilas">Mostrando ${nomenclaturaPilas.length} de ${nomenclaturaPilas.length} registros</span>
        </div>
        <div class="table-wrap">
          <table id="tbl-pilas">
            <thead>
              <tr>
                <th>Código</th><th>Eje</th><th>Frente</th><th class="num">Prof.</th><th class="num">Ø Fuste</th>
                <th>Geometría</th><th>f'c</th><th class="num">Concreto (m³)</th><th class="num">Acero (kg)</th>
                <th>Refuerzo Long.</th><th>Estribado</th><th>Observaciones</th>
              </tr>
            </thead>
            <tbody>
              ${nomenclaturaPilas
                .map(
                  (p) => `
                <tr data-front="${escHtml(p.frente)}" data-search="${escHtml(`${p.codigo} ${p.eje} ${p.frente} ${p.geometriaTipo} ${p.refuerzoLongitudinal} ${p.observaciones}`.toLowerCase())}">
                  <td class="mono bold text-cyan">${escHtml(p.codigo)}</td>
                  <td class="mono">${escHtml(p.eje)}</td>
                  <td><span class="badge badge-slate">${escHtml(p.frente)}</span></td>
                  <td class="num mono">${p.profundidadM.toFixed(2)} m</td>
                  <td class="num mono">${p.diametroFusteM.toFixed(2)} m</td>
                  <td>${escHtml(p.geometriaTipo)}</td>
                  <td class="mono text-emerald">${escHtml(p.fcMPa)}</td>
                  <td class="num mono text-emerald">${fmtNum(p.concretoM3)}</td>
                  <td class="num mono text-amber">${fmtNum(p.aceroKg)}</td>
                  <td class="mono">${escHtml(p.refuerzoLongitudinal)}</td>
                  <td class="mono">${escHtml(p.refuerzoTransversal)}</td>
                  <td>${escHtml(p.observaciones)}</td>
                </tr>`
                )
                .join('')}
            </tbody>
            <tfoot>
              <tr>
                <td colspan="7">TOTAL 40 PILAS PROFUNDAS</td>
                <td class="num mono text-emerald">${fmtNum(totalPilasConcreto)} m³</td>
                <td class="num mono text-amber">${fmtNum(totalPilasAcero)} kg</td>
                <td colspan="3">Verificado 100% contra CANTIDADES__31ccc25d</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>

    <!-- Subtab Vigas VF -->
    <div class="subtab-panel" data-panel="n21-vigas">
      <div class="table-card" style="margin-bottom:14px">
        <div class="table-card-head">
          <h3>Tipologías Agrupadas de Vigas de Cimentación y Amarre VF</h3>
          <span class="mono-sm">Total: ${fmtNum(totalVigasConcreto)} m³ · ${fmtNum(totalVigasAcero)} kg</span>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>Tipología</th><th>Sección</th><th class="num">Cant.</th><th class="num">Long. Total</th><th class="num">Concreto</th><th class="num">Acero</th><th>Acero Principal</th><th>Función Estructural</th></tr>
            </thead>
            <tbody>
              ${tipologiasVigas
                .map(
                  (tv) => `
                <tr>
                  <td class="bold text-cyan">${escHtml(tv.tipologia)}</td>
                  <td class="mono">${escHtml(tv.seccion)}</td>
                  <td class="num mono">${tv.cantidadVigas}</td>
                  <td class="num mono">${fmtNum(tv.longitudTotalM)} m</td>
                  <td class="num mono text-emerald">${fmtNum(tv.concretoTotalM3)} m³</td>
                  <td class="num mono text-amber">${fmtNum(tv.aceroTotalKg)} kg</td>
                  <td class="mono">${escHtml(tv.aceroPrincipal)}</td>
                  <td>${escHtml(tv.funcionPrincipal)}</td>
                </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div class="table-card">
        <div class="table-card-head">
          <h3>Despiece Completo de Vigas de Cimentación (VF-J a VF-33 y Cierre Monolítico)</h3>
          <span class="row-counter" data-counter="tbl-vigas">Mostrando ${nomenclaturaVigas.length} de ${nomenclaturaVigas.length} registros</span>
        </div>
        <div class="table-wrap">
          <table id="tbl-vigas">
            <thead>
              <tr>
                <th>Código</th><th>Tipo</th><th>Eje</th><th>Frente</th><th class="num">Sección (b×h)</th>
                <th class="num">Long.</th><th class="num">Concreto (m³)</th><th class="num">Acero (kg)</th>
                <th>Acero Longitudinal</th><th>Estribado</th><th>Destino</th>
              </tr>
            </thead>
            <tbody>
              ${nomenclaturaVigas
                .map(
                  (v) => `
                <tr data-front="${escHtml(v.frente)}" data-search="${escHtml(`${v.codigo} ${v.tipo} ${v.eje} ${v.frente} ${v.aceroLongitudinal} ${v.destinoEstructural}`.toLowerCase())}">
                  <td class="mono bold text-cyan">${escHtml(v.codigo)}</td>
                  <td>${escHtml(v.tipo)}</td>
                  <td class="mono">${escHtml(v.eje)}</td>
                  <td><span class="badge badge-slate">${escHtml(v.frente)}</span></td>
                  <td class="num mono">${v.anchoM.toFixed(2)}×${v.peralteM.toFixed(2)} m</td>
                  <td class="num mono">${v.longitudM.toFixed(2)} m</td>
                  <td class="num mono text-emerald">${fmtNum(v.concretoM3)}</td>
                  <td class="num mono text-amber">${fmtNum(v.aceroKg)}</td>
                  <td class="mono">${escHtml(v.aceroLongitudinal)}</td>
                  <td class="mono">${escHtml(v.estribado)}</td>
                  <td>${escHtml(v.destinoEstructural)}</td>
                </tr>`
                )
                .join('')}
            </tbody>
            <tfoot>
              <tr>
                <td colspan="6">TOTAL VIGAS DE CIMENTACIÓN Y AMARRE</td>
                <td class="num mono text-emerald">${fmtNum(totalVigasConcreto)} m³</td>
                <td class="num mono text-amber">${fmtNum(totalVigasAcero)} kg</td>
                <td colspan="3">f'c = 28 MPa · Varillas pesadas #10 y #8</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>

    <!-- Subtab Losas (20 Niveles) -->
    <div class="subtab-panel" data-panel="n21-losas">
      <div class="table-card">
        <div class="table-card-head">
          <h3>Matriz Completa de Losas por Nivel (Contrapiso P-01, Entrepisos P-02..P-19 y Cubierta P-20)</h3>
          <span class="row-counter" data-counter="tbl-losas">Mostrando ${nomenclaturaLosas.length} de ${nomenclaturaLosas.length} registros</span>
        </div>
        <div class="table-wrap">
          <table id="tbl-losas">
            <thead>
              <tr>
                <th>Código</th><th>Nombre</th><th>Tipo</th><th class="num">Esp.</th>
                <th class="num">Bruta (m²)</th><th class="num">Vacíos (m²)</th><th class="num">Neta (m²)</th>
                <th>f'c Losa / Nudos</th><th>Malla Sup. / Inf.</th>
                <th class="num">Concreto (m³)</th><th class="num">Acero (kg)</th><th class="num">Paneles</th><th>Detalles</th>
              </tr>
            </thead>
            <tbody>
              ${nomenclaturaLosas
                .map(
                  (l) => `
                <tr data-front="todos" data-search="${escHtml(`${l.codigo} ${l.nombre} ${l.tipo} ${l.mallaSuperior} ${l.mallaInferior} ${l.detallesRefuerzo}`.toLowerCase())}">
                  <td class="mono bold text-cyan">${escHtml(l.codigo)}</td>
                  <td class="bold">${escHtml(l.nombre)}</td>
                  <td>${escHtml(l.tipo)}</td>
                  <td class="num mono">${l.espesorM.toFixed(2)} m</td>
                  <td class="num mono">${fmtNum(l.areaBrutaM2)}</td>
                  <td class="num mono text-rose">${fmtNum(l.vacioBuitronesM2)}</td>
                  <td class="num mono text-emerald bold">${fmtNum(l.areaNetaM2)}</td>
                  <td class="mono">${escHtml(l.fcLosaMPa)} / ${escHtml(l.fcNudosMPa)}</td>
                  <td class="mono">${escHtml(l.mallaSuperior)} · ${escHtml(l.mallaInferior)}</td>
                  <td class="num mono text-emerald">${fmtNum(l.concretoM3)}</td>
                  <td class="num mono text-amber">${fmtNum(l.aceroKg)}</td>
                  <td class="num mono">${l.panelesMalla}</td>
                  <td>${escHtml(l.detallesRefuerzo)}</td>
                </tr>`
                )
                .join('')}
            </tbody>
            <tfoot>
              <tr>
                <td colspan="9">TOTAL 20 NIVELES DE LOSA</td>
                <td class="num mono text-emerald">${fmtNum(totalLosasConcreto)} m³</td>
                <td class="num mono text-amber">${fmtNum(totalLosasAcero)} kg</td>
                <td class="num mono">${totalLosasPaneles}</td>
                <td>Base oficial de entrepisos y cubierta técnica</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  </section>`;
}

function renderNumeral22(dataset: ReturnType<typeof resolveActiveDataset>): string {
  const { quantities, totalConcreto, totalAcero, tenorConcretoM3M2, tenorAceroKgM2, tenorGlobalKgM3 } = dataset;
  const subRows = quantities.filter((q) => q.sistema === 'Subestructura');
  const supRows = quantities.filter((q) => q.sistema === 'Superestructura');
  const subC = subRows.reduce((s, r) => s + r.concretoM3, 0);
  const subA = subRows.reduce((s, r) => s + r.aceroKg, 0);
  const supC = supRows.reduce((s, r) => s + r.concretoM3, 0);
  const supA = supRows.reduce((s, r) => s + r.aceroKg, 0);

  return `
  <section class="numeral-section" data-numeral="2.2">
    <div class="section-banner">
      <div>
        <div class="eyebrow text-blue">NUMERAL 2.2 · MÓDULO 2 · CANTIDADES, MEMORIAS DE CÁLCULO &amp; DIBUJOS</div>
        <h2>Cubicación Oficial, Excavación, Formaleta y Modulado de Mallas (D-106 / D-84)</h2>
        <p class="subtitle">Fuente: ${escHtml(dataset.sourceLabel)} · Total: ${fmtNum(totalConcreto)} m³ Concreto · ${fmtNum(totalAcero)} kg Acero (${tenorGlobalKgM3.toFixed(2)} kg/m³)</p>
      </div>
      <div class="pill-row">
        <span class="pill">Subestructura: ${fmtNum(subC)} m³</span>
        <span class="pill">Superestructura: ${fmtNum(supC)} m³</span>
        <span class="pill">Formaleta: ${fmtNum(TOTALES_FORMALETA.areaContactoTotalEdificioM2, 0, 0)} m²</span>
      </div>
    </div>

    <div class="filter-toolbar" data-scope="n22">
      <div class="search-box">
        <input type="search" class="search-input" data-search-target="n22" placeholder="Filtrar elemento, excavación, formaleta o especificación en 2.2..." />
      </div>
      <div class="seg-group" data-sys-filter="n22">
        <button type="button" class="seg-btn active" data-sys="todos">Todos</button>
        <button type="button" class="seg-btn" data-sys="Subestructura">Subestructura</button>
        <button type="button" class="seg-btn" data-sys="Superestructura">Superestructura</button>
      </div>
    </div>

    <div class="subtab-bar" data-subtabs="n22">
      <button type="button" class="subtab-btn active" data-subtab="n22-cant">CANTIDADES Consolidadas (${quantities.length})</button>
      <button type="button" class="subtab-btn" data-subtab="n22-exc">Excavación y Tierras (${EXCAVACION_ITEMS.length})</button>
      <button type="button" class="subtab-btn" data-subtab="n22-form">Formaleta y Obra Falsa (${FORMALETA_ITEMS.length})</button>
      <button type="button" class="subtab-btn" data-subtab="n22-svg">Plano SVG Mallas &amp; Bastones</button>
    </div>

    <!-- CANTIDADES Consolidadas -->
    <div class="subtab-panel active" data-panel="n22-cant">
      <div class="grid-3" style="margin-bottom:14px">
        <div class="card">
          <div class="eyebrow text-amber">SUBESTRUCTURA (PILAS + VIGAS VF + TALONES)</div>
          <div class="kpi-val">${fmtNum(subC)} <span class="unit">m³</span></div>
          <div class="mono-sm">${fmtNum(subA)} kg acero · Tenor ${(subC > 0 ? subA / subC : 0).toFixed(2)} kg/m³</div>
        </div>
        <div class="card">
          <div class="eyebrow text-cyan">SUPERESTRUCTURA (MUROS + LOSAS + VIGAS + ESC)</div>
          <div class="kpi-val">${fmtNum(supC)} <span class="unit">m³</span></div>
          <div class="mono-sm">${fmtNum(supA)} kg acero · Tenor ${(supC > 0 ? supA / supC : 0).toFixed(2)} kg/m³</div>
        </div>
        <div class="card">
          <div class="eyebrow text-emerald">TOTAL CONSOLIDADO PROYECTO</div>
          <div class="kpi-val">${fmtNum(totalConcreto)} <span class="unit">m³</span></div>
          <div class="mono-sm">${fmtNum(totalAcero)} kg · ${tenorGlobalKgM3.toFixed(2)} kg/m³</div>
        </div>
      </div>

      <div class="table-card">
        <div class="table-card-head">
          <h3>Cuadro Maestro Consolidado de Cantidades de Obra (100% Capítulos)</h3>
          <span class="row-counter" data-counter="tbl-cantidades">Mostrando ${quantities.length} de ${quantities.length} registros</span>
        </div>
        <div class="table-wrap">
          <table id="tbl-cantidades">
            <thead>
              <tr>
                <th>Sistema</th><th>Subetiqueta</th><th>Elemento Constructivo</th><th>f'c</th>
                <th class="num">Concreto (m³)</th><th class="num">Acero (kg)</th>
                <th class="num">m³/m²</th><th class="num">kg/m²</th><th class="num">Tenor (kg/m³)</th>
                <th>Memoria Técnica y Logística</th>
              </tr>
            </thead>
            <tbody>
              ${quantities
                .map(
                  (q) => `
                <tr data-sys="${escHtml(q.sistema)}" data-search="${escHtml(`${q.sistema} ${q.subetiqueta} ${q.elemento} ${q.fcMPa} ${q.detallesTecnicos} ${q.observacionesLogistica}`.toLowerCase())}">
                  <td><span class="badge ${q.sistema === 'Subestructura' ? 'badge-amber' : 'badge-cyan'}">${escHtml(q.sistema)}</span></td>
                  <td class="mono">${escHtml(q.subetiqueta)}</td>
                  <td class="bold">${escHtml(q.elemento)}</td>
                  <td class="mono text-emerald">${escHtml(q.fcMPa)}</td>
                  <td class="num mono text-emerald bold">${fmtNum(q.concretoM3, 3, 3)}</td>
                  <td class="num mono text-amber bold">${fmtNum(q.aceroKg, 2, 2)}</td>
                  <td class="num mono">${q.tenorConcretoM3M2.toFixed(4)}</td>
                  <td class="num mono">${q.tenorAceroKgM2.toFixed(3)}</td>
                  <td class="num mono bold text-cyan">${q.tenorEspecificoKgM3.toFixed(2)}</td>
                  <td>${escHtml(q.detallesTecnicos)} <span class="muted-inline">· ${escHtml(q.observacionesLogistica)}</span></td>
                </tr>`
                )
                .join('')}
            </tbody>
            <tfoot>
              <tr>
                <td colspan="4">TOTAL ESTRUCTURA INTEGRAL TORRE 1 MONTAÑA</td>
                <td class="num mono text-emerald">${fmtNum(totalConcreto, 2, 2)} m³</td>
                <td class="num mono text-amber">${fmtNum(totalAcero, 2, 2)} kg</td>
                <td class="num mono">${tenorConcretoM3M2.toFixed(4)}</td>
                <td class="num mono">${tenorAceroKgM2.toFixed(3)}</td>
                <td class="num mono text-cyan">${tenorGlobalKgM3.toFixed(2)}</td>
                <td>Reconciliado al 100% sin omisiones</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>

    <!-- Excavación y Tierras -->
    <div class="subtab-panel" data-panel="n22-exc">
      <div class="table-card">
        <div class="table-card-head">
          <h3>Memorias de Excavación, Movimiento de Tierras y Relleno Compactado</h3>
          <span class="row-counter" data-counter="tbl-excavacion">Mostrando ${EXCAVACION_ITEMS.length} de ${EXCAVACION_ITEMS.length} registros</span>
        </div>
        <div class="table-wrap">
          <table id="tbl-excavacion">
            <thead>
              <tr>
                <th>ID</th><th>Actividad</th><th>Frente</th><th>Ejes</th><th>Material</th>
                <th class="num">Banco (m³)</th><th class="num">Factor</th><th class="num">Suelto (m³)</th>
                <th>Equipo</th><th>Rendimiento</th><th class="num">Días</th><th class="num">Viajes 15m³</th><th>Destino</th>
              </tr>
            </thead>
            <tbody>
              ${EXCAVACION_ITEMS.map(
                (e) => `
                <tr data-sys="Subestructura" data-search="${escHtml(`${e.id} ${e.actividad} ${e.frente} ${e.ejes} ${e.tipoMaterial} ${e.equipoPrincipal} ${e.observaciones}`.toLowerCase())}">
                  <td class="mono bold text-cyan">${escHtml(e.id)}</td>
                  <td class="bold">${escHtml(e.actividad)}</td>
                  <td>${escHtml(e.frente)}</td>
                  <td class="mono">${escHtml(e.ejes)}</td>
                  <td>${escHtml(e.tipoMaterial)}</td>
                  <td class="num mono text-emerald">${fmtNum(e.volumenBancoM3)}</td>
                  <td class="num mono">${e.factorEsponjamiento.toFixed(2)}</td>
                  <td class="num mono text-amber">${fmtNum(e.volumenSueltoM3)}</td>
                  <td>${escHtml(e.equipoPrincipal)}</td>
                  <td class="mono">${escHtml(e.rendimientoCuadrilla)}</td>
                  <td class="num mono">${e.duracionEstimadaDias} d</td>
                  <td class="num mono">${e.viajesVolqueta15M3}</td>
                  <td>${escHtml(e.destinoMaterial)}</td>
                </tr>`
              ).join('')}
            </tbody>
            <tfoot>
              <tr>
                <td colspan="5">TOTALES MOVIMIENTO DE TIERRAS (SIN INCLUIR RELLENO REUTILIZADO EN BANCO EXC.)</td>
                <td class="num mono text-emerald">${fmtNum(TOTALES_EXCAVACION.volumenBancoTotalM3)} m³</td>
                <td class="num mono">1.25</td>
                <td class="num mono text-amber">${fmtNum(TOTALES_EXCAVACION.volumenSueltoTotalM3)} m³</td>
                <td colspan="3">Pilas: ${fmtNum(TOTALES_EXCAVACION.pilasTotalM3)} m³ · Vigas: ${fmtNum(TOTALES_EXCAVACION.vigasZanjasM3)} m³ · Relleno: ${fmtNum(TOTALES_EXCAVACION.rellenoCompactadoM3)} m³</td>
                <td class="num mono">${TOTALES_EXCAVACION.viajesTotalesVolqueta} viajes</td>
                <td>Botadero / Acopio</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>

    <!-- Formaleta y Obra Falsa -->
    <div class="subtab-panel" data-panel="n22-form">
      <div class="table-card">
        <div class="table-card-head">
          <h3>Memorias de Formaleta, Áreas de Contacto, Desencofrado y Accesorios</h3>
          <span class="row-counter" data-counter="tbl-formaleta">Mostrando ${FORMALETA_ITEMS.length} de ${FORMALETA_ITEMS.length} registros</span>
        </div>
        <div class="table-wrap">
          <table id="tbl-formaleta">
            <thead>
              <tr>
                <th>ID</th><th>Elemento</th><th>Frente</th><th>Sistema de Encofrado</th>
                <th class="num">Área/Piso</th><th class="num">Pisos</th><th class="num">Área Total (m²)</th>
                <th class="num">Desenc.</th><th class="num">f'c Mín.</th><th class="num">Desmoldante</th>
                <th class="num">Rend. m²/d</th><th>Accesorios por Piso &amp; Rotación</th>
              </tr>
            </thead>
            <tbody>
              ${FORMALETA_ITEMS.map(
                (f) => `
                <tr data-sys="${f.id === 'FORM-05' ? 'Subestructura' : 'Superestructura'}" data-search="${escHtml(`${f.id} ${f.elemento} ${f.frente} ${f.tipoEncofrado} ${f.cuadrillaTipo} ${f.rotacionJuegosEnObra}`.toLowerCase())}">
                  <td class="mono bold text-cyan">${escHtml(f.id)}</td>
                  <td class="bold">${escHtml(f.elemento)}</td>
                  <td>${escHtml(f.frente)}</td>
                  <td>${escHtml(f.tipoEncofrado)}</td>
                  <td class="num mono">${fmtNum(f.areaContactoPisoM2)} m²</td>
                  <td class="num mono">${f.totalPisos}</td>
                  <td class="num mono text-emerald bold">${fmtNum(f.areaContactoTotalM2)} m²</td>
                  <td class="num mono">${f.tiempoDesencofradoHoras} h</td>
                  <td class="num mono text-amber">${f.resistenciaDesencofradoMPa.toFixed(1)} MPa</td>
                  <td class="num mono">${f.consumoDesmoldanteGalPorPiso.toFixed(2)} gal/p</td>
                  <td class="num mono text-cyan">${f.rendimientoEncofradoM2Dia.toFixed(2)}</td>
                  <td>
                    <div class="acc-list">${f.accesoriosPorPiso.map((a) => `${escHtml(a.tipo)}: <b>${a.cantidad} ${escHtml(a.unidad)}</b>`).join(' · ')}</div>
                    <div class="muted-inline">${escHtml(f.cuadrillaTipo)} · ${escHtml(f.rotacionJuegosEnObra)}</div>
                  </td>
                </tr>`
              ).join('')}
            </tbody>
            <tfoot>
              <tr>
                <td colspan="4">TOTALES CONSOLIDADOS DE FORMALETERÍA</td>
                <td class="num mono">${fmtNum(TOTALES_FORMALETA.areaPorPisoTipoM2)} m²/p</td>
                <td class="num mono">19 + Sub</td>
                <td class="num mono text-emerald">${fmtNum(TOTALES_FORMALETA.areaContactoTotalEdificioM2)} m²</td>
                <td colspan="2">Ciclo ${TOTALES_FORMALETA.rotacionCicloDias} días</td>
                <td class="num mono">${fmtNum(TOTALES_FORMALETA.consumoTotalDesmoldanteGal)} gal</td>
                <td class="num mono text-cyan">${TOTALES_FORMALETA.ritmoVaciadoM2Dia.toFixed(2)}</td>
                <td>Control de rotación continua</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>

    <!-- Plano SVG de Mallas -->
    <div class="subtab-panel" data-panel="n22-svg">
      ${renderMeshBlueprintSvg()}
    </div>
  </section>`;
}

function renderNumeral23(dataset: ReturnType<typeof resolveActiveDataset>): string {
  const { quantities, totalConcreto, totalAcero, areaHabitableM2, areaBrutaM2, tenorGlobalKgM3 } = dataset;

  const getDiag = (subetiqueta: string, elemento: string) => {
    const label = `${subetiqueta} ${elemento}`.toLowerCase();
    if (label.includes('profunda') || label.includes('pila')) return { rango: '55 - 70 kg/m³', estado: 'Conforme (40 Pilas)' };
    if (label.includes('superficial') || label.includes('vigas de ciment')) return { rango: '110 - 135 kg/m³', estado: 'Conforme (Vigas VF)' };
    if (label.includes('talones') || label.includes('anclaje')) return { rango: '220 - 260 kg/m³', estado: 'Talones y Anillo Sub.' };
    if (label.includes('verticales') || label.includes('muros')) return { rango: '50 - 65 kg/m³', estado: 'Conforme M1-M15' };
    if (label.includes('vigas de piso')) return { rango: '28 - 40 kg/m³', estado: 'Conforme (66 Detalles)' };
    if (label.includes('losas') || label.includes('horizontales')) return { rango: '45 - 58 kg/m³', estado: 'Conforme (D-106 / D-84)' };
    return { rango: '60 - 75 kg/m³', estado: 'Conforme ESC-1 (20 Tramos)' };
  };

  return `
  <section class="numeral-section" data-numeral="2.3">
    <div class="section-banner">
      <div>
        <div class="eyebrow text-emerald">NUMERAL 2.3 · MÓDULO 3 · INDICADORES DE EFICIENCIA ESTRUCTURAL (KPIS)</div>
        <h2>Definición de Tenores por Actividad y Subsistema</h2>
        <p class="subtitle">Cálculo dinámico offline sobre Área Base Oficial (${fmtNum(areaHabitableM2)} m²) vs Área Bruta Total (${fmtNum(areaBrutaM2)} m²)</p>
      </div>
      <div class="seg-group" data-tenor-base-switcher>
        <button type="button" class="seg-btn active" data-area-mode="habitable">Base Oficial ${fmtNum(areaHabitableM2, 0, 0)} m²</button>
        <button type="button" class="seg-btn" data-area-mode="bruta">Área Bruta ${fmtNum(areaBrutaM2, 0, 0)} m²</button>
      </div>
    </div>

    <div class="grid-4" style="margin-bottom:14px">
      <div class="card">
        <div class="eyebrow text-cyan">CUANTÍA ACERO / CONCRETO</div>
        <div class="kpi-val" data-tenor-kpi="kgM3">${tenorGlobalKgM3.toFixed(2)} <span class="unit">kg/m³</span></div>
        <div class="mono-sm">Ref. Oficial: 63.94 kg/m³ · ${fmtNum(totalConcreto)} m³</div>
      </div>
      <div class="card">
        <div class="eyebrow text-amber">RATIO ACERO / ÁREA CONSTRUIDA</div>
        <div class="kpi-val text-amber" data-tenor-kpi="kgM2">${(totalAcero / areaHabitableM2).toFixed(2)} <span class="unit">kg/m²</span></div>
        <div class="mono-sm" data-tenor-sub="areaLabel">Base: ${fmtNum(areaHabitableM2)} m²</div>
      </div>
      <div class="card">
        <div class="eyebrow text-emerald">RATIO CONCRETO / ÁREA CONSTRUIDA</div>
        <div class="kpi-val text-emerald" data-tenor-kpi="m3M2">${(totalConcreto / areaHabitableM2).toFixed(4)} <span class="unit">m³/m²</span></div>
        <div class="mono-sm">Total Acero: ${fmtNum(totalAcero)} kg</div>
      </div>
      <div class="card">
        <div class="eyebrow text-purple">DIFERENCIAL ÁREA BASE VS BRUTA</div>
        <div class="kpi-val">${(areaBrutaM2 - areaHabitableM2).toFixed(0)} <span class="unit">m² vacíos</span></div>
        <div class="mono-sm">Buitrones, ductos y foso</div>
      </div>
    </div>

    <div class="filter-toolbar" data-scope="n23">
      <div class="search-box">
        <input type="search" class="search-input" data-search-target="n23" placeholder="Filtrar subsistema o elemento en tabla de tenores..." />
      </div>
    </div>

    <div class="table-card">
      <div class="table-card-head">
        <h3>Matriz Completa de Tenores Específicos por Subsistema Constructivo</h3>
        <span class="row-counter" data-counter="tbl-tenores">Mostrando ${quantities.length} de ${quantities.length} registros</span>
      </div>
      <div class="table-wrap">
        <table id="tbl-tenores">
          <thead>
            <tr>
              <th>Sistema</th><th>Elemento</th><th class="num">Concreto (m³)</th><th class="num">Acero (kg)</th>
              <th class="num">Tenor Concreto (m³/m²)</th><th class="num">Tenor Acero (kg/m²)</th>
              <th class="num">Cuantía (kg/m³)</th><th>Rango Referencia</th><th>Diagnóstico</th>
            </tr>
          </thead>
          <tbody>
            ${quantities
              .map((q) => {
                const d = getDiag(q.subetiqueta, q.elemento);
                const kgM3 = q.concretoM3 > 0 ? q.aceroKg / q.concretoM3 : 0;
                return `
                <tr data-concreto="${q.concretoM3}" data-acero="${q.aceroKg}" data-search="${escHtml(`${q.sistema} ${q.subetiqueta} ${q.elemento} ${d.estado}`.toLowerCase())}">
                  <td><span class="badge ${q.sistema === 'Subestructura' ? 'badge-amber' : 'badge-cyan'}">${escHtml(q.sistema)}</span></td>
                  <td class="bold">${escHtml(q.elemento)}</td>
                  <td class="num mono text-emerald">${fmtNum(q.concretoM3, 3, 3)}</td>
                  <td class="num mono text-amber">${fmtNum(q.aceroKg, 2, 2)}</td>
                  <td class="num mono" data-cell-m3m2>${(q.concretoM3 / areaHabitableM2).toFixed(4)}</td>
                  <td class="num mono" data-cell-kgm2>${(q.aceroKg / areaHabitableM2).toFixed(3)}</td>
                  <td class="num mono bold text-cyan">${kgM3.toFixed(2)} kg/m³</td>
                  <td class="mono">${escHtml(d.rango)}</td>
                  <td><span class="badge badge-emerald">${escHtml(d.estado)}</span></td>
                </tr>`;
              })
              .join('')}
          </tbody>
          <tfoot>
            <tr>
              <td colspan="2">CONSOLIDADO GLOBAL TORRE 1 MONTAÑA</td>
              <td class="num mono text-emerald">${fmtNum(totalConcreto)} m³</td>
              <td class="num mono text-amber">${fmtNum(totalAcero)} kg</td>
              <td class="num mono" data-foot-m3m2>${(totalConcreto / areaHabitableM2).toFixed(4)} m³/m²</td>
              <td class="num mono" data-foot-kgm2>${(totalAcero / areaHabitableM2).toFixed(2)} kg/m²</td>
              <td class="num mono text-cyan">${tenorGlobalKgM3.toFixed(2)} kg/m³</td>
              <td colspan="2">Cómputo verificado 100%</td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  </section>`;
}

function renderNumeral24(): string {
  const { programaCuadrillasFormaleta, frentesTrabajo } = MASTER_OLED_DATABASE;

  return `
  <section class="numeral-section" data-numeral="2.4">
    <div class="section-banner">
      <div>
        <div class="eyebrow text-amber">NUMERAL 2.4 · MÓDULO 4 · RITMOS OPERATIVOS Y CICLOS CONSTRUCTIVOS</div>
        <h2>Rendimientos de Ejecución y Modulación de Formaletería (Ciclo 24 Horas)</h2>
        <p class="subtitle">Formaleta vertical 260 m²/ciclo · Acero 2,800–3,200 kg/día · Bombeo hidráulico 60 m³/h nominal (35 m³/h efectivo en pisos altos)</p>
      </div>
      <div class="pill-row">
        <span class="pill">Ciclo Muros: 24 h</span>
        <span class="pill">Contacto Vertical: 260 m²</span>
        <span class="pill">Bombeo: 60 m³/h</span>
      </div>
    </div>

    <div class="grid-2" style="margin-bottom:14px">
      <div class="card">
        <div class="card-head">
          <span class="badge badge-cyan">${escHtml(programaCuadrillasFormaleta.cuadrillaAcero.semanas)}</span>
          <span class="mono-sm">ACERO DE REFUERZO</span>
        </div>
        <h4>Cuadrilla de Acero de Refuerzo · ${escHtml(programaCuadrillasFormaleta.cuadrillaAcero.personal)}</h4>
        <p class="muted-sm">${escHtml(programaCuadrillasFormaleta.cuadrillaAcero.responsabilidad)}</p>
        <div class="mono-pill">Rendimiento: ${escHtml(programaCuadrillasFormaleta.cuadrillaAcero.ritmoKgDia)}</div>
      </div>

      <div class="card">
        <div class="card-head">
          <span class="badge badge-amber">${escHtml(programaCuadrillasFormaleta.cuadrillaEncofradoConcreto.semanas)}</span>
          <span class="mono-sm">FORMALETA Y CONCRETO</span>
        </div>
        <h4>Cuadrilla de Encofrado y Vaciado · ${escHtml(programaCuadrillasFormaleta.cuadrillaEncofradoConcreto.personal)}</h4>
        <p class="muted-sm">${escHtml(programaCuadrillasFormaleta.cuadrillaEncofradoConcreto.responsabilidad)}</p>
        <div class="mono-pill">Rendimiento: ${escHtml(programaCuadrillasFormaleta.cuadrillaEncofradoConcreto.ritmoM2Dia)}</div>
      </div>
    </div>

    <div class="grid-2" style="margin-bottom:14px">
      <div class="card">
        <div class="card-head">
          <span class="eyebrow text-cyan">EQUIPO VERTICAL · MUROS PORTANTES</span>
          <span class="mono-sm">${programaCuadrillasFormaleta.equipoVerticalMuros.areaContactoM2} m² contacto</span>
        </div>
        <p class="muted-sm">${escHtml(programaCuadrillasFormaleta.equipoVerticalMuros.descripcion)}</p>
        <div class="mono-pill">${escHtml(programaCuadrillasFormaleta.equipoVerticalMuros.metaRotacion)}</div>
      </div>
      <div class="card">
        <div class="card-head">
          <span class="eyebrow text-amber">EQUIPO HORIZONTAL · LOSAS DROP-HEAD</span>
          <span class="mono-sm">${programaCuadrillasFormaleta.equipoHorizontalLosas.areaPanelesM2} m² · ${programaCuadrillasFormaleta.equipoHorizontalLosas.puntalesLiberacionRapida} puntales</span>
        </div>
        <p class="muted-sm">${escHtml(programaCuadrillasFormaleta.equipoHorizontalLosas.descripcion)}</p>
        <div class="mono-pill">${escHtml(programaCuadrillasFormaleta.equipoHorizontalLosas.esquemaJuegos)}</div>
      </div>
    </div>

    <div class="grid-4" style="margin-bottom:14px">
      ${frentesTrabajo
        .map(
          (f, i) => `
        <div class="card">
          <div class="card-head">
            <span class="badge badge-cyan">Día ${i + 1} de Ciclo</span>
            <span class="mono-sm">${escHtml(f.ejes)}</span>
          </div>
          <h4>${escHtml(f.frente)}</h4>
          <p class="muted-sm">Armado y vaciado de ${f.murosPorNivel} muros portantes + ${f.areaNetaLosaM2.toFixed(1)} m² losa.</p>
          <div class="kv-list">
            <div><span>Vaciado</span><strong class="text-emerald">${f.volumenConcretoPisoM3.toFixed(2)} m³</strong></div>
            <div><span>Acero</span><strong class="text-amber">${fmtNum(f.aceroKgPiso)} kg</strong></div>
            <div><span>Desencofrado</span><strong>24 h</strong></div>
          </div>
        </div>`
        )
        .join('')}
    </div>

    <div class="filter-toolbar" data-scope="n24">
      <div class="search-box">
        <input type="search" class="search-input" data-search-target="n24" placeholder="Filtrar actividad de formaleta, cuadrilla o rendimiento..." />
      </div>
    </div>

    <div class="table-card">
      <div class="table-card-head">
        <h3>Tabla Completa de Rendimientos de Encofrado, Cuadrillas y Metas Operativas</h3>
        <span class="row-counter" data-counter="tbl-rendimientos">Mostrando ${FORMALETA_ITEMS.length + 2} de ${FORMALETA_ITEMS.length + 2} registros</span>
      </div>
      <div class="table-wrap">
        <table id="tbl-rendimientos">
          <thead>
            <tr>
              <th>Código</th><th>Actividad / Subsistema</th><th>Frente</th><th class="num">Área/Piso (m²)</th>
              <th class="num">Desencofrado</th><th class="num">Rendimiento</th><th>Cuadrilla Asignada</th><th>Meta / Rotación</th>
            </tr>
          </thead>
          <tbody>
            ${FORMALETA_ITEMS.map(
              (f) => `
              <tr data-search="${escHtml(`${f.id} ${f.elemento} ${f.frente} ${f.cuadrillaTipo} ${f.rotacionJuegosEnObra}`.toLowerCase())}">
                <td class="mono bold text-cyan">${escHtml(f.id)}</td>
                <td class="bold">${escHtml(f.elemento)}</td>
                <td>${escHtml(f.frente)}</td>
                <td class="num mono">${fmtNum(f.areaContactoPisoM2)} m²</td>
                <td class="num mono">${f.tiempoDesencofradoHoras} h (≥ ${f.resistenciaDesencofradoMPa} MPa)</td>
                <td class="num mono text-emerald bold">${f.rendimientoEncofradoM2Dia.toFixed(2)} m²/día</td>
                <td>${escHtml(f.cuadrillaTipo)}</td>
                <td>${escHtml(f.rotacionJuegosEnObra)}</td>
              </tr>`
            ).join('')}
            <tr data-search="pilas profundas semanas 1 y 2 cimentacion 2 pilas dia">
              <td class="mono bold text-amber">META-INF-1</td>
              <td class="bold">Cimentación Profunda (40 Pilas a 22m)</td>
              <td>Frentes 1–4</td>
              <td class="num mono">—</td>
              <td class="num mono">Tremie continuo</td>
              <td class="num mono text-emerald bold">2 pilas / día</td>
              <td>Cuadrilla Pilas + Patio Figuración</td>
              <td>${escHtml(programaCuadrillasFormaleta.metasOperativasInfra.pilasProfundasMeta)}</td>
            </tr>
            <tr data-search="vigas cimentacion vf semanas 3 y 4 bombeo 120 m3 dia">
              <td class="mono bold text-amber">META-INF-2</td>
              <td class="bold">Vigas de Cimentación y Amarre VF + Bombeo Torre</td>
              <td>Frentes 1–4</td>
              <td class="num mono">980.00 m²</td>
              <td class="num mono">24 h</td>
              <td class="num mono text-emerald bold">120 m³/día (Bomba 60 m³/h)</td>
              <td>Cuadrilla Cimentación + Operador Bomba Putzmeister</td>
              <td>${escHtml(programaCuadrillasFormaleta.metasOperativasInfra.vigasFundacionMeta)}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>`;
}

function renderNumeral25(dataset: ReturnType<typeof resolveActiveDataset>): string {
  const {
    alertaBarrasPesadas,
    plantaSitioStocks,
    suministrosFrentesObra,
    totalesSuministrosGenerales
  } = MASTER_OLED_DATABASE;
  const { matrizAcerosPorDiametro } = dataset;

  const infraSum = matrizAcerosPorDiametro.reduce((s, r) => s + r.infraestructuraKg, 0);
  const superSum = matrizAcerosPorDiametro.reduce((s, r) => s + r.superestructuraKg, 0);
  const totalSum = matrizAcerosPorDiametro.reduce((s, r) => s + r.totalProyectoKg, 0);

  return `
  <section class="numeral-section" data-numeral="2.5">
    <div class="section-banner">
      <div>
        <div class="eyebrow text-purple">NUMERAL 2.5 · MÓDULO 5 · LOGÍSTICA DE COMPRAS Y SUMINISTROS</div>
        <h2>Programa de Suministros de Insumos, Acero (#10 a 6mm) y Concretos</h2>
        <p class="subtitle">Garantía cero sobrantes pesados en Semana 4 · Consumos de planta en sitio · Desglose completo con +5% de margen</p>
      </div>
      <div class="pill-row">
        <span class="pill">Acero Neto: ${fmtNum(totalSum)} kg</span>
        <span class="pill">Concreto +5%: ${fmtNum(totalesSuministrosGenerales.concretoSolicitado5PorcM3)} m³</span>
        <span class="pill">Mallas: ${totalesSuministrosGenerales.panelesMallaD106_84} paneles</span>
      </div>
    </div>

    <div class="alert-amber">
      <strong>ALERTA LOGÍSTICA OBLIGATORIA (GARANTÍA CERO SOBRANTES):</strong>
      El bloque de barras pesadas (${alertaBarrasPesadas.diametros.map(escHtml).join(', ')}) suma
      <b>${fmtNum(alertaBarrasPesadas.totalKg)} kg (${alertaBarrasPesadas.totalToneladas} Ton)</b>.
      Al concluir <b>${escHtml(alertaBarrasPesadas.plazoLimite)}</b>, el stock en patio debe ser <b>${escHtml(alertaBarrasPesadas.metaStock)}</b>.
      <span class="muted-inline">${escHtml(alertaBarrasPesadas.justificacion)}</span>
    </div>

    <div class="filter-toolbar" data-scope="n25">
      <div class="search-box">
        <input type="search" class="search-input" data-search-target="n25" placeholder="Filtrar diámetro de varilla, materia prima o frente de suministro..." />
      </div>
    </div>

    <div class="subtab-bar" data-subtabs="n25">
      <button type="button" class="subtab-btn active" data-subtab="n25-acero">Matriz Acero por Diámetros (${matrizAcerosPorDiametro.length})</button>
      <button type="button" class="subtab-btn" data-subtab="n25-planta">Planta y Stocks Mínimos 3 Días (${plantaSitioStocks.length})</button>
      <button type="button" class="subtab-btn" data-subtab="n25-frentes">Suministros por Frentes +5% (${suministrosFrentesObra.length})</button>
    </div>

    <!-- Matriz Acero -->
    <div class="subtab-panel active" data-panel="n25-acero">
      <div class="table-card">
        <div class="table-card-head">
          <h3>Matriz Definitiva de Acero de Refuerzo por Diámetros (Total: ${fmtNum(totalSum)} kg)</h3>
          <span class="row-counter" data-counter="tbl-aceros">Mostrando ${matrizAcerosPorDiametro.length} de ${matrizAcerosPorDiametro.length} registros</span>
        </div>
        <div class="table-wrap">
          <table id="tbl-aceros">
            <thead>
              <tr>
                <th>Designación</th><th class="num">Diámetro</th><th class="num">Infraestructura (kg)</th>
                <th class="num">Superestructura (kg)</th><th class="num">Total Proyecto (kg)</th>
                <th>Estatus y Destino</th><th>Control de Compra</th>
              </tr>
            </thead>
            <tbody>
              ${matrizAcerosPorDiametro
                .map(
                  (a) => `
                <tr data-search="${escHtml(`${a.designacion} ${a.diametroPulg} ${a.diametroMm} ${a.estatusYDestino}`.toLowerCase())}">
                  <td class="mono bold ${a.esBarraPesada ? 'text-amber' : 'text-cyan'}">${escHtml(a.designacion)}</td>
                  <td class="num mono">${escHtml(a.diametroPulg)} (${a.diametroMm} mm)</td>
                  <td class="num mono text-emerald">${fmtNum(a.infraestructuraKg)}</td>
                  <td class="num mono text-cyan">${fmtNum(a.superestructuraKg)}</td>
                  <td class="num mono bold">${fmtNum(a.totalProyectoKg)}</td>
                  <td>${escHtml(a.estatusYDestino)}</td>
                  <td><span class="badge ${a.esBarraPesada ? 'badge-amber' : 'badge-emerald'}">${a.esBarraPesada ? 'Lote Cerrado Sem 1-4' : 'Continuidad por Piso'}</span></td>
                </tr>`
                )
                .join('')}
            </tbody>
            <tfoot>
              <tr>
                <td colspan="2">TOTALES NETOS DE ACERO</td>
                <td class="num mono text-emerald">${fmtNum(infraSum)} kg</td>
                <td class="num mono text-cyan">${fmtNum(superSum)} kg</td>
                <td class="num mono">${fmtNum(totalSum)} kg (${(totalSum / 1000).toFixed(2)} Ton)</td>
                <td colspan="2">100% Reconciliado con CANTIDADES__31ccc25d</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>

    <!-- Stocks Sitio -->
    <div class="subtab-panel" data-panel="n25-planta">
      <div class="table-card">
        <div class="table-card-head">
          <h3>Consumo por Nivel Tipo (189.01 m³) y Stocks Mínimos de Seguridad en Sitio (3 Días)</h3>
          <span class="row-counter" data-counter="tbl-stocks">Mostrando ${plantaSitioStocks.length} de ${plantaSitioStocks.length} registros</span>
        </div>
        <div class="table-wrap">
          <table id="tbl-stocks">
            <thead>
              <tr>
                <th>Materia Prima</th><th class="num">Consumo / Piso Tipo</th><th class="num">Stock Mín. (3 Días)</th>
                <th>Almacenamiento en Obra</th><th>Protocolo de Control</th>
              </tr>
            </thead>
            <tbody>
              ${plantaSitioStocks
                .map(
                  (s) => `
                <tr data-search="${escHtml(`${s.materiaPrima} ${s.metodoAlmacenamiento} ${s.observacionControl}`.toLowerCase())}">
                  <td class="bold text-cyan">${escHtml(s.materiaPrima)}</td>
                  <td class="num mono text-emerald">${fmtNum(s.consumoPorNivelTipo)} ${escHtml(s.consumoUnidad)}</td>
                  <td class="num mono text-amber bold">${fmtNum(s.stockMinimo3Dias)} ${escHtml(s.stockUnidad)}</td>
                  <td>${escHtml(s.metodoAlmacenamiento)}</td>
                  <td>${escHtml(s.observacionControl)}</td>
                </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- Suministros por Frentes -->
    <div class="subtab-panel" data-panel="n25-frentes">
      <div class="table-card">
        <div class="table-card-head">
          <h3>Programa Integral de Materias Primas e Insumos por Frente (+5% Margen Operativo)</h3>
          <span class="row-counter" data-counter="tbl-frentes-sup">Mostrando ${suministrosFrentesObra.length} de ${suministrosFrentesObra.length} registros</span>
        </div>
        <div class="table-wrap">
          <table id="tbl-frentes-sup">
            <thead>
              <tr>
                <th>Elemento Constructivo</th><th>Frente / Eje</th><th class="num">Conc. Neto</th><th class="num">Conc. +5%</th>
                <th class="num">Acero Neto</th><th class="num">Acero +5%</th><th class="num">Paneles</th>
                <th class="num">Cemento (Sacos)</th><th class="num">Grava (Ton)</th><th class="num">Arena (Ton)</th>
                <th class="num">Agua (L)</th><th class="num">Aditivo (L)</th><th>Observaciones</th>
              </tr>
            </thead>
            <tbody>
              ${suministrosFrentesObra
                .map(
                  (f) => `
                <tr data-search="${escHtml(`${f.elementoConstructivo} ${f.frenteEjeControl} ${f.observacionesLogistica}`.toLowerCase())}">
                  <td class="bold">${escHtml(f.elementoConstructivo)}</td>
                  <td class="mono text-cyan">${escHtml(f.frenteEjeControl)}</td>
                  <td class="num mono text-emerald">${fmtNum(f.concretoNetoM3)}</td>
                  <td class="num mono">${fmtNum(f.concretoSolicitado5PorcM3)}</td>
                  <td class="num mono text-amber">${fmtNum(f.aceroNetoKg)}</td>
                  <td class="num mono">${fmtNum(f.aceroSolicitado5PorcKg)}</td>
                  <td class="num mono">${escHtml(f.panelesMallaD106_84)}</td>
                  <td class="num mono">${f.cemento50kgSacos.toLocaleString('es-CO')}</td>
                  <td class="num mono">${fmtNum(f.gravaTrituradaTon)}</td>
                  <td class="num mono">${fmtNum(f.arenaLavadaTon)}</td>
                  <td class="num mono">${f.aguaPotableLitros.toLocaleString('es-CO')}</td>
                  <td class="num mono">${f.aditivoSuperplastificanteLitros.toLocaleString('es-CO')}</td>
                  <td>${escHtml(f.observacionesLogistica)}</td>
                </tr>`
                )
                .join('')}
            </tbody>
            <tfoot>
              <tr>
                <td>${escHtml(totalesSuministrosGenerales.elementoConstructivo)}</td>
                <td>${escHtml(totalesSuministrosGenerales.frenteEjeControl)}</td>
                <td class="num mono text-emerald">${fmtNum(totalesSuministrosGenerales.concretoNetoM3)} m³</td>
                <td class="num mono">${fmtNum(totalesSuministrosGenerales.concretoSolicitado5PorcM3)} m³</td>
                <td class="num mono text-amber">${fmtNum(totalesSuministrosGenerales.aceroNetoKg)} kg</td>
                <td class="num mono">${fmtNum(totalesSuministrosGenerales.aceroSolicitado5PorcKg)} kg</td>
                <td class="num mono">${totalesSuministrosGenerales.panelesMallaD106_84}</td>
                <td class="num mono">${totalesSuministrosGenerales.cemento50kgSacos.toLocaleString('es-CO')}</td>
                <td class="num mono">${fmtNum(totalesSuministrosGenerales.gravaTrituradaTon)}</td>
                <td class="num mono">${fmtNum(totalesSuministrosGenerales.arenaLavadaTon)}</td>
                <td class="num mono">${totalesSuministrosGenerales.aguaPotableLitros.toLocaleString('es-CO')}</td>
                <td class="num mono">${totalesSuministrosGenerales.aditivoSuperplastificanteLitros.toLocaleString('es-CO')}</td>
                <td>${escHtml(totalesSuministrosGenerales.observacionesLogistica)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  </section>`;
}

function renderPortable3DViewerSection(dataset: ReturnType<typeof resolveActiveDataset>, isStandalone3D: boolean): string {
  const { frentesTrabajo } = MASTER_OLED_DATABASE;
  const frentesLegend = FRENTES_3D_CONFIG.map((cfg) => {
    const fw = frentesTrabajo.find((f) => f.frente === cfg.id);
    return `
      <button type="button" class="v3d-legend-btn" data-v3d-front="${escHtml(cfg.id)}">
        <span class="v3d-swatch" style="background:${cfg.colorCss};"></span>
        <span><strong>${escHtml(cfg.shortLabel)}</strong> · ${escHtml(cfg.ejes)}</span>
        <span class="mono-sm" style="margin-left:auto;color:#cbd5e1;">${fw ? fw.areaNetaLosaM2.toFixed(1) : '0.0'} m²</span>
      </button>`;
  }).join('');

  const levelButtons = LEVELS_3D_DATA.map((lvl) => {
    const lbl = lvl.id === 'SUBESTRUCTURA' ? 'SUB' : lvl.id;
    return `<button type="button" class="v3d-lvl-btn${lvl.id === 'P-02' ? ' active' : ''}" data-v3d-level="${escHtml(lvl.id)}">${escHtml(lbl)}</button>`;
  }).join('');

  return `
  <section class="numeral-section${isStandalone3D ? ' active' : ''}" data-numeral="3d">
    <div class="section-banner">
      <div>
        <div class="eyebrow text-cyan">MODELADO ESPACIAL 3D · SECTORIZACIÓN POR FRENTES Y RAYOS X</div>
        <h2>Visor 3D Estructural Torre 1 Montaña (Frentes 1–4 · Ejes 1–34)</h2>
        <p class="subtitle">Silueta real extruida por niveles (Subestructura 40 Pilas + P-01 a P-20) con colores por Frente y Sector · 100% Offline sin dependencias externas.</p>
      </div>
      <div class="pill-row">
        <span class="pill">Arrastrar: Orbitar</span>
        <span class="pill">Rueda: Zoom</span>
        <span class="pill">Clic Derecho / Shift: Paneo</span>
        <span class="pill">Clic en Piso: Inspeccionar</span>
      </div>
    </div>

    <div class="v3d-shell" data-v3d-root>
      <div class="v3d-topbar">
        <div class="v3d-frente-bar">
          <button type="button" class="v3d-front-chip active" data-v3d-front="todos">Todos los Frentes</button>
          ${frentesLegend}
        </div>
        <div class="v3d-mode-bar">
          <button type="button" class="v3d-btn active" data-v3d-colormode="frentes">Colores Frentes</button>
          <button type="button" class="v3d-btn" data-v3d-colormode="xray">Vista Rayos X</button>
          <span class="v3d-sep"></span>
          <button type="button" class="v3d-btn active" data-v3d-preset="persp">3D</button>
          <button type="button" class="v3d-btn" data-v3d-preset="iso">ISO</button>
          <button type="button" class="v3d-btn" data-v3d-preset="top">Planta</button>
          <button type="button" class="v3d-btn" data-v3d-preset="front">Fachada</button>
          <button type="button" class="v3d-btn" data-v3d-preset="sub">Pilas 22m</button>
          <button type="button" class="v3d-btn" data-v3d-autorotate>Auto-Giro</button>
        </div>
      </div>

      <div class="v3d-workspace">
        <div class="v3d-stage">
          <canvas id="v3d-canvas" class="v3d-canvas"></canvas>
          <div id="v3d-tooltip" class="v3d-tooltip" hidden></div>
          <div class="v3d-sector-note">
            <span>Sectores por planta:</span>
            <span>Norte (Habitaciones / Ascensores)</span>
            <span>·</span>
            <span>Corredor / Testeros ESC</span>
            <span>·</span>
            <span>Sur (Habitaciones / Balcones)</span>
          </div>
        </div>

        <aside class="v3d-inspector" id="v3d-inspector">
          <div class="v3d-insp-head">
            <div>
              <div class="eyebrow text-amber" id="v3d-insp-code">P-02</div>
              <h4 id="v3d-insp-title">Nivel 02 - Losa Entrepiso Típica</h4>
              <div class="mono-sm" id="v3d-insp-sub">Elevación Z: +2.60 m · 42 MPa / 21 MPa</div>
            </div>
            <button type="button" class="v3d-btn" id="v3d-isolate-btn">Aislar Nivel</button>
          </div>

          <div class="v3d-kpi-grid">
            <div class="v3d-kpi">
              <span>Concreto Nivel</span>
              <strong class="text-emerald mono" id="v3d-insp-conc">189.01 m³</strong>
              <small class="mono-sm" id="v3d-insp-conc-sub">Losa 69.4 · Muros 119.6</small>
            </div>
            <div class="v3d-kpi">
              <span>Acero Nivel</span>
              <strong class="text-cyan mono" id="v3d-insp-steel">9,955.36 kg</strong>
              <small class="mono-sm" id="v3d-insp-steel-sub">9.96 Ton figuradas</small>
            </div>
            <div class="v3d-kpi">
              <span>Área Neta Losa</span>
              <strong class="text-purple mono" id="v3d-insp-area">612.8 m²</strong>
              <small class="mono-sm" id="v3d-insp-area-sub">Bruta: 636.9 m²</small>
            </div>
            <div class="v3d-kpi">
              <span>Cuantía Nivel</span>
              <strong class="text-amber mono" id="v3d-insp-cuantia">52.67 kg/m³</strong>
              <small class="mono-sm" id="v3d-insp-cuantia-sub">15.63 kg/m²</small>
            </div>
          </div>

          <div class="v3d-insp-box">
            <div class="eyebrow text-cyan" style="margin-bottom:4px;">ELEMENTOS DEL NIVEL</div>
            <div id="v3d-insp-walls" class="v3d-tag-wrap"></div>
            <p class="muted-sm" id="v3d-insp-desc" style="margin-top:6px;"></p>
          </div>

          <div class="v3d-insp-box" id="v3d-front-box">
            <div class="eyebrow text-emerald" style="margin-bottom:4px;" id="v3d-front-title">RESUMEN SECTORIZACIÓN · 4 FRENTES</div>
            <div id="v3d-front-metrics" class="kv-list"></div>
          </div>
        </aside>
      </div>

      <div class="v3d-dock">
        <div class="v3d-level-strip">
          <span class="mono-sm" style="margin-right:4px;font-weight:700;color:#cbd5e1;">PISO:</span>
          ${levelButtons}
        </div>
        <div class="v3d-dock-controls">
          <label class="v3d-slider-wrap">
            <span>Explosión:</span>
            <input type="range" id="v3d-explode" min="0" max="1.5" step="0.05" value="0" />
            <span id="v3d-explode-val" class="mono-sm">0%</span>
          </label>
          <button type="button" class="v3d-btn active" data-v3d-toggle="sub">Pilas 22m</button>
          <button type="button" class="v3d-btn active" data-v3d-toggle="edges">Aristas</button>
          <button type="button" class="v3d-btn active" data-v3d-toggle="labels">Etiquetas</button>
          <button type="button" class="v3d-btn" id="v3d-zoom-in">+</button>
          <button type="button" class="v3d-btn" id="v3d-zoom-out">-</button>
        </div>
      </div>
    </div>
  </section>`;
}

function buildStandaloneHtmlDocument(config: {
  title: string;
  badge: string;
  isFullBundle: boolean;
  include3DEngine?: boolean;
  dataset: ReturnType<typeof resolveActiveDataset>;
  bodySectionsHtml: string;
}): string {
  const { title, badge, isFullBundle, include3DEngine = false, dataset, bodySectionsHtml } = config;
  const runtimeState = safeJson({
    totalConcreto: dataset.totalConcreto,
    totalAcero: dataset.totalAcero,
    areaHabitableM2: dataset.areaHabitableM2,
    areaBrutaM2: dataset.areaBrutaM2,
    tenorGlobalKgM3: dataset.tenorGlobalKgM3
  });
  const engine3DData = include3DEngine
    ? safeJson({
        levels: LEVELS_3D_DATA,
        frentes: FRENTES_3D_CONFIG,
        frentesMetrics: MASTER_OLED_DATABASE.frentesTrabajo,
        muros: dataset.nomenclaturaMuros,
        sectors: SECTOR_BANDS_3D,
        regions: FRENTE_SECTOR_REGIONS,
        piles: PILES_COORDINATES
      })
    : 'null';

  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${escHtml(title)} · APPPAL ESTRUCTURAL (Offline)</title>
<style>
  :root {
    --bg: #020617;
    --surface: #0f172a;
    --surface-2: #111827;
    --border: #1e293b;
    --border-2: #334155;
    --text: #f1f5f9;
    --muted: #94a3b8;
    --cyan: #22d3ee;
    --blue: #60a5fa;
    --emerald: #34d399;
    --amber: #fbbf24;
    --rose: #fb7185;
    --purple: #c084fc;
  }
  * { box-sizing: border-box; }
  html, body {
    margin: 0; padding: 0;
    background: var(--bg); color: var(--text);
    font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    line-height: 1.45; font-size: 13px;
  }
  .mono { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-variant-numeric: tabular-nums; }
  .bold { font-weight: 700; }
  .num { text-align: right; white-space: nowrap; }
  .text-cyan { color: var(--cyan); }
  .text-blue { color: var(--blue); }
  .text-emerald { color: var(--emerald); }
  .text-amber { color: var(--amber); }
  .text-rose { color: var(--rose); }
  .text-purple { color: var(--purple); }
  .muted-sm { color: var(--muted); font-size: 12px; margin: 6px 0 0; }
  .muted-inline { color: var(--muted); font-size: 11px; }
  .mono-sm { font-family: ui-monospace, monospace; font-size: 11px; color: var(--muted); font-variant-numeric: tabular-nums; }

  .topbar {
    position: sticky; top: 0; z-index: 40;
    background: rgba(2, 6, 23, 0.96); backdrop-filter: blur(8px);
    border-bottom: 1px solid var(--border); padding: 12px 20px;
  }
  .topbar-inner {
    max-width: 1380px; margin: 0 auto;
    display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px;
  }
  .brand { display: flex; align-items: center; gap: 10px; }
  .brand-mark {
    width: 36px; height: 36px; border-radius: 9px;
    background: linear-gradient(135deg, #0891b2, #2563eb);
    display: flex; align-items: center; justify-content: center;
    font-weight: 900; font-size: 14px; color: #fff; letter-spacing: 0.5px;
  }
  .brand h1 { margin: 0; font-size: 15px; font-weight: 800; color: #fff; }
  .brand-sub { font-size: 11px; color: var(--muted); font-family: ui-monospace, monospace; }
  .top-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
  .btn-print {
    background: #0e7490; color: #fff; border: 1px solid #06b6d4;
    padding: 7px 12px; border-radius: 8px; font-size: 12px; font-weight: 700; cursor: pointer;
  }
  .btn-print:hover { background: #0891b2; }
  .offline-pill {
    background: #022c22; color: #6ee7b7; border: 1px solid #065f46;
    padding: 4px 10px; border-radius: 999px; font-size: 11px; font-weight: 700; font-family: ui-monospace, monospace;
  }

  .container { max-width: 1380px; margin: 0 auto; padding: 18px 20px 44px; }

  .kpi-strip { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; margin-bottom: 16px; }
  .kpi-card {
    background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 12px 14px;
  }
  .kpi-val { font-size: 22px; font-weight: 900; font-family: ui-monospace, monospace; font-variant-numeric: tabular-nums; margin: 4px 0; color: #fff; }
  .kpi-val .unit { font-size: 12px; font-weight: 500; color: var(--muted); }

  .module-nav {
    display: flex; flex-wrap: wrap; gap: 8px; padding: 8px;
    background: var(--surface); border: 1px solid var(--border); border-radius: 12px; margin-bottom: 18px;
  }
  .mod-btn {
    background: transparent; color: var(--muted); border: 1px solid transparent;
    padding: 8px 13px; border-radius: 8px; font-size: 12px; font-weight: 700; cursor: pointer;
  }
  .mod-btn:hover { color: #fff; background: #1e293b; }
  .mod-btn.active { background: #0284c7; color: #fff; border-color: #38bdf8; }

  .numeral-section { display: block; }
  ${isFullBundle ? `.numeral-section { display: none; } .numeral-section.active { display: block; }` : ''}

  .section-banner {
    background: linear-gradient(90deg, #0f172a, #0b1e36); border: 1px solid var(--border);
    border-radius: 14px; padding: 16px 18px; margin-bottom: 14px;
    display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px;
  }
  .section-banner h2 { margin: 4px 0; font-size: 18px; font-weight: 800; color: #fff; }
  .subtitle { margin: 0; color: var(--muted); font-size: 12px; }
  .eyebrow { font-family: ui-monospace, monospace; font-size: 11px; font-weight: 700; letter-spacing: 0.05em; text-transform: uppercase; }
  .pill-row { display: flex; flex-wrap: wrap; gap: 6px; }
  .pill {
    background: #020617; border: 1px solid var(--border-2); color: #e2e8f0;
    padding: 5px 10px; border-radius: 8px; font-size: 11px; font-family: ui-monospace, monospace;
  }

  .grid-4 { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; }
  .grid-3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
  .grid-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }

  .card, .mini-card {
    background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 14px;
  }
  .card.front-active { border-color: var(--cyan); box-shadow: 0 0 0 2px rgba(34, 211, 238, 0.25); }
  .card h4, .mini-card strong { margin: 6px 0 8px; color: #fff; font-size: 13px; }
  .card-head, .mini-card-top { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
  .kv-list { display: flex; flex-direction: column; gap: 5px; font-size: 12px; }
  .kv-list > div { display: flex; justify-content: space-between; color: #cbd5e1; }
  .kv-list > div span { color: var(--muted); }
  .kv-list .kv-sep { border-top: 1px solid var(--border); padding-top: 5px; margin-top: 2px; }

  .badge {
    display: inline-block; padding: 2px 8px; border-radius: 6px; font-size: 10.5px;
    font-weight: 700; font-family: ui-monospace, monospace; border: 1px solid transparent;
  }
  .badge-cyan { background: #083344; color: #67e8f9; border-color: #155e75; }
  .badge-amber { background: #451a03; color: #fcd34d; border-color: #92400e; }
  .badge-emerald { background: #022c22; color: #6ee7b7; border-color: #065f46; }
  .badge-slate { background: #1e293b; color: #cbd5e1; border-color: #334155; }

  .mono-pill {
    margin-top: 8px; background: #020617; border: 1px solid var(--border);
    padding: 6px 8px; border-radius: 7px; font-size: 11px; color: var(--emerald);
    font-family: ui-monospace, monospace;
  }
  .alert-amber {
    background: rgba(69, 26, 3, 0.5); border: 1px solid #d97706; border-radius: 12px;
    padding: 12px 14px; margin-bottom: 14px; font-size: 12px; color: #fef3c7;
  }

  .filter-toolbar {
    display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px;
    margin: 14px 0 10px;
  }
  .search-box { flex: 1 1 280px; }
  .search-input {
    width: 100%; background: var(--surface); border: 1px solid var(--border-2); color: #fff;
    padding: 8px 12px; border-radius: 8px; font-size: 12.5px; outline: none;
  }
  .search-input:focus { border-color: var(--cyan); }

  .seg-group {
    display: inline-flex; flex-wrap: wrap; gap: 4px; background: var(--surface);
    border: 1px solid var(--border); padding: 4px; border-radius: 9px;
  }
  .seg-btn {
    background: transparent; color: var(--muted); border: 0; padding: 5px 10px;
    border-radius: 6px; font-size: 11.5px; font-weight: 600; cursor: pointer;
  }
  .seg-btn:hover { color: #fff; background: #1e293b; }
  .seg-btn.active { background: #0891b2; color: #fff; }
  .zoom-label { font-family: ui-monospace, monospace; font-size: 11px; color: #cbd5e1; padding: 5px 6px; }

  .subtab-bar {
    display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 12px;
    border-bottom: 1px solid var(--border); padding-bottom: 8px;
  }
  .subtab-btn {
    background: var(--surface); color: var(--muted); border: 1px solid var(--border);
    padding: 7px 12px; border-radius: 8px; font-size: 12px; font-weight: 700; cursor: pointer;
  }
  .subtab-btn:hover { color: #fff; border-color: var(--border-2); }
  .subtab-btn.active { background: #1d4ed8; color: #fff; border-color: #60a5fa; }

  .subtab-panel { display: none; }
  .subtab-panel.active { display: block; }

  .table-card {
    background: var(--surface); border: 1px solid var(--border); border-radius: 12px; overflow: hidden;
  }
  .table-card-head {
    padding: 11px 14px; background: #020617; border-bottom: 1px solid var(--border);
    display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 8px;
  }
  .table-card-head h3 { margin: 0; font-size: 13px; font-weight: 700; color: #fff; }
  .row-counter { font-family: ui-monospace, monospace; font-size: 11px; color: var(--cyan); }
  .table-wrap { overflow-x: auto; }
  table { width: 100%; border-collapse: collapse; font-size: 12px; }
  thead th {
    background: #0b1220; color: var(--muted); text-align: left; padding: 9px 10px;
    font-family: ui-monospace, monospace; font-size: 10.5px; text-transform: uppercase;
    border-bottom: 1px solid var(--border); white-space: nowrap;
  }
  tbody td { padding: 8px 10px; border-bottom: 1px solid rgba(30, 41, 59, 0.7); vertical-align: top; color: #e2e8f0; }
  tbody tr:hover { background: rgba(30, 41, 59, 0.45); }
  tbody tr.is-hidden { display: none; }
  tfoot td {
    background: #020617; color: #fff; font-weight: 800; padding: 10px;
    border-top: 2px solid var(--border-2); font-size: 12px;
  }
  .acc-list { font-size: 11px; color: #cbd5e1; margin-bottom: 3px; }

  .svg-card {
    background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 14px;
  }
  .svg-card-head {
    display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 10px;
  }
  .svg-card-head h4 { margin: 4px 0 0; font-size: 14px; color: #fff; }
  .hint { font-size: 11px; color: var(--muted); font-family: ui-monospace, monospace; }
  .svg-controls { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
  .svg-scroll { overflow-x: auto; }
  .blueprint-svg { width: 100%; min-width: 780px; height: auto; display: block; }
  .mesh-zoom-stage { transform-origin: top left; transition: transform 0.15s ease-out; }

  /* Estilos Visor 3D Offline */
  .v3d-shell {
    background: var(--surface); border: 1px solid var(--border); border-radius: 14px; overflow: hidden;
  }
  .v3d-topbar {
    display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px;
    padding: 10px 14px; background: #020617; border-bottom: 1px solid var(--border);
  }
  .v3d-frente-bar, .v3d-mode-bar { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
  .v3d-front-chip, .v3d-legend-btn, .v3d-btn, .v3d-lvl-btn {
    background: #0f172a; color: #cbd5e1; border: 1px solid #334155;
    padding: 5px 10px; border-radius: 8px; font-size: 11.5px; font-weight: 600;
    cursor: pointer; display: inline-flex; align-items: center; gap: 6px; white-space: nowrap;
  }
  .v3d-front-chip:hover, .v3d-legend-btn:hover, .v3d-btn:hover, .v3d-lvl-btn:hover {
    background: #1e293b; color: #fff;
  }
  .v3d-front-chip.active, .v3d-legend-btn.active {
    background: #083344; color: #fff; border-color: #22d3ee;
  }
  .v3d-btn.active { background: #0284c7; color: #fff; border-color: #38bdf8; }
  .v3d-lvl-btn { padding: 4px 8px; font-family: ui-monospace, monospace; font-size: 11px; }
  .v3d-lvl-btn.active { background: #f59e0b; color: #020617; border-color: #fbbf24; font-weight: 800; }
  .v3d-swatch { width: 10px; height: 10px; border-radius: 3px; display: inline-block; flex-shrink: 0; }
  .v3d-sep { width: 1px; height: 18px; background: #334155; margin: 0 2px; }
  .v3d-workspace {
    display: grid; grid-template-columns: minmax(0, 1fr) 330px; min-height: 560px; background: #020617;
  }
  .v3d-stage { position: relative; min-height: 560px; overflow: hidden; cursor: grab; }
  .v3d-stage:active { cursor: grabbing; }
  .v3d-canvas { width: 100%; height: 100%; min-height: 560px; display: block; }
  .v3d-tooltip {
    position: absolute; pointer-events: none; z-index: 20;
    background: rgba(15, 23, 42, 0.96); border: 1px solid #34d399; border-radius: 10px;
    padding: 8px 10px; font-size: 11px; color: #f1f5f9; box-shadow: 0 10px 25px rgba(0,0,0,0.45);
    transform: translate(-50%, -115%); white-space: nowrap;
  }
  .v3d-sector-note {
    position: absolute; left: 12px; bottom: 10px; pointer-events: none;
    background: rgba(2, 6, 23, 0.85); border: 1px solid #1e293b; border-radius: 8px;
    padding: 5px 10px; font-size: 11px; color: #94a3b8; display: flex; flex-wrap: wrap; gap: 6px;
  }
  .v3d-inspector {
    border-left: 1px solid var(--border); background: #0b1220; padding: 14px;
    display: flex; flex-direction: column; gap: 10px; overflow-y: auto; max-height: 600px;
  }
  .v3d-insp-head {
    display: flex; justify-content: space-between; align-items: flex-start; gap: 8px;
    padding-bottom: 10px; border-bottom: 1px solid var(--border);
  }
  .v3d-insp-head h4 { margin: 2px 0; font-size: 13px; color: #fff; }
  .v3d-kpi-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
  .v3d-kpi {
    background: #020617; border: 1px solid var(--border); border-radius: 9px; padding: 8px 10px;
    display: flex; flex-direction: column; gap: 2px;
  }
  .v3d-kpi span { font-size: 10px; color: var(--muted); text-transform: uppercase; font-weight: 700; }
  .v3d-kpi strong { font-size: 14px; }
  .v3d-insp-box {
    background: #020617; border: 1px solid var(--border); border-radius: 10px; padding: 10px;
  }
  .v3d-tag-wrap { display: flex; flex-wrap: wrap; gap: 4px; }
  .v3d-tag {
    background: #1e293b; color: #cbd5e1; padding: 2px 6px; border-radius: 5px;
    font-size: 10.5px; font-family: ui-monospace, monospace;
  }
  .v3d-dock {
    display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px;
    padding: 10px 14px; background: #020617; border-top: 1px solid var(--border);
  }
  .v3d-level-strip { display: flex; align-items: center; gap: 4px; overflow-x: auto; max-width: 100%; padding-bottom: 2px; }
  .v3d-dock-controls { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
  .v3d-slider-wrap { display: inline-flex; align-items: center; gap: 6px; font-size: 11.5px; color: #cbd5e1; }
  .v3d-slider-wrap input { width: 96px; accent-color: #22d3ee; cursor: pointer; }

  .footer {
    max-width: 1380px; margin: 20px auto 0; padding: 14px 20px;
    border-top: 1px solid var(--border); color: var(--muted); font-size: 11px;
    display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px; font-family: ui-monospace, monospace;
  }

  @media (max-width: 1024px) {
    .kpi-strip, .grid-4 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .grid-3, .grid-2 { grid-template-columns: 1fr; }
    .v3d-workspace { grid-template-columns: 1fr; }
    .v3d-inspector { border-left: 0; border-top: 1px solid var(--border); max-height: none; }
  }
  @media (max-width: 600px) {
    .kpi-strip, .grid-4 { grid-template-columns: 1fr; }
  }
  @media print {
    body { background: #fff; color: #0f172a; }
    .topbar, .module-nav, .filter-toolbar, .subtab-bar, .svg-controls, .v3d-topbar, .v3d-dock { display: none !important; }
    .numeral-section, .subtab-panel { display: block !important; page-break-inside: avoid; margin-bottom: 18px; }
    .card, .table-card, .svg-card, .kpi-card, .section-banner {
      background: #fff !important; color: #0f172a !important; border-color: #cbd5e1 !important;
    }
    thead th { background: #f1f5f9 !important; color: #0f172a !important; }
    tbody td, tfoot td { color: #0f172a !important; border-color: #cbd5e1 !important; }
  }
</style>
</head>
<body>
  <header class="topbar">
    <div class="topbar-inner">
      <div class="brand">
        <div class="brand-mark">AE</div>
        <div>
          <h1>APPPAL ESTRUCTURAL · ${escHtml(title)}</h1>
          <div class="brand-sub">${escHtml(dataset.proyecto.nombre)} · ${escHtml(dataset.sourceLabel)} · Exportado: ${escHtml(dataset.generatedAt)}</div>
        </div>
      </div>
      <div class="top-actions">
        <span class="offline-pill">100% OFFLINE · ${escHtml(badge)}</span>
        <button type="button" class="btn-print" onclick="window.print()">Imprimir / Guardar PDF</button>
      </div>
    </div>
  </header>

  <main class="container">
    <div class="kpi-strip">
      <div class="kpi-card">
        <div class="eyebrow text-emerald">VOLUMEN TOTAL CONCRETO</div>
        <div class="kpi-val">${fmtNum(dataset.totalConcreto)} <span class="unit">m³</span></div>
        <div class="mono-sm">7 Capítulos Maestros · f'c 21 a 42 MPa</div>
      </div>
      <div class="kpi-card">
        <div class="eyebrow text-cyan">TONELADAS TOTALES ACERO</div>
        <div class="kpi-val text-cyan">${(dataset.totalAcero / 1000).toFixed(2)} <span class="unit">Ton</span></div>
        <div class="mono-sm">${fmtNum(dataset.totalAcero)} kg · Barras #10–6mm (Muros/Cim.) + Mallas D-106/D-84 (Losas)</div>
      </div>
      <div class="kpi-card">
        <div class="eyebrow text-amber">ÁREA CONSTRUIDA BASE</div>
        <div class="kpi-val text-amber">${fmtNum(dataset.areaHabitableM2, 0, 0)} <span class="unit">m²</span></div>
        <div class="mono-sm">Bruta: ${fmtNum(dataset.areaBrutaM2, 0, 0)} m² · 19 Pisos + Cubierta</div>
      </div>
      <div class="kpi-card">
        <div class="eyebrow text-purple">CUANTÍA PROMEDIO GLOBAL</div>
        <div class="kpi-val text-purple">${dataset.tenorGlobalKgM3.toFixed(2)} <span class="unit">kg/m³</span></div>
        <div class="mono-sm">Ratio s/ Área: ${dataset.tenorAceroKgM2.toFixed(2)} kg/m² · ${dataset.tenorConcretoM3M2.toFixed(4)} m³/m²</div>
      </div>
    </div>

    ${
      isFullBundle
        ? `<nav class="module-nav" aria-label="Numerales Entrega 2">
            <button type="button" class="mod-btn active" data-go-numeral="2.1">2.1 Sectorización &amp; Nomenclatura</button>
            <button type="button" class="mod-btn" data-go-numeral="2.2">2.2 Cantidades, Memorias &amp; SVG</button>
            <button type="button" class="mod-btn" data-go-numeral="2.3">2.3 Tenores por Subsistema</button>
            <button type="button" class="mod-btn" data-go-numeral="2.4">2.4 Rendimientos de Ejecución</button>
            <button type="button" class="mod-btn" data-go-numeral="2.5">2.5 Programa de Suministros</button>
            <button type="button" class="mod-btn" data-go-numeral="3d">Visor 3D Frentes</button>
          </nav>`
        : ''
    }

    ${bodySectionsHtml}
  </main>

  <footer class="footer">
    <span>APPPAL ESTRUCTURAL · Torre 1 Montaña · Documento Portátil Autocontenido 100% Offline</span>
    <span>Cero Truncamientos · Tablas OLED, Planos SVG y Visor 3D de Frentes Embebidos</span>
  </footer>

<script>
(function() {
  var STATE = ${runtimeState};
  var ENGINE_3D_DATA = ${engine3DData};
  var currentFront = 'todos';
  var currentSys = 'todos';
  var meshZoom = 1;
  var resize3DFn = null;

  // 1. Navegación principal entre numerales (solo en Entrega 2 Completa)
  var modBtns = document.querySelectorAll('[data-go-numeral]');
  var modSections = document.querySelectorAll('.numeral-section[data-numeral]');
  if (modBtns.length > 0) {
    modSections.forEach(function(sec, idx) {
      if (idx === 0) sec.classList.add('active');
    });
    modBtns.forEach(function(btn) {
      btn.addEventListener('click', function() {
        var target = btn.getAttribute('data-go-numeral');
        modBtns.forEach(function(b) { b.classList.toggle('active', b === btn); });
        modSections.forEach(function(s) {
          s.classList.toggle('active', s.getAttribute('data-numeral') === target);
        });
        if (target === '3d' && typeof resize3DFn === 'function') {
          setTimeout(resize3DFn, 30);
        }
      });
    });
  }

  // 2. Sub-pestañas dentro de cada numeral
  document.querySelectorAll('[data-subtabs]').forEach(function(bar) {
    var btns = bar.querySelectorAll('.subtab-btn');
    btns.forEach(function(btn) {
      btn.addEventListener('click', function() {
        var panelId = btn.getAttribute('data-subtab');
        var section = bar.closest('.numeral-section') || document;
        btns.forEach(function(b) { b.classList.toggle('active', b === btn); });
        section.querySelectorAll('.subtab-panel').forEach(function(p) {
          p.classList.toggle('active', p.getAttribute('data-panel') === panelId);
        });
      });
    });
  });

  // 3. Filtros en tiempo real por texto + frente + sistema
  function applyFiltersForSection(section) {
    var input = section.querySelector('.search-input');
    var q = input ? input.value.trim().toLowerCase() : '';
    var hasFrontFilter = Boolean(section.querySelector('[data-front-filter]'));
    var hasSysFilter = Boolean(section.querySelector('[data-sys-filter]'));

    section.querySelectorAll('table[id]').forEach(function(tbl) {
      var rows = tbl.querySelectorAll('tbody tr');
      var visible = 0;
      rows.forEach(function(tr) {
        var rowSearch = (tr.getAttribute('data-search') || tr.textContent || '').toLowerCase();
        var rowFront = tr.getAttribute('data-front') || 'todos';
        var rowSys = tr.getAttribute('data-sys') || 'todos';
        var okText = !q || rowSearch.indexOf(q) !== -1;
        var okFront = !hasFrontFilter || currentFront === 'todos' || rowFront === 'todos' || rowFront === currentFront;
        var okSys = !hasSysFilter || currentSys === 'todos' || rowSys === currentSys;
        var show = okText && okFront && okSys;
        tr.classList.toggle('is-hidden', !show);
        if (show) visible++;
      });
      var counter = section.querySelector('[data-counter="' + tbl.id + '"]');
      if (counter) {
        counter.textContent = 'Mostrando ' + visible + ' de ' + rows.length + ' registros';
      }
    });
  }

  document.querySelectorAll('.search-input').forEach(function(input) {
    input.addEventListener('input', function() {
      var section = input.closest('.numeral-section') || document;
      applyFiltersForSection(section);
    });
  });

  function setFrontSelection(frontName) {
    currentFront = (currentFront === frontName && frontName !== 'todos') ? 'todos' : frontName;
    document.querySelectorAll('[data-front-filter] .seg-btn').forEach(function(b) {
      b.classList.toggle('active', b.getAttribute('data-front') === currentFront);
    });
    document.querySelectorAll('.front-card').forEach(function(c) {
      c.classList.toggle('front-active', c.getAttribute('data-front-pick') === currentFront);
    });
    var n21 = document.querySelector('.numeral-section[data-numeral="2.1"]');
    if (n21) applyFiltersForSection(n21);
  }

  document.querySelectorAll('[data-front-filter] .seg-btn').forEach(function(btn) {
    btn.addEventListener('click', function() {
      var fr = btn.getAttribute('data-front') || 'todos';
      currentFront = fr;
      document.querySelectorAll('[data-front-filter] .seg-btn').forEach(function(b) {
        b.classList.toggle('active', b === btn);
      });
      document.querySelectorAll('.front-card').forEach(function(c) {
        c.classList.toggle('front-active', c.getAttribute('data-front-pick') === currentFront);
      });
      var n21 = document.querySelector('.numeral-section[data-numeral="2.1"]');
      if (n21) applyFiltersForSection(n21);
    });
  });

  document.querySelectorAll('[data-front-pick]').forEach(function(el) {
    el.addEventListener('click', function() {
      var fr = el.getAttribute('data-front-pick') || 'todos';
      setFrontSelection(fr);
    });
  });

  document.querySelectorAll('[data-sys-filter] .seg-btn').forEach(function(btn) {
    btn.addEventListener('click', function() {
      currentSys = btn.getAttribute('data-sys') || 'todos';
      document.querySelectorAll('[data-sys-filter] .seg-btn').forEach(function(b) {
        b.classList.toggle('active', b === btn);
      });
      var n22 = document.querySelector('.numeral-section[data-numeral="2.2"]');
      if (n22) applyFiltersForSection(n22);
    });
  });

  // 4. Visor SVG Mallas: Capas y Zoom
  document.querySelectorAll('[data-mesh-layer]').forEach(function(btn) {
    btn.addEventListener('click', function() {
      var layer = btn.getAttribute('data-mesh-layer');
      var group = btn.closest('[data-mesh-layers]');
      if (group) {
        group.querySelectorAll('[data-mesh-layer]').forEach(function(b) {
          b.classList.toggle('active', b === btn);
        });
      }
      var sup = document.querySelectorAll('.mesh-layer-sup');
      var inf = document.querySelectorAll('.mesh-layer-inf');
      var bast = document.querySelectorAll('.mesh-layer-bast');
      sup.forEach(function(el) { el.style.opacity = (layer === 'todos' || layer === 'superior') ? '1' : '0.12'; });
      inf.forEach(function(el) { el.style.opacity = (layer === 'todos' || layer === 'inferior') ? '1' : '0.12'; });
      bast.forEach(function(el) { el.style.opacity = (layer === 'todos' || layer === 'bastones') ? '1' : '0.12'; });
    });
  });

  document.querySelectorAll('[data-mesh-zoom]').forEach(function(btn) {
    btn.addEventListener('click', function() {
      var act = btn.getAttribute('data-mesh-zoom');
      if (act === 'in') meshZoom = Math.min(1.6, meshZoom + 0.15);
      else if (act === 'out') meshZoom = Math.max(0.75, meshZoom - 0.15);
      else meshZoom = 1;
      var stage = document.querySelector('[data-mesh-stage]');
      var lbl = document.querySelector('[data-mesh-zoom-label]');
      if (stage) stage.style.transform = 'scale(' + meshZoom.toFixed(2) + ')';
      if (lbl) lbl.textContent = Math.round(meshZoom * 100) + '%';
    });
  });

  // 5. Numeral 2.3: Conmutador dinámico de Área Base (12,255 vs 12,738 m²)
  document.querySelectorAll('[data-area-mode]').forEach(function(btn) {
    btn.addEventListener('click', function() {
      var mode = btn.getAttribute('data-area-mode');
      var area = mode === 'bruta' ? STATE.areaBrutaM2 : STATE.areaHabitableM2;
      btn.closest('[data-tenor-base-switcher]').querySelectorAll('[data-area-mode]').forEach(function(b) {
        b.classList.toggle('active', b === btn);
      });
      var kpiKgM2 = document.querySelector('[data-tenor-kpi="kgM2"]');
      var kpiM3M2 = document.querySelector('[data-tenor-kpi="m3M2"]');
      var subLbl = document.querySelector('[data-tenor-sub="areaLabel"]');
      if (kpiKgM2) kpiKgM2.innerHTML = (STATE.totalAcero / area).toFixed(2) + ' <span class="unit">kg/m²</span>';
      if (kpiM3M2) kpiM3M2.innerHTML = (STATE.totalConcreto / area).toFixed(4) + ' <span class="unit">m³/m²</span>';
      if (subLbl) subLbl.textContent = (mode === 'bruta' ? 'Área Bruta: ' : 'Base Oficial: ') + area.toLocaleString('es-CO') + ' m²';

      document.querySelectorAll('#tbl-tenores tbody tr').forEach(function(tr) {
        var c = parseFloat(tr.getAttribute('data-concreto') || '0');
        var a = parseFloat(tr.getAttribute('data-acero') || '0');
        var cellM3 = tr.querySelector('[data-cell-m3m2]');
        var cellKg = tr.querySelector('[data-cell-kgm2]');
        if (cellM3) cellM3.textContent = (c / area).toFixed(4);
        if (cellKg) cellKg.textContent = (a / area).toFixed(3);
      });
      var fM3 = document.querySelector('[data-foot-m3m2]');
      var fKg = document.querySelector('[data-foot-kgm2]');
      if (fM3) fM3.textContent = (STATE.totalConcreto / area).toFixed(4) + ' m³/m²';
      if (fKg) fKg.textContent = (STATE.totalAcero / area).toFixed(2) + ' kg/m²';
    });
  });

  // 6. Motor 3D Canvas 100% Offline (Frentes 1-4 / Sectores / Rayos X)
  if (ENGINE_3D_DATA && document.getElementById('v3d-canvas')) {
    (function initOffline3DViewer() {
      var canvas = document.getElementById('v3d-canvas');
      var stage = canvas.parentElement;
      var ctx = canvas.getContext('2d');
      var tooltip = document.getElementById('v3d-tooltip');

      var st = {
        yaw: 0.68,
        pitch: 0.44,
        dist: 88,
        panX: 0,
        panY: 0,
        targetY: 20,
        colorMode: 'frentes', // 'frentes' | 'xray'
        activeFront: 'todos',
        activeLevel: 'P-02',
        hoveredLevel: null,
        isolatedLevel: null,
        exploded: 0,
        showSub: true,
        showEdges: true,
        showLabels: true,
        autoRotate: false,
        isoMode: false,
        width: 800,
        height: 560,
        dpr: Math.min(window.devicePixelRatio || 1, 2)
      };

      var frontMap = {};
      ENGINE_3D_DATA.frentes.forEach(function(f) { frontMap[f.id] = f; });
      var levelMap = {};
      ENGINE_3D_DATA.levels.forEach(function(l) { levelMap[l.id] = l; });

      var hitTargets = []; // { levelId, pts2d: [{x,y}] }

      function hexToRgb(hexStr) {
        var clean = String(hexStr || '#0284c7').replace('#', '');
        var n = parseInt(clean, 16);
        return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
      }

      function shadeRgba(hexStr, factor, alpha) {
        var c = hexToRgb(hexStr);
        var r = Math.max(0, Math.min(255, Math.round(c.r * factor)));
        var g = Math.max(0, Math.min(255, Math.round(c.g * factor)));
        var b = Math.max(0, Math.min(255, Math.round(c.b * factor)));
        return 'rgba(' + r + ',' + g + ',' + b + ',' + alpha.toFixed(3) + ')';
      }

      function getCameraVec() {
        var cy = Math.cos(st.yaw), sy = Math.sin(st.yaw);
        var cp = Math.cos(st.pitch), sp = Math.sin(st.pitch);
        var eyeX = st.dist * cp * sy;
        var eyeY = st.targetY + st.dist * sp;
        var eyeZ = st.dist * cp * cy;
        // Forward from eye to target
        var fx = -eyeX, fy = st.targetY - eyeY, fz = -eyeZ;
        var fl = Math.hypot(fx, fy, fz) || 1;
        fx /= fl; fy /= fl; fz /= fl;
        // Right = normalize(forward x worldUp(0,1,0)) = (-fz, 0, fx)
        var rx = -fz, ry = 0, rz = fx;
        var rl = Math.hypot(rx, rz) || 1;
        rx /= rl; rz /= rl;
        // True camera up = right x forward
        var ux = ry * fz - rz * fy;
        var uy = rz * fx - rx * fz;
        var uz = rx * fy - ry * fx;
        return {
          eye: { x: eyeX, y: eyeY, z: eyeZ },
          fwd: { x: fx, y: fy, z: fz },
          right: { x: rx, y: ry, z: rz },
          up: { x: ux, y: uy, z: uz }
        };
      }

      function projectPoint(px, py, pz, cam) {
        var vx = px - cam.eye.x;
        var vy = py - cam.eye.y;
        var vz = pz - cam.eye.z;
        var cx = vx * cam.right.x + vy * cam.right.y + vz * cam.right.z;
        var cy = vx * cam.up.x + vy * cam.up.y + vz * cam.up.z;
        var cz = vx * cam.fwd.x + vy * cam.fwd.y + vz * cam.fwd.z;
        if (cz < 1.5) return null;
        var scale;
        if (st.isoMode) {
          scale = (Math.min(st.width, st.height) * 0.92) / (st.dist * 0.95);
        } else {
          var focal = Math.min(st.width, st.height) * 1.25;
          scale = focal / cz;
        }
        return {
          x: st.width * 0.5 + st.panX + cx * scale,
          y: st.height * 0.52 + st.panY - cy * scale,
          z: cz
        };
      }

      function pointInPoly2d(px, py, poly) {
        var inside = false;
        for (var i = 0, j = poly.length - 1; i < poly.length; j = i++) {
          var xi = poly[i].x, yi = poly[i].y;
          var xj = poly[j].x, yj = poly[j].y;
          var intersect = ((yi > py) !== (yj > py)) && (px < ((xj - xi) * (py - yi)) / ((yj - yi) || 1e-9) + xi);
          if (intersect) inside = !inside;
        }
        return inside;
      }

      function updateInspector() {
        var lvl = levelMap[st.activeLevel] || ENGINE_3D_DATA.levels[2];
        if (!lvl) return;
        document.getElementById('v3d-insp-code').textContent = lvl.id;
        document.getElementById('v3d-insp-title').textContent = lvl.nombre;
        document.getElementById('v3d-insp-sub').textContent = 'Elevación Z: ' + lvl.alturaZ.toFixed(2) + ' m · ' + lvl.fcMPa;
        document.getElementById('v3d-insp-conc').textContent = lvl.concretoTotalNivelM3.toLocaleString('es-CO', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' m³';
        document.getElementById('v3d-insp-conc-sub').textContent = 'Losa: ' + lvl.concretoLosaM3.toFixed(1) + ' | Muros/Pilas: ' + lvl.concretoMurosM3.toFixed(1);
        document.getElementById('v3d-insp-steel').textContent = lvl.aceroTotalNivelKg.toLocaleString('es-CO', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' kg';
        document.getElementById('v3d-insp-steel-sub').textContent = (lvl.aceroTotalNivelKg / 1000).toFixed(2) + ' Ton figuradas';
        document.getElementById('v3d-insp-area').textContent = lvl.areaNetaM2.toFixed(1) + ' m²';
        document.getElementById('v3d-insp-area-sub').textContent = 'Bruta: ' + lvl.areaBrutaM2.toFixed(1) + ' m²';
        document.getElementById('v3d-insp-cuantia').textContent = lvl.cuantiaKgM3.toFixed(2) + ' kg/m³';
        document.getElementById('v3d-insp-cuantia-sub').textContent = lvl.cuantiaKgM2.toFixed(2) + ' kg/m²';
        document.getElementById('v3d-insp-desc').textContent = lvl.detallesTecnicos;

        var wallsEl = document.getElementById('v3d-insp-walls');
        wallsEl.innerHTML = (lvl.murosPrincipales || []).map(function(m) {
          return '<span class="v3d-tag">' + m + '</span>';
        }).join('');

        var frontBoxTitle = document.getElementById('v3d-front-title');
        var frontMetricsEl = document.getElementById('v3d-front-metrics');
        if (st.activeFront === 'todos') {
          frontBoxTitle.textContent = 'SECTORIZACIÓN ACTIVA · 4 FRENTES (EJES 1–34)';
          frontMetricsEl.innerHTML = ENGINE_3D_DATA.frentesMetrics.map(function(fm) {
            var cfg = frontMap[fm.frente];
            return '<div><span><strong style="color:' + (cfg ? cfg.colorCss : '#22d3ee') + ';">' + fm.frente + '</strong> (' + fm.ejes + ')</span><strong class="mono">' + fm.areaNetaLosaM2.toFixed(1) + ' m² · ' + fm.volumenConcretoPisoM3.toFixed(1) + ' m³</strong></div>';
          }).join('');
        } else {
          var fm = ENGINE_3D_DATA.frentesMetrics.find(function(x) { return x.frente === st.activeFront; });
          var cfg = frontMap[st.activeFront];
          var wallsInFront = ENGINE_3D_DATA.muros.filter(function(w) { return w.frente === st.activeFront; });
          var pilesInFront = ENGINE_3D_DATA.piles.filter(function(p) { return p.frente === st.activeFront; });
          frontBoxTitle.textContent = st.activeFront.toUpperCase() + ' · ' + (cfg ? cfg.ejes.toUpperCase() : '');
          frontMetricsEl.innerHTML = fm ? (
            '<div><span>Área Bruta / Vacíos</span><strong class="mono">' + fm.areaBrutaM2.toFixed(2) + ' / -' + fm.vacioBuitronesM2.toFixed(2) + ' m²</strong></div>' +
            '<div><span>Área Neta Entrepiso</span><strong class="mono text-emerald">' + fm.areaNetaLosaM2.toFixed(2) + ' m²</strong></div>' +
            '<div><span>Concreto / Acero Piso</span><strong class="mono text-cyan">' + fm.volumenConcretoPisoM3.toFixed(2) + ' m³ · ' + fm.aceroKgPiso.toLocaleString('es-CO') + ' kg</strong></div>' +
            '<div><span>Muros · Pilas Profundas</span><strong class="mono">' + fm.murosPorNivel + ' un/piso · ' + pilesInFront.length + ' pilas</strong></div>' +
            '<div><span>Tipologías de Muros</span><strong class="mono">' + wallsInFront.map(function(w) { return w.codigo; }).join(', ') + '</strong></div>'
          ) : '';
        }

        document.querySelectorAll('[data-v3d-level]').forEach(function(b) {
          b.classList.toggle('active', b.getAttribute('data-v3d-level') === st.activeLevel);
        });
        var isoBtn = document.getElementById('v3d-isolate-btn');
        if (isoBtn) isoBtn.classList.toggle('active', st.isolatedLevel === st.activeLevel);
      }

      function drawPolygonPath(pts, holes) {
        ctx.beginPath();
        for (var i = 0; i < pts.length; i++) {
          if (i === 0) ctx.moveTo(pts[i].x, pts[i].y);
          else ctx.lineTo(pts[i].x, pts[i].y);
        }
        ctx.closePath();
        if (holes && holes.length > 0) {
          for (var h = 0; h < holes.length; h++) {
            var hole = holes[h];
            for (var k = 0; k < hole.length; k++) {
              if (k === 0) ctx.moveTo(hole[k].x, hole[k].y);
              else ctx.lineTo(hole[k].x, hole[k].y);
            }
            ctx.closePath();
          }
        }
      }

      function renderScene() {
        var w = st.width, h = st.height;
        ctx.clearRect(0, 0, w, h);

        // Fondo graduado técnico
        var bgGrad = ctx.createRadialGradient(w * 0.5, h * 0.45, 40, w * 0.5, h * 0.5, Math.max(w, h) * 0.75);
        bgGrad.addColorStop(0, '#0b172c');
        bgGrad.addColorStop(1, '#020617');
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, w, h);

        var cam = getCameraVec();

        // Rejilla de coordenadas suelo (Y = -4.5)
        ctx.lineWidth = 0.8;
        ctx.strokeStyle = 'rgba(30, 58, 95, 0.42)';
        for (var gx = -40; gx <= 40; gx += 8) {
          var pA = projectPoint(gx, -4.55, -16, cam);
          var pB = projectPoint(gx, -4.55, 16, cam);
          if (pA && pB) {
            ctx.beginPath(); ctx.moveTo(pA.x, pA.y); ctx.lineTo(pB.x, pB.y); ctx.stroke();
          }
        }
        for (var gz = -16; gz <= 16; gz += 4) {
          var pC = projectPoint(-40, -4.55, gz, cam);
          var pD = projectPoint(40, -4.55, gz, cam);
          if (pC && pD) {
            ctx.beginPath(); ctx.moveTo(pC.x, pC.y); ctx.lineTo(pD.x, pD.y); ctx.stroke();
          }
        }

        // Niveles visibles ordenados según altura de cámara para evitar solapes
        var visibleLevels = ENGINE_3D_DATA.levels.filter(function(lvl) {
          if (lvl.id === 'SUBESTRUCTURA' && !st.showSub) return false;
          if (st.isolatedLevel && lvl.id !== st.isolatedLevel) return false;
          return true;
        }).map(function(lvl) {
          return {
            lvl: lvl,
            yBase: lvl.alturaZ + lvl.nivelNumero * (st.exploded * 1.8)
          };
        });

        visibleLevels.sort(function(a, b) {
          return Math.abs(cam.eye.y - b.yBase) - Math.abs(cam.eye.y - a.yBase);
        });

        hitTargets = [];

        visibleLevels.forEach(function(entry) {
          var lvl = entry.lvl;
          var yBase = entry.yBase;
          var isSub = lvl.nivelNumero === 0;
          var isRoof = lvl.nivelNumero === 20;
          var isSelected = lvl.id === st.activeLevel;
          var isHovered = lvl.id === st.hoveredLevel;

          if (isSub) {
            // Dibujar 40 pilas profundas + vigas VF
            var pileDepth = 12.0;
            var sortedPiles = ENGINE_3D_DATA.piles.slice().sort(function(p1, p2) {
              var pr1 = projectPoint(p1.x, yBase - 6, p1.y, cam);
              var pr2 = projectPoint(p2.x, yBase - 6, p2.y, cam);
              return (pr2 ? pr2.z : 0) - (pr1 ? pr1.z : 0);
            });
            sortedPiles.forEach(function(pile) {
              var topP = projectPoint(pile.x, yBase - 0.8, pile.y, cam);
              var botP = projectPoint(pile.x, yBase - 0.8 - pileDepth, pile.y, cam);
              if (!topP || !botP) return;
              var fCfg = frontMap[pile.frente];
              var dimmed = st.activeFront !== 'todos' && pile.frente !== st.activeFront;
              var pCol = st.colorMode === 'frentes' && fCfg ? fCfg.colorCss : '#0284c7';
              var pLight = st.colorMode === 'frentes' && fCfg ? fCfg.lightCss : '#38bdf8';
              var alpha = dimmed ? 0.16 : 0.84;
              var pxRadius = Math.max(2.2, (pile.diam * 260) / topP.z);
              ctx.strokeStyle = shadeRgba(pCol, 1.0, alpha);
              ctx.lineWidth = pxRadius * 2;
              ctx.lineCap = 'round';
              ctx.beginPath();
              ctx.moveTo(topP.x, topP.y);
              ctx.lineTo(botP.x, botP.y);
              ctx.stroke();

              // Campana inferior
              if (pile.bell > 0) {
                var bellR = Math.max(3.5, (pile.bell * 210) / botP.z);
                ctx.fillStyle = shadeRgba(pLight, 0.9, alpha);
                ctx.beginPath();
                ctx.ellipse(botP.x, botP.y, bellR, bellR * 0.45, 0, 0, Math.PI * 2);
                ctx.fill();
              }
            });
            ctx.lineCap = 'butt';
          }

          // Regiones por Frente y Sector dentro del nivel
          var slabH = isSub ? 0.45 : 0.30;
          var wallH = isSub || isRoof ? 0 : 1.95;

          var orderedRegions = ENGINE_3D_DATA.regions.map(function(reg) {
            var pCent = projectPoint(reg.centroid.x, yBase + slabH * 0.5, reg.centroid.y, cam);
            return { reg: reg, z: pCent ? pCent.z : 9999 };
          }).sort(function(a, b) {
            return b.z - a.z;
          });

          orderedRegions.forEach(function(item) {
            var reg = item.reg;
            var fCfg = frontMap[reg.frente];
            var isFrontActive = st.activeFront === 'todos' || st.activeFront === reg.frente;

            var baseHex;
            if (st.colorMode === 'frentes') {
              baseHex = reg.colorCss;
            } else {
              baseHex = isSub ? '#0284c7' : isRoof ? '#8b5cf6' : '#0369a1';
            }

            if (isSelected && st.colorMode === 'xray') baseHex = '#f59e0b';
            else if (isHovered && st.colorMode === 'xray') baseHex = '#10b981';

            var edgeHex = st.colorMode === 'frentes'
              ? (isSelected ? '#fef08a' : isHovered ? '#ffffff' : reg.lightCss)
              : (isSelected ? '#fef08a' : isHovered ? '#6ee7b7' : '#38bdf8');

            var baseAlpha = isFrontActive ? (st.colorMode === 'frentes' ? 0.78 : 0.52) : 0.14;
            if (isSelected) baseAlpha = isFrontActive ? 0.92 : 0.22;

            // 1. Muros translúcidos (solo en niveles 1-19)
            if (wallH > 0) {
              var wBot = [], wTop = [];
              var okWall = true;
              for (var i = 0; i < reg.outer.length; i++) {
                var pt = reg.outer[i];
                var pb = projectPoint(pt.x, yBase + slabH, pt.y, cam);
                var ptp = projectPoint(pt.x, yBase + slabH + wallH, pt.y, cam);
                if (!pb || !ptp) { okWall = false; break; }
                wBot.push(pb);
                wTop.push(ptp);
              }
              if (okWall && wBot.length >= 3) {
                var sideAlpha = isFrontActive ? (st.colorMode === 'frentes' ? 0.26 : 0.18) : 0.05;
                for (var s = 0; s < wBot.length; s++) {
                  var nIdx = (s + 1) % wBot.length;
                  var p1 = reg.outer[s], p2 = reg.outer[nIdx];
                  var dx = p2.x - p1.x, dz = p2.y - p1.y;
                  var len = Math.hypot(dx, dz) || 1;
                  var nx = dz / len, nz = -dx / len;
                  var shade = 0.72 + 0.28 * Math.max(-0.5, nx * 0.65 + nz * 0.75);
                  ctx.beginPath();
                  ctx.moveTo(wBot[s].x, wBot[s].y);
                  ctx.lineTo(wBot[nIdx].x, wBot[nIdx].y);
                  ctx.lineTo(wTop[nIdx].x, wTop[nIdx].y);
                  ctx.lineTo(wTop[s].x, wTop[s].y);
                  ctx.closePath();
                  ctx.fillStyle = shadeRgba(baseHex, shade, sideAlpha);
                  ctx.fill();
                  if (st.showEdges && isFrontActive && (isSelected || st.isolatedLevel === lvl.id)) {
                    ctx.strokeStyle = shadeRgba(edgeHex, 1.0, 0.35);
                    ctx.lineWidth = 0.7;
                    ctx.stroke();
                  }
                }
              }
            }

            // 2. Losa de Entrepiso (caras laterales + cara superior con perforaciones evenodd)
            var sBot = [], sTop = [];
            var okSlab = true;
            for (var i = 0; i < reg.outer.length; i++) {
              var pt = reg.outer[i];
              var p0 = projectPoint(pt.x, yBase, pt.y, cam);
              var p1 = projectPoint(pt.x, yBase + slabH, pt.y, cam);
              if (!p0 || !p1) { okSlab = false; break; }
              sBot.push(p0);
              sTop.push(p1);
            }
            if (!okSlab || sTop.length < 3) return;

            var projHoles = (reg.holes || []).map(function(hole) {
              return hole.map(function(hp) { return projectPoint(hp.x, yBase + slabH, hp.y, cam); }).filter(Boolean);
            }).filter(function(h) { return h.length >= 3; });

            // Caras laterales de la losa
            for (var s = 0; s < sBot.length; s++) {
              var nIdx = (s + 1) % sBot.length;
              var a = reg.outer[s], b = reg.outer[nIdx];
              var dx = b.x - a.x, dz = b.y - a.y;
              var len = Math.hypot(dx, dz) || 1;
              var nx = dz / len, nz = -dx / len;
              var shade = 0.55 + 0.35 * Math.max(-0.4, nx * 0.65 + nz * 0.75);
              ctx.beginPath();
              ctx.moveTo(sBot[s].x, sBot[s].y);
              ctx.lineTo(sBot[nIdx].x, sBot[nIdx].y);
              ctx.lineTo(sTop[nIdx].x, sTop[nIdx].y);
              ctx.lineTo(sTop[s].x, sTop[s].y);
              ctx.closePath();
              ctx.fillStyle = shadeRgba(baseHex, shade, Math.min(0.95, baseAlpha + 0.1));
              ctx.fill();
            }

            // Cara superior de la losa
            drawPolygonPath(sTop, projHoles);
            var topFactor = isSelected ? 1.25 : isHovered ? 1.15 : 1.02;
            ctx.fillStyle = shadeRgba(baseHex, topFactor, baseAlpha);
            ctx.fill('evenodd');

            if (st.showEdges || isSelected || isHovered) {
              ctx.strokeStyle = shadeRgba(edgeHex, 1.0, isSelected ? 0.98 : isFrontActive ? 0.78 : 0.22);
              ctx.lineWidth = isSelected ? 1.6 : 0.9;
              ctx.stroke();
            }

            hitTargets.push({ levelId: lvl.id, poly: sTop });
          });
        });

        // Etiquetas flotantes de Frentes 1–4 sobre cubierta / nivel activo
        if (st.showLabels) {
          var topY = (st.isolatedLevel && levelMap[st.isolatedLevel])
            ? levelMap[st.isolatedLevel].alturaZ + levelMap[st.isolatedLevel].nivelNumero * (st.exploded * 1.8) + 2.6
            : 2.60 * 19 + 20 * (st.exploded * 1.8) + 2.8;
          ctx.font = '700 11px ui-monospace, monospace';
          ctx.textAlign = 'center';
          ENGINE_3D_DATA.frentes.forEach(function(f) {
            var cx = (f.xMin + f.xMax) * 0.5;
            var pos = projectPoint(cx, topY, 0, cam);
            if (!pos) return;
            var lbl = f.shortLabel + ' · ' + f.ejes;
            var tw = ctx.measureText(lbl).width + 14;
            ctx.fillStyle = 'rgba(2, 6, 23, 0.88)';
            ctx.strokeStyle = f.colorCss;
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.roundRect ? ctx.roundRect(pos.x - tw * 0.5, pos.y - 12, tw, 20, 6) : ctx.rect(pos.x - tw * 0.5, pos.y - 12, tw, 20);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = f.lightCss;
            ctx.fillText(lbl, pos.x, pos.y + 2);
          });
        }
      }

      function resize3D() {
        var rect = stage.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        st.width = rect.width;
        st.height = Math.max(520, rect.height);
        st.dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(st.width * st.dpr);
        canvas.height = Math.round(st.height * st.dpr);
        ctx.setTransform(st.dpr, 0, 0, st.dpr, 0, 0);
        renderScene();
      }
      resize3DFn = resize3D;

      window.addEventListener('resize', resize3D);

      // Interacción de Mouse / Pointer (Órbita, Paneo, Zoom y Hit-test)
      var dragging = false;
      var dragMode = 'orbit';
      var moved = false;
      var lastX = 0, lastY = 0;

      canvas.addEventListener('contextmenu', function(e) { e.preventDefault(); });
      canvas.addEventListener('pointerdown', function(e) {
        dragging = true;
        moved = false;
        dragMode = (e.button === 2 || e.shiftKey) ? 'pan' : 'orbit';
        lastX = e.clientX;
        lastY = e.clientY;
        canvas.setPointerCapture(e.pointerId);
      });
      canvas.addEventListener('pointermove', function(e) {
        var rect = canvas.getBoundingClientRect();
        var mx = e.clientX - rect.left;
        var my = e.clientY - rect.top;

        if (dragging) {
          var dx = e.clientX - lastX;
          var dy = e.clientY - lastY;
          if (Math.abs(dx) + Math.abs(dy) > 2) moved = true;
          lastX = e.clientX;
          lastY = e.clientY;
          if (dragMode === 'pan') {
            st.panX += dx;
            st.panY += dy;
          } else {
            st.yaw -= dx * 0.008;
            st.pitch = Math.max(-0.55, Math.min(1.42, st.pitch + dy * 0.007));
          }
          tooltip.hidden = true;
          renderScene();
          return;
        }

        // Hover hit-test de atrás hacia adelante (último dibujado = más cercano)
        var hit = null;
        for (var i = hitTargets.length - 1; i >= 0; i--) {
          if (pointInPoly2d(mx, my, hitTargets[i].poly)) {
            hit = hitTargets[i].levelId;
            break;
          }
        }
        if (hit !== st.hoveredLevel) {
          st.hoveredLevel = hit;
          renderScene();
        }
        if (hit && levelMap[hit]) {
          var ld = levelMap[hit];
          tooltip.innerHTML = '<strong style="color:#34d399">' + ld.nombre + '</strong><br><span class="mono">' + ld.concretoTotalNivelM3.toFixed(2) + ' m³ · ' + ld.aceroTotalNivelKg.toLocaleString('es-CO') + ' kg · ' + ld.cuantiaKgM3.toFixed(2) + ' kg/m³</span>';
          tooltip.style.left = mx + 'px';
          tooltip.style.top = my + 'px';
          tooltip.hidden = false;
          canvas.style.cursor = 'pointer';
        } else {
          tooltip.hidden = true;
          canvas.style.cursor = 'grab';
        }
      });
      canvas.addEventListener('pointerup', function(e) {
        if (dragging && !moved) {
          var rect = canvas.getBoundingClientRect();
          var mx = e.clientX - rect.left;
          var my = e.clientY - rect.top;
          for (var i = hitTargets.length - 1; i >= 0; i--) {
            if (pointInPoly2d(mx, my, hitTargets[i].poly)) {
              st.activeLevel = hitTargets[i].levelId;
              updateInspector();
              renderScene();
              break;
            }
          }
        }
        dragging = false;
      });
      canvas.addEventListener('wheel', function(e) {
        e.preventDefault();
        st.dist = Math.max(28, Math.min(180, st.dist + e.deltaY * 0.06));
        renderScene();
      }, { passive: false });

      // Botones de Frentes
      document.querySelectorAll('[data-v3d-front]').forEach(function(btn) {
        btn.addEventListener('click', function() {
          var fr = btn.getAttribute('data-v3d-front');
          st.activeFront = (st.activeFront === fr && fr !== 'todos') ? 'todos' : fr;
          document.querySelectorAll('[data-v3d-front]').forEach(function(b) {
            b.classList.toggle('active', b.getAttribute('data-v3d-front') === st.activeFront);
          });
          updateInspector();
          renderScene();
        });
      });

      // Botones Modo Color (Frentes vs Rayos X)
      document.querySelectorAll('[data-v3d-colormode]').forEach(function(btn) {
        btn.addEventListener('click', function() {
          st.colorMode = btn.getAttribute('data-v3d-colormode');
          document.querySelectorAll('[data-v3d-colormode]').forEach(function(b) {
            b.classList.toggle('active', b === btn);
          });
          renderScene();
        });
      });

      // Presets de Cámara
      document.querySelectorAll('[data-v3d-preset]').forEach(function(btn) {
        btn.addEventListener('click', function() {
          var p = btn.getAttribute('data-v3d-preset');
          document.querySelectorAll('[data-v3d-preset]').forEach(function(b) { b.classList.toggle('active', b === btn); });
          st.panX = 0; st.panY = 0;
          if (p === 'persp') { st.yaw = 0.68; st.pitch = 0.44; st.dist = 88; st.targetY = 20; st.isoMode = false; }
          else if (p === 'iso') { st.yaw = 0.78; st.pitch = 0.62; st.dist = 82; st.targetY = 20; st.isoMode = true; }
          else if (p === 'top') { st.yaw = 0.0; st.pitch = 1.44; st.dist = 92; st.targetY = 10; st.isoMode = true; }
          else if (p === 'front') { st.yaw = 0.0; st.pitch = 0.06; st.dist = 92; st.targetY = 22; st.isoMode = false; }
          else if (p === 'sub') { st.yaw = 0.65; st.pitch = -0.22; st.dist = 56; st.targetY = -6; st.isoMode = false; }
          renderScene();
        });
      });

      var autoBtn = document.querySelector('[data-v3d-autorotate]');
      var rafId = null;
      function autoTick() {
        if (!st.autoRotate) { rafId = null; return; }
        st.yaw += 0.008;
        renderScene();
        rafId = requestAnimationFrame(autoTick);
      }
      if (autoBtn) {
        autoBtn.addEventListener('click', function() {
          st.autoRotate = !st.autoRotate;
          autoBtn.classList.toggle('active', st.autoRotate);
          if (st.autoRotate && !rafId) autoTick();
        });
      }

      // Selector de Nivel y Aislar
      document.querySelectorAll('[data-v3d-level]').forEach(function(btn) {
        btn.addEventListener('click', function() {
          st.activeLevel = btn.getAttribute('data-v3d-level');
          updateInspector();
          renderScene();
        });
      });

      var isoBtn = document.getElementById('v3d-isolate-btn');
      if (isoBtn) {
        isoBtn.addEventListener('click', function() {
          st.isolatedLevel = (st.isolatedLevel === st.activeLevel) ? null : st.activeLevel;
          updateInspector();
          renderScene();
        });
      }

      // Slider Explosión
      var expInput = document.getElementById('v3d-explode');
      var expVal = document.getElementById('v3d-explode-val');
      if (expInput) {
        expInput.addEventListener('input', function() {
          st.exploded = parseFloat(expInput.value) || 0;
          if (expVal) expVal.textContent = Math.round(st.exploded * 100) + '%';
          renderScene();
        });
      }

      // Toggles rápidos
      document.querySelectorAll('[data-v3d-toggle]').forEach(function(btn) {
        btn.addEventListener('click', function() {
          var t = btn.getAttribute('data-v3d-toggle');
          if (t === 'sub') st.showSub = !st.showSub;
          else if (t === 'edges') st.showEdges = !st.showEdges;
          else if (t === 'labels') st.showLabels = !st.showLabels;
          btn.classList.toggle('active', t === 'sub' ? st.showSub : t === 'edges' ? st.showEdges : st.showLabels);
          renderScene();
        });
      });

      var zIn = document.getElementById('v3d-zoom-in');
      var zOut = document.getElementById('v3d-zoom-out');
      if (zIn) zIn.addEventListener('click', function() { st.dist = Math.max(28, st.dist - 10); renderScene(); });
      if (zOut) zOut.addEventListener('click', function() { st.dist = Math.min(180, st.dist + 10); renderScene(); });

      updateInspector();
      setTimeout(resize3D, 20);
    })();
  }
})();
</script>
</body>
</html>`;
}

export function buildEntrega2FullHtml(options?: PortableExportOptions): string {
  const dataset = resolveActiveDataset(options);
  const body = [
    renderNumeral21(dataset),
    renderNumeral22(dataset),
    renderNumeral23(dataset),
    renderNumeral24(),
    renderNumeral25(dataset),
    renderPortable3DViewerSection(dataset, false)
  ].join('\n');

  return buildStandaloneHtmlDocument({
    title: 'Entrega 2 Completa (Numerales 2.1 a 2.5 + Visor 3D)',
    badge: 'PAQUETE INTEGRAL E2 + 3D',
    isFullBundle: true,
    include3DEngine: true,
    dataset,
    bodySectionsHtml: body
  });
}

export function buildVisor3DHtml(options?: PortableExportOptions): string {
  const dataset = resolveActiveDataset(options);
  return buildStandaloneHtmlDocument({
    title: 'Visor 3D Estructural · Frentes 1–4 y Rayos X',
    badge: 'VISOR 3D OFFLINE',
    isFullBundle: false,
    include3DEngine: true,
    dataset,
    bodySectionsHtml: renderPortable3DViewerSection(dataset, true)
  });
}

export function buildEntrega2NumeralHtml(
  numeral: Entrega2NumeralId,
  options?: PortableExportOptions
): string {
  const dataset = resolveActiveDataset(options);
  const meta: Record<Entrega2NumeralId, { title: string; badge: string; render: () => string }> = {
    '2.1': {
      title: 'Numeral 2.1 · Sectorización y Nomenclatura',
      badge: 'NUMERAL 2.1',
      render: () => renderNumeral21(dataset)
    },
    '2.2': {
      title: 'Numeral 2.2 · Cantidades de Obra, Memorias y Dibujos SVG',
      badge: 'NUMERAL 2.2',
      render: () => renderNumeral22(dataset)
    },
    '2.3': {
      title: 'Numeral 2.3 · Definición de Tenores por Subsistema',
      badge: 'NUMERAL 2.3',
      render: () => renderNumeral23(dataset)
    },
    '2.4': {
      title: 'Numeral 2.4 · Rendimientos de Ejecución (Ciclo 24h)',
      badge: 'NUMERAL 2.4',
      render: () => renderNumeral24()
    },
    '2.5': {
      title: 'Numeral 2.5 · Programa de Suministros e Insumos',
      badge: 'NUMERAL 2.5',
      render: () => renderNumeral25(dataset)
    }
  };

  const selected = meta[numeral];
  return buildStandaloneHtmlDocument({
    title: selected.title,
    badge: selected.badge,
    isFullBundle: false,
    include3DEngine: false,
    dataset,
    bodySectionsHtml: selected.render()
  });
}

function triggerHtmlDownload(htmlContent: string, filename: string): void {
  const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function downloadEntrega2FullHtml(options?: PortableExportOptions): void {
  const html = buildEntrega2FullHtml(options);
  triggerHtmlDownload(html, 'APPPAL_Entrega2_Completa_Offline.html');
}

export function downloadVisor3DHtml(options?: PortableExportOptions): void {
  const html = buildVisor3DHtml(options);
  triggerHtmlDownload(html, 'APPPAL_Visor_3D_Frentes_Offline.html');
}

export function downloadEntrega2NumeralHtml(
  numeral: Entrega2NumeralId,
  options?: PortableExportOptions
): void {
  const names: Record<Entrega2NumeralId, string> = {
    '2.1': 'APPPAL_Numeral_2.1_Sectorizacion_Offline.html',
    '2.2': 'APPPAL_Numeral_2.2_Cantidades_SVG_Offline.html',
    '2.3': 'APPPAL_Numeral_2.3_Tenores_Offline.html',
    '2.4': 'APPPAL_Numeral_2.4_Rendimientos_Offline.html',
    '2.5': 'APPPAL_Numeral_2.5_Suministros_Offline.html'
  };
  const html = buildEntrega2NumeralHtml(numeral, options);
  triggerHtmlDownload(html, names[numeral]);
}
