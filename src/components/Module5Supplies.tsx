import React, { useState, useMemo } from 'react';
import { 
  Truck, 
  AlertTriangle, 
  Package, 
  Warehouse,
  ExternalLink,
  FileCode2
} from 'lucide-react';
import { MASTER_OLED_DATABASE, RebarScheduleItem, SiteMaterialStockItem } from '../data/verifiedMasterData';
import { useSharedData } from '../context/SharedDataContext';
import { downloadEntrega2NumeralHtml } from '../services/portableHtmlExporter';

export const Module5Supplies: React.FC = () => {
  const [seccionSuministro, setSeccionSuministro] = useState<'aceros' | 'planta' | 'frentes'>('aceros');
  const { openOledSheet, masterSyncResult } = useSharedData();

  const { 
    matrizAcerosPorDiametro: baseMatrizAceros, 
    alertaBarrasPesadas, 
    plantaSitioStocks, 
    suministrosFrentesObra, 
    totalesSuministrosGenerales 
  } = MASTER_OLED_DATABASE;

  const matrizAcerosPorDiametro = useMemo(
    () => masterSyncResult?.steelDiameters ?? baseMatrizAceros,
    [masterSyncResult?.steelDiameters, baseMatrizAceros]
  );

  const totalesAceros = useMemo(() => {
    const infra = matrizAcerosPorDiametro.reduce((s, r) => s + r.infraestructuraKg, 0);
    const superE = matrizAcerosPorDiametro.reduce((s, r) => s + r.superestructuraKg, 0);
    const total = matrizAcerosPorDiametro.reduce((s, r) => s + r.totalProyectoKg, 0);
    return { infra, superE, total, ton: total / 1000 };
  }, [matrizAcerosPorDiametro]);

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header del Módulo 5 */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-900/90 to-blue-950/40 p-5 rounded-2xl border border-slate-800 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-cyan-400 text-xs font-mono uppercase tracking-wider mb-1">
              <Truck className="w-4 h-4" />
              MÓDULO 5 · LOGÍSTICA DE COMPRAS Y SUMINISTROS
            </div>
            <h2 className="text-xl font-bold text-white tracking-tight">
              Programa de Suministros de Insumos, Acero y Concretos
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Garantía Cero Sobrantes de Acero Pesado · Consumos de Planta en Sitio y Buffers de Seguridad (3 Días)
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => openOledSheet('suministros', '', 'Numeral 2.5 · Hoja Suministros & Acero OLED')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-purple-950/80 hover:bg-purple-900 border border-purple-700/70 text-purple-300 text-xs font-semibold transition cursor-pointer"
              title="Abrir hoja completa de Suministros y Acero en el Inspector OLED"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>OLED: Hoja Suministros</span>
            </button>
            <button
              onClick={() => openOledSheet('cantidades', '', 'Numeral 2.5 · Cuadro CANTIDADES Base')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-cyan-300 text-xs font-semibold transition cursor-pointer"
              title="Ver hoja CANTIDADES completa en el Inspector OLED"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>OLED: CANTIDADES</span>
            </button>
            <button
              onClick={() => downloadEntrega2NumeralHtml('2.5', { masterSyncResult })}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-700/70 text-emerald-300 text-xs font-semibold transition cursor-pointer"
              title="Descargar Numeral 2.5 en un único archivo HTML portátil 100% offline"
            >
              <FileCode2 className="w-3.5 h-3.5" />
              <span>Descargar 2.5 (.html)</span>
            </button>

            <div className="flex bg-slate-950 border border-slate-700 p-1 rounded-lg text-xs">
              <button
                onClick={() => setSeccionSuministro('aceros')}
                className={`px-3 py-1.5 rounded transition cursor-pointer ${
                  seccionSuministro === 'aceros' ? 'bg-cyan-600 text-white font-bold' : 'text-slate-400 hover:text-white'
                }`}
              >
                Matriz Acero por Diámetros
              </button>
              <button
                onClick={() => setSeccionSuministro('planta')}
                className={`px-3 py-1.5 rounded transition cursor-pointer ${
                  seccionSuministro === 'planta' ? 'bg-cyan-600 text-white font-bold' : 'text-slate-400 hover:text-white'
                }`}
              >
                Stocks Mínimos Sitio
              </button>
              <button
                onClick={() => setSeccionSuministro('frentes')}
                className={`px-3 py-1.5 rounded transition cursor-pointer ${
                  seccionSuministro === 'frentes' ? 'bg-cyan-600 text-white font-bold' : 'text-slate-400 hover:text-white'
                }`}
              >
                Suministros por Frentes (CSV)
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* SECCIÓN 1: MATRIZ DEFINITIVA DE ACERO POR DIÁMETROS */}
      {seccionSuministro === 'aceros' && (
        <div className="space-y-4">
          {/* ALERTA LOGÍSTICA PARA EL CONTROL DE COMPRAS */}
          <div className="bg-amber-950/40 border border-amber-600/70 p-4 rounded-xl shadow-xl flex items-start gap-3">
            <AlertTriangle className="w-6 h-6 text-amber-400 flex-shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h3 className="text-sm font-black text-amber-300 uppercase tracking-wide flex items-center gap-2">
                ALERTA LOGÍSTICA OBLIGATORIA PARA EL CONTROL DE COMPRAS (GARANTÍA CERO SOBRANTES)
              </h3>
              <p className="text-xs text-slate-200 leading-relaxed">
                El bloque de barras pesadas (<strong>#6, #7, #8 y #10</strong>) suma un total estricto de{' '}
                <strong className="text-amber-300 font-mono tabular-nums">{alertaBarrasPesadas.totalKg.toLocaleString('es-CO')} kg ({alertaBarrasPesadas.totalToneladas} Toneladas)</strong>.
                Al concluir la <strong>Semana 4 (Cimentación Superficial)</strong>, el stock en el patio para estos diámetros específicos debe ser{' '}
                <span className="bg-amber-900/80 px-2 py-0.5 rounded font-mono text-white font-bold border border-amber-500">
                  EXACTAMENTE CERO (0 KG)
                </span>{' '}
                para evitar pérdidas por inactividad de material, dado que los muros portantes de superestructura no emplean ningún diámetro pesado.
              </p>
            </div>
          </div>

          {/* Cronograma Logístico de Talones, Anclajes y Anillo */}
          <div className="bg-slate-900 border border-slate-800 p-3.5 rounded-xl flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-3">
              <span className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/25">
                <Truck className="w-4 h-4" />
              </span>
              <div>
                <div className="font-bold text-white flex items-center gap-2">
                  <span>Logística de Talones, Anclajes y Anillo Perimetral (11,402.00 kg)</span>
                  <span className="text-[10px] font-mono bg-cyan-950 text-cyan-400 px-2 py-0.5 rounded border border-cyan-800">
                    Semanas 1-4 · Subestructura
                  </span>
                </div>
                <div className="text-[11px] text-slate-400 mt-0.5">
                  <strong>Lote Cimentación (47.12 m³ · 11,402.00 kg):</strong> Despachado en Semanas 1-4 para talones, anclajes de arranque de muros M1-M15 y viga anillo. |{' '}
                  <strong>Lote Superestructura (192,567.36 kg):</strong> Entregas semanales piso a piso (Semanas 5-24) para muros M1-M15, vigas de piso, losas y escaleras.
                </div>
              </div>
            </div>
            <div className="font-mono text-[11px] flex items-center gap-2 tabular-nums">
              <span className="bg-slate-950 px-2 py-1 rounded border border-slate-800 text-amber-300">
                Subestructura: {totalesAceros.infra.toLocaleString('es-CO', { maximumFractionDigits: 2 })} kg
              </span>
              <span className="bg-slate-950 px-2 py-1 rounded border border-slate-800 text-cyan-300">
                Superestructura: {totalesAceros.superE.toLocaleString('es-CO', { maximumFractionDigits: 2 })} kg
              </span>
            </div>
          </div>

          {/* Tabla de Diámetros */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-xl overflow-hidden shadow-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-slate-950 text-slate-400 uppercase font-mono text-[11px] border-b border-slate-800">
                  <tr>
                    <th className="p-3">Designación</th>
                    <th className="p-3 text-center">Diámetro (Pulg / mm)</th>
                    <th className="p-3 text-right">Infraestructura (Pilas + Vigas + Talones)</th>
                    <th className="p-3 text-right">Superestructura (Muros + Losas + Esc.)</th>
                    <th className="p-3 text-right">Total Proyecto (kg)</th>
                    <th className="p-3">Estatus y Destino Principal</th>
                    <th className="p-3 text-center">Control de Compra</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 font-sans">
                  {matrizAcerosPorDiametro.map((item: RebarScheduleItem) => (
                    <tr 
                      key={item.designacion} 
                      className={`hover:bg-slate-800/40 transition ${item.esBarraPesada ? 'bg-amber-950/10' : ''}`}
                    >
                      <td className="p-3 font-mono font-bold text-white flex items-center gap-2">
                        {item.esBarraPesada && (
                          <span className="w-2 h-2 rounded-full bg-amber-400" title="Barra Pesada (Lote Cerrado)"></span>
                        )}
                        <span className={item.esBarraPesada ? 'text-amber-300' : 'text-cyan-300'}>
                          {item.designacion}
                        </span>
                      </td>
                      <td className="p-3 text-center font-mono text-slate-300">
                        {item.diametroPulg} ({item.diametroMm} mm)
                      </td>
                      <td className="p-3 text-right font-mono font-semibold text-emerald-400 tabular-nums">
                        {item.infraestructuraKg.toLocaleString('es-CO', { minimumFractionDigits: 2 })} kg
                      </td>
                      <td className="p-3 text-right font-mono font-semibold text-cyan-300 tabular-nums">
                        {item.superestructuraKg.toLocaleString('es-CO', { minimumFractionDigits: 2 })} kg
                      </td>
                      <td className="p-3 text-right font-mono font-black text-white tabular-nums">
                        {item.totalProyectoKg.toLocaleString('es-CO', { minimumFractionDigits: 2 })} kg
                      </td>
                      <td className="p-3 text-slate-300 text-[11px] font-sans">
                        {item.estatusYDestino}
                      </td>
                      <td className="p-3 text-center font-mono">
                        <span className={`px-2 py-0.5 rounded text-[10px] border ${
                          item.esBarraPesada 
                            ? 'bg-amber-950 text-amber-300 border-amber-800' 
                            : 'bg-emerald-950 text-emerald-300 border-emerald-800'
                        }`}>
                          {item.esBarraPesada ? 'Lote Cerrado (Semanas 1-4)' : 'Continuidad por Piso'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="bg-slate-950 text-xs font-mono font-bold border-t-2 border-slate-700 text-white">
                  <tr>
                    <td className="p-3">TOTALES NETOS</td>
                    <td className="p-3 text-center">—</td>
                    <td className="p-3 text-right text-emerald-400 tabular-nums">
                      {totalesAceros.infra.toLocaleString('es-CO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} kg
                    </td>
                    <td className="p-3 text-right text-cyan-300 tabular-nums">
                      {totalesAceros.superE.toLocaleString('es-CO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} kg
                    </td>
                    <td className="p-3 text-right text-white text-sm tabular-nums">
                      {totalesAceros.total.toLocaleString('es-CO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} kg ({totalesAceros.ton.toFixed(2)} Ton)
                    </td>
                    <td className="p-3 text-[11px] text-slate-300 font-sans font-normal" colSpan={2}>
                      Cómputo Oficial Reconciliado con CANTIDADES__31ccc25d
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* SECCIÓN 2: LOGÍSTICA DE PRODUCCIÓN EN SITIO Y STOCKS 3 DÍAS (PDF PÁGINA 3) */}
      {seccionSuministro === 'planta' && (
        <div className="space-y-4">
          <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-2 flex items-center gap-2">
              <Warehouse className="w-4 h-4 text-cyan-400" />
              Consumo Neto por Nivel Tipo y Stock Mínimo de Almacén (3 Días de Buffer)
            </h3>
            <p className="text-xs text-slate-400 mb-4 leading-relaxed">
              Consumos requeridos para sostener el vaciado continuo de 1 nivel completo tipo (591 m² de losa neta + 64 muros portantes) con planta dosificadora en sitio.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {plantaSitioStocks.map((stock: SiteMaterialStockItem) => (
                <div key={stock.materiaPrima} className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
                  <div>
                    <div className="text-xs font-bold text-white mb-2 flex items-center justify-between">
                      <span>{stock.materiaPrima}</span>
                      <Package className="w-4 h-4 text-cyan-400" />
                    </div>

                    <div className="space-y-1.5 text-xs text-slate-300 mb-3">
                      <div className="flex justify-between">
                        <span className="text-slate-400">Consumo Nivel Tipo:</span>
                        <span className="font-mono font-bold text-cyan-300">
                          {stock.consumoPorNivelTipo.toLocaleString('es-CO')} {stock.consumoUnidad}
                        </span>
                      </div>
                      <div className="flex justify-between border-t border-slate-800/80 pt-1">
                        <span className="text-amber-400 font-medium">Stock Mínimo (3 Días):</span>
                        <span className="font-mono font-bold text-amber-300">
                          {stock.stockMinimo3Dias.toLocaleString('es-CO')} {stock.stockUnidad}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-800 text-[11px]">
                    <div className="text-slate-400">
                      <strong>Almacenamiento:</strong> {stock.metodoAlmacenamiento}
                    </div>
                    <div className="text-[10px] text-slate-500 mt-1 italic">
                      {stock.observacionControl}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SECCIÓN 3: DESGLOSE COMPLETO POR FRENTES Y ELEMENTOS (CSV LÍNEAS 13 A 20) */}
      {seccionSuministro === 'frentes' && (
        <div className="space-y-4">
          <div className="bg-slate-900/90 border border-slate-800 rounded-xl overflow-hidden shadow-xl">
            <div className="p-3 bg-slate-950 border-b border-slate-800 flex justify-between items-center text-xs">
              <span className="font-bold text-white uppercase font-mono tracking-wider">
                Desglose de Producción de Concreto, Acero y Materias Primas por Frente y Elemento Constructivo (CSV Maestro)
              </span>
              <span className="text-emerald-400 font-mono text-[11px]">
                Incluye +5% de Margen de Solicitud en Concreto y Acero
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-slate-950 text-slate-400 uppercase font-mono text-[10px] border-b border-slate-800">
                  <tr>
                    <th className="p-2.5">Elemento Constructivo</th>
                    <th className="p-2.5">Frente / Eje de Control</th>
                    <th className="p-2.5 text-right">Concreto Neto (m³)</th>
                    <th className="p-2.5 text-right">Concreto +5% (m³)</th>
                    <th className="p-2.5 text-right">Acero Neto (kg)</th>
                    <th className="p-2.5 text-right">Acero +5% (kg)</th>
                    <th className="p-2.5 text-center">Paneles Malla</th>
                    <th className="p-2.5 text-right">Cemento (Sacos 50kg)</th>
                    <th className="p-2.5 text-right">Grava (Ton)</th>
                    <th className="p-2.5 text-right">Arena (Ton)</th>
                    <th className="p-2.5 text-right">Agua (L)</th>
                    <th className="p-2.5 text-right">Aditivo (L)</th>
                    <th className="p-2.5">Observaciones de Obra</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 font-sans text-[11px]">
                  {suministrosFrentesObra.map((frente) => (
                    <tr key={frente.id} className="hover:bg-slate-800/40 transition">
                      <td className="p-2.5 font-bold text-white">
                        {frente.elementoConstructivo}
                      </td>
                      <td className="p-2.5 font-mono text-cyan-300">
                        {frente.frenteEjeControl}
                      </td>
                      <td className="p-2.5 text-right font-mono text-emerald-400">
                        {frente.concretoNetoM3.toFixed(2)}
                      </td>
                      <td className="p-2.5 text-right font-mono text-emerald-300">
                        {frente.concretoSolicitado5PorcM3.toFixed(2)}
                      </td>
                      <td className="p-2.5 text-right font-mono text-cyan-300">
                        {frente.aceroNetoKg.toLocaleString('es-CO')}
                      </td>
                      <td className="p-2.5 text-right font-mono text-cyan-200">
                        {frente.aceroSolicitado5PorcKg.toLocaleString('es-CO')}
                      </td>
                      <td className="p-2.5 text-center font-mono font-bold text-amber-300">
                        {frente.panelesMallaD106_84}
                      </td>
                      <td className="p-2.5 text-right font-mono text-slate-200">
                        {frente.cemento50kgSacos.toLocaleString('es-CO')}
                      </td>
                      <td className="p-2.5 text-right font-mono text-slate-200">
                        {frente.gravaTrituradaTon.toFixed(2)}
                      </td>
                      <td className="p-2.5 text-right font-mono text-slate-200">
                        {frente.arenaLavadaTon.toFixed(2)}
                      </td>
                      <td className="p-2.5 text-right font-mono text-slate-200">
                        {frente.aguaPotableLitros.toLocaleString('es-CO')}
                      </td>
                      <td className="p-2.5 text-right font-mono text-slate-200">
                        {frente.aditivoSuperplastificanteLitros.toLocaleString('es-CO')}
                      </td>
                      <td className="p-2.5 text-[10px] text-slate-400 font-sans max-w-[180px]">
                        {frente.observacionesLogistica}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="bg-slate-950 text-xs font-mono font-bold border-t-2 border-slate-700 text-white">
                  <tr>
                    <td className="p-2.5">{totalesSuministrosGenerales.elementoConstructivo}</td>
                    <td className="p-2.5 font-sans">{totalesSuministrosGenerales.frenteEjeControl}</td>
                    <td className="p-2.5 text-right text-emerald-400">
                      {totalesSuministrosGenerales.concretoNetoM3.toLocaleString('es-CO', { minimumFractionDigits: 2 })} m³
                    </td>
                    <td className="p-2.5 text-right text-emerald-300">
                      {totalesSuministrosGenerales.concretoSolicitado5PorcM3.toLocaleString('es-CO', { minimumFractionDigits: 2 })} m³
                    </td>
                    <td className="p-2.5 text-right text-cyan-300">
                      {totalesSuministrosGenerales.aceroNetoKg.toLocaleString('es-CO', { minimumFractionDigits: 2 })} kg
                    </td>
                    <td className="p-2.5 text-right text-cyan-200">
                      {totalesSuministrosGenerales.aceroSolicitado5PorcKg.toLocaleString('es-CO', { minimumFractionDigits: 2 })} kg
                    </td>
                    <td className="p-2.5 text-center text-amber-300">
                      {totalesSuministrosGenerales.panelesMallaD106_84} un
                    </td>
                    <td className="p-2.5 text-right text-slate-200">
                      {totalesSuministrosGenerales.cemento50kgSacos.toLocaleString('es-CO')} sacos
                    </td>
                    <td className="p-2.5 text-right text-slate-200">
                      {totalesSuministrosGenerales.gravaTrituradaTon.toFixed(2)} Ton
                    </td>
                    <td className="p-2.5 text-right text-slate-200">
                      {totalesSuministrosGenerales.arenaLavadaTon.toFixed(2)} Ton
                    </td>
                    <td className="p-2.5 text-right text-slate-200">
                      {totalesSuministrosGenerales.aguaPotableLitros.toLocaleString('es-CO')} L
                    </td>
                    <td className="p-2.5 text-right text-slate-200">
                      {totalesSuministrosGenerales.aditivoSuperplastificanteLitros.toLocaleString('es-CO')} L
                    </td>
                    <td className="p-2.5 text-[10px] text-slate-300 font-sans font-normal">
                      {totalesSuministrosGenerales.observacionesLogistica}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
