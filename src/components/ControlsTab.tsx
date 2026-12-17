/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { 
  ShieldCheck, 
  UserCheck, 
  Plus, 
  Trash2, 
  Check, 
  FileText, 
  AlertTriangle, 
  X,
  Lock,
  ThumbsUp,
  Flame
} from 'lucide-react';
import { RACI_MATRIX_DATA, INITIAL_ITP_DATA } from '../data/wbsData';
import { ITPItem } from '../types';

export default function ControlsTab() {
  const [itpItems, setItpItems] = useState<ITPItem[]>(INITIAL_ITP_DATA);
  const [selectedRoleFilter, setSelectedRoleFilter] = useState('ALL');

  // Register New Inspection Form fields
  const [newInspectionName, setNewInspectionName] = useState('');
  const [newType, setNewType] = useState('Ensayos de Concreto');
  const [newHoldPoint, setNewHoldPoint] = useState('');
  const [newInspector, setNewInspector] = useState('Inspector QA/QC Interno');

  const handleApprove = (itpId: string) => {
    setItpItems(prev => prev.map(item => {
      if (item.id === itpId) {
        return {
          ...item,
          status: 'approved',
          inspector: 'Ingeniero Residente (Firma Digital)'
        };
      }
      return item;
    }));
  };

  const handleReject = (itpId: string) => {
    setItpItems(prev => prev.map(item => {
      if (item.id === itpId) {
        return {
          ...item,
          status: 'rejected',
          inspector: 'Ingeniero Residente (Firma Digital)'
        };
      }
      return item;
    }));
  };

  const handleCreateInspection = (e: FormEvent) => {
    e.preventDefault();
    if (!newInspectionName.trim()) return;

    const newItem: ITPItem = {
      id: `ITP-0${itpItems.length + 1}`,
      activityName: newInspectionName,
      inspectionType: newType,
      frequency: 'Cada Unidad',
      responsable: 'Equipo General',
      holdPointCode: newHoldPoint ? newHoldPoint : undefined,
      holdPointRequired: !!newHoldPoint,
      status: 'pending',
      inspector: newInspector
    };

    setItpItems(prev => [...prev, newItem]);
    setNewInspectionName('');
    setNewHoldPoint('');
  };

  const handleDeleteInspection = (id: string) => {
    setItpItems(prev => prev.filter(item => item.id !== id));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return { text: 'text-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/20', label: 'LIBERADO (Aprobado)' };
      case 'rejected': return { text: 'text-rose-400', bg: 'bg-rose-500/10 border-rose-500/20', label: 'RECHAZADO' };
      default: return { text: 'text-amber-400', bg: 'bg-amber-500/10 border-amber-500/20', label: 'PENDIENTE FIRMA' };
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="controls-tab-view">
      
      {/* Dynamic ITP quality registry */}
      <div className="lg:col-span-8 bg-[#0d1527] border border-[#1e293b] rounded-xl p-5 flex flex-col gap-4">
        <div className="flex justify-between items-center border-b border-[#1e293b] pb-2">
          <h4 className="font-semibold text-white text-sm tracking-tight flex items-center gap-2">
            <ShieldCheck className="text-[#3b82f6] width-4.5 height-4.5" />
            Plan de Inspección y Ensayos (ITP Ledger)
          </h4>
          <span className="text-[10px] bg-[#3b82f6]/10 text-[#3b82f6] border border-[#3b82f6]/20 px-2 py-0.5 rounded font-mono font-bold">
            Metodología QA/QC Sismorresistente
          </span>
        </div>

        <p className="text-xs text-gray-400 leading-relaxed">
          Garantiza la trazabilidad estructural del edificio. Aquellas inspecciones con <strong>Hold Points</strong> activos bloquean la ejecución hasta que se registre la respectiva aprobación digital de la interventoría de obra.
        </p>

        {/* Dynamic ITP Grid rendering */}
        <div className="flex flex-col gap-2.5 overflow-y-auto max-h-[380px] pr-1.5 scrollbar-thin" id="itp-grid-list">
          {itpItems.map((item) => {
            const statusStyle = getStatusColor(item.status);
            return (
              <div 
                key={item.id}
                className="bg-[#111827] border border-slate-800 rounded-lg p-3 flex flex-col md:flex-row justify-between gap-3 items-start md:items-center text-xs text-slate-300"
              >
                <div className="flex flex-col gap-1 pr-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-mono text-[9px] bg-slate-800 text-slate-400 px-1 rounded">
                      Ref {item.id}
                    </span>
                    <span className="text-[10px] text-gray-400">
                      T: {item.inspectionType}
                    </span>
                    {item.holdPointRequired && (
                      <span className="text-[9px] font-bold text-[#ef4444] bg-[#ef4444]/10 border border-[#ef4444]/25 px-1.5 rounded flex items-center gap-0.5">
                        <Lock className="w-2.5 h-2.5" />
                        HP {item.holdPointCode || 'HP-02'}
                      </span>
                    )}
                  </div>
                  <span className="font-bold text-white text-xs mt-0.5">{item.activityName}</span>
                  {item.inspector && (
                    <span className="text-[10.5px] text-slate-400">
                      Verificado por: <strong className="text-slate-300">{item.inspector}</strong>
                    </span>
                  )}
                  {item.recordFile && (
                    <span className="text-[10px] text-[#3b82f6] hover:underline flex items-center gap-1 cursor-pointer">
                      <FileText className="w-3 h-3" />
                      Documento: {item.recordFile}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0 self-end md:self-center">
                  <span className={`px-2 py-0.5 rounded font-mono text-[10px] border font-bold ${statusStyle.text} ${statusStyle.bg}`}>
                    {statusStyle.label}
                  </span>

                  {item.status === 'pending' ? (
                    <div className="flex items-center gap-1">
                      <button 
                        onClick={() => handleApprove(item.id)}
                        className="p-1 px-2 text-[10.5px] bg-[#10b981] hover:bg-[#10b981]/90 text-white rounded font-bold transition flex items-center gap-0.5"
                        title="Liberar Actividad"
                      >
                        <Check className="w-3 h-3" /> Liberar
                      </button>
                      <button 
                        onClick={() => handleReject(item.id)}
                        className="p-1 px-1.5 bg-[#ef4444] hover:bg-[#ef4444]/90 text-white rounded font-bold transition flex items-center"
                        title="Rechazar y alertar frentes"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <button 
                      onClick={() => handleDeleteInspection(item.id)}
                      className="p-1 text-gray-500 hover:text-white rounded hover:bg-slate-800 transition"
                      title="Eliminar Registro"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Create New Inspection Record Subform */}
        <form onSubmit={handleCreateInspection} className="border-t border-[#1e293b] pt-4 flex flex-col gap-2.5">
          <span className="text-xs font-semibold text-white flex items-center gap-1">
            <Plus className="w-3.5 h-3.5 text-[#3b82f6]" />
            Programar Nueva Inspección de Control Técnico
          </span>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
            <input 
              type="text"
              placeholder="Nombre del componente (Ganchos, Muro M15...)"
              value={newInspectionName}
              onChange={(e) => setNewInspectionName(e.target.value)}
              className="bg-[#111827] border border-slate-800 text-xs rounded-lg p-2 text-white placeholder-gray-500 focus:outline-none focus:border-[#3b82f6]"
            />
            <select 
              value={newType}
              onChange={(e) => setNewType(e.target.value)}
              className="bg-[#111827] border border-slate-800 text-xs rounded-lg p-2 text-slate-300 focus:outline-none focus:border-[#3b82f6]"
            >
              <option value="Armado de Acero">Armado de Acero</option>
              <option value="Ensayos de Concreto">Concreto / Ensayo Slump</option>
              <option value="Hermeticidad Redes">MEP Embebidos / Hermeticidad</option>
              <option value="Líneas de Espaciadores">Líneas de Espaciadores / QA</option>
            </select>
            <div className="flex gap-2">
              <input 
                type="text"
                placeholder="Código Hold Point (Opcional)"
                value={newHoldPoint}
                onChange={(e) => setNewHoldPoint(e.target.value)}
                className="bg-[#111827] border border-slate-800 text-xs rounded-lg p-2 text-white placeholder-gray-500 focus:outline-none focus:border-[#ef4444] flex-grow"
              />
              <button 
                type="submit"
                className="bg-[#3b82f6] hover:bg-[#3b82f6]/95 text-white font-bold text-xs py-2 px-3 rounded-lg transition-colors shrink-0"
              >
                Crear Registro
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* RACI Matrix Column Block */}
      <div className="lg:col-span-4 bg-[#0d1527] border border-[#1e293b] rounded-xl p-5 flex flex-col gap-4">
        <h4 className="font-semibold text-white text-sm tracking-tight flex items-center gap-2 border-b border-[#1e293b] pb-2">
          <UserCheck className="text-[#10b981] w-4.5 h-4.5" />
          Matriz RACI - Asignación de Roles
        </h4>

        <p className="text-[11px] text-gray-400 leading-relaxed">
          Estructuración del proyecto. Define quién responde por cada tarea clave en el ciclo repetitivo de la edificación.
        </p>

        {/* Dynamic RACI layout */}
        <div className="flex flex-col gap-2 overflow-y-auto max-h-[440px] pr-1.5 scrollbar-thin" id="raci-role-cards">
          {RACI_MATRIX_DATA.map((r, idx) => (
            <div key={idx} className="bg-slate-900/50 p-2.5 rounded-lg border border-slate-800 flex flex-col gap-1.5">
              <span className="text-white text-xs font-semibold leading-tight block">{r.activity}</span>
              <div className="grid grid-cols-5 gap-1 text-center font-mono text-[10px]">
                <div className="bg-slate-800 p-1 rounded">
                  <span className="text-gray-500 block text-[7px] uppercase font-bold">Resi</span>
                  <span className="text-[#3b82f6] font-bold">{r.residente}</span>
                </div>
                <div className="bg-slate-800 p-1 rounded">
                  <span className="text-gray-500 block text-[7px] uppercase font-bold">QA/QC</span>
                  <span className="text-[#10b981] font-bold">{r.qaqc}</span>
                </div>
                <div className="bg-slate-800 p-1 rounded">
                  <span className="text-gray-500 block text-[7px] uppercase font-bold">Maes</span>
                  <span className="text-[#f59e0b] font-bold">{r.maestro}</span>
                </div>
                <div className="bg-slate-800 p-1 rounded">
                  <span className="text-gray-500 block text-[7px] uppercase font-bold">SST</span>
                  <span className="font-bold text-gray-300">{r.sst}</span>
                </div>
                <div className="bg-slate-800 p-1 rounded">
                  <span className="text-gray-500 block text-[7px] uppercase font-bold">Cont</span>
                  <span className="text-slate-200 font-bold">{r.contratista}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Legend block for RACI */}
        <div className="text-[10px] bg-slate-800/30 p-2 rounded border border-slate-800/80 text-gray-400 leading-tight">
          <span className="text-white font-bold block mb-1">Leyenda RACI:</span>
          <strong>R:</strong> Responsible (Ejecuta el entregable).<br />
          <strong>A:</strong> Accountable (Responsable final / Firma).<br />
          <strong>C:</strong> Consulted (Asesora o provee información).<br />
          <strong>I:</strong> Informed (Debe ser reportado).
        </div>
      </div>

    </div>
  );
}
