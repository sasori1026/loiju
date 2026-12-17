/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { 
  Calendar, 
  TrendingUp, 
  Map, 
  CheckCircle, 
  Plus, 
  ChevronRight, 
  Flame, 
  Sparkles, 
  Activity, 
  X,
  Target
} from 'lucide-react';
import { S_CURVE_BASELINE } from '../data/wbsData';

interface ScheduleTabProps {
  onSelectCode?: (code: string) => void;
}

export default function ScheduleTab({ onSelectCode }: ScheduleTabProps) {
  const [ppcCompleted, setPpcCompleted] = useState<Record<string, boolean>>({
    'Llegada oportuna de acero grado 60': true,
    'Liberación formaleta muros': true,
    'Suministro e inspección de mixer de concreto': false,
    'Continuidad de ductos eléctricos': true,
    'Personal sismorresistente completo': true
  });

  const [simWeeksLeft, setSimWeeksLeft] = useState(25); // visual indicator

  // S-Curve computations for SVG plot
  const sCurveData = S_CURVE_BASELINE;
  const padding = 40;
  const chartWidth = 550;
  const chartHeight = 240;

  // Render typical 7-day cycle cards
  const cycleDays = [
    { day: 1, title: 'Replanteo + Topografía de Arranques', detail: 'Localización de ejes principales de muros apoyados en los pelos estructurales.', team: 'Topógrafo + Auxiliares' },
    { day: 2, title: 'Acero de Refuerzo Muros (M1 - M15)', detail: 'Armado vertical primario, empalme de pelos y amarre de estribos a 135°.', team: 'Fierreros' },
    { day: 3, title: 'MEP Embebido + Ductería Conduits', detail: 'Aseguramiento de tuberías rígidas PVC del Código Eléctrico y cajas técnicas.', team: 'Redes MEP' },
    { day: 4, title: 'Cierre de Formaleta + Alineación', detail: 'Montaje de encofrado industrial metálico rápido, plomeo y tapones.', team: 'Formaleteros' },
    { day: 5, title: 'Vaciado Muros Estructurales (Concreto)', detail: 'Verificación de Slump por mixer, bombeo con pluma y vibración profunda.', team: 'Concreteros' },
    { day: 6, title: 'Armado Losa de Entrepiso + MEP Losa', detail: 'Acero de losa bidireccional, pases hidráulicos y fijación de bajantes.', team: 'Fierreros + MEP' },
    { day: 7, title: 'Vaciado Losa Estructural (Piso Terminado)', detail: 'Vaciado de losa f\'c = 21 MPa e inicio de encharque por 7 días.', team: 'Concreteros + Auxiliares' }
  ];

  // Critical path sequence nodes
  const criticalPathItems = [
    { id: '1', name: 'Topografía preliminar', duration: '4d', cp: true, code: 'A.6' },
    { id: '2', name: 'Excavación Pilas Profundas', duration: '25d', cp: true, code: 'B.1' },
    { id: '3', name: 'Acoplo e Izaje de Refuerzo', duration: '5d', cp: false, code: 'B.2' },
    { id: '4', name: 'Vaciado Tremie f\'c=28 MPa', duration: '20d', cp: true, code: 'B.2' },
    { id: '5', name: 'Vigas Fundación y Contrapiso', duration: '15d', cp: true, code: 'B.4' },
    { id: '6', name: 'Barras de Espera ("Pelos")', duration: '6d', cp: true, code: 'B.5' },
    { id: '7', name: 'Ciclos Tipo Superestructura', duration: '133d', cp: true, code: 'C.1.3' },
    { id: '8', name: 'Salidas y Verticales MEP', duration: '40d', cp: false, code: 'D.1' },
    { id: '9', name: 'Mampostería y Cielos Rasos', duration: '50d', cp: false, code: 'E.1' },
    { id: '10', name: 'Entrega Final Técnico', duration: '5d', cp: true, code: 'F.1' }
  ];

  const togglePpc = (key: string) => {
    setPpcCompleted(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const calculatedPpc = () => {
    const total = Object.keys(ppcCompleted).length;
    const completed = Object.values(ppcCompleted).filter(Boolean).length;
    return Math.round((completed / total) * 100);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="schedule-planning-view">
      
      {/* S-Curve & Sismorresistente Metrics Block */}
      <div className="lg:col-span-6 bg-[#0d1527] border border-[#1e293b] rounded-xl p-5 flex flex-col gap-4">
        <div className="flex justify-between items-center border-b border-[#1e293b] pb-2">
          <h4 className="font-semibold text-white text-sm tracking-tight flex items-center gap-2">
            <TrendingUp className="text-[#10b981] w-4.5 h-4.5" />
            Curva S de Avance Físico del Proyecto
          </h4>
          <span className="text-[10px] bg-emerald-500/10 text-[#10b981] border border-emerald-500/20 px-2 py-0.5 rounded font-mono font-bold">
            Actualizado Semanal
          </span>
        </div>

        <p className="text-xs text-gray-400 leading-relaxed">
          Comparativa acumulativa de avance real (%) contra programación de obra inicial. Permite detectar desvíos técnicos (SPI & CPI) tempranamente.
        </p>

        {/* Custom SVG S-Curve Chart (Ensures full framework stability) */}
        <div className="bg-[#111827] rounded-lg border border-slate-800/80 p-3 flex justify-center items-center overflow-x-auto">
          <svg 
            width={chartWidth} 
            height={chartHeight}
            viewBox={`0 0 ${chartWidth} ${chartHeight}`} 
            className="text-gray-400 text-[10px]"
            id="s-curve-svg-plot"
          >
            {/* Horizontal Grid lines */}
            {[0, 25, 50, 75, 100].map((val) => {
              const y = padding + ((100 - val) / 100) * (chartHeight - 2 * padding);
              return (
                <g key={val}>
                  <line x1={padding} y1={y} x2={chartWidth - padding} y2={y} stroke="#1f2937" strokeWidth="1" />
                  <text x={padding - 10} y={y + 3} textAnchor="end" className="font-mono text-gray-500 fill-current">{val}%</text>
                </g>
              );
            })}

            {/* Vertical grid lines & months labels */}
            {sCurveData.map((item, idx) => {
              const x = padding + (idx / (sCurveData.length - 1)) * (chartWidth - 2 * padding);
              return (
                <g key={item.name}>
                  <line x1={x} y1={padding} x2={x} y2={chartHeight - padding} stroke="#1f2937" strokeWidth="1" />
                  <text x={x} y={chartHeight - padding + 15} textAnchor="middle" className="font-sans text-gray-400 font-semibold fill-current">{item.name}</text>
                </g>
              );
            })}

            {/* Programmed Curve Line (Dashed) */}
            <path
              d={sCurveData.reduce((acc, item, idx) => {
                const x = padding + (idx / (sCurveData.length - 1)) * (chartWidth - 2 * padding);
                const y = padding + ((100 - item.programado) / 100) * (chartHeight - 2 * padding);
                return `${acc} ${idx === 0 ? 'M' : 'L'} ${x} ${y}`;
              }, '')}
              fill="none"
              stroke="#f59e0b"
              strokeWidth="2.5"
              strokeDasharray="4 4"
            />

            {/* Real Curve Line (Solid for completed range, stops at Month 6) */}
            <path
              d={sCurveData.slice(0, 6).reduce((acc, item, idx) => {
                const x = padding + (idx / (sCurveData.length - 1)) * (chartWidth - 2 * padding);
                const y = padding + ((100 - item.real) / 100) * (chartHeight - 2 * padding);
                return `${acc} ${idx === 0 ? 'M' : 'L'} ${x} ${y}`;
              }, '')}
              fill="none"
              stroke="#10b981"
              strokeWidth="3"
            />

            {/* Data points for real progress */}
            {sCurveData.slice(0, 6).map((item, idx) => {
              const x = padding + (idx / (sCurveData.length - 1)) * (chartWidth - 2 * padding);
              const y = padding + ((100 - item.real) / 100) * (chartHeight - 2 * padding);
              return (
                <circle key={idx} cx={x} cy={y} r="4" className="fill-[#10b981] stroke-slate-900" strokeWidth="1.5" />
              );
            })}
          </svg>
        </div>

        {/* Legend for S-Curve */}
        <div className="flex gap-4 justify-center text-xs">
          <div className="flex items-center gap-1.5">
            <span className="w-3.5 h-0.5 border-t-2 border-dashed border-[#f59e0b]" />
            <span className="text-gray-300">Curva Programada</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3.5 h-0.5 border-t-2 border-[#10b981]" />
            <span className="text-gray-300">Ejecutado Real Acumulado</span>
          </div>
        </div>
      </div>

      {/* Lean Lookahead & PPC Calculator Column */}
      <div className="lg:col-span-6 bg-[#0d1527] border border-[#1e293b] rounded-xl p-5 flex flex-col gap-4">
        <div className="flex justify-between items-center border-b border-[#1e293b] pb-2">
          <h4 className="font-semibold text-white text-sm tracking-tight flex items-center gap-2">
            <Target className="text-[#3b82f6] w-4.5 h-4.5" />
            Planificación Lean - Restricciones Semanales
          </h4>
          <span className="text-[10px] bg-[#3b82f6]/10 text-[#3b82f6] border border-[#3b82f6]/20 px-2.5 py-0.5 rounded font-mono font-bold">
            Lookahead 3 Semanas
          </span>
        </div>

        <p className="text-xs text-gray-400 leading-relaxed">
          Metodología <strong>Last Planner® System</strong>. Lleva el control de restricciones críticas para habilitar los frentes de trabajo y calcula el porcentaje de asignaciones completadas (PPC) dinámicamente.
        </p>

        {/* PPC Gauge */}
        <div className="flex items-center gap-4 bg-slate-900/60 p-3.5 rounded-lg border border-slate-800">
          <div className="relative shrink-0 w-16 h-16 flex items-center justify-center rounded-full bg-slate-800/80 border border-slate-700">
            <span className="font-mono text-base font-extrabold text-white">{calculatedPpc()}%</span>
            <div className="absolute inset-0 border-2 border-[#10b981] rounded-full scale-95 border-t-transparent animate-spin" style={{ animationDuration: '4s' }} />
          </div>
          <div>
            <span className="font-bold text-xs text-white block">PPC Calculado de Obra</span>
            <p className="text-[11px] text-gray-400 mt-0.5">
              Porcentaje del plan de trabajo semanal sin restricciones activas. Meta recomendada PMI: {'>'} 85%.
            </p>
          </div>
        </div>

        {/* Action Constraints List */}
        <div className="flex flex-col gap-2">
          <span className="text-[10.5px] font-bold text-gray-400 uppercase tracking-wider">Checklist de Filtros de Liberación de Campo (Semana Actual)</span>
          <div className="flex flex-col gap-1.5" id="ppc-checklist">
            {Object.keys(ppcCompleted).map((key) => {
              const isDone = ppcCompleted[key];
              return (
                <button
                  key={key}
                  onClick={() => togglePpc(key)}
                  className={`flex items-center justify-between p-2 rounded-lg text-left transition text-xs border outline-none
                    ${isDone 
                      ? 'bg-[#10b981]/5 border-[#10b981]/25 text-slate-300' 
                      : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                    }
                  `}
                >
                  <span className={`${isDone ? 'line-through opacity-70' : ''}`}>{key}</span>
                  <span className={`w-4 h-4 rounded border flex items-center justify-center font-bold text-[9px] shrink-0
                    ${isDone 
                      ? 'bg-[#10b981] border-[#10b981] text-white' 
                      : 'border-slate-700 text-transparent'
                    }
                  `}>✓</span>
                </button>
              );
            })}
          </div>

          {/* Add custom constraint form */}
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              const name = formData.get('constraintName') as string;
              if (name && name.trim()) {
                setPpcCompleted(prev => ({
                  ...prev,
                  [name.trim()]: false
                }));
                e.currentTarget.reset();
              }
            }}
            className="flex gap-2 mt-2 pt-2.5 border-t border-slate-805"
          >
            <input 
              name="constraintName"
              type="text"
              placeholder="Nueva restricción (p.ej. Formaleta libre)..."
              className="bg-[#111827] border border-slate-800 rounded-lg p-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#3b82f6] flex-grow font-sans"
              required
            />
            <button 
              type="submit"
              className="bg-[#3b82f6] hover:bg-[#3b82f6]/90 text-white font-bold text-xs px-3 rounded-lg transition-colors flex items-center gap-1 shrink-0 font-sans"
            >
              <Plus className="w-3.5 h-3.5" /> Agregar
            </button>
          </form>
        </div>
      </div>

      {/* Critical Path workflow Diagram Block */}
      <div className="lg:col-span-12 bg-[#0d1527] border border-[#1e293b] rounded-xl p-5 flex flex-col gap-4">
        <h4 className="font-semibold text-white text-sm tracking-tight flex items-center gap-2 border-b border-[#1e293b] pb-2">
          <Map className="text-[#ef4444] w-4.5 h-4.5" />
          Ruta Crítica CPM del Proyecto (Precedencias PMI)
        </h4>

        <p className="text-xs text-gray-400 leading-relaxed">
          Esquema operacional de la secuencia de mayor duración. Los elementos destacados en rojo <span className="text-[#ef4444] font-semibold">CRÍTICO</span> no admiten holgura, ya que retrasarían la fecha de entrega del edificio de 19 niveles.
        </p>

        {/* Interactive flow schematic */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3" id="cpm-diagram">
          {criticalPathItems.map((item, idx) => {
            return (
              <div key={item.id} className="relative flex flex-col h-full">
                {/* Horizontal joining arrow for md screens */}
                {idx < criticalPathItems.length - 1 && (
                  <div className="hidden md:block absolute top-7 -right-2.5 translate-x-2 z-10">
                    <ChevronRight className="w-5 h-5 text-slate-700" />
                  </div>
                )}
                
                {/* Node Box */}
                <div 
                  onClick={() => {
                    if (item.code && onSelectCode) {
                      onSelectCode(item.code);
                    }
                  }}
                  className={`p-2.5 rounded-lg border flex flex-col h-full justify-between items-start gap-1 p-3 cursor-pointer transition select-none
                    ${item.cp 
                      ? 'bg-[#ef4444]/5 border-[#ef4444]/35 hover:border-[#ef4444]/80 shadow-[0_0_10px_rgba(239,68,68,0.05)]' 
                      : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                    }
                  `}
                  title="Haz clic para ver la ficha técnica en el diccionario EDT"
                >
                  <div className="flex justify-between items-center w-full">
                    <span className="font-mono text-[9px] bg-slate-800 text-slate-400 px-1.5 rounded">
                      ID 0{item.id}
                    </span>
                    {item.cp && (
                      <Flame className="w-3.5 h-3.5 text-[#ef4444] animate-pulse" title="Sin Holgura" />
                    )}
                  </div>
                  <span className="font-semibold text-xs text-white tracking-tight hover:text-[#3b82f6] transition">{item.name}</span>
                  <div className="flex justify-between items-center w-full mt-1">
                    <span className="text-[10px] font-mono text-[#f59e0b] bg-slate-950 border border-slate-800/80 px-1 rounded-sm">
                      T: {item.duration}
                    </span>
                    <span className="text-[8px] text-[#3b82f6] font-mono tracking-tighter uppercase font-bold opacity-75 hover:opacity-100">→ Ver Ficha</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Week Typical Cycle Table */}
      <div className="lg:col-span-12 bg-[#0d1527] border border-[#1e293b] rounded-xl p-5 flex flex-col gap-4">
        <h4 className="font-semibold text-white text-sm tracking-tight flex items-center gap-2 border-b border-[#1e293b] pb-2">
          <Calendar className="text-[#3b82f6] w-4.5 h-4.5" />
          Secuencia de Trabajo: Ciclo Típico Semanal (Por frentes)
        </h4>

        <p className="text-xs text-gray-400 leading-relaxed">
          Diseño operativo de la rotación diaria de encofrados modulares para el vaciado monolítico de concreto en muros y losa, completando exactamente 1 nivel cada 7 días.
        </p>

        <div className="overflow-x-auto" id="cycle-schedule-table">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[#1e293b] text-gray-400 font-semibold">
                <th className="py-2.5 px-3">Día</th>
                <th className="py-2.5 px-3">Actividad Programada</th>
                <th className="py-2.5 px-3">Descripción de Operaciones</th>
                <th className="py-2.5 px-3">Cuadrilla Asignada</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {cycleDays.map((cd) => (
                <tr key={cd.day} className="hover:bg-slate-805/30 transition text-slate-300">
                  <td className="py-3 px-3 font-mono font-bold text-center">
                    <span className="bg-slate-800 border border-slate-700 text-[#3b82f6] px-2 py-0.5 rounded block max-w-10">
                      D0{cd.day}
                    </span>
                  </td>
                  <td className="py-3 px-3 font-semibold text-white">{cd.title}</td>
                  <td className="py-3 px-3 text-slate-400 leading-relaxed">{cd.detail}</td>
                  <td className="py-3 px-3 font-mono font-semibold text-[#10b981]">{cd.team}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
