import React, { useState, useEffect } from 'react';
import {
  DATA,
  CHILDREN,
  PHASES,
  PARENT_MAP,
  phaseForCode,
  phaseMeta,
} from '../data/edtData';
import {
  getTechnicalDictionaryEntry,
  GENERAL_STANDARDS,
} from '../data/pdfDictionaryData';
import { WorkPackageProgress } from '../types';
import {
  Copy,
  ChevronRight,
  ShieldCheck,
  ClipboardList,
  AlertTriangle,
  X,
  BookOpen,
  FileText,
  Layers,
  UserCheck,
  Package,
  CheckSquare,
  Scale,
  FileCheck2,
  XCircle,
  AlertCircle,
  Maximize2,
  Minimize2,
  Printer,
  Building2,
  Compass,
  Check,
} from 'lucide-react';
import { generateFullDictionaryHtml, downloadFullDictionaryHtml } from '../utils/exportDictionaryPdf';

interface DictionaryPanelProps {
  isOpen: boolean;
  onClose: () => void;
  selectedCode: string | null;
  onSelectNode: (code: string) => void;
  progressMap?: Record<string, WorkPackageProgress>;
  onUpdateProgress?: (code: string, progress: WorkPackageProgress) => void;
  onOpenFullSubmodule?: () => void;
}

