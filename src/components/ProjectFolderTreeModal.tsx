import React, { useState, useMemo } from 'react';
import {
  Folder,
  FolderOpen,
  FileText,
  Upload,
  Download,
  Trash2,
  ExternalLink,
  Search,
  Plus,
  X,
  Building2,
  ChevronRight,
  ChevronDown,
  CheckCircle2,
  FileSpreadsheet,
  FileCode,
  HardDrive,
  Sparkles,
  Layers,
  ArrowRight,
  FileCheck2,
  File
} from 'lucide-react';
import { useSharedData } from '../context/SharedDataContext';
import { OFFICIAL_MODULES_TREE, SONORA_MONTANA_PILOT_FILES } from '../data/moduleTreeData';
import { ModuleNode, SubmoduleNode, StoredProjectFile } from '../types/moduleTree';

interface ProjectFolderTreeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateToSubmodule?: (submoduleId: string) => void;
}

export const ProjectFolderTreeModal: React.FC<ProjectFolderTreeModalProps> = ({
  isOpen,
  onClose,
  onNavigateToSubmodule
}) => {
  const { activeProject, currentUser } = useSharedData();

  // Search filter
  const [searchQuery, setSearchQuery] = useState('');
  // Expanded modules in folder tree
  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>({
    '01': true,
    '02': false,
    '03': false,
    '04': false,
    '05': false
  });

  // Selected folder for detail panel
  const [selectedSubmoduleCode, setSelectedSubmoduleCode] = useState<string>('1.1');

  // Local storage for files in current project
  const [storedFiles, setStoredFiles] = useState<StoredProjectFile[]>(() => {
    try {
      const saved = localStorage.getItem(`project_folder_files_${activeProject.id}`);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // fallback
    }
    // If Sonora Montana, return pilot files
    if (activeProject.id === 'sonora-montana') {
      return SONORA_MONTANA_PILOT_FILES;
    }
    return [];
  });

  // Save files on update
  const saveFiles = (files: StoredProjectFile[]) => {
    setStoredFiles(files);
    try {
      localStorage.setItem(`project_folder_files_${activeProject.id}`, JSON.stringify(files));
    } catch (e) {
      console.warn('Could not save files in localStorage', e);
    }
  };

  // Toggle Module Folder
  const toggleModule = (code: string) => {
    setExpandedModules((prev) => ({
      ...prev,
      [code]: !prev[code]
    }));
  };

  // Find active submodule object
  const activeSubmodule = useMemo(() => {
    for (const mod of OFFICIAL_MODULES_TREE) {
      const found = mod.submodules.find((s) => s.code === selectedSubmoduleCode);
      if (found) return { submodule: found, parentModule: mod };
    }
    return {
      submodule: OFFICIAL_MODULES_TREE[0].submodules[0],
      parentModule: OFFICIAL_MODULES_TREE[0]
    };
  }, [selectedSubmoduleCode]);

  // Files belonging to selected submodule
  const currentSubmoduleFiles = useMemo(() => {
    return storedFiles.filter((f) => f.submoduleCode === selectedSubmoduleCode);
  }, [storedFiles, selectedSubmoduleCode]);

  // Handle uploading file to current submodule folder
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const sizeFormatted = file.size > 1024 * 1024
      ? `${(file.size / (1024 * 1024)).toFixed(1)} MB`
      : `${Math.round(file.size / 1024)} KB`;

    const ext = file.name.split('.').pop()?.toLowerCase() || 'other';

    const newStoredFile: StoredProjectFile = {
      id: `file-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      projectId: activeProject.id,
      moduleCode: activeSubmodule.parentModule.code,
      submoduleCode: activeSubmodule.submodule.code,
      folderPath: activeSubmodule.submodule.folderPath,
      name: file.name,
      size: sizeFormatted,
      type: ext,
      uploadDate: new Date().toISOString().split('T')[0],
      uploadedBy: currentUser.name,
      notes: `Archivo guardado en carpeta ${activeSubmodule.submodule.code} (${activeSubmodule.submodule.title})`
    };

    const updated = [newStoredFile, ...storedFiles];
    saveFiles(updated);
    e.target.value = '';
  };

  const handleDeleteFile = (fileId: string) => {
    if (window.confirm('¿Eliminar este archivo de la carpeta del proyecto?')) {
      const updated = storedFiles.filter((f) => f.id !== fileId);
      saveFiles(updated);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-slate-750 rounded-2xl w-full max-w-6xl h-[88vh] flex flex-col shadow-2xl overflow-hidden relative">
        
        {/* Modal Top Header */}
        <div className="px-5 py-4 border-b border-slate-750 bg-slate-850 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
              <HardDrive className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-black text-white">
                  Estructura de Base de Datos y Carpetas de Proyecto
                </h3>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-blue-900/60 text-blue-300 border border-blue-700/50">
                  {activeProject.name} ({activeProject.code})
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Estructura estandarizada de 5 Módulos y 25 Submódulos para archivos, presentaciones y bases de datos.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="relative hidden md:block">
              <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar submódulo o archivo..."
                className="bg-slate-900 border border-slate-700 rounded-lg pl-8 pr-3 py-1.5 text-xs text-white focus:outline-hidden focus:border-blue-500 w-56"
              />
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-750 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body: Left Tree & Right Folder Detail */}
        <div className="flex-1 min-h-0 flex flex-col md:flex-row overflow-hidden">
          
          {/* Left Column: Explorer Directory Tree */}
          <div className="w-full md:w-80 border-r border-slate-750 bg-slate-900/90 overflow-y-auto p-3 shrink-0 select-none">
            <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-2 py-1 mb-1 flex items-center justify-between">
              <span>Carpetas del Proyecto</span>
              <span className="text-[10px] text-blue-400 font-mono">5 Módulos · 25 Submódulos</span>
            </div>

            <div className="space-y-1">
              {OFFICIAL_MODULES_TREE.map((mod) => {
                const isExpanded = expandedModules[mod.code] ?? false;
                const fileCountInMod = storedFiles.filter((f) => f.moduleCode === mod.code).length;

                return (
                  <div key={mod.code} className="rounded-xl overflow-hidden border border-slate-800/80 bg-slate-850/40 mb-1.5">
                    {/* Module Folder Header */}
                    <button
                      onClick={() => toggleModule(mod.code)}
                      className="w-full px-2.5 py-2 flex items-center justify-between text-left hover:bg-slate-800/70 transition-colors cursor-pointer group"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        {isExpanded ? (
                          <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        ) : (
                          <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        )}
                        <Folder className={`w-4 h-4 text-${mod.color}-400 shrink-0`} />
                        <span className="text-xs font-bold text-slate-200 group-hover:text-white truncate">
                          {mod.title}
                        </span>
                      </div>
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 shrink-0 ml-1">
                        {fileCountInMod}
                      </span>
                    </button>

                    {/* Submodules List */}
                    {isExpanded && (
                      <div className="pl-4 pr-1 py-1 space-y-0.5 border-t border-slate-800/60 bg-slate-900/60">
                        {mod.submodules.map((sub) => {
                          const isSelected = selectedSubmoduleCode === sub.code;
                          const subFileCount = storedFiles.filter((f) => f.submoduleCode === sub.code).length;

                          return (
                            <button
                              key={sub.code}
                              onClick={() => setSelectedSubmoduleCode(sub.code)}
                              className={`w-full px-2 py-1.5 rounded-lg flex items-center justify-between text-left transition-all cursor-pointer ${
                                isSelected
                                  ? 'bg-blue-600 text-white shadow-xs font-bold'
                                  : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                              }`}
                            >
                              <div className="flex items-center gap-2 min-w-0">
                                <span className={`text-[10px] font-mono px-1 rounded ${
                                  isSelected ? 'bg-blue-800 text-blue-100' : 'bg-slate-800 text-slate-400'
                                }`}>
                                  {sub.code}
                                </span>
                                <span className="text-xs truncate">
                                  {sub.title}
                                </span>
                              </div>
                              {subFileCount > 0 && (
                                <span className={`text-[9px] font-bold px-1.5 py-0.2 rounded-full ${
                                  isSelected ? 'bg-blue-800 text-white' : 'bg-slate-800 text-slate-400'
                                }`}>
                                  {subFileCount}
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Selected Submodule Folder Content & File Explorer */}
          <div className="flex-1 min-h-0 flex flex-col bg-slate-900 p-4 sm:p-6 overflow-y-auto">
            
            {/* Folder Header */}
            <div className="bg-slate-850 border border-slate-750 rounded-xl p-4 sm:p-5 mb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
              <div>
                <div className="flex items-center gap-2 text-[11px] font-mono text-slate-400 mb-1">
                  <span>{activeSubmodule.parentModule.title}</span>
                  <span>/</span>
                  <span className="text-blue-400 font-bold">{activeSubmodule.submodule.code}</span>
                </div>
                <h4 className="text-lg font-black text-white flex items-center gap-2">
                  <FolderOpen className="w-5 h-5 text-blue-400" />
                  <span>{activeSubmodule.submodule.title}</span>
                </h4>
                <p className="text-xs text-slate-400 mt-1">
                  {activeSubmodule.submodule.description}
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-[10px] font-mono bg-slate-800 text-slate-300 px-2 py-0.5 rounded border border-slate-700">
                    Ruta: {activeSubmodule.submodule.folderPath}
                  </span>
                </div>
              </div>

              {/* Action Buttons for this Submodule */}
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {/* File Upload Input */}
                <label className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-all shadow-md cursor-pointer hover:shadow-blue-500/25">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Subir Archivo a {activeSubmodule.submodule.code}</span>
                  <input
                    type="file"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>

                {/* If submodule has interactive app (like 1.1 or 1.3), allow opening directly */}
                {activeSubmodule.submodule.hasInteractiveApp && onNavigateToSubmodule && (
                  <button
                    onClick={() => {
                      onNavigateToSubmodule(activeSubmodule.submodule.id);
                      onClose();
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-750 text-slate-200 hover:text-white border border-slate-700 text-xs font-bold transition-colors cursor-pointer"
                  >
                    <span>Abrir Submódulo Interactivo</span>
                    <ArrowRight className="w-3.5 h-3.5 text-blue-400" />
                  </button>
                )}
              </div>
            </div>

            {/* Files in Current Folder */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-bold text-slate-400 px-1">
                <span>Archivos Almacenados en esta Carpeta ({currentSubmoduleFiles.length})</span>
                <span className="text-[11px] text-slate-500">Formatos aceptados: {activeSubmodule.submodule.acceptedFileTypes.join(', ')}</span>
              </div>

              {currentSubmoduleFiles.length === 0 ? (
                <div className="border border-dashed border-slate-800 rounded-xl p-8 text-center bg-slate-850/40">
                  <File className="w-8 h-8 text-slate-600 mx-auto mb-2" />
                  <p className="text-xs font-semibold text-slate-400">
                    No hay archivos guardados en esta carpeta todavía.
                  </p>
                  <p className="text-[11px] text-slate-500 mt-1">
                    Usa el botón "Subir Archivo a {activeSubmodule.submodule.code}" para agregar presentaciones, planos o documentos.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-2.5">
                  {currentSubmoduleFiles.map((file) => (
                    <div
                      key={file.id}
                      className="bg-slate-850 border border-slate-750 hover:border-slate-700 rounded-xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors shadow-xs"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-10 h-10 rounded-lg bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 shrink-0 font-bold uppercase text-xs">
                          {file.type.slice(0, 4)}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-black text-white truncate">
                              {file.name}
                            </span>
                            {file.isDefaultPilotFile && (
                              <span className="text-[9px] font-bold bg-emerald-950 text-emerald-300 border border-emerald-800 px-1.5 py-0.2 rounded shrink-0">
                                Oficial Piloto
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-slate-400 truncate mt-0.5">
                            {file.notes || `Subido por ${file.uploadedBy}`} · {file.uploadDate} · {file.size}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {file.dataUrl ? (
                          <a
                            href={file.dataUrl}
                            download={file.name}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-all cursor-pointer shadow-2xs"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>Descargar</span>
                          </a>
                        ) : (
                          <button
                            onClick={() => alert(`Archivo ${file.name} registrado en la estructura de ${activeProject.name}`)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-750 text-slate-200 text-xs font-semibold transition-colors cursor-pointer border border-slate-700"
                          >
                            <FileCheck2 className="w-3.5 h-3.5 text-blue-400" />
                            <span>Registrado</span>
                          </button>
                        )}

                        {!file.isDefaultPilotFile && (
                          <button
                            onClick={() => handleDeleteFile(file.id)}
                            className="p-1.5 rounded-lg bg-slate-800 hover:bg-red-950/60 text-slate-400 hover:text-red-400 border border-slate-700 hover:border-red-600/50 transition-colors cursor-pointer"
                            title="Eliminar archivo"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>

        </div>

        {/* Modal Footer */}
        <div className="px-5 py-3 border-t border-slate-750 bg-slate-850 flex items-center justify-between text-xs text-slate-400 shrink-0">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span>Estructura de Base de Datos y Carpetas Operativa · Sincronizada con {activeProject.name}</span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-750 text-white font-bold transition-colors cursor-pointer border border-slate-700 text-xs"
          >
            Cerrar Explorador
          </button>
        </div>

      </div>
    </div>
  );
};
