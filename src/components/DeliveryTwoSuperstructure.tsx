/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { 
  Building2, 
  Layers, 
  Clock, 
  Scale, 
  CheckCircle2, 
  AlertTriangle, 
  ExternalLink, 
  Search, 
  Filter, 
  ArrowRight,
  ShieldCheck,
  Cpu,
  Sparkles,
  Hammer
} from 'lucide-react';
import GlobalTenorSummaryCard from './GlobalTenorSummaryCard';
import { 
  DELIVERY_2_ELEMENTS, 
  CROSS_APP_RECONCILIATION, 
  LABOR_PRODUCTIVITY_DATA,
  SUPERSTRUCTURE_ELEMENT_DETAILS 
} from '../data/deliveriesData';

export default function DeliveryTwoSuperstructure() {
  const [activeTab, setActiveTab] = useState<'elementos' | 'matriz' | 'conciliacion' | 'rendimientos'>('elementos');
  const [selectedElementKey, setSelectedElementKey] = useState<string>('muros');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFrenteFilter, setSelectedFrenteFilter] = useState('ALL');

  // Filtrado de elementos
  const filteredElements = DELIVERY_2_ELEMENTS.filter(item => {
    const matchesSearch = item.elemento.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.dimensiones.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.sector.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFrente = selectedFrenteFilter === 'ALL' || item.sector.includes(selectedFrenteFilter);
    return matchesSearch && matchesFrente;
  });

  // Totales de la matriz
  const totalConcretoM3 = filteredElements.reduce((acc, curr) => acc + curr.concretoM3, 0);
  const totalAceroKg = filteredElements.reduce((acc, curr) => acc + curr.aceroKg, 0);
  const tenorPromedio = totalConcretoM3 > 0 ? (totalAceroKg / totalConcretoM3).toFixed(1) : '0';

  // Rendimientos filtrados a Superestructura
  const superProductivity = LABOR_PRODUCTIVITY_DATA.filter(p => p.sistema === 'Superestructura');

  return (
    <div className="flex flex-col gap-6 max-w-7xl mx-auto py-2">
      {/* 1. Header de Entrega 2 */}
      <div className="bg-[#0d1527] border border-[#1e293b] rounded-2xl p-5 md:p-6 shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex items-center gap-4">
          <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 shrink-0">
            <Building2 className="w-7 h-7" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] uppercase font-mono font-bold px-2 py-0.5 rounded bg-emerald-950/60 text-emerald-300 border border-emerald-800/40">
                Dashboard Entrega 2
              </span>
              <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/40 border border-emerald-800/40 px-2 py-0.5 rounded flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" /> Superestructura (20 Niveles): Muros, Losas y Escaleras
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight mt-1">
              Entrega 2: Superestructura - Muros, Losas, Escaleras y Formaleta
            </h2>
            <p className="text-xs sm:text-sm text-gray-400">
              Desglose jerárquico por frentes (FV-1 a FV-6), tenores por área techada oficial (7.980 m² Superestructura / 8.416 m² Proyecto), rendimientos en HH y verificación canónica de apps de superestructura (App 1: Muros, App 3: Losas y App 4: Escaleras).
            </p>
          </div>
        </div>

        {/* Acceso a Suite de Apps de Superestructura */}
        <div className="flex flex-wrap items-center gap-2 self-start md:self-auto">
          <a
            href="https://ai.studio/apps/a86132b1-403b-4e44-ab8e-70a7f321a6f9?fullscreenApplet=true"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/30 text-amber-300 text-xs font-semibold transition"
          >
            <span>App 1: Muros (20 Niv)</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <a
            href="https://ai.studio/apps/9ad5e69d-bcc5-4911-96ef-e723637fd074?fullscreenApplet=true"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-teal-500/15 hover:bg-teal-500/25 border border-teal-500/30 text-teal-300 text-xs font-semibold transition"
          >
            <span>App 3: Losas & Nido 2D</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <a
            href="https://ai.studio/apps/707fd56e-56dc-47ee-9460-5887d5f5ebc8?fullscreenApplet=true"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-purple-500/15 hover:bg-purple-500/25 border border-purple-500/30 text-purple-300 text-xs font-semibold transition"
          >
            <span>App 4: Escaleras</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <a
            href="https://ai.studio/apps/2a217500-5c47-4e5a-8280-1382ebea02ff"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-gray-300 text-xs font-semibold transition"
          >
            <span>Módulo Formaleta</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* 2. Recuadro Ejecutivo: Tenores por Área Techada */}
      <GlobalTenorSummaryCard currentSystemFilter="Superestructura" />

      {/* 3. Pestañas Internas de la Entrega 2 */}
      <div className="flex flex-wrap items-center gap-2 border-b border-[#1e293b] pb-2 text-xs">
        <button
          type="button"
          onClick={() => setActiveTab('elementos')}
          className={`px-4 py-2 rounded-lg font-semibold transition cursor-pointer flex items-center gap-2 ${
            activeTab === 'elementos'
              ? 'bg-emerald-600 text-white shadow'
              : 'text-gray-400 hover:text-white bg-[#0f172a] border border-[#1e293b]'
          }`}
        >
          <Hammer className="w-4 h-4" />
          <span>Fichas Discriminadas por Elemento (Muros, Vigas, Losas, etc.)</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('matriz')}
          className={`px-4 py-2 rounded-lg font-semibold transition cursor-pointer flex items-center gap-2 ${
            activeTab === 'matriz'
              ? 'bg-emerald-600 text-white shadow'
              : 'text-gray-400 hover:text-white bg-[#0f172a] border border-[#1e293b]'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>Matriz de Superestructura (Frentes FV-1 a FV-6)</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('conciliacion')}
          className={`px-4 py-2 rounded-lg font-semibold transition cursor-pointer flex items-center gap-2 ${
            activeTab === 'conciliacion'
              ? 'bg-emerald-600 text-white shadow'
              : 'text-gray-400 hover:text-white bg-[#0f172a] border border-[#1e293b]'
          }`}
        >
          <Cpu className="w-4 h-4 text-sky-400" />
          <span>Corroboración Cruzada y Conciliación Satélite</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('rendimientos')}
          className={`px-4 py-2 rounded-lg font-semibold transition cursor-pointer flex items-center gap-2 ${
            activeTab === 'rendimientos'
              ? 'bg-emerald-600 text-white shadow'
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
              {SUPERSTRUCTURE_ELEMENT_DETAILS.map((elem) => (
                <button
                  key={elem.key}
                  type="button"
                  onClick={() => setSelectedElementKey(elem.key)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer flex items-center gap-1.5 ${
                    selectedElementKey === elem.key
                      ? 'bg-emerald-500 text-slate-950 font-bold shadow-md'
                      : 'bg-[#111827] text-gray-300 hover:text-white border border-slate-800'
                  }`}
                >
                  <span>{elem.nombre.split(' ')[0]}</span>
                  <span className="text-[10px] opacity-80">
                    {elem.key === 'formaleta' ? '(18,450 m²)' : `(${elem.aceroTon}T / ${elem.concretoM3}m³)`}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Ficha Detallada del Elemento Seleccionado */}
          {(() => {
            const currentElem = SUPERSTRUCTURE_ELEMENT_DETAILS.find(e => e.key === selectedElementKey) || SUPERSTRUCTURE_ELEMENT_DETAILS[0];
            return (
              <div className="bg-[#0f172a] border border-[#1e293b] rounded-2xl p-5 md:p-6 shadow-xl flex flex-col gap-6">
                {/* Header Elemento */}
                <div className="flex flex-col md:flex-row justify-between md:items-center gap-3 border-b border-[#1e293b] pb-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-950/70 text-emerald-300 border border-emerald-800/50">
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
                      className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-slate-700 px-3 py-1.5 rounded-xl text-xs font-semibold transition"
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
                    <span className="text-xs font-mono font-bold text-teal-400 uppercase">
                      {currentElem.key === 'formaleta' ? 'Área de Contacto Encofrado' : 'Volumen Concreto'}
                    </span>
                    <div className="my-2">
                      <span className="text-3xl font-black font-mono text-white">
                        {currentElem.key === 'formaleta' ? '18,450' : currentElem.concretoM3.toLocaleString()}
                      </span>
                      <span className="text-sm font-bold text-teal-300 ml-1">
                        {currentElem.key === 'formaleta' ? 'm²' : 'm³'}
                      </span>
                    </div>
                    <div className="text-[11px] text-gray-300 flex flex-col gap-0.5 border-t border-slate-800 pt-2">
                      <div className="flex justify-between">
                        <span className="text-gray-500">Resistencia:</span>
                        <span className="font-semibold text-white">{currentElem.resistenciaFc}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Mixers / Rotación:</span>
                        <span className="font-mono text-teal-300 font-bold">
                          {currentElem.key === 'formaleta' ? '400 m²/día rotación' : `${currentElem.mixersEstimados} viajes`}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Desperdicio:</span>
                        <span className="font-mono text-gray-400">{currentElem.desperdicioConcretoPorc}%</span>
                      </div>
                    </div>
                  </div>

                  {/* Acero */}
                  <div className="bg-[#111827] border border-amber-500/30 rounded-xl p-4 flex flex-col justify-between">
                    <span className="text-xs font-mono font-bold text-amber-400 uppercase">
                      {currentElem.key === 'formaleta' ? 'Equipo y Corbatas' : 'Acero de Refuerzo'}
                    </span>
                    <div className="my-2">
                      <span className="text-3xl font-black font-mono text-white">
                        {currentElem.key === 'formaleta' ? '400' : currentElem.aceroTon.toFixed(2)}
                      </span>
                      <span className="text-sm font-bold text-amber-300 ml-1">
                        {currentElem.key === 'formaleta' ? 'm²/ciclo' : 'Ton'}
                      </span>
                      {currentElem.key !== 'formaleta' && (
                        <span className="text-xs text-gray-400 font-mono ml-2">({currentElem.aceroKg.toLocaleString()} kg)</span>
                      )}
                    </div>
                    <div className="text-[11px] text-gray-300 flex flex-col gap-0.5 border-t border-slate-800 pt-2">
                      <span className="text-gray-500">Calibres Principales / Componentes:</span>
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
                    <Clock className="w-4 h-4 text-emerald-400" />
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
                <Layers className="w-5 h-5 text-emerald-400" />
                Matriz Jerárquica de Elementos: Superestructura (20 Pisos)
              </h3>
              <p className="text-xs text-gray-400">
                Sistema Constructivo: <strong>Superestructura</strong> · Frentes FV-1 a FV-6 con cantidades de acero, concreto y tenor por elemento.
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
                  className="bg-[#111827] text-white text-xs pl-9 pr-3 py-2 rounded-lg border border-slate-700 focus:outline-none focus:border-emerald-500 w-48 sm:w-60"
                />
              </div>

              <select
                value={selectedFrenteFilter}
                onChange={(e) => setSelectedFrenteFilter(e.target.value)}
                className="bg-[#111827] text-white text-xs px-3 py-2 rounded-lg border border-slate-700 focus:outline-none focus:border-emerald-500"
              >
                <option value="ALL">Todos los Frentes</option>
                <option value="FV-1">Frente 1 (Aptos 01-02)</option>
                <option value="FV-2">Frente 2 (Aptos 03-04)</option>
                <option value="FV-3">Frente 3 (Aptos 05-06 & Núcleo)</option>
                <option value="FV-4">Frentes 4-6 (Aptos 07-12)</option>
              </select>
            </div>
          </div>

          {/* Tabla de Elementos */}
          <div className="overflow-x-auto rounded-xl border border-slate-800">
            <table className="w-full text-xs text-left">
              <thead className="bg-[#111827] text-gray-400 uppercase font-mono text-[10px] border-b border-slate-800">
                <tr>
                  <th className="py-3 px-3">Frente / Sector</th>
                  <th className="py-3 px-3">Elemento Estructural</th>
                  <th className="py-3 px-3">Geometría / Alcance</th>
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
                    <td className="py-2.5 px-3 font-semibold text-emerald-300 whitespace-nowrap">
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
                    Totales Superestructura (Filtro Activo):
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
                    Área Techada: 7,200 m² (Tenor: {(totalAceroKg / 7200).toFixed(2)} kg/m²)
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: Corroboración Cruzada y Conciliación Satélite */}
      {activeTab === 'conciliacion' && (
        <div className="bg-[#0f172a] border border-[#1e293b] rounded-2xl p-5 shadow-xl flex flex-col gap-4">
          <div className="border-b border-[#1e293b] pb-3 flex flex-col sm:flex-row justify-between sm:items-center gap-2">
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Cpu className="w-5 h-5 text-sky-400" />
                Motor de Corroboración Cruzada y Conciliación entre Apps Satélite
              </h3>
              <p className="text-xs text-gray-400">
                Identificación de cálculos relacionados entre aplicaciones satélite, adopción de la <strong>verdad canónica</strong> y rectificación de desviaciones.
              </p>
            </div>
            <span className="text-[11px] font-mono text-emerald-400 bg-emerald-950/60 border border-emerald-800/40 px-3 py-1 rounded-lg">
              Regla: Prioridad Canónica Estricta a la App Especializada
            </span>
          </div>

          <div className="flex flex-col gap-4">
            {CROSS_APP_RECONCILIATION.map((item) => (
              <div 
                key={item.id}
                className="bg-[#111827] border border-slate-800 rounded-xl p-4 flex flex-col gap-3"
              >
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 border-b border-slate-800 pb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-white bg-slate-800 px-2 py-0.5 rounded">
                      {item.id}
                    </span>
                    <h4 className="font-bold text-white text-sm">{item.elemento}</h4>
                  </div>
                  <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded bg-emerald-950/60 text-emerald-400 border border-emerald-800/50 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> {item.estado}
                  </span>
                </div>

                {/* Comparación lado a lado de las dos apps */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  {/* App Especializada (Autoridad) */}
                  <div className="bg-[#0b1222] border border-emerald-500/30 rounded-lg p-3 flex flex-col justify-between gap-2">
                    <div className="flex justify-between items-start">
                      <div className="flex items-center gap-1.5">
                        <ShieldCheck className="w-4 h-4 text-emerald-400" />
                        <span className="text-[11px] font-bold text-emerald-300">
                          App de Autoridad Canónica
                        </span>
                      </div>
                      <a 
                        href={item.appEspecializada.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[10px] text-emerald-400 hover:text-emerald-300 flex items-center gap-1 underline"
                      >
                        <span>Abrir</span>
                        <ExternalLink className="w-2.5 h-2.5" />
                      </a>
                    </div>
                    <div className="font-bold text-white">{item.appEspecializada.nombre}</div>
                    <div className="text-xl font-black font-mono text-emerald-400">
                      {item.appEspecializada.valorCanonico.toLocaleString()} {item.appEspecializada.unidad}
                    </div>
                    <p className="text-[11px] text-gray-400 font-sans leading-relaxed">
                      <strong>Criterio:</strong> {item.appEspecializada.criterio}
                    </p>
                  </div>

                  {/* App Secundaria (Aproximación) */}
                  <div className="bg-[#0b1222] border border-amber-500/30 rounded-lg p-3 flex flex-col justify-between gap-2">
                    <div className="flex justify-between items-start">
                      <div className="flex items-center gap-1.5">
                        <AlertTriangle className="w-4 h-4 text-amber-400" />
                        <span className="text-[11px] font-bold text-amber-300">
                          App Secundaria (Cálculo Aproximado)
                        </span>
                      </div>
                      <a 
                        href={item.appSecundaria.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[10px] text-amber-400 hover:text-amber-300 flex items-center gap-1 underline"
                      >
                        <span>Abrir</span>
                        <ExternalLink className="w-2.5 h-2.5" />
                      </a>
                    </div>
                    <div className="font-bold text-white">{item.appSecundaria.nombre}</div>
                    <div className="text-xl font-black font-mono text-amber-400">
                      {item.appSecundaria.valorCalculado.toLocaleString()} {item.appSecundaria.unidad}
                    </div>
                    <p className="text-[11px] text-gray-400 font-sans leading-relaxed">
                      <strong>Criterio:</strong> {item.appSecundaria.criterio}
                    </p>
                  </div>
                </div>

                {/* Dictamen de Rectificación y Desviación */}
                <div className="bg-[#070b13] border border-slate-800 rounded-lg p-3 flex flex-col sm:flex-row justify-between sm:items-center gap-2 text-xs">
                  <div className="flex items-center gap-2 text-gray-300">
                    <strong className="text-white">Dictamen de Rectificación:</strong>
                    <span className="text-gray-400 text-[11px]">{item.diagnosticoRectificacion}</span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0 font-mono text-xs">
                    <span className="text-gray-400 text-[10px]">Discrepancia:</span>
                    <span className={`px-2 py-0.5 rounded font-bold ${
                      item.discrepanciaPorcentual < 0 ? 'bg-red-950/60 text-red-400' : 'bg-amber-950/60 text-amber-400'
                    }`}>
                      {item.discrepanciaAbsoluta > 0 ? '+' : ''}{item.discrepanciaAbsoluta.toLocaleString()} ({item.discrepanciaPorcentual}%)
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: Rendimientos de Mano de Obra en HH */}
      {activeTab === 'rendimientos' && (
        <div className="bg-[#0f172a] border border-[#1e293b] rounded-2xl p-5 shadow-xl flex flex-col gap-4">
          <div className="border-b border-[#1e293b] pb-3">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Clock className="w-5 h-5 text-emerald-400" />
              Matriz de Rendimientos de Mano de Obra y Equipos (Superestructura)
            </h3>
            <p className="text-xs text-gray-400">
              Rendimientos unitarios en Horas-Hombre ($HH$), cuadrillas asignadas y ciclo diario de vaciado y rotación de formaleta (400 m²/día).
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {superProductivity.map((item) => (
              <div key={item.id} className="bg-[#111827] border border-slate-800 rounded-xl p-4 flex flex-col justify-between gap-3">
                <div className="flex flex-col gap-1">
                  <div className="flex justify-between items-start">
                    <span className="text-[10px] font-mono font-bold bg-emerald-950/60 text-emerald-400 border border-emerald-800/40 px-2 py-0.5 rounded truncate max-w-[130px]">
                      {item.frenteOElemento}
                    </span>
                    <span className="text-xs font-mono font-bold text-amber-400">
                      {item.rendimientoUnitarioHH} {item.unidad}/HH
                    </span>
                  </div>
                  <h4 className="font-bold text-white text-sm mt-1">{item.actividad}</h4>
                </div>

                <div className="bg-[#0d1527] p-2.5 rounded-lg border border-slate-800 text-xs flex flex-col gap-1.5 font-mono">
                  <div className="flex justify-between text-gray-300 text-[11px]">
                    <span className="text-gray-500 font-sans">Cuadrilla:</span>
                    <span className="truncate max-w-[140px]">{item.cuadrillaTipo}</span>
                  </div>
                  <div className="flex justify-between text-gray-300 text-[11px]">
                    <span className="text-gray-500 font-sans">Producción Esperada:</span>
                    <span className="text-emerald-400 font-bold">{item.produccionDiariaEsperada} {item.unidadProduccionDiaria}</span>
                  </div>
                  <div className="flex justify-between text-gray-300 text-[11px]">
                    <span className="text-gray-500 font-sans">Equipo Crítico:</span>
                    <span className="text-teal-300 truncate max-w-[140px]">{item.equipoPrincipal}</span>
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
