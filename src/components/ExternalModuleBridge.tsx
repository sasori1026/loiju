/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  ExternalLink, 
  Layers, 
  DollarSign, 
  Calculator, 
  FileText, 
  CheckCircle2, 
  Shield, 
  Sparkles, 
  Copy, 
  Check, 
  Maximize2, 
  Eye, 
  ArrowUpRight,
  RefreshCw,
  SlidersHorizontal,
  Box,
  CheckCircle,
  Cpu
} from 'lucide-react';

export interface ConnectedAppItem {
  id: string;
  title: string;
  subtitle: string;
  url: string;
  tag: string;
  badge?: string;
  description: string;
  features: string[];
  primaryMetric?: string;
  metricLabel?: string;
  concreteVolumeM3?: number;
  steelWeightKg?: number;
  tenorKgM3?: number;
  accentColor?: string;
}

interface ExternalModuleBridgeProps {
  moduleKey: 'quantities' | 'costs' | 'formaleta' | 'edt';
  title: string;
  subtitle: string;
  externalAppUrl?: string;
  connectedApps?: ConnectedAppItem[];
  summaryData: {
    primaryMetricLabel: string;
    primaryMetricValue: string;
    statusBadge: string;
    lastSynced: string;
    description: string;
    bridgeKeyNotes: string[];
  };
}

