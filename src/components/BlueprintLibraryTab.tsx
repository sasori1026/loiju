/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useRef } from 'react';
import { 
  FolderGit2, 
  Search, 
  Filter, 
  Download, 
  Upload, 
  Plus, 
  Eye, 
  Layers, 
  Maximize2, 
  Minimize2, 
  ZoomIn, 
  ZoomOut, 
  RotateCcw, 
  Ruler, 
  CheckCircle2, 
  AlertTriangle, 
  Clock, 
  FileText, 
  MapPin, 
  Compass, 
  FileSpreadsheet, 
  ShieldCheck, 
  X, 
  Calendar, 
  User, 
  ExternalLink,
  MessageSquare,
  Sparkles,
  Building2,
  Table as TableIcon,
  LayoutGrid,
  Info,
  ChevronRight,
  Hash
} from 'lucide-react';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';

import { 
  BlueprintDocument, 
  BlueprintDiscipline, 
  BlueprintStatus, 
  BlueprintRevision, 
  BlueprintRFI 
} from '../types';
import { INITIAL_BLUEPRINTS, DISCIPLINE_COLORS } from '../data/blueprintsData';

interface BlueprintLibraryTabProps {
  onNavigateToTab?: (tab: any) => void;
  onSelectBlueprintForTracing?: (bpCode: string) => void;
}

