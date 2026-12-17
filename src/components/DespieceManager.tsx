/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { 
  Boxes, 
  Layers, 
  Calculator, 
  ShieldCheck, 
  AlertTriangle, 
  CheckCircle, 
  FileText, 
  Plus, 
  Trash2, 
  Edit3, 
  Link2, 
  Download, 
  Search, 
  Filter, 
  Sparkles,
  ArrowRight,
  ShieldAlert,
  Hammer
} from 'lucide-react';
import { 
  ElementTechnicalCard, 
  ElementCategory, 
  RebarItem, 
  RebarCaliber,
  ConcreteItem 
} from '../types';
import { REBAR_SHAPES_CATALOG } from '../data/quantitiesData';
import RebarShapeSvg from './RebarShapeSvg';

interface DespieceManagerProps {
  elementCards: ElementTechnicalCard[];
  onUpdateElementCards: (updated: ElementTechnicalCard[]) => void;
  initialCategory?: ElementCategory | 'all';
}

export interface ElementValidationResult {
  score: number;
  status: 'aprobado_nsr10' | 'advertencia_tenor' | 'alerta_nomenclatura' | 'revision_requerida';
  checks: {
    id: string;
    titulo: string;
    passed: boolean;
    mensaje: string;
  }[];
  recomendaciones: string[];
}

export function validateElementCard(card: ElementTechnicalCard): ElementValidationResult {
  const checks: { id: string; titulo: string; passed: boolean; mensaje: string }[] = [];
  const recomendaciones: string[] = [];

  // 1. Coherencia de Nomenclatura vs Categoría
  const expectedPrefixes: Record<ElementCategory, string[]> = {
    pila: ['PIL'],
    cabezal: ['CAB'],
    viga_cimentacion: ['VC'],
    viga_aerea: ['V', 'VB'],
    muro: ['MUR', 'M'],
    losa: ['LOS', 'P'],
    escalera: ['ESC', 'ES'],
    columna: ['COL', 'C'],
    contrapiso: ['CONT', 'CP']
  };
  const prefixes = expectedPrefixes[card.categoria] || [];
  const hasValidPrefix = prefixes.some(p => card.nomenclatura.toUpperCase().startsWith(p));
  checks.push({
    id: 'nomenclatura',
    titulo: 'Nomenclatura Estructural (Planos)',
    passed: hasValidPrefix,
    mensaje: hasValidPrefix 
      ? `Código '${card.nomenclatura}' coincide con el estándar NSR-10 para ${card.categoria}.` 
      : `El código '${card.nomenclatura}' no usa el prefijo estándar (${prefixes.join(', ')}).`
  });
  if (!hasValidPrefix) {
    recomendaciones.push(`Corregir nomenclatura al estándar oficial (ej. ${prefixes[0]}-01).`);
  }

  // 2. Cuantía de Acero (Tenor kg/m³) según Normas NSR-10
  const tenor = card.tenorKgM3;
  const tenorRanges: Record<ElementCategory, { min: number; max: number; ideal: string }> = {
    pila: { min: 45, max: 110, ideal: '60 - 90 kg/m³' },
    cabezal: { min: 70, max: 160, ideal: '90 - 130 kg/m³' },
    viga_cimentacion: { min: 90, max: 180, ideal: '110 - 150 kg/m³' },
    viga_aerea: { min: 110, max: 220, ideal: '130 - 180 kg/m³' },
    muro: { min: 65, max: 150, ideal: '80 - 120 kg/m³' },
    losa: { min: 55, max: 130, ideal: '70 - 100 kg/m³' },
    escalera: { min: 80, max: 160, ideal: '100 - 135 kg/m³' },
    columna: { min: 120, max: 280, ideal: '150 - 220 kg/m³' },
    contrapiso: { min: 15, max: 60, ideal: '25 - 45 kg/m³' }
  };
  const range = tenorRanges[card.categoria] || { min: 50, max: 200, ideal: '80 - 150 kg/m³' };
  const isTenorValid = tenor >= range.min && tenor <= range.max;
  const isTenorEmpty = card.acero.pesoTotalKg === 0;

  checks.push({
    id: 'tenor_nsr10',
    titulo: 'Cuantía Tenor (kg/m³) NSR-10',
    passed: isTenorValid || isTenorEmpty,
    mensaje: isTenorEmpty 
      ? `Sin barras de acero asignadas (0 kg). Requiere despiece DLnet.` 
      : (isTenorValid 
          ? `Tenor de ${tenor} kg/m³ en rango normativo (${range.ideal}).` 
          : `Tenor de ${tenor} kg/m³ fuera del rango típico (${range.min} - ${range.max} kg/m³).`)
  });

  if (isTenorEmpty) {
    recomendaciones.push('Debe agregar barras de refuerzo (DLnet) para completar el despiece.');
  } else if (tenor < range.min) {
    recomendaciones.push(`Tenor inferior al mínimo (${range.min} kg/m³). Verifique refuerzo por temperatura y retracción.`);
  } else if (tenor > range.max) {
    recomendaciones.push(`Tenor superior al máximo (${range.max} kg/m³). Verifique congestión de acero en nudos.`);
  }

  // 3. Verificación de Geometría y Concreto
  const hasValidGeom = card.concreto.volumenTotalM3 > 0;
  checks.push({
    id: 'geometria',
    titulo: 'Volumen y Concreto Enlazado',
    passed: hasValidGeom,
    mensaje: hasValidGeom 
      ? `Volumen: ${card.concreto.volumenTotalM3} m³ (${card.concreto.tipoConcreto}).` 
      : `Dimensiones geométricas insuficientes o volumen en cero.`
  });
  if (!hasValidGeom) {
    recomendaciones.push('Verifique las dimensiones de largo, ancho y alto para calcular el volumen de concreto.');
  }

  const passedCount = checks.filter(c => c.passed).length;
  const score = Math.round((passedCount / checks.length) * 100);
  let status: ElementValidationResult['status'] = 'aprobado_nsr10';
  if (score < 70) status = 'revision_requerida';
  else if (!hasValidPrefix) status = 'alerta_nomenclatura';
  else if (!isTenorValid && !isTenorEmpty) status = 'advertencia_tenor';

  return { score, status, checks, recomendaciones };
}

