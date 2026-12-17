import React, { useState, useMemo } from 'react';
import {
  X,
  RefreshCw,
  Upload,
  Download,
  Copy,
  Check,
  Database,
  FileSpreadsheet,
  Search,
  AlertCircle,
  Link2,
  Layers,
  Calculator,
  Scale,
  Truck,
  Grid,
  CircleDot,
  Shovel,
  Code2,
  Unlink,
  Compass,
  Ruler,
  Workflow,
  RotateCcw,
  CalendarClock,
  DollarSign,
  HardHat
} from 'lucide-react';
import * as XLSX from 'xlsx';
import { MASTER_OLED_DATABASE } from '../data/verifiedMasterData';
import {
  EXCAVACION_ITEMS,
  TOTALES_EXCAVACION,
  FORMALETA_ITEMS,
  TOTALES_FORMALETA
} from '../data/earthworkAndFormworkData';
import { downloadEntrega3TemplateWorkbook } from '../services/entrega3SyncService';
import { downloadEntrega4TemplateWorkbook } from '../services/entrega4SyncService';
import {
  parseMasterCSVContent,
  parseMasterWorkbook,
  downloadEntrega2MasterTemplateWorkbook
} from '../services/masterAutoSyncService';
import { OledSheetTabId, useSharedData } from '../context/SharedDataContext';
import { PortableHtmlExportMenu } from './PortableHtmlExportMenu';

interface SyncOledModalProps {
  isOpen?: boolean;
  onClose?: () => void;
  modoTenorSincronizado?: boolean;
  setModoTenorSincronizado?: (val: boolean) => void;
}

const SHEET_TABS: { id: OledSheetTabId; label: string; shortLabel: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'cantidades', label: '1. CANTIDADES', shortLabel: 'CANTIDADES', icon: Calculator },
  { id: 'sectorizacion', label: '2. Sectorización & Muros', shortLabel: 'Sectorización', icon: Layers },
  { id: 'cimentacion', label: '3. Pilas (40) & Vigas VF', shortLabel: 'Cimentación', icon: CircleDot },
  { id: 'excavacion_formaleta', label: '4. Excavación & Formaleta', shortLabel: 'Excav. & Form.', icon: Shovel },
  { id: 'despieces_mallas', label: '5. Losas (20) & Mallas', shortLabel: 'Losas & Mallas', icon: Grid },
  { id: 'tenores_rendimientos', label: '6. Tenores & Rendimientos', shortLabel: 'Tenores & Rend.', icon: Scale },
  { id: 'suministros', label: '7. Suministros & Acero', shortLabel: 'Suministros', icon: Truck },
  { id: 'sync_sheets', label: '8. Sync Google Sheets / Excel', shortLabel: 'Sync Sheets', icon: Link2 },
  { id: 'e3_provisionales_transporte', label: '9. E3: Prov. & Transporte', shortLabel: 'E3 Prov/Transp', icon: Compass },
  { id: 'e3_formaleteria_personal', label: '10. E3: Formaleta & Personal', shortLabel: 'E3 Form/Pers', icon: Ruler },
  { id: 'e3_plantas_flujos', label: '11. E3: Plantas & Flujos', shortLabel: 'E3 Plantas/Flujos', icon: Workflow },
  { id: 'e4_project_cronograma', label: '12. E4: Project & CPM', shortLabel: 'E4 Project', icon: CalendarClock },
  { id: 'e4_apu_costos', label: '13. E4: APU & Costos COP', shortLabel: 'E4 APU', icon: DollarSign },
  { id: 'e4_sst_5d', label: '14. E4: SST & Curva S 5D', shortLabel: 'E4 SST/5D', icon: HardHat }
];

