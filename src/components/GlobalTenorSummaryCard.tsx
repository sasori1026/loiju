/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { 
  Building2, 
  Layers, 
  Scale, 
  Calculator, 
  CheckCircle2, 
  ShieldCheck, 
  Info, 
  ArrowRight,
  TrendingDown
} from 'lucide-react';
import { ROOF_AREA_TENORS, RoofAreaTenorMetric } from '../data/deliveriesData';

interface GlobalTenorSummaryCardProps {
  currentSystemFilter?: 'Subestructura' | 'Superestructura' | 'Conjunto Total';
  onFilterChange?: (sys: 'Subestructura' | 'Superestructura' | 'Conjunto Total') => void;
}

export default function GlobalTenorSummaryCard({
  currentSystemFilter,
  onFilterChange
}: GlobalTenorSummaryCardProps) {
  const [activeSystem, setActiveSystem] = useState<'subestructura' | 'superestructura' | 'total'>('total');

  const selectedData: RoofAreaTenorMetric = ROOF_AREA_TENORS[activeSystem];

  const handleSystemClick = (key: 'subestructura' | 'superestructura' | 'total') => {
    setActiveSystem(key);
    if (onFilterChange) {
      const mapped = key === 'subestructura' ? 'Subestructura' : key === 'superestructura' ? 'Superestructura' : 'Conjunto Total';
      onFilterChange(mapped);
    }
  };

  return (
    <div className="bg-[#0b1222] border border-[#1e293b] rounded-2xl p-5 md:p-6 shadow-2xl flex flex-col gap-5">
      {/* Encabezado del Recuadro */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 border-b border-[#1e293b] pb-4">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-blue-500/10 border border-blue-500/25 rounded-xl text-blue-400 shrink-0">
            <Scale className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base md:text-lg font-bold text-white tracking-tight">
                Cálculo de Tenores Globales por Área Techada
              </h3>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-950/60 border border-blue-800/40 text-blue-300 font-semibold">
                NSR-10 / ACI 318
              </span>
            </div>
            <p className="text-xs text-gray-400 mt-0.5">
              Indicador de eficiencia estructural: cuantificación de acero ($kg/m^2$) y concreto ($m^3/m^2$) por cada metro cuadrado de área construida.
            </p>
          </div>
        </div>

        {/* Selector de Sistema */}
        <div className="flex rounded-xl bg-[#111827] p-1 border border-slate-800 text-xs self-start sm:self-auto">
          <button
            type="button"
            onClick={() => handleSystemClick('subestructura')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition cursor-pointer ${
              activeSystem === 'subestructura'
                ? 'bg-amber-600 text-white shadow'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Subestructura (436 m²)
          </button>
          <button
            type="button"
            onClick={() => handleSystemClick('superestructura')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition cursor-pointer ${
              activeSystem === 'superestructura'
                ? 'bg-emerald-600 text-white shadow'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Superestructura (7,980 m²)
          </button>
          <button
            type="button"
            onClick={() => handleSystemClick('total')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition cursor-pointer ${
              activeSystem === 'total'
                ? 'bg-blue-600 text-white shadow'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Torre 1 Montana Oficial (8,416 m²)
          </button>
        </div>
      </div>

      {/* Grid de Métricas Principales */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {/* KPI 1: Tenor de Acero por Área Techada */}
        <div className="bg-[#0f172a] border border-[#1e293b] rounded-xl p-4 flex flex-col justify-between">
          <span className="text-[10px] text-gray-400 font-mono uppercase font-bold">
            Tenor Acero / Área Techada
          </span>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="text-2xl md:text-3xl font-black font-mono text-amber-400 tabular-nums">
              {selectedData.tenorAceroKgM2.toFixed(2)}
            </span>
            <span className="text-xs font-semibold text-amber-200/70">kg/m²</span>
          </div>
          <div className="text-[11px] text-gray-400 mt-2 font-mono flex items-center justify-between border-t border-slate-800 pt-1.5">
            <span>Benchmark:</span>
            <span className="text-emerald-400 font-semibold">{selectedData.benchmarkNSR10}</span>
          </div>
        </div>

        {/* KPI 2: Índice de Concreto por Área Techada */}
        <div className="bg-[#0f172a] border border-[#1e293b] rounded-xl p-4 flex flex-col justify-between">
          <span className="text-[10px] text-gray-400 font-mono uppercase font-bold">
            Índice Concreto / Área Techada
          </span>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="text-2xl md:text-3xl font-black font-mono text-teal-400 tabular-nums">
              {selectedData.indiceConcretoM3M2.toFixed(2)}
            </span>
            <span className="text-xs font-semibold text-teal-200/70">m³/m²</span>
          </div>
          <div className="text-[11px] text-gray-400 mt-2 font-mono flex items-center justify-between border-t border-slate-800 pt-1.5">
            <span>Espesor Equiv.:</span>
            <span className="text-white font-semibold">{Math.round(selectedData.indiceConcretoM3M2 * 100)} cm</span>
          </div>
        </div>

        {/* KPI 3: Tenor Volumétrico Elementos */}
        <div className="bg-[#0f172a] border border-[#1e293b] rounded-xl p-4 flex flex-col justify-between">
          <span className="text-[10px] text-gray-400 font-mono uppercase font-bold">
            Tenor Volumétrico Global
          </span>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="text-2xl md:text-3xl font-black font-mono text-blue-400 tabular-nums">
              {(selectedData.aceroTotalKg / selectedData.concretoTotalM3).toFixed(1)}
            </span>
            <span className="text-xs font-semibold text-blue-200/70">kg/m³</span>
          </div>
          <div className="text-[11px] text-gray-400 mt-2 font-mono flex items-center justify-between border-t border-slate-800 pt-1.5">
            <span>Relación Acero/Vol:</span>
            <span className="text-white font-semibold">100% Conforme</span>
          </div>
        </div>

        {/* KPI 4: Área Techada y Masas Totales */}
        <div className="bg-[#0f172a] border border-[#1e293b] rounded-xl p-4 flex flex-col justify-between">
          <span className="text-[10px] text-gray-400 font-mono uppercase font-bold">
            Área Techada Computada
          </span>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="text-2xl md:text-3xl font-black font-mono text-white tabular-nums">
              {selectedData.areaTechadaM2.toLocaleString()}
            </span>
            <span className="text-xs font-semibold text-gray-400">m²</span>
          </div>
          <div className="text-[11px] text-gray-400 mt-2 font-mono flex items-center justify-between border-t border-slate-800 pt-1.5">
            <span>Acero Total:</span>
            <span className="text-amber-400 font-bold">{selectedData.aceroTotalTon.toFixed(1)} Ton</span>
          </div>
        </div>
      </div>

      {/* Recuadro de Demostración Matemática y Fórmulas */}
      <div className="bg-[#111827] border border-slate-800 rounded-xl p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <span className="text-xs font-bold text-white flex items-center gap-1.5">
            <Calculator className="w-4 h-4 text-emerald-400" />
            Fórmulas de Cálculo Aplicadas ({selectedData.sistema}):
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 text-xs text-gray-300 font-mono">
            <div>
              <span className="text-gray-500">1. Tenor Acero (kg/m²) = </span> 
              <span className="text-amber-400 font-bold">{selectedData.aceroTotalKg.toLocaleString()} kg</span>
              <span className="text-gray-500"> ÷ </span> 
              <span className="text-white">{selectedData.areaTechadaM2.toLocaleString()} m²</span>
              <span className="text-emerald-400 font-bold"> = {selectedData.tenorAceroKgM2.toFixed(2)} kg/m²</span>
            </div>
            <div>
              <span className="text-gray-500">2. Índice Concreto (m³/m²) = </span> 
              <span className="text-teal-400 font-bold">{selectedData.concretoTotalM3.toLocaleString()} m³</span>
              <span className="text-gray-500"> ÷ </span> 
              <span className="text-white">{selectedData.areaTechadaM2.toLocaleString()} m²</span>
              <span className="text-emerald-400 font-bold"> = {selectedData.indiceConcretoM3M2.toFixed(2)} m³/m²</span>
            </div>
          </div>
          <p className="text-[11px] text-gray-400 mt-0.5">
            {selectedData.descripcion}
          </p>
        </div>

        {/* Comparativa Sintética de los 3 Sistemas */}
        <div className="flex items-center gap-2 shrink-0 bg-slate-900/80 p-2.5 rounded-lg border border-slate-800 text-[11px] font-mono">
          <div className="flex flex-col items-center px-2 border-r border-slate-700">
            <span className="text-gray-400 text-[10px]">Subestructura</span>
            <span className="text-amber-400 font-bold">{ROOF_AREA_TENORS.subestructura.tenorAceroKgM2.toFixed(1)} kg/m²</span>
            <span className="text-teal-400">{ROOF_AREA_TENORS.subestructura.indiceConcretoM3M2.toFixed(2)} m³/m²</span>
          </div>
          <div className="flex flex-col items-center px-2 border-r border-slate-700">
            <span className="text-gray-400 text-[10px]">Superestructura</span>
            <span className="text-amber-400 font-bold">{ROOF_AREA_TENORS.superestructura.tenorAceroKgM2.toFixed(1)} kg/m²</span>
            <span className="text-teal-400">{ROOF_AREA_TENORS.superestructura.indiceConcretoM3M2.toFixed(2)} m³/m²</span>
          </div>
          <div className="flex flex-col items-center px-2">
            <span className="text-gray-400 text-[10px]">Conjunto Total</span>
            <span className="text-emerald-400 font-bold">{ROOF_AREA_TENORS.total.tenorAceroKgM2.toFixed(1)} kg/m²</span>
            <span className="text-teal-300">{ROOF_AREA_TENORS.total.indiceConcretoM3M2.toFixed(2)} m³/m²</span>
          </div>
        </div>
      </div>
    </div>
  );
}
