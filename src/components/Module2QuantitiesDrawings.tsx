import React, { useState, useMemo, useRef } from 'react';
import {
  Calculator,
  Layers,
  Building2,
  Search,
  Eye,
  CheckCircle2,
  Compass,
  Download,
  Upload,
  FileSpreadsheet,
  Printer,
  ExternalLink,
  Share2,
  Boxes,
  Box,
  Maximize2,
  Clock,
  Shovel,
  FileCode2
} from 'lucide-react';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';
import { MASTER_OLED_DATABASE } from '../data/verifiedMasterData';
import {
  EXCAVACION_ITEMS,
  TOTALES_EXCAVACION,
  FORMALETA_ITEMS,
  TOTALES_FORMALETA
} from '../data/earthworkAndFormworkData';
import { MeshBlueprintViewer } from './MeshBlueprintViewer';
import QuantitiesTab from './QuantitiesTab';
import { Building3DViewer } from './Building3DViewer';
import { useSharedData } from '../context/SharedDataContext';
import { parseMasterCSVContent, parseMasterWorkbook } from '../services/masterAutoSyncService';
import { downloadEntrega2NumeralHtml } from '../services/portableHtmlExporter';

interface Module2Props {
  modoTenorSincronizado: boolean;
  setModoTenorSincronizado: (val: boolean) => void;
}

type SubmoduloVista =
  | 'cantidades'
  | 'excavacion_tierras'
  | 'formaleta_vaciado'
  | 'mallas_despieces'
  | 'visor_3d';

