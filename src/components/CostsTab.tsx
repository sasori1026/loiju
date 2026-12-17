/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  DollarSign, 
  Layers, 
  ChevronRight, 
  TrendingUp, 
  BookOpen, 
  FileSpreadsheet,
  Download,
  Calculator,
  ShieldCheck,
  Building2,
  PieChart
} from 'lucide-react';
import { BUDGET_CHAPTERS_DATA, APU_ITEMS_DATA } from '../data/wbsData';
import { BudgetChapter, APUItem } from '../types';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';

export default function CostsTab() {
  const [chapters, setChapters] = useState<BudgetChapter[]>(BUDGET_CHAPTERS_DATA);
  const [selectedApu, setSelectedApu] = useState<APUItem | null>(APU_ITEMS_DATA[0]);
  const [activeSubTab, setActiveSubTab] = useState<'presupuesto' | 'apus' | 'frentes' | 'flujocaja'>('presupuesto');

  // Update quantity and recalculate sum totals
  const handleQuantityChange = (chapterId: string, itemCode: string, newQtyVal: string) => {
    const numericQty = parseFloat(newQtyVal) || 0;

    const updated = chapters.map(ch => {
      if (ch.id === chapterId) {
        const updatedItems = ch.items.map(item => {
          if (item.code === itemCode) {
            return {
              ...item,
              quantity: numericQty,
              total: Math.round(numericQty * item.unitPrice)
            };
          }
          return item;
        });

        const newSubtotal = updatedItems.reduce((acc, curr) => acc + curr.total, 0);

        return {
          ...ch,
          subtotal: newSubtotal,
          items: updatedItems
        };
      }
      return ch;
    });

    setChapters(updated);
  };

  // Update unit price and recalculate totals
  const handleUnitPriceChange = (chapterId: string, itemCode: string, newPriceVal: string) => {
    const numericPrice = parseFloat(newPriceVal) || 0;

    const updated = chapters.map(ch => {
      if (ch.id === chapterId) {
        const updatedItems = ch.items.map(item => {
          if (item.code === itemCode) {
            return {
              ...item,
              unitPrice: numericPrice,
              total: Math.round(item.quantity * numericPrice)
            };
          }
          return item;
        });

        const newSubtotal = updatedItems.reduce((acc, curr) => acc + curr.total, 0);

        return {
          ...ch,
          subtotal: newSubtotal,
          items: updatedItems
        };
      }
      return ch;
    });

    setChapters(updated);
  };

  // Grand Total calculation
  const directCostTotal = chapters.reduce((acc, ch) => acc + ch.subtotal, 0);
  const administrationCost = directCostTotal * 0.12; // 12%
  const unexpectedCost = directCostTotal * 0.05; // 5%
  const utilityCost = directCostTotal * 0.08; // 8%
  const grandTotalWithAIU = directCostTotal + administrationCost + unexpectedCost + utilityCost;

  // COP currency formatter helper
  const currencyFormatter = (val: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      maximumFractionDigits: 0
    }).format(val);
  };

  // Export PDF Report
  const handleExportPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.setTextColor(15, 23, 42);
    doc.text('REPORTE CONSOLIDADO DE COSTOS Y PRESUPUESTO 5D', 14, 20);
    
    doc.setFontSize(10);
    doc.setTextColor(100, 116, 139);
    doc.text(`Proyecto: Torre Residencial 19 Pisos — Sistema Industrializado (NSR-10)`, 14, 28);
    doc.text(`Fecha de Emisión: ${new Date().toLocaleDateString()}`, 14, 34);

    let currentY = 42;

    chapters.forEach(ch => {
      doc.setFontSize(11);
      doc.setTextColor(30, 41, 59);
      doc.text(`${ch.name} (Subtotal: ${currencyFormatter(ch.subtotal)})`, 14, currentY);
      currentY += 4;

      const tableRows = ch.items.map(item => [
        item.code,
        item.description,
        item.unit,
        item.quantity.toLocaleString(),
        currencyFormatter(item.unitPrice),
        currencyFormatter(item.total)
      ]);

      autoTable(doc, {
        startY: currentY,
        head: [['Código', 'Descripción', 'Unidad', 'Cantidad', 'V. Unitario', 'Total COP']],
        body: tableRows,
        theme: 'grid',
        headStyles: { fillColor: [15, 23, 42] },
        styles: { fontSize: 8 }
      });

      currentY = (doc as any).lastAutoTable.finalY + 10;
    });

    doc.setFontSize(12);
    doc.setTextColor(16, 185, 129);
    doc.text(`Costo Directo Total: ${currencyFormatter(directCostTotal)}`, 14, currentY);
    doc.text(`Costo Total con AIU (25%): ${currencyFormatter(grandTotalWithAIU)}`, 14, currentY + 7);

    doc.save('presupuesto_torre_residencial_5d.pdf');
  };

  // Export Excel / CSV
  const handleExportExcel = () => {
    const wsData: any[][] = [
      ['CÓDIGO', 'CAPÍTULO / DESCRIPCIÓN', 'UNIDAD', 'CANTIDAD', 'VALOR UNITARIO (COP)', 'TOTAL (COP)']
    ];

    chapters.forEach(ch => {
      wsData.push([ch.id, ch.name.toUpperCase(), '', '', '', ch.subtotal]);
      ch.items.forEach(item => {
        wsData.push([item.code, item.description, item.unit, item.quantity, item.unitPrice, item.total]);
      });
    });

    wsData.push(['', 'COSTO DIRECTO TOTAL', '', '', '', directCostTotal]);
    wsData.push(['', 'AIU (Administración 12%, Imprevistos 5%, Utilidad 8%)', '', '', '', administrationCost + unexpectedCost + utilityCost]);
    wsData.push(['', 'COSTO TOTAL FINAL PROYECTADO', '', '', '', grandTotalWithAIU]);

    const ws = XLSX.utils.aoa_to_sheet(wsData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Presupuesto 5D');
    XLSX.writeFile(wb, 'presupuesto_maestro_obra.xlsx');
  };

  return (
    <div className="flex flex-col gap-6" id="costs-management-module">
      
      {/* Sub-navigation tabs for Costs module */}
      <div className="flex flex-wrap gap-2 bg-[#0d1527] border border-[#1e293b] p-2 rounded-xl">
        <button
          onClick={() => setActiveSubTab('presupuesto')}
          className={`px-4 py-2 text-xs font-bold rounded-lg transition flex items-center gap-2
            ${activeSubTab === 'presupuesto' ? 'bg-[#3b82f6] text-white shadow' : 'text-slate-400 hover:text-white hover:bg-slate-800'}
          `}
        >
          <DollarSign className="w-4 h-4" />
          Tabla Maestra de Presupuesto (5D)
        </button>

        <button
          onClick={() => setActiveSubTab('apus')}
          className={`px-4 py-2 text-xs font-bold rounded-lg transition flex items-center gap-2
            ${activeSubTab === 'apus' ? 'bg-[#f59e0b] text-slate-950 shadow' : 'text-slate-400 hover:text-white hover:bg-slate-800'}
          `}
        >
          <BookOpen className="w-4 h-4" />
          Base de Datos de APU e Insumos
        </button>

        <button
          onClick={() => setActiveSubTab('frentes')}
          className={`px-4 py-2 text-xs font-bold rounded-lg transition flex items-center gap-2
            ${activeSubTab === 'frentes' ? 'bg-[#10b981] text-slate-950 shadow' : 'text-slate-400 hover:text-white hover:bg-slate-800'}
          `}
        >
          <Building2 className="w-4 h-4" />
          Costos por Frentes de Vaciado & Niveles
        </button>

        <button
          onClick={() => setActiveSubTab('flujocaja')}
          className={`px-4 py-2 text-xs font-bold rounded-lg transition flex items-center gap-2
            ${activeSubTab === 'flujocaja' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white hover:bg-slate-800'}
          `}
        >
          <PieChart className="w-4 h-4" />
          Curva S & Flujo de Caja Proyectado
        </button>
      </div>

      {/* SUB-TAB 1: Presupuesto Maestro */}
      {activeSubTab === 'presupuesto' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="costs-budget-view">
          
          {/* Interactive Budget Sheet Column (Notion style, fully editable quantities & unit prices) */}
          <div className="lg:col-span-8 bg-[#0d1527] border border-[#1e293b] rounded-xl p-5 flex flex-col gap-4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-[#1e293b] pb-3 gap-2">
              <div>
                <h4 className="font-semibold text-white text-sm tracking-tight flex items-center gap-2">
                  <DollarSign className="text-[#10b981] w-4.5 h-4.5" />
                  Presupuesto Base y Control Financiero Dinámico (COP)
                </h4>
                <p className="text-xs text-gray-400 mt-0.5">
                  Edita cantidades o precios unitarios directamente en las celdas. Los cálculos y subtotales se actualizan al instante.
                </p>
              </div>

              {/* Export Buttons */}
              <div className="flex gap-2 shrink-0">
                <button
                  onClick={handleExportPDF}
                  className="bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-red-400 px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  PDF Ejecutivo
                </button>
                <button
                  onClick={handleExportExcel}
                  className="bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-[#10b981] px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5" />
                  Excel / CSV
                </button>
              </div>
            </div>

            {/* Chapters list layout */}
            <div className="flex flex-col gap-5 overflow-y-auto max-h-[460px] pr-1 scrollbar-thin" id="budget-editable-ledger">
              {chapters.map((ch) => (
                <div key={ch.id} className="bg-slate-900/40 border border-slate-800 rounded-lg p-3.5 flex flex-col gap-3">
                  <div className="flex justify-between items-center border-b border-slate-800 pb-1.5">
                    <span className="font-bold text-white text-xs">{ch.name}</span>
                    <span className="font-mono text-xs font-semibold text-[#10b981]">
                      Subtotal: {currencyFormatter(ch.subtotal)}
                    </span>
                  </div>

                  {/* Items Table inside Chapter */}
                  <div className="flex flex-col gap-2">
                    {ch.items.map((item) => {
                      const isASteel = item.code === 'C.X.3' || item.code === 'B.4.1';
                      const isAFormaleta = item.code === 'C.X.5';
                      const isAConcreto = item.code === 'C.X.6' || item.code === 'B.2.3' || item.code === 'B.7.1';
                      const isApuLinked = isASteel || isAFormaleta || isAConcreto;

                      return (
                        <div 
                          key={item.code} 
                          className="grid grid-cols-12 gap-2 text-[11px] items-center py-1.5 border-b border-slate-850 px-1 rounded transition-all text-slate-300"
                        >
                          <div className="col-span-2 font-mono text-gray-400 font-semibold flex items-center gap-1">
                            {item.code}
                            {isApuLinked && <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" title="APU Interactivo disponible" />}
                          </div>
                          
                          <div className="col-span-3 font-medium text-slate-200 truncate" title={item.description}>
                            {item.description}
                          </div>
                          
                          <div className="col-span-1 text-center font-mono text-gray-400">{item.unit}</div>
                          
                          {/* Editable Quantity box */}
                          <div className="col-span-2 flex justify-center">
                            <input 
                              type="number"
                              step="any"
                              value={item.quantity}
                              onChange={(e) => handleQuantityChange(ch.id, item.code, e.target.value)}
                              className="w-20 bg-[#111827] border border-slate-800 rounded px-1.5 py-0.5 font-mono text-center text-white focus:outline-none focus:border-[#3b82f6] text-[10.5px]"
                            />
                          </div>

                          {/* Editable Unit Price box */}
                          <div className="col-span-2 flex justify-end">
                            <input 
                              type="number"
                              step="any"
                              value={item.unitPrice}
                              onChange={(e) => handleUnitPriceChange(ch.id, item.code, e.target.value)}
                              className="w-24 bg-[#111827] border border-slate-800 rounded px-1.5 py-0.5 font-mono text-right text-emerald-400 focus:outline-none focus:border-[#10b981] text-[10.5px]"
                            />
                          </div>

                          <div className="col-span-2 text-right font-mono font-bold text-white">
                            {currencyFormatter(item.total)}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* General Budget KPI metrics bottom summary */}
            <div className="border-t border-[#1e293b] pt-4 grid grid-cols-1 md:grid-cols-3 gap-4 items-center bg-slate-900/60 p-4 rounded-xl">
              <div>
                <span className="text-[10px] text-gray-400 block font-semibold uppercase">COSTO DIRECTO TOTAL (CD)</span>
                <span className="text-lg font-mono font-extrabold text-white">{currencyFormatter(directCostTotal)}</span>
              </div>
              <div>
                <span className="text-[10px] text-gray-400 block font-semibold uppercase">AIU (25% Programado)</span>
                <span className="text-lg font-mono font-extrabold text-amber-400">{currencyFormatter(administrationCost + unexpectedCost + utilityCost)}</span>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-[#10b981] block font-bold uppercase">VALOR TOTAL CONTRATO (CV)</span>
                <span className="text-xl font-mono font-extrabold text-[#10b981]">{currencyFormatter(grandTotalWithAIU)}</span>
              </div>
            </div>
          </div>

          {/* APU Breakdown Selection Column Block */}
          <div className="lg:col-span-4 flex flex-col gap-4" id="apu-viewer-column">
            <div className="bg-[#0f172a] border border-[#1e293b] rounded-xl p-5 flex flex-col gap-4">
              <div className="flex justify-between items-center border-b border-slate-800 pb-2">
                <h4 className="font-semibold text-white text-sm tracking-tight flex items-center gap-1.5">
                  <BookOpen className="text-[#f59e0b] w-4 h-4" />
                  Análisis Unitario - APU Base
                </h4>
                <span className="text-[9px] bg-[#f59e0b]/10 text-[#f59e0b] px-1.5 rounded font-bold uppercase">
                  NSR-10
                </span>
              </div>

              <p className="text-[10.5px] text-gray-400 leading-relaxed">
                Desglose detallado de mano de obra, materiales y rendimiento de equipos por unidad de obra sismorresistente.
              </p>

              <div className="flex gap-1.5 border border-slate-800 p-1.5 rounded-lg bg-slate-900" id="apu-selectors">
                {APU_ITEMS_DATA.map((api) => (
                  <button
                    key={api.code}
                    onClick={() => setSelectedApu(api)}
                    className={`flex-grow text-center text-[10px] py-1.5 rounded transition font-bold uppercase
                      ${selectedApu?.code === api.code 
                        ? 'bg-[#f59e0b] text-slate-950 shadow' 
                        : 'bg-slate-800 text-slate-400 hover:text-white'
                      }
                    `}
                  >
                    {api.code === 'EST-MUR-ACERO' ? 'Acero Muros' : api.code === 'EST-MUR-FORMALETA' ? 'Formaleta' : 'Concreto'}
                  </button>
                ))}
              </div>

              {selectedApu ? (
                <div className="flex flex-col gap-3 text-xs" id="apu-details-box">
                  <div className="bg-slate-905 p-3 rounded-lg border border-slate-800 flex flex-col gap-1.5">
                    <span className="text-[10px] text-gray-400 font-semibold uppercase">{selectedApu.code}</span>
                    <span className="font-semibold text-white leading-snug">{selectedApu.description}</span>
                    <div className="flex justify-between items-center mt-1 border-t border-slate-800/80 pt-1.5 text-[11px]">
                      <span className="text-gray-400">Unidad: <strong className="text-white">{selectedApu.unit}</strong></span>
                      <span className="text-gray-300">Costo Unitario: <strong className="text-[#10b981]">{currencyFormatter(selectedApu.unitCost)}</strong></span>
                    </div>
                  </div>

                  {/* Resource grid table inside APU */}
                  <div className="flex flex-col gap-1.5">
                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Desglose de Insumos</span>
                    <div className="flex flex-col gap-1.5 overflow-y-auto max-h-[210px] pr-1 scrollbar-thin">
                      {selectedApu.breakdown.map((item, idx) => (
                        <div key={idx} className="bg-[#111827] border border-slate-800/60 p-2 rounded flex flex-col gap-1 text-[10.5px]">
                          <div className="flex justify-between">
                            <span className="font-bold text-white leading-tight">{item.description}</span>
                            <span className={`text-[8.5px] font-bold px-1.5 rounded uppercase shrink-0
                              ${item.type === 'Mano de Obra' ? 'bg-[#3b82f6]/10 text-[#3b82f6]' : item.type === 'Material' ? 'bg-[#10b981]/10 text-[#10b981]' : 'bg-[#f59e0b]/10 text-[#f59e0b]'}
                            `}>
                              {item.type}
                            </span>
                          </div>
                          <div className="flex justify-between text-gray-400 text-[10px]">
                            <span>Rendimiento: <strong className="text-slate-300">{item.yield} {item.unit}</strong></span>
                            <span>Costo: <strong className="text-slate-300">{currencyFormatter(item.unitCost)}</strong></span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="text-[10px] bg-slate-800/30 p-2.5 rounded border border-slate-800/80 text-gray-400 leading-snug">
                    <strong>Norma ACI-318 / NSR-10:</strong> Valores calculados bajo rendimiento industrializado con Torre Grúa y formaleta metálica reutilizable.
                  </div>

                </div>
              ) : null}

            </div>
          </div>

        </div>
      )}

      {/* SUB-TAB 2: APU Database Hub */}
      {activeSubTab === 'apus' && (
        <div className="bg-[#0d1527] border border-[#1e293b] rounded-xl p-5 flex flex-col gap-5">
          <div className="flex justify-between items-center border-b border-[#1e293b] pb-3">
            <div>
              <h4 className="font-semibold text-white text-base tracking-tight flex items-center gap-2">
                <BookOpen className="text-[#f59e0b] w-5 h-5" />
                Base de Datos Maestra de Análisis de Precios Unitarios (APU)
              </h4>
              <p className="text-xs text-gray-400 mt-0.5">
                Repositorio de insumos normalizados (Aceros Paz del Río, Cementos Argos, Formaletas Forsa).
              </p>
            </div>
            <span className="text-xs bg-[#f59e0b]/10 text-[#f59e0b] border border-[#f59e0b]/30 px-2.5 py-1 rounded font-mono font-bold">
              3 APUs Maestros Activos
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {APU_ITEMS_DATA.map((apu) => (
              <div key={apu.code} className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 flex flex-col justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <div className="flex justify-between items-center">
                    <span className="font-mono text-xs bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-2 py-0.5 rounded font-bold">
                      {apu.code}
                    </span>
                    <span className="font-mono text-sm font-extrabold text-[#10b981]">
                      {currencyFormatter(apu.unitCost)} / {apu.unit}
                    </span>
                  </div>
                  <h5 className="font-bold text-white text-sm mt-1">{apu.description}</h5>
                </div>

                <div className="flex flex-col gap-2 border-t border-slate-800 pt-3">
                  <span className="text-[10px] text-gray-400 font-bold uppercase">Composición de Recursos:</span>
                  <div className="flex flex-col gap-1.5 max-h-[160px] overflow-y-auto pr-1">
                    {apu.breakdown.map((res, i) => (
                      <div key={i} className="bg-[#111827] p-2 rounded border border-slate-850 flex justify-between items-center text-[11px]">
                        <span className="text-slate-300 font-medium">{res.description}</span>
                        <span className="font-mono text-emerald-400 font-bold">{currencyFormatter(res.unitCost)}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button 
                  onClick={() => {
                    setSelectedApu(apu);
                    setActiveSubTab('presupuesto');
                  }}
                  className="w-full bg-slate-800 hover:bg-slate-700 text-white text-xs py-2 rounded-lg font-semibold transition text-center cursor-pointer"
                >
                  Ver y Editar en Presupuesto
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-TAB 3: Costos por Frentes de Vaciado & Niveles */}
      {activeSubTab === 'frentes' && (
        <div className="bg-[#0d1527] border border-[#1e293b] rounded-xl p-5 flex flex-col gap-5">
          <div className="flex justify-between items-center border-b border-[#1e293b] pb-3">
            <div>
              <h4 className="font-semibold text-white text-base tracking-tight flex items-center gap-2">
                <Building2 className="text-[#10b981] w-5 h-5" />
                Matriz de Costos por Frentes de Vaciado (Superestructura Pisos Típicos)
              </h4>
              <p className="text-xs text-gray-400 mt-0.5">
                Desglose financiero por jornada de vaciado (30 a 50 $m^3$ diarios y 300 a 500 $m^2$ de formaleta).
              </p>
            </div>
            <span className="text-xs bg-emerald-500/10 text-[#10b981] border border-emerald-500/30 px-2.5 py-1 rounded font-mono font-bold">
              6 Frentes por Piso
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { code: 'FV-1', aptos: 'Apartamentos 01 y 02', m3: 42, m2: 380, costo: 164500000 },
              { code: 'FV-2', aptos: 'Apartamentos 03 y 04', m3: 45, m2: 410, costo: 178200000 },
              { code: 'FV-3', aptos: 'Apartamentos 05 y 06', m3: 38, m2: 350, costo: 149800000 },
              { code: 'FV-4', aptos: 'Apartamentos 07 y 08', m3: 42, m2: 380, costo: 164500000 },
              { code: 'FV-5', aptos: 'Apartamentos 09 y 10', m3: 46, m2: 420, costo: 182000000 },
              { code: 'FV-6', aptos: 'Apartamentos 11 y 12', m3: 40, m2: 365, costo: 156400000 }
            ].map(f => (
              <div key={f.code} className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 flex flex-col gap-3">
                <div className="flex justify-between items-center border-b border-slate-800 pb-2">
                  <span className="font-mono font-bold text-xs bg-[#10b981]/10 text-[#10b981] px-2 py-0.5 rounded">
                    {f.code}
                  </span>
                  <span className="font-mono text-xs font-bold text-white">
                    {currencyFormatter(f.costo)}
                  </span>
                </div>
                <h5 className="font-bold text-white text-xs">{f.aptos}</h5>
                <div className="grid grid-cols-2 gap-2 text-[11px] bg-[#111827] p-2.5 rounded border border-slate-850">
                  <div>
                    <span className="text-gray-400 block text-[9.5px]">Concreto:</span>
                    <strong className="text-emerald-400 font-mono">{f.m3} m³</strong>
                  </div>
                  <div>
                    <span className="text-gray-400 block text-[9.5px]">Formaleta:</span>
                    <strong className="text-amber-400 font-mono">{f.m2} m²</strong>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-TAB 4: Flujo de Caja Proyectado */}
      {activeSubTab === 'flujocaja' && (
        <div className="bg-[#0d1527] border border-[#1e293b] rounded-xl p-5 flex flex-col gap-5">
          <div className="flex justify-between items-center border-b border-[#1e293b] pb-3">
            <div>
              <h4 className="font-semibold text-white text-base tracking-tight flex items-center gap-2">
                <PieChart className="text-indigo-400 w-5 h-5" />
                Curva S de Inversión y Flujo de Caja Mensual (9 Meses)
              </h4>
              <p className="text-xs text-gray-400 mt-0.5">
                Comparativa entre desembolsos programados vs. ejecución real de obra civil.
              </p>
            </div>
            <span className="text-xs bg-indigo-500/10 text-indigo-400 border border-indigo-500/30 px-2.5 py-1 rounded font-mono font-bold">
              Desviación Óptima: +1.2%
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { mes: 'Mes 1 (Preliminares)', prog: '5%', real: '5%', val: 240000000 },
              { mes: 'Mes 2 (Cimentación Pilas)', prog: '12%', real: '14%', val: 672000000 },
              { mes: 'Mes 3 (Pisos 1 - 3)', prog: '20%', real: '21%', val: 1008000000 },
              { mes: 'Mes 4 (Pisos 4 - 7)', prog: '35%', real: '38%', val: 1824000000 },
              { mes: 'Mes 5 (Pisos 8 - 11)', prog: '50%', real: '49%', val: 2352000000 },
              { mes: 'Mes 6 (Pisos 12 - 15)', prog: '65%', real: '66%', val: 3168000000 }
            ].map((m, idx) => (
              <div key={idx} className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 flex flex-col gap-2.5">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-white text-xs">{m.mes}</span>
                  <span className="font-mono text-xs text-[#10b981] font-bold">{currencyFormatter(m.val)}</span>
                </div>
                <div className="flex justify-between text-[11px] text-gray-400 bg-[#111827] p-2 rounded border border-slate-850">
                  <span>Prog: <strong className="text-white">{m.prog}</strong></span>
                  <span>Real: <strong className="text-indigo-400">{m.real}</strong></span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
