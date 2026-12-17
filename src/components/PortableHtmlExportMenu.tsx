import React, { useState, useRef, useEffect } from 'react';
import { FileCode2, Download, ChevronDown, Check, Layers, Box } from 'lucide-react';
import {
  downloadEntrega2FullHtml,
  downloadEntrega2NumeralHtml,
  downloadVisor3DHtml,
  Entrega2NumeralId
} from '../services/portableHtmlExporter';
import { MasterSyncResult } from '../services/masterAutoSyncService';

interface PortableHtmlExportMenuProps {
  masterSyncResult?: MasterSyncResult | null;
  modoTenorSincronizado?: boolean;
  compact?: boolean;
}

const NUMERALES: { id: Entrega2NumeralId; label: string; desc: string }[] = [
  { id: '2.1', label: '2.1 Sectorización & Nomenclatura', desc: 'F1–F4, Muros M1–M15, 40 Pilas, Vigas VF, 20 Losas + SVG' },
  { id: '2.2', label: '2.2 Cantidades, Memorias & Dibujos', desc: 'CANTIDADES, Excavación, Formaleta + SVG Mallas' },
  { id: '2.3', label: '2.3 Tenores por Subsistema', desc: 'Cuantías globales y base intercambiable 12,255 / 12,738 m²' },
  { id: '2.4', label: '2.4 Rendimientos de Ejecución', desc: 'Ciclo 24h, cuadrillas, rotación por frentes y bombeo' },
  { id: '2.5', label: '2.5 Programa de Suministros', desc: 'Acero #10–6mm, stocks 3 días y suministros +5%' }
];

export const PortableHtmlExportMenu: React.FC<PortableHtmlExportMenuProps> = ({
  masterSyncResult,
  modoTenorSincronizado = false,
  compact = false
}) => {
  const [open, setOpen] = useState(false);
  const [downloadedLabel, setDownloadedLabel] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onOutsideClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutsideClick);
    return () => document.removeEventListener('mousedown', onOutsideClick);
  }, []);

  const notify = (label: string) => {
    setDownloadedLabel(label);
    setTimeout(() => setDownloadedLabel(null), 2800);
  };

  const handleDownloadFull = () => {
    downloadEntrega2FullHtml({ masterSyncResult, modoTenorSincronizado });
    notify('Entrega 2 Completa (.html)');
    setOpen(false);
  };

  const handleDownload3D = () => {
    downloadVisor3DHtml({ masterSyncResult, modoTenorSincronizado });
    notify('Visor 3D Frentes (.html)');
    setOpen(false);
  };

  const handleDownloadNumeral = (id: Entrega2NumeralId) => {
    downloadEntrega2NumeralHtml(id, { masterSyncResult, modoTenorSincronizado });
    notify(`Numeral ${id} (.html)`);
    setOpen(false);
  };

  return (
    <div className="relative inline-flex" ref={menuRef}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className={`flex items-center gap-1.5 rounded-lg border transition cursor-pointer font-semibold ${
          compact
            ? 'px-2.5 py-1.5 bg-emerald-950/80 hover:bg-emerald-900 border-emerald-700/70 text-emerald-300 text-xs'
            : 'px-3 py-1.5 bg-gradient-to-r from-emerald-700 to-cyan-700 hover:from-emerald-600 hover:to-cyan-600 border-emerald-400/40 text-white text-xs shadow-md'
        }`}
        title="Descargar Entrega 2, Visor 3D o cada numeral como archivo HTML portátil 100% offline"
      >
        {downloadedLabel ? (
          <>
            <Check className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
            <span className="whitespace-nowrap">Descargado</span>
          </>
        ) : (
          <>
            <FileCode2 className="w-3.5 h-3.5 shrink-0" />
            <span className="whitespace-nowrap">HTML Offline E2</span>
            <ChevronDown className={`w-3.5 h-3.5 transition-transform ${open ? 'rotate-180' : ''}`} />
          </>
        )}
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 w-80 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl z-50 overflow-hidden text-left">
          <div className="px-3.5 py-2.5 bg-slate-950 border-b border-slate-800">
            <div className="text-[11px] font-mono font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5" />
              <span>Exportación Portátil 100% Offline</span>
            </div>
            <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">
              Archivos .html autocontenidos con tablas OLED, planos SVG y Visor 3D sin internet.
            </p>
          </div>

          <div className="p-2 border-b border-slate-800 space-y-1.5">
            <button
              type="button"
              onClick={handleDownloadFull}
              className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-gradient-to-r from-cyan-600/20 to-emerald-600/20 hover:from-cyan-600/35 hover:to-emerald-600/35 border border-cyan-500/40 text-left transition cursor-pointer"
            >
              <div>
                <div className="text-xs font-bold text-white">Entrega 2 Completa (2.1–2.5 + 3D)</div>
                <div className="text-[10px] text-cyan-300 font-mono">Paquete integral con 5 numerales y Visor 3D</div>
              </div>
              <Download className="w-4 h-4 text-emerald-400 shrink-0" />
            </button>

            <button
              type="button"
              onClick={handleDownload3D}
              className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-gradient-to-r from-blue-600/20 to-amber-500/15 hover:from-blue-600/35 hover:to-amber-500/25 border border-blue-500/40 text-left transition cursor-pointer"
            >
              <div className="min-w-0">
                <div className="text-xs font-bold text-white flex items-center gap-1.5">
                  <Box className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  <span>Visor 3D Frentes 1–4 (.html)</span>
                </div>
                <div className="text-[10px] text-amber-300 font-mono truncate">Modelo 3D offline por Frentes, Sectores y Rayos X</div>
              </div>
              <Download className="w-4 h-4 text-cyan-400 shrink-0" />
            </button>
          </div>

          <div className="p-2 space-y-1">
            <div className="px-2 py-1 text-[10px] font-mono uppercase text-slate-500 font-bold">
              Descarga Individual por Numeral
            </div>
            {NUMERALES.map((num) => (
              <button
                key={num.id}
                type="button"
                onClick={() => handleDownloadNumeral(num.id)}
                className="w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg hover:bg-slate-800 text-left transition cursor-pointer group"
              >
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-slate-200 group-hover:text-cyan-300 truncate">
                    {num.label}
                  </div>
                  <div className="text-[10px] text-slate-400 truncate">{num.desc}</div>
                </div>
                <Download className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-400 shrink-0" />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
