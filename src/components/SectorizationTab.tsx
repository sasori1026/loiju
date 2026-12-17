/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { 
  ChevronRight, 
  ChevronDown, 
  Box, 
  Layers, 
  MapPin, 
  Users, 
  ClipboardCheck, 
  Activity, 
  Calculator, 
  Clock, 
  ShieldAlert, 
  Camera, 
  Database,
  Search,
  Filter,
  FileDown,
  FolderGit2
} from 'lucide-react';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { SectorizationNode } from '../types';
import { SECTORIZATION_DATA } from '../data/sectorizationData';

interface SectorizationTabProps {
  onNavigateToTab?: (tab: any) => void;
}

export default function SectorizationTab({ onNavigateToTab }: SectorizationTabProps) {
  const [expandedNodes, setExpandedNodes] = useState<Set<string>>(new Set(['AMB-SUB', 'AMB-SUP']));
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const handleDownloadPDF = () => {
    const doc = new jsPDF();
    const tableData: any[] = [];

    // Flatten hierarchy for PDF table
    const flatten = (nodes: SectorizationNode[], path: string[] = []) => {
      nodes.forEach(node => {
        const currentPath = [...path, node.name];
        if (node.type === 'elemento') {
          const code = node.metadata?.ambito === 'Subestructura' 
            ? `MON-C-${node.metadata.frente}-${node.code}`
            : `MON-${node.metadata?.nivel}-${node.metadata?.sector}-${node.code}`;
          
          tableData.push([
            node.metadata?.ambito || '',
            node.metadata?.nivel || '',
            node.metadata?.sector || node.metadata?.frente || '',
            node.name,
            code,
            node.metadata?.responsable || ''
          ]);
        }
        if (node.children) {
          flatten(node.children, currentPath);
        }
      });
    };

    flatten(SECTORIZATION_DATA);

    doc.setFontSize(16);
    doc.text('Matriz de Sectorización - Edificio Montaña', 14, 15);
    doc.setFontSize(10);
    doc.text(`Fecha de exportación: ${new Date().toLocaleDateString()}`, 14, 22);

    autoTable(doc, {
      startY: 30,
      head: [['Ámbito', 'Nivel', 'Sector/Frente', 'Elemento', 'Código Maestro', 'Responsable']],
      body: tableData,
      theme: 'striped',
      headStyles: { fillColor: [59, 130, 246] },
      styles: { fontSize: 8 },
    });

    doc.save('sectorizacion_montana.pdf');
  };

  const toggleNode = (id: string) => {
    const newSet = new Set(expandedNodes);
    if (newSet.has(id)) {
      newSet.delete(id);
    } else {
      newSet.add(id);
    }
    setExpandedNodes(newSet);
  };

  const findNode = (nodes: SectorizationNode[], id: string): SectorizationNode | null => {
    for (const node of nodes) {
      if (node.id === id) return node;
      if (node.children) {
        const found = findNode(node.children, id);
        if (found) return found;
      }
    }
    return null;
  };

  const selectedNode = selectedNodeId ? findNode(SECTORIZATION_DATA, selectedNodeId) : null;

  const renderTree = (nodes: SectorizationNode[], level = 0) => {
    return nodes.map(node => {
      const isExpanded = expandedNodes.has(node.id);
      const isSelected = selectedNodeId === node.id;
      const hasChildren = node.children && node.children.length > 0;

      // Simple search filter
      if (searchTerm && !node.name.toLowerCase().includes(searchTerm.toLowerCase()) && !node.code.toLowerCase().includes(searchTerm.toLowerCase())) {
        if (!hasChildren) return null;
        const filteredChildren = node.children?.filter(c => c.name.toLowerCase().includes(searchTerm.toLowerCase()) || c.code.toLowerCase().includes(searchTerm.toLowerCase()));
        if (!filteredChildren || filteredChildren.length === 0) return null;
      }

      return (
        <div key={node.id} className="flex flex-col">
          <div 
            onClick={() => {
              if (hasChildren) toggleNode(node.id);
              setSelectedNodeId(node.id);
            }}
            className={`flex items-center gap-2 p-2 rounded-lg cursor-pointer transition-colors ${isSelected ? 'bg-indigo-500/20 text-indigo-300' : 'hover:bg-slate-800/50 text-slate-400'}`}
            style={{ paddingLeft: `${level * 16 + 8}px` }}
          >
            {hasChildren ? (
              isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />
            ) : (
              <div className="w-[14px]" />
            )}
            
            {node.type === 'ambito' && <Layers size={14} className="text-blue-400" />}
            {node.type === 'nivel' && <MapPin size={14} className="text-green-400" />}
            {node.type === 'sector' && <Box size={14} className="text-amber-400" />}
            {node.type === 'frente' && <Activity size={14} className="text-purple-400" />}
            {node.type === 'elemento' && <Database size={14} className="text-rose-400" />}
            
            <span className="text-xs font-medium font-mono">{node.code}</span>
            <span className="text-xs truncate">{node.name}</span>
          </div>
          
          {hasChildren && isExpanded && (
            <div className="flex flex-col">
              {renderTree(node.children!, level + 1)}
            </div>
          )}
        </div>
      );
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full min-h-[600px]">
      {/* Left: Graphical Tree */}
      <div className="lg:col-span-4 bg-[#0d1527] border border-[#1e293b] rounded-xl flex flex-col overflow-hidden">
        <div className="p-4 border-b border-[#1e293b] flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Layers size={16} className="text-indigo-400" />
              Estructura de Sectorización
            </h3>
            <button 
              onClick={handleDownloadPDF}
              className="p-1.5 rounded-lg bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 hover:bg-indigo-500/20 hover:text-indigo-300 transition-all flex items-center gap-1.5 text-[10px] font-bold"
              title="Descargar Matriz Completa en PDF"
            >
              <FileDown size={14} />
              PDF
            </button>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={14} />
            <input 
              type="text" 
              placeholder="Buscar ámbito, nivel, sector..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#111827] border border-slate-800 rounded-lg py-2 pl-9 pr-4 text-xs text-white focus:outline-none focus:border-indigo-500/50 transition-colors"
            />
          </div>
        </div>
        
        <div className="flex-grow overflow-y-auto p-2 scrollbar-thin">
          {renderTree(SECTORIZATION_DATA)}
        </div>
      </div>

      {/* Right: Matrix & Details */}
      <div className="lg:col-span-8 flex flex-col gap-6">
        {selectedNode ? (
          <>
            {/* Header / ID Code */}
            <div className="bg-[#0d1527] border border-[#1e293b] rounded-xl p-5">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-xl border ${
                    selectedNode.type === 'ambito' ? 'bg-blue-500/10 border-blue-500/20 text-blue-400' :
                    selectedNode.type === 'nivel' ? 'bg-green-500/10 border-green-500/20 text-green-400' :
                    selectedNode.type === 'sector' ? 'bg-amber-500/10 border-amber-500/20 text-amber-400' :
                    selectedNode.type === 'frente' ? 'bg-purple-500/10 border-purple-500/20 text-purple-400' :
                    'bg-rose-500/10 border-rose-500/20 text-rose-400'
                  }`}>
                    <Box size={24} />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-white tracking-tight">{selectedNode.name}</h2>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-[10px] bg-indigo-500/10 text-indigo-400 px-2 py-0.5 rounded font-mono font-bold">
                        {selectedNode.type.toUpperCase()}
                      </span>
                      <span className="text-xs text-slate-500 font-mono">
                        CÓDIGO: {selectedNode.code}
                      </span>
                    </div>
                  </div>
                </div>
                
                {selectedNode.metadata && (
                  <div className="flex items-center gap-3">
                    <div className="bg-[#111827] border border-slate-800 rounded-lg px-4 py-2 text-right">
                      <span className="block text-[10px] text-slate-500 font-medium uppercase">Estado</span>
                      <span className="text-xs font-bold text-[#10b981]">{selectedNode.metadata.estado}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Matrix Data Grid */}
            {selectedNode.metadata && (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                <div className="bg-[#0d1527] border border-[#1e293b] rounded-xl p-4 flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-slate-800 text-slate-400"><MapPin size={18} /></div>
                  <div>
                    <span className="block text-[10px] text-slate-500 font-medium uppercase">Ámbito / Proyecto</span>
                    <span className="text-sm font-semibold text-white">{selectedNode.metadata.ambito} - {selectedNode.metadata.proyecto}</span>
                  </div>
                </div>
                <div className="bg-[#0d1527] border border-[#1e293b] rounded-xl p-4 flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-slate-800 text-slate-400"><Layers size={18} /></div>
                  <div>
                    <span className="block text-[10px] text-slate-500 font-medium uppercase">Nivel / Sector</span>
                    <span className="text-sm font-semibold text-white">{selectedNode.metadata.nivel} {selectedNode.metadata.sector ? `/ ${selectedNode.metadata.sector}` : selectedNode.metadata.frente ? `/ ${selectedNode.metadata.frente}` : ''}</span>
                  </div>
                </div>
                <div className="bg-[#0d1527] border border-[#1e293b] rounded-xl p-4 flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-slate-800 text-slate-400"><Users size={18} /></div>
                  <div>
                    <span className="block text-[10px] text-slate-500 font-medium uppercase">Responsable</span>
                    <span className="text-sm font-semibold text-white">{selectedNode.metadata.responsable}</span>
                  </div>
                </div>
              </div>
            )}

            {/* Connections Grid (The Core Requirement) */}
            <div className="bg-[#0d1527] border border-[#1e293b] rounded-xl p-5">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-b border-[#1e293b] pb-2">
                Módulos de Control Conectados
              </h3>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div 
                  onClick={() => onNavigateToTab?.('quantities')}
                  className="bg-[#111827] border border-slate-800 rounded-xl p-4 hover:border-indigo-500/50 transition-colors cursor-pointer group"
                >
                  <Calculator className="text-indigo-400 mb-2 group-hover:scale-110 transition-transform" size={20} />
                  <span className="block text-xs font-bold text-white">Cantidades</span>
                  <span className="text-[10px] text-slate-500">Métrica geométrica</span>
                </div>
                <div className="bg-[#111827] border border-slate-800 rounded-xl p-4 hover:border-indigo-500/50 transition-colors cursor-pointer group">
                  <Activity className="text-emerald-400 mb-2 group-hover:scale-110 transition-transform" size={20} />
                  <span className="block text-xs font-bold text-white">Actividades</span>
                  <span className="text-[10px] text-slate-500">Secuencia EDT</span>
                </div>
                <div className="bg-[#111827] border border-slate-800 rounded-xl p-4 hover:border-indigo-500/50 transition-colors cursor-pointer group">
                  <Calculator className="text-amber-400 mb-2 group-hover:scale-110 transition-transform" size={20} />
                  <span className="block text-xs font-bold text-white">APU</span>
                  <span className="text-[10px] text-slate-500">Análisis unitario</span>
                </div>
                <div className="bg-[#111827] border border-slate-800 rounded-xl p-4 hover:border-indigo-500/50 transition-colors cursor-pointer group">
                  <Clock className="text-blue-400 mb-2 group-hover:scale-110 transition-transform" size={20} />
                  <span className="block text-xs font-bold text-white">Cronograma</span>
                  <span className="text-[10px] text-slate-500">CPM & Lean</span>
                </div>
                <div className="bg-[#111827] border border-slate-800 rounded-xl p-4 hover:border-indigo-500/50 transition-colors cursor-pointer group">
                  <ClipboardCheck className="text-green-400 mb-2 group-hover:scale-110 transition-transform" size={20} />
                  <span className="block text-xs font-bold text-white">Calidad</span>
                  <span className="text-[10px] text-slate-500">Protocolos ITP</span>
                </div>
                <div className="bg-[#111827] border border-slate-800 rounded-xl p-4 hover:border-indigo-500/50 transition-colors cursor-pointer group">
                  <ShieldAlert className="text-rose-400 mb-2 group-hover:scale-110 transition-transform" size={20} />
                  <span className="block text-xs font-bold text-white">SST</span>
                  <span className="text-[10px] text-slate-500">Riesgos & Permisos</span>
                </div>
                <div className="bg-[#111827] border border-slate-800 rounded-xl p-4 hover:border-indigo-500/50 transition-colors cursor-pointer group">
                  <Camera className="text-sky-400 mb-2 group-hover:scale-110 transition-transform" size={20} />
                  <span className="block text-xs font-bold text-white">Evidencias</span>
                  <span className="text-[10px] text-slate-500">Registro fotográfico</span>
                </div>
                <div className="bg-[#111827] border border-slate-800 rounded-xl p-4 hover:border-indigo-500/50 transition-colors cursor-pointer group">
                  <Box className="text-purple-400 mb-2 group-hover:scale-110 transition-transform" size={20} />
                  <span className="block text-xs font-bold text-white">BIM 5D</span>
                  <span className="text-[10px] text-slate-500">Visualización & Costo</span>
                </div>
                <div 
                  onClick={() => onNavigateToTab?.('blueprints')}
                  className="bg-[#111827] border border-blue-500/30 rounded-xl p-4 hover:border-blue-500 transition-colors cursor-pointer group"
                >
                  <FolderGit2 className="text-blue-400 mb-2 group-hover:scale-110 transition-transform" size={20} />
                  <span className="block text-xs font-bold text-white">Planoteca</span>
                  <span className="text-[10px] text-slate-500">Biblioteca de Planos</span>
                </div>
              </div>
            </div>

            {/* Element Table Representation */}
            {selectedNode.type === 'elemento' && (
              <div className="bg-[#0d1527] border border-[#1e293b] rounded-xl overflow-hidden">
                <div className="p-4 border-b border-[#1e293b] bg-slate-800/20">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Trazabilidad de Registro Maestro</h4>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-[#111827] border-b border-[#1e293b]">
                        <th className="px-4 py-3 text-[10px] font-bold text-slate-500 uppercase">Campo</th>
                        <th className="px-4 py-3 text-[10px] font-bold text-slate-500 uppercase">Valor</th>
                      </tr>
                    </thead>
                    <tbody className="text-xs">
                      <tr className="border-b border-slate-800/50">
                        <td className="px-4 py-2 font-medium text-slate-400">ID Maestro</td>
                        <td className="px-4 py-2 text-white font-mono">{selectedNode.id}</td>
                      </tr>
                      <tr className="border-b border-slate-800/50">
                        <td className="px-4 py-2 font-medium text-slate-400">Código Sector</td>
                        <td className="px-4 py-2 text-white font-mono">
                          {selectedNode.metadata?.ambito === 'Subestructura' 
                            ? `MON-C-${selectedNode.metadata.frente}-${selectedNode.code}`
                            : `MON-${selectedNode.metadata?.nivel}-${selectedNode.metadata?.sector}-${selectedNode.code}`}
                        </td>
                      </tr>
                      <tr className="border-b border-slate-800/50">
                        <td className="px-4 py-2 font-medium text-slate-400">Ámbito</td>
                        <td className="px-4 py-2 text-white">{selectedNode.metadata?.ambito}</td>
                      </tr>
                      <tr className="border-b border-slate-800/50">
                        <td className="px-4 py-2 font-medium text-slate-400">Nivel</td>
                        <td className="px-4 py-2 text-white">{selectedNode.metadata?.nivel}</td>
                      </tr>
                      <tr className="border-b border-slate-800/50">
                        <td className="px-4 py-2 font-medium text-slate-400">Sector / Frente</td>
                        <td className="px-4 py-2 text-white">{selectedNode.metadata?.sector || selectedNode.metadata?.frente}</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-2 font-medium text-slate-400">Responsable</td>
                        <td className="px-4 py-2 text-white">{selectedNode.metadata?.responsable}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="bg-[#0d1527] border border-[#1e293b] rounded-xl p-12 flex flex-col items-center justify-center text-center">
            <div className="w-20 h-20 rounded-full bg-slate-800/50 flex items-center justify-center mb-6">
              <Compass size={40} className="text-slate-600" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Seleccione un elemento del árbol</h3>
            <p className="text-slate-500 text-sm max-w-md">
              Navegue a través de la jerarquía Ámbito → Nivel → Sector/Frente → Elemento para visualizar la matriz de trazabilidad y sus conexiones operativas.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

function Compass({ size, className }: { size: number, className: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <circle cx="12" cy="12" r="10" />
      <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
    </svg>
  );
}
