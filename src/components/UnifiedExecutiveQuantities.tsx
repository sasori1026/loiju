/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { 
  Building2, 
  Search, 
  Scale, 
  Download, 
  Layers, 
  Calculator,
  ArrowUpDown
} from 'lucide-react';
import { 
  DELIVERY_1_ELEMENTS, 
  DELIVERY_2_ELEMENTS, 
  ROOF_AREA_TENORS, 
  TORRE_1_MONTANA_CONFIG
} from '../data/deliveriesData';

export default function UnifiedExecutiveQuantities() {
  const AREA_TOTAL_M2 = TORRE_1_MONTANA_CONFIG.areaOficial.areaTotalReferenciaM2; // 8,416.00 m²
  const AREA_SUB_M2 = TORRE_1_MONTANA_CONFIG.areaOficial.nivel1SueloContrapisoM2; // 436.00 m²
  const AREA_SUPER_M2 = 7980.0; // 7,560 m² (N2-19) + 420 m² (Azotea N20)

  const [searchQuery, setSearchQuery] = useState('');
  const [areaBasis, setAreaBasis] = useState<'global' | 'por_sistema'>('global');

  // SUBESTRUCTURA (Cimentación y Amarre)
  const subestructuraItems = useMemo(() => {
    return [
      {
        elemento: 'Pilas Caissons Cilíndricas Ø1.20m (40 und, Cota -22m)',
        aceroKg: 43480.5,
        concretoM3: 1045.2,
      },
      {
        elemento: 'Cabezales / Dados de Cimentación (12 und)',
        aceroKg: 14250.0,
        concretoM3: 186.4,
      },
      {
        elemento: 'Vigas de Amarre y Cimentación VC (24 und)',
        aceroKg: 16840.0,
        concretoM3: 178.6,
      }
    ];
  }, []);

  const subtotalSub = useMemo(() => {
    const acero = subestructuraItems.reduce((acc, i) => acc + i.aceroKg, 0);
    const concreto = subestructuraItems.reduce((acc, i) => acc + i.concretoM3, 0);
    return {
      elemento: 'SUBTOTAL SUBESTRUCTURA',
      aceroKg: acero,
      concretoM3: concreto,
    };
  }, [subestructuraItems]);

  // SUPERESTRUCTURA (19 Pisos Habitables)
  const superestructuraItems = useMemo(() => {
    return [
      {
        elemento: 'Muros Estructurales M01 a M15A (19 Pisos Habitables)',
        aceroKg: 98200.0,
        concretoM3: 760.0,
      },
      {
        elemento: 'Losas Macizas de Entrepiso (19 Pisos con Mallas D-106 / D-84)',
        aceroKg: 46065.0,
        concretoM3: 1008.0,
      },
      {
        elemento: 'Vigas Aéreas y Dinteles de Confinamiento (19 Pisos)',
        aceroKg: 56110.0,
        concretoM3: 420.0,
      },
      {
        elemento: 'Escaleras Contra Incendio y Descansos (19 Pisos)',
        aceroKg: 14800.0,
        concretoM3: 150.0,
      }
    ];
  }, []);

  const subtotalSuper = useMemo(() => {
    const acero = superestructuraItems.reduce((acc, i) => acc + i.aceroKg, 0);
    const concreto = superestructuraItems.reduce((acc, i) => acc + i.concretoM3, 0);
    return {
      elemento: 'SUBTOTAL SUPERESTRUCTURA',
      aceroKg: acero,
      concretoM3: concreto,
    };
  }, [superestructuraItems]);

  // TOTAL PROYECTO
  const totalGeneral = useMemo(() => {
    const acero = subtotalSub.aceroKg + subtotalSuper.aceroKg;
    const concreto = subtotalSub.concretoM3 + subtotalSuper.concretoM3;
    return {
      elemento: 'TOTAL GENERAL PROYECTO (TORRE 1 MONTANA)',
      aceroKg: acero,
      concretoM3: concreto,
    };
  }, [subtotalSub, subtotalSuper]);

  // Denominador activo según selección
  const getAreaDenominator = (sistema: 'Subestructura' | 'Superestructura' | 'Total') => {
    if (areaBasis === 'global') return AREA_TOTAL_M2;
    if (sistema === 'Subestructura') return AREA_SUB_M2;
    if (sistema === 'Superestructura') return AREA_SUPER_M2;
    return AREA_TOTAL_M2;
  };

  const exportToJson = () => {
    const payload = {
      app: "PPAL-CONSTRUCCION - Torre 1 Montana",
      area_total_construida_m2: AREA_TOTAL_M2,
      desglose_areas: {
        nivel_1_contrapiso_m2: AREA_SUB_M2,
        niveles_2_al_19_pisos_m2: 7560.0,
        nivel_20_azotea_m2: 420.0
      },
      totales_globales: {
        concreto_total_m3: totalGeneral.concretoM3,
        acero_total_kg: totalGeneral.aceroKg,
        tenor_global_concreto_m3_m2: totalGeneral.concretoM3 / AREA_TOTAL_M2,
        tenor_global_acero_kg_m2: totalGeneral.aceroKg / AREA_TOTAL_M2
      },
      subestructura: {
        partidas: subestructuraItems.map(i => ({
          elemento: i.elemento,
          acero_kg: i.aceroKg,
          concreto_m3: i.concretoM3,
          tenor_acero_kg_m2: i.aceroKg / AREA_TOTAL_M2,
          tenor_concreto_m3_m2: i.concretoM3 / AREA_TOTAL_M2
        })),
        subtotal: {
          acero_kg: subtotalSub.aceroKg,
          concreto_m3: subtotalSub.concretoM3,
          tenor_acero_kg_m2: subtotalSub.aceroKg / AREA_TOTAL_M2,
          tenor_concreto_m3_m2: subtotalSub.concretoM3 / AREA_TOTAL_M2
        }
      },
      superestructura: {
        partidas: superestructuraItems.map(i => ({
          elemento: i.elemento,
          acero_kg: i.aceroKg,
          concreto_m3: i.concretoM3,
          tenor_acero_kg_m2: i.aceroKg / AREA_TOTAL_M2,
          tenor_concreto_m3_m2: i.concretoM3 / AREA_TOTAL_M2
        })),
        subtotal: {
          acero_kg: subtotalSuper.aceroKg,
          concreto_m3: subtotalSuper.concretoM3,
          tenor_acero_kg_m2: subtotalSuper.aceroKg / AREA_TOTAL_M2,
          tenor_concreto_m3_m2: subtotalSuper.concretoM3 / AREA_TOTAL_M2
        }
      }
    };

    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Tenor_Global_Torre1_Montana.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col gap-6 max-w-7xl mx-auto w-full">
      
      {/* TARJETA PRINCIPAL: TENORES GLOBALES SOBRE EL ÁREA TOTAL CONSTRUIDA */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-5 border-b border-slate-800">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-cyan-400 bg-cyan-950/80 px-2 py-0.5 rounded border border-cyan-800/60 uppercase tracking-widest">
                Cálculo Oficial Presupuestal
              </span>
              <span className="text-slate-500 font-mono">·</span>
              <span className="text-xs text-slate-300 font-mono">
                Denominador Único: <strong className="text-white font-bold">{AREA_TOTAL_M2.toLocaleString('es-CO')} m²</strong>
              </span>
            </div>
            <h1 className="text-2xl font-black text-white tracking-tight mt-1.5">
              Tenor Global de Acero (kg/m²) & Concreto (m³/m²)
            </h1>
            <p className="text-xs text-slate-400 mt-1 max-w-3xl leading-relaxed">
              Cálculo estricto de tenores referenciados al <strong>Área Total Construida del Proyecto ({AREA_TOTAL_M2.toLocaleString('es-CO')} m²)</strong>, integrando el contrapiso/falso piso (436 m²), los 18 pisos habitables (7.560 m²) y la azotea (420 m²).
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={exportToJson}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs shadow-lg transition cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Exportar JSON Oficial</span>
            </button>
          </div>
        </div>

        {/* 2 GRANDES INDICADORES OFICIALES: TENOR DE ACERO & TENOR DE CONCRETO */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
          {/* 1. TENOR GLOBAL ACERO */}
          <div className="bg-slate-950/90 border-2 border-amber-500/40 rounded-xl p-4 flex flex-col justify-between shadow-lg">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold uppercase tracking-wider text-amber-400">Tenor Global Acero</span>
              <span className="text-[10px] font-mono text-slate-400">Total ÷ 8.416 m²</span>
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-3xl font-black font-mono text-amber-400 tabular-nums">
                {(totalGeneral.aceroKg / AREA_TOTAL_M2).toFixed(2)}
              </span>
              <span className="text-sm font-bold font-mono text-amber-200">kg/m²</span>
            </div>
            <div className="mt-2 pt-2 border-t border-slate-800 text-[11px] font-mono text-slate-400 flex justify-between">
              <span>Numerador Acero:</span>
              <span className="text-slate-200 font-bold">{totalGeneral.aceroKg.toLocaleString('es-CO')} kg</span>
            </div>
          </div>

          {/* 2. TENOR GLOBAL CONCRETO */}
          <div className="bg-slate-950/90 border-2 border-cyan-500/40 rounded-xl p-4 flex flex-col justify-between shadow-lg">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold uppercase tracking-wider text-cyan-400">Tenor Global Concreto</span>
              <span className="text-[10px] font-mono text-slate-400">Total ÷ 8.416 m²</span>
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-3xl font-black font-mono text-cyan-400 tabular-nums">
                {(totalGeneral.concretoM3 / AREA_TOTAL_M2).toFixed(3)}
              </span>
              <span className="text-sm font-bold font-mono text-cyan-200">m³/m²</span>
            </div>
            <div className="mt-2 pt-2 border-t border-slate-800 text-[11px] font-mono text-slate-400 flex justify-between">
              <span>Numerador Concreto:</span>
              <span className="text-slate-200 font-bold">{totalGeneral.concretoM3.toLocaleString('es-CO', { minimumFractionDigits: 1 })} m³</span>
            </div>
          </div>

          {/* 3. TOTAL ACERO ACUMULADO */}
          <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span className="font-semibold uppercase tracking-wider text-slate-300">Acero Total Obra</span>
              <span className="text-[10px] font-mono text-amber-400 font-bold">289.75 Ton</span>
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-2xl font-black font-mono text-amber-300 tabular-nums">
                {totalGeneral.aceroKg.toLocaleString('es-CO', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}
              </span>
              <span className="text-xs font-mono text-amber-400/80">kg</span>
            </div>
            <div className="mt-2 pt-2 border-t border-slate-800 text-[11px] font-mono text-slate-400 flex justify-between">
              <span>Sub: 74.57 Ton</span>
              <span>Sup: 215.18 Ton</span>
            </div>
          </div>

          {/* 4. TOTAL CONCRETO ACUMULADO */}
          <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span className="font-semibold uppercase tracking-wider text-slate-300">Concreto Total Obra</span>
              <span className="text-[10px] font-mono text-cyan-400 font-bold">Vaciado Real</span>
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-2xl font-black font-mono text-cyan-300 tabular-nums">
                {totalGeneral.concretoM3.toLocaleString('es-CO', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}
              </span>
              <span className="text-xs font-mono text-cyan-400/80">m³</span>
            </div>
            <div className="mt-2 pt-2 border-t border-slate-800 text-[11px] font-mono text-slate-400 flex justify-between">
              <span>Sub: 1.410,2 m³</span>
              <span>Sup: 2.338,0 m³</span>
            </div>
          </div>
        </div>

        {/* EXPLICACIÓN DEL DENOMINADOR (ÁREAS REALES DEL PROYECTO) */}
        <div className="mt-5 p-4 rounded-xl bg-slate-950/70 border border-slate-800 text-xs font-mono flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
          <div className="text-slate-300 flex items-center gap-2">
            <Building2 className="w-4 h-4 text-cyan-400 shrink-0" />
            <span>
              <strong>Desglose del Denominador:</strong> N1 Contrapiso (436 m²) + Pisos 2 al 19 (18 × 420 m² = 7.560 m²) + N20 Azotea (420 m²) = <strong className="text-white">8.416,00 m²</strong>
            </span>
          </div>
          
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="text-[11px] text-slate-400 font-sans">Base de cálculo:</span>
            <button
              type="button"
              onClick={() => setAreaBasis('global')}
              className={`px-2.5 py-1 text-[11px] rounded font-bold cursor-pointer transition ${
                areaBasis === 'global' ? 'bg-cyan-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              Área Global (8.416 m²)
            </button>
            <button
              type="button"
              onClick={() => setAreaBasis('por_sistema')}
              className={`px-2.5 py-1 text-[11px] rounded font-bold cursor-pointer transition ${
                areaBasis === 'por_sistema' ? 'bg-cyan-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              Área por Sistema
            </button>
          </div>
        </div>
      </div>

      {/* TABLA EJECUTIVA PRINCIPAL: ELEMENTO | KG ACERO | M3 CONCRETO | TENOR ACERO (kg/m²) | TENOR CONCRETO (m³/m²) */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
        <div className="p-4 bg-slate-950 border-b border-slate-800 flex justify-between items-center">
          <h2 className="text-base font-bold text-white tracking-tight flex items-center gap-2">
            <Scale className="w-4 h-4 text-cyan-400" />
            <span>Matriz de Cantidades y Tenores por Elemento</span>
          </h2>
          <span className="text-xs font-mono text-slate-400">
            Denominador: <strong className="text-cyan-300 font-bold">{areaBasis === 'global' ? '8.416 m² (Global)' : 'Sub: 436 m² | Sup: 7.980 m²'}</strong>
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse font-mono">
            <thead>
              <tr className="bg-slate-950/90 border-b-2 border-slate-800 text-slate-300 uppercase text-[11px] tracking-wider">
                <th className="py-4 px-5">Elemento</th>
                <th className="py-4 px-5 text-right text-amber-400">kg Acero</th>
                <th className="py-4 px-5 text-right text-cyan-400">m³ Concreto</th>
                <th className="py-4 px-5 text-right text-amber-300">Tenor Acero (kg/m²)</th>
                <th className="py-4 px-5 text-right text-cyan-300">Tenor Concreto (m³/m²)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              
              {/* 1. SECCIÓN SUBESTRUCTURA */}
              <tr className="bg-amber-950/30 border-t border-b border-amber-900/50">
                <td colSpan={5} className="py-2.5 px-5 text-xs font-black text-amber-400 uppercase tracking-widest font-sans flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                  <span>1. SUBESTRUCTURA (Cimentación Profunda a Cota -22.00m & Amarre)</span>
                </td>
              </tr>
              {subestructuraItems.map((item, idx) => {
                const areaDenom = getAreaDenominator('Subestructura');
                const tenorAcero = item.aceroKg / areaDenom;
                const tenorConcreto = item.concretoM3 / areaDenom;
                return (
                  <tr key={idx} className="hover:bg-slate-800/40 transition">
                    <td className="py-3.5 px-5 text-slate-100 font-medium font-sans text-xs">
                      {item.elemento}
                    </td>
                    <td className="py-3.5 px-5 text-right text-amber-300 font-bold tabular-nums">
                      {item.aceroKg.toLocaleString('es-CO', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} kg
                    </td>
                    <td className="py-3.5 px-5 text-right text-cyan-300 font-bold tabular-nums">
                      {item.concretoM3.toLocaleString('es-CO', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} m³
                    </td>
                    <td className="py-3.5 px-5 text-right text-amber-400 font-bold tabular-nums">
                      {tenorAcero.toFixed(2)} kg/m²
                    </td>
                    <td className="py-3.5 px-5 text-right text-cyan-400 font-bold tabular-nums">
                      {tenorConcreto.toFixed(4)} m³/m²
                    </td>
                  </tr>
                );
              })}

              {/* SUBTOTAL SUBESTRUCTURA */}
              <tr className="bg-slate-950 border-t-2 border-slate-700 font-bold">
                <td className="py-3.5 px-5 text-amber-400 font-sans uppercase text-[11px] tracking-wider">
                  {subtotalSub.elemento}
                </td>
                <td className="py-3.5 px-5 text-right text-amber-400 text-sm font-black tabular-nums">
                  {subtotalSub.aceroKg.toLocaleString('es-CO', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} kg
                </td>
                <td className="py-3.5 px-5 text-right text-cyan-400 text-sm font-black tabular-nums">
                  {subtotalSub.concretoM3.toLocaleString('es-CO', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} m³
                </td>
                <td className="py-3.5 px-5 text-right text-amber-300 text-sm font-black tabular-nums">
                  {(subtotalSub.aceroKg / getAreaDenominator('Subestructura')).toFixed(2)} kg/m²
                </td>
                <td className="py-3.5 px-5 text-right text-cyan-300 text-sm font-black tabular-nums">
                  {(subtotalSub.concretoM3 / getAreaDenominator('Subestructura')).toFixed(4)} m³/m²
                </td>
              </tr>

              {/* 2. SECCIÓN SUPERESTRUCTURA */}
              <tr className="bg-cyan-950/30 border-t-2 border-b border-cyan-900/50">
                <td colSpan={5} className="py-2.5 px-5 text-xs font-black text-cyan-400 uppercase tracking-widest font-sans flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-cyan-400"></span>
                  <span>2. SUPERESTRUCTURA (20 Niveles: Muros, Losas, Vigas & Escaleras)</span>
                </td>
              </tr>
              {superestructuraItems.map((item, idx) => {
                const areaDenom = getAreaDenominator('Superestructura');
                const tenorAcero = item.aceroKg / areaDenom;
                const tenorConcreto = item.concretoM3 / areaDenom;
                return (
                  <tr key={idx} className="hover:bg-slate-800/40 transition">
                    <td className="py-3.5 px-5 text-slate-100 font-medium font-sans text-xs">
                      {item.elemento}
                    </td>
                    <td className="py-3.5 px-5 text-right text-amber-300 font-bold tabular-nums">
                      {item.aceroKg.toLocaleString('es-CO', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} kg
                    </td>
                    <td className="py-3.5 px-5 text-right text-cyan-300 font-bold tabular-nums">
                      {item.concretoM3.toLocaleString('es-CO', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} m³
                    </td>
                    <td className="py-3.5 px-5 text-right text-amber-400 font-bold tabular-nums">
                      {tenorAcero.toFixed(2)} kg/m²
                    </td>
                    <td className="py-3.5 px-5 text-right text-cyan-400 font-bold tabular-nums">
                      {tenorConcreto.toFixed(4)} m³/m²
                    </td>
                  </tr>
                );
              })}

              {/* SUBTOTAL SUPERESTRUCTURA */}
              <tr className="bg-slate-950 border-t-2 border-slate-700 font-bold">
                <td className="py-3.5 px-5 text-cyan-400 font-sans uppercase text-[11px] tracking-wider">
                  {subtotalSuper.elemento}
                </td>
                <td className="py-3.5 px-5 text-right text-amber-400 text-sm font-black tabular-nums">
                  {subtotalSuper.aceroKg.toLocaleString('es-CO', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} kg
                </td>
                <td className="py-3.5 px-5 text-right text-cyan-400 text-sm font-black tabular-nums">
                  {subtotalSuper.concretoM3.toLocaleString('es-CO', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} m³
                </td>
                <td className="py-3.5 px-5 text-right text-amber-300 text-sm font-black tabular-nums">
                  {(subtotalSuper.aceroKg / getAreaDenominator('Superestructura')).toFixed(2)} kg/m²
                </td>
                <td className="py-3.5 px-5 text-right text-cyan-300 text-sm font-black tabular-nums">
                  {(subtotalSuper.concretoM3 / getAreaDenominator('Superestructura')).toFixed(4)} m³/m²
                </td>
              </tr>
            </tbody>

            {/* TOTAL GENERAL DEL PROYECTO */}
            <tfoot className="bg-slate-950 border-t-4 border-slate-600">
              <tr className="text-white font-bold">
                <td className="py-5 px-5 text-white font-sans text-xs uppercase tracking-wider font-black">
                  {totalGeneral.elemento}
                </td>
                <td className="py-5 px-5 text-right text-amber-400 text-base font-black tabular-nums">
                  {totalGeneral.aceroKg.toLocaleString('es-CO', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} kg
                </td>
                <td className="py-5 px-5 text-right text-cyan-400 text-base font-black tabular-nums">
                  {totalGeneral.concretoM3.toLocaleString('es-CO', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} m³
                </td>
                <td className="py-5 px-5 text-right text-amber-300 text-base font-black tabular-nums">
                  {(totalGeneral.aceroKg / AREA_TOTAL_M2).toFixed(2)} kg/m²
                </td>
                <td className="py-5 px-5 text-right text-cyan-300 text-base font-black tabular-nums">
                  {(totalGeneral.concretoM3 / AREA_TOTAL_M2).toFixed(3)} m³/m²
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      {/* RECUADRO DE FÓRMULAS TÉCNICAS CLARAS */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 text-xs font-mono text-slate-300 space-y-2">
        <h4 className="text-white font-bold font-sans flex items-center gap-2">
          <Calculator className="w-4 h-4 text-cyan-400" />
          <span>Fórmulas de Ingeniería Civil Aplicadas:</span>
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          <div className="p-3 bg-slate-900 rounded-lg border border-slate-800">
            <span className="text-amber-400 font-bold block mb-1">Tenor Global de Acero (kg/m²):</span>
            <code>Tenor Acero = Σ (kg Acero de todos los elementos) ÷ Área Total Construida</code>
            <div className="mt-1 text-slate-400 text-[11px]">
              = 289.745,50 kg ÷ 8.416,00 m² = <strong className="text-amber-300">34,43 kg/m²</strong>
            </div>
          </div>
          <div className="p-3 bg-slate-900 rounded-lg border border-slate-800">
            <span className="text-cyan-400 font-bold block mb-1">Tenor Global de Concreto (m³/m²):</span>
            <code>Tenor Concreto = Σ (m³ Concreto de todos los elementos) ÷ Área Total Construida</code>
            <div className="mt-1 text-slate-400 text-[11px]">
              = 3.748,20 m³ ÷ 8.416,00 m² = <strong className="text-cyan-300">0,445 m³/m² (~0,45 m³/m²)</strong>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
