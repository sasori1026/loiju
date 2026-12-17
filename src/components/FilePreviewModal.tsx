import React, { useState, useRef } from 'react';
import { ProjectFile } from '../types/projects';
import { ConstrunalmedLogo } from './ConstrunalmedLogo';
import { 
  X, 
  Printer, 
  Download, 
  ExternalLink, 
  Copy, 
  Check, 
  ZoomIn, 
  ZoomOut, 
  RotateCw, 
  Maximize2, 
  FileText, 
  Image as ImageIcon, 
  Layers, 
  FileSpreadsheet,
  Link2,
  Calendar,
  User,
  ShieldCheck,
  FileCheck2,
  Info
} from 'lucide-react';

interface FilePreviewModalProps {
  file: ProjectFile | null;
  onClose: () => void;
}

export const FilePreviewModal: React.FC<FilePreviewModalProps> = ({ file, onClose }) => {
  const [zoomLevel, setZoomLevel] = useState<number>(100);
  const [rotation, setRotation] = useState<number>(0);
  const [copied, setCopied] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'preview' | 'details'>('preview');
  const printRef = useRef<HTMLDivElement>(null);

  if (!file) return null;

  const handleZoomIn = () => setZoomLevel((prev) => Math.min(prev + 20, 200));
  const handleZoomOut = () => setZoomLevel((prev) => Math.max(prev - 20, 60));
  const handleResetZoom = () => {
    setZoomLevel(100);
    setRotation(0);
  };
  const handleRotate = () => setRotation((prev) => (prev + 90) % 360);

  const handlePrint = () => {
    window.print();
  };

  const handleCopyLink = () => {
    const linkToCopy = file.externalLink || window.location.href;
    navigator.clipboard.writeText(linkToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleDownload = () => {
    // If it has a URL or base64 data
    if (file.url) {
      const a = document.createElement('a');
      a.href = file.url;
      a.download = `${file.name.toLowerCase().replace(/\s+/g, '_')}`;
      a.target = '_blank';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      return;
    }

    // Otherwise download the printable document report as a structured text/html file
    const content = `
CONSTRUNALMED - VISTA TÉCNICA OFICIAL
Proyecto: ${file.printableContent?.projectTitle || 'Torre Sonora Montaña - Etapa 1'}
Código Documental: ${file.printableContent?.documentCode || file.id}
Fecha: ${file.printableContent?.date || file.uploadDate}
Autor: ${file.author} (${file.authorRole || 'Técnico'})
Revisión: ${file.printableContent?.revision || 'Rev. 1'}
--------------------------------------------------
${file.description || ''}
${file.printableContent?.summary || ''}
    `.trim();

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${file.name.toLowerCase().replace(/\s+/g, '_')}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const pContent = file.printableContent;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-sm p-2 sm:p-4 overflow-hidden animate-fade-in">
      {/* Container Dialog */}
      <div className="bg-slate-900 border border-slate-700 w-full max-w-5xl h-[92vh] max-h-[920px] rounded-2xl shadow-2xl flex flex-col overflow-hidden text-slate-100">
        
        {/* Top Control Bar */}
        <div className="bg-slate-900 border-b border-slate-800 px-4 py-2.5 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-lg bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 shrink-0">
              {file.type === 'image' ? (
                <ImageIcon className="w-5 h-5" />
              ) : file.type === 'spreadsheet' ? (
                <FileSpreadsheet className="w-5 h-5 text-emerald-400" />
              ) : (
                <FileText className="w-5 h-5 text-blue-400" />
              )}
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700">
                  Módulo {file.moduleKey}
                </span>
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-blue-900/60 text-blue-300 border border-blue-700/50">
                  {file.category.toUpperCase()}
                </span>
                {file.printableContent?.documentCode && (
                  <span className="hidden sm:inline-block text-[10px] font-mono text-slate-400">
                    {file.printableContent.documentCode}
                  </span>
                )}
              </div>
              <h3 className="text-sm sm:text-base font-bold text-white truncate max-w-md mt-0.5" title={file.name}>
                {file.name}
              </h3>
            </div>
          </div>

          {/* Action Tools: Zoom, Print, Hyperlink, Download, Close */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Zoom Controls */}
            <div className="hidden md:flex items-center bg-slate-800/90 rounded-lg border border-slate-700/80 p-0.5 text-xs">
              <button
                onClick={handleZoomOut}
                className="p-1.5 hover:bg-slate-700 text-slate-300 hover:text-white rounded transition-colors cursor-pointer"
                title="Reducir zoom"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={handleResetZoom}
                className="px-2 py-1 text-[11px] font-mono font-semibold text-slate-300 hover:text-white transition-colors cursor-pointer"
                title="Restablecer zoom (100%)"
              >
                {zoomLevel}%
              </button>
              <button
                onClick={handleZoomIn}
                className="p-1.5 hover:bg-slate-700 text-slate-300 hover:text-white rounded transition-colors cursor-pointer"
                title="Aumentar zoom"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
              {file.type === 'image' && (
                <button
                  onClick={handleRotate}
                  className="p-1.5 hover:bg-slate-700 text-slate-300 hover:text-white rounded border-l border-slate-700 ml-1 transition-colors cursor-pointer"
                  title="Girar imagen 90°"
                >
                  <RotateCw className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Hyperlink Button */}
            {file.externalLink && (
              <a
                href={file.externalLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-indigo-600/30 hover:bg-indigo-600/50 text-indigo-300 hover:text-white border border-indigo-500/40 text-xs font-bold transition-all cursor-pointer"
                title="Abrir enlace externo / nube en nueva pestaña"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span className="hidden lg:inline">Abrir Enlace</span>
              </a>
            )}

            {/* Copy Link Button */}
            <button
              onClick={handleCopyLink}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer border ${
                copied
                  ? 'bg-emerald-600 text-white border-emerald-500'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border-slate-700'
              }`}
              title="Copiar hipervínculo al portapapeles"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-white" /> : <Copy className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{copied ? '¡Copiado!' : 'Copiar Link'}</span>
            </button>

            {/* Print Button (Vista Previa Estilo Impresión) */}
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-all shadow-xs cursor-pointer"
              title="Imprimir documento / Guardar como PDF"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Imprimir</span>
            </button>

            {/* Download Button */}
            <button
              onClick={handleDownload}
              className="p-1.5 sm:px-2.5 sm:py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 text-xs font-bold transition-all cursor-pointer"
              title="Descargar archivo a tu PC"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline ml-1.5">Descargar</span>
            </button>

            <div className="w-px h-5 bg-slate-800 mx-1" />

            {/* Close Button */}
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
              title="Cerrar vista previa (Esc)"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* View Switcher Bar */}
        <div className="bg-slate-900/90 border-b border-slate-800/80 px-4 py-1.5 flex items-center justify-between text-xs">
          <div className="flex items-center gap-1">
            <button
              onClick={() => setActiveTab('preview')}
              className={`px-3 py-1 rounded-md font-semibold transition-colors cursor-pointer ${
                activeTab === 'preview'
                  ? 'bg-slate-800 text-blue-400 border border-slate-700'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Vista Previa Tipo Impresión
            </button>
            <button
              onClick={() => setActiveTab('details')}
              className={`px-3 py-1 rounded-md font-semibold transition-colors cursor-pointer ${
                activeTab === 'details'
                  ? 'bg-slate-800 text-blue-400 border border-slate-700'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Ficha de Metadatos & Vínculos
            </button>
          </div>

          <div className="text-[11px] text-slate-400 hidden sm:flex items-center gap-2">
            <span>Subido por: <strong className="text-slate-200">{file.author}</strong></span>
            <span>·</span>
            <span>{file.uploadDate}</span>
          </div>
        </div>

        {/* Main Canvas / Paper Preview Area */}
        <div className="flex-1 bg-slate-950 overflow-auto p-3 sm:p-6 flex justify-center items-start">
          
          {activeTab === 'preview' && (
            <div 
              ref={printRef}
              className="transition-transform duration-150 origin-top flex flex-col items-center"
              style={{ transform: `scale(${zoomLevel / 100})` }}
            >
              {/* If it's an image (like architectural blueprint or photo) */}
              {file.type === 'image' && file.url ? (
                <div className="flex flex-col items-center max-w-4xl space-y-4">
                  <div className="bg-white p-3 sm:p-4 rounded-xl shadow-2xl border border-slate-300 inline-block overflow-hidden">
                    <img
                      src={file.url}
                      alt={file.name}
                      className="max-h-[600px] object-contain rounded-lg transition-transform duration-200"
                      style={{ transform: `rotate(${rotation}deg)` }}
                    />
                    <div className="mt-2 pt-2 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-500">
                      <span>{file.name}</span>
                      <span>Escala 1:100 · Aprobado para Construcción</span>
                    </div>
                  </div>

                  {/* Below image printable description */}
                  {pContent && (
                    <div className="w-full max-w-3xl bg-white text-slate-900 p-6 rounded-xl shadow-lg border border-slate-200 text-left space-y-3">
                      <h4 className="font-bold text-sm text-slate-800 border-b pb-1">
                        Especificación del Plano / Imagen
                      </h4>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {pContent.summary}
                      </p>
                    </div>
                  )}
                </div>
              ) : (
                /* Simulated Official Print Preview Sheet (A4 / Letter Sheet) */
                <div className="w-[790px] min-h-[1050px] bg-white text-slate-900 p-10 sm:p-14 shadow-2xl rounded-sm border border-slate-300 relative select-text flex flex-col justify-between font-sans leading-relaxed">
                  
                  {/* Watermark */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none opacity-[0.03] rotate-[-25deg]">
                    <span className="text-[110px] font-black text-slate-900 tracking-widest uppercase">
                      CONSTRUNALMED
                    </span>
                  </div>

                  {/* Sheet Header */}
                  <div>
                    <div className="border-b-2 border-slate-900 pb-4 mb-6 flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <ConstrunalmedLogo size="md" withGlow={false} />
                        <div>
                          <div className="text-[10px] font-black tracking-widest text-slate-500 uppercase">
                            SISTEMA DE GESTIÓN TÉCNICA & CALIDAD
                          </div>
                          <div className="text-lg font-black text-slate-900 tracking-tight uppercase">
                            CONSTRUNALMED S.A.S.
                          </div>
                          <div className="text-[11px] font-semibold text-blue-700">
                            {pContent?.projectTitle || 'TORRE SONORA MONTAÑA — ETAPA 1'}
                          </div>
                        </div>
                      </div>

                      {/* Header Table / Stamps */}
                      <div className="border border-slate-300 text-[10px] rounded overflow-hidden">
                        <div className="bg-slate-100 px-2 py-1 font-bold border-b border-slate-300 flex justify-between gap-4">
                          <span>CÓDIGO:</span>
                          <span className="font-mono">{pContent?.documentCode || file.id}</span>
                        </div>
                        <div className="px-2 py-0.5 flex justify-between gap-4">
                          <span>REVISIÓN:</span>
                          <span className="font-semibold">{pContent?.revision || 'Rev. 01'}</span>
                        </div>
                        <div className="px-2 py-0.5 flex justify-between gap-4 border-t border-slate-200">
                          <span>FECHA:</span>
                          <span>{pContent?.date || file.uploadDate}</span>
                        </div>
                        <div className="px-2 py-0.5 flex justify-between gap-4 border-t border-slate-200 bg-slate-50">
                          <span>MÓDULO:</span>
                          <span className="font-bold text-blue-700">{file.moduleKey}</span>
                        </div>
                      </div>
                    </div>

                    {/* Document Title Banner */}
                    <div className="bg-slate-100 border border-slate-300 p-3 rounded mb-6 text-center">
                      <h2 className="text-base font-black text-slate-900 uppercase tracking-tight">
                        {file.name}
                      </h2>
                      {file.description && (
                        <p className="text-xs text-slate-600 mt-1 max-w-xl mx-auto italic">
                          "{file.description}"
                        </p>
                      )}
                    </div>

                    {/* Document Body Sections */}
                    <div className="space-y-5 text-xs text-slate-800">
                      {pContent?.summary && (
                        <div className="p-3.5 bg-blue-50/70 border-l-4 border-blue-600 rounded-r text-slate-800 space-y-1">
                          <span className="font-bold text-[11px] uppercase tracking-wider text-blue-900 block">
                            Resumen Ejecutivo / Alcance Técnico
                          </span>
                          <p className="text-xs leading-relaxed text-slate-700">
                            {pContent.summary}
                          </p>
                        </div>
                      )}

                      {pContent?.sections?.map((sec, idx) => (
                        <div key={idx} className="space-y-2">
                          <h4 className="font-black text-xs text-slate-900 uppercase border-b border-slate-200 pb-1">
                            {sec.title}
                          </h4>
                          <p className="text-xs leading-relaxed text-slate-700">
                            {sec.body}
                          </p>
                          {sec.items && sec.items.length > 0 && (
                            <ul className="list-disc pl-5 space-y-1 text-slate-700 pt-1">
                              {sec.items.map((item, itemIdx) => (
                                <li key={itemIdx}>{item}</li>
                              ))}
                            </ul>
                          )}
                        </div>
                      ))}

                      {/* Printable Table (e.g. materials, checklists, signoffs) */}
                      {pContent?.table && (
                        <div className="pt-2">
                          <h4 className="font-black text-xs text-slate-900 uppercase mb-2">
                            Matriz de Datos / Registros de Verificación
                          </h4>
                          <div className="border border-slate-300 rounded overflow-hidden">
                            <table className="w-full text-[10px] text-left">
                              <thead className="bg-slate-800 text-white font-bold">
                                <tr>
                                  {pContent.table.headers.map((h, i) => (
                                    <th key={i} className="p-2 border-r border-slate-700 last:border-0">
                                      {h}
                                    </th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-slate-200 text-slate-800">
                                {pContent.table.rows.map((row, rIdx) => (
                                  <tr key={rIdx} className={rIdx % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                                    {row.map((cell, cIdx) => (
                                      <td key={cIdx} className="p-2 border-r border-slate-200 last:border-0">
                                        {cell}
                                      </td>
                                    ))}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Sheet Footer with Signatures & Stamp */}
                  <div className="pt-8 mt-8 border-t border-slate-300">
                    <div className="grid grid-cols-3 gap-4 text-center text-[10px] text-slate-600 mb-6">
                      <div className="border-t border-slate-400 pt-1">
                        <div className="font-bold text-slate-800">{file.author}</div>
                        <div>{file.authorRole || 'Responsable de Elaboración'}</div>
                      </div>
                      <div className="border-t border-slate-400 pt-1">
                        <div className="font-bold text-slate-800">{pContent?.approvedBy || 'Ing. Santiago Tabares'}</div>
                        <div>Dirección Técnica / Interventoría</div>
                      </div>
                      <div className="border-t border-slate-400 pt-1">
                        <div className="font-bold text-emerald-700 font-mono">DOCUMENTO LIBERADO</div>
                        <div>Validado en Sistema Construnalmed</div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-[9px] text-slate-400 pt-2 border-t border-slate-200">
                      <span>Proyecto Sonora Montaña Etapa 1 · CONSTRUNALMED</span>
                      {pContent?.notes && <span>{pContent.notes}</span>}
                      <span>Página 1 de 1</span>
                    </div>
                  </div>

                </div>
              )}
            </div>
          )}

          {/* Details & Metadata Tab */}
          {activeTab === 'details' && (
            <div className="max-w-2xl w-full bg-slate-900 border border-slate-800 rounded-2xl p-6 text-slate-100 space-y-5">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h4 className="text-base font-bold text-white flex items-center gap-2">
                  <Info className="w-4 h-4 text-blue-400" />
                  <span>Detalles del Archivo & Hipervínculos</span>
                </h4>
                <span className="text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">
                  ID: {file.id}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="bg-slate-800/60 p-3.5 rounded-xl border border-slate-700/60 space-y-1">
                  <span className="text-slate-400 block text-[11px]">Nombre del Documento</span>
                  <span className="font-bold text-white block">{file.name}</span>
                </div>

                <div className="bg-slate-800/60 p-3.5 rounded-xl border border-slate-700/60 space-y-1">
                  <span className="text-slate-400 block text-[11px]">Módulo Vinculado</span>
                  <span className="font-bold text-blue-300 block">Módulo {file.moduleKey}</span>
                </div>

                <div className="bg-slate-800/60 p-3.5 rounded-xl border border-slate-700/60 space-y-1">
                  <span className="text-slate-400 block text-[11px]">Tipo de Archivo / Categoría</span>
                  <span className="font-semibold text-slate-200 block capitalize">
                    {file.type} · {file.category} ({file.size || '350 KB'})
                  </span>
                </div>

                <div className="bg-slate-800/60 p-3.5 rounded-xl border border-slate-700/60 space-y-1">
                  <span className="text-slate-400 block text-[11px]">Autor & Rol</span>
                  <span className="font-semibold text-slate-200 block">
                    {file.author} {file.authorRole ? `(${file.authorRole})` : ''}
                  </span>
                </div>
              </div>

              {/* External Hyperlink Box */}
              <div className="bg-slate-800/90 border border-slate-700 p-4 rounded-xl space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white flex items-center gap-1.5">
                    <Link2 className="w-4 h-4 text-indigo-400" />
                    <span>Hipervínculo a la Nube (Drive / BIM 360 / Servidor)</span>
                  </span>
                  {file.externalLink && (
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-800 font-semibold">
                      Enlace Activo
                    </span>
                  )}
                </div>

                {file.externalLink ? (
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                    <input
                      type="text"
                      readOnly
                      value={file.externalLink}
                      className="flex-1 bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs font-mono text-slate-300 truncate select-all"
                    />
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={handleCopyLink}
                        className="px-3 py-2 rounded-lg bg-slate-700 hover:bg-slate-600 text-white text-xs font-bold transition-colors cursor-pointer"
                      >
                        {copied ? '¡Copiado!' : 'Copiar'}
                      </button>
                      <a
                        href={file.externalLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3.5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <span>Visitar</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                ) : (
                  <p className="text-xs text-slate-400 italic">
                    Este archivo está almacenado en memoria local del proyecto. Puedes asignarle una URL externa de almacenamiento cuando desees.
                  </p>
                )}
              </div>

              {/* How it works explanation */}
              <div className="bg-blue-950/30 border border-blue-800/40 p-4 rounded-xl text-xs text-blue-200 space-y-2">
                <span className="font-bold flex items-center gap-1.5 text-blue-300">
                  <ShieldCheck className="w-4 h-4" />
                  <span>¿Cómo funciona la vista previa e hipervínculos en CONSTRUNALMED?</span>
                </span>
                <p className="text-[11px] leading-relaxed text-blue-100/90">
                  Cualquier archivo adjunto o subido en los módulos cuenta con su ficha generadora con formato imprimible A4 oficial, posibilidad de descarga directa a PC, enlace de referencia y zoom interactivo. De esta forma, cualquier usuario del proyecto puede inspeccionar planos, memorias o especificaciones antes de vaciados o compras.
                </p>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
