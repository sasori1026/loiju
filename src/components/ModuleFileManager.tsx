import React, { useState, useRef } from 'react';
import { useSharedData } from '../context/SharedDataContext';
import { ProjectFile, FileCategory, FileType } from '../types/projects';
import { 
  FileText, 
  Image as ImageIcon, 
  FileSpreadsheet, 
  Eye, 
  Download, 
  ExternalLink, 
  Plus, 
  Printer, 
  Trash2, 
  Upload, 
  Link2, 
  Sparkles,
  Layers,
  FileCheck2,
  Calendar,
  User,
  CheckCircle2,
  Filter
} from 'lucide-react';

interface ModuleFileManagerProps {
  moduleKey: string;
  moduleTitle: string;
  moduleDescription?: string;
}

export const ModuleFileManager: React.FC<ModuleFileManagerProps> = ({
  moduleKey,
  moduleTitle,
  moduleDescription,
}) => {
  const { 
    projectFiles, 
    addProjectFile, 
    deleteProjectFile, 
    setPreviewFile,
    currentUser 
  } = useSharedData();

  const [showUploadForm, setShowUploadForm] = useState(false);
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Upload Form State
  const [fileName, setFileName] = useState('');
  const [fileCategory, setFileCategory] = useState<FileCategory>('especificacion');
  const [fileType, setFileType] = useState<FileType>('document');
  const [externalUrl, setExternalUrl] = useState('');
  const [fileDesc, setFileDesc] = useState('');
  const [uploadedBase64, setUploadedBase64] = useState<string>('');
  const [uploadedFileName, setUploadedFileName] = useState<string>('');
  const [uploadedFileSize, setUploadedFileSize] = useState<string>('');

  // Filter files belonging to this module
  const moduleFiles = projectFiles.filter((f) => f.moduleKey === moduleKey);
  const filteredFiles = filterCategory === 'all' 
    ? moduleFiles 
    : moduleFiles.filter((f) => f.category === filterCategory);

  const handleLocalFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadedFileName(file.name);
    const sizeInKb = Math.round(file.size / 1024);
    setUploadedFileSize(sizeInKb > 1024 ? `${(sizeInKb / 1024).toFixed(1)} MB` : `${sizeInKb} KB`);

    if (!fileName) {
      setFileName(file.name.replace(/\.[^/.]+$/, ''));
    }

    if (file.type.startsWith('image/')) {
      setFileType('image');
      setFileCategory('plano');
    } else if (file.type.includes('spreadsheet') || file.type.includes('excel') || file.name.endsWith('.csv') || file.name.endsWith('.xlsx')) {
      setFileType('spreadsheet');
      setFileCategory('presupuesto');
    } else {
      setFileType('document');
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      setUploadedBase64(result);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fileName.trim()) return;

    const newFile: Omit<ProjectFile, 'id' | 'uploadDate'> = {
      name: fileName.trim(),
      moduleKey,
      category: fileCategory,
      type: fileType,
      url: uploadedBase64 || undefined,
      externalLink: externalUrl.trim() || undefined,
      size: uploadedFileSize || (uploadedBase64 ? '1.2 MB' : 'Vínculo Web'),
      author: currentUser.name,
      authorRole: currentUser.role,
      description: fileDesc.trim() || 'Documento adjunto al módulo.',
      printableContent: {
        projectTitle: 'TORRE SONORA MONTAÑA — ETAPA 1',
        documentCode: `DOC-${moduleKey.toUpperCase()}-${Date.now().toString().slice(-4)}`,
        revision: 'Rev. 01 (Cargado en Obra)',
        date: new Date().toLocaleDateString('es-CO', { year: 'numeric', month: 'long', day: 'numeric' }),
        approvedBy: currentUser.name,
        summary: fileDesc.trim() || 'Documento técnico incorporado para control y ejecución.',
        sections: [
          {
            title: 'ESPECIFICACIÓN Y REGISTRO DOCUMENTAL',
            body: fileDesc.trim() || 'Este archivo ha sido cargado en el sistema y se encuentra disponible para consulta, verificación de hipervínculo y vista previa oficial.',
          },
        ],
        notes: 'Verificado por CONSTRUNALMED S.A.S.',
      },
    };

    addProjectFile(newFile);

    // Reset Form
    setShowUploadForm(false);
    setFileName('');
    setExternalUrl('');
    setFileDesc('');
    setUploadedBase64('');
    setUploadedFileName('');
    setUploadedFileSize('');
  };

  return (
    <div className="w-full space-y-6">
      
      {/* Top Action Bar of Module Files */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-800/80 border border-slate-700/80 p-4 rounded-xl">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-sm sm:text-base font-bold text-white flex items-center gap-2">
              <FileCheck2 className="w-4 h-4 text-blue-400" />
              <span>Archivos, Planos & Formatos Vinculados</span>
            </h3>
            <span className="text-xs px-2 py-0.5 rounded-full bg-blue-900/60 text-blue-300 font-mono font-bold">
              {moduleFiles.length}
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            {moduleDescription || 'Documentación con vista previa interactiva tipo impresión, descarga e hipervínculos.'}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* Category Filter */}
          <div className="flex items-center gap-1 bg-slate-900 border border-slate-700 px-2 py-1 rounded-lg text-xs">
            <Filter className="w-3 h-3 text-slate-400" />
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="bg-transparent text-slate-200 focus:outline-none text-[11px] cursor-pointer"
            >
              <option value="all">Todas las categorías</option>
              <option value="plano">Planos</option>
              <option value="especificacion">Especificaciones</option>
              <option value="formato">Formatos de Calidad</option>
              <option value="presupuesto">Presupuestos e Insumos</option>
              <option value="memoria">Memorias</option>
            </select>
          </div>

          {/* Add file button */}
          <button
            onClick={() => setShowUploadForm(!showUploadForm)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-all shadow-xs cursor-pointer shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Subir o Vincular</span>
          </button>
        </div>
      </div>

      {/* Upload or Link File Form Modal / Collapse */}
      {showUploadForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-slate-850 border border-slate-700 rounded-xl p-5 space-y-4 animate-fade-in text-xs"
        >
          <div className="flex items-center justify-between border-b border-slate-700/80 pb-2">
            <h4 className="font-bold text-white text-sm flex items-center gap-2">
              <Upload className="w-4 h-4 text-emerald-400" />
              <span>Subir Archivo de PC o Crear Hipervínculo en la Nube</span>
            </h4>
            <button
              type="button"
              onClick={() => setShowUploadForm(false)}
              className="text-slate-400 hover:text-white"
            >
              Cerrar
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Choose file from PC */}
            <div className="p-3 bg-slate-900 border border-slate-700 rounded-lg space-y-2">
              <label className="font-bold text-slate-200 block">
                1. Seleccionar Archivo de tu Computadora (Opcional)
              </label>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleLocalFileSelect}
                className="hidden"
                accept="image/*,.pdf,.doc,.docx,.xls,.xlsx,.txt"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-full py-2.5 px-3 border border-dashed border-slate-600 hover:border-blue-400 rounded-lg text-slate-300 hover:text-white bg-slate-800/60 hover:bg-slate-800 flex items-center justify-center gap-2 font-medium transition-all cursor-pointer"
              >
                <Upload className="w-4 h-4 text-blue-400" />
                <span>{uploadedFileName ? uploadedFileName : 'Examinar plano, foto o documento en PC...'}</span>
              </button>
              {uploadedFileName && (
                <div className="text-[11px] text-emerald-400 font-medium flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Cargado: {uploadedFileName} ({uploadedFileSize})</span>
                </div>
              )}
            </div>

            {/* External URL / Hyperlink */}
            <div className="p-3 bg-slate-900 border border-slate-700 rounded-lg space-y-2">
              <label className="font-bold text-slate-200 block">
                2. Hipervínculo Externo (Google Drive, BIM 360, OneDrive, etc.)
              </label>
              <div className="relative">
                <Link2 className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
                <input
                  type="url"
                  placeholder="https://drive.google.com/..."
                  value={externalUrl}
                  onChange={(e) => setExternalUrl(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-9 pr-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                />
              </div>
              <span className="text-[10px] text-slate-500 block">
                Permite abrir el archivo directamente en la plataforma externa con un clic.
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2 space-y-1">
              <label className="text-slate-300 font-semibold">Nombre del Documento *</label>
              <input
                type="text"
                required
                placeholder="Ej. Ficha Técnica Concreto / Plano de Armaduras"
                value={fileName}
                onChange={(e) => setFileName(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-slate-300 font-semibold">Categoría</label>
              <select
                value={fileCategory}
                onChange={(e) => setFileCategory(e.target.value as FileCategory)}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500"
              >
                <option value="especificacion">Especificación Técnica</option>
                <option value="plano">Plano / Dibujo</option>
                <option value="formato">Formato / Protocolo QA</option>
                <option value="presupuesto">Presupuesto / Insumos</option>
                <option value="memoria">Memoria Descriptiva</option>
                <option value="informe">Informe de Obra</option>
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-slate-300 font-semibold">Descripción o Resumen del Contenido</label>
            <textarea
              rows={2}
              placeholder="Detalles sobre el uso, tolerancias, normas aplicables o responsables..."
              value={fileDesc}
              onChange={(e) => setFileDesc(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 resize-none"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
            <button
              type="button"
              onClick={() => setShowUploadForm(false)}
              className="px-3.5 py-1.5 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-300 font-semibold cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold flex items-center gap-1.5 cursor-pointer shadow-xs"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Guardar en Módulo</span>
            </button>
          </div>
        </form>
      )}

      {/* Files Grid */}
      {filteredFiles.length === 0 ? (
        <div className="bg-slate-800/40 border border-dashed border-slate-700 rounded-xl p-8 text-center space-y-3">
          <FileText className="w-10 h-10 text-slate-600 mx-auto" />
          <div className="text-sm font-semibold text-slate-300">
            No hay archivos registrados en esta categoría para el Módulo {moduleKey}
          </div>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Puedes subir un plano, formato o memoria técnica desde tu PC, o enlazar un archivo en la nube para verlo en vista previa.
          </p>
          <button
            onClick={() => setShowUploadForm(true)}
            className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold inline-flex items-center gap-2 cursor-pointer shadow-xs"
          >
            <Plus className="w-4 h-4" />
            <span>Subir Primer Archivo</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredFiles.map((file) => {
            const hasExternal = Boolean(file.externalLink);
            const isImage = file.type === 'image';

            return (
              <div
                key={file.id}
                className="bg-slate-850 hover:bg-slate-800/90 border border-slate-750 hover:border-slate-600 rounded-xl p-4 transition-all duration-200 flex flex-col justify-between space-y-3 shadow-sm group"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-9 h-9 rounded-lg bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 shrink-0">
                        {isImage ? (
                          <ImageIcon className="w-4 h-4" />
                        ) : file.type === 'spreadsheet' ? (
                          <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
                        ) : (
                          <FileText className="w-4 h-4 text-blue-400" />
                        )}
                      </div>

                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700">
                            {file.category}
                          </span>
                          {file.printableContent?.documentCode && (
                            <span className="text-[10px] font-mono text-slate-400 truncate">
                              {file.printableContent.documentCode}
                            </span>
                          )}
                        </div>
                        <h4 className="text-xs sm:text-sm font-bold text-white truncate mt-0.5 group-hover:text-blue-300 transition-colors" title={file.name}>
                          {file.name}
                        </h4>
                      </div>
                    </div>

                    <button
                      onClick={() => deleteProjectFile(file.id)}
                      className="text-slate-500 hover:text-rose-400 p-1 rounded hover:bg-slate-800 transition-colors cursor-pointer"
                      title="Eliminar archivo del módulo"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {file.description && (
                    <p className="text-xs text-slate-400 mt-2 line-clamp-2 leading-relaxed">
                      {file.description}
                    </p>
                  )}
                </div>

                {/* Bottom Bar: Meta & Action Buttons */}
                <div className="pt-2 border-t border-slate-750 flex items-center justify-between gap-2 text-xs">
                  <div className="text-[11px] text-slate-500 flex items-center gap-2 truncate">
                    <span>{file.author}</span>
                    <span>·</span>
                    <span>{file.uploadDate}</span>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    {/* External Link */}
                    {hasExternal && (
                      <a
                        href={file.externalLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 rounded-lg bg-indigo-600/20 hover:bg-indigo-600/40 text-indigo-300 hover:text-white border border-indigo-500/30 transition-colors cursor-pointer"
                        title="Abrir hipervínculo en nueva ventana"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}

                    {/* Print Preview Button */}
                    <button
                      onClick={() => setPreviewFile(file)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-[11px] transition-all shadow-xs cursor-pointer"
                      title="Ver vista previa estilo impresión y controles"
                    >
                      <Eye className="w-3 h-3" />
                      <span>Vista Previa</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};
