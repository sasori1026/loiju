/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { 
  Building2, 
  Layers, 
  Clock, 
  Users, 
  ExternalLink, 
  ShieldCheck, 
  CheckCircle2, 
  Scale, 
  FolderGit2, 
  Hammer,
  Search,
  Filter
} from 'lucide-react';
import GlobalTenorSummaryCard from './GlobalTenorSummaryCard';
import { 
  DELIVERY_1_ELEMENTS, 
  LABOR_PRODUCTIVITY_DATA, 
  SUBSTRUCTURE_ELEMENT_DETAILS,
  ElementDetailCard 
} from '../data/deliveriesData';

export default function DeliveryOneSubstructure() {
  const [activeTab, setActiveTab] = useState<'elementos' | 'matriz' | 'rendimientos'>('elementos');
  const [selectedElementKey, setSelectedElementKey] = useState<string>('pilas');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSectorFilter, setSelectedSectorFilter] = useState('ALL');

  // Filtrado de elementos
  const filteredElements = DELIVERY_1_ELEMENTS.filter(item => {
    const matchesSearch = item.elemento.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.dimensiones.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.sector.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSector = selectedSectorFilter === 'ALL' || item.sector.includes(selectedSectorFilter);
    return matchesSearch && matchesSector;
  });

  // Totales de la matriz
  const totalConcretoM3 = filteredElements.reduce((acc, curr) => acc + curr.concretoM3, 0);
  const totalAceroKg = filteredElements.reduce((acc, curr) => acc + curr.aceroKg, 0);
  const tenorPromedio = totalConcretoM3 > 0 ? (totalAceroKg / totalConcretoM3).toFixed(1) : '0';

  // Rendimientos filtrados a Subestructura
  const subProductivity = LABOR_PRODUCTIVITY_DATA.filter(p => p.sistema === 'Subestructura');

  return (
    <div className="flex flex-col gap-6 max-w-7xl mx-auto py-2">
      {/* 1. Header de Entrega 1 */}
      <div className="bg-[#0d1527] border border-[#1e293b] rounded-2xl p-5 md:p-6 shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex items-center gap-4">
          <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/25 text-amber-400 shrink-0">
            <Building2 className="w-7 h-7" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] uppercase font-mono font-bold px-2 py-0.5 rounded bg-amber-950/60 text-amber-300 border border-amber-800/40">
                Dashboard Entrega 1
              </span>
              <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/40 border border-emerald-800/40 px-2 py-0.5 rounded flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" /> Cimentación & Subestructura Concluida
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight mt-1">
              Entrega 1: Subestructura - Vigas de Cimentación, Caissons y Contrapiso
            </h2>
            <p className="text-xs sm:text-sm text-gray-400">
              Desglose jerárquico por sector y elemento (F01 a F08). App asignada: <strong>App 2 (Vigas de Cimentación, Pilas y Cabezales)</strong> con cubicación rectificada de concreto, acero y rendimientos en HH.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start md:self-auto">
          <a
            href="https://ai.studio/apps/1e49f7db-9fd1-42d5-a061-57c58724dd8f?fullscreenApplet=true"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-white font-bold px-4 py-2.5 rounded-xl shadow-lg text-xs transition border border-amber-400/30"
          >
            <ShieldCheck className="w-4 h-4 text-emerald-300" />
            <span>App 2: Vigas de Cimentación & Pilas</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* 2. Recuadro Ejecutivo: Tenores por Área Techada */}
      <GlobalTenorSummaryCard currentSystemFilter="Subestructura" />

      {/* 3. Pestañas Internas de la Entrega 1 */}
      <div className="flex flex-wrap items-center gap-2 border-b border-[#1e293b] pb-2 text-xs">
        <button
          type="button"
          onClick={() => setActiveTab('elementos')}
          className={`px-4 py-2 rounded-lg font-semibold transition cursor-pointer flex items-center gap-2 ${
            activeTab === 'elementos'
              ? 'bg-amber-600 text-white shadow'
              : 'text-gray-400 hover:text-white bg-[#0f172a] border border-[#1e293b]'
          }`}
        >
          <Hammer className="w-4 h-4" />
          <span>Fichas Discriminadas por Elemento (Pilas, Vigas, etc.)</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('matriz')}
          className={`px-4 py-2 rounded-lg font-semibold transition cursor-pointer flex items-center gap-2 ${
            activeTab === 'matriz'
              ? 'bg-amber-600 text-white shadow'
              : 'text-gray-400 hover:text-white bg-[#0f172a] border border-[#1e293b]'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>Matriz por Sectores (F01 a F08)</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('rendimientos')}
          className={`px-4 py-2 rounded-lg font-semibold transition cursor-pointer flex items-center gap-2 ${
            activeTab === 'rendimientos'
              ? 'bg-amber-600 text-white shadow'
              : 'text-gray-400 hover:text-white bg-[#0f172a] border border-[#1e293b]'
          }`}
        >
          <Clock className="w-4 h-4" />
          <span>Rendimientos de Mano de Obra (Horas-Hombre)</span>
        </button>
      </div>

      {/* TAB 0: Fichas Técnicas Discriminadas por Elemento */}
      {activeTab === 'elementos' && (
        <div className="flex flex-col gap-5">
          {/* Selector de Elemento */}
          <div className="bg-[#0f172a] border border-[#1e293b] rounded-2xl p-4 shadow-xl flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-gray-400 uppercase font-mono">Seleccionar Elemento:</span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {SUBSTRUCTURE_ELEMENT_DETAILS.map((elem) => (
                <button
                  key={elem.key}
                  type="button"
                  onClick={() => setSelectedElementKey(elem.key)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer flex items-center gap-1.5 ${
                    selectedElementKey === elem.key
                      ? 'bg-amber-500 text-slate-950 font-bold shadow-md'
                      : 'bg-[#111827] text-gray-300 hover:text-white border border-slate-800'
                  }`}
                >
                  <span>{elem.nombre.split(' ')[0]}</span>
                  <span className="text-[10px] opacity-80">({elem.aceroTon}T / {elem.concretoM3}m³)</span>
                </button>
              ))}
            </div>
          </div>

          {/* Ficha Detallada del Elemento Seleccionado */}
          {(() => {
            const currentElem = SUBSTRUCTURE_ELEMENT_DETAILS.find(e => e.key === selectedElementKey) || SUBSTRUCTURE_ELEMENT_DETAILS[0];
            return (
              <div className="bg-[#0f172a] border border-[#1e293b] rounded-2xl p-5 md:p-6 shadow-xl flex flex-col gap-6">
                {/* Header Elemento */}
                <div className="flex flex-col md:flex-row justify-between md:items-center gap-3 border-b border-[#1e293b] pb-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-amber-950/70 text-amber-300 border border-amber-800/50">
                        {currentElem.sector}
                      </span>
                      <span className="text-[10px] font-mono text-indigo-400 bg-indigo-950/40 border border-indigo-800/40 px-2 py-0.5 rounded">
                        Plano: {currentElem.planoReferencia}
                      </span>
                    </div>
                    <h3 className="text-xl font-black text-white mt-1">{currentElem.nombre}</h3>
                    <p className="text-xs text-gray-400">{currentElem.subtitulo} · {currentElem.geometriaResumen}</p>
                  </div>
                  <div className="flex items-center gap-2 self-start md:self-auto">
                    <a
                      href={currentElem.appAutoridad.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-amber-300 border border-slate-700 px-3 py-1.5 rounded-xl text-xs font-semibold transition"
                    >
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{currentElem.appAutoridad.nombre}</span>
                      <ExternalLink className="w-3 h-3 text-gray-400" />
                    </a>
                  </div>
                </div>

                {/* Métricas Principales: Concreto vs Acero vs Tenor */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {/* Concreto */}
                  <div className="bg-[#111827] border border-teal-500/30 rounded-xl p-4 flex flex-col justify-between">
                    <span className="text-xs font-mono font-bold text-teal-400 uppercase">Volumen Concreto</span>
                    <div className="my-2">
                      <span className="text-3xl font-black font-mono text-white">
                        {currentElem.concretoM3.toLocaleString()}
                      </span>
                      <span className="text-sm font-bold text-teal-300 ml-1">m³</span>
                    </div>
                    <div className="text-[11px] text-gray-300 flex flex-col gap-0.5 border-t border-slate-800 pt-2">
                      <div className="flex justify-between">
                        <span className="text-gray-500">Resistencia:</span>
                        <span className="font-semibold text-white">{currentElem.resistenciaFc}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Mixers Estimados:</span>
                        <span className="font-mono text-teal-300 font-bold">{currentElem.mixersEstimados} viajes</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Desperdicio:</span>
                        <span className="font-mono text-gray-400">{currentElem.desperdicioConcretoPorc}%</span>
                      </div>
                    </div>
                  </div>

                  {/* Acero */}
                  <div className="bg-[#111827] border border-amber-500/30 rounded-xl p-4 flex flex-col justify-between">
                    <span className="text-xs font-mono font-bold text-amber-400 uppercase">Acero de Refuerzo</span>
                    <div className="my-2">
                      <span className="text-3xl font-black font-mono text-white">
                        {currentElem.aceroTon.toFixed(2)}
                      </span>
                      <span className="text-sm font-bold text-amber-300 ml-1">Ton</span>
                      <span className="text-xs text-gray-400 font-mono ml-2">({currentElem.aceroKg.toLocaleString()} kg)</span>
                    </div>
                    <div className="text-[11px] text-gray-300 flex flex-col gap-0.5 border-t border-slate-800 pt-2">
                      <span className="text-gray-500">Calibres Principales:</span>
                      <div className="flex flex-wrap gap-1 mt-0.5">
                        {currentElem.calibresPrincipales.map((c, i) => (
                          <span key={i} className="text-[10px] bg-slate-800 text-amber-200 px-1.5 py-0.5 rounded border border-slate-700">
                            {c}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Tenor por Elemento */}
                  <div className="bg-[#111827] border border-emerald-500/30 rounded-xl p-4 flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                      <span className="text-xs font-mono font-bold text-emerald-400 uppercase">Tenor del Elemento</span>
                      <span className="text-[10px] bg-emerald-950/60 text-emerald-400 border border-emerald-800/40 px-1.5 py-0.5 rounded uppercase font-bold">
                        {currentElem.estadoTenor}
                      </span>
                    </div>
                    <div className="my-2">
                      <span className="text-3xl font-black font-mono text-emerald-400">
                        {currentElem.tenorElementoKgM3.toFixed(1)}
                      </span>
                      <span className="text-sm font-bold text-emerald-300 ml-1">kg/m³</span>
                    </div>
                    <div className="text-[11px] text-gray-300 flex flex-col gap-0.5 border-t border-slate-800 pt-2">
                      <span className="text-gray-500">Benchmark Normativo:</span>
                      <span className="font-mono text-gray-300 text-[10px]">{currentElem.benchmarkTenorKgM3}</span>
                      <div className="flex justify-between mt-1 text-[10px] text-gray-400">
                        <span>Fórmula:</span>
                        <span className="font-mono text-white">Acero ({currentElem.aceroKg} kg) / Concreto ({currentElem.concretoM3} m³)</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Rendimientos Específicos del Elemento */}
                <div className="flex flex-col gap-3">
                  <h4 className="text-sm font-bold text-white flex items-center gap-2">
                    <Clock className="w-4 h-4 text-amber-400" />
                    Rendimientos de Mano de Obra y Equipos para {currentElem.nombre}
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {currentElem.rendimientos.map((rend, idx) => (
                      <div key={idx} className="bg-[#111827] border border-slate-800 rounded-xl p-3 flex flex-col justify-between gap-2">
                        <div className="flex justify-between items-start gap-1">
                          <span className="text-xs font-bold text-white leading-snug">{rend.actividad}</span>
                          <span className="text-xs font-mono font-black text-amber-400 whitespace-nowrap">
                            {rend.rendimientoHH} {rend.unidad}/HH
                          </span>
                        </div>
                        <div className="text-[10px] text-gray-300 font-mono bg-[#0d1527] p-2 rounded border border-slate-800 flex flex-col gap-1">
                          <div><span className="text-gray-500 font-sans">Cuadrilla:</span> {rend.cuadrilla}</div>
                          <div><span className="text-gray-500 font-sans">Producción:</span> <span className="text-emerald-400 font-bold">{rend.produccionDiaria}</span></div>
                          <div><span className="text-gray-500 font-sans">Equipo:</span> <span className="text-teal-300">{rend.equipoCritico}</span></div>
                        </div>
                        <div className="text-[9px] text-gray-400 bg-red-950/20 border border-red-900/30 p-1.5 rounded">
                          <strong className="text-red-400">Cuello:</strong> {rend.cuelloDeBotella}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Observación Técnica */}
                <div className="bg-[#111827] border border-slate-800 rounded-xl p-3 text-xs text-gray-300 flex items-center justify-between">
                  <div>
                    <strong className="text-white">Observación Técnica & Control de Calidad:</strong> {currentElem.observacionTecnica}
                  </div>
                  <div className="text-right font-mono text-[11px] text-gray-400 shrink-0 ml-4">
                    Inversión estimada: <strong className="text-emerald-400">${(currentElem.costoEstimadoCOP.totalCOP / 1000000).toFixed(1)}M COP</strong>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {/* TAB 1: Matriz Jerárquica Sistema - Sector - Elemento */}
      {activeTab === 'matriz' && (
        <div className="bg-[#0f172a] border border-[#1e293b] rounded-2xl p-5 shadow-xl flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3">
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Layers className="w-5 h-5 text-amber-400" />
                Matriz Jerárquica de Elementos (Cota -22.00m a N0.00)
              </h3>
              <p className="text-xs text-gray-400">
                Sistema Constructivo: <strong>Subestructura</strong> · Sectores F01 a F08 con cantidades de acero, concreto y tenor por elemento.
              </p>
            </div>

            {/* Controles de Búsqueda y Filtro */}
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-2.5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Buscar elemento o plano..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="bg-[#111827] text-white text-xs pl-9 pr-3 py-2 rounded-lg border border-slate-700 focus:outline-none focus:border-amber-500 w-48 sm:w-60"
                />
              </div>

              <select
                value={selectedSectorFilter}
                onChange={(e) => setSelectedSectorFilter(e.target.value)}
                className="bg-[#111827] text-white text-xs px-3 py-2 rounded-lg border border-slate-700 focus:outline-none focus:border-amber-500"
              >
                <option value="ALL">Todos los Sectores</option>
                <option value="F01">Sector F01 (Norte)</option>
                <option value="F02">Sector F02-F03 (Oriente)</option>
                <option value="F04">Sector F04-F06 (Sur & Núcleo)</option>
              </select>
            </div>
          </div>

          {/* Tabla de Elementos */}
          <div className="overflow-x-auto rounded-xl border border-slate-800">
            <table className="w-full text-xs text-left">
              <thead className="bg-[#111827] text-gray-400 uppercase font-mono text-[10px] border-b border-slate-800">
                <tr>
                  <th className="py-3 px-3">Sector</th>
                  <th className="py-3 px-3">Elemento Estructural</th>
                  <th className="py-3 px-3">Geometría / Dimensiones</th>
                  <th className="py-3 px-3 text-right">Concreto (m³)</th>
                  <th className="py-3 px-3">Resistencia f'c</th>
                  <th className="py-3 px-3 text-right">Acero Figurado (kg)</th>
                  <th className="py-3 px-3 text-right">Tenor (kg/m³)</th>
                  <th className="py-3 px-3 text-center">App Autoridad</th>
                  <th className="py-3 px-3 text-center">Plano</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80 font-mono text-[11px]">
                {filteredElements.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-800/40 transition">
                    <td className="py-2.5 px-3 font-semibold text-amber-300 whitespace-nowrap">
                      {item.sector}
                    </td>
                    <td className="py-2.5 px-3 font-sans font-bold text-white whitespace-nowrap">
                      {item.elemento}
                    </td>
                    <td className="py-2.5 px-3 text-gray-300 font-sans">
                      {item.dimensiones}
                    </td>
                    <td className="py-2.5 px-3 text-right font-bold text-teal-300 tabular-nums">
                      {item.concretoM3.toLocaleString(undefined, { minimumFractionDigits: 1 })}
                    </td>
                    <td className="py-2.5 px-3 text-gray-300 whitespace-nowrap font-sans">
                      {item.resistenciaFc}
                    </td>
                    <td className="py-2.5 px-3 text-right font-bold text-amber-400 tabular-nums">
                      {item.aceroKg.toLocaleString(undefined, { minimumFractionDigits: 1 })}
                    </td>
                    <td className="py-2.5 px-3 text-right tabular-nums">
                      <span className={`px-2 py-0.5 rounded font-bold ${
                        item.tenorStatus === 'optimo' 
                          ? 'bg-emerald-950/60 text-emerald-400 border border-emerald-800/50' 
                          : 'bg-amber-950/60 text-amber-400 border border-amber-800/50'
                      }`}>
                        {item.tenorElementoKgM3.toFixed(1)}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-center whitespace-nowrap font-sans text-gray-300">
                      <span className="text-[10px] bg-slate-800 px-2 py-0.5 rounded border border-slate-700">
                        {item.appAutoridad}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-center whitespace-nowrap text-indigo-400 font-bold">
                      {item.planoReferencia}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="bg-[#111827] font-mono text-xs font-bold text-white border-t-2 border-slate-700">
                <tr>
                  <td colSpan={3} className="py-3 px-3 uppercase text-right text-gray-400">
                    Totales Subestructura (Filtro Activo):
                  </td>
                  <td className="py-3 px-3 text-right text-teal-400 tabular-nums">
                    {totalConcretoM3.toLocaleString(undefined, { minimumFractionDigits: 1 })} m³
                  </td>
                  <td></td>
                  <td className="py-3 px-3 text-right text-amber-400 tabular-nums">
                    {totalAceroKg.toLocaleString(undefined, { minimumFractionDigits: 1 })} kg ({(totalAceroKg / 1000).toFixed(1)} Ton)
                  </td>
                  <td className="py-3 px-3 text-right text-emerald-400 tabular-nums">
                    {tenorPromedio} kg/m³
                  </td>
                  <td colSpan={2} className="py-3 px-3 text-center text-gray-400 text-[10px] font-sans">
                    Área Techada: 1,080 m² (Tenor: {(totalAceroKg / 1080).toFixed(2)} kg/m²)
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: Rendimientos de Mano de Obra en HH */}
      {activeTab === 'rendimientos' && (
        <div className="bg-[#0f172a] border border-[#1e293b] rounded-2xl p-5 shadow-xl flex flex-col gap-4">
          <div className="border-b border-[#1e293b] pb-3">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Clock className="w-5 h-5 text-amber-400" />
              Matriz de Rendimientos de Mano de Obra y Equipos (Subestructura)
            </h3>
            <p className="text-xs text-gray-400">
              Rendimientos unitarios en Horas-Hombre ($HH$), composición de cuadrillas y producción diaria en cimentación profunda.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {subProductivity.map((item) => (
              <div key={item.id} className="bg-[#111827] border border-slate-800 rounded-xl p-4 flex flex-col justify-between gap-3">
                <div className="flex flex-col gap-1">
                  <div className="flex justify-between items-start">
                    <span className="text-[10px] font-mono font-bold bg-amber-950/60 text-amber-400 border border-amber-800/40 px-2 py-0.5 rounded">
                      {item.frenteOElemento}
                    </span>
                    <span className="text-xs font-mono font-bold text-emerald-400">
                      {item.rendimientoUnitarioHH} {item.unidad}/HH
                    </span>
                  </div>
                  <h4 className="font-bold text-white text-sm mt-1">{item.actividad}</h4>
                </div>

                <div className="bg-[#0d1527] p-2.5 rounded-lg border border-slate-800 text-xs flex flex-col gap-1.5 font-mono">
                  <div className="flex justify-between text-gray-300 text-[11px]">
                    <span className="text-gray-500 font-sans">Cuadrilla:</span>
                    <span>{item.cuadrillaTipo}</span>
                  </div>
                  <div className="flex justify-between text-gray-300 text-[11px]">
                    <span className="text-gray-500 font-sans">Producción Esperada:</span>
                    <span className="text-amber-400 font-bold">{item.produccionDiariaEsperada} {item.unidadProduccionDiaria}</span>
                  </div>
                  <div className="flex justify-between text-gray-300 text-[11px]">
                    <span className="text-gray-500 font-sans">Equipo Crítico:</span>
                    <span className="text-teal-300 truncate max-w-[180px]">{item.equipoPrincipal}</span>
                  </div>
                </div>

                <div className="text-[10px] text-gray-400 bg-slate-900/40 p-2 rounded border border-slate-800/60">
                  <strong className="text-red-400">Cuello de Botella:</strong> {item.cuelloDeBotella}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
