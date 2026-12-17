import React, { useState, useRef } from 'react';
import { useSharedData } from '../context/SharedDataContext';
import { UserRole, UserProfile, ProjectData } from '../types/projects';
import { 
  X, 
  Download, 
  Upload, 
  FolderPlus, 
  UserCheck, 
  Users, 
  Cloud, 
  HardDrive, 
  ShieldCheck, 
  Check, 
  AlertCircle, 
  Briefcase, 
  Layers, 
  Building, 
  FileCode,
  Sparkles,
  RefreshCw,
  Plus,
  FolderTree,
  Calendar,
  User
} from 'lucide-react';

interface ProjectUserModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ProjectUserModal: React.FC<ProjectUserModalProps> = ({ isOpen, onClose }) => {
  const { 
    projects, 
    activeProjectId, 
    activeProject, 
    setActiveProjectId, 
    createNewProject,
    currentUser, 
    setCurrentUser, 
    allUsers, 
    addUser,
    exportProjectToPC,
    importProjectFromPC
  } = useSharedData();

  const [activeTab, setActiveTab] = useState<'projects' | 'users' | 'storage'>('projects');
  const [showNewProjectForm, setShowNewProjectForm] = useState(false);
  const [showNewUserForm, setShowNewUserForm] = useState(false);
  const [importStatus, setImportStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [isExporting, setIsExporting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // New project state
  const [newProjectName, setNewProjectName] = useState('');
  const [newProjectCode, setNewProjectCode] = useState('');
  const [newProjectStage, setNewProjectStage] = useState('Etapa 1: Planificación y Ejecución');
  const [newProjectDesc, setNewProjectDesc] = useState('');
  const [newProjectTemplate, setNewProjectTemplate] = useState<'sonora-montana' | 'clean'>('clean');

  // New user state
  const [newUserName, setNewUserName] = useState('');
  const [newUserRole, setNewUserRole] = useState<UserRole>('Arq. Constructor');
  const [newUserEmail, setNewUserEmail] = useState('');

  if (!isOpen) return null;

  const handleExport = () => {
    setIsExporting(true);
    exportProjectToPC(activeProjectId);
    setTimeout(() => {
      setIsExporting(false);
    }, 1200);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      if (content) {
        const success = importProjectFromPC(content);
        if (success) {
          setImportStatus({
            type: 'success',
            message: `¡Proyecto "${file.name}" cargado exitosamente en el sistema!`,
          });
          setTimeout(() => setImportStatus(null), 4000);
        } else {
          setImportStatus({
            type: 'error',
            message: 'El archivo seleccionado no tiene el formato válido de proyecto CONSTRUNALMED (.json).',
          });
        }
      }
    };
    reader.readAsText(file);
    if (e.target) e.target.value = '';
  };

  const handleCreateProjectSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProjectName.trim()) return;

    createNewProject({
      name: newProjectName.trim(),
      code: newProjectCode.trim() || `PRJ-${Date.now().toString().slice(-4)}`,
      stage: newProjectStage.trim(),
      description: newProjectDesc.trim() || 'Nuevo proyecto creado con EDT y datos técnicos en limpio.',
      location: 'Antioquia, Colombia',
      templateType: newProjectTemplate,
    });