export const SyncOledModal: React.FC<SyncOledModalProps> = ({
  isOpen: propIsOpen,
  onClose: propOnClose
}) => {
  const {
    oledModalState,
    closeOledModal,
    setOledSheetTab,
    setOledFilterQuery,
    masterSyncResult,
    setMasterSyncResult,
    isAutoSyncing,
    runMasterAutoSync,
    googleSheetsUrl,
    syncFromSheetsUrl,
    disconnectSheetsUrl,
    entrega3SyncState,
    entrega3CrossMetrics,
    isE3Syncing,
    e3SheetsUrl,
    importEntrega3Workbook,
    importEntrega3CSV,
    syncEntrega3SheetsUrl,
    resetEntrega3Baseline,
    entrega4SyncState,
    entrega4CrossMetrics,
    isE4Syncing,
    e4SheetsUrl,
    importEntrega4Workbook,
    importEntrega4CSV,
    importEntrega4MSProjectXML,
    syncEntrega4SheetsUrl,
    resetEntrega4Baseline
  } = useSharedData();

  const isOpen = propIsOpen !== undefined ? propIsOpen : oledModalState.isOpen;
  const handleClose = propOnClose || closeOledModal;

  const activeSheet = oledModalState.activeSheet;
  const searchTerm = oledModalState.filterQuery;

  const [copied, setCopied] = useState(false);
  const [showRawJson, setShowRawJson] = useState(false);
  const [sheetsInputUrl, setSheetsInputUrl] = useState(googleSheetsUrl || '');
  const [syncMessage, setSyncMessage] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const [areaBaseTenor, setAreaBaseTenor] = useState<'neta' | 'bruta'>('neta');

  // Canal B (Entrega 3 independiente) y Canal C (Entrega 4 independiente)
  const [syncChannel, setSyncChannel] = useState<'e2' | 'e3' | 'e4'>('e3');
  const [e3SheetsInputUrl, setE3SheetsInputUrl] = useState(e3SheetsUrl || '');
  const [e3SyncMessage, setE3SyncMessage] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [e4SheetsInputUrl, setE4SheetsInputUrl] = useState(e4SheetsUrl || '');
  const [e4SyncMessage, setE4SyncMessage] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  React.useEffect(() => {
    if (googleSheetsUrl) {
      setSheetsInputUrl(googleSheetsUrl);
    }
  }, [googleSheetsUrl]);

  React.useEffect(() => {
    if (e3SheetsUrl) {
      setE3SheetsInputUrl(e3SheetsUrl);
    }
  }, [e3SheetsUrl]);

  React.useEffect(() => {
    if (e4SheetsUrl) {
      setE4SheetsInputUrl(e4SheetsUrl);
    }
  }, [e4SheetsUrl]);

  React.useEffect(() => {
    const ctx = (oledModalState.contextTitle || '').toLowerCase();
    if (ctx.includes('entrega 4') || ctx.includes('canal c')) {
      setSyncChannel('e4');
    } else if (ctx.includes('entrega 3') || ctx.includes('canal b')) {
      setSyncChannel('e3');
    } else if (ctx.includes('entrega 2') || ctx.includes('cantidades')) {
      setSyncChannel('e2');
    }
  }, [oledModalState.contextTitle, oledModalState.isOpen]);

  const {
    proyecto,
    cantidadesConsolidadas,
    frentesTrabajo,
    nomenclaturaMuros,
    nomenclaturaPilas,
    tipologiasPilas,
    nomenclaturaVigas,
    nomenclaturaLosas,
    modulacionMallas,
    programaCuadrillasFormaleta,
    matrizAcerosPorDiametro,
    suministrosFrentesObra,
    totalesSuministrosGenerales,
    plantaSitioStocks
  } = MASTER_OLED_DATABASE;

  const q = searchTerm.trim().toLowerCase();
  const matches = (...fields: (string | number | undefined | null)[]) => {
    if (!q) return true;
    return fields.some((f) => String(f ?? '').toLowerCase().includes(q));
  };

  // Registros activos de Hoja 1 (live Google Sheets / CSV o Base Oficial)
  const activeCantidades = useMemo(() => {
    if (masterSyncResult && masterSyncResult.records.length > 0) {
      return masterSyncResult.records.map((r, idx) => ({
        sistema: r.sistema,
        subetiqueta: cantidadesConsolidadas[idx]?.subetiqueta || r.sistema,
        elemento: r.elemento,
        concretoM3: r.concretoM3,
        aceroKg: r.aceroKg,
        tenorConcretoM3M2: r.tenorConcretoM3M2,
        tenorAceroKgM2: r.tenorAceroKgM2,
        tenorEspecificoKgM3: r.tenorEspecificoKgM3,
        fcMPa: cantidadesConsolidadas[idx]?.fcMPa || '21 / 28 MPa',
        detallesTecnicos: cantidadesConsolidadas[idx]?.detallesTecnicos || r.elemento
      }));
    }
    return cantidadesConsolidadas;
  }, [masterSyncResult, cantidadesConsolidadas]);

  const filteredCantidades = useMemo(
    () => activeCantidades.filter((r) => matches(r.sistema, r.subetiqueta, r.elemento, r.fcMPa, r.detallesTecnicos)),
    [activeCantidades, q]
  );

  const activeMuros = useMemo(
    () => masterSyncResult?.wallOverrides ?? nomenclaturaMuros,
    [masterSyncResult?.wallOverrides, nomenclaturaMuros]
  );

  const filteredMuros = useMemo(
    () => activeMuros.filter((m) => matches(m.codigo, m.descripcion, m.frente, m.ejesUbicacion, m.fcMPa, m.tipoRefuerzo)),
    [activeMuros, q]
  );

  const filteredPilas = useMemo(
    () => nomenclaturaPilas.filter((p) => matches(p.codigo, p.eje, p.frente, p.geometriaTipo, p.refuerzoLongitudinal, p.observaciones)),
    [nomenclaturaPilas, q]
  );

  const filteredVigas = useMemo(
    () => nomenclaturaVigas.filter((v) => matches(v.codigo, v.tipo, v.eje, v.frente, v.aceroLongitudinal, v.destinoEstructural)),
    [nomenclaturaVigas, q]
  );

  const filteredExcavacion = useMemo(
    () => EXCAVACION_ITEMS.filter((e) => matches(e.id, e.actividad, e.frente, e.ejes, e.tipoMaterial, e.equipoPrincipal)),
    [q]
  );

  const filteredFormaleta = useMemo(
    () => FORMALETA_ITEMS.filter((f) => matches(f.id, f.elemento, f.frente, f.tipoEncofrado, f.cuadrillaTipo)),
    [q]
  );

  const filteredLosas = useMemo(
    () => nomenclaturaLosas.filter((l) => matches(l.codigo, l.nombre, l.tipo, l.mallaSuperior, l.mallaInferior, l.detallesRefuerzo)),
    [nomenclaturaLosas, q]
  );

  const activeAceros = useMemo(
    () => masterSyncResult?.steelDiameters ?? matrizAcerosPorDiametro,
    [masterSyncResult?.steelDiameters, matrizAcerosPorDiametro]
  );

  const filteredAceros = useMemo(
    () => activeAceros.filter((a) => matches(a.designacion, a.diametroPulg, a.estatusYDestino)),
    [activeAceros, q]
  );

  const filteredSuministrosFrentes = useMemo(
    () => suministrosFrentesObra.filter((s) => matches(s.elementoConstructivo, s.frenteEjeControl, s.observacionesLogistica)),
    [suministrosFrentesObra, q]
  );

  if (!isOpen) return null;

  const totalConc = activeCantidades.reduce((a, b) => a + b.concretoM3, 0);
  const totalAcero = activeCantidades.reduce((a, b) => a + b.aceroKg, 0);
  const areaBase = areaBaseTenor === 'neta' ? (masterSyncResult?.areaBaseM2 || proyecto.areaHabitableTotalM2) : proyecto.areaBrutaTotalM2;

  const handleCopyJson = () => {
    navigator.clipboard.writeText(JSON.stringify(MASTER_OLED_DATABASE, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadJson = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(MASTER_OLED_DATABASE, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `LIBRO_OLED_MONTANA_${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleGoogleSheetsSync = async (e: React.FormEvent) => {
    e.preventDefault();
    setSyncMessage(null);
    try {
      const res = await syncFromSheetsUrl(sheetsInputUrl);
      if (res) {
        setSyncMessage({
          type: 'ok',
          text: `Sincronización en vivo completada (${res.records.length} partidas · ${res.totales.concretoM3.toFixed(2)} m³ · ${res.totales.aceroKg.toLocaleString('es-CO', { maximumFractionDigits: 2 })} kg).`
        });
      }
    } catch (err: any) {
      setSyncMessage({
        type: 'err',
        text: err?.message || 'Error al sincronizar con la URL de Google Sheets.'
      });
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadedFileName(file.name);
    setSyncMessage({ type: 'ok', text: 'Leyendo y procesando archivo maestro...' });

    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const result = evt.target?.result;
        if (file.name.toLowerCase().endsWith('.csv')) {
          const parsed = parseMasterCSVContent(String(result || ''), file.name);
          setMasterSyncResult(parsed);
          setSyncMessage({
            type: 'ok',
            text: `CSV sincronizado: ${parsed.records.length} partidas · ${parsed.totales.concretoM3.toFixed(2)} m³ · ${parsed.totales.aceroKg.toLocaleString('es-CO', { maximumFractionDigits: 2 })} kg.`
          });
        } else {
          const wb = XLSX.read(result, { type: 'binary' });
          const parsed = parseMasterWorkbook(wb, file.name);
          setMasterSyncResult(parsed);
          const sheetsTxt = parsed.syncedSheets && parsed.syncedSheets.length > 0
            ? parsed.syncedSheets.join(', ')
            : wb.SheetNames[0];
          const warnTxt = parsed.syncWarnings && parsed.syncWarnings.length > 0
            ? ` · ${parsed.syncWarnings.length} alerta(s) técnica(s) detectada(s).`
            : '';
          setSyncMessage({
            type: 'ok',
            text: `Excel E2 leído (${wb.SheetNames.length} hojas). Sincronizado: ${sheetsTxt} · ${parsed.totales.concretoM3.toFixed(2)} m³ · ${parsed.totales.aceroKg.toLocaleString('es-CO', { maximumFractionDigits: 2 })} kg${warnTxt}`
          });
        }
      } catch (err: any) {
        setSyncMessage({ type: 'err', text: `Error en procesamiento: ${err.message || 'Formato no compatible'}` });
      }
    };

    if (file.name.toLowerCase().endsWith('.csv')) {
      reader.readAsText(file);
    } else {
      reader.readAsBinaryString(file);
    }
  };

  // Handlers Canal B: Entrega 3 Independiente
  const handleE3GoogleSheetsSync = async (e: React.FormEvent) => {
    e.preventDefault();
    setE3SyncMessage(null);
    try {
      const res = await syncEntrega3SheetsUrl(e3SheetsInputUrl);
      const updated = res.updatedSections.length > 0 ? res.updatedSections.join(', ') : 'Sin coincidencias directas (base conservada)';
      setE3SyncMessage({
        type: 'ok',
        text: `Entrega 3 sincronizada desde Google Sheets. Numerales actualizados: ${updated}.`
      });
    } catch (err: any) {
      setE3SyncMessage({
        type: 'err',
        text: err?.message || 'Error al sincronizar Google Sheet de Entrega 3.'
      });
    }
  };

  const handleE3FileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setE3SyncMessage({ type: 'ok', text: `Procesando libro de Entrega 3: ${file.name}...` });
    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const result = evt.target?.result;
        if (file.name.toLowerCase().endsWith('.csv')) {
          const res = importEntrega3CSV(String(result || ''), file.name);
          const updated = res.updatedSections.length > 0
            ? res.updatedSections.join(', ')
            : 'Ninguna hoja coincidió con 3.1–3.7 (revisa cabeceras o usa la plantilla E3)';
          setE3SyncMessage({
            type: res.updatedSections.length > 0 ? 'ok' : 'err',
            text: `CSV Entrega 3 (${file.name}): ${updated}.`
          });
        } else {
          const wb = XLSX.read(result, { type: 'binary' });
          const res = importEntrega3Workbook(wb, file.name);
          const updated = res.updatedSections.length > 0
            ? res.updatedSections.join(', ')
            : `Hojas detectadas (${wb.SheetNames.join(', ')}), sin columnas reconocidas de 3.1–3.7`;
          setE3SyncMessage({
            type: res.updatedSections.length > 0 ? 'ok' : 'err',
            text: `Excel E3 leído (${wb.SheetNames.length} pestañas). Actualizado: ${updated}.`
          });
        }
      } catch (err: any) {
        setE3SyncMessage({
          type: 'err',
          text: `Error leyendo archivo Entrega 3: ${err?.message || 'Formato inválido'}`
        });
      }
    };

    if (file.name.toLowerCase().endsWith('.csv')) {
      reader.readAsText(file);
    } else {
      reader.readAsBinaryString(file);
    }
  };

  const handleE3Reset = () => {
    resetEntrega3Baseline();
    setE3SheetsInputUrl('');
    setE3SyncMessage({
      type: 'ok',
      text: 'Datos base de Entrega 3 restaurados.'
    });
  };

  // Handlers Canal C: Entrega 4 Independiente (MS Project XML / Excel / CSV / Sheets)
  const handleE4GoogleSheetsSync = async (e: React.FormEvent) => {
    e.preventDefault();
    setE4SyncMessage(null);
    try {
      const res = await syncEntrega4SheetsUrl(e4SheetsInputUrl);
      const updated =
        res.updatedSections.length > 0
          ? res.updatedSections.join(', ')
          : 'Sin coincidencias directas (base conservada)';
      setE4SyncMessage({
        type: 'ok',
        text: `Entrega 4 sincronizada desde Google Sheets. Secciones actualizadas: ${updated}.`
      });
    } catch (err: any) {
      setE4SyncMessage({
        type: 'err',
        text: err?.message || 'Error al sincronizar Google Sheet de Entrega 4.'
      });
    }
  };

  const handleE4FileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const lowerName = file.name.toLowerCase();

    setE4SyncMessage({ type: 'ok', text: `Procesando archivo Entrega 4: ${file.name}...` });
    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const result = evt.target?.result;
        if (lowerName.endsWith('.xml')) {
          const res = importEntrega4MSProjectXML(String(result || ''), file.name);
          setE4SyncMessage({
            type: 'ok',
            text: `MS Project XML leído (${res.data.tareasProject.length} tareas ejecutables con precedencias FC/CC/FF y ruta crítica).`
          });
        } else if (lowerName.endsWith('.csv')) {
          const res = importEntrega4CSV(String(result || ''), file.name);
          const updated =
            res.updatedSections.length > 0
              ? res.updatedSections.join(', ')
              : 'Ninguna hoja coincidió con 4.1–4.4';
          setE4SyncMessage({
            type: res.updatedSections.length > 0 ? 'ok' : 'err',
            text: `CSV Entrega 4 (${file.name}): ${updated}.`
          });
        } else {
          const wb = XLSX.read(result, { type: 'binary' });
          const res = importEntrega4Workbook(wb, file.name);
          const updated =
            res.updatedSections.length > 0
              ? res.updatedSections.join(', ')
              : `Hojas detectadas (${wb.SheetNames.join(', ')}), sin columnas reconocidas de 4.1–4.4`;
          setE4SyncMessage({
            type: res.updatedSections.length > 0 ? 'ok' : 'err',
            text: `Excel E4 leído (${wb.SheetNames.length} pestañas). Actualizado: ${updated}.`
          });
        }
      } catch (err: any) {
        setE4SyncMessage({
          type: 'err',
          text: `Error leyendo archivo Entrega 4: ${err?.message || 'Formato inválido'}`
        });
      }
    };

    if (lowerName.endsWith('.csv') || lowerName.endsWith('.xml')) {
      reader.readAsText(file);
    } else {
      reader.readAsBinaryString(file);
    }
  };

  const handleE4Reset = () => {
    resetEntrega4Baseline();
    setE4SheetsInputUrl('');
    setE4SyncMessage({
      type: 'ok',
      text: 'Datos base de Entrega 4 y precios APU restaurados.'
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/85 backdrop-blur-sm animate-fadeIn">
      <div className="bg-slate-900 border border-slate-700 w-full max-w-6xl h-[92vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden text-slate-200">
        {/* Modal Header */}
        <div className="px-4 py-3.5 bg-slate-950 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-cyan-950 text-cyan-400 border border-cyan-800/60">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-white flex flex-wrap items-center gap-2">
                <span>Inspector de Libro OLED · Hipervínculos Técnicos</span>
                <span className="text-[10px] bg-emerald-950 text-emerald-400 border border-emerald-800 px-2 py-0.5 rounded font-mono">
                  100% Sin Truncamientos
                </span>
                {oledModalState.contextTitle && (
                  <span className="text-[10px] bg-cyan-950 text-cyan-300 border border-cyan-800 px-2 py-0.5 rounded font-mono">
                    Origen: {oledModalState.contextTitle}
                  </span>
                )}
              </h2>
              <p className="text-[11px] text-slate-400 font-mono">
                Fuente activa: <span className="text-cyan-300">{masterSyncResult?.fileName || 'CANTIDADES__31ccc25d'}</span> · 4,973.96 m³ · 318,032.92 kg · 63.94 kg/m³
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <PortableHtmlExportMenu masterSyncResult={masterSyncResult} compact />

            <div className="relative hidden sm:block">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Filtrar filas en la hoja activa..."
                value={searchTerm}
                onChange={(e) => setOledFilterQuery(e.target.value)}
                className="bg-slate-900 border border-slate-700 pl-8 pr-3 py-1.5 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 w-64"
              />
            </div>

            <button
              onClick={handleClose}
              className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition cursor-pointer"
              title="Cerrar Inspector OLED"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Navigation Sheet Tabs */}
        <div className="flex overflow-x-auto border-b border-slate-800 bg-slate-950/70 px-3 pt-2 gap-1 text-xs no-scrollbar shrink-0">
          {SHEET_TABS.map((tab) => {
            const Icon = tab.icon;
            const isSelected = activeSheet === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setOledSheetTab(tab.id)}
                className={`px-3 py-2 border-b-2 font-semibold flex items-center gap-1.5 whitespace-nowrap transition cursor-pointer ${
                  isSelected
                    ? 'border-cyan-400 text-cyan-300 bg-slate-900/90 rounded-t-lg'
                    : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/40 rounded-t-lg'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Mobile Search Bar */}
        <div className="sm:hidden px-4 py-2 bg-slate-950/50 border-b border-slate-800">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Filtrar filas..."
              value={searchTerm}
              onChange={(e) => setOledFilterQuery(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 pl-8 pr-3 py-1.5 rounded-lg text-xs text-white focus:outline-none focus:border-cyan-500"
            />
          </div>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {/* HOJA 1: CANTIDADES */}
          {activeSheet === 'cantidades' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs text-slate-300 font-mono">
                  Mostrando <strong>{filteredCantidades.length}</strong> de {activeCantidades.length} partidas oficiales · Base 12,255.00 m²
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setShowRawJson(!showRawJson)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition cursor-pointer ${
                      showRawJson
                        ? 'bg-cyan-950 border-cyan-700 text-cyan-300'
                        : 'bg-slate-800 border-slate-700 text-slate-300 hover:text-white'
                    }`}
                  >
                    <Code2 className="w-3.5 h-3.5" />
                    <span>{showRawJson ? 'Ver Tabla Estructurada' : 'Ver JSON OLED Crudo'}</span>
                  </button>
                  <button
                    onClick={handleCopyJson}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-xs font-medium rounded-lg text-white transition border border-slate-700 cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copiado' : 'Copiar JSON'}</span>
                  </button>
                  <button
                    onClick={handleDownloadJson}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-cyan-700 hover:bg-cyan-600 text-xs font-medium rounded-lg text-white transition cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Descargar .JSON</span>
                  </button>
                </div>
              </div>

              {showRawJson ? (
                <div className="text-[11px] font-mono bg-slate-950 p-4 rounded-xl border border-slate-800 max-h-[55vh] overflow-auto text-cyan-300 leading-relaxed">
                  <pre>{JSON.stringify(MASTER_OLED_DATABASE, null, 2)}</pre>
                </div>
              ) : (
                <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs text-slate-300">
                      <thead className="bg-slate-900 text-slate-400 uppercase font-mono text-[11px] border-b border-slate-800">
                        <tr>
                          <th className="p-3">Sistema</th>
                          <th className="p-3">Elemento Constructivo</th>
                          <th className="p-3 text-right">Concreto (m³)</th>
                          <th className="p-3 text-right">Acero (kg)</th>
                          <th className="p-3 text-right">m³/m²</th>
                          <th className="p-3 text-right">kg/m²</th>
                          <th className="p-3 text-right">Tenor (kg/m³)</th>
                          <th className="p-3 text-center">f'c</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/70">
                        {filteredCantidades.map((row, idx) => (
                          <tr key={idx} className="hover:bg-slate-900/60">
                            <td className="p-3 font-mono text-[11px]">
                              <span className={row.sistema === 'Subestructura' ? 'text-amber-400 font-bold' : 'text-cyan-400 font-bold'}>
                                {row.sistema}
                              </span>
                            </td>
                            <td className="p-3">
                              <div className="font-semibold text-white">{row.elemento}</div>
                              <div className="text-[11px] text-slate-400">{row.detallesTecnicos}</div>
                            </td>
                            <td className="p-3 text-right font-mono tabular-nums text-emerald-400 font-semibold">
                              {row.concretoM3.toLocaleString('es-CO', { minimumFractionDigits: 3, maximumFractionDigits: 3 })}
                            </td>
                            <td className="p-3 text-right font-mono tabular-nums text-cyan-300 font-semibold">
                              {row.aceroKg.toLocaleString('es-CO', { minimumFractionDigits: 3, maximumFractionDigits: 3 })}
                            </td>
                            <td className="p-3 text-right font-mono tabular-nums text-slate-300">
                              {row.tenorConcretoM3M2.toFixed(4)}
                            </td>
                            <td className="p-3 text-right font-mono tabular-nums text-slate-300">
                              {row.tenorAceroKgM2.toFixed(3)}
                            </td>
                            <td className="p-3 text-right font-mono tabular-nums text-amber-300 font-bold">
                              {row.tenorEspecificoKgM3.toFixed(3)}
                            </td>
                            <td className="p-3 text-center font-mono text-[11px] text-blue-300">
                              {row.fcMPa}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                      <tfoot className="bg-slate-900 border-t-2 border-slate-700 font-mono text-xs font-bold text-white">
                        <tr>
                          <td className="p-3" colSpan={2}>
                            TOTALES CONSOLIDADOS PROYECTO (12,738 m² brutos · 12,255 m² base)
                          </td>
                          <td className="p-3 text-right tabular-nums text-emerald-400">
                            {totalConc.toLocaleString('es-CO', { minimumFractionDigits: 4, maximumFractionDigits: 4 })} m³
                          </td>
                          <td className="p-3 text-right tabular-nums text-cyan-300">
                            {totalAcero.toLocaleString('es-CO', { minimumFractionDigits: 4, maximumFractionDigits: 4 })} kg
                          </td>
                          <td className="p-3 text-right tabular-nums">
                            {(totalConc / (masterSyncResult?.areaBaseM2 || proyecto.areaHabitableTotalM2)).toFixed(4)}
                          </td>
                          <td className="p-3 text-right tabular-nums">
                            {(totalAcero / (masterSyncResult?.areaBaseM2 || proyecto.areaHabitableTotalM2)).toFixed(4)}
                          </td>
                          <td className="p-3 text-right tabular-nums text-amber-300">
                            {(totalConc > 0 ? totalAcero / totalConc : 0).toFixed(4)}
                          </td>
                          <td className="p-3 text-center">21-42 MPa</td>
                        </tr>
                      </tfoot>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* HOJA 2: SECTORIZACIÓN & MUROS */}
          {activeSheet === 'sectorizacion' && (
            <div className="space-y-5">
              <div>
                <h3 className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-bold mb-2">
                  Tabla 2A · Delimitación de Frentes de Trabajo (Ejes 1 a 34)
                </h3>
                <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-x-auto">
                  <table className="w-full text-left text-xs text-slate-300">
                    <thead className="bg-slate-900 text-slate-400 font-mono text-[11px] uppercase border-b border-slate-800">
                      <tr>
                        <th className="p-3">Frente</th>
                        <th className="p-3">Ejes</th>
                        <th className="p-3">Descripción</th>
                        <th className="p-3 text-right">Área Bruta (m²)</th>
                        <th className="p-3 text-right">Buitrones (m²)</th>
                        <th className="p-3 text-right">Área Neta (m²)</th>
                        <th className="p-3 text-right">Muros/Nivel</th>
                        <th className="p-3 text-right">Conc. Piso (m³)</th>
                        <th className="p-3 text-right">Acero Piso (kg)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/70">
                      {frentesTrabajo.map((fr) => (
                        <tr key={fr.frente} className="hover:bg-slate-900/60">
                          <td className="p-3 font-mono font-bold text-cyan-300">{fr.frente}</td>
                          <td className="p-3 font-mono">{fr.ejes}</td>
                          <td className="p-3 text-white">{fr.descripcion}</td>
                          <td className="p-3 text-right font-mono tabular-nums">{fr.areaBrutaM2.toFixed(2)}</td>
                          <td className="p-3 text-right font-mono tabular-nums text-rose-400">{fr.vacioBuitronesM2.toFixed(2)}</td>
                          <td className="p-3 text-right font-mono tabular-nums text-emerald-400 font-bold">{fr.areaNetaLosaM2.toFixed(2)}</td>
                          <td className="p-3 text-right font-mono tabular-nums">{fr.murosPorNivel}</td>
                          <td className="p-3 text-right font-mono tabular-nums text-emerald-300">{fr.volumenConcretoPisoM3.toFixed(2)}</td>
                          <td className="p-3 text-right font-mono tabular-nums text-cyan-300">{fr.aceroKgPiso.toLocaleString('es-CO', { minimumFractionDigits: 2 })}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-bold mb-2">
                  Tabla 2B · Matriz Completa de Muros y Pantallas ({filteredMuros.length} de {activeMuros.length} Tipologías)
                </h3>
                <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-x-auto">
                  <table className="w-full text-left text-xs text-slate-300">
                    <thead className="bg-slate-900 text-slate-400 font-mono text-[11px] uppercase border-b border-slate-800">
                      <tr>
                        <th className="p-2.5">Código</th>
                        <th className="p-2.5">Descripción</th>
                        <th className="p-2.5 text-right">Esp. (m)</th>
                        <th className="p-2.5 text-right">Long. (m)</th>
                        <th className="p-2.5 text-right">Alt. (m)</th>
                        <th className="p-2.5 text-center">f'c</th>
                        <th className="p-2.5">Frente / Ejes</th>
                        <th className="p-2.5 text-right">Cant/Piso</th>
                        <th className="p-2.5 text-right">Total 19P</th>
                        <th className="p-2.5">Refuerzo</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/70">
                      {filteredMuros.map((m) => (
                        <tr key={m.codigo} className="hover:bg-slate-900/60">
                          <td className="p-2.5 font-mono font-bold text-cyan-400">{m.codigo}</td>
                          <td className="p-2.5 text-white">{m.descripcion}</td>
                          <td className="p-2.5 text-right font-mono tabular-nums">{m.espesorM.toFixed(2)}</td>
                          <td className="p-2.5 text-right font-mono tabular-nums">{m.longitudM.toFixed(2)}</td>
                          <td className="p-2.5 text-right font-mono tabular-nums">{m.alturaPisoM.toFixed(2)}</td>
                          <td className="p-2.5 text-center font-mono text-blue-300">{m.fcMPa}</td>
                          <td className="p-2.5 font-mono text-[11px]">{m.frente} · {m.ejesUbicacion}</td>
                          <td className="p-2.5 text-right font-mono tabular-nums">{m.cantidadPorNivel}</td>
                          <td className="p-2.5 text-right font-mono tabular-nums font-bold text-cyan-300">{m.total19Niveles}</td>
                          <td className="p-2.5 font-mono text-[11px] text-slate-400">{m.tipoRefuerzo}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* HOJA 3: PILAS (40) & VIGAS VF */}
          {activeSheet === 'cimentacion' && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-5 gap-2">
                {tipologiasPilas.map((tp) => (
                  <div key={tp.tipologia} className="bg-slate-950 border border-slate-800 p-3 rounded-xl text-xs font-mono">
                    <div className="text-cyan-400 font-bold">{tp.tipologia}</div>
                    <div className="text-slate-400 text-[10px] mb-1">{tp.cantidad} pilas · {tp.diametroFuste}/{tp.diametroBase}</div>
                    <div className="text-emerald-400 font-bold tabular-nums">{tp.concretoTotalM3.toFixed(2)} m³</div>
                    <div className="text-cyan-300 tabular-nums">{tp.aceroTotalKg.toLocaleString('es-CO', { minimumFractionDigits: 2 })} kg</div>
                  </div>
                ))}
              </div>

              <div>
                <h3 className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-bold mb-2">
                  Tabla 3A · Desglose Completo de las 40 Pilas Profundas ({filteredPilas.length} de 40)
                </h3>
                <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-x-auto">
                  <table className="w-full text-left text-xs text-slate-300">
                    <thead className="bg-slate-900 text-slate-400 font-mono text-[11px] uppercase border-b border-slate-800">
                      <tr>
                        <th className="p-2.5">Código</th>
                        <th className="p-2.5">Eje / Frente</th>
                        <th className="p-2.5 text-right">Prof. (m)</th>
                        <th className="p-2.5">Geometría Base</th>
                        <th className="p-2.5 text-right">Concreto (m³)</th>
                        <th className="p-2.5 text-right">Acero (kg)</th>
                        <th className="p-2.5">Refuerzo Longitudinal</th>
                        <th className="p-2.5">Estribado</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/70">
                      {filteredPilas.map((p) => (
                        <tr key={p.codigo} className="hover:bg-slate-900/60">
                          <td className="p-2.5 font-mono font-bold text-cyan-400">{p.codigo}</td>
                          <td className="p-2.5 font-mono text-[11px]">{p.eje} · {p.frente}</td>
                          <td className="p-2.5 text-right font-mono tabular-nums">{p.profundidadM.toFixed(2)}</td>
                          <td className="p-2.5 font-mono text-[11px] text-amber-300">{p.geometriaTipo}</td>
                          <td className="p-2.5 text-right font-mono tabular-nums text-emerald-400 font-bold">{p.concretoM3.toFixed(2)}</td>
                          <td className="p-2.5 text-right font-mono tabular-nums text-cyan-300 font-bold">{p.aceroKg.toLocaleString('es-CO', { minimumFractionDigits: 2 })}</td>
                          <td className="p-2.5 font-mono text-[11px]">{p.refuerzoLongitudinal}</td>
                          <td className="p-2.5 font-mono text-[11px] text-slate-400">{p.refuerzoTransversal}</td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot className="bg-slate-900 font-mono text-xs font-bold text-white border-t border-slate-700">
                      <tr>
                        <td className="p-2.5" colSpan={4}>TOTAL PILAS FILTRADAS ({filteredPilas.length} un)</td>
                        <td className="p-2.5 text-right tabular-nums text-emerald-400">
                          {filteredPilas.reduce((a, b) => a + b.concretoM3, 0).toFixed(2)} m³
                        </td>
                        <td className="p-2.5 text-right tabular-nums text-cyan-300">
                          {filteredPilas.reduce((a, b) => a + b.aceroKg, 0).toLocaleString('es-CO', { minimumFractionDigits: 2 })} kg
                        </td>
                        <td className="p-2.5" colSpan={2}>Oficial CANTIDADES: 706.00 m³ · 44,524.32 kg</td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold mb-2">
                  Tabla 3B · Desglose Completo de Vigas de Cimentación VF ({filteredVigas.length} registros)
                </h3>
                <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-x-auto">
                  <table className="w-full text-left text-xs text-slate-300">
                    <thead className="bg-slate-900 text-slate-400 font-mono text-[11px] uppercase border-b border-slate-800">
                      <tr>
                        <th className="p-2.5">Código</th>
                        <th className="p-2.5">Tipo / Eje</th>
                        <th className="p-2.5 text-center">Frente</th>
                        <th className="p-2.5 text-right">Sección (m)</th>
                        <th className="p-2.5 text-right">Long. (m)</th>
                        <th className="p-2.5 text-right">Concreto (m³)</th>
                        <th className="p-2.5 text-right">Acero (kg)</th>
                        <th className="p-2.5">Acero Longitudinal</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/70">
                      {filteredVigas.map((v) => (
                        <tr key={v.codigo} className="hover:bg-slate-900/60">
                          <td className="p-2.5 font-mono font-bold text-amber-300">{v.codigo}</td>
                          <td className="p-2.5 text-[11px]">
                            <div className="text-white font-semibold">{v.eje}</div>
                            <div className="text-slate-400">{v.tipo}</div>
                          </td>
                          <td className="p-2.5 text-center font-mono text-[11px]">{v.frente}</td>
                          <td className="p-2.5 text-right font-mono tabular-nums">{v.anchoM.toFixed(2)}×{v.peralteM.toFixed(2)}</td>
                          <td className="p-2.5 text-right font-mono tabular-nums">{v.longitudM.toFixed(2)}</td>
                          <td className="p-2.5 text-right font-mono tabular-nums text-emerald-400 font-bold">{v.concretoM3.toFixed(2)}</td>
                          <td className="p-2.5 text-right font-mono tabular-nums text-cyan-300 font-bold">{v.aceroKg.toLocaleString('es-CO', { minimumFractionDigits: 2 })}</td>
                          <td className="p-2.5 font-mono text-[11px] text-slate-300">{v.aceroLongitudinal}</td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot className="bg-slate-900 font-mono text-xs font-bold text-white border-t border-slate-700">
                      <tr>
                        <td className="p-2.5" colSpan={5}>TOTAL VIGAS VF FILTRADAS ({filteredVigas.length} ítems)</td>
                        <td className="p-2.5 text-right tabular-nums text-emerald-400">
                          {filteredVigas.reduce((a, b) => a + b.concretoM3, 0).toFixed(2)} m³
                        </td>
                        <td className="p-2.5 text-right tabular-nums text-cyan-300">
                          {filteredVigas.reduce((a, b) => a + b.aceroKg, 0).toLocaleString('es-CO', { minimumFractionDigits: 2 })} kg
                        </td>
                        <td className="p-2.5">Oficial CANTIDADES: 562.01 m³ · 69,539.24 kg</td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* HOJA 4: EXCAVACIÓN & FORMALETA */}
          {activeSheet === 'excavacion_formaleta' && (
            <div className="space-y-5">
              <div>
                <h3 className="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold mb-2">
                  Tabla 4A · Movimiento de Tierras y Excavación ({filteredExcavacion.length} de {EXCAVACION_ITEMS.length} ítems · {TOTALES_EXCAVACION.volumenBancoTotalM3.toLocaleString('es-CO')} m³ Banco)
                </h3>
                <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-x-auto">
                  <table className="w-full text-left text-xs text-slate-300">
                    <thead className="bg-slate-900 text-slate-400 font-mono text-[11px] uppercase border-b border-slate-800">
                      <tr>
                        <th className="p-2.5">Código</th>
                        <th className="p-2.5">Actividad</th>
                        <th className="p-2.5">Frente / Ejes</th>
                        <th className="p-2.5 text-right">Banco (m³)</th>
                        <th className="p-2.5 text-right">Suelto (m³)</th>
                        <th className="p-2.5 text-center">Viajes 15m³</th>
                        <th className="p-2.5">Rendimiento / Equipo</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/70">
                      {filteredExcavacion.map((item) => (
                        <tr key={item.id} className="hover:bg-slate-900/60">
                          <td className="p-2.5 font-mono font-bold text-amber-400">{item.id}</td>
                          <td className="p-2.5 text-white">{item.actividad}</td>
                          <td className="p-2.5 font-mono text-[11px]">{item.frente} · {item.ejes}</td>
                          <td className="p-2.5 text-right font-mono tabular-nums text-amber-300 font-bold">{item.volumenBancoM3.toFixed(2)}</td>
                          <td className="p-2.5 text-right font-mono tabular-nums text-cyan-300 font-bold">{item.volumenSueltoM3.toFixed(2)}</td>
                          <td className="p-2.5 text-center font-mono tabular-nums">{item.viajesVolqueta15M3 || '—'}</td>
                          <td className="p-2.5 text-[11px] text-slate-400">{item.rendimientoCuadrilla} · {item.equipoPrincipal}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-mono uppercase tracking-wider text-purple-400 font-bold mb-2">
                  Tabla 4B · Formaleta y Encofrados de Vaciado ({filteredFormaleta.length} sistemas · {TOTALES_FORMALETA.areaContactoTotalEdificioM2.toLocaleString('es-CO')} m² Totales)
                </h3>
                <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-x-auto">
                  <table className="w-full text-left text-xs text-slate-300">
                    <thead className="bg-slate-900 text-slate-400 font-mono text-[11px] uppercase border-b border-slate-800">
                      <tr>
                        <th className="p-2.5">Elemento</th>
                        <th className="p-2.5">Sistema</th>
                        <th className="p-2.5 text-right">Área Piso (m²)</th>
                        <th className="p-2.5 text-center">Niveles</th>
                        <th className="p-2.5 text-right">Área Total (m²)</th>
                        <th className="p-2.5 text-center">Desencofre</th>
                        <th className="p-2.5 text-right">Desmoldante (Gal/p)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/70">
                      {filteredFormaleta.map((f) => (
                        <tr key={f.id} className="hover:bg-slate-900/60">
                          <td className="p-2.5 font-semibold text-purple-300">{f.elemento}</td>
                          <td className="p-2.5 text-[11px]">{f.tipoEncofrado}</td>
                          <td className="p-2.5 text-right font-mono tabular-nums">{f.areaContactoPisoM2.toFixed(2)}</td>
                          <td className="p-2.5 text-center font-mono tabular-nums">{f.totalPisos}</td>
                          <td className="p-2.5 text-right font-mono tabular-nums font-bold text-purple-300">{f.areaContactoTotalM2.toLocaleString('es-CO')}</td>
                          <td className="p-2.5 text-center font-mono">{f.tiempoDesencofradoHoras} h ({f.resistenciaDesencofradoMPa} MPa)</td>
                          <td className="p-2.5 text-right font-mono tabular-nums text-amber-300">{f.consumoDesmoldanteGalPorPiso.toFixed(1)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* HOJA 5: LOSAS (20 NIVELES) & MALLAS */}
          {activeSheet === 'despieces_mallas' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs font-mono">
                <div className="bg-slate-950 border border-slate-800 p-3 rounded-xl">
                  <div className="text-slate-400 text-[10px]">PANEL ESTÁNDAR</div>
                  <div className="text-white font-bold">{modulacionMallas.panelEstandar.dimensiones} ({modulacionMallas.panelEstandar.areaPanelM2} m²)</div>
                </div>
                <div className="bg-slate-950 border border-slate-800 p-3 rounded-xl">
                  <div className="text-slate-400 text-[10px]">LECHO SUPERIOR</div>
                  <div className="text-cyan-300 font-bold">Malla D-106 ({modulacionMallas.panelEstandar.pesoD106KgM2} kg/m²)</div>
                </div>
                <div className="bg-slate-950 border border-slate-800 p-3 rounded-xl">
                  <div className="text-slate-400 text-[10px]">LECHO INFERIOR</div>
                  <div className="text-emerald-300 font-bold">Malla D-84 ({modulacionMallas.panelEstandar.pesoD84KgM2} kg/m²)</div>
                </div>
                <div className="bg-slate-950 border border-slate-800 p-3 rounded-xl">
                  <div className="text-slate-400 text-[10px]">CONSOLIDADO 20 LOSAS</div>
                  <div className="text-amber-300 font-bold">1,309.14 m³ · 65,328.64 kg</div>
                </div>
              </div>

              <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-300">
                  <thead className="bg-slate-900 text-slate-400 font-mono text-[11px] uppercase border-b border-slate-800">
                    <tr>
                      <th className="p-2.5">Nivel</th>
                      <th className="p-2.5">Denominación</th>
                      <th className="p-2.5 text-right">Esp. (m)</th>
                      <th className="p-2.5 text-right">Área Bruta (m²)</th>
                      <th className="p-2.5 text-right">Área Neta (m²)</th>
                      <th className="p-2.5">Malla Sup. / Inf.</th>
                      <th className="p-2.5 text-right">Concreto (m³)</th>
                      <th className="p-2.5 text-right">Acero (kg)</th>
                      <th className="p-2.5 text-center">Paneles</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70">
                    {filteredLosas.map((l) => (
                      <tr key={l.codigo} className="hover:bg-slate-900/60">
                        <td className="p-2.5 font-mono font-bold text-cyan-400">{l.codigo}</td>
                        <td className="p-2.5 text-white font-medium">{l.nombre}</td>
                        <td className="p-2.5 text-right font-mono tabular-nums">{l.espesorM.toFixed(2)}</td>
                        <td className="p-2.5 text-right font-mono tabular-nums">{l.areaBrutaM2.toFixed(2)}</td>
                        <td className="p-2.5 text-right font-mono tabular-nums text-emerald-400 font-bold">{l.areaNetaM2.toFixed(2)}</td>
                        <td className="p-2.5 text-[11px] font-mono">
                          <div className="text-cyan-300">{l.mallaSuperior}</div>
                          <div className="text-slate-400">{l.mallaInferior}</div>
                        </td>
                        <td className="p-2.5 text-right font-mono tabular-nums text-emerald-300 font-bold">{l.concretoM3.toFixed(2)}</td>
                        <td className="p-2.5 text-right font-mono tabular-nums text-cyan-300 font-bold">{l.aceroKg.toLocaleString('es-CO', { minimumFractionDigits: 2 })}</td>
                        <td className="p-2.5 text-center font-mono tabular-nums">{l.panelesMalla}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="bg-slate-900 font-mono text-xs font-bold text-white border-t border-slate-700">
                    <tr>
                      <td className="p-2.5" colSpan={6}>TOTAL LOSAS FILTRADAS ({filteredLosas.length} de 20 niveles)</td>
                      <td className="p-2.5 text-right tabular-nums text-emerald-400">
                        {filteredLosas.reduce((a, b) => a + b.concretoM3, 0).toFixed(2)} m³
                      </td>
                      <td className="p-2.5 text-right tabular-nums text-cyan-300">
                        {filteredLosas.reduce((a, b) => a + b.aceroKg, 0).toLocaleString('es-CO', { minimumFractionDigits: 2 })} kg
                      </td>
                      <td className="p-2.5 text-center tabular-nums">
                        {filteredLosas.reduce((a, b) => a + b.panelesMalla, 0)} un
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
          )}

          {/* HOJA 6: TENORES & RENDIMIENTOS */}
          {activeSheet === 'tenores_rendimientos' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold">
                  Tabla 6A · Tenores por Subsistema (Base {areaBase.toLocaleString('es-CO')} m²)
                </h3>
                <div className="flex bg-slate-950 border border-slate-800 p-1 rounded-lg text-xs font-mono">
                  <button
                    onClick={() => setAreaBaseTenor('neta')}
                    className={`px-2.5 py-1 rounded cursor-pointer ${areaBaseTenor === 'neta' ? 'bg-emerald-600 text-white font-bold' : 'text-slate-400'}`}
                  >
                    12,255 m² (Base Oficial)
                  </button>
                  <button
                    onClick={() => setAreaBaseTenor('bruta')}
                    className={`px-2.5 py-1 rounded cursor-pointer ${areaBaseTenor === 'bruta' ? 'bg-cyan-600 text-white font-bold' : 'text-slate-400'}`}
                  >
                    12,738 m² (Bruta)
                  </button>
                </div>
              </div>

              <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-300">
                  <thead className="bg-slate-900 text-slate-400 font-mono text-[11px] uppercase border-b border-slate-800">
                    <tr>
                      <th className="p-2.5">Subsistema</th>
                      <th className="p-2.5 text-right">Concreto (m³)</th>
                      <th className="p-2.5 text-right">Acero (kg)</th>
                      <th className="p-2.5 text-right">Tenor Esp. (kg/m³)</th>
                      <th className="p-2.5 text-right">Acero / Área (kg/m²)</th>
                      <th className="p-2.5 text-right">Concreto / Área (m³/m²)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70">
                    {filteredCantidades.map((item, idx) => (
                      <tr key={idx} className="hover:bg-slate-900/60">
                        <td className="p-2.5 font-semibold text-white">{item.elemento}</td>
                        <td className="p-2.5 text-right font-mono tabular-nums text-emerald-400">{item.concretoM3.toFixed(3)}</td>
                        <td className="p-2.5 text-right font-mono tabular-nums text-cyan-300">{item.aceroKg.toLocaleString('es-CO', { minimumFractionDigits: 2 })}</td>
                        <td className="p-2.5 text-right font-mono tabular-nums text-amber-300 font-bold">{(item.concretoM3 > 0 ? item.aceroKg / item.concretoM3 : 0).toFixed(2)}</td>
                        <td className="p-2.5 text-right font-mono tabular-nums">{(item.aceroKg / areaBase).toFixed(3)}</td>
                        <td className="p-2.5 text-right font-mono tabular-nums">{(item.concretoM3 / areaBase).toFixed(4)}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="bg-slate-900 font-mono text-xs font-bold text-white border-t border-slate-700">
                    <tr>
                      <td className="p-2.5">CONSOLIDADO GLOBAL</td>
                      <td className="p-2.5 text-right tabular-nums text-emerald-400">{totalConc.toFixed(2)} m³</td>
                      <td className="p-2.5 text-right tabular-nums text-cyan-300">{totalAcero.toLocaleString('es-CO', { minimumFractionDigits: 2 })} kg</td>
                      <td className="p-2.5 text-right tabular-nums text-amber-300">{(totalConc > 0 ? totalAcero / totalConc : 0).toFixed(2)} kg/m³</td>
                      <td className="p-2.5 text-right tabular-nums">{(totalAcero / areaBase).toFixed(2)} kg/m²</td>
                      <td className="p-2.5 text-right tabular-nums">{(totalConc / areaBase).toFixed(4)} m³/m²</td>
                    </tr>
                  </tfoot>
                </table>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="bg-slate-950 border border-slate-800 p-3.5 rounded-xl space-y-1">
                  <div className="font-mono text-cyan-400 font-bold">Cuadrilla Acero ({programaCuadrillasFormaleta.cuadrillaAcero.semanas})</div>
                  <div className="text-white font-semibold">{programaCuadrillasFormaleta.cuadrillaAcero.personal}</div>
                  <div className="text-slate-400">{programaCuadrillasFormaleta.cuadrillaAcero.responsabilidad}</div>
                  <div className="font-mono text-amber-300">{programaCuadrillasFormaleta.cuadrillaAcero.ritmoKgDia}</div>
                </div>
                <div className="bg-slate-950 border border-slate-800 p-3.5 rounded-xl space-y-1">
                  <div className="font-mono text-amber-400 font-bold">Cuadrilla Encofrado & Concreto ({programaCuadrillasFormaleta.cuadrillaEncofradoConcreto.semanas})</div>
                  <div className="text-white font-semibold">{programaCuadrillasFormaleta.cuadrillaEncofradoConcreto.personal}</div>
                  <div className="text-slate-400">{programaCuadrillasFormaleta.cuadrillaEncofradoConcreto.responsabilidad}</div>
                  <div className="font-mono text-emerald-300">{programaCuadrillasFormaleta.cuadrillaEncofradoConcreto.ritmoM2Dia}</div>
                </div>
              </div>
            </div>
          )}

          {/* HOJA 7: SUMINISTROS & ACERO */}
          {activeSheet === 'suministros' && (
            <div className="space-y-5">
              <div>
                <h3 className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-bold mb-2">
                  Tabla 7A · Matriz de Acero por Diámetros (Total Verificado: {activeAceros.reduce((s, x) => s + x.totalProyectoKg, 0).toLocaleString('es-CO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} kg)
                </h3>
                <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-x-auto">
                  <table className="w-full text-left text-xs text-slate-300">
                    <thead className="bg-slate-900 text-slate-400 font-mono text-[11px] uppercase border-b border-slate-800">
                      <tr>
                        <th className="p-2.5">Designación</th>
                        <th className="p-2.5 text-center">Diámetro</th>
                        <th className="p-2.5 text-right">Subestructura (kg)</th>
                        <th className="p-2.5 text-right">Superestructura (kg)</th>
                        <th className="p-2.5 text-right">Total (kg)</th>
                        <th className="p-2.5">Control de Compra</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/70">
                      {filteredAceros.map((a) => (
                        <tr key={a.designacion} className="hover:bg-slate-900/60">
                          <td className="p-2.5 font-mono font-bold text-cyan-300">{a.designacion}</td>
                          <td className="p-2.5 text-center font-mono">{a.diametroPulg} ({a.diametroMm}mm)</td>
                          <td className="p-2.5 text-right font-mono tabular-nums text-emerald-400">{a.infraestructuraKg.toLocaleString('es-CO', { minimumFractionDigits: 2 })}</td>
                          <td className="p-2.5 text-right font-mono tabular-nums text-cyan-300">{a.superestructuraKg.toLocaleString('es-CO', { minimumFractionDigits: 2 })}</td>
                          <td className="p-2.5 text-right font-mono tabular-nums font-bold text-white">{a.totalProyectoKg.toLocaleString('es-CO', { minimumFractionDigits: 2 })}</td>
                          <td className="p-2.5 text-[11px] text-slate-400">{a.estatusYDestino}</td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot className="bg-slate-900 font-mono text-xs font-bold text-white border-t border-slate-700">
                      <tr>
                        <td className="p-2.5" colSpan={2}>TOTAL ACERO PROYECTO</td>
                        <td className="p-2.5 text-right tabular-nums text-emerald-400">
                          {filteredAceros.reduce((s, x) => s + x.infraestructuraKg, 0).toLocaleString('es-CO', { minimumFractionDigits: 2 })} kg
                        </td>
                        <td className="p-2.5 text-right tabular-nums text-cyan-300">
                          {filteredAceros.reduce((s, x) => s + x.superestructuraKg, 0).toLocaleString('es-CO', { minimumFractionDigits: 2 })} kg
                        </td>
                        <td className="p-2.5 text-right tabular-nums text-white">
                          {filteredAceros.reduce((s, x) => s + x.totalProyectoKg, 0).toLocaleString('es-CO', { minimumFractionDigits: 2 })} kg
                        </td>
                        <td className="p-2.5">318.03 Toneladas Oficiales</td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-bold mb-2">
                  Tabla 7B · Programa de Suministros de Insumos y Materias Primas (+5% Holgura)
                </h3>
                <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-x-auto">
                  <table className="w-full text-left text-xs text-slate-300">
                    <thead className="bg-slate-900 text-slate-400 font-mono text-[10px] uppercase border-b border-slate-800">
                      <tr>
                        <th className="p-2">Elemento / Frente</th>
                        <th className="p-2 text-right">Conc. Neto (m³)</th>
                        <th className="p-2 text-right">Acero Neto (kg)</th>
                        <th className="p-2 text-right">Cemento (Sacos)</th>
                        <th className="p-2 text-right">Grava (Ton)</th>
                        <th className="p-2 text-right">Arena (Ton)</th>
                        <th className="p-2 text-right">Agua (L)</th>
                        <th className="p-2 text-right">Aditivo (L)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/70">
                      {filteredSuministrosFrentes.map((s) => (
                        <tr key={s.id} className="hover:bg-slate-900/60">
                          <td className="p-2">
                            <div className="font-semibold text-white">{s.elementoConstructivo}</div>
                            <div className="text-[10px] text-slate-400 font-mono">{s.frenteEjeControl}</div>
                          </td>
                          <td className="p-2 text-right font-mono tabular-nums text-emerald-400">{s.concretoNetoM3.toFixed(2)}</td>
                          <td className="p-2 text-right font-mono tabular-nums text-cyan-300">{s.aceroNetoKg.toLocaleString('es-CO', { minimumFractionDigits: 2 })}</td>
                          <td className="p-2 text-right font-mono tabular-nums">{s.cemento50kgSacos.toLocaleString('es-CO')}</td>
                          <td className="p-2 text-right font-mono tabular-nums">{s.gravaTrituradaTon.toFixed(2)}</td>
                          <td className="p-2 text-right font-mono tabular-nums">{s.arenaLavadaTon.toFixed(2)}</td>
                          <td className="p-2 text-right font-mono tabular-nums">{s.aguaPotableLitros.toLocaleString('es-CO')}</td>
                          <td className="p-2 text-right font-mono tabular-nums">{s.aditivoSuperplastificanteLitros.toLocaleString('es-CO')}</td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot className="bg-slate-900 font-mono text-xs font-bold text-white border-t border-slate-700">
                      <tr>
                        <td className="p-2">{totalesSuministrosGenerales.elementoConstructivo}</td>
                        <td className="p-2 text-right tabular-nums text-emerald-400">{totalesSuministrosGenerales.concretoNetoM3.toFixed(2)}</td>
                        <td className="p-2 text-right tabular-nums text-cyan-300">{totalesSuministrosGenerales.aceroNetoKg.toLocaleString('es-CO', { minimumFractionDigits: 2 })}</td>
                        <td className="p-2 text-right tabular-nums">{totalesSuministrosGenerales.cemento50kgSacos.toLocaleString('es-CO')}</td>
                        <td className="p-2 text-right tabular-nums">{totalesSuministrosGenerales.gravaTrituradaTon.toFixed(2)}</td>
                        <td className="p-2 text-right tabular-nums">{totalesSuministrosGenerales.arenaLavadaTon.toFixed(2)}</td>
                        <td className="p-2 text-right tabular-nums">{totalesSuministrosGenerales.aguaPotableLitros.toLocaleString('es-CO')}</td>
                        <td className="p-2 text-right tabular-nums">{totalesSuministrosGenerales.aditivoSuperplastificanteLitros.toLocaleString('es-CO')}</td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5 text-xs">
                {plantaSitioStocks.map((st) => (
                  <div key={st.materiaPrima} className="bg-slate-950 border border-slate-800 p-3 rounded-xl">
                    <div className="font-bold text-white mb-1">{st.materiaPrima}</div>
                    <div className="font-mono text-[11px] text-cyan-300 tabular-nums">Piso: {st.consumoPorNivelTipo} {st.consumoUnidad}</div>
                    <div className="font-mono text-[11px] text-amber-300 tabular-nums">Stock 3d: {st.stockMinimo3Dias} {st.stockUnidad}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* HOJA 8: CENTRO DUAL DE SINCRONIZACIÓN (CANAL A: ENTREGA 2 CANTIDADES · CANAL B: ENTREGA 3) */}
          {activeSheet === 'sync_sheets' && (
            <div className="space-y-4">
              {/* Selector Triple de Canal */}
              <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-950 border border-slate-800 rounded-xl p-3">
                <div className="flex flex-wrap gap-1.5 bg-slate-900 p-1 rounded-lg border border-slate-800">
                  <button
                    type="button"
                    onClick={() => setSyncChannel('e2')}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold transition cursor-pointer whitespace-nowrap shrink-0 ${
                      syncChannel === 'e2' ? 'bg-cyan-600 text-white' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Canal A · Entrega 2 (Cantidades)
                  </button>
                  <button
                    type="button"
                    onClick={() => setSyncChannel('e3')}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold transition cursor-pointer whitespace-nowrap shrink-0 ${
                      syncChannel === 'e3' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Canal B · Entrega 3 (3.1–3.7)
                  </button>
                  <button
                    type="button"
                    onClick={() => setSyncChannel('e4')}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold transition cursor-pointer whitespace-nowrap shrink-0 ${
                      syncChannel === 'e4' ? 'bg-rose-600 text-white' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Canal C · Entrega 4 (Project/APU/SST/5D)
                  </button>
                </div>

                <div className="text-[11px] font-mono text-slate-400 tabular-nums">
                  Cruce Activo E2→E3→E4: {entrega3CrossMetrics.concretoTotalM3.toFixed(2)} m³ · {entrega3CrossMetrics.aceroTotalTon.toFixed(2)} Ton · {entrega4CrossMetrics.duracionTotalSemanas} sem.
                </div>
              </div>

              {syncChannel === 'e2' ? (
                <div className="space-y-4">
                  {/* Conector URL Pública de Google Sheets (Entrega 2) */}
                  <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <Link2 className="w-4 h-4 text-cyan-400" />
                        <h3 className="text-sm font-bold text-white">Canal A (Entrega 2) · URL Pública Google Sheets de Cantidades</h3>
                      </div>
                      {googleSheetsUrl && (
                        <button
                          onClick={disconnectSheetsUrl}
                          className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-rose-950/70 hover:bg-rose-900 text-rose-300 border border-rose-800 text-[11px] font-mono cursor-pointer whitespace-nowrap shrink-0"
                        >
                          <Unlink className="w-3 h-3" />
                          <span>Volver a CANTIDADES__31ccc25d</span>
                        </button>
                      )}
                    </div>

                    <form onSubmit={handleGoogleSheetsSync} className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="url"
                        required
                        placeholder="https://docs.google.com/spreadsheets/d/.../edit#gid=0"
                        value={sheetsInputUrl}
                        onChange={(e) => setSheetsInputUrl(e.target.value)}
                        className="flex-1 bg-slate-900 border border-slate-700 px-3 py-2 rounded-lg text-xs text-white font-mono placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                      />
                      <button
                        type="submit"
                        disabled={isAutoSyncing}
                        className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 text-white text-xs font-bold rounded-lg flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <RefreshCw className={`w-3.5 h-3.5 ${isAutoSyncing ? 'animate-spin' : ''}`} />
                        <span>Sincronizar Sheet E2</span>
                      </button>
                    </form>

                    <p className="text-[11px] text-slate-400 leading-relaxed">
                      Esta fuente alimenta exclusivamente <strong>Entrega 2 (Cantidades, Tenores, Suministros)</strong> y provee los totales de referencia (concreto m³, acero Ton, área m²) para los cálculos cruzados de Entrega 3.
                    </p>
                  </div>

                  {/* Carga de archivo local E2 */}
                  <div className="border-2 border-dashed border-slate-700 hover:border-cyan-500 rounded-xl p-6 text-center transition bg-slate-950/50">
                    <FileSpreadsheet className="w-10 h-10 text-cyan-400 mx-auto mb-2" />
                    <h3 className="text-sm font-bold text-white mb-1">Cargar Libro Maestro Excel Multihoja o CSV (Entrega 2)</h3>
                    <p className="text-xs text-slate-400 mb-4 max-w-2xl mx-auto">
                      Admite <code className="text-cyan-300 font-mono">.xlsx, .xls, .csv</code>. Lee automáticamente las pestañas <strong>CANTIDADES</strong>, <strong>Hoja de Acero / Barras</strong> y <strong>Muros M1–M15</strong> sin afectar los canales independientes de E3/E4.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-2">
                      <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold rounded-lg transition whitespace-nowrap shrink-0">
                        <Upload className="w-4 h-4" />
                        <span>Seleccionar Archivo E2</span>
                        <input
                          type="file"
                          accept=".xlsx,.xls,.csv"
                          className="hidden"
                          onChange={handleFileUpload}
                        />
                      </label>

                      <button
                        type="button"
                        onClick={() => downloadEntrega2MasterTemplateWorkbook(masterSyncResult)}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-emerald-300 text-xs font-semibold rounded-lg border border-slate-700 transition cursor-pointer whitespace-nowrap shrink-0"
                        title="Descargar Excel con CANTIDADES, Hoja_de_Acero, Muros_M1_M15 y Losas_P01_P20"
                      >
                        <Download className="w-4 h-4" />
                        <span>Descargar Plantilla Excel E2 (.xlsx)</span>
                      </button>

                      <button
                        onClick={() => runMasterAutoSync()}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-lg border border-slate-700 transition cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <RefreshCw className={`w-4 h-4 ${isAutoSyncing ? 'animate-spin' : ''}`} />
                        <span>Re-sincronizar CANTIDADES</span>
                      </button>
                    </div>
                  </div>

                  {uploadedFileName && (
                    <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-xs flex flex-wrap items-center justify-between gap-2">
                      <span className="font-semibold text-white">Archivo E2 cargado: {uploadedFileName}</span>
                      <span className="font-mono text-emerald-400">
                        {masterSyncResult?.syncedSheets?.length
                          ? `Hojas: ${masterSyncResult.syncedSheets.join(' · ')}`
                          : 'Procesado'}
                      </span>
                    </div>
                  )}

                  {masterSyncResult?.syncWarnings && masterSyncResult.syncWarnings.length > 0 && (
                    <div className="p-3 rounded-lg border border-amber-700/60 bg-amber-950/40 text-amber-200 text-xs space-y-1">
                      <div className="font-bold flex items-center gap-1.5">
                        <AlertCircle className="w-4 h-4 shrink-0 text-amber-400" />
                        <span>Validación Estructural E2 (Muros vs Losas):</span>
                      </div>
                      {masterSyncResult.syncWarnings.map((w, idx) => (
                        <div key={idx} className="text-[11px] pl-5">{w}</div>
                      ))}
                    </div>
                  )}

                  {syncMessage && (
                    <div
                      className={`p-3 rounded-lg border text-xs flex items-start gap-2 ${
                        syncMessage.type === 'ok'
                          ? 'bg-emerald-950/40 border-emerald-700/60 text-emerald-200'
                          : 'bg-rose-950/40 border-rose-700/60 text-rose-200'
                      }`}
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{syncMessage.text}</span>
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Estado Canal B: Entrega 3 Independiente */}
                  <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3 text-xs">
                    <div>
                      <div className="font-semibold text-white">
                        Fuente Activa Entrega 3: <span className="text-indigo-300 font-mono">{entrega3SyncState.fileName}</span>
                      </div>
                      <div className="text-[11px] text-slate-400 mt-0.5">
                        {entrega3SyncState.updatedSections.length > 0
                          ? `Secciones actualizadas desde archivo: ${entrega3SyncState.updatedSections.join(' · ')}`
                          : 'Usando datos base oficiales actuales (3.1 a 3.7) hasta que subas tu archivo de Entrega 3.'}
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => downloadEntrega3TemplateWorkbook(entrega3SyncState.data)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
                        title="Descarga un Excel con las 7 hojas actuales de Entrega 3 listas para editar"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Descargar Excel Base E3 (.xlsx)</span>
                      </button>
                      {entrega3SyncState.sourceMode !== 'baseline' && (
                        <button
                          type="button"
                          onClick={handleE3Reset}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-950/70 hover:bg-rose-900 text-rose-200 border border-rose-800 text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span>Restaurar Base E3</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Conector URL Pública Google Sheets Entrega 3 */}
                  <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3">
                    <div className="flex items-center gap-2">
                      <Link2 className="w-4 h-4 text-indigo-400" />
                      <h3 className="text-sm font-bold text-white">Canal B (Entrega 3) · URL Google Sheets Propio de Logística</h3>
                    </div>

                    <form onSubmit={handleE3GoogleSheetsSync} className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="url"
                        required
                        placeholder="https://docs.google.com/spreadsheets/d/.../edit#gid=0 (Hoja Entrega 3)"
                        value={e3SheetsInputUrl}
                        onChange={(e) => setE3SheetsInputUrl(e.target.value)}
                        className="flex-1 bg-slate-900 border border-slate-700 px-3 py-2 rounded-lg text-xs text-white font-mono placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                      />
                      <button
                        type="submit"
                        disabled={isE3Syncing}
                        className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-xs font-bold rounded-lg flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <RefreshCw className={`w-3.5 h-3.5 ${isE3Syncing ? 'animate-spin' : ''}`} />
                        <span>Sincronizar Sheet E3</span>
                      </button>
                    </form>
                  </div>

                  {/* Carga de Archivo Excel Multihoja / CSV Entrega 3 */}
                  <div className="border-2 border-dashed border-slate-700 hover:border-indigo-500 rounded-xl p-6 text-center transition bg-slate-950/50">
                    <FileSpreadsheet className="w-10 h-10 text-indigo-400 mx-auto mb-2" />
                    <h3 className="text-sm font-bold text-white mb-1">Subir Archivo Excel Multihoja (.xlsx) o CSV Exclusivo de Entrega 3</h3>
                    <p className="text-xs text-slate-400 mb-4 max-w-2xl mx-auto">
                      Detecta automáticamente pestañas de <strong>3.1 Provisionales</strong>, <strong>3.2 Formaletas</strong>, <strong>3.3 Diseño</strong>, <strong>3.4 Transporte</strong>, <strong>3.5 Personal</strong>, <strong>3.6 Plantas</strong> y <strong>3.7 Flujos</strong>. Las secciones que no estén en el archivo mantienen sus valores base sin borrarse y siguen cruzándose con Entrega 2.
                    </p>
                    <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-lg transition whitespace-nowrap shrink-0">
                      <Upload className="w-4 h-4" />
                      <span>Seleccionar Archivo Entrega 3 (.xlsx / .csv)</span>
                      <input
                        type="file"
                        accept=".xlsx,.xls,.csv"
                        className="hidden"
                        onChange={handleE3FileUpload}
                      />
                    </label>
                  </div>

                  {e3SyncMessage && (
                    <div
                      className={`p-3 rounded-lg border text-xs flex items-start gap-2 ${
                        e3SyncMessage.type === 'ok'
                          ? 'bg-emerald-950/40 border-emerald-700/60 text-emerald-200'
                          : 'bg-rose-950/40 border-rose-700/60 text-rose-200'
                      }`}
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{e3SyncMessage.text}</span>
                    </div>
                  )}
                </div>
              )}

              {/* CANAL C: ENTREGA 4 (MS PROJECT XML + APU EXCEL + SST + 5D) */}
              {syncChannel === 'e4' && (
                <div className="space-y-4">
                  <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-bold text-rose-300">
                          Canal Independiente Entrega 4 · MS Project (.xml), APU (.xlsx) & SST/5D
                        </h3>
                        <p className="text-xs text-slate-400 mt-0.5">
                          Fuente activa: <strong className="text-white">{entrega4SyncState.fileName}</strong> · Duración CPM: {entrega4CrossMetrics.duracionTotalDias} días ({entrega4CrossMetrics.duracionTotalSemanas} sem.) · Costo Directo:{' '}
                          {new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(Math.round(entrega4CrossMetrics.costoDirectoTotalCOP))}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => downloadEntrega4TemplateWorkbook(entrega4SyncState.data)}
                          className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-rose-300 border border-slate-700 rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>Descargar Excel Base E4 (.xlsx)</span>
                        </button>
                        {entrega4SyncState.sourceMode !== 'baseline' && (
                          <button
                            type="button"
                            onClick={handleE4Reset}
                            className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                            <span>Restaurar Base E4</span>
                          </button>
                        )}
                      </div>
                    </div>

                    <form onSubmit={handleE4GoogleSheetsSync} className="flex flex-col sm:flex-row gap-2 pt-2 border-t border-slate-800/80">
                      <input
                        type="url"
                        value={e4SheetsInputUrl}
                        onChange={(e) => setE4SheetsInputUrl(e.target.value)}
                        placeholder="https://docs.google.com/spreadsheets/d/... (Hoja propia Entrega 4: Project / APU / SST)"
                        className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-200 placeholder-slate-500 font-mono focus:outline-none focus:border-rose-500"
                      />
                      <button
                        type="submit"
                        disabled={isE4Syncing}
                        className="px-4 py-2 bg-rose-600 hover:bg-rose-500 disabled:opacity-50 text-white text-xs font-bold rounded-lg flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <RefreshCw className={`w-3.5 h-3.5 ${isE4Syncing ? 'animate-spin' : ''}`} />
                        <span>Sincronizar Sheet E4</span>
                      </button>
                    </form>
                  </div>

                  {/* Carga de MS Project XML o Excel Multihoja Entrega 4 */}
                  <div className="border-2 border-dashed border-slate-700 hover:border-rose-500 rounded-xl p-6 text-center transition bg-slate-950/50">
                    <FileSpreadsheet className="w-10 h-10 text-rose-400 mx-auto mb-2" />
                    <h3 className="text-sm font-bold text-white mb-1">
                      Subir MS Project (.xml), Excel Multihoja (.xlsx) o CSV Exclusivo de Entrega 4
                    </h3>
                    <p className="text-xs text-slate-400 mb-4 max-w-2xl mx-auto">
                      Soporta exportación nativa XML de <strong>Microsoft Project</strong> (extrae tareas, duraciones, hitos y precedencias FC/CC/FF calculando ruta crítica) o libro Excel con pestañas <strong>4.1_Project</strong>, <strong>4.2_APU</strong>, <strong>4.3_SST</strong> y <strong>4.4_Planos_5D</strong>.
                    </p>
                    <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold rounded-lg transition whitespace-nowrap shrink-0">
                      <Upload className="w-4 h-4" />
                      <span>Seleccionar Archivo Entrega 4 (.xml / .xlsx / .csv)</span>
                      <input
                        type="file"
                        accept=".xml,.xlsx,.xls,.csv"
                        className="hidden"
                        onChange={handleE4FileUpload}
                      />
                    </label>
                  </div>

                  {e4SyncMessage && (
                    <div
                      className={`p-3 rounded-lg border text-xs flex items-start gap-2 ${
                        e4SyncMessage.type === 'ok'
                          ? 'bg-emerald-950/40 border-emerald-700/60 text-emerald-200'
                          : 'bg-rose-950/40 border-rose-700/60 text-rose-200'
                      }`}
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{e4SyncMessage.text}</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* HOJA 9: E3 PROVISIONALES, ACCESOS & TRANSPORTE */}
          {activeSheet === 'e3_provisionales_transporte' && (
            <div className="space-y-5">
              <div>
                <h3 className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-bold mb-2">
                  Tabla 9A · Numeral 3.1 Implantación de Obras Provisionales (Total: {entrega3SyncState.data.provisionales.resumen.areaImplantacionM2.toFixed(0)} m²)
                </h3>
                <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-x-auto">
                  <table className="w-full text-left text-xs text-slate-300">
                    <thead className="bg-slate-900 text-slate-400 font-mono text-[11px] uppercase border-b border-slate-800">
                      <tr>
                        <th className="p-2.5">Código</th>
                        <th className="p-2.5">Instalación Provisional</th>
                        <th className="p-2.5">Categoría</th>
                        <th className="p-2.5 text-right">Área (m²)</th>
                        <th className="p-2.5">Ubicación y Servicios</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/70">
                      {entrega3SyncState.data.provisionales.instalaciones
                        .filter((i) => matches(i.id, i.nombre, i.categoria, i.ubicacionCriterio, i.servicios, i.criterioTecnico))
                        .map((inst) => (
                          <tr key={inst.id} className="hover:bg-slate-900/60">
                            <td className="p-2.5 font-mono font-bold text-cyan-300">{inst.id}</td>
                            <td className="p-2.5">
                              <div className="font-semibold text-white">{inst.nombre}</div>
                              <div className="text-[11px] text-slate-400">{inst.criterioTecnico}</div>
                            </td>
                            <td className="p-2.5 font-mono text-[11px] text-slate-300">{inst.categoria}</td>
                            <td className="p-2.5 text-right font-mono tabular-nums font-bold text-emerald-400">{inst.areaM2.toFixed(1)}</td>
                            <td className="p-2.5 text-[11px] text-slate-300">
                              <div>{inst.ubicacionCriterio}</div>
                              <div className="text-slate-500 mt-0.5">{inst.servicios}</div>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-bold mb-2">
                  Tabla 9B · Definición de Accesos Vehicular y Peatonal
                </h3>
                <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-x-auto">
                  <table className="w-full text-left text-xs text-slate-300">
                    <thead className="bg-slate-900 text-slate-400 font-mono text-[11px] uppercase border-b border-slate-800">
                      <tr>
                        <th className="p-2.5">ID</th>
                        <th className="p-2.5">Tipo de Acceso</th>
                        <th className="p-2.5">Ubicación</th>
                        <th className="p-2.5">Ancho / Pendiente</th>
                        <th className="p-2.5">Horario y Control</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/70">
                      {entrega3SyncState.data.provisionales.accesos
                        .filter((a) => matches(a.id, a.tipo, a.ubicacion, a.anchoLibreM, a.controlAcceso))
                        .map((acc) => (
                          <tr key={acc.id} className="hover:bg-slate-900/60">
                            <td className="p-2.5 font-mono font-bold text-cyan-300">{acc.id}</td>
                            <td className="p-2.5 font-semibold text-white">{acc.tipo}</td>
                            <td className="p-2.5 text-slate-300">{acc.ubicacion}</td>
                            <td className="p-2.5 font-mono text-[11px] text-amber-300">{acc.anchoLibreM} · Pend. {acc.pendienteMax}</td>
                            <td className="p-2.5 text-[11px] text-slate-300">
                              <div>{acc.horarioOperacion}</div>
                              <div className="text-slate-500">{acc.controlAcceso}</div>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold mb-2">
                  Tabla 9C · Numeral 3.4 Equipo de Transporte (Torre Grúa + Bomba · {entrega3CrossMetrics.horasBombeoNetas.toFixed(1)} h bombeo E2 / {entrega3CrossMetrics.mixersRequeridos} mixers)
                </h3>
                <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-x-auto">
                  <table className="w-full text-left text-xs text-slate-300">
                    <thead className="bg-slate-900 text-slate-400 font-mono text-[11px] uppercase border-b border-slate-800">
                      <tr>
                        <th className="p-2.5">Código</th>
                        <th className="p-2.5">Equipo</th>
                        <th className="p-2.5">Modalidad</th>
                        <th className="p-2.5">Capacidad / Alcance</th>
                        <th className="p-2.5">Ubicación y Recorrido</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/70">
                      {entrega3SyncState.data.transporte.equiposVerticales
                        .filter((v) => matches(v.id, v.equipo, v.modeloCapacidad, v.ubicacionCriterio, v.materialesTransportados))
                        .map((eq) => (
                          <tr key={eq.id} className="hover:bg-slate-900/60">
                            <td className="p-2.5 font-mono font-bold text-amber-300">{eq.id}</td>
                            <td className="p-2.5 font-semibold text-white">{eq.equipo}</td>
                            <td className="p-2.5 font-mono text-[11px] text-cyan-300">Vertical</td>
                            <td className="p-2.5 font-mono text-[11px] text-slate-200">{eq.modeloCapacidad}</td>
                            <td className="p-2.5 text-[11px] text-slate-300">
                              <div>{eq.ubicacionCriterio}</div>
                              <div className="text-emerald-400 font-mono mt-0.5">{eq.ciclosRendimiento}</div>
                            </td>
                          </tr>
                        ))}
                      {entrega3SyncState.data.transporte.equiposHorizontales
                        .filter((h) => matches(h.id, h.equipo, h.ambito, h.recorridoCriterio, h.restricciones))
                        .map((eq) => (
                          <tr key={eq.id} className="hover:bg-slate-900/60">
                            <td className="p-2.5 font-mono font-bold text-indigo-300">{eq.id}</td>
                            <td className="p-2.5 font-semibold text-white">{eq.equipo}</td>
                            <td className="p-2.5 font-mono text-[11px] text-slate-300">{eq.ambito}</td>
                            <td className="p-2.5 text-[11px] text-slate-300">{eq.restricciones}</td>
                            <td className="p-2.5 text-[11px] text-slate-300">{eq.recorridoCriterio}</td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* HOJA 10: E3 FORMALETAS, DISEÑO & PERSONAL/HERRAMIENTA */}
          {activeSheet === 'e3_formaleteria_personal' && (
            <div className="space-y-5">
              <div>
                <h3 className="text-xs font-mono uppercase tracking-wider text-blue-400 font-bold mb-2">
                  Tabla 10A · Numeral 3.2 Especificaciones Técnicas, Cantidad y Rotación de Formaletas ({entrega3SyncState.data.formaletas.resumen.areaContactoTotalM2.toLocaleString('es-CO')} m²)
                </h3>
                <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-x-auto">
                  <table className="w-full text-left text-xs text-slate-300">
                    <thead className="bg-slate-900 text-slate-400 font-mono text-[11px] uppercase border-b border-slate-800">
                      <tr>
                        <th className="p-2.5">Sistema</th>
                        <th className="p-2.5">Especificación Material</th>
                        <th className="p-2.5">Cantidad en Obra</th>
                        <th className="p-2.5">Rotación / Desencofrado</th>
                        <th className="p-2.5">Vida Útil</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/70">
                      {entrega3SyncState.data.formaletas.especificacionesGenerales
                        .filter((f) => matches(f.sistema, f.aleacionMaterial, f.cantidadEnObra, f.rotacionCiclo))
                        .map((item) => (
                          <tr key={item.sistema} className="hover:bg-slate-900/60">
                            <td className="p-2.5 font-semibold text-white">{item.sistema}</td>
                            <td className="p-2.5 text-[11px] text-slate-300">{item.aleacionMaterial}</td>
                            <td className="p-2.5 font-mono text-[11px] text-cyan-300">{item.cantidadEnObra}</td>
                            <td className="p-2.5 text-[11px] text-emerald-300">{item.rotacionCiclo}</td>
                            <td className="p-2.5 font-mono text-[11px] text-slate-400">{item.vidaUtilCiclos}</td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-mono uppercase tracking-wider text-indigo-400 font-bold mb-2">
                  Tabla 10B · Numeral 3.3 Matriz de Diseño de Formaletería (Cargas, Puntales y Estanqueidad)
                </h3>
                <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-x-auto">
                  <table className="w-full text-left text-xs text-slate-300">
                    <thead className="bg-slate-900 text-slate-400 font-mono text-[11px] uppercase border-b border-slate-800">
                      <tr>
                        <th className="p-2.5">Código</th>
                        <th className="p-2.5">Componente</th>
                        <th className="p-2.5">Criterio de Carga</th>
                        <th className="p-2.5">Modulado & Fijación</th>
                        <th className="p-2.5">Estanqueidad</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/70">
                      {entrega3SyncState.data.disenoFormaleta.criteriosDiseno
                        .filter((d) => matches(d.codigo, d.componente, d.criterioCarga, d.modulado, d.fijacionYApuntalamiento, d.estanqueidad))
                        .map((d) => (
                          <tr key={d.codigo} className="hover:bg-slate-900/60">
                            <td className="p-2.5 font-mono font-bold text-indigo-300">{d.codigo}</td>
                            <td className="p-2.5 font-semibold text-white">{d.componente}</td>
                            <td className="p-2.5 font-mono text-[11px] text-amber-300">{d.criterioCarga}</td>
                            <td className="p-2.5 text-[11px] text-slate-300">
                              <div>{d.modulado}</div>
                              <div className="text-slate-500 mt-0.5">{d.fijacionYApuntalamiento}</div>
                            </td>
                            <td className="p-2.5 text-[11px] text-emerald-300">{d.estanqueidad}</td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-bold mb-2">
                  Tabla 10C · Numeral 3.5 Personal Operativo ({entrega3CrossMetrics.totalPersonalDirecto} Operarios) y Herramienta por Actividad
                </h3>
                <div className="space-y-3">
                  {entrega3SyncState.data.personalHerramienta.actividades.map((act) => (
                    <div key={act.id} className="bg-slate-950 border border-slate-800 rounded-xl overflow-x-auto">
                      <div className="px-3 py-2 bg-slate-900 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="font-bold text-white">{act.actividad}</span>
                        <span className="font-mono text-emerald-400 tabular-nums">{act.totalPersonal} Operarios · {act.rendimientoObjetivo}</span>
                      </div>
                      <table className="w-full text-left text-xs text-slate-300">
                        <thead className="bg-slate-900/50 text-slate-400 font-mono text-[10px] uppercase border-b border-slate-800">
                          <tr>
                            <th className="p-2">Cargo / Cuadrilla</th>
                            <th className="p-2 text-center">Cant.</th>
                            <th className="p-2">Frente</th>
                            <th className="p-2">Función / Herramientas Asignadas</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/60">
                          {act.cuadrillas
                            .filter((c) => matches(act.actividad, c.cargo, c.frenteOperacion, c.funcionClave))
                            .map((c) => (
                              <tr key={c.cargo} className="hover:bg-slate-900/50">
                                <td className="p-2 font-semibold text-white">{c.cargo}</td>
                                <td className="p-2 text-center font-mono tabular-nums text-emerald-400 font-bold">{c.cantidad}</td>
                                <td className="p-2 font-mono text-[11px] text-cyan-300">{c.frenteOperacion}</td>
                                <td className="p-2 text-[11px] text-slate-300">{c.funcionClave}</td>
                              </tr>
                            ))}
                        </tbody>
                      </table>
                      <div className="px-3 py-2 bg-slate-900/30 border-t border-slate-800 text-[11px] text-slate-400">
                        <span className="font-mono text-slate-300 font-semibold">Herramientas y EPP: </span>
                        {act.herramientasEquipos.map((h) => `${h.herramienta} (${h.cantidad})`).join(' · ')}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* HOJA 11: E3 PLANTAS DE PROCESAMIENTO & FLUJOS PREVIOS */}
          {activeSheet === 'e3_plantas_flujos' && (
            <div className="space-y-5">
              <div>
                <h3 className="text-xs font-mono uppercase tracking-wider text-purple-400 font-bold mb-2">
                  Tabla 11A · Numeral 3.6 Plantas de Procesamiento en Sitio (Cruce E2: {entrega3CrossMetrics.diasPatioAcero.toFixed(1)} d acero · {entrega3CrossMetrics.horasBombeoNetas.toFixed(1)} h bombeo)
                </h3>
                <div className="space-y-3">
                  {entrega3SyncState.data.plantas.map((planta) => (
                    <div key={planta.id} className="bg-slate-950 border border-slate-800 rounded-xl overflow-x-auto">
                      <div className="px-3 py-2 bg-slate-900 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="font-bold text-white">{planta.nombre}</span>
                        <span className="font-mono text-cyan-300">{planta.capacidadEfectiva}</span>
                      </div>
                      <table className="w-full text-left text-xs text-slate-300">
                        <thead className="bg-slate-900/50 text-slate-400 font-mono text-[10px] uppercase border-b border-slate-800">
                          <tr>
                            <th className="p-2">Equipo Principal</th>
                            <th className="p-2">Modelo</th>
                            <th className="p-2">Capacidad / Función</th>
                            <th className="p-2 text-center">Estado</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/60">
                          {planta.equiposPrincipales
                            .filter((e) => matches(planta.nombre, e.equipo, e.modelo, e.capacidad))
                            .map((eq) => (
                              <tr key={eq.equipo} className="hover:bg-slate-900/50">
                                <td className="p-2 font-semibold text-white">{eq.equipo}</td>
                                <td className="p-2 font-mono text-[11px] text-amber-300">{eq.modelo}</td>
                                <td className="p-2 text-[11px] text-slate-300">{eq.capacidad}</td>
                                <td className="p-2 text-center font-mono text-[11px] text-emerald-400">{eq.estado}</td>
                              </tr>
                            ))}
                        </tbody>
                      </table>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-mono uppercase tracking-wider text-teal-400 font-bold mb-2">
                  Tabla 11B · Numeral 3.7 Flujos de Material Previos a la Ejecución (Formaletas, Aligerantes [N/A], Aceros, Concretos)
                </h3>
                <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-x-auto">
                  <table className="w-full text-left text-xs text-slate-300">
                    <thead className="bg-slate-900 text-slate-400 font-mono text-[11px] uppercase border-b border-slate-800">
                      <tr>
                        <th className="p-2.5">Material</th>
                        <th className="p-2.5">Aplicación</th>
                        <th className="p-2.5">Ventana Previa</th>
                        <th className="p-2.5">Etapas Previas</th>
                        <th className="p-2.5">Criterio de Liberación</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/70">
                      {entrega3SyncState.data.flujosPrevios.materiales
                        .filter((m) => matches(m.material, m.estadoAplicacion, m.ventanaPrevia, m.volumenReferencia, m.criterioAprobacion))
                        .map((mat) => (
                          <tr key={mat.id} className="hover:bg-slate-900/60">
                            <td className="p-2.5 font-semibold text-white">
                              <div>{mat.material}</div>
                              <div className="font-mono text-[10px] text-slate-400 mt-0.5">{mat.volumenReferencia}</div>
                            </td>
                            <td className={`p-2.5 font-mono text-[11px] font-bold ${mat.id === 'aligerantes' ? 'text-amber-400' : 'text-emerald-400'}`}>
                              {mat.estadoAplicacion}
                            </td>
                            <td className="p-2.5 font-mono text-[11px] text-cyan-300">{mat.ventanaPrevia}</td>
                            <td className="p-2.5 text-[11px] text-slate-300 space-y-1">
                              {mat.etapasPrevias.map((et) => (
                                <div key={et.fase}>
                                  <span className="font-mono text-slate-400">{et.tiempoPrevio}</span> · <strong className="text-slate-200">{et.fase}:</strong> {et.descripcion}
                                </div>
                              ))}
                            </td>
                            <td className="p-2.5 text-[11px] text-slate-300">{mat.criterioAprobacion}</td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* HOJA 12: E4 PROGRAMACIÓN MS PROJECT & CPM */}
          {activeSheet === 'e4_project_cronograma' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-xs font-mono uppercase tracking-wider text-rose-400 font-bold">
                  Tabla 12A · Numeral 4.1 Cronograma MS Project & Cálculo CPM ({entrega4CrossMetrics.duracionTotalDias} días · {entrega4CrossMetrics.cantidadCriticas} tareas críticas)
                </h3>
                <span className="text-[11px] font-mono text-slate-400">
                  Simultáneas CC: {entrega4CrossMetrics.cantidadSimultaneas} · Paralelas FF: {entrega4CrossMetrics.cantidadParalelas}
                </span>
              </div>
              <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-300">
                  <thead className="bg-slate-900 text-slate-400 font-mono text-[11px] uppercase border-b border-slate-800">
                    <tr>
                      <th className="p-2.5">ID / WBS</th>
                      <th className="p-2.5">Actividad</th>
                      <th className="p-2.5">Frente</th>
                      <th className="p-2.5 text-right">Dur.</th>
                      <th className="p-2.5 text-center">ES–EF</th>
                      <th className="p-2.5 text-center">Holgura</th>
                      <th className="p-2.5">Predecesoras (FC/CC/FF)</th>
                      <th className="p-2.5 text-center">Estado CPM</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70">
                    {entrega4CrossMetrics.tareasCPM
                      .filter((t) => matches(t.id, t.wbs, t.nombre, t.frente, t.capitulo, t.codigoAPURef))
                      .map((t) => (
                        <tr key={t.id} className="hover:bg-slate-900/60">
                          <td className="p-2.5 font-mono text-cyan-300 whitespace-nowrap">
                            {t.id} · {t.wbs}
                          </td>
                          <td className="p-2.5">
                            <div className="font-semibold text-white">{t.nombre}</div>
                            <div className="text-[11px] text-slate-400">{t.cuadrillaAsignada}</div>
                          </td>
                          <td className="p-2.5 text-[11px] text-slate-300">{t.frente}</td>
                          <td className="p-2.5 text-right font-mono tabular-nums">{t.duracionDias} d</td>
                          <td className="p-2.5 text-center font-mono tabular-nums">
                            D{t.inicioDia}–D{t.finDia}
                          </td>
                          <td className="p-2.5 text-center font-mono tabular-nums">{t.holguraDias} d</td>
                          <td className="p-2.5 font-mono text-[11px] text-slate-300">
                            {t.predecesoras.length > 0
                              ? t.predecesoras.map((p) => `${p.taskId} ${p.tipo}${p.lagDias ? `${p.lagDias > 0 ? '+' : ''}${p.lagDias}d` : ''}`).join(', ')
                              : 'Inicial'}
                          </td>
                          <td className={`p-2.5 text-center font-mono text-[11px] font-bold ${t.esCritica ? 'text-rose-400' : 'text-emerald-400'}`}>
                            {t.esCritica ? 'CRÍTICA' : 'Holgura'}
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* HOJA 13: E4 APU & COSTOS DIRECTOS */}
          {activeSheet === 'e4_apu_costos' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold">
                  Tabla 13A · Numeral 4.2 APU Costos Directos (Total: {new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(Math.round(entrega4CrossMetrics.costoDirectoTotalCOP))})
                </h3>
                <span className="text-[11px] font-mono text-slate-400 tabular-nums">
                  {new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(Math.round(entrega4CrossMetrics.costoDirectoPorM2COP))} / m² construido
                </span>
              </div>
              <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-300">
                  <thead className="bg-slate-900 text-slate-400 font-mono text-[11px] uppercase border-b border-slate-800">
                    <tr>
                      <th className="p-2.5">APU</th>
                      <th className="p-2.5">Descripción</th>
                      <th className="p-2.5">Vínculo Cantidad</th>
                      <th className="p-2.5 text-center">Und</th>
                      <th className="p-2.5 text-right">Cant. Obra</th>
                      <th className="p-2.5 text-right">V. Unitario</th>
                      <th className="p-2.5 text-right">Subtotal COP</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70">
                    {entrega4CrossMetrics.apusCalculados
                      .filter((a) => matches(a.codigo, a.descripcion, a.capitulo, a.etiquetaOrigenCantidad))
                      .map((a) => (
                        <tr key={a.codigo} className="hover:bg-slate-900/60">
                          <td className="p-2.5 font-mono font-bold text-cyan-300">{a.codigo}</td>
                          <td className="p-2.5">
                            <div className="font-semibold text-white">{a.descripcion}</div>
                            <div className="text-[11px] text-slate-400">{a.capitulo}</div>
                          </td>
                          <td className="p-2.5 font-mono text-[11px] text-emerald-400">{a.etiquetaOrigenCantidad}</td>
                          <td className="p-2.5 text-center font-mono">{a.unidad}</td>
                          <td className="p-2.5 text-right font-mono tabular-nums">
                            {a.cantidadObra.toLocaleString('es-CO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                          </td>
                          <td className="p-2.5 text-right font-mono tabular-nums">
                            {new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(Math.round(a.precioUnitarioDirectoCOP))}
                          </td>
                          <td className="p-2.5 text-right font-mono tabular-nums font-bold text-amber-300">
                            {new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(Math.round(a.costoTotalCOP))}
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* HOJA 14: E4 SST, PLANOS 5D & CURVA S */}
          {activeSheet === 'e4_sst_5d' && (
            <div className="space-y-5">
              <div>
                <h3 className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-bold mb-2">
                  Tabla 14A · Numeral 4.3 Medidas de Seguridad Industrial (SG-SST)
                </h3>
                <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-x-auto">
                  <table className="w-full text-left text-xs text-slate-300">
                    <thead className="bg-slate-900 text-slate-400 font-mono text-[11px] uppercase border-b border-slate-800">
                      <tr>
                        <th className="p-2.5">ID</th>
                        <th className="p-2.5">Actividad & Peligro</th>
                        <th className="p-2.5">Riesgo</th>
                        <th className="p-2.5">Controles de Ingeniería / Admin.</th>
                        <th className="p-2.5">Normativa</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/70">
                      {entrega4SyncState.data.medidasSST
                        .filter((m) => matches(m.id, m.actividad, m.peligroPrincipal, m.normativaAplicable))
                        .map((m) => (
                          <tr key={m.id} className="hover:bg-slate-900/60">
                            <td className="p-2.5 font-mono font-bold text-cyan-300">{m.id}</td>
                            <td className="p-2.5">
                              <div className="font-semibold text-white">{m.actividad}</div>
                              <div className="text-[11px] text-slate-400">{m.peligroPrincipal}</div>
                            </td>
                            <td className={`p-2.5 font-mono font-bold ${m.nivelRiesgo === 'Crítico' ? 'text-rose-400' : 'text-amber-300'}`}>
                              {m.nivelRiesgo}
                            </td>
                            <td className="p-2.5 text-[11px] text-slate-300">
                              <div>{m.controlesIngenieria}</div>
                              <div className="text-slate-500 mt-0.5">{m.controlesAdministrativos}</div>
                            </td>
                            <td className="p-2.5 font-mono text-[11px] text-slate-400">{m.normativaAplicable}</td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-bold mb-2">
                  Tabla 14B · Numeral 4.5 Curva S Semanal 5D (Avance Físico, Financiero COP y Volúmenes)
                </h3>
                <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-x-auto">
                  <table className="w-full text-left text-xs text-slate-300">
                    <thead className="bg-slate-900 text-slate-400 font-mono text-[11px] uppercase border-b border-slate-800">
                      <tr>
                        <th className="p-2.5">Sem.</th>
                        <th className="p-2.5 text-right">Avance Físico</th>
                        <th className="p-2.5 text-right">Avance Financ.</th>
                        <th className="p-2.5 text-right">Inversión Semanal</th>
                        <th className="p-2.5 text-right">Acumulado COP</th>
                        <th className="p-2.5 text-right">Concreto (m³)</th>
                        <th className="p-2.5 text-right">Acero (Ton)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/70">
                      {entrega4CrossMetrics.curvaS5D.map((pt) => (
                        <tr key={pt.semana} className="hover:bg-slate-900/60">
                          <td className="p-2.5 font-mono font-bold text-cyan-300">S{pt.semana}</td>
                          <td className="p-2.5 text-right font-mono tabular-nums text-emerald-400">{pt.avanceFisicoPct.toFixed(1)}%</td>
                          <td className="p-2.5 text-right font-mono tabular-nums text-amber-300">{pt.avanceFinancieroPct.toFixed(1)}%</td>
                          <td className="p-2.5 text-right font-mono tabular-nums">
                            {new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(Math.round(pt.costoSemanalCOP))}
                          </td>
                          <td className="p-2.5 text-right font-mono tabular-nums text-white font-semibold">
                            {new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(Math.round(pt.costoAcumuladoCOP))}
                          </td>
                          <td className="p-2.5 text-right font-mono tabular-nums">{pt.concretoAcumuladoM3.toFixed(1)}</td>
                          <td className="p-2.5 text-right font-mono tabular-nums">{pt.aceroAcumuladoTon.toFixed(2)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-4 py-3 bg-slate-950 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="text-[11px] font-mono text-slate-400">
            Libro OLED APPPAL ESTRUCTURAL · 14 Hojas Disponibles · Canales E2, E3 y E4 Independientes
          </span>
          <button
            onClick={handleClose}
            className="px-4 py-1.5 bg-slate-800 hover:bg-slate-700 text-xs font-medium rounded-lg text-white transition cursor-pointer"
          >
            Cerrar Inspector OLED
          </button>
        </div>
      </div>
    </div>
  );
};