export default function ExternalModuleBridge({
  moduleKey,
  title,
  subtitle,
  externalAppUrl,
  connectedApps,
  summaryData
}: ExternalModuleBridgeProps) {
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);
  const [activeFrameUrl, setActiveFrameUrl] = useState<string | null>(null);
  const [frameLoading, setFrameLoading] = useState(false);

  const getIcon = () => {
    switch (moduleKey) {
      case 'quantities': return <Calculator className="w-7 h-7 text-emerald-400" />;
      case 'costs': return <DollarSign className="w-7 h-7 text-amber-400" />;
      case 'formaleta': return <Layers className="w-7 h-7 text-blue-400" />;
      case 'edt': return <FileText className="w-7 h-7 text-indigo-400" />;
    }
  };

  const getAccentColor = () => {
    switch (moduleKey) {
      case 'quantities': return 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400';
      case 'costs': return 'border-amber-500/30 bg-amber-500/10 text-amber-400';
      case 'formaleta': return 'border-blue-500/30 bg-blue-500/10 text-blue-400';
      case 'edt': return 'border-indigo-500/30 bg-indigo-500/10 text-indigo-400';
    }
  };

  const copyToClipboard = (url: string) => {
    navigator.clipboard.writeText(url);
    setCopiedUrl(url);
    setTimeout(() => setCopiedUrl(null), 2500);
  };

  const handleOpenFrame = (url: string) => {
    if (activeFrameUrl === url) {
      setActiveFrameUrl(null);
    } else {
      setFrameLoading(true);
      setActiveFrameUrl(url);
    }
  };

  return (
    <div className="flex flex-col gap-6 max-w-6xl mx-auto py-6 px-4">
      {/* Header Banner */}
      <div className="bg-[#0d1527] border border-[#1e293b] rounded-2xl p-6 shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="flex items-start gap-4">
          <div className={`p-3.5 rounded-xl border ${getAccentColor()} flex items-center justify-center shrink-0`}>
            {getIcon()}
          </div>
          <div className="flex flex-col gap-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] uppercase font-mono font-bold px-2.5 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                Módulo Externo Vinculado (API Bridge)
              </span>
              <span className="text-[10px] text-emerald-400 font-mono flex items-center gap-1 bg-emerald-950/40 border border-emerald-800/40 px-2 py-0.5 rounded">
                <CheckCircle2 className="w-3 h-3" /> Conexión Activa
              </span>
              {connectedApps && connectedApps.length > 0 && (
                <span className="text-[10px] text-blue-400 font-mono bg-blue-950/40 border border-blue-800/40 px-2 py-0.5 rounded flex items-center gap-1">
                  <Cpu className="w-3 h-3" /> {connectedApps.length} Apps Anexadas
                </span>
              )}
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">{title}</h2>
            <p className="text-xs sm:text-sm text-gray-400">{subtitle}</p>
          </div>
        </div>

        {/* Global Action if single url provided */}
        {externalAppUrl && (!connectedApps || connectedApps.length === 0) && (
          <div className="flex items-center gap-3 w-full md:w-auto">
            <a
              href={externalAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold px-5 py-3 rounded-xl shadow-lg transition-all text-xs sm:text-sm cursor-pointer border border-blue-400/30 group"
            >
              <span>Abrir Aplicación Independiente</span>
              <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>
        )}
      </div>

      {/* Connected Apps Grid (specifically for multiple steel detailing apps) */}
      {connectedApps && connectedApps.length > 0 && (
        <div className="flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#1e293b] pb-3">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-emerald-400" />
                Aplicaciones de Despiece de Acero Vinculadas
              </h3>
              <p className="text-xs text-gray-400">
                Acceso directo a las {connectedApps.length} aplicaciones independientes para despiece, planillas, mallas y elementos estructurales.
              </p>
            </div>
            <span className="text-[11px] font-mono text-slate-400 bg-slate-900 px-3 py-1 rounded-lg border border-slate-800 shrink-0">
              Modo: 100% Descentralizado
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {connectedApps.map((app, index) => {
              const isFrameActive = activeFrameUrl === app.url;
              return (
                <div 
                  key={app.id || index}
                  className="bg-[#0d1527] border border-[#1e293b] hover:border-emerald-500/40 rounded-2xl p-5 shadow-lg flex flex-col justify-between gap-5 transition-all group relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none" />

                  <div className="flex flex-col gap-3 relative z-10">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-mono uppercase font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                        {app.tag || `Applet #${index + 1}`}
                      </span>
                      {app.badge && (
                        <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-blue-500/10 text-blue-300 border border-blue-500/20">
                          {app.badge}
                        </span>
                      )}
                    </div>

                    <div>
                      <h4 className="text-lg font-bold text-white group-hover:text-emerald-300 transition-colors">
                        {app.title}
                      </h4>
                      <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                        {app.subtitle}
                      </p>
                    </div>

                    <p className="text-xs text-gray-300 bg-slate-900/60 p-3 rounded-xl border border-slate-800/80 leading-relaxed">
                      {app.description}
                    </p>

                    {/* Features checklist */}
                    {app.features && app.features.length > 0 && (
                      <div className="flex flex-col gap-1.5 mt-1">
                        <span className="text-[10px] uppercase font-mono font-bold text-slate-400">Capacidades & Alcance:</span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                          {app.features.map((feat, fIdx) => (
                            <div key={fIdx} className="flex items-center gap-1.5 text-[11px] text-slate-300">
                              <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                              <span className="truncate">{feat}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Metric indicator if available */}
                    {(app.primaryMetric || app.concreteVolumeM3 !== undefined || app.steelWeightKg !== undefined) && (
                      <div className="grid grid-cols-2 gap-2 mt-2">
                        {app.concreteVolumeM3 !== undefined && (
                          <div className="flex flex-col p-2 rounded-lg bg-[#070b13] border border-slate-800">
                            <span className="text-[9px] text-gray-500 font-mono">Concreto</span>
                            <span className="text-[11px] font-bold text-teal-400 font-mono">{app.concreteVolumeM3.toLocaleString()} m³</span>
                          </div>
                        )}
                        {app.steelWeightKg !== undefined && (
                          <div className="flex flex-col p-2 rounded-lg bg-[#070b13] border border-slate-800">
                            <span className="text-[9px] text-gray-500 font-mono">Acero</span>
                            <span className="text-[11px] font-bold text-amber-400 font-mono">{(app.steelWeightKg / 1000).toFixed(1)} T</span>
                          </div>
                        )}
                        {app.tenorKgM3 !== undefined && (
                          <div className="col-span-2 flex justify-between items-center p-2 rounded-lg bg-[#070b13] border border-slate-800">
                            <span className="text-[9px] text-gray-500 font-mono">Tenor</span>
                            <span className="text-[11px] font-bold text-blue-400 font-mono">{app.tenorKgM3} kg/m³</span>
                          </div>
                        )}
                        {app.primaryMetric && !app.concreteVolumeM3 && !app.steelWeightKg && (
                          <div className="col-span-2 flex items-center justify-between p-2.5 rounded-lg bg-[#070b13] border border-slate-800 mt-1">
                            <span className="text-[11px] text-gray-400 font-mono">{app.metricLabel || 'Métrica:'}</span>
                            <span className="text-sm font-bold text-emerald-400 font-mono">{app.primaryMetric}</span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Action buttons */}
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 pt-2 border-t border-[#1e293b] relative z-10">
                    <a
                      href={app.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-semibold px-4 py-2.5 rounded-xl shadow transition-all text-xs cursor-pointer border border-emerald-400/30 group/btn"
                    >
                      <span>Abrir en Pantalla Completa</span>
                      <ExternalLink className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                    </a>

                    <button
                      type="button"
                      onClick={() => handleOpenFrame(app.url)}
                      className={`flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-semibold transition border ${
                        isFrameActive
                          ? 'bg-blue-600/20 text-blue-300 border-blue-500/50'
                          : 'bg-slate-850 hover:bg-slate-800 text-slate-300 border-slate-700'
                      }`}
                      title={isFrameActive ? 'Cerrar visor integrado' : 'Ver app dentro del dashboard'}
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>{isFrameActive ? 'Ocultar' : 'Visor'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => copyToClipboard(app.url)}
                      className="p-2.5 rounded-xl bg-slate-850 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-700 transition flex items-center justify-center"
                      title="Copiar URL directa de la aplicación"
                    >
                      {copiedUrl === app.url ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Interactive In-Dashboard Frame Viewer if toggled */}
          {activeFrameUrl && (
            <div className="bg-[#0d1527] border-2 border-blue-500/40 rounded-2xl p-4 shadow-2xl flex flex-col gap-3 mt-2 animate-fadeIn">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-[#1e293b] pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs font-bold text-white font-mono">Visor Integrado de Aplicación de Despiece</span>
                  <span className="text-[10.5px] text-gray-400 font-mono hidden sm:inline truncate max-w-md">
                    ({activeFrameUrl})
                  </span>
                </div>
                <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      setFrameLoading(true);
                      const current = activeFrameUrl;
                      setActiveFrameUrl(null);
                      setTimeout(() => setActiveFrameUrl(current), 50);
                    }}
                    className="p-1.5 px-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs flex items-center gap-1 border border-slate-700"
                    title="Recargar frame"
                  >
                    <RefreshCw className="w-3 h-3" />
                    <span>Recargar</span>
                  </button>
                  <a
                    href={activeFrameUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 px-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold flex items-center gap-1 shadow"
                  >
                    <Maximize2 className="w-3 h-3" />
                    <span>Pestaña Nueva</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setActiveFrameUrl(null)}
                    className="p-1.5 px-2.5 rounded-lg bg-slate-800 hover:bg-red-500/20 text-slate-400 hover:text-red-400 text-xs border border-slate-700"
                  >
                    ✕ Cerrar
                  </button>
                </div>
              </div>

              <div className="w-full h-[650px] rounded-xl overflow-hidden bg-[#070b13] border border-slate-800 relative">
                {frameLoading && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#070b13]/80 backdrop-blur-xs z-10 gap-3 text-xs text-slate-300 font-mono">
                    <RefreshCw className="w-6 h-6 animate-spin text-emerald-400" />
                    <span>Cargando módulo de despiece...</span>
                  </div>
                )}
                <iframe
                  src={activeFrameUrl}
                  title="Visor de Aplicación de Despiece"
                  className="w-full h-full border-0"
                  allow="fullscreen; clipboard-read; clipboard-write"
                  onLoad={() => setFrameLoading(false)}
                />
              </div>
            </div>
          )}
        </div>
      )}

      {/* Bridge Summary Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-[#0d1527] border border-[#1e293b] rounded-xl p-5 flex flex-col justify-between gap-3">
          <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider font-mono">Resumen Principal (Bridge)</span>
          <div className="flex flex-col">
            <span className="text-2xl sm:text-3xl font-extrabold text-white font-mono">{summaryData.primaryMetricValue}</span>
            <span className="text-xs text-slate-400 mt-1">{summaryData.primaryMetricLabel}</span>
          </div>
          <div className="text-[10px] text-gray-500 font-mono border-t border-[#1e293b] pt-2 flex justify-between">
            <span>Estado: {summaryData.statusBadge}</span>
            <span>Ref: Live API</span>
          </div>
        </div>

        <div className="bg-[#0d1527] border border-[#1e293b] rounded-xl p-5 md:col-span-2 flex flex-col justify-between gap-3">
          <div className="flex justify-between items-center border-b border-[#1e293b] pb-2">
            <span className="text-xs font-semibold text-gray-300 font-mono uppercase tracking-wider">Lectura de Datos y Referencias de Ejecución</span>
            <span className="text-[10px] text-gray-400 font-mono">Última sincronización: {summaryData.lastSynced}</span>
          </div>
          <p className="text-xs text-gray-300 leading-relaxed">{summaryData.description}</p>
          <div className="flex flex-wrap gap-2 pt-1">
            {summaryData.bridgeKeyNotes.map((note, idx) => (
              <span key={idx} className="bg-slate-900 border border-slate-800 text-slate-300 text-[10.5px] px-2.5 py-1 rounded-lg font-mono flex items-center gap-1.5">
                <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                <span>{note}</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Architecture Notice */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 flex items-start gap-3 text-xs text-gray-400">
        <Shield className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
        <div className="flex flex-col gap-1">
          <strong className="text-white font-semibold">Arquitectura de Control Centralizado sin Congestión:</strong>
          <span>
            Esta aplicación central gestiona el Gemelo Digital, Programación Semanal y Control de Obra. Las 2 aplicaciones de despiece de acero operan como herramientas independientes conectadas en pantalla completa para garantizar máxima velocidad, cálculos precisos de figuración y cero sobrecarga de memoria en el tablero principal.
          </span>
        </div>
      </div>
    </div>
  );
}
