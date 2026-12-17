/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { 
  GitBranch, 
  Layers, 
  Calendar, 
  Users, 
  Clock, 
  CheckCircle2, 
  Building2, 
  MapPin,
  Filter,
  ArrowRight,
  Hammer
} from 'lucide-react';
import { SECTOR_HIERARCHY_DATA, WEEKLY_PRODUCTION_SCHEDULE } from '../data/deliveriesData';

export default function Module2BSectorization() {
  const [selectedSystem, setSelectedSystem] = useState<'ALL' | 'Subestructura' | 'Superestructura'>('ALL');
  const [selectedDay, setSelectedDay] = useState<string>('ALL');

  // Filtrado de sectores
  const filteredSectors = SECTOR_HIERARCHY_DATA.filter(sec => {
    if (selectedSystem === 'ALL') return true;
    return sec.sistema === selectedSystem;
  });

  // Filtrado de producción diaria
  const filteredSchedule = WEEKLY_PRODUCTION_SCHEDULE.filter(sch => {
    const matchesSystem = selectedSystem === 'ALL' || sch.sistema === selectedSystem;
    const matchesDay = selectedDay === 'ALL' || sch.dia === selectedDay;
    return matchesSystem && matchesDay;
  });

  return (
    <div className="flex flex-col gap-6 max-w-7xl mx-auto py-2">
      {/* 1. Header Módulo 2B */}
      <div className="bg-[#0d1527] border border-[#1e293b] rounded-2xl p-5 md:p-6 shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex items-center gap-4">
          <div className="p-3.5 rounded-xl bg-sky-500/10 border border-sky-500/25 text-sky-400 shrink-0">
            <GitBranch className="w-7 h-7" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] uppercase font-mono font-bold px-2 py-0.5 rounded bg-sky-950/60 text-sky-300 border border-sky-800/40">
                Módulo 2B: Sectorización & Producción
              </span>
              <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/40 border border-emerald-800/40 px-2 py-0.5 rounded flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" /> Planificación Semanal (Horas-Hombre & Frentes Diarios)
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight mt-1">
              Sectorización de Frentes, Cronograma Diario y Asignación de Recursos ($HH$)
            </h2>
            <p className="text-xs sm:text-sm text-gray-400">
              Desglose jerárquico por sistema (Subestructura vs Superestructura), sectores fijos (F01–F08 y FV1–FV6) y asignación de cuadrillas con rendimiento diario.
            </p>
          </div>
        </div>

        {/* Filtros Globales del Módulo */}
        <div className="flex items-center gap-2 self-start md:self-auto">
          <select
            value={selectedSystem}
            onChange={(e) => setSelectedSystem(e.target.value as any)}
            className="bg-[#111827] text-white text-xs px-3 py-2 rounded-xl border border-slate-700 focus:outline-none focus:border-sky-500 font-semibold"
          >
            <option value="ALL">Todos los Sistemas</option>
            <option value="Subestructura">Subestructura (F01-F08)</option>
            <option value="Superestructura">Superestructura (FV1-FV6)</option>
          </select>
        </div>
      </div>

      {/* 2. Sección A: Matriz de Sectorización y Elementos */}
      <div className="bg-[#0f172a] border border-[#1e293b] rounded-2xl p-5 shadow-xl flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 border-b border-[#1e293b] pb-3">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <MapPin className="w-5 h-5 text-sky-400" />
              Estructura de Sectorización de Obra (Zonas, Ejes y Frentes)
            </h3>
            <p className="text-xs text-gray-400">
              Asignación estricta de elementos constructivos a sectores geográficos sin superposiciones ni mezcla de cantidades.
            </p>
          </div>
          <span className="text-[11px] font-mono bg-slate-800 text-gray-300 px-3 py-1 rounded-lg border border-slate-700">
            {filteredSectors.length} Sectores Registrados
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredSectors.map((sec) => (
            <div 
              key={sec.id}
              className="bg-[#111827] border border-slate-800 rounded-xl p-4 flex flex-col justify-between gap-3 hover:border-sky-500/40 transition"
            >
              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between items-start">
                  <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${
                    sec.sistema === 'Subestructura'
                      ? 'bg-amber-950/60 text-amber-300 border-amber-800/40'
                      : 'bg-emerald-950/60 text-emerald-300 border-emerald-800/40'
                  }`}>
                    {sec.sistema}
                  </span>
                  <span className="text-xs font-mono font-bold text-white bg-slate-800 px-2 py-0.5 rounded">
                    {sec.codigoSector}
                  </span>
                </div>
                <h4 className="font-bold text-white text-sm mt-1">{sec.nombreSector}</h4>
                <p className="text-xs text-gray-400 font-sans">{sec.ubicacionEjes}</p>
              </div>

              <div className="bg-[#0d1527] p-3 rounded-lg border border-slate-800/80 flex flex-col gap-2 font-mono text-xs">
                <div className="text-[11px] text-gray-300 font-sans">
                  <strong className="text-white">Elementos Constructivos:</strong>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {sec.elementosIncluidos.map((el, i) => (
                      <span key={i} className="text-[10px] bg-slate-800 text-sky-200 px-2 py-0.5 rounded border border-slate-700">
                        {el}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex justify-between text-gray-400 border-t border-slate-800 pt-2 text-[11px]">
                  <span>Volumen Concreto:</span>
                  <span className="text-teal-300 font-bold">{sec.concretoTotalM3} m³</span>
                </div>
                <div className="flex justify-between text-gray-400 text-[11px]">
                  <span>Acero Refuerzo:</span>
                  <span className="text-amber-400 font-bold">{(sec.aceroTotalKg / 1000).toFixed(2)} Ton</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Sección B: Programa Semanal con Desglose Diario y Asignación de Recursos ($HH$) */}
      <div className="bg-[#0f172a] border border-[#1e293b] rounded-2xl p-5 shadow-xl flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 border-b border-[#1e293b] pb-3">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Calendar className="w-5 h-5 text-sky-400" />
              Programa Semanal de Producción (Horizonte Diario con Cuadrillas y $HH$)
            </h3>
            <p className="text-xs text-gray-400">
              Secuencia operativa diaria de frentes de trabajo, volúmenes programados, duración de turnos y rendimiento de mano de obra.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-400 font-mono">Filtrar Día:</span>
            <select
              value={selectedDay}
              onChange={(e) => setSelectedDay(e.target.value)}
              className="bg-[#111827] text-white text-xs px-3 py-1.5 rounded-lg border border-slate-700 focus:outline-none focus:border-sky-500 font-mono"
            >
              <option value="ALL">Toda la Semana (Lunes - Domingo)</option>
              <option value="Lunes">Lunes (F01-F03)</option>
              <option value="Martes">Martes (F04-F06)</option>
              <option value="Miércoles">Miércoles (FV1-FV2)</option>
              <option value="Jueves">Jueves (FV3-FV4)</option>
              <option value="Viernes">Viernes (FV5-FV6)</option>
              <option value="Sábado">Sábado (Núcleo & Escaleras)</option>
            </select>
          </div>
        </div>

        {/* Tabla de Cronograma Diario */}
        <div className="overflow-x-auto rounded-xl border border-slate-800">
          <table className="w-full text-xs text-left">
            <thead className="bg-[#111827] text-gray-400 uppercase font-mono text-[10px] border-b border-slate-800">
              <tr>
                <th className="py-3 px-3">Día / Turno</th>
                <th className="py-3 px-3">Sistema / Sector</th>
                <th className="py-3 px-3">Actividad de Obra</th>
                <th className="py-3 px-3 text-right">Cantidad Prog.</th>
                <th className="py-3 px-3">Cuadrilla Asignada</th>
                <th className="py-3 px-3 text-right">Horas-Hombre ($HH$)</th>
                <th className="py-3 px-3 text-center">Equipo Crítico</th>
                <th className="py-3 px-3 text-center">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80 font-mono text-[11px]">
              {filteredSchedule.map((item) => (
                <tr key={item.id} className="hover:bg-slate-800/40 transition">
                  <td className="py-3 px-3 font-bold text-sky-300 whitespace-nowrap">
                    {item.dia}
                  </td>
                  <td className="py-3 px-3 text-gray-300 whitespace-nowrap font-sans">
                    <span className="font-bold text-white">{item.sector}</span>
                    <span className="block text-[10px] text-gray-400">{item.sistema}</span>
                  </td>
                  <td className="py-3 px-3 font-sans font-semibold text-white">
                    {item.actividad}
                  </td>
                  <td className="py-3 px-3 text-right font-bold text-teal-300 tabular-nums">
                    {item.cantidadProgramada} {item.unidadMedida}
                  </td>
                  <td className="py-3 px-3 font-sans text-gray-300">
                    {item.cuadrillaAsignada}
                  </td>
                  <td className="py-3 px-3 text-right font-bold text-amber-400 tabular-nums">
                    {item.horasHombreHH} $HH$
                  </td>
                  <td className="py-3 px-3 text-center font-sans text-gray-300 text-[10px]">
                    <span className="bg-slate-800 px-2 py-0.5 rounded border border-slate-700">
                      {item.equipoPrincipal}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-center">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-950/60 text-emerald-400 border border-emerald-800/50">
                      {item.estado}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
