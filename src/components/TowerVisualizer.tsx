/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  ChevronRight, 
  AlertTriangle, 
  CheckCircle, 
  Info, 
  Clock, 
  Sliders, 
  Layers 
} from 'lucide-react';
import { FloorState, ActivityStatus } from '../types';

interface TowerVisualizerProps {
  floors: FloorState[];
  selectedFloor: number;
  onSelectFloor: (level: number) => void;
  onSimulationUpdate: (updatedFloors: FloorState[]) => void;
  onResetFloors: () => void;
}

export default function TowerVisualizer({
  floors,
  selectedFloor,
  onSelectFloor,
  onSimulationUpdate,
  onResetFloors
}: TowerVisualizerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(800); // ms per step
  const [simWeek, setSimWeek] = useState(25); // current simulated week
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Stop simulation on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  // Playback step logic
  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        setSimWeek((prev) => {
          const nextWeek = prev + 1;
          if (nextWeek > 60) {
            setIsPlaying(false);
            if (timerRef.current) clearInterval(timerRef.current);
            return 60;
          }
          simulateProgressForWeek(nextWeek);
          return nextWeek;
        });
      }, speed);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, speed, floors]);

  // Dynamic simulation of floor states based on a weekly schedule
  const simulateProgressForWeek = (week: number) => {
    const updated = floors.map((f) => {
      // Determine schedule offset for each layer type
      // - Level -2 (Preliminaries): starts at Week 1
      // - Level -1 (Substructure Pilas): starts at Week 3
      // - Level 0 (Substructure Vigas): starts at Week 5
      // - Levels 1 to 19 (Superstructure): starts at Week 7 + (level - 1) * 2
      let startWeekForFloor = 0;
      if (f.level === -2) {
        startWeekForFloor = 1;
      } else if (f.level === -1) {
        startWeekForFloor = 3;
      } else if (f.level === 0) {
        startWeekForFloor = 5;
      } else {
        startWeekForFloor = 7 + (f.level - 1) * 2;
      }
      
      let nextStatus: ActivityStatus = 'pending';
      let nextProgress = 0;
      
      if (week >= startWeekForFloor + 6) {
        nextStatus = 'completed';
        nextProgress = 100;
      } else if (week >= startWeekForFloor + 4) {
        nextStatus = 'qa_qc';
        nextProgress = 85;
      } else if (week >= startWeekForFloor + 2) {
        nextStatus = 'in_progress';
        nextProgress = 50;
      } else if (week >= startWeekForFloor) {
        // Just started
        nextStatus = 'in_progress';
        nextProgress = 15;
      } else {
        nextStatus = 'pending';
        nextProgress = 0;
      }

      if (f.notes && nextProgress > 0 && nextProgress < 100) {
        nextStatus = 'blocked';
      }

      // Update typical activities progress based on new floor progress
      const updatedActivities = f.cycleActivities.map((act, index) => {
        const actStartThreshold = (index / f.cycleActivities.length) * 100;
        let actProgress = 0;
        let actStatus: ActivityStatus = 'pending';

        if (nextProgress >= actStartThreshold + 20) {
          actProgress = 100;
          actStatus = 'completed';
        } else if (nextProgress >= actStartThreshold) {
          actProgress = 50;
          actStatus = 'in_progress';
        }

        const updatedChecklist = act.checklist.map((chk) => ({
          ...chk,
          done: actProgress === 100
        }));

        return {
          ...act,
          progress: actProgress,
          status: actStatus,
          checklist: updatedChecklist
        };
      });

      return {
        ...f,
        status: nextStatus,
        progress: nextProgress,
        cycleActivities: updatedActivities,
        notes: f.notes
      };
    });

    onSimulationUpdate(updated);
  };

  const handleStartSim = () => {
    setIsPlaying(true);
  };

  const handleStopSim = () => {
    setIsPlaying(false);
  };

  const handleResetSim = () => {
    setIsPlaying(false);
    setSimWeek(1); // Play from the very beginning (preliminary works)
    onResetFloors();
  };

  // Status Color Helper
  const getStatusStyle = (status: ActivityStatus) => {
    switch (status) {
      case 'completed': return { bg: 'bg-[#10b981]', border: 'border-[#10b981]', text: 'text-[#10b981]', hex: '#10b981', label: 'Completado' };
      case 'in_progress': return { bg: 'bg-[#f59e0b]', border: 'border-[#f59e0b]', text: 'text-[#f59e0b]', hex: '#f59e0b', label: 'En Ejecución' };
      case 'qa_qc': return { bg: 'bg-[#3b82f6]', border: 'border-[#3b82f6]', text: 'text-[#3b82f6]', hex: '#3b82f6', label: 'Liberación QA/QC' };
      case 'blocked': return { bg: 'bg-[#ef4444]', border: 'border-[#ef4444]', text: 'text-[#ef4444]', hex: '#ef4444', label: 'Retrasado / Bloqueado' };
      default: return { bg: 'bg-[#374151]', border: 'border-[#4b5563]', text: 'text-[#9ca3af]', hex: '#4b5563', label: 'Pendiente' };
    }
  };

  // Quick stats
  const totalCompleted = floors.filter(f => f.status === 'completed').length;
  const totalInProgress = floors.filter(f => f.status === 'in_progress' || f.status === 'qa_qc').length;
  const totalBlocked = floors.filter(f => f.status === 'blocked').length;
  const generalProgress = Math.round(floors.reduce((acc, f) => acc + f.progress, 0) / floors.length);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6" id="tower-visualizer-section">
      {/* Visual representation of stacked floors */}
      <div className="lg:col-span-2 bg-[#0d1527] border border-[#1e293b] rounded-xl p-5 flex flex-col justify-between" id="visual-twin-container">
        <div className="flex border-b border-[#1e293b] pb-3 mb-4 justify-between items-center">
          <div className="flex items-center gap-2">
            <Layers className="text-[#3b82f6] w-5 h-5" />
            <h3 className="font-semibold text-white tracking-tight text-sm">Gemelo Digital: Torre de 19 Pisos</h3>
          </div>
          <span className="text-xs bg-[#1e293b] text-gray-300 px-2 py-1 rounded">f'c = 21 MPa Muros</span>
        </div>

        {/* Dynamic Tower Grid */}
        <div className="flex flex-col gap-1.5 overflow-y-auto max-h-[520px] pr-2 scrollbar-thin" id="tower-floors-stack">
          {floors.slice().reverse().map((f) => {
            const isSelected = selectedFloor === f.level;
            const style = getStatusStyle(f.status);
            return (
              <button
                key={f.level}
                onClick={() => onSelectFloor(f.level)}
                className={`group flex items-center justify-between p-2 rounded-lg transition-all duration-200 outline-none
                  ${isSelected 
                    ? 'bg-slate-800/85 border border-[#3b82f6] shadow-[0_0_15px_rgba(59,130,246,0.15)]' 
                    : 'bg-[#131b2e] hover:bg-slate-800/50 border border-[#1e293b]'
                  } relative overflow-hidden`}
                id={`floor-${f.level}`}
              >
                {/* Horizontal Progress bar inside button background */}
                <div 
                  className="absolute inset-y-0 left-0 bg-slate-800/40 pointer-events-none transition-all duration-300" 
                  style={{ width: `${f.progress}%` }}
                />

                <div className="flex items-center gap-3 relative z-10">
                  {/* Status Spot */}
                  <span className={`w-3 h-3 rounded-full ${style.bg} shrink-0 animate-pulse`} />
                  <span className="font-mono font-medium text-xs text-slate-300">
                    {f.displayName ? f.displayName.toUpperCase() : `PISO ${f.level < 10 ? `0${f.level}` : f.level}`}
                  </span>
                </div>

                <div className="flex items-center gap-3 relative z-10">
                  {/* Minor state indicator */}
                  {f.notes && (
                    <AlertTriangle className="w-3.5 h-3.5 text-[#ef4444] animate-bounce shrink-0" title={f.notes} />
                  )}
                  {f.progress === 100 && (
                    <CheckCircle className="w-3.5 h-3.5 text-[#10b981] shrink-0" />
                  )}
                  {/* Progress label */}
                  <span className="text-xs font-mono font-semibold text-white">{f.progress}%</span>
                  <ChevronRight className="w-4 h-4 text-gray-500 group-hover:text-white transition-all" />
                </div>
              </button>
            );
          })}
        </div>

        {/* Dynamic Status Legend */}
        <div className="grid grid-cols-5 gap-1.5 mt-4 border-t border-[#1e293b] pt-3 text-[10px] text-gray-400">
          <div className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-[#10b981]" />
            <span>Completado</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-[#f59e0b]" />
            <span>En Proceso</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-[#3b82f6]" />
            <span>QA/QC</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ef4444]" />
            <span>Retrasado</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-[#374151]" />
            <span>Pendiente</span>
          </div>
        </div>
      </div>

      {/* Control panel and Playback Simulation */}
      <div className="lg:col-span-2 flex flex-col gap-6" id="simulation-panel">
        
        {/* Core Control Statistics Card */}
        <div className="bg-[#0d1527] border border-[#1e293b] rounded-xl p-5 flex flex-col gap-4">
          <h4 className="font-semibold text-white text-sm tracking-tight flex items-center gap-2 border-b border-[#1e293b] pb-2">
            <Sliders className="text-[#10b981] w-4 h-4" />
            Resumen General de la Obra
          </h4>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-[#111827] border border-slate-800 p-3 rounded-lg flex flex-col">
              <span className="text-[10px] text-gray-400 font-medium">AVANCE GENERAL</span>
              <span className="font-mono text-2xl font-bold text-white mt-1">{generalProgress}%</span>
              <div className="w-full bg-slate-800 h-1.5 rounded-full mt-2 overflow-hidden">
                <div className="bg-[#10b981] h-1.5 rounded-full" style={{ width: `${generalProgress}%` }} />
              </div>
            </div>

            <div className="bg-[#111827] border border-slate-800 p-3 rounded-lg flex flex-col justify-between">
              <div>
                <span className="text-[10px] text-gray-400 font-medium">RITMO DE EJECUCIÓN (SPI)</span>
                <span className="font-mono text-2xl font-bold text-[#10b981] mt-1 block">0.98</span>
              </div>
              <span className="text-[9px] text-gray-500">Según CPI / Programación Lean</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="bg-[#111827] border border-slate-800 py-2 px-1 rounded-lg">
              <span className="block text-xl font-mono font-bold text-[#10b981]">{totalCompleted}</span>
              <span className="text-[9px] text-gray-400">Pisos Listos</span>
            </div>
            <div className="bg-[#111827] border border-slate-800 py-2 px-1 rounded-lg">
              <span className="block text-xl font-mono font-bold text-[#f59e0b]">{totalInProgress}</span>
              <span className="text-[9px] text-gray-400">En Ejecución</span>
            </div>
            <div className="bg-[#111827] border border-slate-800 py-2 px-1 rounded-lg">
              <span className="block text-xl font-mono font-bold text-[#ef4444]">{totalBlocked}</span>
              <span className="text-[9px] text-gray-400">Bloqueados</span>
            </div>
          </div>
        </div>

        {/* Simulated Playback Slider and Engine */}
        <div className="bg-[#0d1527] border border-[#1e293b] rounded-xl p-5 flex flex-col gap-4">
          <div className="flex justify-between items-center border-b border-[#1e293b] pb-2">
            <h4 className="font-semibold text-white text-sm tracking-tight flex items-center gap-2">
              <Clock className="text-[#f59e0b] w-4 h-4 animate-spin" style={{ animationDuration: isPlaying ? '3s' : '0s' }} />
              Modo Simulador de Avance
            </h4>
            <span className="text-xs bg-[#1e293b] text-[#f59e0b] font-mono px-2 py-0.5 rounded">
              Semana {simWeek}
            </span>
          </div>

          <p className="text-xs text-gray-400 leading-relaxed">
            Presiona reproducir para simular de forma acelerada la rotación sistemática del acero y encofrados. 
            Permite visualizar la obra activa en semanas secuenciales de programación (Ciclo de 7 días/piso).
          </p>

          <div className="flex gap-2 justify-center items-center py-2 bg-[#111827] rounded-lg border border-slate-800">
            {isPlaying ? (
              <button 
                onClick={handleStopSim}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#ef4444] text-white hover:bg-[#ef4444]/90 text-xs font-semibold"
              >
                <Pause className="w-3.5 h-3.5" /> Pausar
              </button>
            ) : (
              <button 
                onClick={handleStartSim}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#10b981] text-white hover:bg-[#10b981]/90 text-xs font-semibold"
              >
                <Play className="w-3.5 h-3.5" /> Simular
              </button>
            )}

            <button 
              onClick={handleResetSim}
              className="flex items-center gap-1 px-2 py-1.5 rounded-md bg-slate-800 text-gray-300 hover:bg-slate-700 text-xs"
              title="Restablecer Obra"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>

            {/* Speed selection */}
            <div className="h-5 w-[1px] bg-slate-800 mx-2" />
            <select
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
              className="bg-slate-800 text-slate-200 border border-slate-700 rounded px-2 py-1 text-xs"
            >
              <option value={1500}>Lento (1.5s)</option>
              <option value={800}>Medio (0.8s)</option>
              <option value={300}>Rápido (0.3s)</option>
            </select>
          </div>

          {/* Timeline slider */}
          <div className="flex flex-col gap-2">
            <div className="flex justify-between text-[10px] text-gray-500 font-mono">
              <span>Semana 05 (Cimentación)</span>
              <span>Progreso estimado</span>
              <span>Semana 60 (Piso 19 Listo)</span>
            </div>
            <input 
              type="range"
              min={5}
              max={60}
              value={simWeek}
              onChange={(e) => {
                const weekVal = Number(e.target.value);
                setSimWeek(weekVal);
                simulateProgressForWeek(weekVal);
              }}
              className="w-full accent-[#3b82f6] h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer"
            />
          </div>

          {/* Helper details about the cycle */}
          <div className="bg-slate-800/40 p-3 rounded-lg border border-slate-800 text-[11px] text-gray-300 flex items-start gap-2.5">
            <Info className="w-4 h-4 text-[#3b82f6] shrink-0 mt-0.5" />
            <div>
              <span className="font-medium text-white block">Anotación de Curva de Producción</span>
              El ciclo óptimo de cada piso tarda 7 días calendario. En semanas 20-30 la superestructura se acelera debido a la alta rotación y maduración de la formaleta monolítica.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
