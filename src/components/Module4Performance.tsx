import React from 'react';
import { Clock, Users, Wrench, CheckCircle2, Zap, ShieldCheck, Flame, ExternalLink, FileCode2 } from 'lucide-react';
import { MASTER_OLED_DATABASE } from '../data/verifiedMasterData';
import { useSharedData } from '../context/SharedDataContext';
import { downloadEntrega2NumeralHtml } from '../services/portableHtmlExporter';

export const Module4Performance: React.FC = () => {
  const { programaCuadrillasFormaleta, frentesTrabajo } = MASTER_OLED_DATABASE;
  const { openOledSheet, masterSyncResult } = useSharedData();

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header del Módulo 4 */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-900/90 to-amber-950/40 p-5 rounded-2xl border border-slate-800 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-amber-400 text-xs font-mono uppercase tracking-wider mb-1">
              <Clock className="w-4 h-4" />
              MÓDULO 4 · RITMOS OPERATIVOS Y CICLOS CONSTRUCTIVOS
            </div>
            <h2 className="text-xl font-bold text-white tracking-tight">
              Rendimientos de Ejecución y Modulación de Formaletería (Ciclo 24 Horas)
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Optimización de tiempos de desencofrado con concretos de alta resistencia (42 a 35 MPa) · Capacidad de rotación por frentes
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            <button
              onClick={() => openOledSheet('tenores_rendimientos', '', 'Numeral 2.4 · Rendimientos & Ciclos OLED')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-950/80 hover:bg-amber-900 border border-amber-700/70 text-amber-300 font-sans font-semibold transition cursor-pointer"
              title="Abrir hoja completa de Rendimientos y Cuadrillas en el Inspector OLED"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>OLED: Hoja Rendimientos</span>
            </button>
            <button
              onClick={() => openOledSheet('excavacion_formaleta', '', 'Numeral 2.4 · Formaleta por Frente OLED')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-cyan-300 font-sans font-semibold transition cursor-pointer"
              title="Ver hoja completa de Formaleta y Encofrados en el Inspector OLED"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>OLED: Formaleta</span>
            </button>
            <button
              onClick={() => downloadEntrega2NumeralHtml('2.4', { masterSyncResult })}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-700/70 text-emerald-300 font-sans font-semibold transition cursor-pointer"
              title="Descargar Numeral 2.4 en un único archivo HTML portátil 100% offline"
            >
              <FileCode2 className="w-3.5 h-3.5" />
              <span>Descargar 2.4 (.html)</span>
            </button>
            <span className="bg-slate-800 px-3 py-1.5 rounded-lg text-amber-300 border border-slate-700">
              Ciclo Muros: <strong>24 Horas</strong>
            </span>
            <span className="bg-slate-800 px-3 py-1.5 rounded-lg text-cyan-300 border border-slate-700">
              Contacto Vertical: <strong>260 m²</strong>
            </span>
          </div>
        </div>
      </div>

      {/* TARJETAS DE CUADRILLAS FIJAS EN SITIO */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Cuadrilla 1: Acero */}
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl shadow-lg relative overflow-hidden">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-mono font-bold text-cyan-400 bg-cyan-950 px-2.5 py-1 rounded border border-cyan-800">
              {programaCuadrillasFormaleta.cuadrillaAcero.semanas}
            </span>
            <Users className="w-5 h-5 text-cyan-400" />
          </div>

          <h3 className="text-base font-bold text-white mb-1">
            Cuadrilla de Acero de Refuerzo
          </h3>
          <div className="text-sm font-semibold text-cyan-300 mb-3">
            {programaCuadrillasFormaleta.cuadrillaAcero.personal}
          </div>

          <div className="space-y-2 text-xs text-slate-300">
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
              <span>{programaCuadrillasFormaleta.cuadrillaAcero.responsabilidad}</span>
            </div>
            <div className="flex items-start gap-2">
              <Zap className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
              <span className="font-mono text-amber-300">
                Rendimiento estimado: {programaCuadrillasFormaleta.cuadrillaAcero.ritmoKgDia}
              </span>
            </div>
            <div className="pt-2 border-t border-slate-800 text-[11px] text-slate-400">
              <strong className="text-cyan-300">Protocolo de Talones, Anclajes y Traslapos:</strong> Semanas 1-4 ejecuta <strong className="text-amber-300">11,402.00 kg</strong> en talones, anclajes de arranque y anillo perimetral (<strong className="text-white">47.12 m³</strong>); Semanas 5-24 instala <strong className="text-cyan-300">123,186.09 kg</strong> en muros M1-M15 y traslapos al ritmo del ciclo de 24h.
            </div>
          </div>
        </div>

        {/* Cuadrilla 2: Encofrado y Concreto */}
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl shadow-lg relative overflow-hidden">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-mono font-bold text-amber-400 bg-amber-950 px-2.5 py-1 rounded border border-amber-800">
              {programaCuadrillasFormaleta.cuadrillaEncofradoConcreto.semanas}
            </span>
            <Wrench className="w-5 h-5 text-amber-400" />
          </div>

          <h3 className="text-base font-bold text-white mb-1">
            Cuadrilla de Encofrado y Vaciado de Concreto
          </h3>
          <div className="text-sm font-semibold text-amber-300 mb-3">
            {programaCuadrillasFormaleta.cuadrillaEncofradoConcreto.personal}
          </div>

          <div className="space-y-2 text-xs text-slate-300">
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
              <span>{programaCuadrillasFormaleta.cuadrillaEncofradoConcreto.responsabilidad}</span>
            </div>
            <div className="flex items-start gap-2">
              <Zap className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
              <span className="font-mono text-amber-300">
                Rendimiento operativo: {programaCuadrillasFormaleta.cuadrillaEncofradoConcreto.ritmoM2Dia}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ESPECIFICACIONES DE FORMALETERÍA VERTICAL Y HORIZONTAL (PDF PÁGINA 4) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Equipo Vertical Muros */}
        <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs uppercase font-mono text-cyan-400 font-bold">
              Formaleta Vertical · Muros Portantes
            </span>
            <span className="text-xs font-mono text-white font-bold bg-slate-800 px-2 py-0.5 rounded">
              {programaCuadrillasFormaleta.equipoVerticalMuros.areaContactoM2} m² contacto
            </span>
          </div>

          <p className="text-xs text-slate-300 mb-3 leading-relaxed">
            {programaCuadrillasFormaleta.equipoVerticalMuros.descripcion}
          </p>

          <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 text-[11px] font-mono text-emerald-400 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
            <span>{programaCuadrillasFormaleta.equipoVerticalMuros.metaRotacion}</span>
          </div>
        </div>

        {/* Equipo Horizontal Losas */}
        <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs uppercase font-mono text-amber-400 font-bold">
              Formaleta Horizontal · Losas de Entrepiso
            </span>
            <span className="text-xs font-mono text-white font-bold bg-slate-800 px-2 py-0.5 rounded">
              {programaCuadrillasFormaleta.equipoHorizontalLosas.areaPanelesM2} m² / {programaCuadrillasFormaleta.equipoHorizontalLosas.puntalesLiberacionRapida} puntales
            </span>
          </div>

          <p className="text-xs text-slate-300 mb-3 leading-relaxed">
            {programaCuadrillasFormaleta.equipoHorizontalLosas.descripcion}
          </p>

          <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 text-[11px] font-mono text-amber-400 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-amber-400 flex-shrink-0" />
            <span>{programaCuadrillasFormaleta.equipoHorizontalLosas.esquemaJuegos}</span>
          </div>
        </div>
      </div>

      {/* METAS OPERATIVAS DE INFRAESTRUCTURA (SEMANAS 1 A 4) */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-3 flex items-center gap-2">
          <Flame className="w-4 h-4 text-amber-400" />
          Metas Operativas de Fase de Infraestructura (Pilas y Vigas)
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div className="bg-slate-950 p-3.5 rounded-lg border border-slate-800">
            <div className="font-bold text-cyan-300 mb-1">
              Semanas 1 y 2: Cimentación Profunda (40 Pilas)
            </div>
            <p className="text-slate-300 mb-2">
              {programaCuadrillasFormaleta.metasOperativasInfra.pilasProfundasMeta}
            </p>
            <div className="text-[11px] font-mono text-slate-400">
              Profundidad fuste h=22m · Canastas pesadas figuradas 14 días antes.
            </div>
          </div>

          <div className="bg-slate-950 p-3.5 rounded-lg border border-slate-800">
            <div className="font-bold text-amber-300 mb-1">
              Semanas 3 y 4: Cimentación Superficial (Vigas VF)
            </div>
            <p className="text-slate-300 mb-2">
              {programaCuadrillasFormaleta.metasOperativasInfra.vigasFundacionMeta}
            </p>
            <div className="text-[11px] font-mono text-slate-400">
              Vigas de amarre y foso vaciado monolítico · Excavación armada 48h antes.
            </div>
          </div>
        </div>
      </div>

      {/* RITMO DE ROTACIÓN POR FRENTES EN CICLO DE PLANTA TÍPICA */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-3 flex items-center gap-2">
          <Clock className="w-4 h-4 text-cyan-400" />
          Secuencia de Vaciado y Rotación por Frentes (Piso Típico)
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          {frentesTrabajo.map((f, i) => (
            <div key={f.frente} className="bg-slate-950 p-3 rounded-lg border border-slate-800 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="font-mono text-cyan-400 font-bold">Día {i + 1} de Ciclo</span>
                  <span className="text-[10px] text-slate-400 font-mono">{f.ejes}</span>
                </div>
                <div className="font-bold text-white text-xs mb-1">{f.frente}</div>
                <div className="text-[11px] text-slate-400 leading-snug">
                  Armado y vaciado de {f.murosPorNivel} muros portantes + {f.areaNetaLosaM2.toFixed(1)} m² losa.
                </div>
              </div>
              <div className="mt-3 pt-2 border-t border-slate-800 flex justify-between font-mono text-[10px] text-emerald-400">
                <span>Vaciado: {f.volumenConcretoPisoM3.toFixed(1)} m³</span>
                <span>Desencofrado: 24h</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