    setShowNewProjectForm(false);
    setNewProjectName('');
    setNewProjectCode('');
    setNewProjectDesc('');
  };

  const handleCreateUserSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUserName.trim()) return;

    const colors = [
      'from-blue-600 to-indigo-700',
      'from-emerald-600 to-teal-700',
      'from-amber-600 to-orange-700',
      'from-purple-600 to-pink-700',
      'from-rose-600 to-red-700',
    ];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    const newUser: UserProfile = {
      id: `user-${Date.now()}`,
      name: newUserName.trim(),
      role: newUserRole,
      email: newUserEmail.trim() || `${newUserName.toLowerCase().replace(/\s+/g, '.')}@construnalmed.com`,
      avatarColor: randomColor,
      department: newUserRole === 'Arq. Constructor' ? 'Dirección de Obra & Gerencia' : 'Operaciones Técnicas',
    };

    addUser(newUser);
    setCurrentUser(newUser);
    setShowNewUserForm(false);
    setNewUserName('');
    setNewUserEmail('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="bg-slate-900 border border-slate-700 w-full max-w-4xl max-h-[90vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden text-slate-100">
        
        {/* Modal Top Header */}
        <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-850">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
              <Briefcase className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-black text-white tracking-tight">
                  Centro de Proyectos, Usuarios & Almacenamiento
                </h3>
                <span className="text-[10px] font-mono font-bold bg-blue-500/20 text-blue-300 px-2 py-0.5 rounded border border-blue-500/30">
                  CONSTRUNALMED
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Cambia de proyecto, asigna perfiles de obra y gestiona respaldos en PC o Nube.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors cursor-pointer"
            title="Cerrar ventana"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selection */}
        <div className="px-5 pt-3 border-b border-slate-800 bg-slate-900 flex items-center justify-between">
          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab('projects')}
              className={`px-4 py-2.5 text-xs font-bold border-b-2 transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === 'projects'
                  ? 'border-blue-500 text-blue-400'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <Briefcase className="w-3.5 h-3.5" />
              <span>Proyectos ({projects.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('users')}
              className={`px-4 py-2.5 text-xs font-bold border-b-2 transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === 'users'
                  ? 'border-blue-500 text-blue-400'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span>Usuarios & Roles ({allUsers.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('storage')}
              className={`px-4 py-2.5 text-xs font-bold border-b-2 transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === 'storage'
                  ? 'border-blue-500 text-blue-400'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <HardDrive className="w-3.5 h-3.5" />
              <span>Nube vs PC (Respaldos)</span>
            </button>
          </div>

          {/* Quick Action in Header */}
          <div className="hidden sm:flex items-center gap-2 pb-2">
            <button
              onClick={handleExport}
              disabled={isExporting}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-700/80 hover:bg-emerald-600 text-white font-bold text-xs border border-emerald-600 transition-all cursor-pointer shadow-xs disabled:opacity-50"
              title="Descargar respaldo completo del proyecto activo a tu PC"
            >
              {isExporting ? <RefreshCw className="w-3 h-3 animate-spin" /> : <Download className="w-3 h-3" />}
              <span>{isExporting ? 'Descargando...' : 'Descargar en PC'}</span>
            </button>
          </div>
        </div>

        {/* Status Message Notification */}
        {importStatus && (
          <div
            className={`px-5 py-2.5 text-xs font-semibold flex items-center gap-2 ${
              importStatus.type === 'success'
                ? 'bg-emerald-900/60 text-emerald-200 border-b border-emerald-700'
                : 'bg-rose-900/60 text-rose-200 border-b border-rose-700'
            }`}
          >
            {importStatus.type === 'success' ? (
              <Check className="w-4 h-4 text-emerald-400 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
            )}
            <span>{importStatus.message}</span>
          </div>
        )}

        {/* Modal Content */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">

          {/* TAB 1: PROYECTOS */}
          {activeTab === 'projects' && (
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-850 p-4 rounded-xl border border-slate-800">
                <div>
                  <div className="text-xs text-slate-400">Proyecto Activo en Memoria:</div>
                  <div className="text-base font-black text-white flex items-center gap-2 mt-0.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>{activeProject.name}</span>
                    <span className="text-xs px-2 py-0.5 rounded bg-blue-900/60 text-blue-300 font-mono">
                      {activeProject.code}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-400 mt-1">
                    Creado por: <strong className="text-slate-300">{activeProject.createdBy}</strong> · Submódulo 1.3 EDT 100% operativo
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setShowNewProjectForm(!showNewProjectForm)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-all shadow-xs cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Crear Nuevo Proyecto</span>
                  </button>
                </div>
              </div>

              {/* Form to create a new project */}
              {showNewProjectForm && (
                <form
                  onSubmit={handleCreateProjectSubmit}
                  className="bg-slate-800/90 border border-slate-700 p-4 rounded-xl space-y-3 animate-fade-in text-xs"
                >
                  <div className="font-bold text-white text-sm">Nuevo Proyecto de Construcción</div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="sm:col-span-2 space-y-1">
                      <label className="text-slate-400 font-semibold">Nombre del Proyecto *</label>
                      <input
                        type="text"
                        required
                        placeholder="Ej. Edificio San Agustín, Torre Sonora Montaña - Etapa 2"
                        value={newProjectName}
                        onChange={(e) => setNewProjectName(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-slate-400 font-semibold">Código / Sigla</label>
                      <input
                        type="text"
                        placeholder="SA-2026"
                        value={newProjectCode}
                        onChange={(e) => setNewProjectCode(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 font-mono"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-slate-400 font-semibold">Etapa o Alcance</label>
                      <input
                        type="text"
                        placeholder="Etapa 1: Excavaciones y Estructura"
                        value={newProjectStage}
                        onChange={(e) => setNewProjectStage(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-slate-400 font-semibold">Descripción Breve</label>
                      <input
                        type="text"
                        placeholder="Detalles de ejecución, área y características..."
                        value={newProjectDesc}
                        onChange={(e) => setNewProjectDesc(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                      />
                    </div>
                  </div>

                  {/* Template Selection for EDT and technical data */}
                  <div className="space-y-1 pt-1">
                    <label className="text-slate-400 font-semibold">Configuración de la EDT y Datos Técnicos *</label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <label className={`flex items-start gap-2.5 p-2.5 rounded-lg border cursor-pointer transition-colors ${newProjectTemplate === 'clean' ? 'bg-blue-900/30 border-blue-500 text-white' : 'bg-slate-900 border-slate-700 text-slate-300'}`}>
                        <input
                          type="radio"
                          name="projectTemplate"
                          checked={newProjectTemplate === 'clean'}
                          onChange={() => setNewProjectTemplate('clean')}
                          className="mt-0.5"
                        />
                        <div className="text-[11px]">
                          <div className="font-bold text-white flex items-center gap-1.5">
                            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                            <span>EDT con Datos en Limpio (0% Avance)</span>
                          </div>
                          <div className="text-slate-400 text-[10px] mt-0.5 leading-relaxed">
                            Módulo 1.3 listo y operable con todas sus funciones, pero con avances en cero y fichas en limpio para registrar la nueva obra.
                          </div>
                        </div>
                      </label>

                      <label className={`flex items-start gap-2.5 p-2.5 rounded-lg border cursor-pointer transition-colors ${newProjectTemplate === 'sonora-montana' ? 'bg-blue-900/30 border-blue-500 text-white' : 'bg-slate-900 border-slate-700 text-slate-300'}`}>
                        <input
                          type="radio"
                          name="projectTemplate"
                          checked={newProjectTemplate === 'sonora-montana'}
                          onChange={() => setNewProjectTemplate('sonora-montana')}
                          className="mt-0.5"
                        />
                        <div className="text-[11px]">
                          <div className="font-bold text-white flex items-center gap-1.5">
                            <FolderTree className="w-3.5 h-3.5 text-emerald-400" />
                            <span>Clonar Estructura Sonora Montana</span>
                          </div>
                          <div className="text-slate-400 text-[10px] mt-0.5 leading-relaxed">
                            Copia la estructura base de 366 nodos de Sonora Montana con avances en 0% como punto de partida.
                          </div>
                        </div>
                      </label>
                    </div>
                  </div>

                  <div className="flex justify-end gap-2 pt-2 border-t border-slate-750">
                    <button
                      type="button"
                      onClick={() => setShowNewProjectForm(false)}
                      className="px-3 py-1.5 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-300 font-semibold cursor-pointer"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold cursor-pointer shadow-xs"
                    >
                      Guardar y Activar Proyecto
                    </button>
                  </div>
                </form>
              )}

              {/* Projects List */}
              <div className="space-y-2.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Proyectos en el Sistema
                </h4>

                <div className="grid grid-cols-1 gap-3">
                  {projects.map((proj) => {
                    const isCurrent = proj.id === activeProjectId;
                    return (
                      <div
                        key={proj.id}
                        className={`p-4 rounded-xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                          isCurrent
                            ? 'bg-blue-950/40 border-blue-600 shadow-md ring-1 ring-blue-500/50'
                            : 'bg-slate-850 hover:bg-slate-800/80 border-slate-800'
                        }`}
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-slate-800 text-blue-300 border border-slate-700">
                              {proj.code}
                            </span>
                            <span className="font-bold text-white text-sm">{proj.name}</span>
                            {isCurrent && (
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                Activo
                              </span>
                            )}
                            {proj.id === 'sonora-montana' && (
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                                366 Nodos EDT
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-slate-400">{proj.description}</p>
                          <div className="text-[10px] text-slate-500 flex items-center gap-3 pt-1">
                            <span>Fase: <strong className="text-slate-400">{proj.stage}</strong></span>
                            <span>·</span>
                            <span>Creado por: <strong className="text-slate-400">{proj.createdBy}</strong></span>
                            <span>·</span>
                            <span>Archivos: <strong className="text-slate-400">{proj.files?.length || 0}</strong></span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            onClick={() => exportProjectToPC(proj.id)}
                            className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-colors cursor-pointer"
                            title="Descargar respaldo de este proyecto (.json)"
                          >
                            <Download className="w-4 h-4" />
                          </button>

                          {!isCurrent ? (
                            <button
                              onClick={() => setActiveProjectId(proj.id)}
                              className="px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-all cursor-pointer shadow-xs"
                            >
                              Seleccionar
                            </button>
                          ) : (
                            <div className="px-3 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold flex items-center gap-1">
                              <Check className="w-3.5 h-3.5" />
                              <span>En uso</span>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: USUARIOS & ROLES */}
          {activeTab === 'users' && (
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-850 p-4 rounded-xl border border-slate-800">
                <div className="flex items-center gap-3">
                  <div className={`w-11 h-11 rounded-xl bg-linear-to-br ${currentUser.avatarColor} flex items-center justify-center font-bold text-white text-sm shadow-md`}>
                    {currentUser.name.slice(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">Usuario Activo en Sesión:</div>
                    <div className="text-sm font-black text-white">{currentUser.name}</div>
                    <div className="text-xs font-semibold text-blue-400">{currentUser.role}</div>
                  </div>
                </div>

                <button
                  onClick={() => setShowNewUserForm(!showNewUserForm)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-all shadow-xs cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Registrar Nuevo Usuario</span>
                </button>
              </div>

              {/* Form to create a new user */}
              {showNewUserForm && (
                <form
                  onSubmit={handleCreateUserSubmit}
                  className="bg-slate-800/90 border border-slate-700 p-4 rounded-xl space-y-3 animate-fade-in text-xs"
                >
                  <div className="font-bold text-white text-sm">Nuevo Perfil de Usuario</div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="space-y-1">
                      <label className="text-slate-400">Nombre Completo *</label>
                      <input
                        type="text"
                        required
                        placeholder="Ej. Arq. Constructor Pedro Gómez"
                        value={newUserName}
                        onChange={(e) => setNewUserName(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-slate-400">Rol en el Proyecto</label>
                      <select
                        value={newUserRole}
                        onChange={(e) => setNewUserRole(e.target.value as UserRole)}
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                      >
                        <option value="Arq. Constructor">Arq. Constructor (Dirección de Obra)</option>
                        <option value="Director de Proyecto">Director de Proyecto</option>
                        <option value="Ingeniero Residente">Ingeniero Residente</option>
                        <option value="Interventoría & Control Calidad">Interventoría & Control Calidad</option>
                        <option value="Especialista BIM / EDT">Especialista BIM / EDT</option>
                        <option value="Contratista de Obra">Contratista de Obra</option>
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="text-slate-400">Correo Electrónico</label>
                      <input
                        type="email"
                        placeholder="usuario@construnalmed.com"
                        value={newUserEmail}
                        onChange={(e) => setNewUserEmail(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setShowNewUserForm(false)}
                      className="px-3 py-1.5 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-300 font-semibold cursor-pointer"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold cursor-pointer shadow-xs"
                    >
                      Guardar Usuario
                    </button>
                  </div>
                </form>
              )}

              {/* Users list */}
              <div className="space-y-2.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Equipo de Trabajo Asignado
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {allUsers.map((u) => {
                    const isCurrent = u.id === currentUser.id;
                    return (
                      <div
                        key={u.id}
                        className={`p-4 rounded-xl border transition-all flex items-center justify-between gap-3 ${
                          isCurrent
                            ? 'bg-blue-950/40 border-blue-600 shadow-md ring-1 ring-blue-500/50'
                            : 'bg-slate-850 hover:bg-slate-800 border-slate-800'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-xl bg-linear-to-br ${u.avatarColor} flex items-center justify-center font-bold text-white text-xs shadow-sm shrink-0`}>
                            {u.name.slice(0, 2).toUpperCase()}
                          </div>
                          <div>
                            <div className="flex items-center gap-1.5">
                              <span className="font-bold text-white text-xs">{u.name}</span>
                              {isCurrent && (
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                              )}
                            </div>
                            <div className="text-[11px] font-semibold text-blue-400">{u.role}</div>
                            <div className="text-[10px] text-slate-500">{u.email}</div>
                          </div>
                        </div>

                        <div>
                          {!isCurrent ? (
                            <button
                              onClick={() => setCurrentUser(u)}
                              className="px-3 py-1 rounded-lg bg-slate-800 hover:bg-blue-600 text-slate-200 hover:text-white text-xs font-semibold border border-slate-700 hover:border-blue-500 transition-colors cursor-pointer"
                            >
                              Activar
                            </button>
                          ) : (
                            <div className="p-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                              <Check className="w-4 h-4" />
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: ALMACENAMIENTO & NUBE VS PC */}
          {activeTab === 'storage' && (
            <div className="space-y-6 text-xs">
              
              {/* PC Backup Card */}
              <div className="bg-slate-850 border border-slate-750 rounded-xl p-5 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-600/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                    <HardDrive className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">Almacenamiento Local en PC (Offline & Portátil)</h4>
                    <p className="text-slate-400 text-[11px]">
                      Descarga y respalda tus proyectos en un archivo de datos CONSTRUNALMED (.json) sin depender de internet.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-xl space-y-3">
                    <div className="font-bold text-white flex items-center gap-2">
                      <Download className="w-4 h-4 text-emerald-400" />
                      <span>Descargar Proyecto a PC</span>
                    </div>
                    <p className="text-slate-400 text-[11px] leading-relaxed">
                      Exporta el estado completo de <strong>{activeProject.name}</strong>, incluyendo avance de EDT, usuarios, archivos y notas de inspección.
                    </p>
                    <button
                      onClick={handleExport}
                      disabled={isExporting}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold transition-all shadow-xs cursor-pointer"
                    >
                      {isExporting ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
                      <span>Guardar Respaldo en PC (.json)</span>
                    </button>
                  </div>

                  <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-xl space-y-3">
                    <div className="font-bold text-white flex items-center gap-2">
                      <Upload className="w-4 h-4 text-blue-400" />
                      <span>Cargar Proyecto desde PC</span>
                    </div>
                    <p className="text-slate-400 text-[11px] leading-relaxed">
                      Restaura un proyecto previamente descargado. El sistema actualizará inmediatamente la EDT y los módulos.
                    </p>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".json"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold transition-all shadow-xs cursor-pointer"
                    >
                      <Upload className="w-4 h-4" />
                      <span>Examinar Archivo en PC</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Cloud Sync Information */}
              <div className="bg-slate-850 border border-slate-750 rounded-xl p-5 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
                    <Cloud className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">Sincronización en la Nube (Firebase Firestore)</h4>
                    <p className="text-slate-400 text-[11px]">
                      Permite que varios ingenieros y contratistas vean el avance de obra en tiempo real desde celular, tablet o PC.
                    </p>
                  </div>
                </div>

                <div className="p-3 bg-slate-900/60 border border-slate-800 rounded-lg text-slate-300 leading-relaxed text-[11px] space-y-2">
                  <p>
                    Actualmente, tus datos están protegidos en la memoria local de tu navegador y respaldables en tu PC mediante archivos descargables.
                  </p>
                  <p className="text-slate-400">
                    Para activar la base de datos en la nube multiusuario, basta con habilitar Firebase en cualquier momento para sincronizar automáticamente cada inspección y liberación de vaciado en obra.
                  </p>
                </div>
              </div>

            </div>
          )}

        </div>

        {/* Modal Bottom Footer */}
        <div className="px-5 py-3 border-t border-slate-800 bg-slate-850 flex items-center justify-between text-xs">
          <div className="text-slate-400 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span>Proyecto actual: <strong className="text-white">{activeProject.name}</strong></span>
          </div>

          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold transition-colors cursor-pointer"
          >
            Cerrar
          </button>
        </div>

      </div>
    </div>
  );
};