export const Module2QuantitiesDrawings: React.FC<Module2Props> = ({
  modoTenorSincronizado
}) => {
  const {
    active3DLevel,
    setActive3DLevel,
    setSelectedCode,
    setIs3DModalOpen,
    masterSyncResult,
    setMasterSyncResult,
    openOledSheet
  } = useSharedData();

  const [submoduloActivo, setSubmoduloActivo] = useState<SubmoduloVista>('cantidades');
  const [vistaMallaDespiece, setVistaMallaDespiece] = useState<'mallas' | 'dlnet'>('mallas');
  const [filtroFrenteExcavacion, setFiltroFrenteExcavacion] = useState<string>('todos');
  const [filtroSistema, setFiltroSistema] = useState<'todas' | 'subestructura' | 'superestructura'>('todas');
  const [filtroTexto, setFiltroTexto] = useState('');

  const [mensajeNotificacion, setMensajeNotificacion] = useState<string | null>(null);
  const [modalImportarAbierto, setModalImportarAbierto] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { cantidadesConsolidadas, totalesConsolidados, proyecto } = MASTER_OLED_DATABASE;

  const mostrarNotificacion = (msg: string) => {
    setMensajeNotificacion(msg);
    setTimeout(() => setMensajeNotificacion(null), 4000);
  };

  // Fuente activa: si hay Google Sheets o CSV sincronizado con los 7 items, usarlo; si no, base oficial
  const registrosActivos = useMemo(() => {
    if (masterSyncResult && masterSyncResult.records.length > 0) {
      return masterSyncResult.records.map((rec, idx) => {
        const ref = cantidadesConsolidadas[idx];
        return {
          sistema: (rec.sistema as 'Subestructura' | 'Superestructura') || ref?.sistema || 'Superestructura',
          subetiqueta: ref?.subetiqueta || rec.sistema,
          elemento: rec.elemento,
          concretoM3: rec.concretoM3,
          aceroKg: rec.aceroKg,
          tenorConcretoM3M2: rec.tenorConcretoM3M2,
          tenorAceroKgM2: rec.tenorAceroKgM2,
          tenorEspecificoKgM3: rec.tenorEspecificoKgM3,
          fcMPa: ref?.fcMPa || '21 / 28 MPa',
          detallesTecnicos: ref?.detallesTecnicos || rec.elemento,
          observacionesLogistica: ref?.observacionesLogistica || 'Sincronizado desde libro maestro.'
        };
      });
    }
    return cantidadesConsolidadas;
  }, [masterSyncResult, cantidadesConsolidadas]);

  const itemsFiltrados = useMemo(() => {
    return registrosActivos.filter((item) => {
      const coincideSistema =
        filtroSistema === 'todas' ||
        (filtroSistema === 'subestructura' && item.sistema === 'Subestructura') ||
        (filtroSistema === 'superestructura' && item.sistema === 'Superestructura');

      const q = filtroTexto.trim().toLowerCase();
      const coincideTexto =
        q === '' ||
        item.elemento.toLowerCase().includes(q) ||
        item.detallesTecnicos.toLowerCase().includes(q) ||
        item.observacionesLogistica.toLowerCase().includes(q) ||
        (item.subetiqueta && item.subetiqueta.toLowerCase().includes(q));

      return coincideSistema && coincideTexto;
    });
  }, [registrosActivos, filtroSistema, filtroTexto]);

  const subtotalSub = useMemo(() => {
    const subs = registrosActivos.filter((i) => i.sistema === 'Subestructura');
    const conc = subs.reduce((acc, i) => acc + i.concretoM3, 0);
    const ace = subs.reduce((acc, i) => acc + i.aceroKg, 0);
    return {
      concretoM3: conc,
      aceroKg: ace,
      tenorEsp: conc > 0 ? ace / conc : 0
    };
  }, [registrosActivos]);

  const subtotalSuper = useMemo(() => {
    const supers = registrosActivos.filter((i) => i.sistema === 'Superestructura');
    const conc = supers.reduce((acc, i) => acc + i.concretoM3, 0);
    const ace = supers.reduce((acc, i) => acc + i.aceroKg, 0);
    return {
      concretoM3: conc,
      aceroKg: ace,
      tenorEsp: conc > 0 ? ace / conc : 0
    };
  }, [registrosActivos]);

  const areaBaseOficial = masterSyncResult?.areaBaseM2 || proyecto.areaHabitableTotalM2;
  const totalConcretoProyecto = subtotalSub.concretoM3 + subtotalSuper.concretoM3;
  const totalAceroProyecto = subtotalSub.aceroKg + subtotalSuper.aceroKg;
  const tenorConcretoProyecto = areaBaseOficial > 0 ? totalConcretoProyecto / areaBaseOficial : 0;
  const tenorAceroProyecto = areaBaseOficial > 0 ? totalAceroProyecto / areaBaseOficial : 0;
  const tenorEspProyecto = totalConcretoProyecto > 0 ? totalAceroProyecto / totalConcretoProyecto : 0;

  // Exportadores
  const handleExportarPDF = () => {
    const doc = new jsPDF('landscape');
    const fecha = new Date().toLocaleDateString('es-CO');

    doc.setFontSize(14);
    doc.setTextColor(15, 23, 42);
    doc.text('MEMORIA DE CÁLCULO Y METRADOS ESTRUCTURALES - TORRE 1 MONTAÑA', 14, 15);

    doc.setFontSize(9);
    doc.setTextColor(100, 116, 139);
    doc.text(
      `Proyecto: ${proyecto.nombre} | Área Bruta: ${proyecto.areaBrutaTotalM2.toLocaleString('es-CO')} m² | Base Tenores: ${areaBaseOficial.toLocaleString('es-CO')} m² | Fecha: ${fecha}`,
      14,
      22
    );
    doc.text(
      `Fuente: ${masterSyncResult?.fileName || 'CANTIDADES__31ccc25d'} · ${totalConcretoProyecto.toFixed(2)} m³ Concreto · ${totalAceroProyecto.toLocaleString('es-CO', { maximumFractionDigits: 2 })} kg Acero (${tenorEspProyecto.toFixed(2)} kg/m³)`,
      14,
      27
    );

    const headers = [
      ['Sistema', 'Elemento', 'Concreto (m³)', 'Acero (kg)', 'm³/m²', 'kg/m²', 'Tenor (kg/m³)', "f'c", 'Detalles Técnicos']
    ];

    const rows = registrosActivos.map((item) => [
      item.sistema,
      item.elemento,
      item.concretoM3.toLocaleString('es-CO', { minimumFractionDigits: 2, maximumFractionDigits: 3 }),
      item.aceroKg.toLocaleString('es-CO', { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
      item.tenorConcretoM3M2.toFixed(4),
      item.tenorAceroKgM2.toFixed(3),
      item.tenorEspecificoKgM3.toFixed(2),
      item.fcMPa,
      item.detallesTecnicos
    ]);

    autoTable(doc, {
      startY: 32,
      head: headers,
      body: rows,
      theme: 'grid',
      headStyles: { fillColor: [15, 23, 42], textColor: [255, 255, 255], fontSize: 8 },
      styles: { fontSize: 7, cellPadding: 2 },
      alternateRowStyles: { fillColor: [248, 250, 252] }
    });

    doc.save(`Memoria_Calculo_Torre1_Montana_${Date.now()}.pdf`);
    mostrarNotificacion('Memoria de cálculo exportada a PDF exitosamente.');
  };

  const handleExportarExcel = () => {
    const wb = XLSX.utils.book_new();

    const ws1Data = [
      ['SISTEMA', 'SUBETIQUETA', 'ELEMENTO', 'CONCRETO_M3', 'ACERO_KG', 'TENOR_CONCRETO_M3_M2', 'TENOR_ACERO_KG_M2', 'TENOR_ESPECIFICO_KG_M3', 'FC_MPA', 'DETALLES_TECNICOS'],
      ...registrosActivos.map((i) => [
        i.sistema,
        i.subetiqueta || '',
        i.elemento,
        i.concretoM3,
        i.aceroKg,
        i.tenorConcretoM3M2,
        i.tenorAceroKgM2,
        i.tenorEspecificoKgM3,
        i.fcMPa,
        i.detallesTecnicos
      ])
    ];
    XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(ws1Data), 'CANTIDADES');

    const ws2Data = [
      ['ID', 'ACTIVIDAD', 'FRENTE', 'EJES', 'VOL_BANCO_M3', 'VOL_SUELTO_M3', 'VIAJES_15M3', 'RENDIMIENTO'],
      ...EXCAVACION_ITEMS.map((e) => [
        e.id,
        e.actividad,
        e.frente,
        e.ejes,
        e.volumenBancoM3,
        e.volumenSueltoM3,
        e.viajesVolqueta15M3,
        e.rendimientoCuadrilla
      ])
    ];
    XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(ws2Data), 'Excavacion_Tierras');

    const ws3Data = [
      ['ID', 'ELEMENTO', 'SISTEMA', 'AREA_PISO_M2', 'NIVELES', 'AREA_TOTAL_M2', 'DESENCOFRADO_H', 'DESMOLDANTE_GAL_PISO'],
      ...FORMALETA_ITEMS.map((f) => [
        f.id,
        f.elemento,
        f.tipoEncofrado,
        f.areaContactoPisoM2,
        f.totalPisos,
        f.areaContactoTotalM2,
        f.tiempoDesencofradoHoras,
        f.consumoDesmoldanteGalPorPiso
      ])
    ];
    XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(ws3Data), 'Formaleta_Encofrados');

    XLSX.writeFile(wb, `Libro_Cantidades_Torre1_Montana_${Date.now()}.xlsx`);
    mostrarNotificacion('Libro Excel (.xlsx) exportado con todas las hojas de cantidades.');
  };

  const handleExportarCSV = () => {
    const csvContent =
      'data:text/csv;charset=utf-8,' +
      'SISTEMA,SUBETIQUETA,ELEMENTO,CONCRETO_M3,ACERO_KG,TENOR_CONCRETO_M3_M2,TENOR_ACERO_KG_M2,TENOR_ESPECIFICO_KG_M3,FC_MPA\n' +
      registrosActivos
        .map(
          (i) =>
            `"${i.sistema}","${i.subetiqueta || ''}","${i.elemento}",${i.concretoM3},${i.aceroKg},${i.tenorConcretoM3M2},${i.tenorAceroKgM2},${i.tenorEspecificoKgM3.toFixed(3)},"${i.fcMPa}"`
        )
        .join('\n');

    const link = document.createElement('a');
    link.setAttribute('href', encodeURI(csvContent));
    link.setAttribute('download', `CANTIDADES_TORRE_1_MONTANA_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    mostrarNotificacion('Archivo CSV canónico descargado.');
  };

  const handleExportarJSON = () => {
    const payload = {
      proyecto: proyecto.nombre,
      fuente: masterSyncResult?.fileName || 'CANTIDADES__31ccc25d',
      exportadoEn: new Date().toISOString(),
      areaBrutaTotalM2: proyecto.areaBrutaTotalM2,
      areaBaseTenoresM2: areaBaseOficial,
      modoTenorSincronizado,
      subtotales: {
        subestructura: subtotalSub,
        superestructura: subtotalSuper,
        totalProyecto: totalesConsolidados.baseCSV
      },
      cantidadesConsolidadas: registrosActivos
    };

    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(payload, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `DATA_CANTIDADES_MONTANA_${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    mostrarNotificacion('Archivo JSON de cantidades descargado.');
  };

  const handleImportarArchivo = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const result = event.target?.result;
        if (file.name.toLowerCase().endsWith('.csv')) {
          const parsed = parseMasterCSVContent(String(result || ''), file.name);
          setMasterSyncResult(parsed);
          mostrarNotificacion(`CSV ${file.name} sincronizado: ${parsed.totales.concretoM3.toFixed(2)} m³ · ${parsed.totales.aceroKg.toLocaleString('es-CO')} kg.`);
        } else if (file.name.toLowerCase().endsWith('.json')) {
          const parsed = JSON.parse(String(result || '{}'));
          mostrarNotificacion(`JSON importado: ${parsed.proyecto || file.name}`);
        } else {
          const wb = XLSX.read(result, { type: 'binary' });
          const parsed = parseMasterWorkbook(wb, file.name);
          setMasterSyncResult(parsed);
          const sheetsNote = parsed.syncedSheets && parsed.syncedSheets.length > 0
            ? ` (Pestañas: ${parsed.syncedSheets.join(', ')})`
            : '';
          mostrarNotificacion(`Excel ${file.name} procesado y sincronizado${sheetsNote}.`);
        }
        setModalImportarAbierto(false);
      } catch (err: any) {
        mostrarNotificacion(`Error importando el archivo: ${err.message}`);
      }
    };

    if (file.name.toLowerCase().endsWith('.json') || file.name.toLowerCase().endsWith('.csv')) {
      reader.readAsText(file);
    } else {
      reader.readAsBinaryString(file);
    }
  };

  return (
    <div className="space-y-5 animate-fadeIn pb-10">
      {/* 1. HEADER EJECUTIVO DE NUMERAL 2.2 */}
      <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-xl">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <span className="p-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
                <Calculator className="w-4 h-4" />
              </span>
              <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider">
                NUMERAL 2.2 · CANTIDADES DE OBRA, MEMORIAS & DESPIECES
              </span>
              <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-emerald-950/70 text-emerald-400 border border-emerald-800/60">
                {masterSyncResult?.fileName || 'CANTIDADES__31ccc25d'}
              </span>
            </div>
            <h2 className="text-xl font-black text-white tracking-tight">
              Cubicación Oficial, Excavación, Formaleta y Dibujos de Refuerzo
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Vista ejecutiva enfocada en resultados de cantidades. Consulta las planillas completas por elemento en los Hipervínculos OLED.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => openOledSheet('cantidades', '', '2.2 Cantidades de Obra')}
              className="px-3 py-1.5 rounded-lg bg-cyan-950/80 hover:bg-cyan-900 text-cyan-300 border border-cyan-700/70 text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer"
              title="Abrir Hoja 1 · CANTIDADES completa en el Inspector OLED"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Hipervínculo OLED · Hoja 1</span>
            </button>

            <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-lg border border-slate-800">
              <button
                onClick={handleExportarPDF}
                className="px-2.5 py-1 rounded bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 text-xs font-semibold transition flex items-center gap-1 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>PDF</span>
              </button>
              <button
                onClick={handleExportarExcel}
                className="px-2.5 py-1 rounded bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-semibold transition flex items-center gap-1 cursor-pointer"
              >
                <FileSpreadsheet className="w-3.5 h-3.5" />
                <span>Excel</span>
              </button>
              <button
                onClick={handleExportarCSV}
                className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold transition flex items-center gap-1 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-cyan-400" />
                <span>CSV</span>
              </button>
              <button
                onClick={handleExportarJSON}
                className="px-2.5 py-1 rounded bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-xs font-semibold transition flex items-center gap-1 cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>JSON</span>
              </button>
              <button
                onClick={() => {
                  downloadEntrega2NumeralHtml('2.2', { masterSyncResult, modoTenorSincronizado });
                  mostrarNotificacion('Numeral 2.2 exportado como HTML portátil 100% offline.');
                }}
                className="px-2.5 py-1 rounded bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-500/40 text-xs font-semibold transition flex items-center gap-1 cursor-pointer"
                title="Descargar Numeral 2.2 en un único archivo HTML portátil 100% offline con todas las tablas y plano SVG"
              >
                <FileCode2 className="w-3.5 h-3.5" />
                <span>HTML Offline</span>
              </button>
            </div>

            <button
              onClick={() => setModalImportarAbierto(true)}
              className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition flex items-center gap-1.5 cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Importar</span>
            </button>
          </div>
        </div>

        {mensajeNotificacion && (
          <div className="mt-3 p-2.5 rounded-lg bg-emerald-950/70 border border-emerald-600/50 text-emerald-300 text-xs font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{mensajeNotificacion}</span>
          </div>
        )}
      </div>

      {/* 2. BARRA LIMPIA DE 5 SUBPESTAÑAS PROPIAS DE 2.2 */}
      <div className="bg-slate-900/90 border border-slate-800 p-1.5 rounded-xl">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar text-xs font-semibold">
          <button
            onClick={() => setSubmoduloActivo('cantidades')}
            className={`px-3.5 py-2 rounded-lg transition flex items-center gap-2 whitespace-nowrap cursor-pointer ${
              submoduloActivo === 'cantidades'
                ? 'bg-cyan-600 text-white font-bold'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Calculator className="w-4 h-4" />
            <span>2.2.1 Cuadro Maestro (CANTIDADES)</span>
          </button>

          <button
            onClick={() => setSubmoduloActivo('excavacion_tierras')}
            className={`px-3.5 py-2 rounded-lg transition flex items-center gap-2 whitespace-nowrap cursor-pointer ${
              submoduloActivo === 'excavacion_tierras'
                ? 'bg-amber-600 text-white font-bold'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Shovel className="w-4 h-4" />
            <span>2.2.2 Excavación & Tierras</span>
          </button>

          <button
            onClick={() => setSubmoduloActivo('formaleta_vaciado')}
            className={`px-3.5 py-2 rounded-lg transition flex items-center gap-2 whitespace-nowrap cursor-pointer ${
              submoduloActivo === 'formaleta_vaciado'
                ? 'bg-purple-600 text-white font-bold'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Building2 className="w-4 h-4" />
            <span>2.2.3 Formaleta & Encofrados</span>
          </button>

          <button
            onClick={() => setSubmoduloActivo('mallas_despieces')}
            className={`px-3.5 py-2 rounded-lg transition flex items-center gap-2 whitespace-nowrap cursor-pointer ${
              submoduloActivo === 'mallas_despieces'
                ? 'bg-teal-600 text-white font-bold'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Compass className="w-4 h-4" />
            <span>2.2.4 Mallas & Despieces</span>
          </button>

          <button
            onClick={() => setSubmoduloActivo('visor_3d')}
            className={`px-3.5 py-2 rounded-lg transition flex items-center gap-2 whitespace-nowrap cursor-pointer ${
              submoduloActivo === 'visor_3d'
                ? 'bg-blue-600 text-white font-bold'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Box className="w-4 h-4" />
            <span>2.2.5 Visor 3D Extruido</span>
            {active3DLevel && (
              <span className="bg-amber-400 text-slate-950 text-[10px] px-1.5 py-0.2 rounded font-mono font-black">
                {active3DLevel}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* 2.2.1 CUADRO GENERAL & METRADOS */}
      {submoduloActivo === 'cantidades' && (
        <div className="space-y-4">
          {/* Resumen Subestructura vs Superestructura (Resultados Limpios) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl">
              <div className="flex items-center justify-between text-amber-400 font-mono text-[11px] font-bold mb-1">
                <span>SUBESTRUCTURA (3 ÍTEMS)</span>
                <button
                  onClick={() => openOledSheet('cimentacion', '', '2.2 Subestructura (Pilas y Vigas VF)')}
                  className="text-cyan-300 hover:text-cyan-200 underline cursor-pointer"
                >
                  Hoja 3 OLED
                </button>
              </div>
              <div className="font-mono text-lg font-black text-white tabular-nums">
                {subtotalSub.concretoM3.toLocaleString('es-CO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} m³{' '}
                <span className="text-sm font-normal text-slate-400">·</span>{' '}
                <span className="text-cyan-300">
                  {subtotalSub.aceroKg.toLocaleString('es-CO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} kg
                </span>
              </div>
              <div className="text-[11px] text-slate-400 mt-1 font-mono tabular-nums">
                40 Pilas + Vigas VF-J/33 + Talones/Anclajes · Tenor: <strong className="text-amber-300">{subtotalSub.tenorEsp.toFixed(2)} kg/m³</strong>
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl">
              <div className="flex items-center justify-between text-cyan-400 font-mono text-[11px] font-bold mb-1">
                <span>SUPERESTRUCTURA (4 ÍTEMS)</span>
                <button
                  onClick={() => openOledSheet('despieces_mallas', '', '2.2 Superestructura (Losas y Mallas)')}
                  className="text-cyan-300 hover:text-cyan-200 underline cursor-pointer"
                >
                  Hoja 5 OLED
                </button>
              </div>
              <div className="font-mono text-lg font-black text-white tabular-nums">
                {subtotalSuper.concretoM3.toLocaleString('es-CO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} m³{' '}
                <span className="text-sm font-normal text-slate-400">·</span>{' '}
                <span className="text-cyan-300">
                  {subtotalSuper.aceroKg.toLocaleString('es-CO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} kg
                </span>
              </div>
              <div className="text-[11px] text-slate-400 mt-1 font-mono tabular-nums">
                Muros M1-M15 + Vigas Piso + 20 Losas + ESC-1 · Tenor: <strong className="text-amber-300">{subtotalSuper.tenorEsp.toFixed(2)} kg/m³</strong>
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl">
              <div className="flex items-center justify-between text-emerald-400 font-mono text-[11px] font-bold mb-1">
                <span>CONSOLIDADO OFICIAL (7 ÍTEMS)</span>
                <button
                  onClick={() => openOledSheet('cantidades', '', '2.2 Consolidado Oficial')}
                  className="text-cyan-300 hover:text-cyan-200 underline cursor-pointer"
                >
                  Hoja 1 OLED
                </button>
              </div>
              <div className="font-mono text-lg font-black text-white tabular-nums">
                {totalConcretoProyecto.toLocaleString('es-CO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} m³{' '}
                <span className="text-sm font-normal text-slate-400">·</span>{' '}
                <span className="text-cyan-300">
                  {(totalAceroProyecto / 1000).toFixed(2)} Ton
                </span>
              </div>
              <div className="text-[11px] text-slate-400 mt-1 font-mono tabular-nums">
                {totalAceroProyecto.toLocaleString('es-CO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} kg · Tenor Global: <strong className="text-emerald-400">{tenorEspProyecto.toFixed(2)} kg/m³</strong>
              </div>
            </div>
          </div>

          {/* Barra de Filtros Interna */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900/80 p-3 rounded-xl border border-slate-800">
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Filtrar partidas oficiales..."
                  value={filtroTexto}
                  onChange={(e) => setFiltroTexto(e.target.value)}
                  className="bg-slate-950 border border-slate-700 pl-8 pr-3 py-1.5 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 w-64 sm:w-80"
                />
              </div>

              <div className="flex rounded-lg bg-slate-950 p-1 border border-slate-800 text-xs">
                <button
                  type="button"
                  onClick={() => setFiltroSistema('todas')}
                  className={`px-2.5 py-1 rounded font-medium transition cursor-pointer ${
                    filtroSistema === 'todas' ? 'bg-cyan-600 text-white font-bold' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Todas (7)
                </button>
                <button
                  type="button"
                  onClick={() => setFiltroSistema('subestructura')}
                  className={`px-2.5 py-1 rounded font-medium transition cursor-pointer ${
                    filtroSistema === 'subestructura' ? 'bg-amber-600 text-white font-bold' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Subestructura (3)
                </button>
                <button
                  type="button"
                  onClick={() => setFiltroSistema('superestructura')}
                  className={`px-2.5 py-1 rounded font-medium transition cursor-pointer ${
                    filtroSistema === 'superestructura' ? 'bg-blue-600 text-white font-bold' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Superestructura (4)
                </button>
              </div>
            </div>

            {active3DLevel && (
              <div className="flex items-center gap-2 text-xs font-mono">
                <span className="text-amber-300">Nivel 3D: <strong>{active3DLevel}</strong></span>
                <button
                  type="button"
                  onClick={() => setSubmoduloActivo('visor_3d')}
                  className="px-2.5 py-1 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40 hover:bg-amber-500/30 cursor-pointer flex items-center gap-1"
                >
                  <Eye className="w-3 h-3" />
                  <span>Ver 3D</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActive3DLevel(null)}
                  className="px-2 py-1 rounded bg-slate-800 text-slate-300 hover:text-white cursor-pointer"
                >
                  Limpiar
                </button>
              </div>
            )}
          </div>

          {/* Tabla Principal Limpia de las 7 Partidas Oficiales */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-xl overflow-hidden shadow-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-slate-950 text-slate-400 uppercase font-mono text-[11px] border-b border-slate-800">
                  <tr>
                    <th className="p-3">Sistema / Elemento Constructivo</th>
                    <th className="p-3 text-right">Concreto (m³)</th>
                    <th className="p-3 text-right">Acero (kg)</th>
                    <th className="p-3 text-right">m³/m²</th>
                    <th className="p-3 text-right">kg/m²</th>
                    <th className="p-3 text-right">Tenor (kg/m³)</th>
                    <th className="p-3 text-center">f'c</th>
                    <th className="p-3 text-center">Detalle OLED</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {itemsFiltrados.map((item, idx) => {
                    const esSub = item.sistema === 'Subestructura';
                    const esLosa = item.elemento.toLowerCase().includes('losa');
                    const coincideCon3D =
                      (active3DLevel === 'NIVEL_SUB' && esSub) ||
                      (active3DLevel && active3DLevel.startsWith('P-') && esLosa);

                    const targetSheet = item.elemento.toLowerCase().includes('pila') || item.elemento.toLowerCase().includes('viga de cimentación') || item.elemento.toLowerCase().includes('talon')
                      ? 'cimentacion'
                      : esLosa
                      ? 'despieces_mallas'
                      : 'cantidades';

                    return (
                      <tr
                        key={idx}
                        className={`transition ${
                          coincideCon3D
                            ? 'bg-amber-500/15 ring-1 ring-inset ring-amber-400/50'
                            : 'hover:bg-slate-800/40'
                        }`}
                      >
                        <td className="p-3">
                          <span className={`text-[10px] uppercase font-mono block ${esSub ? 'text-amber-400' : 'text-cyan-400'}`}>
                            {item.sistema} · {item.subetiqueta}
                          </span>
                          <span className="font-bold text-white text-xs">{item.elemento}</span>
                          <span className="block text-[11px] text-slate-400 mt-0.5">{item.detallesTecnicos}</span>
                        </td>
                        <td className="p-3 text-right font-mono tabular-nums font-semibold text-emerald-400">
                          {item.concretoM3.toLocaleString('es-CO', { minimumFractionDigits: 3, maximumFractionDigits: 3 })} m³
                        </td>
                        <td className="p-3 text-right font-mono tabular-nums font-bold text-cyan-300">
                          {item.aceroKg.toLocaleString('es-CO', { minimumFractionDigits: 2, maximumFractionDigits: 3 })} kg
                        </td>
                        <td className="p-3 text-right font-mono tabular-nums text-slate-300">
                          {item.tenorConcretoM3M2.toFixed(3)}
                        </td>
                        <td className="p-3 text-right font-mono tabular-nums text-slate-300">
                          {item.tenorAceroKgM2.toFixed(3)}
                        </td>
                        <td className="p-3 text-right font-mono tabular-nums font-bold text-amber-300">
                          {item.tenorEspecificoKgM3.toFixed(2)} kg/m³
                        </td>
                        <td className="p-3 text-center font-mono">
                          <span className="px-2 py-0.5 rounded bg-blue-950 text-blue-300 border border-blue-800/60 text-[10px]">
                            {item.fcMPa}
                          </span>
                        </td>
                        <td className="p-3 text-center">
                          <button
                            onClick={() => openOledSheet(targetSheet, '', item.elemento)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-cyan-900/60 text-cyan-300 border border-slate-700 hover:border-cyan-700 text-[11px] font-mono transition cursor-pointer"
                            title="Abrir planilla detallada en Inspector OLED"
                          >
                            <ExternalLink className="w-3 h-3" />
                            <span>OLED</span>
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>

                <tfoot className="bg-slate-950 text-xs font-mono border-t-2 border-slate-700 tabular-nums">
                  {(filtroSistema === 'todas' || filtroSistema === 'subestructura') && (
                    <tr className="bg-amber-950/20 text-amber-300 border-b border-slate-800">
                      <td className="p-3 font-bold">SUBTOTAL SUBESTRUCTURA (40 Pilas + Vigas VF + Talones/Anclajes)</td>
                      <td className="p-3 text-right font-bold text-emerald-400">
                        {subtotalSub.concretoM3.toLocaleString('es-CO', { minimumFractionDigits: 3, maximumFractionDigits: 3 })} m³
                      </td>
                      <td className="p-3 text-right font-bold text-cyan-300">
                        {subtotalSub.aceroKg.toLocaleString('es-CO', { minimumFractionDigits: 2, maximumFractionDigits: 3 })} kg
                      </td>
                      <td className="p-3 text-right text-slate-400">{(subtotalSub.concretoM3 / areaBaseOficial).toFixed(4)}</td>
                      <td className="p-3 text-right text-slate-400">{(subtotalSub.aceroKg / areaBaseOficial).toFixed(3)}</td>
                      <td className="p-3 text-right font-bold text-amber-400">{subtotalSub.tenorEsp.toFixed(2)} kg/m³</td>
                      <td className="p-3 text-center text-slate-400">28 MPa</td>
                      <td className="p-3 text-center">—</td>
                    </tr>
                  )}

                  {(filtroSistema === 'todas' || filtroSistema === 'superestructura') && (
                    <tr className="bg-cyan-950/20 text-cyan-300 border-b border-slate-800">
                      <td className="p-3 font-bold">SUBTOTAL SUPERESTRUCTURA (Muros + Vigas Piso + 20 Losas + ESC-1)</td>
                      <td className="p-3 text-right font-bold text-emerald-400">
                        {subtotalSuper.concretoM3.toLocaleString('es-CO', { minimumFractionDigits: 3, maximumFractionDigits: 3 })} m³
                      </td>
                      <td className="p-3 text-right font-bold text-cyan-300">
                        {subtotalSuper.aceroKg.toLocaleString('es-CO', { minimumFractionDigits: 2, maximumFractionDigits: 3 })} kg
                      </td>
                      <td className="p-3 text-right text-slate-400">{(subtotalSuper.concretoM3 / areaBaseOficial).toFixed(4)}</td>
                      <td className="p-3 text-right text-slate-400">{(subtotalSuper.aceroKg / areaBaseOficial).toFixed(3)}</td>
                      <td className="p-3 text-right font-bold text-amber-400">{subtotalSuper.tenorEsp.toFixed(2)} kg/m³</td>
                      <td className="p-3 text-center text-slate-400">21-42 MPa</td>
                      <td className="p-3 text-center">—</td>
                    </tr>
                  )}

                  {filtroSistema === 'todas' && (
                    <tr className="bg-slate-900 text-white font-bold text-sm">
                      <td className="p-3">
                        TOTALES PROYECTO ({proyecto.areaBrutaTotalM2.toLocaleString('es-CO')} m² brutos · Base {areaBaseOficial.toLocaleString('es-CO')} m²)
                      </td>
                      <td className="p-3 text-right text-emerald-400">
                        {totalConcretoProyecto.toLocaleString('es-CO', { minimumFractionDigits: 4, maximumFractionDigits: 4 })} m³
                      </td>
                      <td className="p-3 text-right text-cyan-300">
                        {totalAceroProyecto.toLocaleString('es-CO', { minimumFractionDigits: 4, maximumFractionDigits: 4 })} kg
                      </td>
                      <td className="p-3 text-right text-slate-200">{tenorConcretoProyecto.toFixed(4)}</td>
                      <td className="p-3 text-right text-slate-200">{tenorAceroProyecto.toFixed(4)}</td>
                      <td className="p-3 text-right text-amber-400">{tenorEspProyecto.toFixed(4)} kg/m³</td>
                      <td className="p-3 text-center text-slate-400">—</td>
                      <td className="p-3 text-center">
                        <button
                          onClick={() => openOledSheet('cantidades', '', 'Totales Oficiales')}
                          className="text-[11px] text-cyan-300 hover:underline cursor-pointer"
                        >
                          Libro OLED
                        </button>
                      </td>
                    </tr>
                  )}
                </tfoot>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 2.2.2 EXCAVACIÓN Y MOVIMIENTO DE TIERRAS */}
      {submoduloActivo === 'excavacion_tierras' && (
        <div className="space-y-4 animate-fadeIn">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-slate-800 pb-4 mb-4">
              <div>
                <h3 className="text-lg font-black text-white">
                  Memorias de Excavación, Esponjamiento y Retiro a Botadero
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Cubicación en banco de 40 Pilas (22m), zanjas de vigas VF, descapote y 152 viajes en volqueta de 15 m³.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => openOledSheet('excavacion_formaleta', 'EXC-', '2.2.2 Excavación y Tierras')}
                  className="px-3 py-1.5 rounded-lg bg-amber-950/70 hover:bg-amber-900 text-amber-300 border border-amber-800 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Hipervínculo OLED · Hoja 4</span>
                </button>

                <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-lg border border-slate-800 text-xs">
                  {['todos', 'Frente 1', 'Frente 2', 'Frente 3', 'Frente 4'].map((fr) => (
                    <button
                      key={fr}
                      onClick={() => setFiltroFrenteExcavacion(fr)}
                      className={`px-2.5 py-1 rounded text-xs font-semibold transition cursor-pointer ${
                        filtroFrenteExcavacion === fr
                          ? 'bg-amber-600 text-white'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {fr === 'todos' ? 'Todos' : fr}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 font-mono text-xs tabular-nums">
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                <span className="text-slate-400 text-[10px] block uppercase">Volumen en Banco</span>
                <strong className="text-amber-400 text-base">{TOTALES_EXCAVACION.volumenBancoTotalM3.toLocaleString('es-CO')} m³</strong>
              </div>
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                <span className="text-slate-400 text-[10px] block uppercase">Volumen Suelto (1.25)</span>
                <strong className="text-cyan-300 text-base">{TOTALES_EXCAVACION.volumenSueltoTotalM3.toLocaleString('es-CO')} m³</strong>
              </div>
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                <span className="text-slate-400 text-[10px] block uppercase">Viajes Volqueta (15m³)</span>
                <strong className="text-white text-base">{TOTALES_EXCAVACION.viajesTotalesVolqueta} viajes</strong>
              </div>
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                <span className="text-slate-400 text-[10px] block uppercase">40 Pilas (22m)</span>
                <strong className="text-emerald-400 text-base">{TOTALES_EXCAVACION.pilasTotalM3.toFixed(2)} m³</strong>
              </div>
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                <span className="text-slate-400 text-[10px] block uppercase">Zanjas Vigas VF</span>
                <strong className="text-purple-300 text-base">{TOTALES_EXCAVACION.vigasZanjasM3.toFixed(2)} m³</strong>
              </div>
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                <span className="text-slate-400 text-[10px] block uppercase">Relleno 95% PM</span>
                <strong className="text-blue-300 text-base">{TOTALES_EXCAVACION.rellenoCompactadoM3.toFixed(2)} m³</strong>
              </div>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-mono">
                <thead className="bg-slate-950 text-[10px] text-slate-400 uppercase border-b border-slate-800">
                  <tr>
                    <th className="p-3">Código & Actividad</th>
                    <th className="p-3">Frente & Ejes</th>
                    <th className="p-3 text-right">Banco (m³)</th>
                    <th className="p-3 text-center">Factor</th>
                    <th className="p-3 text-right">Suelto (m³)</th>
                    <th className="p-3">Rendimiento / Equipo</th>
                    <th className="p-3 text-center">Viajes 15m³</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70">
                  {EXCAVACION_ITEMS.filter(
                    (i) => filtroFrenteExcavacion === 'todos' || i.frente.includes(filtroFrenteExcavacion)
                  ).map((item) => (
                    <tr key={item.id} className="hover:bg-slate-800/40 transition">
                      <td className="p-3">
                        <span className="text-amber-400 font-bold block">{item.id}</span>
                        <span className="text-white font-sans font-medium">{item.actividad}</span>
                      </td>
                      <td className="p-3">
                        <span className="text-cyan-300 font-semibold block">{item.frente}</span>
                        <span className="text-slate-400 text-[10px]">{item.ejes}</span>
                      </td>
                      <td className="p-3 text-right tabular-nums font-bold text-amber-300">{item.volumenBancoM3.toFixed(2)}</td>
                      <td className="p-3 text-center tabular-nums text-slate-400">{item.factorEsponjamiento}</td>
                      <td className="p-3 text-right tabular-nums font-bold text-cyan-300">{item.volumenSueltoM3.toFixed(2)}</td>
                      <td className="p-3 font-sans text-slate-300">
                        <span>{item.rendimientoCuadrilla}</span>
                        <span className="text-slate-500 text-[10px] block">{item.equipoPrincipal}</span>
                      </td>
                      <td className="p-3 text-center tabular-nums text-emerald-400 font-bold">
                        {item.viajesVolqueta15M3 > 0 ? `${item.viajesVolqueta15M3} v` : '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 2.2.3 FORMALETA Y ENCOFRADOS DE VACIADO */}
      {submoduloActivo === 'formaleta_vaciado' && (
        <div className="space-y-4 animate-fadeIn">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-slate-800 pb-4 mb-4">
              <div>
                <h3 className="text-lg font-black text-white">
                  Memorias de Formaleta, Áreas de Contacto y Desmoldante
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Área total de contacto de {TOTALES_FORMALETA.areaContactoTotalEdificioM2.toLocaleString('es-CO')} m² en sistema industrializado tipo túnel / Outinord.
                </p>
              </div>
              <button
                onClick={() => openOledSheet('excavacion_formaleta', 'FORM-', '2.2.3 Formaleta y Encofrados')}
                className="px-3 py-1.5 rounded-lg bg-purple-950/70 hover:bg-purple-900 text-purple-300 border border-purple-800 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Hipervínculo OLED · Hoja 4</span>
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 font-mono text-xs tabular-nums">
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                <span className="text-slate-400 text-[10px] block uppercase">Área Total Contacto</span>
                <strong className="text-purple-400 text-base">{TOTALES_FORMALETA.areaContactoTotalEdificioM2.toLocaleString('es-CO')} m²</strong>
              </div>
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                <span className="text-slate-400 text-[10px] block uppercase">Área por Piso Tipo</span>
                <strong className="text-cyan-300 text-base">{TOTALES_FORMALETA.areaPorPisoTipoM2.toLocaleString('es-CO')} m²</strong>
              </div>
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                <span className="text-slate-400 text-[10px] block uppercase">Desencofrado Muros</span>
                <strong className="text-emerald-400 text-base">14 - 16 h</strong>
              </div>
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                <span className="text-slate-400 text-[10px] block uppercase">Desmoldante Químico</span>
                <strong className="text-amber-300 text-base">{TOTALES_FORMALETA.consumoTotalDesmoldanteGal.toFixed(1)} Gal</strong>
              </div>
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                <span className="text-slate-400 text-[10px] block uppercase">Ritmo de Montaje</span>
                <strong className="text-white text-base">{TOTALES_FORMALETA.ritmoVaciadoM2Dia.toFixed(1)} m²/d</strong>
              </div>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-mono">
                <thead className="bg-slate-950 text-[10px] text-slate-400 uppercase border-b border-slate-800">
                  <tr>
                    <th className="p-3">Elemento Estructural</th>
                    <th className="p-3">Sistema de Encofrado</th>
                    <th className="p-3 text-right">Área Piso (m²)</th>
                    <th className="p-3 text-center">Niveles</th>
                    <th className="p-3 text-right">Área Total (m²)</th>
                    <th className="p-3 text-center">Desencofre</th>
                    <th className="p-3 text-right">Desmoldante (Gal/p)</th>
                    <th className="p-3">Dotación Principal</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70">
                  {FORMALETA_ITEMS.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-800/40 transition">
                      <td className="p-3 font-sans">
                        <span className="text-purple-300 font-bold block">{item.elemento}</span>
                        <span className="text-slate-400 text-[10px] font-mono">{item.frente}</span>
                      </td>
                      <td className="p-3 font-sans text-slate-300 text-[11px] max-w-xs">{item.tipoEncofrado}</td>
                      <td className="p-3 text-right tabular-nums font-bold text-cyan-300">{item.areaContactoPisoM2.toFixed(2)}</td>
                      <td className="p-3 text-center tabular-nums text-slate-400">{item.totalPisos}</td>
                      <td className="p-3 text-right tabular-nums font-bold text-purple-400">{item.areaContactoTotalM2.toLocaleString('es-CO')}</td>
                      <td className="p-3 text-center tabular-nums text-emerald-400">
                        {item.tiempoDesencofradoHoras} h ({item.resistenciaDesencofradoMPa} MPa)
                      </td>
                      <td className="p-3 text-right tabular-nums font-bold text-amber-300">{item.consumoDesmoldanteGalPorPiso.toFixed(1)}</td>
                      <td className="p-3 font-sans text-[11px] text-slate-400">
                        {item.accesoriosPorPiso.slice(0, 2).map((acc, i) => (
                          <div key={i}>• {acc.cantidad} {acc.unidad} {acc.tipo}</div>
                        ))}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 2.2.4 MALLAS ELECTROSOLDADAS & DESPIECES */}
      {submoduloActivo === 'mallas_despieces' && (
        <div className="space-y-4 animate-fadeIn">
          <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Compass className="w-4 h-4 text-teal-400" />
              <span className="text-sm font-bold text-white">
                Modulado de Mallas D-106 / D-84 y Planillas de Figuración DLnet
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="flex bg-slate-950 border border-slate-800 p-1 rounded-lg text-xs">
                <button
                  onClick={() => setVistaMallaDespiece('mallas')}
                  className={`px-3 py-1 rounded font-semibold cursor-pointer ${
                    vistaMallaDespiece === 'mallas' ? 'bg-teal-600 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Lienzo Modulado de Mallas
                </button>
                <button
                  onClick={() => setVistaMallaDespiece('dlnet')}
                  className={`px-3 py-1 rounded font-semibold cursor-pointer flex items-center gap-1 ${
                    vistaMallaDespiece === 'dlnet' ? 'bg-cyan-600 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Boxes className="w-3.5 h-3.5" />
                  <span>Despieces DLnet & Bastones</span>
                </button>
              </div>

              <button
                onClick={() => openOledSheet('despieces_mallas', '', '2.2.4 Losas y Mallas D-106/D-84')}
                className="px-3 py-1.5 rounded-lg bg-cyan-950/80 hover:bg-cyan-900 text-cyan-300 border border-cyan-800 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Hoja 5 OLED (20 Niveles)</span>
              </button>
            </div>
          </div>

          {vistaMallaDespiece === 'mallas' ? <MeshBlueprintViewer /> : <QuantitiesTab />}
        </div>
      )}

      {/* 2.2.5 VISOR 3D EXTRUIDO */}
      {submoduloActivo === 'visor_3d' && (
        <div className="space-y-4">
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-xl">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-3 pb-3 border-b border-slate-800">
              <div>
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Box className="w-4 h-4 text-cyan-400" />
                  <span>Modelo 3D Interactivo · Extrusión Nivel a Nivel</span>
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Seleccione cualquier piso en el modelo 3D para auditar sus cantidades en el cuadro maestro.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-slate-400 font-mono">Piso Activo:</span>
                  <span className="bg-amber-400 text-slate-950 font-mono font-bold px-2 py-0.5 rounded">
                    {active3DLevel || 'Ninguno'}
                  </span>
                </div>
                <button
                  onClick={() => setIs3DModalOpen(true)}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-semibold border border-slate-700 transition flex items-center gap-1.5 cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Pantalla Completa</span>
                </button>
              </div>
            </div>

            <div className="h-[620px] w-full rounded-xl overflow-hidden border border-slate-800/80">
              <Building3DViewer
                selectedLevelId={active3DLevel}
                onSelectLevel={(lvl) => setActive3DLevel(lvl)}
                onFilterTableToLevel={(lvl) => {
                  setActive3DLevel(lvl);
                  setSubmoduloActivo('cantidades');
                }}
                onSyncWithEdtNode={(code) => setSelectedCode(code)}
                height="100%"
              />
            </div>
          </div>
        </div>
      )}

      {/* MODAL IMPORTAR */}
      {modalImportarAbierto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-slate-900 border border-slate-700 w-full max-w-lg rounded-2xl shadow-2xl p-6 text-slate-200 space-y-4">
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Upload className="w-5 h-5 text-indigo-400" />
                <h3 className="font-bold text-white text-base">Importar Datos de Obra (.JSON / .XLSX / .CSV)</h3>
              </div>
              <button
                onClick={() => setModalImportarAbierto(false)}
                className="text-slate-400 hover:text-white p-1 rounded-lg cursor-pointer"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              Cargue el archivo CSV/Excel maestro o use el conector de Google Sheets en el Inspector OLED.
            </p>

            <div className="border-2 border-dashed border-slate-700 hover:border-cyan-500 rounded-xl p-8 text-center transition bg-slate-950/60">
              <FileSpreadsheet className="w-10 h-10 text-cyan-400 mx-auto mb-2" />
              <div className="text-xs font-bold text-white mb-1">Seleccione un archivo desde su equipo</div>
              <div className="text-[11px] text-slate-500 mb-4 font-mono">Formatos: .json, .xlsx, .csv</div>

              <input
                ref={fileInputRef}
                type="file"
                accept=".json,.xlsx,.xls,.csv"
                onChange={handleImportarArchivo}
                className="hidden"
                id="modal-import-input"
              />
              <label
                htmlFor="modal-import-input"
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold cursor-pointer transition shadow"
              >
                Seleccionar Archivo
              </label>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
              <button
                onClick={() => setModalImportarAbierto(false)}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-xs font-semibold rounded-lg text-slate-300 cursor-pointer"
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
