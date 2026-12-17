import React, { useState, useMemo } from 'react';
import {
  Layers,
  MapPin,
  Grid,
  Building2,
  Search,
  Filter,
  ShieldCheck,
  CircleDot,
  Box,
  CheckCircle2,
  ListOrdered,
  Sliders,
  BarChart3,
  ExternalLink,
  FileCode2
} from 'lucide-react';
import {
  MASTER_OLED_DATABASE,
  WallTypologyItem,
  PileNomenclatureItem,
  BeamNomenclatureItem,
  SlabNomenclatureItem
} from '../data/verifiedMasterData';
import { useSharedData } from '../context/SharedDataContext';
import { downloadEntrega2NumeralHtml } from '../services/portableHtmlExporter';

type SubTabSistema = 'muros' | 'pilas' | 'vigas' | 'losas';
type VistaDesglose = 'individual' | 'tipologias' | 'frentes';

export const Module1Sectorization: React.FC = () => {
  const { active3DLevel, setActive3DLevel, setIs3DModalOpen, openOledSheet, masterSyncResult } = useSharedData();
  const [frenteSeleccionado, setFrenteSeleccionado] = useState<string>('todos');
  const [filtroTexto, setFiltroTexto] = useState<string>('');
  const [pestañaSistema, setPestañaSistema] = useState<SubTabSistema>('muros');
  const [vistaDesglose, setVistaDesglose] = useState<VistaDesglose>('frentes');

  const {
    frentesTrabajo,
    nomenclaturaMuros,
    nomenclaturaPilas,
    tipologiasPilas,
    nomenclaturaVigas,
    tipologiasVigas,
    nomenclaturaLosas,
    proyecto
  } = MASTER_OLED_DATABASE;

  const activeMuros = useMemo(
    () => masterSyncResult?.wallOverrides ?? nomenclaturaMuros,
    [masterSyncResult?.wallOverrides, nomenclaturaMuros]
  );

  // 1. Filtrado de muros
  const murosFiltrados = useMemo(() => {
    return activeMuros.filter((muro: WallTypologyItem) => {
      const coincideFrente = frenteSeleccionado === 'todos' || muro.frente === frenteSeleccionado;
      const coincideTexto =
        filtroTexto.trim() === '' ||
        muro.codigo.toLowerCase().includes(filtroTexto.toLowerCase()) ||
        muro.descripcion.toLowerCase().includes(filtroTexto.toLowerCase()) ||
        muro.ejesUbicacion.toLowerCase().includes(filtroTexto.toLowerCase()) ||
        muro.tipoRefuerzo.toLowerCase().includes(filtroTexto.toLowerCase());
      return coincideFrente && coincideTexto;
    });
  }, [activeMuros, frenteSeleccionado, filtroTexto]);

  // 2. Filtrado de pilas (40 pilas)
  const pilasFiltradas = useMemo(() => {
    return (nomenclaturaPilas || []).filter((pila: PileNomenclatureItem) => {
      const coincideFrente = frenteSeleccionado === 'todos' || pila.frente === frenteSeleccionado;
      const coincideTexto =
        filtroTexto.trim() === '' ||
        pila.codigo.toLowerCase().includes(filtroTexto.toLowerCase()) ||
        pila.eje.toLowerCase().includes(filtroTexto.toLowerCase()) ||
        pila.geometriaTipo.toLowerCase().includes(filtroTexto.toLowerCase()) ||
        pila.refuerzoLongitudinal.toLowerCase().includes(filtroTexto.toLowerCase()) ||
        pila.observaciones.toLowerCase().includes(filtroTexto.toLowerCase());
      return coincideFrente && coincideTexto;
    });
  }, [nomenclaturaPilas, frenteSeleccionado, filtroTexto]);

  // Totales de Pilas
  const totalPilasConcreto = useMemo(() => {
    return pilasFiltradas.reduce((acc, p) => acc + p.concretoM3, 0);
  }, [pilasFiltradas]);
  const totalPilasAcero = useMemo(() => {
    return pilasFiltradas.reduce((acc, p) => acc + p.aceroKg, 0);
  }, [pilasFiltradas]);

  // 3. Filtrado de vigas VF
  const vigasFiltradas = useMemo(() => {
    return (nomenclaturaVigas || []).filter((viga: BeamNomenclatureItem) => {
      const coincideFrente = frenteSeleccionado === 'todos' || viga.frente === frenteSeleccionado;
      const coincideTexto =
        filtroTexto.trim() === '' ||
        viga.codigo.toLowerCase().includes(filtroTexto.toLowerCase()) ||
        viga.eje.toLowerCase().includes(filtroTexto.toLowerCase()) ||
        viga.tipo.toLowerCase().includes(filtroTexto.toLowerCase()) ||
        viga.aceroLongitudinal.toLowerCase().includes(filtroTexto.toLowerCase()) ||
        viga.destinoEstructural.toLowerCase().includes(filtroTexto.toLowerCase());
      return coincideFrente && coincideTexto;
    });
  }, [nomenclaturaVigas, frenteSeleccionado, filtroTexto]);

  // Totales de Vigas
  const totalVigasConcreto = useMemo(() => {
    return vigasFiltradas.reduce((acc, v) => acc + v.concretoM3, 0);
  }, [vigasFiltradas]);
  const totalVigasAcero = useMemo(() => {
    return vigasFiltradas.reduce((acc, v) => acc + v.aceroKg, 0);
  }, [vigasFiltradas]);

  // 4. Filtrado de losas (20 niveles)
  const losasFiltradas = useMemo(() => {
    return (nomenclaturaLosas || []).filter((losa: SlabNomenclatureItem) => {
      const coincideTexto =
        filtroTexto.trim() === '' ||
        losa.codigo.toLowerCase().includes(filtroTexto.toLowerCase()) ||
        losa.nombre.toLowerCase().includes(filtroTexto.toLowerCase()) ||
        losa.tipo.toLowerCase().includes(filtroTexto.toLowerCase()) ||
        losa.mallaSuperior.toLowerCase().includes(filtroTexto.toLowerCase()) ||
        losa.mallaInferior.toLowerCase().includes(filtroTexto.toLowerCase()) ||
        losa.detallesRefuerzo.toLowerCase().includes(filtroTexto.toLowerCase());
      return coincideTexto;
    });
  }, [nomenclaturaLosas, filtroTexto]);

  // Consolidado por frentes para Pilas
  const pilasConsolidadoFrentes = useMemo(() => {
    const frentes = ['Frente 1', 'Frente 2', 'Frente 3', 'Frente 4'] as const;
    return frentes.map((fr) => {
      const items = (nomenclaturaPilas || []).filter((p) => p.frente === fr);
      const cM3 = items.reduce((a, b) => a + b.concretoM3, 0);
      const aKg = items.reduce((a, b) => a + b.aceroKg, 0);
      return {
        frente: fr,
        cantidad: items.length,
        concretoM3: cM3,
        aceroKg: aKg,
        tenor: cM3 > 0 ? aKg / cM3 : 0,
        pilas: items.map((p) => p.codigo).join(', ')
      };
    });
  }, [nomenclaturaPilas]);

  // Consolidado por frentes para Vigas
  const vigasConsolidadoFrentes = useMemo(() => {
    const frentes = ['Frente 1', 'Frente 2', 'Frente 3', 'Frente 4'] as const;
    return frentes.map((fr) => {
      const items = (nomenclaturaVigas || []).filter((v) => v.frente === fr);
      const cM3 = items.reduce((a, b) => a + b.concretoM3, 0);
      const aKg = items.reduce((a, b) => a + b.aceroKg, 0);
      return {
        frente: fr,
        cantidad: items.length,
        concretoM3: cM3,
        aceroKg: aKg,
        tenor: cM3 > 0 ? aKg / cM3 : 0,
        vigasPrincipales: items.filter((v) => v.tipo === 'Viga Principal de Carga/Foso').map((v) => v.codigo).join(', '),
        totalVigasList: items.map((v) => v.codigo).join(', ')
      };
    });
  }, [nomenclaturaVigas]);

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Banner de Módulo */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-900/90 to-blue-950/40 p-5 rounded-2xl border border-slate-800 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-cyan-400 text-xs font-mono uppercase tracking-wider mb-1">
              <Layers className="w-4 h-4" />
              MÓDULO 1 · CONTROL LOGÍSTICO Y ESTRUCTURAL
            </div>
            <h2 className="text-xl font-bold text-white tracking-tight">
              Sectorización Operativa y Matrices de Nomenclatura Estructural
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Frentes de Trabajo (1 al 4) · Muros (15 Tipologías) · Pilas Profundas (40 un) · Vigas VF (VF-J a VF-33) · Losas (20 Niveles)
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
            <span className="bg-slate-800/80 border border-slate-700 px-3 py-1.5 rounded-lg text-slate-300 tabular-nums">
              Área Bruta: <strong className="text-cyan-400">{proyecto.areaBrutaTotalM2.toLocaleString('es-CO')} m²</strong>
            </span>
            <span className="bg-slate-800/80 border border-slate-700 px-3 py-1.5 rounded-lg text-slate-300 tabular-nums">
              Losa Neta/Nivel: <strong className="text-emerald-400">{proyecto.areaNetaLosaTipoM2.toFixed(2)} m²</strong>
            </span>
            <span className="bg-slate-800/80 border border-slate-700 px-3 py-1.5 rounded-lg text-slate-300">
              Pilas: <strong className="text-cyan-400">40 un (22m)</strong>
            </span>
            <button
              onClick={() => openOledSheet('sectorizacion', '', '2.1 Sectorización y Nomenclatura')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-950/80 hover:bg-cyan-900 border border-cyan-700/70 text-cyan-300 font-semibold transition cursor-pointer"
              title="Abrir Hoja OLED completa con Frentes y Muros M1-M15"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Hipervínculo OLED · Hoja 2</span>
            </button>
            <button
              onClick={() => downloadEntrega2NumeralHtml('2.1', { masterSyncResult })}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-700/70 text-emerald-300 font-semibold transition cursor-pointer font-sans"
              title="Descargar Numeral 2.1 en un único archivo HTML portátil 100% offline"
            >
              <FileCode2 className="w-3.5 h-3.5" />
              <span>Descargar 2.1 (.html)</span>
            </button>
          </div>
        </div>
      </div>

      {/* 1. DELIMITACIÓN DE LOS 4 FRENTES DE TRABAJO */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <MapPin className="w-4 h-4 text-cyan-400" />
            1. Delimitación de Frentes de Trabajo y Distribución de Áreas
          </h3>
          <span className="text-[11px] text-slate-400 font-mono">
            Haz clic en un frente para filtrar todas las matrices de abajo
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {frentesTrabajo.map((frente, idx) => {
            const esSeleccionado = frenteSeleccionado === frente.frente;
            const colorBorder = esSeleccionado
              ? 'border-cyan-400 ring-2 ring-cyan-500/40 bg-slate-900'
              : idx === 0 ? 'border-cyan-500/40 hover:border-cyan-400' :
                idx === 1 ? 'border-blue-500/40 hover:border-blue-400' :
                idx === 2 ? 'border-amber-500/40 hover:border-amber-400' :
                            'border-emerald-500/40 hover:border-emerald-400';
            const colorBadge = idx === 0 ? 'bg-cyan-950 text-cyan-400 border-cyan-800' :
                               idx === 1 ? 'bg-blue-950 text-blue-400 border-blue-800' :
                               idx === 2 ? 'bg-amber-950 text-amber-400 border-amber-800' :
                                           'bg-emerald-950 text-emerald-400 border-emerald-800';

            return (
              <div
                key={frente.frente}
                onClick={() => setFrenteSeleccionado(frenteSeleccionado === frente.frente ? 'todos' : frente.frente)}
                className={`bg-slate-900/80 border ${colorBorder} p-4 rounded-xl shadow-lg cursor-pointer transition transform hover:-translate-y-0.5`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded border ${colorBadge}`}>
                    {frente.frente}
                  </span>
                  <span className="text-[11px] text-slate-400 font-mono">{frente.ejes}</span>
                </div>

                <h4 className="text-sm font-bold text-white mb-2">{frente.descripcion}</h4>

                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between text-slate-300">
                    <span className="text-slate-400">Área Bruta:</span>
                    <span className="font-mono font-semibold">{frente.areaBrutaM2.toFixed(2)} m²</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span className="text-slate-400">Vacío Buitrones:</span>
                    <span className="font-mono text-rose-400 font-semibold">{frente.vacioBuitronesM2.toFixed(2)} m²</span>
                  </div>
                  <div className="flex justify-between text-slate-300 border-t border-slate-800 pt-1">
                    <span className="text-slate-300 font-medium">Área Neta Losa:</span>
                    <span className="font-mono text-emerald-400 font-bold">{frente.areaNetaLosaM2.toFixed(2)} m²</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span className="text-slate-400">Muros / Nivel:</span>
                    <span className="font-mono text-amber-400 font-semibold">{frente.murosPorNivel} muros</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span className="text-slate-400">Concreto Piso Tipo:</span>
                    <span className="font-mono text-cyan-300 font-semibold">{frente.volumenConcretoPisoM3.toFixed(2)} m³</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span className="text-slate-400">Acero Piso Tipo:</span>
                    <span className="font-mono text-cyan-300 font-semibold">{frente.aceroKgPiso.toLocaleString('es-CO')} kg</span>
                  </div>
                </div>

                <div className="mt-3 pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
                  <span>Paneles Malla D-106/84:</span>
                  <span className="font-mono text-white font-bold">{frente.panelesMalla} un</span>
                </div>
              </div>
            );
          })}
        </div>

        {frenteSeleccionado !== 'todos' && (
          <div className="flex items-center justify-between bg-cyan-950/40 border border-cyan-800/60 px-4 py-2 rounded-xl text-xs text-cyan-300">
            <span>
              Filtro activo por <strong>{frenteSeleccionado}</strong>. Todas las matrices están sincronizadas a este frente.
            </span>
            <button
              onClick={() => setFrenteSeleccionado('todos')}
              className="text-white hover:text-cyan-200 underline text-xs font-mono"
            >
              Restablecer a todos los frentes
            </button>
          </div>
        )}
      </div>

      {/* 2. CENTRO DE MATRICES DE NOMENCLATURA ESTRUCTURAL */}
      <div className="space-y-4 pt-2">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-3">
          <div>
            <h3 className="text-base font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Building2 className="w-5 h-5 text-cyan-400" />
              2. Centro de Matrices de Nomenclatura Estructural
            </h3>
            <p className="text-xs text-slate-400">
              Navegación completa por pestañas independientes sin omisión de filas ni recorte de datos
            </p>
          </div>

          {/* Buscador global y selector de frente */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-slate-400" />
              <input
                type="text"
                placeholder="Buscar por código, eje, dimensión, acero o f'c..."
                value={filtroTexto}
                onChange={(e) => setFiltroTexto(e.target.value)}
                className="bg-slate-900 border border-slate-700 pl-8 pr-3 py-1.5 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 w-72"
              />
            </div>

            <select
              value={frenteSeleccionado}
              onChange={(e) => setFrenteSeleccionado(e.target.value)}
              className="bg-slate-900 border border-slate-700 px-3 py-1.5 rounded-lg text-xs text-white focus:outline-none focus:border-cyan-500 font-mono"
            >
              <option value="todos">Todos los Frentes</option>
              <option value="Frente 1">Frente 1 (Ejes 1-9)</option>
              <option value="Frente 2">Frente 2 (Ejes 10-17)</option>
              <option value="Frente 3">Frente 3 (Ejes 18-25)</option>
              <option value="Frente 4">Frente 4 (Ejes 26-34)</option>
            </select>
          </div>
        </div>

        {/* Tarjeta Oficial de Subestructura: Talones, Anclajes y Anillo Perimetral */}
        <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-3">
            <span className="p-2 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/25">
              <ShieldCheck className="w-4 h-4" />
            </span>
            <div>
              <div className="font-bold text-white flex flex-wrap items-center gap-2">
                <span>Talones, Anclajes y Anillo Perimetral (CANTIDADES__31ccc25d)</span>
                <span className="text-[10px] bg-slate-800 text-amber-300 font-mono px-2 py-0.5 rounded border border-slate-700">
                  Subestructura · 28 MPa
                </span>
              </div>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Talones de confinamiento, dovelas de arranque de muros M1-M15 empotradas en vigas VF y anillo de reacción perimetral previos al contrapiso.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] tabular-nums">
            <span className="text-emerald-400 bg-emerald-950/60 px-2.5 py-1 rounded border border-emerald-800/40">
              47.12 m³ Concreto
            </span>
            <span className="text-cyan-300 bg-cyan-950/60 px-2.5 py-1 rounded border border-cyan-800/40">
              11,402.00 kg Acero
            </span>
            <span className="text-amber-300 bg-amber-950/60 px-2.5 py-1 rounded border border-amber-800/40">
              241.98 kg/m³
            </span>
          </div>
        </div>

        {/* PESTAÑAS PRINCIPALES DEL SISTEMA */}
        <div className="flex flex-wrap gap-2 border-b border-slate-800/80 pb-2">
          <button
            onClick={() => setPestañaSistema('muros')}
            className={`px-4 py-2 rounded-xl text-xs font-bold font-mono transition flex items-center gap-2 ${
              pestañaSistema === 'muros'
                ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg shadow-cyan-900/30 border border-cyan-400/30'
                : 'bg-slate-900/80 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            <Building2 className="w-4 h-4" />
            Muros y Pantallas ({nomenclaturaMuros.length} Tipologías)
          </button>

          <button
            onClick={() => setPestañaSistema('pilas')}
            className={`px-4 py-2 rounded-xl text-xs font-bold font-mono transition flex items-center gap-2 ${
              pestañaSistema === 'pilas'
                ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg shadow-cyan-900/30 border border-cyan-400/30'
                : 'bg-slate-900/80 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            <CircleDot className="w-4 h-4" />
            Pilas Profundas ({nomenclaturaPilas.length} Pilas · 22m)
          </button>

          <button
            onClick={() => setPestañaSistema('vigas')}
            className={`px-4 py-2 rounded-xl text-xs font-bold font-mono transition flex items-center gap-2 ${
              pestañaSistema === 'vigas'
                ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg shadow-cyan-900/30 border border-cyan-400/30'
                : 'bg-slate-900/80 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            <Box className="w-4 h-4" />
            Vigas de Cimentación VF ({nomenclaturaVigas.length - 1} Vigas + Cierre)
          </button>

          <button
            onClick={() => setPestañaSistema('losas')}
            className={`px-4 py-2 rounded-xl text-xs font-bold font-mono transition flex items-center gap-2 ${
              pestañaSistema === 'losas'
                ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg shadow-cyan-900/30 border border-cyan-400/30'
                : 'bg-slate-900/80 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            <Grid className="w-4 h-4" />
            Losas de Entrepiso y Cubierta ({nomenclaturaLosas.length} Niveles)
          </button>
        </div>

        {/* SUB-SELECTOR DE VISTAS (1, 2 Y 3) PARA PILAS Y VIGAS */}
        {(pestañaSistema === 'pilas' || pestañaSistema === 'vigas') && (
          <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900/60 p-2.5 rounded-xl border border-slate-800">
            <div className="flex items-center gap-2 text-xs text-slate-400 font-mono">
              <Sliders className="w-3.5 h-3.5 text-cyan-400" />
              <span>Nivel de Desglose Solicitado:</span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setVistaDesglose('individual')}
                className={`px-3 py-1 rounded-lg text-xs font-mono font-medium transition flex items-center gap-1.5 ${
                  vistaDesglose === 'individual'
                    ? 'bg-cyan-500 text-slate-950 font-bold shadow'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                <ListOrdered className="w-3.5 h-3.5" />
                1. Desglose Individual Completo
              </button>

              <button
                onClick={() => setVistaDesglose('tipologias')}
                className={`px-3 py-1 rounded-lg text-xs font-mono font-medium transition flex items-center gap-1.5 ${
                  vistaDesglose === 'tipologias'
                    ? 'bg-cyan-500 text-slate-950 font-bold shadow'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                <Box className="w-3.5 h-3.5" />
                2. Agrupadas por Tipologías
              </button>

              <button
                onClick={() => setVistaDesglose('frentes')}
                className={`px-3 py-1 rounded-lg text-xs font-mono font-medium transition flex items-center gap-1.5 ${
                  vistaDesglose === 'frentes'
                    ? 'bg-cyan-500 text-slate-950 font-bold shadow'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                <BarChart3 className="w-3.5 h-3.5" />
                3. Consolidado por Frentes
              </button>
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* CONTENIDO 1: MATRIZ DE MUROS Y PANTALLAS (M01 A M15)     */}
        {/* ======================================================== */}
        {pestañaSistema === 'muros' && (
          <div className="space-y-3">
            <div className="bg-slate-900/90 border border-slate-800 rounded-xl overflow-hidden shadow-xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-300">
                  <thead className="bg-slate-950 text-slate-400 uppercase font-mono text-[11px] border-b border-slate-800">
                    <tr>
                      <th className="p-3">Código</th>
                      <th className="p-3">Descripción Estructural</th>
                      <th className="p-3 text-right">Espesor (m)</th>
                      <th className="p-3 text-right">Longitud (m)</th>
                      <th className="p-3 text-right">Altura (m)</th>
                      <th className="p-3 text-center">Resistencia f'c</th>
                      <th className="p-3 text-center">Frente / Ejes</th>
                      <th className="p-3 text-right">Cant./Piso</th>
                      <th className="p-3 text-right">Total (19 Pisos)</th>
                      <th className="p-3">Refuerzo y Armado</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60 font-sans">
                    {murosFiltrados.map((muro: WallTypologyItem) => (
                      <tr key={muro.codigo} className="hover:bg-slate-800/40 transition">
                        <td className="p-3 font-mono font-bold text-cyan-400">
                          {muro.codigo}
                        </td>
                        <td className="p-3 font-semibold text-white">
                          {muro.descripcion}
                        </td>
                        <td className="p-3 text-right font-mono text-emerald-400">
                          {muro.espesorM.toFixed(2)} m
                        </td>
                        <td className="p-3 text-right font-mono text-slate-300">
                          {muro.longitudM.toFixed(2)} m
                        </td>
                        <td className="p-3 text-right font-mono text-slate-300">
                          {muro.alturaPisoM.toFixed(2)} m
                        </td>
                        <td className="p-3 text-center font-mono">
                          <span className="px-2 py-0.5 rounded bg-blue-950 text-blue-300 border border-blue-800/50 text-[10px]">
                            {muro.fcMPa}
                          </span>
                        </td>
                        <td className="p-3 text-center font-mono text-xs">
                          <span className="text-slate-400 block text-[10px]">{muro.frente}</span>
                          <span className="text-amber-300">{muro.ejesUbicacion}</span>
                        </td>
                        <td className="p-3 text-right font-mono font-semibold text-white">
                          {muro.cantidadPorNivel}
                        </td>
                        <td className="p-3 text-right font-mono font-bold text-cyan-300">
                          {muro.total19Niveles}
                        </td>
                        <td className="p-3 text-slate-300 font-mono text-[11px]">
                          {muro.tipoRefuerzo}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="p-3 bg-slate-950 border-t border-slate-800 flex flex-wrap justify-between items-center text-xs text-slate-400">
                <span>Mostrando {murosFiltrados.length} de 15 tipologías oficiales de muros portantes</span>
                <span className="font-mono text-emerald-400">Suma total por nivel: 64 muros portantes / nivel · 1,216 muros totales en torre</span>
              </div>
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* CONTENIDO 2: MATRIZ DE PILAS PROFUNDAS (40 PILAS A 22M)  */}
        {/* ======================================================== */}
        {pestañaSistema === 'pilas' && (
          <div className="space-y-4">
            {/* VISTA 1: DESGLOSE INDIVIDUAL DE LAS 40 PILAS */}
            {vistaDesglose === 'individual' && (
              <div className="bg-slate-900/90 border border-slate-800 rounded-xl overflow-hidden shadow-xl">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs text-slate-300">
                    <thead className="bg-slate-950 text-slate-400 uppercase font-mono text-[11px] border-b border-slate-800">
                      <tr>
                        <th className="p-3">Pila</th>
                        <th className="p-3">Eje y Frente</th>
                        <th className="p-3 text-right">Prof. (m)</th>
                        <th className="p-3 text-right">Ø Fuste (m)</th>
                        <th className="p-3">Geometría Base</th>
                        <th className="p-3 text-center">f'c</th>
                        <th className="p-3 text-right">Concreto (m³)</th>
                        <th className="p-3 text-right">Acero (kg)</th>
                        <th className="p-3">Refuerzo Longitudinal</th>
                        <th className="p-3">Refuerzo Transversal</th>
                        <th className="p-3">Observaciones Técnicas</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60 font-sans">
                      {pilasFiltradas.map((pila: PileNomenclatureItem) => (
                        <tr key={pila.codigo} className="hover:bg-slate-800/40 transition">
                          <td className="p-3 font-mono font-bold text-cyan-400">
                            {pila.codigo}
                          </td>
                          <td className="p-3 font-mono text-xs">
                            <span className="text-white font-semibold">{pila.eje}</span>
                            <span className="text-slate-400 block text-[10px]">{pila.frente}</span>
                          </td>
                          <td className="p-3 text-right font-mono text-slate-300">
                            {pila.profundidadM.toFixed(2)} m
                          </td>
                          <td className="p-3 text-right font-mono text-slate-300">
                            Ø {pila.diametroFusteM.toFixed(2)} m
                          </td>
                          <td className="p-3">
                            <span className={`px-2 py-0.5 rounded text-[11px] font-mono border ${
                              pila.geometriaTipo.includes('Ø2.60m') ? 'bg-cyan-950 text-cyan-300 border-cyan-800' :
                              pila.geometriaTipo.includes('Ø2.20m') ? 'bg-blue-950 text-blue-300 border-blue-800' :
                              pila.geometriaTipo.includes('Ø1.80m') ? 'bg-amber-950 text-amber-300 border-amber-800' :
                              pila.geometriaTipo.includes('Cilíndrico') ? 'bg-rose-950 text-rose-300 border-rose-800' :
                              'bg-emerald-950 text-emerald-300 border-emerald-800'
                            }`}>
                              {pila.geometriaTipo}
                            </span>
                          </td>
                          <td className="p-3 text-center font-mono">
                            <span className="px-2 py-0.5 rounded bg-blue-950 text-blue-300 border border-blue-800/50 text-[10px]">
                              {pila.fcMPa}
                            </span>
                          </td>
                          <td className="p-3 text-right font-mono font-semibold text-emerald-400">
                            {pila.concretoM3.toFixed(2)} m³
                          </td>
                          <td className="p-3 text-right font-mono font-bold text-cyan-300">
                            {pila.aceroKg.toLocaleString('es-CO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} kg
                          </td>
                          <td className="p-3 font-mono text-slate-300 text-[11px]">
                            {pila.refuerzoLongitudinal}
                          </td>
                          <td className="p-3 font-mono text-slate-400 text-[11px]">
                            {pila.refuerzoTransversal}
                          </td>
                          <td className="p-3 text-slate-400 text-[11px] max-w-xs truncate">
                            {pila.observaciones}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="p-3 bg-slate-950 border-t border-slate-800 flex flex-wrap justify-between items-center text-xs text-slate-400 font-mono">
                  <span>Mostrando {pilasFiltradas.length} de 40 Pilas Profundas oficiales</span>
                  <div className="flex gap-4">
                    <span>Total Concreto Filtrado: <strong className="text-emerald-400">{totalPilasConcreto.toFixed(2)} m³</strong></span>
                    <span>Total Acero Filtrado: <strong className="text-cyan-400">{totalPilasAcero.toLocaleString('es-CO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} kg</strong></span>
                  </div>
                </div>
              </div>
            )}

            {/* VISTA 2: AGRUPACIÓN POR TIPOLOGÍAS Y RANGOS */}
            {vistaDesglose === 'tipologias' && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {tipologiasPilas.map((tip) => (
                    <div key={tip.tipologia} className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-lg hover:border-slate-700 transition">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800">
                          {tip.cantidad} Pilas
                        </span>
                        <span className="text-[11px] font-mono text-slate-400">{tip.rangoEjes}</span>
                      </div>

                      <h4 className="text-sm font-bold text-white mb-1">{tip.tipologia}</h4>
                      <p className="text-xs text-slate-400 mb-3">{tip.descripcion}</p>

                      <div className="space-y-1.5 text-xs bg-slate-950/60 p-3 rounded-lg border border-slate-800/80 font-mono">
                        <div className="flex justify-between text-slate-300">
                          <span className="text-slate-400">Ø Fuste / Ø Base:</span>
                          <span className="text-white font-bold">{tip.diametroFuste} / {tip.diametroBase}</span>
                        </div>
                        <div className="flex justify-between text-slate-300">
                          <span className="text-slate-400">Concreto Grupo:</span>
                          <span className="text-emerald-400 font-bold">{tip.concretoTotalM3.toFixed(2)} m³</span>
                        </div>
                        <div className="flex justify-between text-slate-300">
                          <span className="text-slate-400">Acero Refuerzo:</span>
                          <span className="text-cyan-400 font-bold">{tip.aceroTotalKg.toLocaleString('es-CO', { minimumFractionDigits: 2 })} kg</span>
                        </div>
                        <div className="flex justify-between text-slate-300 border-t border-slate-800 pt-1">
                          <span className="text-slate-400">Tenor del Grupo:</span>
                          <span className="text-amber-400 font-bold">{(tip.aceroTotalKg / tip.concretoTotalM3).toFixed(2)} kg/m³</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-xl flex flex-wrap justify-between items-center gap-3 text-xs text-slate-300 font-mono tabular-nums">
                  <span>Total Tipologías: <strong>5 Grupos (39 Campanas + 1 Cilíndrica)</strong></span>
                  <span className="text-emerald-400 font-bold">
                    Concreto Total: {tipologiasPilas.reduce((s, t) => s + t.concretoTotalM3, 0).toFixed(2)} m³
                  </span>
                  <span className="text-cyan-400 font-bold">
                    Acero Total: {tipologiasPilas.reduce((s, t) => s + t.aceroTotalKg, 0).toLocaleString('es-CO', { minimumFractionDigits: 2 })} kg
                  </span>
                  <button
                    onClick={() => openOledSheet('cimentacion', 'P-', '2.1 Pilas Profundas (40 un)')}
                    className="flex items-center gap-1 px-2.5 py-1 rounded bg-cyan-950 text-cyan-300 border border-cyan-800 hover:bg-cyan-900 cursor-pointer"
                  >
                    <ExternalLink className="w-3 h-3" />
                    <span>Ver 40 Pilas en OLED</span>
                  </button>
                </div>
              </div>
            )}

            {/* VISTA 3: CONSOLIDADO POR FRENTES DE TRABAJO */}
            {vistaDesglose === 'frentes' && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {pilasConsolidadoFrentes.map((cfr) => (
                    <div key={cfr.frente} className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-blue-950 text-blue-300 border border-blue-800">
                          {cfr.frente}
                        </span>
                        <span className="text-xs font-mono text-cyan-400 font-bold">{cfr.cantidad} Pilas</span>
                      </div>

                      <div className="space-y-2 text-xs font-mono mt-3">
                        <div className="flex justify-between text-slate-300">
                          <span className="text-slate-400">Concreto Frente:</span>
                          <span className="text-emerald-400 font-bold">{cfr.concretoM3.toFixed(2)} m³</span>
                        </div>
                        <div className="flex justify-between text-slate-300">
                          <span className="text-slate-400">Acero Frente:</span>
                          <span className="text-cyan-400 font-bold">{cfr.aceroKg.toLocaleString('es-CO', { minimumFractionDigits: 2 })} kg</span>
                        </div>
                        <div className="flex justify-between text-slate-300 border-t border-slate-800 pt-1">
                          <span className="text-slate-400">Tenor:</span>
                          <span className="text-amber-400 font-bold">{cfr.tenor.toFixed(2)} kg/m³</span>
                        </div>
                      </div>

                      <div className="mt-3 pt-2 border-t border-slate-800 text-[10px] text-slate-400 font-mono">
                        <span className="block text-slate-500 mb-0.5">Pilas asignadas:</span>
                        <span className="text-slate-300">{cfr.pilas}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl text-center text-xs text-slate-400 font-mono">
                  Consolidado exacto de las 40 pilas profundas: 10 pilas por frente en 4 frentes operativos (Ejes 1 al 34) · Meta de excavación y vaciado: 2 pilas/día
                </div>
              </div>
            )}
          </div>
        )}

        {/* ======================================================== */}
        {/* CONTENIDO 3: MATRIZ DE VIGAS DE CIMENTACIÓN VF           */}
        {/* ======================================================== */}
        {pestañaSistema === 'vigas' && (
          <div className="space-y-4">
            {/* VISTA 1: DESGLOSE INDIVIDUAL DE VIGAS */}
            {vistaDesglose === 'individual' && (
              <div className="bg-slate-900/90 border border-slate-800 rounded-xl overflow-hidden shadow-xl">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs text-slate-300">
                    <thead className="bg-slate-950 text-slate-400 uppercase font-mono text-[11px] border-b border-slate-800">
                      <tr>
                        <th className="p-3">Código</th>
                        <th className="p-3">Tipo de Viga</th>
                        <th className="p-3">Eje de Amarre</th>
                        <th className="p-3 text-center">Frente</th>
                        <th className="p-3 text-right">Sección (m)</th>
                        <th className="p-3 text-right">Longitud (m)</th>
                        <th className="p-3 text-center">f'c</th>
                        <th className="p-3 text-right">Concreto (m³)</th>
                        <th className="p-3 text-right">Acero (kg)</th>
                        <th className="p-3">Refuerzo Longitudinal</th>
                        <th className="p-3">Estribado</th>
                        <th className="p-3">Destino Estructural</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60 font-sans">
                      {vigasFiltradas.map((viga: BeamNomenclatureItem) => {
                        const esPesada = viga.codigo === 'VF-J' || viga.codigo === 'VF-G' || viga.codigo === 'VF-A';
                        const esComp = viga.codigo === 'VF-COMP-RED' || viga.codigo === 'VF-TOTAL-COMP';

                        return (
                          <tr
                            key={viga.codigo}
                            className={`hover:bg-slate-800/40 transition ${
                              esComp ? 'bg-slate-950/80 font-bold border-t-2 border-slate-700' : ''
                            }`}
                          >
                            <td className="p-3 font-mono font-bold text-cyan-400">
                              {viga.codigo}
                            </td>
                            <td className="p-3">
                              <span className={`px-2 py-0.5 rounded text-[10px] font-mono border ${
                                viga.tipo.includes('Principal') ? 'bg-amber-950 text-amber-300 border-amber-800' :
                                viga.tipo.includes('Transversal') ? 'bg-blue-950 text-blue-300 border-blue-800' :
                                'bg-slate-800 text-slate-300 border-slate-700'
                              }`}>
                                {viga.tipo}
                              </span>
                            </td>
                            <td className="p-3 font-mono text-white text-xs font-semibold">
                              {viga.eje}
                            </td>
                            <td className="p-3 text-center font-mono text-[11px] text-slate-400">
                              {viga.frente}
                            </td>
                            <td className="p-3 text-right font-mono text-emerald-400 font-semibold">
                              {viga.anchoM.toFixed(2)} × {viga.peralteM.toFixed(2)} m
                            </td>
                            <td className="p-3 text-right font-mono text-slate-300">
                              {viga.longitudM.toFixed(2)} m
                            </td>
                            <td className="p-3 text-center font-mono">
                              <span className="px-2 py-0.5 rounded bg-blue-950 text-blue-300 border border-blue-800/50 text-[10px]">
                                {viga.fcMPa}
                              </span>
                            </td>
                            <td className="p-3 text-right font-mono text-emerald-400 font-bold">
                              {viga.concretoM3.toFixed(3)} m³
                            </td>
                            <td className="p-3 text-right font-mono text-cyan-300 font-bold">
                              {viga.aceroKg.toLocaleString('es-CO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} kg
                            </td>
                            <td className="p-3 font-mono text-[11px] text-slate-200">
                              <span className={esPesada ? 'text-amber-300 font-bold' : ''}>
                                {viga.aceroLongitudinal}
                              </span>
                            </td>
                            <td className="p-3 font-mono text-[11px] text-slate-400">
                              {viga.estribado}
                            </td>
                            <td className="p-3 text-[11px] text-slate-400 max-w-xs truncate">
                              {viga.destinoEstructural}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                <div className="p-3 bg-slate-950 border-t border-slate-800 flex flex-wrap justify-between items-center text-xs text-slate-400 font-mono">
                  <span>Mostrando {vigasFiltradas.length} elementos de vigas de cimentación VF</span>
                  <div className="flex gap-4">
                    <span>Total Concreto: <strong className="text-emerald-400">{totalVigasConcreto.toFixed(3)} m³</strong></span>
                    <span>Total Acero: <strong className="text-cyan-400">{totalVigasAcero.toLocaleString('es-CO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} kg</strong></span>
                  </div>
                </div>
              </div>
            )}

            {/* VISTA 2: AGRUPADAS POR TIPOLOGÍAS DE VIGAS */}
            {vistaDesglose === 'tipologias' && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {tipologiasVigas.map((tv) => (
                    <div key={tv.tipologia} className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-lg hover:border-slate-700 transition">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-800">
                          {tv.cantidadVigas} Vigas
                        </span>
                        <span className="text-xs font-mono text-cyan-400 font-bold">{tv.seccion}</span>
                      </div>

                      <h4 className="text-sm font-bold text-white mb-1">{tv.tipologia}</h4>
                      <p className="text-xs text-slate-400 mb-3">{tv.funcionPrincipal}</p>

                      <div className="space-y-1.5 text-xs bg-slate-950/60 p-3 rounded-lg border border-slate-800/80 font-mono">
                        <div className="flex justify-between text-slate-300">
                          <span className="text-slate-400">Longitud Acumulada:</span>
                          <span className="text-white font-bold">{tv.longitudTotalM.toFixed(2)} m</span>
                        </div>
                        <div className="flex justify-between text-slate-300">
                          <span className="text-slate-400">Concreto Total:</span>
                          <span className="text-emerald-400 font-bold">{tv.concretoTotalM3.toFixed(3)} m³</span>
                        </div>
                        <div className="flex justify-between text-slate-300">
                          <span className="text-slate-400">Acero Total:</span>
                          <span className="text-cyan-400 font-bold">{tv.aceroTotalKg.toLocaleString('es-CO', { minimumFractionDigits: 2 })} kg</span>
                        </div>
                        <div className="flex justify-between text-slate-300 border-t border-slate-800 pt-1">
                          <span className="text-slate-400">Acero Principal:</span>
                          <span className="text-amber-300 font-semibold">{tv.aceroPrincipal}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-xl flex flex-wrap justify-between items-center gap-3 text-xs text-slate-300 font-mono tabular-nums">
                  <span>Total Vigas de Cimentación: <strong>VF-J a VF-33</strong></span>
                  <span className="text-emerald-400 font-bold">
                    Concreto Total: {tipologiasVigas.reduce((s, t) => s + t.concretoTotalM3, 0).toFixed(2)} m³
                  </span>
                  <span className="text-cyan-400 font-bold">
                    Acero Total: {tipologiasVigas.reduce((s, t) => s + t.aceroTotalKg, 0).toLocaleString('es-CO', { minimumFractionDigits: 2 })} kg
                  </span>
                  <button
                    onClick={() => openOledSheet('cimentacion', 'VF-', '2.1 Vigas VF-J a VF-33')}
                    className="flex items-center gap-1 px-2.5 py-1 rounded bg-amber-950 text-amber-300 border border-amber-800 hover:bg-amber-900 cursor-pointer"
                  >
                    <ExternalLink className="w-3 h-3" />
                    <span>Ver Despiece VF en OLED</span>
                  </button>
                </div>
              </div>
            )}

            {/* VISTA 3: CONSOLIDADO POR FRENTES PARA VIGAS */}
            {vistaDesglose === 'frentes' && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {vigasConsolidadoFrentes.map((cvf) => (
                    <div key={cvf.frente} className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-blue-950 text-blue-300 border border-blue-800">
                          {cvf.frente}
                        </span>
                        <span className="text-xs font-mono text-cyan-400 font-bold">{cvf.cantidad} Vigas</span>
                      </div>

                      <div className="space-y-2 text-xs font-mono mt-3">
                        <div className="flex justify-between text-slate-300">
                          <span className="text-slate-400">Concreto Frente:</span>
                          <span className="text-emerald-400 font-bold">{cvf.concretoM3.toFixed(2)} m³</span>
                        </div>
                        <div className="flex justify-between text-slate-300">
                          <span className="text-slate-400">Acero Frente:</span>
                          <span className="text-cyan-400 font-bold">{cvf.aceroKg.toLocaleString('es-CO', { minimumFractionDigits: 2 })} kg</span>
                        </div>
                        <div className="flex justify-between text-slate-300 border-t border-slate-800 pt-1">
                          <span className="text-slate-400">Tenor:</span>
                          <span className="text-amber-400 font-bold">{cvf.tenor.toFixed(2)} kg/m³</span>
                        </div>
                      </div>

                      <div className="mt-3 pt-2 border-t border-slate-800 text-[10px] text-slate-400 font-mono">
                        <span className="block text-slate-500 mb-0.5">Vigas Principales:</span>
                        <span className="text-amber-300">{cvf.vigasPrincipales || 'Secundarias de amarre'}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl text-center text-xs text-slate-400 font-mono">
                  Amarre ortogonal y confinamiento de las 40 pilas profundas · Vaciado en Semanas 3 y 4 con ritmo de 120 m³/día
                </div>
              </div>
            )}
          </div>
        )}

        {/* ======================================================== */}
        {/* CONTENIDO 4: MATRIZ DE LOSAS (20 NIVELES: N1 A CUBIERTA) */}
        {/* ======================================================== */}
        {pestañaSistema === 'losas' && (
          <div className="space-y-4">
            {/* Visualizador de Niveles en Cuadrícula Compacta */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4">
              <div className="text-xs font-mono uppercase text-slate-400 mb-2 font-bold flex flex-wrap items-center justify-between gap-2">
                <span>Esquema de Vaciado por Niveles (19 Entrepisos + 1 Cubierta)</span>
                <div className="flex items-center gap-3">
                  <span className="text-emerald-400 tabular-nums">
                    Área Neta Losas: {nomenclaturaLosas.reduce((s, l) => s + l.areaNetaM2, 0).toLocaleString('es-CO')} m² · Concreto: {nomenclaturaLosas.reduce((s, l) => s + l.concretoM3, 0).toFixed(2)} m³
                  </span>
                  <button
                    onClick={() => openOledSheet('despieces_mallas', '', '2.1 Losas P-01 a P-20')}
                    className="flex items-center gap-1 px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800 hover:bg-cyan-900 text-[11px] cursor-pointer"
                  >
                    <ExternalLink className="w-3 h-3" />
                    <span>Hoja 5 OLED</span>
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-10 gap-2">
                {nomenclaturaLosas.map((losa) => {
                  const esCubierta = losa.nivel === 20;
                  const esNivel1 = losa.nivel === 1;
                  const estaActivoEn3D = active3DLevel === losa.codigo;

                  return (
                    <div
                      key={losa.codigo}
                      onClick={() => {
                        setActive3DLevel(losa.codigo);
                        setIs3DModalOpen(true);
                      }}
                      className={`p-2 rounded-lg border text-center transition cursor-pointer transform hover:scale-105 active:scale-95 ${
                        estaActivoEn3D
                          ? 'border-amber-400 bg-amber-950/50 text-amber-200 ring-2 ring-amber-400/80 shadow-lg shadow-amber-500/20'
                          : esCubierta
                          ? 'border-amber-500/60 bg-amber-950/20 text-amber-300 hover:border-amber-400'
                          : esNivel1
                          ? 'border-cyan-500/60 bg-cyan-950/20 text-cyan-300 hover:border-cyan-400'
                          : 'border-slate-800 bg-slate-950/60 text-slate-300 hover:border-slate-600'
                      }`}
                      title={`Clic para ver Nivel ${losa.nivel} (${losa.codigo}) en el Visor 3D`}
                    >
                      <div className="text-[10px] uppercase font-mono text-slate-400 flex items-center justify-center gap-1">
                        <span>{esCubierta ? 'Cubierta' : `Nivel ${losa.nivel}`}</span>
                      </div>
                      <div className="font-bold font-mono text-xs text-white">
                        {losa.areaNetaM2.toFixed(0)} m²
                      </div>
                      <div className="text-[9px] text-slate-400 mt-0.5 font-mono">
                        e={losa.espesorM.toFixed(2)}m
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Tabla Detallada Fila por Fila de los 20 Niveles */}
            <div className="bg-slate-900/90 border border-slate-800 rounded-xl overflow-hidden shadow-xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-300">
                  <thead className="bg-slate-950 text-slate-400 uppercase font-mono text-[11px] border-b border-slate-800">
                    <tr>
                      <th className="p-3">Nivel</th>
                      <th className="p-3">Denominación</th>
                      <th className="p-3">Tipología</th>
                      <th className="p-3 text-right">Espesor (m)</th>
                      <th className="p-3 text-right">Área Bruta (m²)</th>
                      <th className="p-3 text-right">Buitrones (m²)</th>
                      <th className="p-3 text-right">Área Neta (m²)</th>
                      <th className="p-3 text-center">f'c Placa</th>
                      <th className="p-3 text-center">f'c Nudos</th>
                      <th className="p-3">Malla Superior</th>
                      <th className="p-3">Malla Inferior</th>
                      <th className="p-3 text-right">Concreto (m³)</th>
                      <th className="p-3 text-right">Acero (kg)</th>
                      <th className="p-3 text-center">Paneles</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60 font-sans">
                    {losasFiltradas.map((losa: SlabNomenclatureItem) => {
                      const estaActivo = active3DLevel === losa.codigo;
                      return (
                      <tr 
                        key={losa.codigo} 
                        onClick={() => {
                          setActive3DLevel(losa.codigo);
                          setIs3DModalOpen(true);
                        }}
                        className={`cursor-pointer transition ${
                          estaActivo
                            ? 'bg-amber-500/15 ring-1 ring-inset ring-amber-400/50'
                            : 'hover:bg-slate-800/60'
                        }`}
                        title={`Clic para inspeccionar Nivel ${losa.nivel} (${losa.codigo}) en el Visor 3D`}
                      >
                        <td className="p-3 font-mono font-bold text-cyan-400">
                          <span>{losa.codigo}</span>
                        </td>
                        <td className="p-3 font-semibold text-white">
                          {losa.nombre}
                        </td>
                        <td className="p-3">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-mono border ${
                            losa.tipo === 'Contrapiso' ? 'bg-cyan-950 text-cyan-300 border-cyan-800' :
                            losa.tipo === 'Losa de Cubierta Técnica' ? 'bg-amber-950 text-amber-300 border-amber-800' :
                            'bg-blue-950 text-blue-300 border-blue-800'
                          }`}>
                            {losa.tipo}
                          </span>
                        </td>
                        <td className="p-3 text-right font-mono text-emerald-400 font-semibold">
                          {losa.espesorM.toFixed(2)} m
                        </td>
                        <td className="p-3 text-right font-mono text-slate-300">
                          {losa.areaBrutaM2.toFixed(2)} m²
                        </td>
                        <td className="p-3 text-right font-mono text-rose-400">
                          {losa.vacioBuitronesM2.toFixed(2)} m²
                        </td>
                        <td className="p-3 text-right font-mono text-emerald-400 font-bold">
                          {losa.areaNetaM2.toFixed(2)} m²
                        </td>
                        <td className="p-3 text-center font-mono">
                          <span className="px-2 py-0.5 rounded bg-blue-950 text-blue-300 border border-blue-800/50 text-[10px]">
                            {losa.fcLosaMPa}
                          </span>
                        </td>
                        <td className="p-3 text-center font-mono">
                          <span className="px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-800/50 text-[10px]">
                            {losa.fcNudosMPa}
                          </span>
                        </td>
                        <td className="p-3 font-mono text-[11px] text-slate-300">
                          {losa.mallaSuperior}
                        </td>
                        <td className="p-3 font-mono text-[11px] text-slate-400">
                          {losa.mallaInferior}
                        </td>
                        <td className="p-3 text-right font-mono text-emerald-400 font-bold">
                          {losa.concretoM3.toFixed(2)} m³
                        </td>
                        <td className="p-3 text-right font-mono text-cyan-300 font-bold">
                          {losa.aceroKg.toLocaleString('es-CO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} kg
                        </td>
                        <td className="p-3 text-center font-mono text-white font-bold">
                          {losa.panelesMalla}
                        </td>
                      </tr>
                    );
                  })}
                  </tbody>
                </table>
              </div>

              <div className="p-3 bg-slate-950 border-t border-slate-800 flex flex-wrap justify-between items-center text-xs text-slate-400 font-mono tabular-nums">
                <span>Mostrando {losasFiltradas.length} de 20 Niveles de Losas de Entrepiso y Cubierta</span>
                <div className="flex flex-wrap gap-4">
                  <span>
                    Total Concreto Losas:{' '}
                    <strong className="text-emerald-400">
                      {losasFiltradas.reduce((s, l) => s + l.concretoM3, 0).toLocaleString('es-CO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} m³
                    </strong>
                  </span>
                  <span>
                    Total Acero Losas:{' '}
                    <strong className="text-cyan-400">
                      {losasFiltradas.reduce((s, l) => s + l.aceroKg, 0).toLocaleString('es-CO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} kg
                    </strong>
                  </span>
                  <span>
                    Tenor Específico:{' '}
                    <strong className="text-amber-400">
                      {(() => {
                        const c = losasFiltradas.reduce((s, l) => s + l.concretoM3, 0);
                        const a = losasFiltradas.reduce((s, l) => s + l.aceroKg, 0);
                        return c > 0 ? (a / c).toFixed(2) : '0.00';
                      })()}{' '}
                      kg/m³
                    </strong>
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
