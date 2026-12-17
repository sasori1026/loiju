/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { 
  FileText, 
  Trash2, 
  Calendar, 
  Sun, 
  CloudRain, 
  Plus, 
  UserCheck, 
  Boxes, 
  Users, 
  Camera, 
  AlertOctagon,
  Wrench,
  Sparkles
} from 'lucide-react';
import { INITIAL_DAILY_LOG_DATA } from '../data/wbsData';
import { DailyLogEntry } from '../types';

export default function DailyLogTab() {
  const [logs, setLogs] = useState<DailyLogEntry[]>(INITIAL_DAILY_LOG_DATA);

  // New report states
  const [newDate, setNewDate] = useState('2026-05-27');
  const [newClima, setNewClima] = useState<'Soleado' | 'Lluvia' | 'Nublado' | 'Fuerte Viento'>('Soleado');
  const [newWorkers, setNewWorkers] = useState(38);
  const [newMurosCount, setNewMurosCount] = useState(2);
  const [newSteelTons, setNewSteelTons] = useState(1.8);
  const [newConcreteM3, setNewConcreteM3] = useState(14);
  const [newIncidents, setNewIncidents] = useState('');
  const [newRestrictions, setNewRestrictions] = useState('Suministro normales.');
  const [newPhotoFilename, setNewPhotoFilename] = useState('');

  const handleCreateLog = (e: FormEvent) => {
    e.preventDefault();
    
    const newLogItem: DailyLogEntry = {
      id: `LOG-0${logs.length + 1}`,
      date: newDate,
      clima: newClima,
      personalCount: Number(newWorkers),
      activeEquipment: ['Torre Grúa Liebherr', 'Bomba estacionaria Zoomlion'],
      quantities: {
        murosVaciados: Number(newMurosCount),
        aceroInstalado: Number(newSteelTons),
        concretoVaciado: Number(newConcreteM3)
      },
      incidents: newIncidents ? [newIncidents] : [],
      restrictions: newRestrictions,
      photos: newPhotoFilename ? [newPhotoFilename] : []
    };

    setLogs([newLogItem, ...logs]); // prepends new log to show first
    
    // reset form fields
    setNewIncidents('');
    setNewPhotoFilename('');
  };

  const handleDeleteLog = (id: string) => {
    setLogs(prev => prev.filter(log => log.id !== id));
  };

  const getClimaIcon = (clima: string) => {
    switch (clima) {
      case 'Soleado': return <Sun className="w-4.5 h-4.5 text-yellow-400" />;
      case 'Lluvia': return <CloudRain className="w-4.5 h-4.5 text-blue-400" />;
      default: return <Sun className="w-4.5 h-4.5 text-gray-400" />;
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="daily-log-view">
      
      {/* Logger Subform column block */}
      <div className="lg:col-span-4 bg-[#0d1527] border border-[#1e293b] rounded-xl p-5 flex flex-col gap-4">
        <div className="flex justify-between items-center border-b border-[#1e293b] pb-2">
          <h4 className="font-semibold text-white text-sm tracking-tight flex items-center gap-2">
            <FileText className="text-[#3b82f6] w-4.5 h-4.5" />
            Reporte Diario de Campo
          </h4>
          <span className="text-[10px] bg-[#3b82f6]/10 text-[#3b82f6] border border-[#3b82f6]/20 px-2 py-0.5 rounded font-mono font-bold">
            Ingreso Rápido
          </span>
        </div>

        <form onSubmit={handleCreateLog} className="flex flex-col gap-3.5 text-xs text-slate-300">
          
          {/* Date & Weather */}
          <div className="grid grid-cols-2 gap-2">
            <div className="flex flex-col gap-1">
              <label className="text-[10px] uppercase font-bold text-gray-400">Fecha del Reporte</label>
              <input 
                type="date"
                value={newDate}
                onChange={(e) => setNewDate(e.target.value)}
                className="bg-[#111827] border border-slate-800 rounded p-2 text-white font-mono focus:outline-none focus:border-[#3b82f6]"
                required
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] uppercase font-bold text-gray-400">Estado del Clima</label>
              <select 
                value={newClima}
                onChange={(e) => setNewClima(e.target.value as any)}
                className="bg-[#111827] border border-slate-800 rounded p-2 text-slate-200 focus:outline-none focus:border-[#3b82f6]"
              >
                <option value="Soleado">☀ Soleado</option>
                <option value="Lluvia">☔ Lluvia</option>
                <option value="Nublado">☁ Nublado</option>
                <option value="Fuerte Viento">💨 Fuerte Viento</option>
              </select>
            </div>
          </div>

          {/* Logistics staffing & machinery */}
          <div className="flex flex-col gap-1">
            <label className="text-[10px] uppercase font-bold text-gray-400">Personal Activo (Operarios / Cuadrillas)</label>
            <div className="relative">
              <Users className="absolute left-2.5 top-2.5 w-4 h-4 text-gray-500" />
              <input 
                type="number"
                value={newWorkers}
                onChange={(e) => setNewWorkers(Math.max(0, Number(e.target.value)))}
                className="pl-8 w-full bg-[#111827] border border-slate-800 rounded p-2 text-white font-mono focus:outline-none"
                required
              />
            </div>
          </div>

          {/* Metric Quantities block */}
          <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-800 flex flex-col gap-2.5">
            <span className="text-[10px] font-bold text-[#3b82f6] uppercase tracking-wider block">Avances de Obra del Turno</span>
            
            <div className="grid grid-cols-3 gap-1.5 text-center font-mono">
              <div className="flex flex-col bg-[#111827] p-1.5 rounded border border-slate-800">
                <span className="text-[9px] text-gray-400">Muros Listos</span>
                <input 
                  type="number"
                  value={newMurosCount}
                  onChange={(e) => setNewMurosCount(Math.max(0, Number(e.target.value)))}
                  className="bg-transparent border-none text-center text-white font-bold text-sm outline-none mt-1"
                />
                <span className="text-[8px] text-gray-500 font-sans">unidades</span>
              </div>
              
              <div className="flex flex-col bg-[#111827] p-1.5 rounded border border-slate-800">
                <span className="text-[9px] text-gray-400">Acero Atado</span>
                <input 
                  type="number"
                  step="0.1"
                  value={newSteelTons}
                  onChange={(e) => setNewSteelTons(Math.max(0, Number(e.target.value)))}
                  className="bg-transparent border-none text-center text-white font-bold text-sm outline-none mt-1"
                />
                <span className="text-[8px] text-gray-500 font-sans">toneladas</span>
              </div>

              <div className="flex flex-col bg-[#111827] p-1.5 rounded border border-slate-800">
                <span className="text-[9px] text-gray-400">Conc. Vac.</span>
                <input 
                  type="number"
                  value={newConcreteM3}
                  onChange={(e) => setNewConcreteM3(Math.max(0, Number(e.target.value)))}
                  className="bg-transparent border-none text-center text-white font-bold text-sm outline-none mt-1"
                />
                <span className="text-[8px] text-gray-500 font-sans">m³ cubos</span>
              </div>
            </div>
          </div>

          {/* Incidents & Bottlenecks */}
          <div className="flex flex-col gap-1">
            <label className="text-[10px] uppercase font-bold text-gray-400">Observaciones o Demoras del Día</label>
            <textarea 
              placeholder="e.g. Parada técnica de la bomba de concreto por 40 min, roturas menores..."
              value={newIncidents}
              onChange={(e) => setNewIncidents(e.target.value)}
              className="bg-[#111827] border border-slate-800 rounded p-2 text-white h-14 resize-none focus:outline-none focus:border-[#3b82f6]"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[10px] uppercase font-bold text-gray-400">Simulación del Registro Fotográfico (Archivo)</label>
            <div className="relative">
              <Camera className="absolute left-2.5 top-2.5 w-4 h-4 text-gray-500" />
              <input 
                type="text"
                placeholder="e.g. foto_muro_P12.jpg"
                value={newPhotoFilename}
                onChange={(e) => setNewPhotoFilename(e.target.value)}
                className="pl-8 w-full bg-[#111827] border border-slate-800 rounded p-2 text-white font-mono focus:outline-none"
              />
            </div>
          </div>

          <button 
            type="submit"
            className="w-full bg-[#3b82f6] hover:bg-[#3b82f6]/90 text-white font-bold p-2.5 rounded-lg transition-colors flex items-center justify-center gap-1.5 mt-1"
          >
            <Plus className="w-4 h-4" /> Registrar Jornada
          </button>
        </form>
      </div>

      {/* Chronic list of preceding site logs */}
      <div className="lg:col-span-8 bg-[#0d1527] border border-[#1e293b] rounded-xl p-5 flex flex-col gap-4">
        <h4 className="font-semibold text-white text-sm tracking-tight flex items-center gap-2 border-b border-[#1e293b] pb-2">
          <Boxes className="text-[#10b981] w-4.5 h-4.5" />
          Bitácora Histórica de Obra (Sucesión Temporal)
        </h4>

        {/* Dynamic Log Feed */}
        <div className="flex flex-col gap-3.5 overflow-y-auto max-h-[460px] pr-2 scrollbar-thinRef">
          {logs.map((log) => {
            const hasIncidents = log.incidents.length > 0;
            return (
              <div 
                key={log.id}
                className="bg-[#111827] border border-slate-800 rounded-xl p-4 flex flex-col gap-3 text-xs text-slate-300 relative group"
              >
                {/* Delete button absolute */}
                <button 
                  onClick={() => handleDeleteLog(log.id)}
                  className="absolute top-4 right-4 p-1 hover:bg-slate-800 text-gray-500 hover:text-[#ef4444] rounded transition"
                  title="Eliminar Reporte"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>

                {/* Day Header metadata */}
                <div className="flex justify-between items-center border-b border-slate-800 pb-2 mr-6">
                  <div className="flex items-center gap-2.5">
                    <Calendar className="w-4 h-4 text-[#3b82f6]" />
                    <span className="font-mono font-bold text-white text-sm tracking-tight">{log.date}</span>
                    <span className="font-mono text-[9px] bg-slate-800 text-slate-400 px-1.5 rounded-sm">
                      {log.id}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {getClimaIcon(log.clima)}
                    <span className="text-gray-400 font-semibold">{log.clima}</span>
                  </div>
                </div>

                {/* KPI metrics row for shift */}
                <div className="grid grid-cols-3 gap-2.5 text-center font-mono">
                  <div className="bg-slate-900 border border-slate-850 p-2 rounded-lg flex flex-col">
                    <span className="text-[8.5px] text-gray-500 uppercase font-bold">Muros Vaciados</span>
                    <span className="text-white text-base font-extrabold mt-0.5">{log.quantities.murosVaciados}</span>
                    <span className="text-[8px] text-gray-600 font-sans">unid</span>
                  </div>
                  <div className="bg-slate-900 border border-slate-850 p-2 rounded-lg flex flex-col">
                    <span className="text-[8.5px] text-gray-500 uppercase font-bold">Acero Atado</span>
                    <span className="text-white text-base font-extrabold mt-0.5">{log.quantities.aceroInstalado}</span>
                    <span className="text-[8px] text-gray-600 font-sans">toneladas</span>
                  </div>
                  <div className="bg-slate-900 border border-slate-850 p-2 rounded-lg flex flex-col">
                    <span className="text-[8.5px] text-gray-500 uppercase font-bold">Concreto Vaciado</span>
                    <span className="text-white text-base font-extrabold mt-0.5">{log.quantities.concretoVaciado}</span>
                    <span className="text-[8px] text-gray-600 font-sans">m³ metros</span>
                  </div>
                </div>

                {/* Additional staffing and logs */}
                <div className="flex flex-col gap-2 bg-slate-900/50 p-3 rounded-lg border border-slate-850 text-[11px]">
                  <div className="flex justify-between text-gray-400 text-[10px]">
                    <span className="flex items-center gap-1">
                      <UserCheck className="w-3.5 h-3.5 text-slate-500" />
                      Fuerza Laboral Activa: <strong className="text-slate-300 font-semibold">{log.personalCount} obreros</strong>
                    </span>
                    <span className="hidden md:inline-flex items-center gap-1">
                      <Wrench className="w-3.5 h-3.5 text-slate-500" />
                      Machinery active
                    </span>
                  </div>

                  {log.activeEquipment.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-0.5">
                      {log.activeEquipment.map((eq, idx) => (
                        <span key={idx} className="bg-slate-800 text-slate-300 text-[9px] px-1.5 py-0.2 rounded border border-slate-750">
                          {eq}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Obstacles / Restrictions */}
                  <p className="text-slate-300 mt-1 leading-snug">
                    <strong className="text-gray-400">Restricciones:</strong> {log.restrictions}
                  </p>
                </div>

                {/* Warning incidents alerts if present */}
                {hasIncidents && (
                  <div className="bg-rose-500/10 border border-rose-500/20 text-[#ef4444] rounded-lg p-2.5 flex items-start gap-2.5 text-[11px] leading-tight animate-pulse">
                    <AlertOctagon className="w-4 h-4 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-extrabold text-[10px] uppercase tracking-wider block">Incidencias Críticas Reportadas</span>
                      {log.incidents.map((inc, i) => <p key={i} className="text-slate-200 mt-0.5">{inc}</p>)}
                    </div>
                  </div>
                )}

                {/* Photos simulated */}
                {log.photos.length > 0 && (
                  <div className="flex gap-1.5 items-center text-[10px] text-[#3b82f6] border border-[#3b82f6]/20 bg-[#3b82f6]/5 rounded px-2.5 py-1 w-full max-w-fit cursor-pointer hover:bg-[#3b82f6]/10">
                    <Camera className="w-3.5 h-3.5" />
                    <span>Evidencia Adjunta: {log.photos[0]}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
