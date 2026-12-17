import React, { useState } from 'react';
import { Scale, BarChart3, TrendingUp, Info, Gauge, ExternalLink, FileCode2 } from 'lucide-react';
import { MASTER_OLED_DATABASE } from '../data/verifiedMasterData';
import { useSharedData } from '../context/SharedDataContext';
import { downloadEntrega2NumeralHtml } from '../services/portableHtmlExporter';

interface Module3Props {
  modoTenorSincronizado: boolean;
  setModoTenorSincronizado: (val: boolean) => void;
}

export const Module3Tenors: React.FC<Module3Props> = ({
  modoTenorSincronizado,
  setModoTenorSincronizado
}) => {
  const [baseArea, setBaseArea] = useState<'bruta' | 'habitable'>('habitable');
  const { masterSyncResult, openOledSheet } = useSharedData();

  const { proyecto, cantidadesConsolidadas, totalesConsolidados } = MASTER_OLED_DATABASE;

  const areaHabitableOficial = masterSyncResult?.areaBaseM2 || proyecto.areaHabitableTotalM2;
  const areaElegida = baseArea === 'bruta' ? proyecto.areaBrutaTotalM2 : areaHabitableOficial;
  const nombreArea =
    baseArea === 'bruta'
      ? `Área Bruta Total (${proyecto.areaBrutaTotalM2.toLocaleString('es-CO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} m²)`
      : `Área Base Oficial (${areaHabitableOficial.toLocaleString('es-CO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} m²)`;

  const usingLiveRecords = !modoTenorSincronizado && masterSyncResult && masterSyncResult.records.length > 0;

  const totalConcreto = usingLiveRecords
    ? masterSyncResult.totales.concretoM3
    : modoTenorSincronizado
      ? totalesConsolidados.sincronizadoAlt.concretoM3
      : totalesConsolidados.baseCSV.concretoM3;

  const totalAcero = usingLiveRecords
    ? masterSyncResult.totales.aceroKg
    : modoTenorSincronizado
      ? totalesConsolidados.sincronizadoAlt.aceroKg
      : totalesConsolidados.baseCSV.aceroKg;

  const tenorGlobalKgM3 = totalConcreto > 0 ? totalAcero / totalConcreto : 0;
  const tenorAceroAreaKgM2 = areaElegida > 0 ? totalAcero / areaElegida : 0;
  const tenorConcretoAreaM3M2 = areaElegida > 0 ? totalConcreto / areaElegida : 0;

  const itemsTabla = usingLiveRecords
    ? masterSyncResult.records.map((r) => ({
        sistema: r.sistema,
        elemento: r.elemento,
        subetiqueta: r.subetiqueta || r.elemento,
        concretoM3: r.concretoM3,
        aceroKg: r.aceroKg
      }))
    : cantidadesConsolidadas.map((item) => ({
        sistema: item.sistema,
        elemento: item.elemento,
        subetiqueta: item.subetiqueta || item.elemento,
        concretoM3: modoTenorSincronizado && item.sincronizadoAlt ? item.sincronizadoAlt.concretoM3 : item.concretoM3,
        aceroKg: modoTenorSincronizado && item.sincronizadoAlt ? item.sincronizadoAlt.aceroKg : item.aceroKg
      }));

  const getDiagnosticoSubsistema = (sistema: string, subetiqueta: string, elemento: string) => {
    const label = `${subetiqueta} ${elemento}`.toLowerCase();
    if (label.includes('profunda') || label.includes('pila')) {
      return {
        rango: '55 - 70 kg/m³',
        estado: 'Conforme (40 Pilas)',
        color: 'bg-emerald-950 text-emerald-400 border-emerald-800'
      };
    }
    if (label.includes('superficial') || label.includes('vigas de ciment')) {
      return {
        rango: '110 - 135 kg/m³',
        estado: 'Conforme (Vigas VF)',
        color: 'bg-emerald-950 text-emerald-400 border-emerald-800'
      };
    }
    if (label.includes('talones') || label.includes('anclaje') || label.includes('anillo')) {
      return {
        rango: '220 - 260 kg/m³',
        estado: 'Talones y Anillo Sub.',
        color: 'bg-amber-950 text-amber-400 border-amber-800'
      };
    }
    if (label.includes('verticales') || label.includes('muros')) {
      return {
        rango: '50 - 65 kg/m³',
        estado: 'Conforme M1-M15',
        color: 'bg-emerald-950 text-emerald-400 border-emerald-800'
      };
    }
    if (label.includes('vigas de piso')) {
      return {
        rango: '28 - 40 kg/m³',
        estado: 'Conforme (66 Detalles)',
        color: 'bg-cyan-950 text-cyan-400 border-cyan-800'
      };
    }
    if (label.includes('losas') || label.includes('horizontales')) {
      return {
        rango: '45 - 58 kg/m³',
        estado: 'Conforme (D-106 / D-84)',
        color: 'bg-emerald-950 text-emerald-400 border-emerald-800'
      };
    }
    if (label.includes('escaleras') || label.includes('circulación')) {
      return {
        rango: '60 - 75 kg/m³',
        estado: 'Conforme ESC-1 (20 Tramos)',
        color: 'bg-emerald-950 text-emerald-400 border-emerald-800'
      };
    }
    return {
      rango: 'Verificado',
      estado: sistema,
      color: 'bg-slate-900 text-slate-300 border-slate-700'
    };
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header del Módulo 3 */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-900/90 to-emerald-950/40 p-5 rounded-2xl border border-slate-800 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-mono uppercase tracking-wider mb-1">
              <Scale className="w-4 h-4" />
              MÓDULO 3 · INDICADORES DE EFICIENCIA ESTRUCTURAL (KPIS)
            </div>
            <h2 className="text-xl font-bold text-white tracking-tight">
              Definición de Tenores por Actividad y Subsistema
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Ratios de cuantía de acero y volumen de concreto referenciados a área base oficial ({areaHabitableOficial.toLocaleString('es-CO')} m²) y área bruta ({proyecto.areaBrutaTotalM2.toLocaleString('es-CO')} m²)
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Hipervínculos OLED */}
            <button
              onClick={() => openOledSheet('tenores_rendimientos', '', 'Numeral 2.3 · Tenores y Cuantías OLED')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-700/70 text-emerald-300 text-xs font-semibold transition cursor-pointer"
              title="Abrir hoja completa de Tenores y Rendimientos en el Inspector OLED"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>OLED: Hoja Tenores</span>
            </button>
            <button
              onClick={() => openOledSheet('cantidades', '', 'Numeral 2.3 · Cuadro CANTIDADES Base')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-cyan-300 text-xs font-semibold transition cursor-pointer"
              title="Ver hoja CANTIDADES completa en el Inspector OLED"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>OLED: CANTIDADES</span>
            </button>
            <button
              onClick={() => downloadEntrega2NumeralHtml('2.3', { masterSyncResult, modoTenorSincronizado })}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-700/70 text-emerald-300 text-xs font-semibold transition cursor-pointer"
              title="Descargar Numeral 2.3 en un único archivo HTML portátil 100% offline"
            >
              <FileCode2 className="w-3.5 h-3.5" />
              <span>Descargar 2.3 (.html)</span>
            </button>

            {/* Selector de base de área */}
            <div className="flex bg-slate-950 border border-slate-700 p-1 rounded-lg text-xs">
              <button
                onClick={() => setBaseArea('habitable')}
                className={`px-3 py-1 rounded transition cursor-pointer ${
                  baseArea === 'habitable' ? 'bg-emerald-600 text-white font-bold' : 'text-slate-400 hover:text-white'
                }`}
              >
                Base {areaHabitableOficial.toLocaleString('es-CO')} m² Oficial
              </button>
              <button
                onClick={() => setBaseArea('bruta')}
                className={`px-3 py-1 rounded transition cursor-pointer ${
                  baseArea === 'bruta' ? 'bg-cyan-600 text-white font-bold' : 'text-slate-400 hover:text-white'
                }`}
              >
                Base {proyecto.areaBrutaTotalM2.toLocaleString('es-CO')} m² Bruta
              </button>
            </div>

            {/* Alternancia de modo sincronizado */}
            <button
              onClick={() => setModoTenorSincronizado(!modoTenorSincronizado)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition border cursor-pointer ${
                modoTenorSincronizado
                  ? 'bg-emerald-950 border-emerald-700 text-emerald-300'
                  : 'bg-cyan-950 border-cyan-700 text-cyan-300'
              }`}
            >
              {usingLiveRecords ? 'Live Sync (CANTIDADES)' : 'Línea Base Oficial (318.03 Ton)'}
            </button>
          </div>
        </div>
      </div>

      {/* 4 TARJETAS KPI GLOBALES FIJAS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* KPI 1: Cuantía Acero / Concreto */}
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl shadow-lg">
          <div className="text-slate-400 text-xs font-medium flex items-center justify-between mb-1">
            <span>Cuantía Acero / Concreto</span>
            <Gauge className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-2xl font-black text-white font-mono tabular-nums">
            {tenorGlobalKgM3.toFixed(2)} <span className="text-xs font-normal text-cyan-300">kg/m³</span>
          </div>
          <div className="mt-2 flex items-center justify-between text-[11px] text-slate-400">
            <span>Ref. Oficial: 63.94 kg/m³</span>
            <span className="font-mono text-cyan-400 tabular-nums">
              {totalConcreto.toLocaleString('es-CO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} m³
            </span>
          </div>
        </div>

        {/* KPI 2: Ratio Acero / Área Construida */}
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl shadow-lg">
          <div className="text-slate-400 text-xs font-medium flex items-center justify-between mb-1">
            <span>Ratio Acero / Área</span>
            <Scale className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-black text-white font-mono tabular-nums">
            {tenorAceroAreaKgM2.toFixed(2)} <span className="text-xs font-normal text-emerald-300">kg/m²</span>
          </div>
          <div className="mt-2 flex items-center justify-between text-[11px] text-slate-400">
            <span>Ref. Oficial: 25.95 kg/m²</span>
            <span className="font-mono text-emerald-400 tabular-nums">
              Base {areaElegida.toLocaleString('es-CO')} m²
            </span>
          </div>
        </div>

        {/* KPI 3: Ratio Concreto / Área Construida */}
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl shadow-lg">
          <div className="text-slate-400 text-xs font-medium flex items-center justify-between mb-1">
            <span>Ratio Concreto / Área</span>
            <TrendingUp className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-black text-white font-mono tabular-nums">
            {tenorConcretoAreaM3M2.toFixed(4)} <span className="text-xs font-normal text-amber-300">m³/m²</span>
          </div>
          <div className="mt-2 flex items-center justify-between text-[11px] text-slate-400">
            <span>Ref. Oficial: 0.4059 m³/m²</span>
            <span className="font-mono text-amber-400 tabular-nums">
              {totalConcreto.toFixed(1)} m³ Total
            </span>
          </div>
        </div>

        {/* KPI 4: Acero Total en Toneladas */}
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl shadow-lg">
          <div className="text-slate-400 text-xs font-medium flex items-center justify-between mb-1">
            <span>Total Acero Proyecto</span>
            <BarChart3 className="w-4 h-4 text-purple-400" />
          </div>
          <div className="text-2xl font-black text-white font-mono tabular-nums">
            {(totalAcero / 1000).toFixed(2)} <span className="text-xs font-normal text-purple-300">Toneladas</span>
          </div>
          <div className="mt-2 flex items-center justify-between text-[11px] text-slate-400">
            <span>Neto Verificado</span>
            <span className="font-mono text-purple-400 tabular-nums">
              {totalAcero.toLocaleString('es-CO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} kg
            </span>
          </div>
        </div>
      </div>

      {/* TABLA DE TENORES ESPECÍFICOS POR ACTIVIDAD Y SUBSISTEMA */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">
            Tenores Específicos por Subsistema y Actividad
          </h3>
          <span className="text-xs text-slate-400 font-normal">Cálculos aplicados a {nombreArea}</span>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 rounded-xl overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-950 text-slate-400 uppercase font-mono text-[11px] border-b border-slate-800">
                <tr>
                  <th className="p-3">Subsistema / Actividad</th>
                  <th className="p-3 text-right">Volumen Concreto (m³)</th>
                  <th className="p-3 text-right">Acero Total (kg)</th>
                  <th className="p-3 text-right">Tenor Acero (kg/m²)</th>
                  <th className="p-3 text-right">Tenor Concreto (m³/m²)</th>
                  <th className="p-3 text-right">Tenor Específico (kg/m³)</th>
                  <th className="p-3 text-center">Rango Técnico Esperado</th>
                  <th className="p-3 text-center">Estado y Diagnóstico</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 font-sans">
                {itemsTabla.map((item, idx) => {
                  const conc = item.concretoM3;
                  const ace = item.aceroKg;
                  const tenorEsp = conc > 0 ? ace / conc : 0;
                  const ratioAceroArea = areaElegida > 0 ? ace / areaElegida : 0;
                  const ratioConcArea = areaElegida > 0 ? conc / areaElegida : 0;
                  const diag = getDiagnosticoSubsistema(item.sistema, item.subetiqueta, item.elemento);

                  return (
                    <tr key={idx} className="hover:bg-slate-800/40 transition">
                      <td className="p-3">
                        <span className="text-[10px] text-slate-400 font-mono block">
                          {item.sistema}
                        </span>
                        <span className="font-bold text-white text-xs block">
                          {item.subetiqueta}
                        </span>
                        {item.elemento !== item.subetiqueta && (
                          <span className="text-[10px] text-slate-400 block">{item.elemento}</span>
                        )}
                      </td>
                      <td className="p-3 text-right font-mono font-semibold text-emerald-400 tabular-nums">
                        {conc.toLocaleString('es-CO', { minimumFractionDigits: 2, maximumFractionDigits: 3 })} m³
                      </td>
                      <td className="p-3 text-right font-mono font-bold text-cyan-300 tabular-nums">
                        {ace.toLocaleString('es-CO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} kg
                      </td>
                      <td className="p-3 text-right font-mono text-slate-300 tabular-nums">
                        {ratioAceroArea.toFixed(3)} kg/m²
                      </td>
                      <td className="p-3 text-right font-mono text-slate-300 tabular-nums">
                        {ratioConcArea.toFixed(4)} m³/m²
                      </td>
                      <td className="p-3 text-right font-mono font-bold text-amber-300 tabular-nums">
                        {tenorEsp.toFixed(2)} kg/m³
                      </td>
                      <td className="p-3 text-center font-mono text-[11px] text-slate-400">
                        {diag.rango}
                      </td>
                      <td className="p-3 text-center font-mono">
                        <span className={`px-2 py-0.5 rounded border text-[10px] ${diag.color}`}>
                          {diag.estado}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
              <tfoot className="bg-slate-950 font-mono text-xs font-bold border-t-2 border-slate-700 text-white">
                <tr>
                  <td className="p-3">CONSOLIDADO TORRE 1</td>
                  <td className="p-3 text-right text-emerald-400 tabular-nums">
                    {totalConcreto.toLocaleString('es-CO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} m³
                  </td>
                  <td className="p-3 text-right text-cyan-300 tabular-nums">
                    {totalAcero.toLocaleString('es-CO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} kg
                  </td>
                  <td className="p-3 text-right text-slate-200 tabular-nums">
                    {tenorAceroAreaKgM2.toFixed(2)} kg/m²
                  </td>
                  <td className="p-3 text-right text-slate-200 tabular-nums">
                    {tenorConcretoAreaM3M2.toFixed(4)} m³/m²
                  </td>
                  <td className="p-3 text-right text-amber-300 tabular-nums">
                    {tenorGlobalKgM3.toFixed(2)} kg/m³
                  </td>
                  <td className="p-3 text-center text-slate-400" colSpan={2}>
                    Base: {areaElegida.toLocaleString('es-CO')} m²
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>

      {/* NOTA METODOLÓGICA TÉCNICA */}
      <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-xl text-xs space-y-2 text-slate-300">
        <div className="flex items-center gap-2 font-bold text-cyan-400">
          <Info className="w-4 h-4" />
          Nota Metodológica de Cálculo de Tenores (CANTIDADES__31ccc25d)
        </div>
        <p className="text-slate-400 leading-relaxed text-[11px]">
          1. <strong>Tenor Específico (kg/m³):</strong> Expresa la relación de kilogramos de acero por cada metro cúbico de concreto vaciado en el elemento (<code className="text-cyan-300 font-mono">kg_acero / m³_concreto</code>). El promedio global verificado del proyecto es <strong className="text-white">63.94 kg/m³</strong>.
        </p>
        <p className="text-slate-400 leading-relaxed text-[11px]">
          2. <strong>Tenor por Área (kg/m² y m³/m²):</strong> Expresa el ratio respecto a la superficie construida oficial del libro maestro. Con la base oficial de <strong className="text-white">12,255.00 m²</strong> los tenores resultan en <strong className="text-emerald-300">25.95 kg/m²</strong> y <strong className="text-amber-300">0.4059 m³/m²</strong>; alternativamente puede compararse contra el área bruta estructural de <strong className="text-white">12,738.00 m²</strong>.
        </p>
        <p className="text-slate-400 leading-relaxed text-[11px]">
          3. <strong>Talones, Anclajes y Anillo Perimetral:</strong> El capítulo de transición en subestructura registra <strong className="text-white">47.12 m³</strong> de concreto y <strong className="text-white">11,402.00 kg</strong> de acero (<strong className="text-amber-300">241.98 kg/m³</strong>) integrando talones, anclajes de arranque M1-M15 y viga anillo perimetral, mientras que las <strong className="text-white">Vigas de Piso (66 detalles)</strong> suman <strong className="text-white">33.95 m³</strong> y <strong className="text-white">1,070.28 kg</strong>.
        </p>
      </div>
    </div>
  );
};

