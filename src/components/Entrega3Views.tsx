/**
 * APPPAL ESTRUCTURAL - TORRE 1 MONTAÑA
 * ENTREGA 3: VISTAS EJECUTIVAS LIMPIAS (NUMERALES 3.1, 3.2, 3.3, 3.4, 3.5 Y 3.7)
 * (Numeral 3.6 Plantas de Procesamiento reside en ProcessingPlantsTab.tsx)
 * Diagramas de flujo interactivos + tarjetas ejecutivas + hipervínculos al Inspector OLED.
 */

import React, { useState } from 'react';
import {
  Building,
  Layers,
  Ruler,
  Truck,
  Users,
  Workflow,
  ExternalLink,
  CheckCircle2,
  ShieldCheck,
  Wrench,
  ArrowRight,
  Ban,
  Clock,
  Upload
} from 'lucide-react';
import { FlowStepItem } from '../data/entrega3Data';
import { FORMALETA_ITEMS, TOTALES_FORMALETA } from '../data/earthworkAndFormworkData';
import { useSharedData, OledSheetTabId } from '../context/SharedDataContext';

interface FlowStripProps {
  title: string;
  subtitle: string;
  steps: FlowStepItem[];
  accentColor?: 'indigo' | 'cyan' | 'emerald' | 'amber';
}

const InteractiveFlowStrip: React.FC<FlowStripProps> = ({
  title,
  subtitle,
  steps,
  accentColor = 'indigo'
}) => {
  const [selectedStep, setSelectedStep] = useState<number>(steps[0]?.paso || 1);
  const current = steps.find((s) => s.paso === selectedStep) || steps[0];

  const activeStyle =
    accentColor === 'cyan'
      ? 'border-cyan-500 bg-cyan-950/50 text-white'
      : accentColor === 'emerald'
        ? 'border-emerald-500 bg-emerald-950/50 text-white'
        : accentColor === 'amber'
          ? 'border-amber-500 bg-amber-950/50 text-white'
          : 'border-indigo-500 bg-indigo-950/50 text-white';

  const badgeStyle =
    accentColor === 'cyan'
      ? 'text-cyan-300'
      : accentColor === 'emerald'
        ? 'text-emerald-300'
        : accentColor === 'amber'
          ? 'text-amber-300'
          : 'text-indigo-300';

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-800">
        <div>
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Workflow className={`w-4 h-4 ${badgeStyle}`} />
            <span>{title}</span>
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">{subtitle}</p>
        </div>
        <span className="text-xs font-mono text-slate-400">
          Paso {current?.paso} de {steps.length} · Haz clic para inspeccionar
        </span>
      </div>

      <div className={`grid grid-cols-1 sm:grid-cols-2 ${steps.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-5'} gap-2.5`}>
        {steps.map((step, idx) => {
          const isSelected = step.paso === selectedStep;
          return (
            <button
              key={step.paso}
              type="button"
              onClick={() => setSelectedStep(step.paso)}
              className={`text-left p-3.5 rounded-lg border transition cursor-pointer flex flex-col justify-between ${
                isSelected
                  ? activeStyle
                  : 'border-slate-800 bg-slate-950/70 text-slate-300 hover:border-slate-700 hover:bg-slate-950'
              }`}
            >
              <div>
                <div className="flex items-center justify-between text-[11px] font-mono mb-1.5">
                  <span className={isSelected ? badgeStyle : 'text-slate-400'}>
                    Fase 0{step.paso}
                  </span>
                  {idx < steps.length - 1 && (
                    <ArrowRight className="w-3.5 h-3.5 text-slate-500 hidden lg:block" />
                  )}
                </div>
                <div className="text-xs font-bold text-white leading-snug">{step.titulo}</div>
                <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">{step.subtitulo}</p>
              </div>
              <div className="mt-2.5 pt-2 border-t border-slate-800/80 text-[10px] font-mono text-slate-400 truncate">
                {step.responsable}
              </div>
            </button>
          );
        })}
      </div>

      {current && (
        <div className="pt-2 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="text-slate-200">
            <span className={`font-semibold ${badgeStyle}`}>Criterio de Control ({current.titulo}): </span>
            <span className="text-slate-300">{current.criterio}</span>
          </div>
          <span className="text-[11px] font-mono text-slate-400">
            Responsable: <strong className="text-white">{current.responsable}</strong>
          </span>
        </div>
      )}
    </div>
  );
};

interface SectionHeaderProps {
  numeral: string;
  titulo: string;
  descripcion: string;
  oledSheet: OledSheetTabId;
  oledLabel: string;
  oledContext: string;
  icon: React.ComponentType<{ className?: string }>;
}

