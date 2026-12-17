/**
 * APPPAL ESTRUCTURAL - TORRE 1 MONTAÑA
 * VISTA INTEGRAL: PLANTAS DE PROCESAMIENTO EN OBRA
 * Patio de Figuración de Acero (Bending Yard) & Estación de Bombeo y Concreto
 * Diagrama de Flujo Logístico Interactivo y Fichas Técnicas de Operación
 */

import React, { useState } from 'react';
import { 
  Factory, 
  Workflow, 
  Wrench, 
  Users, 
  ShieldAlert, 
  Clock, 
  Download, 
  AlertTriangle,
  ExternalLink,
  Upload
} from 'lucide-react';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { ProcessingPlantConfig } from '../data/earthworkAndFormworkData';
import { useSharedData } from '../context/SharedDataContext';

export const ProcessingPlantsTab: React.FC = () => {
  const { openOledSheet, entrega3SyncState, entrega3CrossMetrics } = useSharedData();
  const plants = entrega3SyncState.data.plantas;
  const [selectedPlantId, setSelectedPlantId] = useState<string>(
    plants[0]?.id || 'PLANTA-FORMALETAS-ACOND'
  );
  const [activeStepHover, setActiveStepHover] = useState<number | null>(null);

  const selectedPlant: ProcessingPlantConfig = 
    plants.find(p => p.id === selectedPlantId) || plants[0];

  const handleExportPDF = () => {
    const doc = new jsPDF();
    doc.setFillColor(15, 23, 42);
    doc.rect(0, 0, 210, 26, 'F');
    doc.setFontSize(14);
    doc.setTextColor(255, 255, 255);
    doc.text('APPPAL ESTRUCTURAL - TORRE 1 MONTAÑA', 14, 12);
    doc.setFontSize(10);
    doc.setTextColor(148, 163, 184);
    doc.text('Entrega 3 · 3.6 Plantas de Procesamiento (Formaletas, Aceros y Concretos)', 14, 19);

    const startY = 34;

    doc.setFontSize(12);
    doc.setTextColor(15, 23, 42);
    doc.setFont('helvetica', 'bold');
    doc.text(selectedPlant.nombre, 14, startY);

    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(71, 85, 105);
    doc.text(`Ubicación: ${selectedPlant.ubicacionObra}`, 14, startY + 6);
    doc.text(`Capacidad Nominal: ${selectedPlant.capacidadNominal} | Efectiva: ${selectedPlant.capacidadEfectiva}`, 14, startY + 11);

    // Equipos Table
    const equiposRows = selectedPlant.equiposPrincipales.map(e => [e.equipo, e.modelo, e.capacidad, e.estado]);
    autoTable(doc, {
      startY: startY + 16,
      head: [['Equipo', 'Modelo', 'Capacidad Operativa', 'Estado']],
      body: equiposRows,
      theme: 'grid',
      styles: { fontSize: 8 },
      headStyles: { fillColor: [30, 41, 59] },
      margin: { left: 14, right: 14 }
    });

    // @ts-ignore
    const nextY = doc.lastAutoTable.finalY + 10;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(15, 23, 42);
    doc.text('Flujo Operativo Paso a Paso:', 14, nextY);

    const flujoRows = selectedPlant.flujoOperativoPasoAPaso.map(f => [`Paso ${f.paso}`, f.accion, f.responsable, f.tiempoPromedio]);
    autoTable(doc, {
      startY: nextY + 4,
      head: [['Fase', 'Acción Operativa', 'Responsable', 'Tiempo']],
      body: flujoRows,
      theme: 'grid',
      styles: { fontSize: 8 },
      headStyles: { fillColor: [14, 116, 144] },
      margin: { left: 14, right: 14 }
    });

    doc.save(`FICHA_OPERACION_${selectedPlant.id}_${Date.now()}.pdf`);
  };

  return (
    <div className="space-y-6">
      {/* 1. Header Ejecutivo */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 sm:p-6">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
          <div className="flex items-start gap-3.5">
            <div className="p-2.5 rounded-lg bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 shrink-0">
              <Factory className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs font-mono text-indigo-300 flex items-center gap-2">
                <span>Entrega 3</span>
                <span aria-hidden="true">·</span>
                <span>Numeral 3.6</span>
                <span aria-hidden="true">·</span>
                <span className="text-slate-400">Infraestructura Industrial en Sitio</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight mt-0.5 text-balance">
                Plantas de Procesamiento (Formaletas, Aceros y Concretos)
              </h2>
              <p className="text-xs text-slate-400 mt-1 max-w-3xl leading-relaxed">
                Estaciones operativas de transformación y suministro en Torre 1 Montaña: <strong>Taller de Formaletas</strong>, <strong>Patio de Figuración de Acero (Bending Yard)</strong> y <strong>Estación Central de Bombeo de Concreto</strong>.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto justify-end">
            <button
              onClick={() => openOledSheet('sync_sheets', '', 'Canal B · Sincronizar Datos Entrega 3')}
              className="flex items-center gap-1.5 px-3 py-2 bg-slate-950 hover:bg-slate-800 text-cyan-300 border border-slate-700 rounded-lg text-xs font-semibold transition cursor-pointer whitespace-nowrap shrink-0"
              title="Cargar Excel, CSV o Google Sheet independiente para Entrega 3"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Sync Archivo E3</span>
            </button>
            <button
              onClick={() => openOledSheet('e3_plantas_flujos', '', 'Numeral 3.6 · Plantas de Procesamiento OLED')}
              className="flex items-center gap-1.5 px-3 py-2 bg-indigo-950/80 hover:bg-indigo-900 text-indigo-200 border border-indigo-700/60 rounded-lg text-xs font-semibold transition cursor-pointer whitespace-nowrap shrink-0"
              title="Ver detalle completo de las 3 plantas en el Inspector OLED"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>OLED: Plantas & Flujos</span>
            </button>
            <button
              onClick={handleExportPDF}
              className="flex items-center gap-2 px-3.5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold transition cursor-pointer whitespace-nowrap shrink-0"
            >
              <Download className="w-4 h-4" />
              <span>Exportar Ficha PDF</span>
            </button>
          </div>
        </div>

        {/* Cruce E2 -> E3 + Selector de Planta Activa */}
        <div className="mt-4 pt-3 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
          <span className="text-cyan-300">
            Fuente E3: {entrega3SyncState.fileName}
          </span>
          <span className="text-slate-400 tabular-nums">
            Cruce E2 ({entrega3CrossMetrics.fuenteE2Nombre}): Acero {entrega3CrossMetrics.aceroTotalTon.toFixed(2)} Ton ({entrega3CrossMetrics.diasPatioAcero.toFixed(1)} d patio) · Concreto {entrega3CrossMetrics.concretoTotalM3.toLocaleString('es-CO', { maximumFractionDigits: 2 })} m³ ({entrega3CrossMetrics.horasBombeoNetas.toFixed(1)} h bombeo)
          </span>
        </div>

        {/* Selector de Planta Activa (Formaletas, Aceros, Concretos) */}
        <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-slate-800/80">
          <button
            onClick={() => setSelectedPlantId('PLANTA-FORMALETAS-ACOND')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition cursor-pointer whitespace-nowrap shrink-0 ${
              selectedPlantId === 'PLANTA-FORMALETAS-ACOND'
                ? 'bg-emerald-600 text-white'
                : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            <Wrench className="w-4 h-4" />
            <span>1. Planta de Formaletas (Taller & Desmoldante)</span>
          </button>

          <button
            onClick={() => setSelectedPlantId('PLANTA-ACERO-BENDING')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition cursor-pointer whitespace-nowrap shrink-0 ${
              selectedPlantId === 'PLANTA-ACERO-BENDING'
                ? 'bg-cyan-600 text-white'
                : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            <Wrench className="w-4 h-4" />
            <span>2. Patio de Figuración de Acero (Bending Yard)</span>
          </button>

          <button
            onClick={() => setSelectedPlantId('PLANTA-CONCRETO-BOMBEO')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition cursor-pointer whitespace-nowrap shrink-0 ${
              selectedPlantId === 'PLANTA-CONCRETO-BOMBEO'
                ? 'bg-indigo-600 text-white'
                : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            <Factory className="w-4 h-4" />
            <span>3. Estación Central de Bombeo y Concreto</span>
          </button>
        </div>
      </div>

      {/* 2. DIAGRAMA DE FLUJO LOGÍSTICO INTEGRAL */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl">
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <Workflow className="w-5 h-5 text-purple-400" />
            <div>
              <h3 className="text-sm sm:text-base font-bold text-white">
                Diagrama de Flujo Logístico: De la Materia Prima al Frente de Vaciado
              </h3>
              <p className="text-xs text-slate-400">
                Pasa el cursor sobre cada estación para inspeccionar la interacción entre la planta y la torre.
              </p>
            </div>
          </div>
          <span className="hidden sm:inline-block text-[10px] font-mono bg-purple-950/80 text-purple-300 px-2 py-0.5 rounded border border-purple-800">
            Cadena de Suministro Cerrada
          </span>
        </div>

        {/* Gráfico Horizontal de Pasos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {[
            {
              num: 1,
              titulo: '1. Recepción & Control',
              detalle: 'Pesaje, verificación de remesas de acero 12m y control de slump en mixers.',
              color: 'from-blue-600/20 to-blue-900/10 border-blue-500/40 text-blue-300'
            },
            {
              num: 2,
              titulo: '2. Acopio & Stock',
              detalle: 'Racks clasificados de varilla #3 a #10, paneles de malla y silos de cemento.',
              color: 'from-cyan-600/20 to-cyan-900/10 border-cyan-500/40 text-cyan-300'
            },
            {
              num: 3,
              titulo: '3. Transformación',
              detalle: 'Corte mecánico, doblado a 135° en Bending Yard y tolva de bombeo directo.',
              color: 'from-purple-600/20 to-purple-900/10 border-purple-500/40 text-purple-300'
            },
            {
              num: 4,
              titulo: '4. Transporte Vertical',
              detalle: 'Izaje con Torre Grúa (radio 45m) y tubería Sch 80 vertical hasta piso 19.',
              color: 'from-amber-600/20 to-amber-900/10 border-amber-500/40 text-amber-300'
            },
            {
              num: 5,
              titulo: '5. Vaciado en Frente',
              detalle: 'Colocación en formaleta túnel en capas de 50 cm y curado acelerado a 14h.',
              color: 'from-emerald-600/20 to-emerald-900/10 border-emerald-500/40 text-emerald-300'
            }
          ].map((step) => (
            <div
              key={step.num}
              onMouseEnter={() => setActiveStepHover(step.num)}
              onMouseLeave={() => setActiveStepHover(null)}
              className={`p-3.5 rounded-xl border bg-gradient-to-b transition-all relative cursor-pointer ${
                step.color
              } ${activeStepHover === step.num ? 'scale-102 ring-1 ring-purple-400 shadow-lg' : ''}`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider opacity-80">
                  Fase 0{step.num}
                </span>
                <span className="w-5 h-5 rounded-full bg-slate-950/80 flex items-center justify-center font-bold text-xs">
                  {step.num}
                </span>
              </div>
              <h4 className="text-xs font-bold text-white mb-1">{step.titulo}</h4>
              <p className="text-[11px] text-slate-300 leading-relaxed">{step.detalle}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 3. DETALLE DE LA FICHA DE OPERACIÓN SELECCIONADA */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Columna Izquierda: Parámetros y Equipamiento */}
        <div className="lg:col-span-7 space-y-4">
          {/* Card Principal */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl">
            <div className="flex items-start justify-between border-b border-slate-800 pb-3 mb-4">
              <div>
                <span className="text-[10px] font-mono text-purple-400 font-bold uppercase tracking-wider">
                  Ficha Técnica de Instalación
                </span>
                <h3 className="text-lg font-black text-white mt-0.5">{selectedPlant.nombre}</h3>
                <p className="text-xs text-slate-400 mt-0.5">{selectedPlant.ubicacionObra}</p>
              </div>
              <span className="p-2 rounded-xl bg-slate-800 border border-slate-700 text-purple-300">
                <Factory className="w-5 h-5" />
              </span>
            </div>

            {/* Capacidades */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5 font-mono text-xs">
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-850">
                <span className="text-slate-400 text-[10px] block mb-0.5 uppercase">Capacidad Nominal</span>
                <strong className="text-white text-sm">{selectedPlant.capacidadNominal}</strong>
              </div>
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-850">
                <span className="text-slate-400 text-[10px] block mb-0.5 uppercase">Capacidad Efectiva en Obra</span>
                <strong className="text-emerald-400 text-sm">{selectedPlant.capacidadEfectiva}</strong>
              </div>
            </div>

            {/* Equipos Principales */}
            <div className="mb-5">
              <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                <Wrench className="w-3.5 h-3.5 text-purple-400" />
                <span>Equipos y Maquinaria en Servicio</span>
              </h4>
              <div className="overflow-x-auto rounded-xl border border-slate-800">
                <table className="w-full text-left text-xs font-mono">
                  <thead className="bg-slate-950 text-[10px] text-slate-400 uppercase border-b border-slate-800">
                    <tr>
                      <th className="p-2.5">Equipo</th>
                      <th className="p-2.5">Modelo</th>
                      <th className="p-2.5">Capacidad</th>
                      <th className="p-2.5 text-center">Estado</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-850">
                    {selectedPlant.equiposPrincipales.map((eq, i) => (
                      <tr key={i} className="hover:bg-slate-850/50">
                        <td className="p-2.5 text-white font-medium">{eq.equipo}</td>
                        <td className="p-2.5 text-slate-300">{eq.modelo}</td>
                        <td className="p-2.5 text-cyan-300">{eq.capacidad}</td>
                        <td className="p-2.5 text-center">
                          <span className="px-2 py-0.5 rounded-full text-[9px] bg-emerald-950 text-emerald-400 border border-emerald-800">
                            {eq.estado}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Personal Operativo */}
            <div>
              <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-purple-400" />
                <span>Personal Operativo y Cuadrillas Requeridas</span>
              </h4>
              <div className="space-y-2">
                {selectedPlant.personalRequerido.map((per, idx) => (
                  <div key={idx} className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-850 flex items-start justify-between gap-3 text-xs">
                    <div>
                      <span className="font-bold text-white block">{per.cargo}</span>
                      <p className="text-[11px] text-slate-400 mt-0.5">{per.funciones}</p>
                    </div>
                    <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-purple-300 font-mono font-bold shrink-0">
                      {per.cantidad} {per.cantidad === 1 ? 'persona' : 'personas'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Columna Derecha: Flujo Paso a Paso y Seguridad */}
        <div className="lg:col-span-5 space-y-4">
          {/* Flujo Operativo Paso a Paso */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl">
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-cyan-400" />
              <span>Ciclo Operativo Paso a Paso</span>
            </h4>
            <div className="space-y-2.5">
              {selectedPlant.flujoOperativoPasoAPaso.map((f) => (
                <div key={f.paso} className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-850 flex items-start gap-3">
                  <span className="w-6 h-6 rounded-lg bg-cyan-950 text-cyan-400 border border-cyan-800 flex items-center justify-center font-bold font-mono text-xs shrink-0">
                    {f.paso}
                  </span>
                  <div className="flex-1">
                    <p className="text-xs text-white font-medium">{f.accion}</p>
                    <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 mt-1 pt-1 border-t border-slate-850">
                      <span>{f.responsable}</span>
                      <span className="text-cyan-300 font-bold">{f.tiempoPromedio}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Buffers, Seguridad y Contingencias */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-3.5">
            <div>
              <h4 className="text-xs font-bold text-amber-300 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>Buffers y Planes de Contingencia</span>
              </h4>
              <p className="text-xs text-slate-300 bg-slate-950/80 p-3 rounded-xl border border-slate-850 leading-relaxed">
                {selectedPlant.buffersYContingencias}
              </p>
            </div>

            <div>
              <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                <ShieldAlert className="w-3.5 h-3.5" />
                <span>Protocolos de Seguridad Industrial (SST)</span>
              </h4>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {selectedPlant.protocolosSeguridad.map((prot, i) => (
                  <li key={i} className="flex items-start gap-2 bg-slate-950/60 p-2 rounded-lg border border-slate-850">
                    <span className="text-emerald-400 font-bold">✓</span>
                    <span>{prot}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