export default function BlueprintLibraryTab({ 
  onNavigateToTab, 
  onSelectBlueprintForTracing 
}: BlueprintLibraryTabProps) {
  const [blueprints, setBlueprints] = useState<BlueprintDocument[]>(INITIAL_BLUEPRINTS);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDiscipline, setSelectedDiscipline] = useState<string>('ALL');
  const [selectedLevelFilter, setSelectedLevelFilter] = useState<string>('ALL');
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<string>('ALL');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');

  // Active Blueprint for Detail / CAD Viewer Modal
  const [activeViewerBlueprint, setActiveViewerBlueprint] = useState<BlueprintDocument | null>(null);
  
  // CAD Viewer States
  const [viewerZoom, setViewerZoom] = useState<number>(1);
  const [activeLayers, setActiveLayers] = useState<{
    axes: boolean;
    sectors: boolean;
    elements: boolean;
    rebar: boolean;
    dimensions: boolean;
    rfis: boolean;
  }>({
    axes: true,
    sectors: true,
    elements: true,
    rebar: true,
    dimensions: true,
    rfis: true
  });
  const [selectedElementOnCAD, setSelectedElementOnCAD] = useState<string | null>(null);
  const [isRulerActive, setIsRulerActive] = useState<boolean>(false);
  const [rulerPoints, setRulerPoints] = useState<{ x: number; y: number }[]>([]);
  const [measuredDistance, setMeasuredDistance] = useState<number | null>(null);

  // New Blueprint Upload Modal
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [newBlueprintForm, setNewBlueprintForm] = useState({
    code: '',
    title: '',
    discipline: 'ESTRUCTURAL' as BlueprintDiscipline,
    scale: '1:50',
    format: 'A0',
    currentRevision: 'Rev. 0',
    status: 'APROBADO_OBRA' as BlueprintStatus,
    designerCompany: 'Ingeniería Estructural S.A.S.',
    leadEngineer: '',
    ambito: 'Superestructura' as 'Subestructura' | 'Superestructura' | 'General',
    levelsStr: 'N01, N02',
    sectorsStr: 'S01, S02',
    description: '',
    planoFuente: ''
  });
  const [uploadedImagePreview, setUploadedImagePreview] = useState<string | null>(null);

  // New RFI Modal
  const [isNewRFIModalOpen, setIsNewRFIModalOpen] = useState(false);
  const [rfiQuestion, setRfiQuestion] = useState('');
  const [rfiLocation, setRfiLocation] = useState('');

  // Filtered Blueprints
  const filteredBlueprints = useMemo(() => {
    return blueprints.filter(bp => {
      const matchesSearch = 
        bp.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
        bp.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        bp.designerCompany.toLowerCase().includes(searchQuery.toLowerCase()) ||
        bp.planoFuente?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        bp.linkedElements.some(el => el.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesDiscipline = selectedDiscipline === 'ALL' || bp.discipline === selectedDiscipline;
      const matchesStatus = selectedStatusFilter === 'ALL' || bp.status === selectedStatusFilter;
      const matchesLevel = selectedLevelFilter === 'ALL' || 
        (selectedLevelFilter === 'Subestructura' && bp.ambito === 'Subestructura') ||
        (selectedLevelFilter === 'Superestructura' && bp.ambito === 'Superestructura') ||
        bp.levels.includes(selectedLevelFilter);

      return matchesSearch && matchesDiscipline && matchesStatus && matchesLevel;
    });
  }, [blueprints, searchQuery, selectedDiscipline, selectedStatusFilter, selectedLevelFilter]);

  // Statistics
  const stats = useMemo(() => {
    const total = blueprints.length;
    const vigentesAPO = blueprints.filter(b => b.status === 'APROBADO_OBRA').length;
    const enRevision = blueprints.filter(b => b.status === 'EN_REVISION').length;
    const totalRFIs = blueprints.reduce((acc, b) => acc + (b.rfis?.length || 0), 0);
    const disciplinesCount = new Set(blueprints.map(b => b.discipline)).size;

    return { total, vigentesAPO, enRevision, totalRFIs, disciplinesCount };
  }, [blueprints]);

  // Handle Layer Toggle
  const toggleLayer = (layer: keyof typeof activeLayers) => {
    setActiveLayers(prev => ({ ...prev, [layer]: !prev[layer] }));
  };

  // Handle Canvas Click in Viewer
  const handleCADClick = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!isRulerActive) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.round((e.clientX - rect.left) / viewerZoom);
    const y = Math.round((e.clientY - rect.top) / viewerZoom);

    const nextPoints = [...rulerPoints, { x, y }];
    if (nextPoints.length === 2) {
      const dx = nextPoints[1].x - nextPoints[0].x;
      const dy = nextPoints[1].y - nextPoints[0].y;
      const distPx = Math.sqrt(dx * dx + dy * dy);
      // Scale: 40px = 1.0m
      const distM = Math.round((distPx / 40) * 100) / 100;
      setMeasuredDistance(distM);
      setRulerPoints(nextPoints);
    } else if (nextPoints.length > 2) {
      setRulerPoints([{ x, y }]);
      setMeasuredDistance(null);
    } else {
      setRulerPoints(nextPoints);
      setMeasuredDistance(null);
    }
  };

  // Add RFI to Active Blueprint
  const handleAddRFI = () => {
    if (!activeViewerBlueprint || !rfiQuestion.trim()) return;

    const newRFI: BlueprintRFI = {
      id: `RFI-${Date.now().toString().slice(-4)}`,
      code: `RFI-${activeViewerBlueprint.code}-${Date.now().toString().slice(-3)}`,
      blueprintCode: activeViewerBlueprint.code,
      title: rfiQuestion.slice(0, 45) + '...',
      location: rfiLocation || 'Plano de obra',
      coords: { x: 300, y: 200 },
      askedBy: 'Residente de Obra Montaña',
      date: new Date().toISOString().split('T')[0],
      status: 'abierto',
      question: rfiQuestion
    };

    setBlueprints(prev => prev.map(bp => {
      if (bp.id === activeViewerBlueprint.id) {
        return {
          ...bp,
          rfis: [...(bp.rfis || []), newRFI]
        };
      }
      return bp;
    }));

    setActiveViewerBlueprint(prev => prev ? {
      ...prev,
      rfis: [...(prev.rfis || []), newRFI]
    } : null);

    setRfiQuestion('');
    setRfiLocation('');
    setIsNewRFIModalOpen(false);
  };

  // Upload New Blueprint
  const handleCreateBlueprint = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBlueprintForm.code || !newBlueprintForm.title) return;

    const levels = newBlueprintForm.levelsStr.split(',').map(s => s.trim()).filter(Boolean);
    const sectors = newBlueprintForm.sectorsStr.split(',').map(s => s.trim()).filter(Boolean);

    const newDoc: BlueprintDocument = {
      id: `BP-${newBlueprintForm.code.replace(/\s+/g, '-')}`,
      code: newBlueprintForm.code.toUpperCase(),
      title: newBlueprintForm.title,
      discipline: newBlueprintForm.discipline,
      scale: newBlueprintForm.scale || '1:50',
      format: newBlueprintForm.format || 'A0',
      currentRevision: newBlueprintForm.currentRevision || 'Rev. 0',
      status: newBlueprintForm.status,
      issueDate: new Date().toISOString().split('T')[0],
      designerCompany: newBlueprintForm.designerCompany || 'Diseñador Consultor',
      leadEngineer: newBlueprintForm.leadEngineer || 'Ing. Responsable',
      ambito: newBlueprintForm.ambito,
      levels: levels.length ? levels : ['General'],
      sectors: sectors.length ? sectors : ['General'],
      linkedElements: [],
      vectorType: uploadedImagePreview ? 'custom' : 'piso_tipo',
      customPreviewUrl: uploadedImagePreview || undefined,
      description: newBlueprintForm.description || 'Nuevo plano ingresado a la biblioteca de obra.',
      planoFuente: newBlueprintForm.planoFuente || `${newBlueprintForm.code}.pdf`,
      revisions: [
        {
          id: `REV-${Date.now()}`,
          revCode: newBlueprintForm.currentRevision || 'Rev. 0',
          date: new Date().toISOString().split('T')[0],
          author: newBlueprintForm.leadEngineer || 'Ingeniero de Obra',
          approvedBy: 'Oficina Técnica',
          description: 'Carga inicial a la Planoteca Digital de Edificio Montaña.',
          changesSummary: 'Versión cargada por usuario.',
          fileSize: '5.2 MB'
        }
      ],
      rfis: []
    };

    setBlueprints(prev => [newDoc, ...prev]);
    setIsUploadModalOpen(false);
    setUploadedImagePreview(null);
    setNewBlueprintForm({
      code: '',
      title: '',
      discipline: 'ESTRUCTURAL',
      scale: '1:50',
      format: 'A0',
      currentRevision: 'Rev. 0',
      status: 'APROBADO_OBRA',
      designerCompany: 'Ingeniería Estructural S.A.S.',
      leadEngineer: '',
      ambito: 'Superestructura',
      levelsStr: 'N01, N02',
      sectorsStr: 'S01, S02',
      description: '',
      planoFuente: ''
    });
  };

  // Export Transmittal to PDF
  const handleExportTransmittalPDF = () => {
    const doc = new jsPDF('landscape');
    const today = new Date().toLocaleDateString('es-CO');

    // Title & Header
    doc.setFontSize(16);
    doc.setTextColor(30, 41, 59);
    doc.text('EDIFICIO MONTAÑA — TRANSMITTAL OFICIAL DE PLANOS DE OBRA', 14, 15);
    
    doc.setFontSize(10);
    doc.setTextColor(100, 116, 139);
    doc.text(`Lista Maestra de Control Documental y Planoteca Digital • Fecha de Emisión: ${today}`, 14, 22);
    doc.text(`Total Planos: ${blueprints.length} | Planos Vigentes APO: ${stats.vigentesAPO} | Interventoría: Aprobación Integral`, 14, 28);

    const tableData = filteredBlueprints.map(bp => [
      bp.code,
      bp.title,
      bp.discipline,
      bp.currentRevision,
      bp.status === 'APROBADO_OBRA' ? 'VIGENTE (APO)' : bp.status === 'EN_REVISION' ? 'EN REVISIÓN' : bp.status,
      bp.designerCompany,
      bp.levels.join(', '),
      bp.planoFuente || 'N/A'
    ]);

    autoTable(doc, {
      startY: 33,
      head: [['Código', 'Título del Plano', 'Disciplina', 'Rev.', 'Estado en Obra', 'Consultor / Diseñador', 'Niveles', 'Archivo Fuente']],
      body: tableData,
      theme: 'grid',
      headStyles: {
        fillColor: [30, 41, 59],
        textColor: [255, 255, 255],
        fontSize: 8,
        fontStyle: 'bold'
      },
      styles: {
        fontSize: 7.5,
        cellPadding: 2.5
      },
      alternateRowStyles: {
        fillColor: [248, 250, 252]
      }
    });

    const finalY = (doc as any).lastAutoTable.finalY + 15;
    if (finalY < 185) {
      doc.setFontSize(9);
      doc.setTextColor(71, 85, 105);
      doc.text('_____________________________________', 25, finalY + 12);
      doc.text('Director de Obra — Constructora', 25, finalY + 18);

      doc.text('_____________________________________', 180, finalY + 12);
      doc.text('Residente de Interventoría Técnica', 180, finalY + 18);
    }

    doc.save(`Transmittal_Planos_Edificio_Montana_${today.replace(/\//g, '-')}.pdf`);
  };

  // Export Transmittal to Excel
  const handleExportTransmittalExcel = () => {
    const data = filteredBlueprints.map(bp => ({
      'Código de Plano': bp.code,
      'Título del Plano': bp.title,
      'Disciplina': bp.discipline,
      'Escala': bp.scale,
      'Formato': bp.format,
      'Revisión Actual': bp.currentRevision,
      'Estado Oficial': bp.status,
      'Fecha Emisión': bp.issueDate,
      'Firma Consultora': bp.designerCompany,
      'Ingeniero / Arquitecto': bp.leadEngineer,
      'Ámbito': bp.ambito,
      'Niveles Vinculados': bp.levels.join(', '),
      'Sectores / Frentes': bp.sectors?.join(', ') || 'N/A',
      'Archivo CAD/PDF': bp.planoFuente || 'N/A',
      'Descripción': bp.description
    }));

    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Planoteca_Montaña');
    XLSX.writeFile(workbook, `Transmittal_Planos_Edificio_Montana_${Date.now()}.xlsx`);
  };

  return (
    <div className="flex flex-col gap-6 animate-fadeIn text-slate-100">
      
      {/* Top Banner / Summary */}
      <div className="bg-gradient-to-r from-[#0d1527] via-[#111c35] to-[#0f172a] border border-[#1e293b] rounded-2xl p-6 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="p-2 rounded-xl bg-blue-500/10 border border-blue-500/25 text-blue-400">
                <FolderGit2 size={24} />
              </span>
              <div>
                <h2 className="text-xl font-black text-white tracking-tight flex items-center gap-2">
                  Biblioteca de Planos • Planoteca Digital
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    EDIFICIO MONTAÑA
                  </span>
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Repositorio centralizado de planos estructurales, arquitectónicos, MEP y geotecnia. Control de revisiones, vinculación con Sectorización y calco directo para cantidades.
                </p>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={() => setIsUploadModalOpen(true)}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition shadow-lg shadow-blue-600/20 cursor-pointer"
            >
              <Plus size={15} />
              Registrar Nuevo Plano
            </button>

            <button
              onClick={handleExportTransmittalPDF}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#1e293b] hover:bg-[#334155] text-slate-200 border border-slate-700 text-xs font-semibold transition cursor-pointer"
              title="Descargar lista oficial de control de planos en PDF"
            >
              <Download size={14} className="text-rose-400" />
              Transmittal PDF
            </button>

            <button
              onClick={handleExportTransmittalExcel}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#1e293b] hover:bg-[#334155] text-slate-200 border border-slate-700 text-xs font-semibold transition cursor-pointer"
              title="Descargar matriz en formato Excel"
            >
              <FileSpreadsheet size={14} className="text-emerald-400" />
              Transmittal Excel
            </button>
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mt-6 pt-5 border-t border-slate-800/80">
          <div className="bg-[#0b101e]/80 border border-slate-800 rounded-xl p-3 flex flex-col">
            <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Total en Planoteca</span>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-xl font-black text-white font-mono">{stats.total}</span>
              <span className="text-[10px] text-slate-400">planos</span>
            </div>
          </div>

          <div className="bg-[#0b101e]/80 border border-emerald-500/20 rounded-xl p-3 flex flex-col">
            <span className="text-[10px] text-emerald-400 uppercase tracking-wider font-semibold flex items-center gap-1">
              <ShieldCheck size={12} />
              Vigentes para Obra (APO)
            </span>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-xl font-black text-emerald-400 font-mono">{stats.vigentesAPO}</span>
              <span className="text-[10px] text-emerald-500/80">aprobados</span>
            </div>
          </div>

          <div className="bg-[#0b101e]/80 border border-amber-500/20 rounded-xl p-3 flex flex-col">
            <span className="text-[10px] text-amber-400 uppercase tracking-wider font-semibold flex items-center gap-1">
              <Clock size={12} />
              En Revisión Técnica
            </span>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-xl font-black text-amber-400 font-mono">{stats.enRevision}</span>
              <span className="text-[10px] text-amber-500/80">trámite</span>
            </div>
          </div>

          <div className="bg-[#0b101e]/80 border border-blue-500/20 rounded-xl p-3 flex flex-col">
            <span className="text-[10px] text-blue-400 uppercase tracking-wider font-semibold flex items-center gap-1">
              <Layers size={12} />
              Disciplinas Cubiertas
            </span>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-xl font-black text-blue-400 font-mono">{stats.disciplinesCount}</span>
              <span className="text-[10px] text-blue-400/80">especialidades</span>
            </div>
          </div>

          <div className="bg-[#0b101e]/80 border border-indigo-500/20 rounded-xl p-3 flex flex-col">
            <span className="text-[10px] text-indigo-400 uppercase tracking-wider font-semibold flex items-center gap-1">
              <MessageSquare size={12} />
              Consultas de Obra (RFI)
            </span>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-xl font-black text-indigo-400 font-mono">{stats.totalRFIs}</span>
              <span className="text-[10px] text-indigo-400/80">en planos</span>
            </div>
          </div>
        </div>
      </div>

      {/* Control Bar: Filters, Search, and View Switcher */}
      <div className="bg-[#0d1527] border border-[#1e293b] rounded-xl p-4 flex flex-col lg:flex-row justify-between items-stretch lg:items-center gap-4">
        
        {/* Search */}
        <div className="relative flex-1 min-w-[240px]">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar por código (ej. EST-P02), título, disciplina, diseñador o archivo..."
            className="w-full bg-[#111a2f] border border-slate-700/80 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 transition"
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
            >
              <X size={13} />
            </button>
          )}
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Discipline Filter */}
          <div className="flex items-center gap-1.5 bg-[#111a2f] border border-slate-700/80 rounded-xl px-2.5 py-1.5">
            <Filter size={13} className="text-slate-400" />
            <select
              value={selectedDiscipline}
              onChange={(e) => setSelectedDiscipline(e.target.value)}
              className="bg-transparent text-xs text-slate-200 font-medium focus:outline-none cursor-pointer"
            >
              <option value="ALL" className="bg-[#0d1527] text-white">Todas las Disciplinas</option>
              <option value="ESTRUCTURAL" className="bg-[#0d1527] text-white">Estructural (EST)</option>
              <option value="ARQUITECTONICO" className="bg-[#0d1527] text-white">Arquitectónico (ARQ)</option>
              <option value="GEOTECNIA" className="bg-[#0d1527] text-white">Geotecnia (GEO)</option>
              <option value="HIDROSANITARIO" className="bg-[#0d1527] text-white">Hidrosanitario (HID)</option>
              <option value="ELECTRICO" className="bg-[#0d1527] text-white">Eléctrico (ELE)</option>
              <option value="BIM_5D" className="bg-[#0d1527] text-white">Coordinación BIM</option>
              <option value="SST" className="bg-[#0d1527] text-white">Seguridad / SST</option>
            </select>
          </div>

          {/* Level / Scope Filter */}
          <div className="flex items-center gap-1.5 bg-[#111a2f] border border-slate-700/80 rounded-xl px-2.5 py-1.5">
            <Building2 size={13} className="text-slate-400" />
            <select
              value={selectedLevelFilter}
              onChange={(e) => setSelectedLevelFilter(e.target.value)}
              className="bg-transparent text-xs text-slate-200 font-medium focus:outline-none cursor-pointer"
            >
              <option value="ALL" className="bg-[#0d1527] text-white">Todos los Niveles</option>
              <option value="Subestructura" className="bg-[#0d1527] text-white">Subestructura (Cimentación)</option>
              <option value="Superestructura" className="bg-[#0d1527] text-white">Superestructura (N01 a N19)</option>
              <option value="C" className="bg-[#0d1527] text-white">Cota Cimentación (-22m)</option>
              <option value="N01" className="bg-[#0d1527] text-white">Piso 1 (N01)</option>
              <option value="N05" className="bg-[#0d1527] text-white">Piso 5 (N05)</option>
            </select>
          </div>

          {/* Status Filter */}
          <div className="flex items-center gap-1.5 bg-[#111a2f] border border-slate-700/80 rounded-xl px-2.5 py-1.5">
            <select
              value={selectedStatusFilter}
              onChange={(e) => setSelectedStatusFilter(e.target.value)}
              className="bg-transparent text-xs text-slate-200 font-medium focus:outline-none cursor-pointer"
            >
              <option value="ALL" className="bg-[#0d1527] text-white">Todos los Estados</option>
              <option value="APROBADO_OBRA" className="bg-[#0d1527] text-white">Vigente para Obra (APO)</option>
              <option value="EN_REVISION" className="bg-[#0d1527] text-white">En Revisión Técnica</option>
              <option value="OBSOLETO" className="bg-[#0d1527] text-white">Obsoletos</option>
            </select>
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center bg-[#111a2f] border border-slate-700/80 rounded-xl p-0.5">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${viewMode === 'grid' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'}`}
              title="Vista en cuadrícula de planos"
            >
              <LayoutGrid size={14} />
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`p-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${viewMode === 'table' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'}`}
              title="Vista en tabla transmittal"
            >
              <TableIcon size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Main Blueprints View */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filteredBlueprints.map((bp) => {
            const disciplineMeta = DISCIPLINE_COLORS[bp.discipline] || DISCIPLINE_COLORS.ESTRUCTURAL;
            const isApproved = bp.status === 'APROBADO_OBRA';

            return (
              <div 
                key={bp.id}
                className="bg-[#0d1527] border border-slate-800 hover:border-slate-700 rounded-2xl p-5 flex flex-col justify-between transition group shadow-md hover:shadow-xl hover:shadow-blue-500/5"
              >
                <div>
                  {/* Card Header: Code, Badges */}
                  <div className="flex justify-between items-start gap-2 mb-3">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-black text-sm text-blue-400 bg-blue-500/10 border border-blue-500/25 px-2.5 py-1 rounded-lg">
                        {bp.code}
                      </span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${disciplineMeta.bg} ${disciplineMeta.text} ${disciplineMeta.border}`}>
                        {disciplineMeta.label}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                        {bp.currentRevision}
                      </span>
                      {isApproved ? (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
                          <CheckCircle2 size={11} />
                          APO
                        </span>
                      ) : (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/30 flex items-center gap-1">
                          <Clock size={11} />
                          En Revisión
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-sm font-bold text-white group-hover:text-blue-300 transition line-clamp-2 leading-snug">
                    {bp.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-2 line-clamp-3 leading-relaxed">
                    {bp.description}
                  </p>

                  {/* Blueprint Graphical Blueprint CAD Thumbnail Mock */}
                  <div 
                    onClick={() => {
                      setActiveViewerBlueprint(bp);
                      setSelectedElementOnCAD(null);
                    }}
                    className="mt-4 w-full h-32 rounded-xl bg-[#080d19] border border-slate-800 group-hover:border-blue-500/40 relative overflow-hidden flex items-center justify-center cursor-pointer transition"
                  >
                    {/* Architectural / Structural Grid lines in background */}
                    <div className="absolute inset-0 opacity-20 pointer-events-none" style={{
                      backgroundImage: 'radial-gradient(circle, #3b82f6 1px, transparent 1px)',
                      backgroundSize: '16px 16px'
                    }} />

                    {/* Preview Graphic based on vectorType */}
                    {bp.vectorType === 'cimentacion' ? (
                      <div className="flex flex-col items-center gap-1.5 relative z-10">
                        <div className="w-16 h-16 rounded-full border-2 border-dashed border-emerald-400/60 flex items-center justify-center">
                          <span className="font-mono text-[9px] text-emerald-300 font-bold">40 Pilas</span>
                        </div>
                        <span className="text-[9px] font-mono text-slate-400">Caissons • F01-F08 • -22.00m</span>
                      </div>
                    ) : bp.vectorType === 'muros_despiece' ? (
                      <div className="flex flex-col items-center gap-1.5 relative z-10">
                        <div className="flex gap-2 items-center">
                          <div className="w-8 h-14 bg-indigo-500/20 border border-indigo-400 rounded-sm flex items-center justify-center">
                            <span className="text-[8px] font-mono text-indigo-300">#3 / 6mm</span>
                          </div>
                          <div className="w-12 h-14 bg-blue-500/20 border border-blue-400 rounded-sm flex items-center justify-center">
                            <span className="text-[8px] font-mono text-blue-300">#4 @ 15</span>
                          </div>
                        </div>
                        <span className="text-[9px] font-mono text-slate-400">Cartilla DLnet • Muros de 0.15m</span>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center gap-1.5 relative z-10">
                        <div className="w-24 h-16 border border-blue-400/60 rounded bg-blue-500/10 flex items-center justify-center relative">
                          <div className="absolute inset-x-2 top-2 h-0.5 bg-rose-400/60" />
                          <div className="absolute inset-y-2 left-3 w-0.5 bg-rose-400/60" />
                          <span className="text-[9px] font-mono font-bold text-blue-300">S01 | S02 | S03</span>
                        </div>
                        <span className="text-[9px] font-mono text-slate-400">Piso Tipo Industrializado • 1:50</span>
                      </div>
                    )}

                    {/* Overlay Action Button on Hover */}
                    <div className="absolute inset-0 bg-blue-950/70 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 backdrop-blur-xs">
                      <span className="px-3 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-bold flex items-center gap-1.5 shadow-lg">
                        <Eye size={13} />
                        Abrir Visor CAD
                      </span>
                    </div>
                  </div>

                  {/* Metadata Chips: Levels, Sectors, Designer */}
                  <div className="mt-4 pt-3 border-t border-slate-800/80 flex flex-col gap-2 text-[11px]">
                    <div className="flex justify-between items-center text-slate-400">
                      <span className="flex items-center gap-1 text-slate-400">
                        <Building2 size={12} className="text-slate-400" />
                        Niveles:
                      </span>
                      <span className="font-mono text-slate-200 font-semibold truncate max-w-[180px]">
                        {bp.levels.length > 5 ? `${bp.levels[0]} ... ${bp.levels[bp.levels.length - 1]} (${bp.levels.length} pisos)` : bp.levels.join(', ')}
                      </span>
                    </div>

                    <div className="flex justify-between items-center text-slate-400">
                      <span className="flex items-center gap-1 text-slate-400">
                        <Compass size={12} className="text-slate-400" />
                        Sectores/Frentes:
                      </span>
                      <span className="font-mono text-slate-200 font-semibold">
                        {bp.sectors?.join(', ') || 'N/A'}
                      </span>
                    </div>

                    <div className="flex justify-between items-center text-slate-400">
                      <span className="flex items-center gap-1 text-slate-400">
                        <User size={12} className="text-slate-400" />
                        Consultor:
                      </span>
                      <span className="text-slate-300 font-medium truncate max-w-[180px]">
                        {bp.leadEngineer || bp.designerCompany}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card Actions Footer */}
                <div className="mt-5 pt-3 border-t border-slate-800 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1 text-[11px] text-slate-400">
                    <Calendar size={12} />
                    <span>{bp.issueDate}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    {onNavigateToTab && (
                      <button
                        onClick={() => {
                          if (onSelectBlueprintForTracing) {
                            onSelectBlueprintForTracing(bp.code);
                          }
                          onNavigateToTab('quantities');
                        }}
                        className="px-2.5 py-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/25 text-[11px] font-bold transition flex items-center gap-1 cursor-pointer"
                        title="Calcar elementos de este plano para generar cantidades DLnet de acero y concreto"
                      >
                        <Ruler size={12} />
                        Calco Cantidades
                      </button>
                    )}

                    <button
                      onClick={() => {
                        setActiveViewerBlueprint(bp);
                        setSelectedElementOnCAD(null);
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 border border-blue-500/30 text-[11px] font-bold transition flex items-center gap-1 cursor-pointer"
                    >
                      <Eye size={12} />
                      Visor
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Table / Master Transmittal View */
        <div className="bg-[#0d1527] border border-[#1e293b] rounded-2xl overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#111c35] text-slate-300 border-b border-slate-800 uppercase tracking-wider font-semibold text-[10.5px]">
                <tr>
                  <th className="py-3 px-4">Código</th>
                  <th className="py-3 px-4">Título del Plano</th>
                  <th className="py-3 px-4">Disciplina</th>
                  <th className="py-3 px-4 text-center">Rev.</th>
                  <th className="py-3 px-4">Estado</th>
                  <th className="py-3 px-4">Ámbito / Niveles</th>
                  <th className="py-3 px-4">Firma Consultora</th>
                  <th className="py-3 px-4">Fecha</th>
                  <th className="py-3 px-4 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {filteredBlueprints.map((bp) => {
                  const disciplineMeta = DISCIPLINE_COLORS[bp.discipline] || DISCIPLINE_COLORS.ESTRUCTURAL;
                  const isApproved = bp.status === 'APROBADO_OBRA';

                  return (
                    <tr key={bp.id} className="hover:bg-slate-800/30 transition">
                      <td className="py-3.5 px-4 font-mono font-bold text-blue-400">
                        {bp.code}
                      </td>
                      <td className="py-3.5 px-4 font-medium text-white max-w-xs">
                        <div className="truncate font-semibold">{bp.title}</div>
                        <div className="text-[10px] text-slate-400 truncate mt-0.5">{bp.description}</div>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${disciplineMeta.bg} ${disciplineMeta.text} ${disciplineMeta.border}`}>
                          {bp.discipline}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-center font-mono font-bold text-slate-200">
                        {bp.currentRevision}
                      </td>
                      <td className="py-3.5 px-4">
                        {isApproved ? (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center gap-1 w-max">
                            <CheckCircle2 size={11} />
                            Vigente (APO)
                          </span>
                        ) : (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/30 flex items-center gap-1 w-max">
                            <Clock size={11} />
                            En Revisión
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 font-mono text-[11px] text-slate-300">
                        {bp.ambito} • {bp.levels.join(', ')}
                      </td>
                      <td className="py-3.5 px-4 text-slate-300">
                        {bp.designerCompany}
                      </td>
                      <td className="py-3.5 px-4 text-slate-400 font-mono text-[11px]">
                        {bp.issueDate}
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => {
                              setActiveViewerBlueprint(bp);
                              setSelectedElementOnCAD(null);
                            }}
                            className="p-1.5 rounded-lg bg-blue-600/20 hover:bg-blue-600/40 text-blue-300 transition cursor-pointer"
                            title="Abrir Visor CAD"
                          >
                            <Eye size={14} />
                          </button>
                          {onNavigateToTab && (
                            <button
                              onClick={() => {
                                if (onSelectBlueprintForTracing) {
                                  onSelectBlueprintForTracing(bp.code);
                                }
                                onNavigateToTab('quantities');
                              }}
                              className="p-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/40 text-emerald-400 transition cursor-pointer"
                              title="Calco de Cantidades"
                            >
                              <Ruler size={14} />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ==================================================== */}
      {/* INTERACTIVE FULL CAD / BLUEPRINT VIEWER MODAL        */}
      {/* ==================================================== */}
      {activeViewerBlueprint && (
        <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-fadeIn">
          <div className="bg-[#0b101e] border border-slate-800 rounded-2xl w-full max-w-7xl h-[92vh] flex flex-col shadow-2xl overflow-hidden">
            
            {/* Viewer Header */}
            <div className="bg-[#0d162a] border-b border-slate-800 px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="font-mono font-black text-sm bg-blue-500/10 border border-blue-500/30 text-blue-400 px-2.5 py-1 rounded-lg">
                  {activeViewerBlueprint.code}
                </span>
                <div>
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    {activeViewerBlueprint.title}
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                      {activeViewerBlueprint.currentRevision}
                    </span>
                  </h3>
                  <p className="text-[11px] text-slate-400">
                    Escala {activeViewerBlueprint.scale} • Formato {activeViewerBlueprint.format} • {activeViewerBlueprint.designerCompany}
                  </p>
                </div>
              </div>

              {/* Action Toolbar */}
              <div className="flex items-center gap-2">
                {onNavigateToTab && (
                  <button
                    onClick={() => {
                      if (onSelectBlueprintForTracing) {
                        onSelectBlueprintForTracing(activeViewerBlueprint.code);
                      }
                      setActiveViewerBlueprint(null);
                      onNavigateToTab('quantities');
                    }}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition cursor-pointer"
                  >
                    <Ruler size={13} />
                    Extraer Cantidades en este Plano
                  </button>
                )}

                <button
                  onClick={() => setIsNewRFIModalOpen(true)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition cursor-pointer"
                >
                  <MessageSquare size={13} />
                  Crear RFI de Obra
                </button>

                <button
                  onClick={() => setActiveViewerBlueprint(null)}
                  className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition cursor-pointer"
                  title="Cerrar visor"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Viewer Workspace */}
            <div className="flex-1 flex flex-col lg:flex-row overflow-hidden relative">
              
              {/* Left Canvas Area */}
              <div className="flex-1 bg-[#060913] relative overflow-hidden flex flex-col justify-between">
                
                {/* Floating Canvas Controls */}
                <div className="absolute top-4 left-4 z-20 flex items-center gap-1.5 bg-[#0e172a]/90 backdrop-blur-md border border-slate-700/80 rounded-xl p-1 shadow-lg">
                  <button
                    onClick={() => setViewerZoom(z => Math.max(0.6, z - 0.2))}
                    className="p-1.5 text-slate-300 hover:text-white rounded-lg hover:bg-slate-700 transition"
                    title="Reducir zoom"
                  >
                    <ZoomOut size={15} />
                  </button>
                  <span className="font-mono text-[11px] font-bold text-blue-400 px-2">
                    {Math.round(viewerZoom * 100)}%
                  </span>
                  <button
                    onClick={() => setViewerZoom(z => Math.min(2.5, z + 0.2))}
                    className="p-1.5 text-slate-300 hover:text-white rounded-lg hover:bg-slate-700 transition"
                    title="Aumentar zoom"
                  >
                    <ZoomIn size={15} />
                  </button>
                  <button
                    onClick={() => {
                      setViewerZoom(1);
                      setRulerPoints([]);
                      setMeasuredDistance(null);
                    }}
                    className="p-1.5 text-slate-300 hover:text-white rounded-lg hover:bg-slate-700 transition ml-1"
                    title="Restablecer vista"
                  >
                    <RotateCcw size={15} />
                  </button>

                  <div className="w-[1px] h-5 bg-slate-700 mx-1" />

                  {/* Ruler Toggle */}
                  <button
                    onClick={() => {
                      setIsRulerActive(!isRulerActive);
                      setRulerPoints([]);
                      setMeasuredDistance(null);
                    }}
                    className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold transition ${
                      isRulerActive ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-300 hover:text-white hover:bg-slate-700'
                    }`}
                  >
                    <Ruler size={13} />
                    <span>{isRulerActive ? 'Regla Activa' : 'Medir'}</span>
                  </button>
                </div>

                {/* Floating Layers Quick Switcher */}
                <div className="absolute top-4 right-4 z-20 flex flex-wrap items-center gap-1.5 bg-[#0e172a]/90 backdrop-blur-md border border-slate-700/80 rounded-xl p-1.5 shadow-lg">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-1">Capas:</span>
                  <button
                    onClick={() => toggleLayer('axes')}
                    className={`px-2 py-0.5 rounded text-[10px] font-bold transition ${activeLayers.axes ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-500'}`}
                  >
                    Ejes
                  </button>
                  <button
                    onClick={() => toggleLayer('sectors')}
                    className={`px-2 py-0.5 rounded text-[10px] font-bold transition ${activeLayers.sectors ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-500'}`}
                  >
                    Sectores
                  </button>
                  <button
                    onClick={() => toggleLayer('elements')}
                    className={`px-2 py-0.5 rounded text-[10px] font-bold transition ${activeLayers.elements ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-500'}`}
                  >
                    Elementos
                  </button>
                  <button
                    onClick={() => toggleLayer('dimensions')}
                    className={`px-2 py-0.5 rounded text-[10px] font-bold transition ${activeLayers.dimensions ? 'bg-cyan-600 text-white' : 'bg-slate-800 text-slate-500'}`}
                  >
                    Cotas
                  </button>
                  <button
                    onClick={() => toggleLayer('rfis')}
                    className={`px-2 py-0.5 rounded text-[10px] font-bold transition ${activeLayers.rfis ? 'bg-rose-600 text-white' : 'bg-slate-800 text-slate-500'}`}
                  >
                    RFIs
                  </button>
                </div>

                {/* Measuring Prompt Bar */}
                {isRulerActive && (
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 bg-amber-500/20 border border-amber-500 text-amber-200 px-4 py-1.5 rounded-full text-xs font-semibold backdrop-blur-md flex items-center gap-2 shadow-xl">
                    <Ruler size={14} className="text-amber-400" />
                    <span>
                      {rulerPoints.length === 0 && 'Haz clic en el primer punto de referencia'}
                      {rulerPoints.length === 1 && 'Haz clic en el segundo punto para medir'}
                      {rulerPoints.length === 2 && `Distancia medida: ${measuredDistance} metros`}
                    </span>
                  </div>
                )}

                {/* SVG CAD Canvas Container */}
                <div className="w-full h-full overflow-auto flex items-center justify-center p-4">
                  <div 
                    style={{ transform: `scale(${viewerZoom})`, transformOrigin: 'center center' }} 
                    className="transition-transform duration-75 relative bg-[#0a0f1d] border border-slate-700/60 rounded-xl shadow-2xl"
                  >
                    {/* SVG Vector Drawing */}
                    <svg
                      width="880"
                      height="580"
                      viewBox="0 0 880 580"
                      className="cursor-crosshair select-none"
                      onClick={handleCADClick}
                    >
                      {/* Blueprint Paper Grid Pattern */}
                      <defs>
                        <pattern id="cadGrid" width="40" height="40" patternUnits="userSpaceOnUse">
                          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#1e293b" strokeWidth="0.8" />
                          <circle cx="40" cy="40" r="1" fill="#334155" />
                        </pattern>
                      </defs>
                      <rect width="880" height="580" fill="url(#cadGrid)" />

                      {/* CAD Border & Title Block */}
                      <rect x="20" y="20" width="840" height="540" fill="none" stroke="#334155" strokeWidth="2" />
                      <rect x="580" y="470" width="270" height="80" fill="#0d1527" stroke="#334155" strokeWidth="1.5" />
                      <text x="590" y="490" fill="#94a3b8" fontSize="10" fontFamily="monospace">PROYECTO: EDIFICIO MONTAÑA</text>
                      <text x="590" y="505" fill="#38bdf8" fontSize="11" fontWeight="bold" fontFamily="monospace">{activeViewerBlueprint.code} - {activeViewerBlueprint.title.slice(0, 24)}</text>
                      <text x="590" y="520" fill="#94a3b8" fontSize="9" fontFamily="monospace">ESCALA: {activeViewerBlueprint.scale} • {activeViewerBlueprint.currentRevision}</text>
                      <text x="590" y="535" fill="#10b981" fontSize="9" fontWeight="bold" fontFamily="monospace">ESTADO: {activeViewerBlueprint.status === 'APROBADO_OBRA' ? 'APROBADO PARA OBRA (APO)' : 'EN REVISIÓN'}</text>

                      {/* CONDITIONAL VECTOR DRAWING CONTENT BASED ON BLUEPRINT TYPE */}
                      {activeViewerBlueprint.vectorType === 'cimentacion' ? (
                        /* ==================================================== */
                        /* CIMENTACION VECTOR GRAPHIC (40 PILAS & 8 FRENTES)   */
                        /* ==================================================== */
                        <g id="cimentacion-drawing">
                          {/* 8 Production Fronts Regions F01 to F08 */}
                          {activeLayers.sectors && (
                            <g id="frentes-produccion" opacity="0.3">
                              {/* F01 */}
                              <rect x="80" y="80" width="160" height="180" fill="#3b82f6" stroke="#60a5fa" strokeWidth="1.5" strokeDasharray="4 4" />
                              <text x="90" y="105" fill="#93c5fd" fontSize="13" fontWeight="bold" fontFamily="monospace">F01 (Norte)</text>
                              {/* F02 */}
                              <rect x="260" y="80" width="160" height="180" fill="#10b981" stroke="#34d399" strokeWidth="1.5" strokeDasharray="4 4" />
                              <text x="270" y="105" fill="#6ee7b7" fontSize="13" fontWeight="bold" fontFamily="monospace">F02 (Centro)</text>
                              {/* F03 */}
                              <rect x="440" y="80" width="160" height="180" fill="#f59e0b" stroke="#fbbf24" strokeWidth="1.5" strokeDasharray="4 4" />
                              <text x="450" y="105" fill="#fde68a" fontSize="13" fontWeight="bold" fontFamily="monospace">F03 (Sur)</text>
                              {/* F04 */}
                              <rect x="80" y="280" width="160" height="170" fill="#8b5cf6" stroke="#a78bfa" strokeWidth="1.5" strokeDasharray="4 4" />
                              <text x="90" y="305" fill="#c4b5fd" fontSize="13" fontWeight="bold" fontFamily="monospace">F04 (Oriental)</text>
                              {/* F05 */}
                              <rect x="260" y="280" width="160" height="170" fill="#ec4899" stroke="#f472b6" strokeWidth="1.5" strokeDasharray="4 4" />
                              <text x="270" y="305" fill="#fbcfe8" fontSize="13" fontWeight="bold" fontFamily="monospace">F05 (Occidental)</text>
                            </g>
                          )}

                          {/* Vigas de Amarre VA between piles */}
                          {activeLayers.elements && (
                            <g id="vigas-amarre" stroke="#475569" strokeWidth="6">
                              <line x1="120" y1="140" x2="200" y2="140" />
                              <line x1="200" y1="140" x2="300" y2="140" />
                              <line x1="300" y1="140" x2="380" y2="140" />
                              <line x1="120" y1="140" x2="120" y2="220" />
                              <line x1="200" y1="140" x2="200" y2="220" />
                              <line x1="300" y1="140" x2="300" y2="220" />
                              <line x1="380" y1="140" x2="380" y2="220" />
                              <line x1="120" y1="220" x2="380" y2="220" />
                              <line x1="120" y1="340" x2="380" y2="340" />
                              <line x1="120" y1="410" x2="380" y2="410" />
                            </g>
                          )}

                          {/* 40 Piles / Caissons array (Representative clickable circles) */}
                          {activeLayers.elements && (
                            <g id="pilas-array">
                              {[
                                { id: 'PIL-01', code: 'MON-C-F01-PIL-001', x: 120, y: 140, r: 16, frente: 'F01' },
                                { id: 'PIL-02', code: 'MON-C-F01-PIL-002', x: 200, y: 140, r: 16, frente: 'F01' },
                                { id: 'PIL-03', code: 'MON-C-F01-PIL-003', x: 120, y: 220, r: 16, frente: 'F01' },
                                { id: 'PIL-04', code: 'MON-C-F01-PIL-004', x: 200, y: 220, r: 16, frente: 'F01' },
                                { id: 'PIL-17', code: 'MON-C-F03-PIL-017', x: 380, y: 220, r: 18, frente: 'F03' },
                                { id: 'PIL-18', code: 'MON-C-F03-PIL-018', x: 480, y: 140, r: 16, frente: 'F03' },
                                { id: 'PIL-19', code: 'MON-C-F03-PIL-019', x: 540, y: 140, r: 16, frente: 'F03' },
                                { id: 'PIL-25', code: 'MON-C-F04-PIL-025', x: 120, y: 340, r: 16, frente: 'F04' },
                                { id: 'PIL-26', code: 'MON-C-F04-PIL-026', x: 200, y: 340, r: 16, frente: 'F04' },
                                { id: 'PIL-30', code: 'MON-C-F05-PIL-030', x: 300, y: 340, r: 16, frente: 'F05' },
                                { id: 'PIL-31', code: 'MON-C-F05-PIL-031', x: 380, y: 340, r: 16, frente: 'F05' },
                                { id: 'PIL-39', code: 'MON-C-F05-PIL-039', x: 300, y: 410, r: 16, frente: 'F05' },
                                { id: 'PIL-40', code: 'MON-C-F05-PIL-040', x: 380, y: 410, r: 16, frente: 'F05' },
                              ].map((pila) => {
                                const isSelected = selectedElementOnCAD === pila.code;
                                return (
                                  <g 
                                    key={pila.id} 
                                    className="cursor-pointer group"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setSelectedElementOnCAD(pila.code);
                                    }}
                                  >
                                    <circle
                                      cx={pila.x}
                                      cy={pila.y}
                                      r={pila.r}
                                      fill={isSelected ? '#3b82f6' : '#1e293b'}
                                      stroke={isSelected ? '#60a5fa' : '#38bdf8'}
                                      strokeWidth={isSelected ? 3 : 2}
                                    />
                                    {/* Spiral cage indication inside */}
                                    <circle cx={pila.x} cy={pila.y} r={pila.r - 5} fill="none" stroke="#64748b" strokeWidth="1" strokeDasharray="2 2" />
                                    <text 
                                      x={pila.x} 
                                      y={pila.y + 4} 
                                      textAnchor="middle" 
                                      fill={isSelected ? '#ffffff' : '#e2e8f0'} 
                                      fontSize="8" 
                                      fontWeight="bold"
                                      fontFamily="monospace"
                                    >
                                      {pila.id}
                                    </text>
                                  </g>
                                );
                              })}
                            </g>
                          )}

                          {/* Foundation Axes Grids */}
                          {activeLayers.axes && (
                            <g id="ejes-cimentacion">
                              {/* Horizontal axes A, B, C, D */}
                              <line x1="50" y1="140" x2="620" y2="140" stroke="#ef4444" strokeWidth="1" strokeDasharray="6 3" />
                              <circle cx="50" cy="140" r="10" fill="#0d1527" stroke="#ef4444" strokeWidth="1.5" />
                              <text x="50" y="144" textAnchor="middle" fill="#ef4444" fontSize="10" fontWeight="bold">A</text>

                              <line x1="50" y1="220" x2="620" y2="220" stroke="#ef4444" strokeWidth="1" strokeDasharray="6 3" />
                              <circle cx="50" cy="220" r="10" fill="#0d1527" stroke="#ef4444" strokeWidth="1.5" />
                              <text x="50" y="224" textAnchor="middle" fill="#ef4444" fontSize="10" fontWeight="bold">B</text>

                              <line x1="50" y1="340" x2="620" y2="340" stroke="#ef4444" strokeWidth="1" strokeDasharray="6 3" />
                              <circle cx="50" cy="340" r="10" fill="#0d1527" stroke="#ef4444" strokeWidth="1.5" />
                              <text x="50" y="344" textAnchor="middle" fill="#ef4444" fontSize="10" fontWeight="bold">C</text>

                              {/* Vertical axes 1, 2, 3, 4 */}
                              <line x1="120" y1="50" x2="120" y2="450" stroke="#ef4444" strokeWidth="1" strokeDasharray="6 3" />
                              <circle cx="120" cy="50" r="10" fill="#0d1527" stroke="#ef4444" strokeWidth="1.5" />
                              <text x="120" y="54" textAnchor="middle" fill="#ef4444" fontSize="10" fontWeight="bold">1</text>

                              <line x1="200" y1="50" x2="200" y2="450" stroke="#ef4444" strokeWidth="1" strokeDasharray="6 3" />
                              <circle cx="200" cy="50" r="10" fill="#0d1527" stroke="#ef4444" strokeWidth="1.5" />
                              <text x="200" y="54" textAnchor="middle" fill="#ef4444" fontSize="10" fontWeight="bold">2</text>

                              <line x1="300" y1="50" x2="300" y2="450" stroke="#ef4444" strokeWidth="1" strokeDasharray="6 3" />
                              <circle cx="300" cy="50" r="10" fill="#0d1527" stroke="#ef4444" strokeWidth="1.5" />
                              <text x="300" y="54" textAnchor="middle" fill="#ef4444" fontSize="10" fontWeight="bold">3</text>

                              <line x1="380" y1="50" x2="380" y2="450" stroke="#ef4444" strokeWidth="1" strokeDasharray="6 3" />
                              <circle cx="380" cy="50" r="10" fill="#0d1527" stroke="#ef4444" strokeWidth="1.5" />
                              <text x="380" y="54" textAnchor="middle" fill="#ef4444" fontSize="10" fontWeight="bold">4</text>
                            </g>
                          )}
                        </g>
                      ) : (
                        /* ==================================================== */
                        /* PISO TIPO INDUSTRIALIZADO EST-P02 (SECTORES S01-S04) */
                        /* ==================================================== */
                        <g id="piso-tipo-drawing">
                          {/* Sector polygons S01, S02, S03, S04 */}
                          {activeLayers.sectors && (
                            <g id="sectores-vaciado" opacity="0.35">
                              {/* S01 */}
                              <rect x="80" y="70" width="220" height="190" fill="#3b82f6" stroke="#60a5fa" strokeWidth="2" strokeDasharray="6 4" />
                              <text x="95" y="95" fill="#93c5fd" fontSize="13" fontWeight="bold" fontFamily="monospace">SECTOR 01 (S01)</text>
                              {/* S02 */}
                              <rect x="320" y="70" width="220" height="190" fill="#10b981" stroke="#34d399" strokeWidth="2" strokeDasharray="6 4" />
                              <text x="335" y="95" fill="#6ee7b7" fontSize="13" fontWeight="bold" fontFamily="monospace">SECTOR 02 (S02)</text>
                              {/* S03 */}
                              <rect x="80" y="280" width="220" height="180" fill="#f59e0b" stroke="#fbbf24" strokeWidth="2" strokeDasharray="6 4" />
                              <text x="95" y="305" fill="#fde68a" fontSize="13" fontWeight="bold" fontFamily="monospace">SECTOR 03 (S03)</text>
                              {/* S04 */}
                              <rect x="320" y="280" width="220" height="180" fill="#8b5cf6" stroke="#a78bfa" strokeWidth="2" strokeDasharray="6 4" />
                              <text x="335" y="305" fill="#c4b5fd" fontSize="13" fontWeight="bold" fontFamily="monospace">SECTOR 04 (S04)</text>
                            </g>
                          )}

                          {/* Concrete Structural Walls (Muros e=15cm) */}
                          {activeLayers.elements && (
                            <g id="muros-concreto">
                              {/* North Walls */}
                              <rect 
                                x="90" y="75" width="200" height="12" fill="#334155" stroke="#94a3b8" strokeWidth="1.5"
                                className="cursor-pointer hover:fill-blue-500"
                                onClick={(e) => { e.stopPropagation(); setSelectedElementOnCAD('MON-N05-S01-MUR-001'); }}
                              />
                              <rect 
                                x="330" y="75" width="200" height="12" fill="#334155" stroke="#94a3b8" strokeWidth="1.5"
                                className="cursor-pointer hover:fill-blue-500"
                                onClick={(e) => { e.stopPropagation(); setSelectedElementOnCAD('MON-N05-S02-MUR-002'); }}
                              />
                              {/* Central Shear Walls (Muros de Cortante) */}
                              <rect 
                                x="190" y="85" width="12" height="160" fill="#334155" stroke="#94a3b8" strokeWidth="1.5"
                                className="cursor-pointer hover:fill-blue-500"
                                onClick={(e) => { e.stopPropagation(); setSelectedElementOnCAD('MON-N05-S01-MUR-003'); }}
                              />
                              <rect 
                                x="430" y="85" width="12" height="160" fill="#334155" stroke="#94a3b8" strokeWidth="1.5"
                                className="cursor-pointer hover:fill-blue-500"
                                onClick={(e) => { e.stopPropagation(); setSelectedElementOnCAD('MON-N05-S02-MUR-004'); }}
                              />
                              {/* Columns COL */}
                              {[
                                { code: 'MON-N05-S01-COL-001', x: 90, y: 150, w: 20, h: 20 },
                                { code: 'MON-N05-S01-COL-002', x: 280, y: 150, w: 20, h: 20 },
                                { code: 'MON-N05-S02-COL-003', x: 330, y: 150, w: 20, h: 20 },
                                { code: 'MON-N05-S02-COL-004', x: 520, y: 150, w: 20, h: 20 },
                              ].map(col => {
                                const isColSelected = selectedElementOnCAD === col.code;
                                return (
                                  <rect
                                    key={col.code}
                                    x={col.x}
                                    y={col.y}
                                    width={col.w}
                                    height={col.h}
                                    fill={isColSelected ? '#3b82f6' : '#1e293b'}
                                    stroke={isColSelected ? '#60a5fa' : '#38bdf8'}
                                    strokeWidth={isColSelected ? 2.5 : 1.5}
                                    className="cursor-pointer"
                                    onClick={(e) => { e.stopPropagation(); setSelectedElementOnCAD(col.code); }}
                                  />
                                );
                              })}
                            </g>
                          )}

                          {/* Axes Grid */}
                          {activeLayers.axes && (
                            <g id="ejes-piso-tipo">
                              {/* Horizontal axes A, B, C */}
                              <line x1="50" y1="81" x2="560" y2="81" stroke="#ef4444" strokeWidth="1" strokeDasharray="6 3" />
                              <circle cx="50" cy="81" r="10" fill="#0d1527" stroke="#ef4444" strokeWidth="1.5" />
                              <text x="50" y="85" textAnchor="middle" fill="#ef4444" fontSize="10" fontWeight="bold">A</text>

                              <line x1="50" y1="260" x2="560" y2="260" stroke="#ef4444" strokeWidth="1" strokeDasharray="6 3" />
                              <circle cx="50" cy="260" r="10" fill="#0d1527" stroke="#ef4444" strokeWidth="1.5" />
                              <text x="50" y="264" textAnchor="middle" fill="#ef4444" fontSize="10" fontWeight="bold">B</text>

                              <line x1="50" y1="460" x2="560" y2="460" stroke="#ef4444" strokeWidth="1" strokeDasharray="6 3" />
                              <circle cx="50" cy="460" r="10" fill="#0d1527" stroke="#ef4444" strokeWidth="1.5" />
                              <text x="50" y="464" textAnchor="middle" fill="#ef4444" fontSize="10" fontWeight="bold">C</text>

                              {/* Vertical axes 1, 2, 3, 4 */}
                              <line x1="90" y1="40" x2="90" y2="490" stroke="#ef4444" strokeWidth="1" strokeDasharray="6 3" />
                              <circle cx="90" cy="40" r="10" fill="#0d1527" stroke="#ef4444" strokeWidth="1.5" />
                              <text x="90" y="44" textAnchor="middle" fill="#ef4444" fontSize="10" fontWeight="bold">1</text>

                              <line x1="310" y1="40" x2="310" y2="490" stroke="#ef4444" strokeWidth="1" strokeDasharray="6 3" />
                              <circle cx="310" cy="40" r="10" fill="#0d1527" stroke="#ef4444" strokeWidth="1.5" />
                              <text x="310" y="44" textAnchor="middle" fill="#ef4444" fontSize="10" fontWeight="bold">2</text>

                              <line x1="530" y1="40" x2="530" y2="490" stroke="#ef4444" strokeWidth="1" strokeDasharray="6 3" />
                              <circle cx="530" cy="40" r="10" fill="#0d1527" stroke="#ef4444" strokeWidth="1.5" />
                              <text x="530" y="44" textAnchor="middle" fill="#ef4444" fontSize="10" fontWeight="bold">3</text>
                            </g>
                          )}
                        </g>
                      )}

                      {/* RFIs Markers on CAD */}
                      {activeLayers.rfis && activeViewerBlueprint.rfis && activeViewerBlueprint.rfis.map((rfi) => {
                        const x = rfi.coords?.x || 300;
                        const y = rfi.coords?.y || 200;
                        return (
                          <g key={rfi.id} className="cursor-pointer group">
                            <circle cx={x} cy={y} r="10" fill="#f43f5e" stroke="#ffe4e6" strokeWidth="2" />
                            <text x={x} y={y + 3.5} textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="bold">?</text>
                            <title>{`${rfi.code}: ${rfi.title}`}</title>
                          </g>
                        );
                      })}

                      {/* Interactive Measuring Ruler Tracing */}
                      {rulerPoints.map((pt, i) => (
                        <circle key={i} cx={pt.x} cy={pt.y} r="5" fill="#f59e0b" stroke="#ffffff" strokeWidth="2" />
                      ))}
                      {rulerPoints.length === 2 && (
                        <g>
                          <line
                            x1={rulerPoints[0].x}
                            y1={rulerPoints[0].y}
                            x2={rulerPoints[1].x}
                            y2={rulerPoints[1].y}
                            stroke="#f59e0b"
                            strokeWidth="2.5"
                            strokeDasharray="4 2"
                          />
                          <rect
                            x={(rulerPoints[0].x + rulerPoints[1].x) / 2 - 35}
                            y={(rulerPoints[0].y + rulerPoints[1].y) / 2 - 14}
                            width="70"
                            height="22"
                            rx="5"
                            fill="#0d1527"
                            stroke="#f59e0b"
                            strokeWidth="1.5"
                          />
                          <text
                            x={(rulerPoints[0].x + rulerPoints[1].x) / 2}
                            y={(rulerPoints[0].y + rulerPoints[1].y) / 2 + 1}
                            textAnchor="middle"
                            fill="#fde68a"
                            fontSize="11"
                            fontWeight="bold"
                            fontFamily="monospace"
                          >
                            {measuredDistance} m
                          </text>
                        </g>
                      )}
                    </svg>
                  </div>
                </div>
              </div>

              {/* Right Sidebar: Selected Element or Blueprint Technical Inspector */}
              <div className="w-full lg:w-96 bg-[#0d1527] border-t lg:border-t-0 lg:border-l border-slate-800 p-5 overflow-y-auto flex flex-col justify-between">
                <div>
                  {selectedElementOnCAD ? (
                    /* Element Inspector */
                    <div>
                      <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
                        <div className="flex items-center gap-2">
                          <span className="p-1.5 rounded-lg bg-blue-500/10 text-blue-400">
                            <Compass size={16} />
                          </span>
                          <span className="text-xs font-bold text-white uppercase tracking-wider">
                            Inspección de Elemento
                          </span>
                        </div>
                        <button
                          onClick={() => setSelectedElementOnCAD(null)}
                          className="text-slate-400 hover:text-white text-xs"
                        >
                          Cerrar
                        </button>
                      </div>

                      {/* Element Code Badge */}
                      <div className="bg-[#111c35] border border-blue-500/30 rounded-xl p-3 mb-4">
                        <span className="text-[10px] text-slate-400 font-mono uppercase">Código Maestro de Control:</span>
                        <div className="font-mono font-black text-sm text-blue-300 mt-0.5">
                          {selectedElementOnCAD}
                        </div>
                      </div>

                      {/* Element Technical Specifications */}
                      <div className="space-y-3 text-xs">
                        <div className="bg-[#080d1a] border border-slate-800 rounded-lg p-3">
                          <span className="text-[10px] text-slate-400 block mb-1">Ubicación y Sectorización</span>
                          <div className="flex justify-between text-slate-200">
                            <span>Ámbito:</span>
                            <span className="font-bold text-white">{activeViewerBlueprint.ambito}</span>
                          </div>
                          <div className="flex justify-between text-slate-200 mt-1">
                            <span>Frente / Sector:</span>
                            <span className="font-mono text-emerald-400 font-bold">
                              {selectedElementOnCAD.includes('PIL') ? 'F01 / F03' : 'S01 (Sector 01)'}
                            </span>
                          </div>
                          <div className="flex justify-between text-slate-200 mt-1">
                            <span>Ejes:</span>
                            <span className="font-mono text-slate-300">Eje B / Eje 2-3</span>
                          </div>
                        </div>

                        <div className="bg-[#080d1a] border border-slate-800 rounded-lg p-3">
                          <span className="text-[10px] text-slate-400 block mb-1">Especificación Estructural</span>
                          <div className="flex justify-between text-slate-200">
                            <span>Concreto:</span>
                            <span className="font-bold text-white">21 MPa Fluido (Tremie)</span>
                          </div>
                          <div className="flex justify-between text-slate-200 mt-1">
                            <span>Refuerzo Principal:</span>
                            <span className="font-mono text-blue-400 font-bold">Varillas #4 y #5 DLnet</span>
                          </div>
                          <div className="flex justify-between text-slate-200 mt-1">
                            <span>Confinamiento:</span>
                            <span className="font-mono text-slate-300">Estribos #3 @ 10cm</span>
                          </div>
                        </div>

                        {/* Direct Jump to Quantities */}
                        {onNavigateToTab && (
                          <button
                            onClick={() => {
                              setActiveViewerBlueprint(null);
                              onNavigateToTab('quantities');
                            }}
                            className="w-full mt-2 py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition flex items-center justify-center gap-2 cursor-pointer shadow-lg"
                          >
                            <Ruler size={14} />
                            Ver Despiece DLnet en Cantidades
                          </button>
                        )}
                      </div>
                    </div>
                  ) : (
                    /* Blueprint Technical Sheet & Revisions */
                    <div>
                      <div className="flex items-center gap-2 border-b border-slate-800 pb-3 mb-4">
                        <span className="p-1.5 rounded-lg bg-blue-500/10 text-blue-400">
                          <Info size={16} />
                        </span>
                        <span className="text-xs font-bold text-white uppercase tracking-wider">
                          Ficha Técnica del Plano
                        </span>
                      </div>

                      <div className="space-y-3 text-xs">
                        <div className="bg-[#111c35] border border-slate-800 rounded-xl p-3">
                          <span className="text-[10px] text-slate-400 uppercase font-semibold">Consultor Responsable</span>
                          <p className="font-bold text-white text-sm mt-0.5">{activeViewerBlueprint.designerCompany}</p>
                          <p className="text-slate-400 text-[11px] mt-0.5">{activeViewerBlueprint.leadEngineer}</p>
                        </div>

                        {/* Revisions History Drawer */}
                        <div>
                          <span className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-2">
                            Historial de Revisiones ({activeViewerBlueprint.revisions.length})
                          </span>
                          <div className="space-y-2">
                            {activeViewerBlueprint.revisions.map((rev) => (
                              <div key={rev.id} className="bg-[#080d1a] border border-slate-800 rounded-xl p-2.5">
                                <div className="flex justify-between items-center">
                                  <span className="font-mono font-bold text-xs text-blue-400">{rev.revCode}</span>
                                  <span className="font-mono text-[10px] text-slate-400">{rev.date}</span>
                                </div>
                                <p className="text-[11px] text-slate-300 font-medium mt-1">{rev.description}</p>
                                <p className="text-[10px] text-slate-400 mt-1 italic">{rev.changesSummary}</p>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Associated RFIs */}
                        {activeViewerBlueprint.rfis && activeViewerBlueprint.rfis.length > 0 && (
                          <div className="mt-4">
                            <span className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-2">
                              Consultas de Obra (RFIs) Activas
                            </span>
                            <div className="space-y-2">
                              {activeViewerBlueprint.rfis.map((rfi) => (
                                <div key={rfi.id} className="bg-rose-950/20 border border-rose-500/30 rounded-xl p-2.5">
                                  <div className="flex justify-between items-center">
                                    <span className="font-mono font-bold text-xs text-rose-400">{rfi.code}</span>
                                    <span className="text-[9px] font-bold uppercase px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300">
                                      {rfi.status}
                                    </span>
                                  </div>
                                  <p className="text-[11px] text-white font-semibold mt-1">{rfi.title}</p>
                                  <p className="text-[10px] text-slate-300 mt-0.5">{rfi.question}</p>
                                  {rfi.response && (
                                    <div className="mt-2 pt-2 border-t border-rose-500/20 text-[10px] text-emerald-300">
                                      <span className="font-bold">Respuesta Técnica:</span> {rfi.response}
                                    </div>
                                  )}
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Bottom Notice */}
                <div className="mt-6 pt-3 border-t border-slate-800 text-[10.5px] text-slate-400 flex items-center gap-2">
                  <ShieldCheck size={14} className="text-emerald-400 shrink-0" />
                  <span>Plano verificado por Interventoría Técnica Integral.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================== */}
      {/* MODAL: SUBIR / REGISTRAR NUEVO PLANO                 */}
      {/* ==================================================== */}
      {isUploadModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-[#0d1527] border border-slate-800 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 shadow-2xl">
            <div className="flex justify-between items-center border-b border-slate-800 pb-3 mb-5">
              <div className="flex items-center gap-2.5">
                <span className="p-2 rounded-xl bg-blue-500/10 text-blue-400">
                  <Upload size={18} />
                </span>
                <div>
                  <h3 className="text-base font-bold text-white">Registrar Nuevo Plano en la Biblioteca</h3>
                  <p className="text-xs text-slate-400">Incorpora planos técnicos de Edificio Montaña a la planoteca digital.</p>
                </div>
              </div>
              <button 
                onClick={() => setIsUploadModalOpen(false)}
                className="text-slate-400 hover:text-white"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleCreateBlueprint} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Código del Plano *</label>
                  <input
                    type="text"
                    required
                    placeholder="ej. EST-P03 o ARQ-COR-02"
                    value={newBlueprintForm.code}
                    onChange={(e) => setNewBlueprintForm({ ...newBlueprintForm, code: e.target.value })}
                    className="w-full bg-[#111a2f] border border-slate-700 rounded-xl px-3 py-2 text-xs text-white uppercase focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Disciplina *</label>
                  <select
                    value={newBlueprintForm.discipline}
                    onChange={(e) => setNewBlueprintForm({ ...newBlueprintForm, discipline: e.target.value as BlueprintDiscipline })}
                    className="w-full bg-[#111a2f] border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500 cursor-pointer"
                  >
                    <option value="ESTRUCTURAL">Estructural (EST)</option>
                    <option value="ARQUITECTONICO">Arquitectónico (ARQ)</option>
                    <option value="GEOTECNIA">Geotecnia (GEO)</option>
                    <option value="HIDROSANITARIO">Hidrosanitario (HID)</option>
                    <option value="ELECTRICO">Eléctrico (ELE)</option>
                    <option value="MECANICO">Mecánico / HVAC</option>
                    <option value="BIM_5D">Coordinación BIM 5D</option>
                    <option value="SST">Seguridad / SST</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Título del Plano *</label>
                <input
                  type="text"
                  required
                  placeholder="ej. Planta Estructural Nivel 03 y Despiece de Vigas Aéreas"
                  value={newBlueprintForm.title}
                  onChange={(e) => setNewBlueprintForm({ ...newBlueprintForm, title: e.target.value })}
                  className="w-full bg-[#111a2f] border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Escala</label>
                  <input
                    type="text"
                    placeholder="ej. 1:50"
                    value={newBlueprintForm.scale}
                    onChange={(e) => setNewBlueprintForm({ ...newBlueprintForm, scale: e.target.value })}
                    className="w-full bg-[#111a2f] border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Revisión</label>
                  <input
                    type="text"
                    placeholder="ej. Rev. C"
                    value={newBlueprintForm.currentRevision}
                    onChange={(e) => setNewBlueprintForm({ ...newBlueprintForm, currentRevision: e.target.value })}
                    className="w-full bg-[#111a2f] border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Estado de Aprobación</label>
                  <select
                    value={newBlueprintForm.status}
                    onChange={(e) => setNewBlueprintForm({ ...newBlueprintForm, status: e.target.value as BlueprintStatus })}
                    className="w-full bg-[#111a2f] border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500 cursor-pointer"
                  >
                    <option value="APROBADO_OBRA">Vigente (Aprobado para Obra - APO)</option>
                    <option value="EN_REVISION">En Trámite de Revisión</option>
                    <option value="PRELIMINAR">Preliminar</option>
                    <option value="OBSOLETO">Obsoleto</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Niveles Vinculados</label>
                  <input
                    type="text"
                    placeholder="ej. N01, N02, N03"
                    value={newBlueprintForm.levelsStr}
                    onChange={(e) => setNewBlueprintForm({ ...newBlueprintForm, levelsStr: e.target.value })}
                    className="w-full bg-[#111a2f] border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Sectores / Frentes</label>
                  <input
                    type="text"
                    placeholder="ej. S01, S02 o F01"
                    value={newBlueprintForm.sectorsStr}
                    onChange={(e) => setNewBlueprintForm({ ...newBlueprintForm, sectorsStr: e.target.value })}
                    className="w-full bg-[#111a2f] border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Firma Diseñadora / Consultor</label>
                <input
                  type="text"
                  placeholder="ej. Ingeniería Estructural & Sísmica S.A.S."
                  value={newBlueprintForm.designerCompany}
                  onChange={(e) => setNewBlueprintForm({ ...newBlueprintForm, designerCompany: e.target.value })}
                  className="w-full bg-[#111a2f] border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Descripción y Notas Técnicas</label>
                <textarea
                  rows={3}
                  placeholder="Detalles sobre encofrados, recubrimientos, especificación de concretos o juntas..."
                  value={newBlueprintForm.description}
                  onChange={(e) => setNewBlueprintForm({ ...newBlueprintForm, description: e.target.value })}
                  className="w-full bg-[#111a2f] border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500 resize-none"
                />
              </div>

              {/* File upload drag drop zone */}
              <div className="border-2 border-dashed border-slate-700 hover:border-blue-500 rounded-xl p-4 text-center cursor-pointer transition bg-[#090e1c]">
                <Upload size={24} className="mx-auto text-slate-400 mb-2" />
                <span className="text-xs font-semibold text-slate-200 block">Subir Archivo de Plano (PDF, DWG o Imagen)</span>
                <span className="text-[10px] text-slate-400 block mt-0.5">Formatos compatibles: .pdf, .dwg, .png, .jpg (hasta 100 MB)</span>
                <input
                  type="file"
                  accept="image/*,.pdf"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      setNewBlueprintForm(prev => ({ ...prev, planoFuente: file.name }));
                      if (file.type.startsWith('image/')) {
                        const reader = new FileReader();
                        reader.onload = () => setUploadedImagePreview(reader.result as string);
                        reader.readAsDataURL(file);
                      }
                    }
                  }}
                  className="mt-2 text-xs text-slate-400"
                />
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsUploadModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300 transition"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-bold text-white transition shadow-lg shadow-blue-600/20"
                >
                  Guardar en Planoteca
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================================================== */}
      {/* MODAL: CREAR CONSULTA TÉCNICA RFI EN PLANO           */}
      {/* ==================================================== */}
      {isNewRFIModalOpen && activeViewerBlueprint && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-[#0d1527] border border-slate-800 rounded-2xl w-full max-w-lg p-6 shadow-2xl">
            <div className="flex justify-between items-center border-b border-slate-800 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <span className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-400">
                  <MessageSquare size={16} />
                </span>
                <h3 className="text-sm font-bold text-white">
                  Crear Consulta Técnica de Obra (RFI)
                </h3>
              </div>
              <button onClick={() => setIsNewRFIModalOpen(false)} className="text-slate-400 hover:text-white">
                <X size={16} />
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div className="bg-[#111a2f] border border-slate-800 rounded-xl p-3">
                <span className="text-[10px] text-slate-400 block font-mono">Plano de Referencia:</span>
                <span className="font-bold text-blue-400 font-mono text-sm">{activeViewerBlueprint.code}</span>
                <span className="text-slate-300 block text-xs mt-0.5">{activeViewerBlueprint.title}</span>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Localización Específica (Ejes / Sector)</label>
                <input
                  type="text"
                  placeholder="ej. Eje B entre 2 y 3 (Sector S01)"
                  value={rfiLocation}
                  onChange={(e) => setRfiLocation(e.target.value)}
                  className="w-full bg-[#111a2f] border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Consulta Técnica para el Diseñador / Calculista *</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Describe la duda de interferencia, refuerzo o ajuste constructivo requerido en obra..."
                  value={rfiQuestion}
                  onChange={(e) => setRfiQuestion(e.target.value)}
                  className="w-full bg-[#111a2f] border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500 resize-none"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsNewRFIModalOpen(false)}
                  className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300 transition"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  onClick={handleAddRFI}
                  className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-xs font-bold text-white transition shadow-lg"
                >
                  Registrar RFI
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
