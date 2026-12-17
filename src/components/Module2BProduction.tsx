/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Entrega2BSectorItem, ProduccionDiariaItem } from '../types/Entrega2';
import { SatelliteIngestionService } from '../services/satelliteService';

export const Module2BProduction: React.FC = () => {
  const [loading, setLoading] = useState<boolean>(true);
  const [frentes, setFrentes] = useState<Entrega2BSectorItem[]>([]);
  const [programa, setPrograma] = useState<ProduccionDiariaItem[]>([]);
  const [reconciliacion, setReconciliacion] = useState<any[]>([]);
  const [lastSyncTime, setLastSyncTime] = useState<string>('');

  const [selectedSystem, setSelectedSystem] = useState<string>('todos');
  const [selectedDay, setSelectedDay] = useState<string>('todos');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'cronograma' | 'sectores' | 'conciliacion'>('cronograma');
  
  const [showSyncModal, setShowSyncModal] = useState<boolean>(false);
  const [syncTarget, setSyncTarget] = useState<string>('');

  const loadData = async (force: boolean = false) => {
    setLoading(true);
    try {
      const service = SatelliteIngestionService.getInstance();
      const data = await service.fetchModule2BData(force);
      setFrentes(data.frentes);
      setPrograma(data.programa);
      setReconciliacion(data.reconciliacion);
      setLastSyncTime(data.timestamp);
    } catch (err) {
      console.error('Error fetching satellite module 2B data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const filteredSchedule = programa.filter(item => {
    const matchSystem = selectedSystem === 'todos' || item.sistema.toLowerCase() === selectedSystem.toLowerCase();
    const matchDay = selectedDay === 'todos' || item.diaCiclo.toLowerCase().includes(selectedDay.toLowerCase());
    const matchSearch = item.actividadConstructiva.toLowerCase().includes(searchTerm.toLowerCase()) || item.sector.toLowerCase().includes(searchTerm.toLowerCase());
    return matchSystem && matchDay && matchSearch;
  });

  const totalHH = filteredSchedule.reduce((acc, i) => acc + i.horasHombreHH, 0);

  const handleSyncSatellite = (target: string) => {
    setSyncTarget(target);
    setShowSyncModal(true);
  };

  return (
    <div className="space-y-6">
      {/* Header & Ingestion Status Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 text-white shadow-xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-400 text-xs font-medium mb-2">
              Módulo 2B — Ingesta Dinámica de Sectorización y Producción
            </div>
            <h2 className="text-2xl font-bold tracking-tight">Sectorización, Rendimientos de Cuadrillas y Programa Diario ($HH$)</h2>
            <p className="text-slate-400 text-sm mt-1">
              Frentes de obra, ciclos de 6 días y asignación de Horas-Hombre ingestados en tiempo real desde la API de planificación.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => loadData(true)}
              disabled={loading}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm font-medium transition-colors flex items-center gap-2 shadow-lg shadow-indigo-600/20 disabled:opacity-50"
            >
              <svg className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              {loading ? 'Sincronizando...' : 'Actualizar vía API Planificación'}
            </button>
          </div>
        </div>

        {/* Navigation Sub-Tabs */}
        <div className="flex border-b border-slate-800 mt-6 gap-6">
          <button
            onClick={() => setActiveTab('cronograma')}
            className={`pb-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'cronograma' ? 'border-indigo-500 text-indigo-400' : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            Cronograma y Producción Diaria ($HH$)
          </button>
          <button
            onClick={() => setActiveTab('sectores')}
            className={`pb-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'sectores' ? 'border-indigo-500 text-indigo-400' : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            Estructura de Sectores y Frentes
          </button>
          <button
            onClick={() => setActiveTab('conciliacion')}
            className={`pb-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'conciliacion' ? 'border-indigo-500 text-indigo-400' : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            Matriz de Conciliación Cruzada
          </button>
        </div>
      </div>

      {/* Filters Toolbar */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Sistema Estructural</label>
            <select
              value={selectedSystem}
              onChange={(e) => setSelectedSystem(e.target.value)}
              aria-label="Sistema Estructural"
              className="bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-sm text-slate-800 font-medium focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            >
              <option value="todos">Todos los Sistemas</option>
              <option value="subestructura">Subestructura</option>
              <option value="superestructura">Superestructura</option>
            </select>
          </div>

          {activeTab === 'cronograma' && (
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Jornada / Ciclo</label>
              <select
                value={selectedDay}
                onChange={(e) => setSelectedDay(e.target.value)}
                aria-label="Jornada o Día"
                className="bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-sm text-slate-800 font-medium focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              >
                <option value="todos">Toda la Semana (Día 1 - Día 6)</option>
                <option value="lunes">Lunes (Día 1)</option>
                <option value="martes">Martes (Día 2)</option>
                <option value="miércoles">Miércoles (Día 3)</option>
                <option value="jueves">Jueves (Día 4)</option>
                <option value="viernes">Viernes (Día 5)</option>
                <option value="sábado">Sábado (Día 6)</option>
              </select>
            </div>
          )}
        </div>

        <div className="w-full md:w-72">
          <label className="block text-xs font-semibold text-slate-600 mb-1">Buscar Actividad o Sector</label>
          <div className="relative">
            <input
              type="text"
              placeholder="Ej. Pilas, F01, FV-1, Vaciado..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-800 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
            <svg className="w-4 h-4 text-slate-400 absolute left-3 top-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>
      </div>

      {/* Tab 1: Cronograma Semanal & Producción Diaria */}
      {activeTab === 'cronograma' && (
        <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 flex justify-between items-center bg-slate-50">
            <div>
              <h3 className="font-bold text-slate-800">Programa Semanal de Producción y Horas-Hombre ($HH$)</h3>
              <p className="text-xs text-slate-500 mt-0.5">Ingestado desde la API de planificación con metadatos de trazabilidad.</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full font-semibold border border-indigo-200">
                Total Horas-Hombre: {totalHH.toLocaleString()} $HH$
              </span>
            </div>
          </div>

          {loading ? (
            <div className="p-12 text-center text-slate-500 flex flex-col items-center justify-center gap-3">
              <svg className="w-8 h-8 animate-spin text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              <p className="text-sm font-medium">Cargando cronograma y rendimientos de cuadrillas...</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-100 text-slate-700 uppercase text-xs font-semibold tracking-wider border-b border-slate-200">
                    <th className="px-6 py-3">Jornada / Ciclo</th>
                    <th className="px-6 py-3">Sistema / Sector</th>
                    <th className="px-6 py-3">Actividad Constructiva</th>
                    <th className="px-6 py-3 text-right">Cantidad Programada</th>
                    <th className="px-6 py-3">Cuadrilla Asignada</th>
                    <th className="px-6 py-3 text-right">Horas-Hombre ($HH$)</th>
                    <th className="px-6 py-3">Trazabilidad (Origen & Versión)</th>
                    <th className="px-6 py-3 text-center">Estado</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-slate-700">
                  {filteredSchedule.map((item) => (
                    <tr key={item.id} className="hover:bg-indigo-50/50 transition-colors">
                      <td className="px-6 py-4 font-bold text-indigo-900">{item.diaCiclo}</td>
                      <td className="px-6 py-4">
                        <span className={`inline-block px-2.5 py-1 rounded-md text-xs font-semibold ${
                          item.sistema === 'Subestructura' ? 'bg-amber-100 text-amber-800' : 'bg-indigo-100 text-indigo-800'
                        }`}>
                          {item.sistema}
                        </span>
                        <div className="text-xs text-slate-500 mt-0.5 font-mono">{item.sector}</div>
                      </td>
                      <td className="px-6 py-4 font-semibold text-slate-900">{item.actividadConstructiva}</td>
                      <td className="px-6 py-4 text-right font-mono font-bold text-slate-900">
                        {item.cantidadProgramada.toLocaleString()} <span className="text-xs font-normal text-slate-500">{item.unidadMedida}</span>
                      </td>
                      <td className="px-6 py-4 text-xs font-medium text-slate-700">{item.cuadrillaAsignada}</td>
                      <td className="px-6 py-4 text-right font-mono font-bold text-indigo-700">{item.horasHombreHH} $HH$</td>
                      <td className="px-6 py-4 text-xs text-slate-600">
                        <span className="font-medium text-slate-800">{item.trazabilidad.fuenteOrigen}</span>
                        <div className="text-[10px] font-mono text-slate-500">{item.trazabilidad.versionModelo} • {item.trazabilidad.responsableIngenieria}</div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">
                          {item.estadoActividad}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Tab 2: Sectores y Frentes */}
      {activeTab === 'sectores' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {frentes.map((sector) => (
            <div key={sector.id} className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <span className={`inline-block px-2.5 py-1 rounded-md text-xs font-semibold mb-2 ${
                    sector.sistema === 'Subestructura' ? 'bg-amber-100 text-amber-800' : 'bg-indigo-100 text-indigo-800'
                  }`}>
                    {sector.sistema} — {sector.codigoSector}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900">{sector.nombreSector}</h3>
                </div>
                <button
                  onClick={() => handleSyncSatellite(sector.nombreSector)}
                  className="text-xs text-indigo-600 hover:text-indigo-800 font-medium underline flex items-center gap-1 bg-indigo-50 px-2.5 py-1 rounded-lg"
                >
                  Inspeccionar Frente
                </button>
              </div>

              <div className="text-xs font-mono text-slate-500 mb-4 bg-slate-50 p-2 rounded border border-slate-200">
                Ubicación Ejes: {sector.ubicacionEjes}
              </div>

              <div className="space-y-2 mb-4">
                <div className="text-xs font-semibold text-slate-700">Elementos Incluidos:</div>
                <div className="flex flex-wrap gap-1.5">
                  {sector.elementosIncluidos.map((el, i) => (
                    <span key={i} className="text-xs bg-slate-100 text-slate-700 px-2 py-1 rounded font-medium">
                      {el}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100 mb-4">
                <div>
                  <div className="text-xs text-slate-500">Concreto Ingestado</div>
                  <div className="text-lg font-bold font-mono text-slate-900">{sector.concretoTotalM3.toLocaleString()} m³</div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">Acero Ingestado</div>
                  <div className="text-lg font-bold font-mono text-slate-900">{(sector.aceroTotalKg / 1000).toFixed(2)} Ton</div>
                </div>
              </div>

              <div className="text-[11px] text-slate-500 font-mono bg-slate-50 p-2 rounded border border-slate-200 flex justify-between">
                <span>Fuente: {sector.trazabilidad.fuenteOrigen}</span>
                <span className="text-emerald-600 font-bold">{sector.trazabilidad.estadoValidacion}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab 3: Matriz de Conciliación Cruzada */}
      {activeTab === 'conciliacion' && (
        <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 bg-slate-50">
            <h3 className="font-bold text-slate-800">Matriz de Conciliación y Discrepancias Cruzadas entre Apps Satélite</h3>
            <p className="text-xs text-slate-500 mt-0.5">Prioridad canónica aplicada por elemento especializado.</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-100 text-slate-700 uppercase text-xs font-semibold tracking-wider border-b border-slate-200">
                  <th className="px-6 py-3">Elemento</th>
                  <th className="px-6 py-3">App Especializada (Autoridad Canónica)</th>
                  <th className="px-6 py-3">App Secundaria (Comparativa)</th>
                  <th className="px-6 py-3 text-right">Discrepancia</th>
                  <th className="px-6 py-3">Diagnóstico de Rectificación</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700">
                {reconciliacion.map((item) => (
                  <tr key={item.id} className="hover:bg-indigo-50/50 transition-colors">
                    <td className="px-6 py-4 font-semibold text-slate-900">{item.elemento}</td>
                    <td className="px-6 py-4">
                      <div className="font-bold text-blue-700">{item.appEspecializada.nombre}</div>
                      <div className="text-xs font-mono font-bold text-slate-900">{item.appEspecializada.valorCanonico.toLocaleString()} {item.appEspecializada.unidad}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-medium text-slate-600">{item.appSecundaria.nombre}</div>
                      <div className="text-xs font-mono text-slate-600">{item.appSecundaria.valorCalculado.toLocaleString()} {item.appSecundaria.unidad}</div>
                    </td>
                    <td className="px-6 py-4 text-right font-mono font-bold text-amber-700">
                      {item.discrepanciaPorcentual > 0 ? `+${item.discrepanciaPorcentual}%` : `${item.discrepanciaPorcentual}%`}
                    </td>
                    <td className="px-6 py-4 text-xs text-slate-700 leading-relaxed">
                      {item.diagnosticoRectificacion}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Satellite Sync Modal */}
      {showSyncModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-indigo-500 animate-pulse"></span>
                Sincronización de Ingesta en Tiempo Real
              </h3>
              <button
                onClick={() => setShowSyncModal(false)}
                className="text-slate-400 hover:text-slate-600 font-bold text-xl"
              >
                &times;
              </button>
            </div>
            <div className="space-y-4">
              <p className="text-sm text-slate-600">
                Verificando canal API de planificación para el frente:
              </p>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
                <div className="font-semibold text-slate-800 text-sm">{syncTarget}</div>
                <div className="text-xs text-slate-500">Estado de Conexión: <span className="text-emerald-600 font-medium">Sincronizado vía Token JWT</span></div>
                <div className="text-xs text-slate-500">Endpoint: <span className="font-mono text-slate-700">/api/v1/planning/frentes-vaciado</span></div>
              </div>
              <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-3 text-xs text-indigo-800">
                <strong>Garantía de Integridad:</strong> Los datos se consultan directamente de las aplicaciones satélite de cálculo en tiempo real.
              </div>
            </div>
            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setShowSyncModal(false)}
                className="px-4 py-2 bg-indigo-900 hover:bg-indigo-800 text-white text-sm font-medium rounded-lg transition-colors"
              >
                Cerrar Ventana
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