const Entrega3Header: React.FC<SectionHeaderProps> = ({
  numeral,
  titulo,
  descripcion,
  oledSheet,
  oledLabel,
  oledContext,
  icon: Icon
}) => {
  const { openOledSheet, entrega3SyncState, entrega3CrossMetrics } = useSharedData();
  const isCustomE3 = entrega3SyncState.sourceMode !== 'baseline';

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3.5">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="p-2.5 rounded-lg bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 shrink-0">
            <Icon className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-mono text-indigo-300 flex flex-wrap items-center gap-2">
              <span>Entrega 3</span>
              <span aria-hidden="true">·</span>
              <span>Numeral {numeral}</span>
              <span aria-hidden="true">·</span>
              <span className="text-slate-400">Torre 1 Montaña</span>
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight mt-0.5 text-balance">
              {titulo}
            </h2>
            <p className="text-xs text-slate-400 mt-1 max-w-3xl leading-relaxed">{descripcion}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start lg:self-center shrink-0">
          <button
            type="button"
            onClick={() => openOledSheet('sync_sheets', '', 'Canal B · Sincronizar Datos Entrega 3')}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-700 text-cyan-300 text-xs font-semibold transition cursor-pointer whitespace-nowrap shrink-0"
            title="Cargar Excel, CSV o Google Sheet independiente para Entrega 3"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Sync Archivo E3</span>
          </button>

          <button
            type="button"
            onClick={() => openOledSheet(oledSheet, '', oledContext)}
            className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-indigo-950/80 hover:bg-indigo-900 border border-indigo-700/70 text-indigo-200 text-xs font-semibold transition cursor-pointer whitespace-nowrap shrink-0"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>{oledLabel}</span>
          </button>
        </div>
      </div>

      {/* Franja de trazabilidad dual: Fuente propia E3 + Referencia viva E2 (Cantidades) */}
      <div className="pt-3 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
        <div className="text-slate-300 flex flex-wrap items-center gap-2">
          <span className={isCustomE3 ? 'text-emerald-400 font-semibold' : 'text-cyan-300 font-semibold'}>
            Fuente E3: {entrega3SyncState.fileName}
          </span>
          <span aria-hidden="true" className="text-slate-600">·</span>
          <span className="text-slate-400">
            {isCustomE3
              ? `Actualizado (${entrega3SyncState.timestamp})`
              : 'Datos base activos hasta cargar archivo E3'}
          </span>
        </div>
        <div className="text-slate-400 tabular-nums">
          Ref. E2 ({entrega3CrossMetrics.fuenteE2Nombre}):{' '}
          <strong className="text-slate-200">
            {entrega3CrossMetrics.concretoTotalM3.toLocaleString('es-CO', { maximumFractionDigits: 2 })} m³
          </strong>{' '}
          ·{' '}
          <strong className="text-cyan-300">
            {entrega3CrossMetrics.aceroTotalTon.toLocaleString('es-CO', { maximumFractionDigits: 2 })} Ton
          </strong>{' '}
          ·{' '}
          <strong className="text-amber-300">
            {entrega3CrossMetrics.areaBaseM2.toLocaleString('es-CO')} m²
          </strong>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 3.1 OBRAS PROVISIONALES, CRITERIOS DE UBICACIÓN Y ACCESOS
// ============================================================================
export const Entrega3Provisionales: React.FC = () => {
  const [vista, setVista] = useState<'instalaciones' | 'accesos'>('instalaciones');
  const { entrega3SyncState, entrega3CrossMetrics } = useSharedData();
  const { resumen, flujoImplantacion, instalaciones, accesos } = entrega3SyncState.data.provisionales;

  return (
    <div className="space-y-5">
      <Entrega3Header
        numeral="3.1"
        titulo="Obras Provisionales, Criterios de Ubicación y Definición de Accesos"
        descripcion="Implantación logística en lote para atender los 4 frentes de Torre 1 Montaña con segregación física entre tráfico vehicular pesado y circulación peatonal."
        oledSheet="e3_provisionales_transporte"
        oledLabel="OLED: Hoja Prov. & Accesos"
        oledContext="Numeral 3.1 · Obras Provisionales y Accesos"
        icon={Building}
      />

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <div className="text-xs text-slate-400">Área Implantación Provisional</div>
          <div className="text-xl font-bold text-white font-mono tabular-nums mt-1">
            {resumen.areaImplantacionM2.toFixed(1)} m²
          </div>
          <div className="text-[11px] text-slate-400 mt-1">
            {instalaciones.length} módulos · Atiende {entrega3CrossMetrics.concretoTotalM3.toLocaleString('es-CO', { maximumFractionDigits: 0 })} m³ y {entrega3CrossMetrics.aceroTotalTon.toFixed(1)} Ton (E2)
          </div>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <div className="text-xs text-slate-400">Cobertura de Frentes</div>
          <div className="text-xl font-bold text-cyan-300 font-mono tabular-nums mt-1">4 Frentes</div>
          <div className="text-[11px] text-slate-400 mt-1">{resumen.frentesAtendidos}</div>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <div className="text-xs text-slate-400">Acceso Vehicular Pesado</div>
          <div className="text-xl font-bold text-amber-300 font-mono tabular-nums mt-1">6.50 m</div>
          <div className="text-[11px] text-slate-400 mt-1 truncate">{resumen.puertaVehicular}</div>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <div className="text-xs text-slate-400">Acceso Peatonal Seguro</div>
          <div className="text-xl font-bold text-emerald-300 font-mono tabular-nums mt-1">2.20 m</div>
          <div className="text-[11px] text-slate-400 mt-1 truncate">{resumen.puertaPeatonal}</div>
        </div>
      </div>

      <InteractiveFlowStrip
        title="Diagrama de Flujo de Implantación y Control de Accesos"
        subtitle="Secuencia de montaje de obras provisionales y segregación de flujos de ingreso"
        steps={flujoImplantacion}
        accentColor="indigo"
      />

      {/* Selector Ejecutivo */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex bg-slate-900 border border-slate-800 p-1 rounded-lg text-xs">
          <button
            type="button"
            onClick={() => setVista('instalaciones')}
            className={`px-3.5 py-1.5 rounded-md font-semibold transition cursor-pointer whitespace-nowrap shrink-0 ${
              vista === 'instalaciones' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Obras Provisionales ({instalaciones.length})
          </button>
          <button
            type="button"
            onClick={() => setVista('accesos')}
            className={`px-3.5 py-1.5 rounded-md font-semibold transition cursor-pointer whitespace-nowrap shrink-0 ${
              vista === 'accesos' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Accesos: Vehicular y Peatonal
          </button>
        </div>
        <span className="text-xs text-slate-400 font-mono">
          Separación entre puerta vehicular y peatonal: 18.0 m
        </span>
      </div>

      {vista === 'instalaciones' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {instalaciones.map((inst) => (
            <div key={inst.id} className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col justify-between space-y-3">
              <div>
                <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <span>{inst.id} · {inst.categoria}</span>
                  <span className="text-indigo-300 font-bold tabular-nums">{inst.areaM2.toFixed(1)} m²</span>
                </div>
                <h4 className="text-sm font-bold text-white mt-1.5">{inst.nombre}</h4>
                <p className="text-xs text-cyan-300 mt-1.5 leading-snug">{inst.ubicacionCriterio}</p>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed">{inst.criterioTecnico}</p>
              </div>
              <div className="pt-2.5 border-t border-slate-800 text-[11px] text-slate-400">
                <strong className="text-slate-300">Servicios:</strong> {inst.servicios}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {accesos.map((acc) => (
            <div key={acc.id} className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3.5">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div>
                  <div className="text-xs font-mono text-indigo-300">{acc.id} · Definición de Acceso</div>
                  <h4 className="text-base font-bold text-white mt-0.5">{acc.tipo}</h4>
                </div>
                <span className="text-sm font-mono font-bold text-cyan-300 tabular-nums">{acc.anchoLibreM}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="text-slate-400 block">Ubicación en Lote</span>
                  <span className="text-white font-medium">{acc.ubicacion}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Pendiente / Superficie</span>
                  <span className="text-white font-medium">{acc.pendienteMax}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Horario Operativo</span>
                  <span className="text-emerald-300 font-mono">{acc.horarioOperacion}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Control de Ingreso</span>
                  <span className="text-slate-200">{acc.controlAcceso}</span>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-800 space-y-1.5">
                <div className="text-xs font-semibold text-slate-300">Criterios de Seguridad Vial y SST</div>
                {acc.criteriosSeguridad.map((c, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{c}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// ============================================================================
// 3.2 DEFINICIÓN DE FORMALETAS, ESPECIFICACIONES, CANTIDAD Y ROTACIÓN
// ============================================================================
export const Entrega3Formaletas: React.FC = () => {
  const { openOledSheet, entrega3SyncState, entrega3CrossMetrics } = useSharedData();
  const { resumen, especificacionesGenerales, flujoCicloRotacion } = entrega3SyncState.data.formaletas;

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3">
        <Entrega3Header
          numeral="3.2"
          titulo="Definición de Formaletas: Especificaciones Técnicas, Cantidad y Rotación"
          descripcion="Inventario completo de formaletería industrializada para muros M1–M15, losas Drop-Head, nudos 42 MPa, escaleras ESC-1 y vigas VF con rotación cíclica de 7 días."
          oledSheet="e3_formaleteria_personal"
          oledLabel="OLED: Hoja Formaletería"
          oledContext="Numeral 3.2 · Especificaciones y Rotación de Formaletas"
          icon={Layers}
        />
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <div className="text-xs text-slate-400">Área de Contacto Total</div>
          <div className="text-xl font-bold text-white font-mono tabular-nums mt-1">
            {resumen.areaContactoTotalM2.toLocaleString('es-CO', { minimumFractionDigits: 2 })} m²
          </div>
          <div className="text-[11px] text-slate-400 mt-1">
            Base E2: {entrega3CrossMetrics.areaBaseM2.toLocaleString('es-CO')} m² construidos
          </div>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <div className="text-xs text-slate-400">Contacto por Piso Tipo</div>
          <div className="text-xl font-bold text-cyan-300 font-mono tabular-nums mt-1">
            {resumen.areaContactoPisoTipoM2.toLocaleString('es-CO', { minimumFractionDigits: 2 })} m²
          </div>
          <div className="text-[11px] text-slate-400 mt-1">Ritmo: {TOTALES_FORMALETA.ritmoVaciadoM2Dia} m²/día</div>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <div className="text-xs text-slate-400">Ciclo de Rotación / Desencofrado</div>
          <div className="text-xl font-bold text-emerald-300 font-mono tabular-nums mt-1">
            {resumen.cicloRotacionDias} Días
          </div>
          <div className="text-[11px] text-slate-400 mt-1">
            Muros: {resumen.desencofradoMurosHoras}h · Losas: {resumen.desencofradoLosasHoras}h
          </div>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <div className="text-xs text-slate-400">Consumo Desmoldante</div>
          <div className="text-xl font-bold text-amber-300 font-mono tabular-nums mt-1">
            {entrega3CrossMetrics.galonesDesmoldanteCalc.toLocaleString('es-CO', { minimumFractionDigits: 1 })} gal
          </div>
          <div className="text-[11px] text-slate-400 mt-1">Tasa: 0.05 gal/m² contacto</div>
        </div>
      </div>

      <InteractiveFlowStrip
        title="Flujo de Rotación Semanal de Formaletas (Ciclo 7 Días por Nivel)"
        subtitle="Secuencia operativa de armado, vaciado, desencofrado temprano y reapuntalamiento"
        steps={flujoCicloRotacion}
        accentColor="cyan"
      />

      {/* Tarjetas Ejecutivas por Sistema de Formaleta */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {FORMALETA_ITEMS.map((item, idx) => {
          const spec = especificacionesGenerales[idx];
          return (
            <div key={item.id} className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3">
              <div className="flex items-start justify-between gap-2 border-b border-slate-800 pb-2.5">
                <div>
                  <div className="text-[11px] font-mono text-cyan-400">
                    {item.id} · {item.frente}
                  </div>
                  <h4 className="text-sm font-bold text-white mt-0.5">{item.elemento}</h4>
                </div>
                <div className="text-right font-mono shrink-0 tabular-nums">
                  <div className="text-sm font-bold text-white">
                    {item.areaContactoTotalM2.toLocaleString('es-CO')} m²
                  </div>
                  <div className="text-[10px] text-slate-400">{item.areaContactoPisoM2.toLocaleString('es-CO')} m²/piso</div>
                </div>
              </div>

              <div className="text-xs text-slate-300 leading-relaxed">{item.tipoEncofrado}</div>

              {spec && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs pt-1">
                  <div>
                    <span className="text-slate-400 block text-[11px]">Material / Aleación</span>
                    <span className="text-slate-200">{spec.aleacionMaterial}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[11px]">Cantidad Asignada en Obra</span>
                    <span className="text-emerald-300">{spec.cantidadEnObra}</span>
                  </div>
                </div>
              )}

              <div className="pt-2 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
                <span className="text-amber-300 tabular-nums">
                  Desencofrado: {item.tiempoDesencofradoHoras}h (f&apos;c {item.resistenciaDesencofradoMPa} MPa)
                </span>
                <span className="text-slate-300 tabular-nums">
                  Rend.: {item.rendimientoEncofradoM2Dia} m²/día
                </span>
              </div>
              <div className="text-[11px] text-slate-400">
                <strong className="text-slate-300">Rotación:</strong> {item.rotacionJuegosEnObra}
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => openOledSheet('excavacion_formaleta', '', 'Numeral 3.2 · Detalle Accesorios de Formaleta')}
          className="flex items-center gap-1.5 text-xs text-cyan-300 hover:text-cyan-200 font-semibold cursor-pointer"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          <span>Ver inventario completo de accesorios por piso en Hoja 4 OLED</span>
        </button>
      </div>
    </div>
  );
};

// ============================================================================
// 3.3 DISEÑO DE FORMALETERÍA
// ============================================================================
export const Entrega3DisenoFormaleta: React.FC = () => {
  const { entrega3SyncState } = useSharedData();
  const { resumen, criteriosDiseno, flujoDisenoAprobacion } = entrega3SyncState.data.disenoFormaleta;

  return (
    <div className="space-y-5">
      <Entrega3Header
        numeral="3.3"
        titulo="Diseño de Formaletería: Criterios de Carga, Modulado y Estanqueidad"
        descripcion="Parámetros estructurales de diseño de encofrados, presiones hidrostáticas de vaciado, espaciamiento de corbatas/puntales y protocolo de reapuntalamiento."
        oledSheet="e3_formaleteria_personal"
        oledLabel="OLED: Hoja Diseño Formaleta"
        oledContext="Numeral 3.3 · Criterios de Diseño de Formaletería"
        icon={Ruler}
      />

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <div className="text-xs text-slate-400">Presión Diseño Muros</div>
          <div className="text-xl font-bold text-white font-mono tabular-nums mt-1">
            {resumen.presionDisenoMurosKNM2.toFixed(1)} kN/m²
          </div>
          <div className="text-[11px] text-slate-400 mt-1">Ritmo llenado &lt;= 2.0 m/h</div>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <div className="text-xs text-slate-400">Carga Diseño Losa Maciza</div>
          <div className="text-xl font-bold text-cyan-300 font-mono tabular-nums mt-1">
            {resumen.cargaDisenoLosaKNM2.toFixed(2)} kN/m²
          </div>
          <div className="text-[11px] text-slate-400 mt-1">Losa e = 0.15 m + sobrecarga</div>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <div className="text-xs text-slate-400">Factor Seguridad Apuntalamiento</div>
          <div className="text-xl font-bold text-emerald-300 font-mono tabular-nums mt-1">
            {resumen.factorSeguridadPuntales}
          </div>
          <div className="text-[11px] text-slate-400 mt-1">Corbatas cónicas + puntales</div>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <div className="text-xs text-slate-400">Tolerancia de Plomo y Nivel</div>
          <div className="text-xl font-bold text-amber-300 font-mono tabular-nums mt-1">
            {resumen.toleranciaPlomoMm}
          </div>
          <div className="text-[11px] text-slate-400 mt-1">Verificación previa al vaciado</div>
        </div>
      </div>

      <InteractiveFlowStrip
        title="Flujo de Ingeniería, Modulación y Aprobación de Formaletería"
        subtitle="Del levantamiento geométrico de ejes 1–34 hasta la liberación del reshoring"
        steps={flujoDisenoAprobacion}
        accentColor="emerald"
      />

      {/* Tarjetas de Criterios de Diseño */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {criteriosDiseno.map((df) => (
          <div key={df.codigo} className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
              <div>
                <span className="text-[11px] font-mono text-emerald-400">{df.codigo} · Ingeniería de Encofrado</span>
                <h4 className="text-sm font-bold text-white mt-0.5">{df.componente}</h4>
              </div>
            </div>

            <div className="space-y-2.5 text-xs">
              <div>
                <span className="text-slate-400 block text-[11px]">Criterio de Carga y Empuje</span>
                <span className="text-amber-300 font-medium">{df.criterioCarga}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px]">Modulación Geométrica</span>
                <span className="text-slate-200">{df.modulado}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px]">Fijación y Apuntalamiento</span>
                <span className="text-cyan-300">{df.fijacionYApuntalamiento}</span>
              </div>
              <div className="pt-2 border-t border-slate-800">
                <span className="text-slate-400 block text-[11px]">Estanqueidad y Acabado</span>
                <span className="text-slate-300">{df.estanqueidad}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ============================================================================
// 3.4 EQUIPO DE TRANSPORTE VERTICAL Y HORIZONTAL Y CRITERIOS DE RECORRIDO
// (SOLO TORRE GRÚA + BOMBA ESTACIONARIA)
// ============================================================================
export const Entrega3Transporte: React.FC = () => {
  const [ambito, setAmbito] = useState<'vertical' | 'horizontal'>('vertical');
  const { entrega3SyncState, entrega3CrossMetrics } = useSharedData();
  const { resumen, equiposVerticales, equiposHorizontales, flujoRecorridos } = entrega3SyncState.data.transporte;

  return (
    <div className="space-y-5">
      <Entrega3Header
        numeral="3.4"
        titulo="Equipo de Transporte Vertical y Horizontal, Recorridos y Ubicación"
        descripcion="Operación vertical exclusiva mediante Torre Grúa (radio 45 m) y Bomba Estacionaria con columna montante Sch 80, articulada con recorridos horizontales en patio y losa."
        oledSheet="e3_provisionales_transporte"
        oledLabel="OLED: Hoja Transporte"
        oledContext="Numeral 3.4 · Equipos de Transporte y Recorridos"
        icon={Truck}
      />

      {/* KPI Strip (Con Cruce en vivo desde Entrega 2 Cantidades) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <div className="text-xs text-slate-400">Izaje Vertical Sólidos</div>
          <div className="text-xl font-bold text-white font-mono tabular-nums mt-1">Torre Grúa</div>
          <div className="text-[11px] text-cyan-300 mt-1">
            Mueve {entrega3CrossMetrics.aceroTotalTon.toFixed(2)} Ton acero (Ref. E2)
          </div>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <div className="text-xs text-slate-400">Impulsión Bomba (Cruce E2)</div>
          <div className="text-xl font-bold text-emerald-300 font-mono tabular-nums mt-1">
            {entrega3CrossMetrics.horasBombeoNetas.toFixed(1)} h netas
          </div>
          <div className="text-[11px] text-slate-400 mt-1">
            {entrega3CrossMetrics.concretoTotalM3.toLocaleString('es-CO', { maximumFractionDigits: 2 })} m³ / 35 m³/h efectivo
          </div>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <div className="text-xs text-slate-400">Flota Mixers Requerida (E2)</div>
          <div className="text-xl font-bold text-amber-300 font-mono tabular-nums mt-1">
            {entrega3CrossMetrics.mixersRequeridos} viajes
          </div>
          <div className="text-[11px] text-slate-400 mt-1">Mixers 8 m³ + Pluma Spider 12 m</div>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <div className="text-xs text-slate-400">Configuración Aprobada</div>
          <div className="text-xl font-bold text-indigo-300 font-mono mt-1">Sin Malacates</div>
          <div className="text-[11px] text-slate-400 mt-1">{resumen.coberturaPlanta}</div>
        </div>
      </div>

      <InteractiveFlowStrip
        title="Flujo de Recorrido de Materiales: De Bahía de Ingreso a Losa Activa"
        subtitle="Sincronización entre ubicación de equipos, zonas de estiba y frentes F1–F4"
        steps={flujoRecorridos}
        accentColor="amber"
      />

      {/* Selector Vertical vs Horizontal */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex bg-slate-900 border border-slate-800 p-1 rounded-lg text-xs">
          <button
            type="button"
            onClick={() => setAmbito('vertical')}
            className={`px-3.5 py-1.5 rounded-md font-semibold transition cursor-pointer whitespace-nowrap shrink-0 ${
              ambito === 'vertical' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Transporte Vertical (Torre Grúa + Bomba)
          </button>
          <button
            type="button"
            onClick={() => setAmbito('horizontal')}
            className={`px-3.5 py-1.5 rounded-md font-semibold transition cursor-pointer whitespace-nowrap shrink-0 ${
              ambito === 'horizontal' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Transporte Horizontal y Recorridos ({equiposHorizontales.length})
          </button>
        </div>
        <span className="text-xs text-slate-400 font-mono">{resumen.notaAlcance}</span>
      </div>

      {ambito === 'vertical' ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {equiposVerticales.map((ev) => (
            <div key={ev.id} className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3">
              <div className="border-b border-slate-800 pb-2.5">
                <div className="text-[11px] font-mono text-amber-400">{ev.id} · Equipo Vertical Principal</div>
                <h4 className="text-base font-bold text-white mt-0.5">{ev.equipo}</h4>
                <div className="text-xs font-mono text-cyan-300 mt-1">{ev.modeloCapacidad}</div>
              </div>
              <div className="space-y-2 text-xs">
                <div>
                  <span className="text-slate-400 block text-[11px]">Criterio de Ubicación</span>
                  <span className="text-slate-200">{ev.ubicacionCriterio}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[11px]">Materiales Atendidos</span>
                  <span className="text-slate-200">{ev.materialesTransportados}</span>
                </div>
                <div className="pt-2 border-t border-slate-800">
                  <span className="text-slate-400 block text-[11px]">Ciclo y Rendimiento Operativo</span>
                  <span className="text-emerald-300 font-mono">{ev.ciclosRendimiento}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {equiposHorizontales.map((eh) => (
            <div key={eh.id} className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="text-[11px] font-mono text-cyan-400">{eh.id} · {eh.ambito}</div>
                <h4 className="text-sm font-bold text-white">{eh.equipo}</h4>
                <p className="text-xs text-slate-300 leading-relaxed">{eh.recorridoCriterio}</p>
              </div>
              <div className="pt-2.5 border-t border-slate-800 text-[11px] text-amber-300">
                <strong>Criterio SST / Carga:</strong> {eh.restricciones}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// ============================================================================
// 3.5 PERSONAL OPERATIVO Y HERRAMIENTA POR ACTIVIDAD
// ============================================================================
export const Entrega3PersonalHerramienta: React.FC = () => {
  const [actividadId, setActividadId] = useState<'formaletas' | 'acero' | 'concreto'>('formaletas');
  const { entrega3SyncState, entrega3CrossMetrics } = useSharedData();
  const { flujoAsignacion, actividades } = entrega3SyncState.data.personalHerramienta;

  const totalPersonal = actividades.reduce((acc, a) => acc + a.totalPersonal, 0);
  const actFormaleta = actividades.find((a) => a.id === 'formaletas');
  const actAcero = actividades.find((a) => a.id === 'acero');
  const actConcreto = actividades.find((a) => a.id === 'concreto');
  const act = actividades.find((a) => a.id === actividadId) || actividades[0];

  return (
    <div className="space-y-5">
      <Entrega3Header
        numeral="3.5"
        titulo="Personal Operativo y Herramienta por Actividad y Operación"
        descripcion="Asignación nominal de cuadrillas, funciones por frente y dotación completa de equipos mayores, herramienta eléctrica/manual y EPP para formaletas, acero y concreto."
        oledSheet="e3_formaleteria_personal"
        oledLabel="OLED: Hoja Personal & Herramienta"
        oledContext="Numeral 3.5 · Personal Operativo y Herramientas"
        icon={Users}
      />

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <div className="text-xs text-slate-400">Fuerza Laboral Directa</div>
          <div className="text-xl font-bold text-white font-mono tabular-nums mt-1">{totalPersonal} Personas</div>
          <div className="text-[11px] text-slate-400 mt-1">3 operaciones simultáneas</div>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <div className="text-xs text-slate-400">Cuadrilla Formaletas</div>
          <div className="text-xl font-bold text-cyan-300 font-mono tabular-nums mt-1">
            {actFormaleta?.totalPersonal ?? 22} Operarios
          </div>
          <div className="text-[11px] text-slate-400 mt-1">288.28 m²/día contacto</div>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <div className="text-xs text-slate-400">Cuadrilla Acero y Mallas</div>
          <div className="text-xl font-bold text-amber-300 font-mono tabular-nums mt-1">
            {actAcero?.totalPersonal ?? 19} Operarios
          </div>
          <div className="text-[11px] text-slate-400 mt-1">
            Carga E2: {entrega3CrossMetrics.aceroTotalTon.toFixed(1)} Ton ({entrega3CrossMetrics.diasPatioAcero.toFixed(1)} d patio)
          </div>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <div className="text-xs text-slate-400">Cuadrilla Concreto y Vibrado</div>
          <div className="text-xl font-bold text-emerald-300 font-mono tabular-nums mt-1">
            {actConcreto?.totalPersonal ?? 9} Operarios
          </div>
          <div className="text-[11px] text-slate-400 mt-1">
            Carga E2: {entrega3CrossMetrics.concretoTotalM3.toLocaleString('es-CO', { maximumFractionDigits: 0 })} m³ ({entrega3CrossMetrics.horasBombeoNetas.toFixed(1)} h)
          </div>
        </div>
      </div>

      <InteractiveFlowStrip
        title="Flujo Operativo Diario de Cuadrillas y Control de Herramienta"
        subtitle="Trazabilidad desde charla pre-turno SST hasta devolución y calibración al cierre"
        steps={flujoAsignacion}
        accentColor="emerald"
      />

      {/* Selector de Actividad */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap bg-slate-900 border border-slate-800 p-1 rounded-lg text-xs gap-1">
          {actividades.map((a) => (
            <button
              key={a.id}
              type="button"
              onClick={() => setActividadId(a.id)}
              className={`px-3.5 py-1.5 rounded-md font-semibold transition cursor-pointer whitespace-nowrap shrink-0 ${
                actividadId === a.id ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              {a.id === 'formaletas'
                ? `1. Formaletas (${a.totalPersonal})`
                : a.id === 'acero'
                  ? `2. Figuración y Acero (${a.totalPersonal})`
                  : `3. Vaciado Concreto (${a.totalPersonal})`}
            </button>
          ))}
        </div>
        <span className="text-xs font-mono text-emerald-300">{act.rendimientoObjetivo}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Cuadrillas */}
        <div className="lg:col-span-6 bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Users className="w-4 h-4 text-cyan-400" />
              <span>Personal Operativo — {act.actividad}</span>
            </h3>
            <span className="text-xs font-mono text-cyan-300 tabular-nums">{act.totalPersonal} pers.</span>
          </div>
          <div className="divide-y divide-slate-800/80">
            {act.cuadrillas.map((c, idx) => (
              <div key={idx} className="py-2.5 flex items-start justify-between gap-3 text-xs">
                <div>
                  <div className="font-semibold text-white">{c.cargo}</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">
                    {c.frenteOperacion} · {c.funcionClave}
                  </div>
                </div>
                <span className="font-mono font-bold text-indigo-300 tabular-nums shrink-0">
                  {c.cantidad} {c.cantidad === 1 ? 'pers.' : 'pers.'}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Herramientas y Equipos */}
        <div className="lg:col-span-6 bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Wrench className="w-4 h-4 text-amber-400" />
              <span>Herramienta, Maquinaria y EPP Requerido</span>
            </h3>
            <span className="text-xs font-mono text-amber-300 tabular-nums">{act.herramientasEquipos.length} ítems</span>
          </div>
          <div className="divide-y divide-slate-800/80">
            {act.herramientasEquipos.map((h, idx) => (
              <div key={idx} className="py-2.5 flex items-start justify-between gap-3 text-xs">
                <div>
                  <div className="font-semibold text-white">{h.herramienta}</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">
                    <span className="text-cyan-300">{h.tipo}</span> · {h.usoActividad}
                  </div>
                </div>
                <span className="font-mono font-bold text-emerald-300 tabular-nums shrink-0">
                  {h.cantidad}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 3.7 FLUJOS DE MATERIAL PREVIOS A LA EJECUCIÓN
// (FORMALETAS, ALIGERANTES [N/A], ACEROS, CONCRETOS)
// ============================================================================
export const Entrega3FlujosPrevios: React.FC = () => {
  const [selectedMaterialId, setSelectedMaterialId] = useState<'formaletas' | 'aligerantes' | 'aceros' | 'concretos'>('formaletas');
  const { entrega3SyncState, entrega3CrossMetrics } = useSharedData();
  const { flujoGeneral, materiales } = entrega3SyncState.data.flujosPrevios;
  const mat = materiales.find((m) => m.id === selectedMaterialId) || materiales[0];

  const liveVolumenRef =
    mat.id === 'aligerantes'
      ? `0.00 m³ aligerante · Losas macizas E2: ${entrega3CrossMetrics.losasConcretoM3.toLocaleString('es-CO', { maximumFractionDigits: 2 })} m³`
      : mat.id === 'aceros'
        ? `${entrega3CrossMetrics.aceroTotalKg.toLocaleString('es-CO', { maximumFractionDigits: 2 })} kg (${entrega3CrossMetrics.aceroTotalTon.toFixed(2)} Ton E2)`
        : mat.id === 'concretos'
          ? `${entrega3CrossMetrics.concretoTotalM3.toLocaleString('es-CO', { maximumFractionDigits: 2 })} m³ (${entrega3CrossMetrics.mixersRequeridos} mixers de 8 m³ E2)`
          : mat.volumenReferencia;

  return (
    <div className="space-y-5">
      <Entrega3Header
        numeral="3.7"
        titulo="Flujos de Material Previos a la Ejecución (Formaletas, Aligerantes, Aceros, Concretos)"
        descripcion="Cadena de suministro previo, ventanas de preparación y puntos de parada QA/QC antes del armado y vaciado en frente, con verificación explícita N/A para aligerantes."
        oledSheet="e3_plantas_flujos"
        oledLabel="OLED: Hoja Flujos Previos"
        oledContext="Numeral 3.7 · Flujos Previos a la Ejecución"
        icon={Workflow}
      />

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <div className="text-xs text-slate-400">Ventana Previa Formaletas</div>
          <div className="text-xl font-bold text-cyan-300 font-mono tabular-nums mt-1">t - 48h</div>
          <div className="text-[11px] text-slate-400 mt-1">
            {entrega3CrossMetrics.galonesDesmoldanteCalc.toFixed(1)} gal desmoldante proy.
          </div>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <div className="text-xs text-slate-400">Aligerantes (Casetón/Icopor)</div>
          <div className="text-xl font-bold text-amber-300 font-mono mt-1">N/A</div>
          <div className="text-[11px] text-slate-400 mt-1">
            Losa maciza E2: {entrega3CrossMetrics.losasConcretoM3.toFixed(2)} m³ (0.00 alig.)
          </div>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <div className="text-xs text-slate-400">Ventana Previa Aceros (E2)</div>
          <div className="text-xl font-bold text-white font-mono tabular-nums mt-1">
            {entrega3CrossMetrics.aceroTotalTon.toFixed(2)} Ton
          </div>
          <div className="text-[11px] text-slate-400 mt-1">t - 14d llegada / t - 24h izaje</div>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <div className="text-xs text-slate-400">Ventana Previa Concretos (E2)</div>
          <div className="text-xl font-bold text-emerald-300 font-mono tabular-nums mt-1">
            {entrega3CrossMetrics.concretoTotalM3.toLocaleString('es-CO', { maximumFractionDigits: 2 })} m³
          </div>
          <div className="text-[11px] text-slate-400 mt-1">
            {entrega3CrossMetrics.mixersRequeridos} mixers · Slump 8&quot; +- 1&quot;
          </div>
        </div>
      </div>

      <InteractiveFlowStrip
        title="Flujo Maestro Previo a la Ejecución en Frente (F1 a F4)"
        subtitle="Secuencia temporal desde la programación logística hasta la liberación ITP antes de vaciar"
        steps={flujoGeneral}
        accentColor="cyan"
      />

      {/* Selector de Material */}
      <div className="flex flex-wrap bg-slate-900 border border-slate-800 p-1 rounded-lg text-xs gap-1 w-fit">
        {materiales.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setSelectedMaterialId(m.id)}
            className={`px-3.5 py-1.5 rounded-md font-semibold transition cursor-pointer whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
              selectedMaterialId === m.id ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            {m.id === 'aligerantes' && <Ban className="w-3.5 h-3.5 text-amber-300" />}
            <span>
              {m.id === 'formaletas'
                ? '1. Formaletas'
                : m.id === 'aligerantes'
                  ? '2. Aligerantes (N/A)'
                  : m.id === 'aceros'
                    ? '3. Aceros'
                    : '4. Concretos'}
            </span>
          </button>
        ))}
      </div>

      {/* Tarjeta Ejecutiva del Material Seleccionado */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-800 pb-3">
          <div>
            <div className="text-xs font-mono text-cyan-400 flex items-center gap-2">
              <span>{mat.estadoAplicacion}</span>
              <span aria-hidden="true">·</span>
              <span className="text-slate-400">Ventana: {mat.ventanaPrevia}</span>
            </div>
            <h3 className="text-base font-bold text-white mt-0.5">{mat.material}</h3>
          </div>
          <div className="text-xs font-mono text-emerald-300 tabular-nums">{liveVolumenRef}</div>
        </div>

        <div className="text-xs text-slate-300 flex items-start gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
          <span>
            <strong className="text-white">Criterio de Liberación Previa:</strong> {mat.criterioAprobacion}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {mat.etapasPrevias.map((et, i) => (
            <div key={i} className="bg-slate-950/80 border border-slate-800 rounded-lg p-4 flex flex-col justify-between space-y-3">
              <div>
                <div className="flex items-center justify-between text-[11px] font-mono mb-1.5">
                  <span className="text-indigo-300 font-bold">{et.fase}</span>
                  <span className="text-amber-300 flex items-center gap-1 tabular-nums">
                    <Clock className="w-3 h-3" />
                    {et.tiempoPrevio}
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">{et.descripcion}</p>
              </div>
              <div className="pt-2 border-t border-slate-800 space-y-1 text-[11px]">
                <div className="text-slate-400">
                  <strong className="text-slate-200">Responsable:</strong> {et.responsable}
                </div>
                <div className="text-emerald-300">
                  <strong>Control:</strong> {et.puntoControl}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