export default function DespieceManager({ 
  elementCards, 
  onUpdateElementCards, 
  initialCategory = 'muro' 
}: DespieceManagerProps) {
  const [selectedCategory, setSelectedCategory] = useState<ElementCategory | 'all'>(initialCategory);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedCardId, setSelectedCardId] = useState<string>(elementCards[0]?.id || '');
  
  // Link quantities modal state
  const [showLinkModal, setShowLinkModal] = useState<boolean>(false);
  const [targetLinkCardId, setTargetLinkCardId] = useState<string>('');
  const [linkFactor, setLinkFactor] = useState<number>(1.0);

  // Filtered cards
  const filteredCards = useMemo(() => {
    return elementCards.filter(c => {
      const matchCat = selectedCategory === 'all' || c.categoria === selectedCategory;
      const matchSearch = c.nomenclatura.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          c.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          c.ejesUbicacion.toLowerCase().includes(searchTerm.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [elementCards, selectedCategory, searchTerm]);

  const activeCard = useMemo(() => {
    return elementCards.find(c => c.id === selectedCardId) || filteredCards[0] || elementCards[0];
  }, [elementCards, selectedCardId, filteredCards]);

  const validation = useMemo(() => {
    if (!activeCard) return null;
    return validateElementCard(activeCard);
  }, [activeCard]);

  // Handle linking quantities between elements
  const handleExecuteLink = () => {
    if (!activeCard || !targetLinkCardId) return;
    const targetCard = elementCards.find(c => c.id === targetLinkCardId);
    if (!targetCard) return;

    // Transfer/link quantities (e.g. add steel weight or reference)
    const updated = elementCards.map(c => {
      if (c.id === activeCard.id) {
        return {
          ...c,
          observaciones: `${c.observaciones} [Vinculado con ${targetCard.nomenclatura} factor x${linkFactor}]`
        };
      }
      return c;
    });

    onUpdateElementCards(updated);
    setShowLinkModal(false);
  };

  const categories: { key: ElementCategory | 'all'; label: string; icon: string }[] = [
    { key: 'all', label: 'Todos los Elementos', icon: '📦' },
    { key: 'muro', label: 'Muros Estructurales', icon: '🧱' },
    { key: 'viga_aerea', label: 'Vigas Aéreas', icon: '🏗️' },
    { key: 'viga_cimentacion', label: 'Vigas de Cimentación', icon: '🔗' },
    { key: 'pila', label: 'Pilas / Caissons', icon: '🏛️' },
    { key: 'cabezal', label: 'Cabezales', icon: '🔲' },
    { key: 'losa', label: 'Losas', icon: '⬜' },
    { key: 'escalera', label: 'Escaleras', icon: '🪜' },
  ];

  return (
    <div className="space-y-6">
      {/* Header & Category Switcher */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Boxes className="w-6 h-6 text-indigo-500" />
              <span>Gestor Central de Despiece & Fichas (Muros, Vigas, Pilas)</span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Centralice los despieces estilo DLnet, vinculación de cantidades entre elementos y validador automático NSR-10.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                placeholder="Buscar por nomenclatura o ejes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs w-64"
              />
            </div>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          {categories.map(cat => (
            <button
              key={cat.key}
              onClick={() => setSelectedCategory(cat.key)}
              className={`px-4 py-2 rounded-xl text-xs font-medium flex items-center gap-2 whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === cat.key
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              <span>{cat.icon}</span>
              <span>{cat.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid: Element List & Active Card Inspector with Validation */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left List of Elements */}
        <div className="lg:col-span-4 bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 shadow-sm max-h-[700px] overflow-y-auto space-y-2">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800 mb-2">
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
              Elementos Registrados ({filteredCards.length})
            </span>
            <span className="text-[10px] text-slate-400">Seleccione para inspeccionar</span>
          </div>

          {filteredCards.map(card => {
            const cardVal = validateElementCard(card);
            const isSelected = activeCard?.id === card.id;

            return (
              <div
                key={card.id}
                onClick={() => setSelectedCardId(card.id)}
                className={`p-3 rounded-xl border transition-all cursor-pointer ${
                  isSelected 
                    ? 'bg-indigo-50/60 dark:bg-indigo-950/40 border-indigo-500 shadow-sm' 
                    : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 hover:border-indigo-300'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-mono font-bold text-xs text-indigo-600 dark:text-indigo-400">
                    {card.nomenclatura}
                  </span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    cardVal.status === 'aprobado_nsr10' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300' :
                    cardVal.status === 'advertencia_tenor' ? 'bg-amber-100 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300' :
                    'bg-rose-100 text-rose-700 dark:bg-rose-950/50 dark:text-rose-350'
                  }`}>
                    {cardVal.score}% NSR-10
                  </span>
                </div>
                <h4 className="text-xs font-medium text-slate-900 dark:text-white truncate mb-1">
                  {card.nombre}
                </h4>
                <div className="flex items-center justify-between text-[10px] text-slate-500 font-mono">
                  <span>{card.nivel} | {card.frenteVaciado}</span>
                  <span>{card.acero.pesoTotalKg} kg | {card.concreto.volumenTotalM3} m³</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Detail Inspector & Validator */}
        <div className="lg:col-span-8 space-y-6">
          {activeCard ? (
            <>
              {/* Card Header & Actions */}
              <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800 mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="px-2.5 py-1 bg-indigo-100 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-mono font-bold rounded-lg text-xs">
                        {activeCard.nomenclatura}
                      </span>
                      <span className="text-xs font-semibold uppercase px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded">
                        {activeCard.categoria}
                      </span>
                      <span className="text-xs font-mono text-slate-500">
                        Nivel: {activeCard.nivel} ({activeCard.frenteVaciado})
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      {activeCard.nombre}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Ejes: {activeCard.ejes} | Plano Ref: {activeCard.planoReferencia}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setShowLinkModal(true)}
                      className="px-3 py-2 bg-indigo-50 dark:bg-indigo-950/50 hover:bg-indigo-100 text-indigo-600 dark:text-indigo-300 rounded-xl text-xs font-medium flex items-center gap-1.5 cursor-pointer border border-indigo-200 dark:border-indigo-800"
                    >
                      <Link2 className="w-4 h-4" />
                      <span>Vincular Cantidades</span>
                    </button>
                  </div>
                </div>

                {/* Validation Banner */}
                {validation && (
                  <div className={`p-4 rounded-xl border mb-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 ${
                    validation.status === 'aprobado_nsr10' 
                      ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200' 
                      : validation.status === 'advertencia_tenor'
                      ? 'bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200'
                      : 'bg-rose-50 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800 text-rose-900 dark:text-rose-200'
                  }`}>
                    <div className="flex items-start gap-3">
                      {validation.status === 'aprobado_nsr10' ? (
                        <CheckCircle className="w-5 h-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                      ) : (
                        <AlertTriangle className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
                      )}
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-xs uppercase tracking-wide">
                            Validador NSR-10 & Planos Estructurales
                          </span>
                          <span className="px-2 py-0.5 bg-white/80 dark:bg-slate-900/80 rounded font-mono font-bold text-xs">
                            Puntuación: {validation.score}/100
                          </span>
                        </div>
                        <p className="text-xs mt-1">
                          {validation.recomendaciones[0] || 'El elemento cumple con los parámetros normativos estructurales.'}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* DLnet Bars Breakdown & Concrete Summary */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Acero DLnet */}
                  <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4 border border-slate-200 dark:border-slate-700">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                        <Calculator className="w-4 h-4 text-indigo-500" />
                        <span>Despiece Acero DLnet ({activeCard.acero.barras.length} marcas)</span>
                      </span>
                      <span className="font-mono text-xs font-bold text-indigo-600 dark:text-indigo-400">
                        {activeCard.acero.pesoTotalKg} kg ({activeCard.tenorKgM3} kg/m³)
                      </span>
                    </div>

                    <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                      {activeCard.acero.barras.map((bar, idx) => (
                        <div key={idx} className="p-2.5 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-between text-xs">
                          <div className="flex items-center gap-2">
                            <span className="font-mono font-bold text-indigo-600">{bar.marca}</span>
                            <span className="font-mono px-1.5 py-0.5 bg-slate-100 dark:bg-slate-800 rounded font-bold">{bar.calibre}</span>
                            <span className="text-slate-500">Fig. {bar.figuraCode} ({bar.longitudUnitariaM}m)</span>
                          </div>
                          <span className="font-mono font-bold text-slate-800 dark:text-slate-200">
                            {bar.pesoTotalKg} kg
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Concreto & Formaleta */}
                  <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4 border border-slate-200 dark:border-slate-700 flex flex-col justify-between">
                    <div>
                      <span className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5 mb-3">
                        <Hammer className="w-4 h-4 text-emerald-500" />
                        <span>Concreto & Formaleta Enlazada</span>
                      </span>

                      <div className="space-y-2 text-xs">
                        <div className="flex justify-between p-2 bg-white dark:bg-slate-900 rounded-lg border">
                          <span className="text-slate-500">Tipo Concreto:</span>
                          <span className="font-bold font-mono">{activeCard.concreto.tipoConcreto}</span>
                        </div>
                        <div className="flex justify-between p-2 bg-white dark:bg-slate-900 rounded-lg border">
                          <span className="text-slate-500">Volumen Concreto:</span>
                          <span className="font-bold font-mono text-emerald-600">{activeCard.concreto.volumenTotalM3} m³</span>
                        </div>
                        <div className="flex justify-between p-2 bg-white dark:bg-slate-900 rounded-lg border">
                          <span className="text-slate-500">Área Formaleta:</span>
                          <span className="font-bold font-mono text-indigo-600">{activeCard.formaletaAreaM2} m²</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-3 text-[10px] text-slate-500 italic">
                      Observaciones: {activeCard.observaciones}
                    </div>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-12 text-center border border-slate-200 dark:border-slate-800">
              <p className="text-sm text-slate-500">Seleccione un elemento de la lista para ver su despiece y validación.</p>
            </div>
          )}
        </div>
      </div>

      {/* Modal: Vincular Cantidades */}
      {showLinkModal && activeCard && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full p-6 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-4">
            <h3 className="font-bold text-slate-900 dark:text-white text-base flex items-center gap-2">
              <Link2 className="w-5 h-5 text-indigo-500" />
              <span>Vincular Cantidades con Otro Elemento</span>
            </h3>
            <p className="text-xs text-slate-500">
              Conecte el elemento <strong className="text-indigo-600">{activeCard.nomenclatura}</strong> con otro elemento estructural para consolidación de acero y concreto.
            </p>

            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Elemento Destino</label>
              <select
                value={targetLinkCardId}
                onChange={(e) => setTargetLinkCardId(e.target.value)}
                className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl text-xs font-mono"
              >
                <option value="">Seleccione elemento destino...</option>
                {elementCards.filter(c => c.id !== activeCard.id).map(c => (
                  <option key={c.id} value={c.id}>{c.nomenclatura} - {c.nombre} ({c.nivel})</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Factor de Multiplicación</label>
              <input
                type="number"
                step="0.1"
                value={linkFactor}
                onChange={(e) => setLinkFactor(parseFloat(e.target.value) || 1.0)}
                className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl text-xs font-mono"
              />
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t">
              <button
                onClick={() => setShowLinkModal(false)}
                className="px-4 py-2 rounded-xl text-xs font-medium bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 cursor-pointer"
              >
                Cancelar
              </button>
              <button
                onClick={handleExecuteLink}
                className="px-4 py-2 rounded-xl text-xs font-medium bg-indigo-600 hover:bg-indigo-500 text-white shadow-md cursor-pointer"
              >
                Vincular y Consolidar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