export const DictionaryPanel: React.FC<DictionaryPanelProps> = ({
  isOpen,
  onClose,
  selectedCode,
  onSelectNode,
  onOpenFullSubmodule,
}) => {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'formato' | 'normativa'>('formato');
  const [isExpanded, setIsExpanded] = useState(false);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  if (!selectedCode) {
    return (
      <aside
        id="dictionary-aside"
        className="w-full sm:w-[500px] bg-white border-l border-slate-300 flex flex-col h-full overflow-hidden shrink-0 shadow-2xl z-40 fixed sm:absolute right-0 top-0 bottom-0"
      >
        <div className="px-3 py-2 border-b border-slate-200 flex items-center justify-between bg-slate-900 text-white">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-blue-400" />
            <h2 className="text-xs font-bold text-white">Diccionario de la EDT</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-white hover:bg-slate-800 rounded transition-colors cursor-pointer"
            title="Cerrar diccionario"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center text-slate-400">
          <ClipboardList className="w-12 h-12 text-slate-300 mb-3 stroke-[1.5]" />
          <h3 className="text-sm font-bold text-slate-700 mb-1">Selecciona una partida o nodo</h3>
          <p className="text-xs max-w-xs text-slate-500 leading-relaxed">
            Haz clic en cualquier nodo, actividad o subactividad del árbol EDT para desplegar de forma inmediata su <strong>Formato Diccionario (FT-EDT-SM-01)</strong> oficial debidamente diligenciado.
          </p>
        </div>
      </aside>
    );
  }

  const isMacro = selectedCode.startsWith('F');
  const pKey = isMacro ? selectedCode : phaseForCode(selectedCode);
  const meta = phaseMeta[pKey] || phaseMeta.F0;
  const kids = isMacro ? PHASES[selectedCode]?.children || [] : CHILDREN[selectedCode] || [];
  const dict = getTechnicalDictionaryEntry(selectedCode);

  // Breadcrumbs
  const getBreadcrumb = () => {
    if (isMacro) return ['00', selectedCode];
    const path: string[] = [];
    let cur: string | undefined = selectedCode;
    while (cur && cur !== '00') {
      path.unshift(cur);
      cur = PARENT_MAP[cur];
    }
    path.unshift('00');
    return path;
  };

  const handleCopyFormato = () => {
    const text = [
      `=================================================================`,
      `FORMATO OFICIAL DE DICCIONARIO DE LA EDT / WBS (FT-EDT-SM-01)`,
      `PROYECTO: SONORA MONTANA – ETAPA 1`,
      `SISTEMA ESTRUCTURAL (NSR-10 A.3.2): Sistema de muros de carga portante en el que las cargas verticales y horizontales son transmitidas o soportadas por el mismo (Muros de concreto reforzado DMO)`,
      `=================================================================`,
      `CÓDIGO WBS: ${dict.code}`,
      `ELEMENTO: ${dict.name}`,
      `NIVEL EDT: ${dict.level || 'Paquete de Trabajo'}`,
      `FASE / PAQUETE EDT: ${meta.label}`,
      ``,
      `1. DEFINICIÓN TÉCNICA:`,
      dict.definition || 'Definición según especificaciones técnicas y planos estructurales.',
      ``,
      `2. ALCANCE:`,
      dict.scope || 'Conforme a especificaciones de planos estructurales.',
      ``,
      `3. MATRIZ DE RESPONSABILIDADES (Art. 18):`,
      `• Recepción: ${dict.responsibles?.reception || 'Almacenista / Residente'}`,
      `• Inspección: ${dict.responsibles?.inspection || 'Profesional estructural / Calidad'}`,
      `• Ejecución: ${dict.responsibles?.execution || 'Oficiales y cuadrilla especializada'}`,
      ``,
      `4. SECUENCIA OPERATIVA:`,
      ...(dict.operations || []).map((o, idx) => `  ${idx + 1}. ${o}`),
      ``,
      `5. MATERIALES Y EQUIPOS (Art. 19):`,
      ...(dict.materials || []).map((m) => `• ${m}`),
      ``,
      `6. CRITERIO DE TERMINACIÓN (Art. 21 - Ejecutar ≠ Terminar):`,
      dict.terminationCriterion || 'Ejecutado, verificado y formalmente liberado.',
      ``,
      `7. CONTROLES ASOCIADOS:`,
      dict.associatedControl || 'Inspección de calidad y control geométrico.',
      ``,
      `8. EVIDENCIAS DOCUMENTALES:`,
      ...(dict.evidence || ['Registro de inspección y protocolo de liberación']).map((e) => `• ${e}`),
      ``,
      `9. EXCLUSIONES (Art. 22):`,
      ...(dict.exclusions || ['No incluye acabados arquitectónicos ni mampostería']).map((ex) => `• ${ex}`),
      ``,
      `10. CADENA DE TRAZABILIDAD (Art. 20):`,
      `EDT(${dict.code}) → Sistema(Muros de Carga Portante / NSR-10) → Elemento(${dict.name}) → Planos → Materiales → Proceso → Actividad → Responsables → Inspección → Ejecución → Evidencia → Estado.`,
    ].join('\n');

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrintSingleNode = () => {
    const printableArea = document.getElementById('printable-node-format');
    if (!printableArea) return;
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.open();
      printWindow.document.write(`
        <!DOCTYPE html>
        <html lang="es">
        <head>
          <meta charset="UTF-8" />
          <title>Diccionario EDT - ${dict.code} ${dict.name}</title>
          <script src="https://cdn.tailwindcss.com"></script>
          <style>
            @page { size: portrait; margin: 10mm; }
            body { font-family: system-ui, -apple-system, sans-serif; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
          </style>
        </head>
        <body class="bg-white p-4 text-slate-900">
          ${printableArea.outerHTML}
        </body>
        </html>
      `);
      printWindow.document.close();
      setTimeout(() => {
        printWindow.focus();
        printWindow.print();
      }, 500);
    } else {
      window.print();
    }
  };

  const handleExportFullDictionary = () => {
    const html = generateFullDictionaryHtml();
    const printWin = window.open('', '_blank');
    if (printWin) {
      printWin.document.open();
      printWin.document.write(html);
      printWin.document.close();
      setTimeout(() => {
        printWin.focus();
        printWin.print();
      }, 500);
    } else {
      downloadFullDictionaryHtml();
    }
  };

  return (
    <aside
      id="dictionary-aside"
      className={`w-full ${
        isExpanded
          ? 'sm:w-[94vw] md:w-[90vw] lg:w-[1020px] xl:w-[1140px]'
          : 'sm:w-[580px] md:w-[680px] lg:w-[760px] xl:w-[820px]'
      } bg-white border-l border-slate-300 flex flex-col h-full overflow-hidden shrink-0 shadow-2xl z-40 fixed sm:absolute right-0 top-0 bottom-0 animate-in slide-in-from-right duration-200 select-text transition-all`}
    >
      {/* Barra Superior del Panel */}
      <header className="px-3 py-1.5 border-b border-slate-800 bg-slate-900 text-white shrink-0">
        <div className="flex items-center justify-between gap-1 mb-1">
          <div className="flex items-center gap-1.5 flex-wrap min-w-0">
            <span
              className="px-1.5 py-0.2 rounded text-[10px] font-mono font-black tracking-tight text-white shadow-xs"
              style={{ backgroundColor: meta.color }}
            >
              {dict.code}
            </span>
            <span className="text-[10px] uppercase font-bold text-blue-300 bg-slate-800 px-1.5 py-0.2 rounded border border-slate-700 truncate">
              {dict.level || 'Paquete de Trabajo'}
            </span>
            <span className="hidden sm:inline text-[9.5px] text-slate-400 font-mono">
              FT-EDT-SM-01
            </span>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            {/* Botón Imprimir Formato del Nodo */}
            <button
              onClick={handlePrintSingleNode}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-[10.5px] font-bold border border-slate-700 transition-colors cursor-pointer"
              title="Imprimir o guardar como PDF el Formato Diccionario de este elemento"
            >
              <Printer className="w-3 h-3 text-slate-300" />
              <span className="hidden sm:inline">Imprimir Formato</span>
            </button>

            {/* Botón Exportar Todo el Diccionario */}
            <button
              onClick={handleExportFullDictionary}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-blue-600 hover:bg-blue-500 text-white text-[10.5px] font-bold shadow-xs transition-colors cursor-pointer"
              title="Exportar todas las 366 partidas del diccionario a PDF"
            >
              <Printer className="w-3 h-3" />
              <span className="hidden md:inline">PDF Completo (366)</span>
            </button>

            {/* Botón Copiar Formato */}
            <button
              onClick={handleCopyFormato}
              className="p-1 rounded text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
              title="Copiar texto del formato al portapapeles"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-emerald-400" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
            </button>

            {/* Botón Expandir / Contraer Ancho */}
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="p-1 rounded text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer hidden sm:inline-flex"
              title={isExpanded ? 'Reducir ancho del panel' : 'Maximizar ancho del formato'}
            >
              {isExpanded ? (
                <Minimize2 className="w-3.5 h-3.5" />
              ) : (
                <Maximize2 className="w-3.5 h-3.5" />
              )}
            </button>

            {/* Botón Cerrar */}
            <button
              onClick={onClose}
              className="p-1 text-slate-400 hover:text-white hover:bg-rose-600 rounded transition-colors cursor-pointer ml-0.5"
              title="Cerrar ventana (Esc)"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Título del Elemento Seleccionado */}
        <h2 className="text-xs font-black text-white leading-snug truncate" title={dict.name}>
          {dict.name}
        </h2>

        {/* Selector de Pestañas: Formato Diccionario vs Normativa */}
        <div className="flex items-center gap-1 mt-1.5 border-b border-slate-700 -mb-1.5 pt-0.5">
          <button
            onClick={() => setActiveTab('formato')}
            className={`px-3 py-1 text-[11px] font-bold transition-colors cursor-pointer border-b-2 flex items-center gap-1.5 ${
              activeTab === 'formato'
                ? 'border-blue-500 text-white bg-slate-800 rounded-t'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <FileText className="w-3 h-3 text-blue-400" />
            <span>Formato Diccionario</span>
          </button>
          <button
            onClick={() => setActiveTab('normativa')}
            className={`px-3 py-1 text-[11px] font-bold transition-colors cursor-pointer border-b-2 flex items-center gap-1.5 ${
              activeTab === 'normativa'
                ? 'border-blue-500 text-white bg-slate-800 rounded-t'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <BookOpen className="w-3 h-3 text-amber-400" />
            <span>Normativa y Criterios</span>
          </button>
        </div>
      </header>

      {/* Migas de Pan de la Jerarquía EDT */}
      <div className="px-3 py-1 bg-slate-100 border-b border-slate-200 text-[10px] text-slate-600 flex items-center gap-1 overflow-x-auto whitespace-nowrap shrink-0">
        <span className="font-semibold text-slate-400 uppercase text-[9px]">Ruta:</span>
        {getBreadcrumb().map((crumb, i, arr) => (
          <React.Fragment key={i}>
            <button
              onClick={() => onSelectNode(crumb)}
              className={`hover:text-blue-700 hover:underline cursor-pointer ${
                i === arr.length - 1 ? 'font-black text-slate-900' : 'text-slate-500'
              }`}
            >
              {crumb} {DATA[crumb]?.name ? `· ${DATA[crumb].name}` : ''}
            </button>
            {i < arr.length - 1 && <ChevronRight className="w-2.5 h-2.5 text-slate-400 shrink-0" />}
          </React.Fragment>
        ))}
      </div>

      {activeTab === 'formato' ? (
        /* ============================================================ */
        /* PESTAÑA: FORMATO DICCIONARIO OFICIAL FT-EDT-SM-01           */
        /* ============================================================ */
        <div className="flex-1 overflow-y-auto p-3 sm:p-5 bg-slate-200/50">
          <div
            id="printable-node-format"
            className="w-full max-w-4xl mx-auto bg-white rounded-lg border-2 border-slate-800 shadow-sm overflow-hidden text-xs text-slate-900 font-sans"
          >
            {/* Encabezado Oficial Institucional */}
            <div className="border-b-2 border-slate-800 bg-slate-50">
              <div className="grid grid-cols-1 sm:grid-cols-12 divide-y sm:divide-y-0 sm:divide-x border-slate-300">
                {/* Proyecto */}
                <div className="sm:col-span-4 p-3 flex flex-col justify-center">
                  <span className="text-[9px] font-extrabold uppercase tracking-wider text-slate-500">
                    PROYECTO DE CONSTRUCCIÓN
                  </span>
                  <h2 className="text-sm font-black text-slate-900 tracking-tight">
                    SONORA MONTANA – ETAPA 1
                  </h2>
                  <span className="text-[10px] font-semibold text-blue-700">
                    Sistema de Muros de Carga Portante / Concreto DMO
                  </span>
                </div>

                {/* Título Central */}
                <div className="sm:col-span-5 p-3 text-center flex flex-col justify-center bg-white">
                  <span className="text-[9px] font-extrabold uppercase tracking-wider text-slate-500">
                    DICCIONARIO DE LA EDT / WBS
                  </span>
                  <h3 className="text-sm sm:text-base font-black text-slate-900 leading-snug">
                    {dict.name}
                  </h3>
                  <div className="flex items-center justify-center gap-1.5 mt-1">
                    <span className="text-[10px] font-bold text-slate-700 bg-slate-100 px-2 py-0.2 rounded border border-slate-300">
                      Nivel EDT: {dict.level || 'Paquete de Trabajo'}
                    </span>
                  </div>
                </div>

                {/* Código WBS */}
                <div className="sm:col-span-3 p-3 bg-slate-50 flex flex-col justify-center items-center sm:items-end text-right">
                  <span className="text-[9px] font-bold text-slate-500 uppercase">CÓDIGO WBS</span>
                  <div className="text-base sm:text-lg font-mono font-black text-slate-900 bg-slate-200 px-2.5 py-0.5 rounded border border-slate-400">
                    {dict.code}
                  </div>
                  <span className="text-[9px] text-slate-500 mt-0.5">Formato: FT-EDT-SM-01</span>
                </div>
              </div>
            </div>

            {/* Metadatos de Ingeniería Estructural */}
            <div className="bg-slate-100 border-b border-slate-300 px-3.5 py-2 text-[11px] flex flex-col gap-1.5">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-1.5">
                <div className="flex items-start sm:items-center gap-1.5 flex-wrap">
                  <span className="font-bold text-slate-700 shrink-0">Sistema Estructural:</span>
                  <span className="text-slate-900 font-semibold bg-white px-2 py-0.5 rounded border border-slate-300 text-[10.5px] leading-snug">
                    Sistema de muros de carga portante en el que las cargas verticales y horizontales son transmitidas o soportadas por el mismo (NSR-10 A.3.2 / Muros de concreto reforzado DMO)
                  </span>
                </div>
                <div className="flex items-center gap-2 text-slate-600 text-[10px] shrink-0">
                  <span className="font-bold text-slate-500">Fase EDT:</span>
                  <span
                    className="px-2 py-0.5 rounded font-bold text-white text-[9.5px]"
                    style={{ backgroundColor: meta.color }}
                  >
                    {meta.label}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3 text-slate-500 font-medium text-[9.5px] flex-wrap pt-0.5 border-t border-slate-200/60">
                <span><strong>Nivel Jerárquico:</strong> {dict.level || 'Paquete de Trabajo'}</span>
                <span className="text-slate-300">|</span>
                <span><strong>Formato Oficial:</strong> FT-EDT-SM-01 (Rev. 01)</span>
                <span className="text-slate-300">|</span>
                <span><strong>Vigencia:</strong> Sonora Montana Etapa 1</span>
              </div>
            </div>

            {/* Sección 1: Definición Técnica y Alcance */}
            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x border-b border-slate-300">
              <div className="p-3.5 space-y-1 bg-white">
                <div className="text-[10px] uppercase font-extrabold tracking-wider text-blue-700 flex items-center gap-1 mb-1">
                  <FileText className="w-3.5 h-3.5" />
                  1. Definición Técnica del Componente
                </div>
                <p className="text-slate-800 leading-relaxed font-normal text-justify">
                  {dict.definition || 'Definición según especificaciones técnicas y planos estructurales.'}
                </p>
              </div>

              <div className="p-3.5 space-y-1 bg-white">
                <div className="text-[10px] uppercase font-extrabold tracking-wider text-blue-700 flex items-center gap-1 mb-1">
                  <Layers className="w-3.5 h-3.5" />
                  2. Alcance y Frentes de Trabajo
                </div>
                <p className="text-slate-800 leading-relaxed font-normal text-justify">
                  {dict.scope || 'Comprende todas las operaciones, verificaciones y liberaciones contempladas en el alcance estructural.'}
                </p>
              </div>
            </div>

            {/* Sección 2: Matriz de Responsabilidades Funcionales (Art. 18 / Pág. 1) */}
            <div className="p-3.5 border-b border-slate-300 bg-slate-50/70">
              <div className="text-[10px] uppercase font-extrabold tracking-wider text-slate-800 flex items-center gap-1 mb-2">
                <UserCheck className="w-3.5 h-3.5 text-blue-600" />
                3. Matriz de Responsabilidades Funcionales (Criterio General Art. 18 / Pág. 1)
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {/* Recepción */}
                <div className="bg-white border border-slate-200 rounded p-2.5 shadow-2xs">
                  <div className="text-[9.5px] font-bold text-sky-800 uppercase tracking-wider mb-1 flex items-center gap-1">
                    <Package className="w-3 h-3 text-sky-600" />
                    Responsable de Recepción
                  </div>
                  <p className="text-slate-900 font-semibold text-xs leading-snug">
                    {dict.responsibles?.reception || 'Almacenista / Residente de obra y logística'}
                  </p>
                  <span className="text-[9px] text-slate-500 block mt-1">
                    Función: Recibir, revisar inicialmente y dejar constancia de la llegada de materiales y equipos.
                  </span>
                </div>

                {/* Inspección */}
                <div className="bg-white border border-slate-200 rounded p-2.5 shadow-2xs">
                  <div className="text-[9.5px] font-bold text-emerald-800 uppercase tracking-wider mb-1 flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3 text-emerald-600" />
                    Responsable de Inspección
                  </div>
                  <p className="text-slate-900 font-semibold text-xs leading-snug">
                    {dict.responsibles?.inspection || 'Dirección de obra, profesional estructural y calidad'}
                  </p>
                  <span className="text-[9px] text-slate-500 block mt-1">
                    Función: Verificar que trabajos y condiciones cumplan planos, especificaciones y calidad.
                  </span>
                </div>

                {/* Ejecución */}
                <div className="bg-white border border-slate-200 rounded p-2.5 shadow-2xs">
                  <div className="text-[9.5px] font-bold text-amber-800 uppercase tracking-wider mb-1 flex items-center gap-1">
                    <Building2 className="w-3 h-3 text-amber-600" />
                    Responsable de Ejecución
                  </div>
                  <p className="text-slate-900 font-semibold text-xs leading-snug">
                    {dict.responsibles?.execution || 'Oficiales, cuadrillas especializadas y ayudantes'}
                  </p>
                  <span className="text-[9px] text-slate-500 block mt-1">
                    Función: Realizar físicamente las operaciones constructivas en obra.
                  </span>
                </div>
              </div>
            </div>

            {/* Sección 3: Secuencia Operativa Constructiva Paso a Paso */}
            <div className="p-3.5 border-b border-slate-300 bg-white">
              <div className="text-[10px] uppercase font-extrabold tracking-wider text-blue-700 flex items-center gap-1 mb-2">
                <CheckSquare className="w-3.5 h-3.5 text-emerald-600" />
                4. Secuencia Operativa Constructiva Paso a Paso ({dict.operations?.length || 0} Operaciones)
              </div>
              {dict.operations && dict.operations.length > 0 ? (
                <div className="border border-slate-200 rounded overflow-hidden">
                  <table className="w-full text-left border-collapse">
                    <thead className="bg-slate-100 text-[9.5px] font-bold text-slate-600 uppercase border-b border-slate-200">
                      <tr>
                        <th className="p-1.5 w-10 text-center">Paso</th>
                        <th className="p-1.5">Descripción de la Operación Constructiva</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 text-xs">
                      {dict.operations.map((op, idx) => (
                        <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/60'}>
                          <td className="p-2 text-center font-bold text-blue-700 font-mono text-xs">
                            {idx + 1}
                          </td>
                          <td className="p-2 text-slate-800 font-medium leading-relaxed">
                            {op}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="text-slate-500 italic">Operaciones detalladas según planos del proyecto.</p>
              )}
            </div>

            {/* Sección 4: Materiales, Equipos y Recursos (Art. 19) */}
            <div className="p-3.5 border-b border-slate-300 bg-slate-50/50">
              <div className="text-[10px] uppercase font-extrabold tracking-wider text-amber-800 flex items-center gap-1 mb-1.5">
                <Package className="w-3.5 h-3.5 text-amber-600" />
                5. Materiales, Equipos y Recursos Auxiliares (Criterio General Art. 19)
              </div>
              <div className="flex flex-wrap gap-1.5 mb-1.5">
                {dict.materials && dict.materials.length > 0 ? (
                  dict.materials.map((mat, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 bg-white text-slate-800 border border-slate-300 rounded font-medium text-[11px]"
                    >
                      {mat}
                    </span>
                  ))
                ) : (
                  <span className="text-slate-500 text-xs">Materiales certificados según planos.</span>
                )}
              </div>
              <p className="text-[9.5px] text-slate-500 italic">
                * Nota según Art. 19: Los materiales se expresan en términos cualitativos. Cantidades, dimensiones, resistencias y proveedores se determinan mediante integración con planos y APU.
              </p>
            </div>

            {/* Sección 5: Criterio de Terminación y Aceptación (Art. 21) */}
            <div className="p-3.5 border-b border-slate-300 bg-emerald-50/40">
              <div className="text-[10px] uppercase font-extrabold tracking-wider text-emerald-900 flex items-center gap-1 mb-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                6. Criterio de Terminación y Aceptación (Art. 21: Ejecutar ≠ terminar)
              </div>
              <div className="p-2.5 bg-white border border-emerald-300 rounded text-emerald-950 font-medium text-xs leading-relaxed">
                <strong>Condición de Liberación:</strong>{' '}
                {dict.terminationCriterion ||
                  'El componente se considera terminado cuando ha sido ejecutado, inspeccionado, corregidas las desviaciones, documentado y formalmente liberado.'}
              </div>
              <div className="mt-2 text-[10px] text-emerald-800 font-semibold">
                Condiciones obligatorias: 1. Operaciones ejecutadas · 2. Materiales conformes · 3. Verificación técnica · 4. Inspección · 5. Desviaciones corregidas · 6. Evidencias registradas · 7. Aceptación · 8. Liberación formal.
              </div>
            </div>

            {/* Sección 6: Control Asociado y Evidencias */}
            <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x border-b border-slate-300 bg-white">
              <div className="p-3.5 space-y-1.5">
                <div className="text-[10px] uppercase font-extrabold tracking-wider text-slate-700 flex items-center gap-1">
                  <Scale className="w-3.5 h-3.5 text-blue-600" />
                  7. Controles de Calidad Asociados
                </div>
                <p className="text-slate-800 leading-relaxed text-xs">
                  {dict.associatedControl || 'Inspección de calidad, control topográfico y geométrico.'}
                </p>
              </div>

              <div className="p-3.5 space-y-1.5">
                <div className="text-[10px] uppercase font-extrabold tracking-wider text-slate-700 flex items-center gap-1">
                  <FileCheck2 className="w-3.5 h-3.5 text-emerald-600" />
                  8. Evidencias Documentales Requeridas
                </div>
                <ul className="space-y-1 text-slate-800 text-xs">
                  {dict.evidence && dict.evidence.length > 0 ? (
                    dict.evidence.map((ev, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <span className="text-emerald-600 font-bold">•</span>
                        <span>{ev}</span>
                      </li>
                    ))
                  ) : (
                    <li>Protocolo de inspección firmado y registro fotográfico.</li>
                  )}
                </ul>
              </div>
            </div>

            {/* Sección 7: Exclusiones del Alcance (Art. 22) */}
            <div className="p-3.5 border-b border-slate-300 bg-rose-50/40">
              <div className="text-[10px] uppercase font-extrabold tracking-wider text-rose-800 flex items-center gap-1 mb-1">
                <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />
                9. Exclusiones y Límites del Alcance (Art. 22)
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-rose-950 text-xs">
                {dict.exclusions && dict.exclusions.length > 0 ? (
                  dict.exclusions.map((ex, idx) => (
                    <li key={idx} className="flex items-start gap-1.5">
                      <span className="text-rose-600 font-bold">✕</span>
                      <span>{ex}</span>
                    </li>
                  ))
                ) : (
                  <li>No incluye acabados arquitectónicos, mampostería, mobiliario ni elementos no estructurales.</li>
                )}
              </ul>
            </div>

            {/* Sección 8: Cadena de Trazabilidad WBS (Art. 20) */}
            <div className="p-3.5 border-b border-slate-300 bg-slate-50">
              <div className="text-[10px] uppercase font-extrabold tracking-wider text-slate-700 flex items-center gap-1 mb-1.5">
                <Compass className="w-3.5 h-3.5 text-blue-600" />
                10. Cadena de Trazabilidad Unívoca del Proyecto (Criterio General Art. 20)
              </div>
              <div className="p-2 bg-white border border-slate-300 rounded font-mono text-[10px] text-slate-800 leading-relaxed break-all">
                EDT({dict.code}) → Sistema(Muros de Carga Portante / NSR-10) → Nivel → Elemento({dict.name}) → Plano → Geometría → Material → Proceso → Actividad → Responsable → Inspección → Ejecución → Evidencia → Estado.
              </div>
            </div>

            {/* Sección 9: Sub-elementos en la EDT (si tiene hijos) */}
            {kids.length > 0 && (
              <div className="p-3.5 border-b border-slate-300 bg-white">
                <div className="text-[10px] uppercase font-extrabold tracking-wider text-slate-700 flex items-center justify-between mb-2">
                  <span>11. Sub-elementos en la EDT ({kids.length})</span>
                  <span className="text-[9.5px] text-slate-400 font-normal">Clic para navegar al formato</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  {kids.map((k) => {
                    const kNode = DATA[k];
                    return (
                      <button
                        key={k}
                        onClick={() => onSelectNode(k)}
                        className="text-left px-2.5 py-1.5 rounded border border-slate-200 hover:border-blue-500 hover:bg-blue-50 transition-colors flex items-center justify-between group cursor-pointer text-xs"
                      >
                        <div className="flex items-center gap-2 truncate">
                          <span className="font-mono font-bold text-[10.5px] text-blue-700 shrink-0">
                            {k}
                          </span>
                          <span className="text-slate-800 truncate font-semibold">
                            {kNode?.name || k}
                          </span>
                        </div>
                        <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600 shrink-0" />
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Sección 10: Cuadro Oficial de Firmas y Liberación Técnica */}
            <div className="p-4 bg-slate-100">
              <div className="text-[10px] uppercase font-extrabold tracking-wider text-slate-600 mb-3 text-center">
                12. Cuadro Oficial de Firmas y Liberación Técnica
              </div>
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="bg-white p-2.5 rounded border border-slate-300">
                  <div className="h-9 border-b border-dashed border-slate-400 mb-1"></div>
                  <span className="font-bold text-slate-800 text-[10px] block">Residente de Obra</span>
                  <span className="text-[9px] text-slate-500">Ejecución y Control</span>
                </div>

                <div className="bg-white p-2.5 rounded border border-slate-300">
                  <div className="h-9 border-b border-dashed border-slate-400 mb-1"></div>
                  <span className="font-bold text-slate-800 text-[10px] block">Inspector de Calidad</span>
                  <span className="text-[9px] text-slate-500">Verificación y Protocolos</span>
                </div>

                <div className="bg-white p-2.5 rounded border border-slate-300">
                  <div className="h-9 border-b border-dashed border-slate-400 mb-1"></div>
                  <span className="font-bold text-slate-800 text-[10px] block">Profesional Estructural</span>
                  <span className="text-[9px] text-slate-500">Liberación y Aceptación</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* ============================================================ */
        /* PESTAÑA: NORMATIVA NSR-10, ACI Y CRITERIOS GENERALES        */
        /* ============================================================ */
        <div className="flex-1 overflow-y-auto p-4 space-y-4 text-xs bg-slate-50">
          {/* Ficha Específica del Nodo Seleccionado */}
          <section className="border border-blue-200 bg-blue-50/40 rounded-xl p-3.5 space-y-3">
            <div className="flex items-center gap-2 border-b border-blue-200 pb-2">
              <span className="px-2 py-0.5 rounded bg-blue-700 text-white font-mono font-black text-[10px]">
                {dict.code}
              </span>
              <div className="truncate">
                <h3 className="font-bold text-slate-900 text-xs truncate">{dict.name}</h3>
                <span className="text-[10px] text-blue-800 font-semibold uppercase tracking-wider">
                  Especificaciones Técnicas & Normatividad
                </span>
              </div>
            </div>

            {/* Normativa Técnica Aplicable */}
            {dict.normativa && (
              <div className="space-y-3">
                {dict.normativa.tecnica && dict.normativa.tecnica.length > 0 && (
                  <div>
                    <h4 className="text-[10px] uppercase tracking-wider font-extrabold text-slate-700 mb-1.5 flex items-center gap-1.5">
                      <Scale className="w-3.5 h-3.5 text-blue-600" />
                      Normativa Técnica y Estructural
                    </h4>
                    <ul className="space-y-1 pl-1">
                      {dict.normativa.tecnica.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-1.5 text-slate-700 text-[11px]">
                          <span className="text-blue-600 font-bold">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {dict.normativa.sst && dict.normativa.sst.length > 0 && (
                  <div>
                    <h4 className="text-[10px] uppercase tracking-wider font-extrabold text-amber-800 mb-1.5 flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-amber-600" />
                      Seguridad y Salud en el Trabajo (SST)
                    </h4>
                    <ul className="space-y-1 pl-1">
                      {dict.normativa.sst.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-1.5 text-slate-700 text-[11px]">
                          <span className="text-amber-600 font-bold">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {dict.normativa.ambiental && dict.normativa.ambiental.length > 0 && (
                  <div>
                    <h4 className="text-[10px] uppercase tracking-wider font-extrabold text-emerald-800 mb-1.5 flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-emerald-600" />
                      Gestión Ambiental y Sostenibilidad
                    </h4>
                    <ul className="space-y-1 pl-1">
                      {dict.normativa.ambiental.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-1.5 text-slate-700 text-[11px]">
                          <span className="text-emerald-600 font-bold">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {/* Criterios de Calidad, Tolerancias y Rechazo */}
            {dict.criterios && (
              <div className="pt-2 border-t border-blue-200/80 space-y-3">
                {/* Criterios de Aceptación */}
                {dict.criterios.aceptacion && dict.criterios.aceptacion.length > 0 && (
                  <div className="bg-emerald-50/70 border border-emerald-200 rounded-lg p-2.5">
                    <h4 className="text-[10px] uppercase tracking-wider font-extrabold text-emerald-800 mb-1.5 flex items-center gap-1.5">
                      <FileCheck2 className="w-3.5 h-3.5 text-emerald-600" />
                      Criterios de Aceptación y Liberación
                    </h4>
                    <ul className="space-y-1">
                      {dict.criterios.aceptacion.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-1.5 text-emerald-950 text-[11px]">
                          <span className="text-emerald-600 font-bold">✓</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Tolerancias Geométricas */}
                {dict.criterios.tolerancias && dict.criterios.tolerancias.length > 0 && (
                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-2.5">
                    <h4 className="text-[10px] uppercase tracking-wider font-extrabold text-slate-700 mb-1.5 flex items-center gap-1.5">
                      <Scale className="w-3.5 h-3.5 text-indigo-600" />
                      Tolerancias Dimensionales y Geométricas
                    </h4>
                    <ul className="space-y-1">
                      {dict.criterios.tolerancias.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-1.5 text-slate-800 text-[11px]">
                          <span className="text-indigo-600 font-bold">±</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Criterios de Rechazo */}
                {dict.criterios.rechazo && dict.criterios.rechazo.length > 0 && (
                  <div className="bg-rose-50/70 border border-rose-200 rounded-lg p-2.5">
                    <h4 className="text-[10px] uppercase tracking-wider font-extrabold text-rose-800 mb-1.5 flex items-center gap-1.5">
                      <XCircle className="w-3.5 h-3.5 text-rose-600" />
                      Criterios de Rechazo y No Conformidad (RNC)
                    </h4>
                    <ul className="space-y-1">
                      {dict.criterios.rechazo.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-1.5 text-rose-950 text-[11px]">
                          <span className="text-rose-600 font-bold">✕</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Criterios de Seguridad SST */}
                {dict.criterios.seguridad && dict.criterios.seguridad.length > 0 && (
                  <div className="bg-amber-50/70 border border-amber-200 rounded-lg p-2.5">
                    <h4 className="text-[10px] uppercase tracking-wider font-extrabold text-amber-800 mb-1.5 flex items-center gap-1.5">
                      <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
                      Criterios Preventivos de Seguridad Ocupacional
                    </h4>
                    <ul className="space-y-1">
                      {dict.criterios.seguridad.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-1.5 text-amber-950 text-[11px]">
                          <span className="text-amber-600 font-bold">!</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </section>

          {/* Sección de Artículos Transversales Generales */}
          <div className="pt-2 border-t border-slate-200">
            <div className="p-2.5 bg-slate-100 border border-slate-200 rounded-lg text-slate-800 leading-relaxed text-[11px] mb-3">
              <strong>Criterios Transversales del Proyecto (Art. 18 al 23):</strong> Marco regulatorio general aplicable a todas las partidas de la EDT según las especificaciones técnicas del proyecto.
            </div>

            <div className="space-y-3">
              {GENERAL_STANDARDS.map((std) => (
                <article key={std.article} className="border border-slate-200 rounded-lg p-3 bg-white shadow-2xs">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="px-1.5 py-0.5 rounded bg-slate-800 text-white font-mono font-black text-[10px]">
                      Art. {std.article}
                    </span>
                    <h3 className="font-bold text-slate-900 text-xs">{std.title}</h3>
                  </div>

                  <p className="text-slate-600 mb-2 italic text-[11px]">{std.summary}</p>

                  <div className="space-y-1.5 mb-2.5 text-slate-700 leading-relaxed">
                    {std.content.map((c, i) => (
                      <p key={i} className="text-[11px]">{c}</p>
                    ))}
                  </div>

                  {std.table && (
                    <div className="border border-slate-200 rounded overflow-hidden mt-2">
                      <table className="w-full text-left text-[11px]">
                        <thead className="bg-slate-100 border-b border-slate-200 text-slate-700 font-bold">
                          <tr>
                            <th className="p-1.5">Función</th>
                            <th className="p-1.5">Responsable General</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200">
                          {std.table.map((row, idx) => (
                            <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                              <td className="p-1.5 font-medium text-slate-800">{row.role}</td>
                              <td className="p-1.5 text-slate-600">{row.person}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
        </div>
      )}
    </aside>
  );
};
