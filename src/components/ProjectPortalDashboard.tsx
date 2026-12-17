import React, { useState, useRef } from 'react';
import { useSharedData } from '../context/SharedDataContext';
import { ConstrunalmedLogo } from './ConstrunalmedLogo';
import { UserProfile, ProjectData, UserRole } from '../types/projects';
import { 
  Building2, 
  Layers, 
  ArrowRight, 
  Check, 
  Plus, 
  Download, 
  Upload, 
  Briefcase, 
  Users, 
  ShieldCheck, 
  Sparkles, 
  FolderTree, 
  Compass, 
  Calendar, 
  HardDrive,
  FileCheck2,
  CheckCircle2,
  FileSpreadsheet,
  AlertCircle,
  ExternalLink,
  Zap,
  ChevronDown,
  UserCheck,
  Building,
  KeyRound
} from 'lucide-react';

interface ProjectPortalDashboardProps {
  onEnterWorkspace: () => void;
  onEnterWbsDirectly: () => void;
}

export const ProjectPortalDashboard: React.FC<ProjectPortalDashboardProps> = ({
  onEnterWorkspace,
  onEnterWbsDirectly,
}) => {
  const { 
    projects, 
    activeProjectId, 
    activeProject, 
    setActiveProjectId, 
    currentUser, 
    setCurrentUser, 
    allUsers, 
    addUser,
    createNewProject,
    exportProjectToPC,
    importProjectFromPC
  } = useSharedData();

  const [showNewProjectModal, setShowNewProjectModal] = useState(false);
  const [showNewUserModal, setShowNewUserModal] = useState(false);
  const [importStatus, setImportStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [selectionTab, setSelectionTab] = useState<'both' | 'user' | 'project'>('both');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // New project state
  const [projName, setProjName] = useState('');
  const [projCode, setProjCode] = useState('');
  const [projStage, setProjStage] = useState('Etapa 1: Planificación y Ejecución');
  const [projDesc, setProjDesc] = useState('');
  const [projTemplate, setProjTemplate] = useState<'sonora-montana' | 'clean'>('clean');

  // New user state
  const [userName, setUserName] = useState('');
  const [userRole, setUserRole] = useState<UserRole>('Arq. Constructor');
  const [userEmail, setUserEmail] = useState('');

  const handleFileImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (ev) => {
      const content = ev.target?.result as string;
      if (content) {
        const ok = importProjectFromPC(content);
        if (ok) {
          setImportStatus({
            type: 'success',
            message: `¡Proyecto "${file.name}" cargado exitosamente en el sistema!`,
          });
          setTimeout(() => setImportStatus(null), 4000);
        } else {
          setImportStatus({
            type: 'error',
            message: 'El archivo no tiene el formato JSON válido de CONSTRUNALMED.',
          });
          setTimeout(() => setImportStatus(null), 4000);
        }
      }
    };
    reader.readAsText(file);
    if (e.target) e.target.value = '';
  };

  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!projName.trim()) return;

    createNewProject({
      name: projName.trim(),
      code: projCode.trim() || `PRJ-${Date.now().toString().slice(-4)}`,
      stage: projStage.trim(),
      description: projDesc.trim() || 'Nuevo proyecto con estructura de datos técnicos en limpio.',
      location: 'Antioquia, Colombia',
      templateType: projTemplate,
    });

    setShowNewProjectModal(false);
    setProjName('');
    setProjCode('');
    setProjDesc('');
  };

  const handleCreateUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userName.trim()) return;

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
      name: userName.trim(),
      role: userRole,
      email: userEmail.trim() || `${userName.toLowerCase().replace(/\s+/g, '.')}@construnalmed.com`,
      avatarColor: randomColor,
      department: userRole === 'Arq. Constructor' ? 'Dirección de Obra & Gerencia' : 'Operaciones Técnicas',
    };

    addUser(newUser);
    setCurrentUser(newUser);
    setShowNewUserModal(false);
    setUserName('');
    setUserEmail('');
  };

  return (
    <div className="h-full w-full overflow-y-auto bg-slate-950 text-slate-100 flex flex-col justify-between items-center p-3 sm:p-6 lg:p-8 relative selection:bg-blue-600 selection:text-white">
      {/* Decorative architectural ambient glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 left-10 w-72 h-72 bg-emerald-600/5 rounded-full blur-3xl pointer-events-none" />

      {/* Hidden file input for PC import */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".json"
        onChange={handleFileImport}
        className="hidden"
      />

      {/* Main Container */}
      <div className="w-full max-w-4xl mx-auto space-y-6 relative z-10 my-auto py-4">

        {/* HERO / WELCOME BANNER */}
        <div className="flex flex-col items-center text-center space-y-3">
          <div className="relative group cursor-default">
            <ConstrunalmedLogo size="xl" withGlow={true} />
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 text-xs font-semibold tracking-wide shadow-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Portal de Bienvenida & Control de Acceso</span>
          </div>

          <div className="space-y-1">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-transparent bg-clip-text bg-linear-to-r from-white via-slate-100 to-blue-200 tracking-tight uppercase">
              DISEÑO DE EJECUCIÓN CONSTRUNALMED
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto leading-relaxed">
              Bienvenido al sistema integral de ingeniería y control de obra. Selecciona tu perfil y el proyecto para ingresar a los módulos de trabajo.
            </p>
          </div>
        </div>

        {/* Import Notification */}
        {importStatus && (
          <div
            className={`px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-between gap-2 shadow-lg animate-fade-in ${
              importStatus.type === 'success'
                ? 'bg-emerald-950/80 text-emerald-200 border border-emerald-600/60'
                : 'bg-rose-950/80 text-rose-200 border border-rose-600/60'
            }`}
          >
            <div className="flex items-center gap-2">
              {importStatus.type === 'success' ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
              )}
              <span>{importStatus.message}</span>
            </div>
            <button
              onClick={() => setImportStatus(null)}
              className="text-slate-400 hover:text-white text-xs cursor-pointer"
            >
              ✕
            </button>
          </div>
        )}

        {/* CUADRO PRINCIPAL DE ACCESO: USUARIO & PROYECTO (Panel Unificado & Hermoso) */}
        <div className="bg-slate-900/90 border border-slate-750/90 rounded-2xl shadow-2xl overflow-hidden backdrop-blur-md">
          
          {/* Cuadro Header */}
          <div className="px-5 py-3.5 bg-slate-850/90 border-b border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
                <KeyRound className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-white tracking-tight">
                  Centro de Credenciales y Selección de Obra
                </h2>
                <p className="text-[11px] text-slate-400">
                  Configura quién ingresa y sobre qué proyecto se aplicará el control
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs">
              <button
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 text-xs font-semibold transition-colors cursor-pointer shadow-xs"
                title="Cargar archivo de proyecto desde tu PC (.json)"
              >
                <Upload className="w-3.5 h-3.5 text-blue-400" />
                <span>Cargar PC</span>
              </button>

              <button
                onClick={() => exportProjectToPC()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-800/80 hover:bg-emerald-700 text-white border border-emerald-600 text-xs font-bold transition-colors cursor-pointer shadow-xs"
                title="Descargar copia del proyecto activo a tu PC"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Respaldo</span>
              </button>
            </div>
          </div>

          {/* Form Modal: Add New User */}
          {showNewUserModal && (
            <form
              onSubmit={handleCreateUser}
              className="m-4 bg-slate-850 border border-slate-700 p-4 rounded-xl space-y-3 animate-fade-in text-xs shadow-lg"
            >
              <div className="font-bold text-white text-xs flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                <span>Registrar Nuevo Integrante del Equipo</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label className="text-slate-400 font-semibold">Nombre y Título *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ej. Ing. Andres Morales"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-400 font-semibold">Rol Asignado</label>
                  <select
                    value={userRole}
                    onChange={(e) => setUserRole(e.target.value as UserRole)}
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
                  <label className="text-slate-400 font-semibold">Correo Institucional</label>
                  <input
                    type="email"
                    placeholder="usuario@construnalmed.com"
                    value={userEmail}
                    onChange={(e) => setUserEmail(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-1 border-t border-slate-750">
                <button
                  type="button"
                  onClick={() => setShowNewUserModal(false)}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 font-semibold hover:bg-slate-700 cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold cursor-pointer shadow-xs"
                >
                  Guardar Perfil
                </button>
              </div>
            </form>
          )}

          {/* Form Modal: Add New Project */}
          {showNewProjectModal && (
            <form
              onSubmit={handleCreateProject}
              className="m-4 bg-slate-850 border border-slate-700 p-4 rounded-xl space-y-3 animate-fade-in text-xs shadow-lg"
            >
              <div className="font-bold text-white text-xs flex items-center gap-2">
                <FolderTree className="w-3.5 h-3.5 text-blue-400" />
                <span>Crear Nuevo Proyecto en el Sistema</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2 space-y-1">
                  <label className="text-slate-400 font-semibold">Nombre del Proyecto *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ej. Edificio San Jerónimo, Torre Altavista"
                    value={projName}
                    onChange={(e) => setProjName(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-400 font-semibold">Código / Sigla</label>
                  <input
                    type="text"
                    placeholder="ESJ-2026"
                    value={projCode}
                    onChange={(e) => setProjCode(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-slate-400 font-semibold">Etapa o Macrofase</label>
                  <input
                    type="text"
                    placeholder="Etapa 1: Excavaciones y Estructura"
                    value={projStage}
                    onChange={(e) => setProjStage(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-400 font-semibold">Descripción Técnica Breve</label>
                  <input
                    type="text"
                    placeholder="Detalles de obra, área y características..."
                    value={projDesc}
                    onChange={(e) => setProjDesc(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="space-y-1 pt-1">
                <label className="text-slate-400 font-semibold">Configuración de EDT (Módulo 1.3):</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <label className={`flex items-start gap-2.5 p-2 rounded-lg border cursor-pointer transition-colors ${projTemplate === 'clean' ? 'bg-blue-900/30 border-blue-500 text-white' : 'bg-slate-900 border-slate-750 text-slate-300'}`}>
                    <input
                      type="radio"
                      name="templateChoice"
                      checked={projTemplate === 'clean'}
                      onChange={() => setProjTemplate('clean')}
                      className="mt-0.5"
                    />
                    <div className="text-[11px]">
                      <div className="font-bold text-white flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                        <span>Datos en Limpio (0% Avance)</span>
                      </div>
                      <div className="text-slate-400 text-[10px]">
                        EDT lista y operable para registrar este nuevo proyecto sin alterar Sonora Montana.
                      </div>
                    </div>
                  </label>

                  <label className={`flex items-start gap-2.5 p-2 rounded-lg border cursor-pointer transition-colors ${projTemplate === 'sonora-montana' ? 'bg-blue-900/30 border-blue-500 text-white' : 'bg-slate-900 border-slate-750 text-slate-300'}`}>
                    <input
                      type="radio"
                      name="templateChoice"
                      checked={projTemplate === 'sonora-montana'}
                      onChange={() => setProjTemplate('sonora-montana')}
                      className="mt-0.5"
                    />
                    <div className="text-[11px]">
                      <div className="font-bold text-white flex items-center gap-1.5">
                        <FolderTree className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Clonar Nodos Sonora Montana</span>
                      </div>
                      <div className="text-slate-400 text-[10px]">
                        Copia la jerarquía base de 366 nodos con avances en cero.
                      </div>
                    </div>
                  </label>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-1 border-t border-slate-750">
                <button
                  type="button"
                  onClick={() => setShowNewProjectModal(false)}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 font-semibold hover:bg-slate-700 cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold cursor-pointer shadow-xs"
                >
                  Crear y Activar
                </button>
              </div>
            </form>
          )}

          {/* TWO-COLUMN LIST SELECTOR (Cuadro de Dos Listas Sincronizadas) */}
          <div className="p-4 sm:p-5 grid grid-cols-1 md:grid-cols-2 gap-4">

            {/* LIST 1: USUARIO SELECTION */}
            <div className="space-y-2.5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-md bg-blue-500/20 text-blue-400 flex items-center justify-center text-xs font-bold font-mono">1</span>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                      Usuario de Obra
                    </h3>
                  </div>
                  <button
                    onClick={() => setShowNewUserModal(!showNewUserModal)}
                    className="text-[11px] font-semibold text-blue-400 hover:text-blue-300 flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3 h-3" />
                    <span>Nuevo</span>
                  </button>
                </div>

                {/* List of Users */}
                <div className="space-y-1.5">
                  {allUsers.map((user) => {
                    const isSelected = user.id === currentUser.id;
                    const isSebastian = user.name.includes('Sebastian Tabares');

                    return (
                      <div
                        key={user.id}
                        onClick={() => setCurrentUser(user)}
                        className={`p-2.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                          isSelected
                            ? 'bg-blue-950/70 border-blue-500 ring-1 ring-blue-500/60 shadow-md text-white'
                            : 'bg-slate-850 hover:bg-slate-800 border-slate-800 text-slate-300 hover:text-white'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className={`w-8 h-8 rounded-lg bg-linear-to-br ${user.avatarColor} flex items-center justify-center font-black text-white text-xs shrink-0 shadow-xs`}>
                            {user.name.slice(0, 2).toUpperCase()}
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <span className="font-bold text-xs truncate text-white">
                                {user.name}
                              </span>
                              {isSebastian && (
                                <span className="text-[9px] px-1.5 py-0.2 rounded bg-blue-900 text-blue-300 font-bold border border-blue-800 shrink-0">
                                  Director
                                </span>
                              )}
                            </div>
                            <span className="text-[10px] text-blue-400 block truncate font-medium">
                              {user.role}
                            </span>
                          </div>
                        </div>

                        <div className="shrink-0">
                          {isSelected ? (
                            <div className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center">
                              <Check className="w-3 h-3" />
                            </div>
                          ) : (
                            <div className="w-5 h-5 rounded-full border border-slate-700 group-hover:border-slate-500" />
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Selected User Badge */}
              <div className="mt-2 p-2 rounded-lg bg-slate-850/60 border border-slate-800 text-[11px] text-slate-400 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                <span className="truncate">
                  Sesión asignada a: <strong className="text-white">{currentUser.name}</strong> ({currentUser.role})
                </span>
              </div>
            </div>

            {/* LIST 2: PROYECTO SELECTION */}
            <div className="space-y-2.5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-md bg-blue-500/20 text-blue-400 flex items-center justify-center text-xs font-bold font-mono">2</span>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                      Proyecto en Gestión
                    </h3>
                  </div>
                  <button
                    onClick={() => setShowNewProjectModal(!showNewProjectModal)}
                    className="text-[11px] font-semibold text-blue-400 hover:text-blue-300 flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3 h-3" />
                    <span>Crear Proyecto</span>
                  </button>
                </div>

                {/* List of Projects */}
                <div className="space-y-1.5">
                  {projects.map((proj) => {
                    const isSelected = proj.id === activeProjectId;
                    const isSonoraMontana = proj.id === 'sonora-montana';

                    return (
                      <div
                        key={proj.id}
                        onClick={() => setActiveProjectId(proj.id)}
                        className={`p-2.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                          isSelected
                            ? 'bg-blue-950/70 border-blue-500 ring-1 ring-blue-500/60 shadow-md text-white'
                            : 'bg-slate-850 hover:bg-slate-800 border-slate-800 text-slate-300 hover:text-white'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="font-mono text-[10px] font-bold px-1.5 py-0.2 rounded bg-slate-900 text-blue-300 border border-slate-750 shrink-0">
                              {proj.code}
                            </span>
                            <span className="font-bold text-xs truncate text-white">
                              {proj.name}
                            </span>
                            {isSonoraMontana && (
                              <span className="text-[9px] px-1.5 py-0.2 rounded bg-emerald-950 text-emerald-300 font-bold border border-emerald-800 shrink-0 hidden sm:inline">
                                EDT 366 Nodos
                              </span>
                            )}
                          </div>
                          <span className="text-[10px] text-slate-400 block truncate mt-0.5">
                            {proj.stage} · Creador: {proj.createdBy}
                          </span>
                        </div>

                        <div className="shrink-0 flex items-center gap-1">
                          {isSelected ? (
                            <div className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center">
                              <Check className="w-3 h-3" />
                            </div>
                          ) : (
                            <div className="w-5 h-5 rounded-full border border-slate-700" />
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Selected Project Badge */}
              <div className="mt-2 p-2 rounded-lg bg-slate-850/60 border border-slate-800 text-[11px] text-slate-400 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                <span className="truncate">
                  Proyecto activo: <strong className="text-white">{activeProject.name}</strong> ({activeProject.code})
                </span>
              </div>
            </div>

          </div>

          {/* CUADRO FOOTER: SUMMARY & ACTION BUTTONS */}
          <div className="p-4 sm:p-5 bg-slate-950/70 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            
            {/* Quick summary text */}
            <div className="space-y-0.5">
              <div className="text-[10px] uppercase font-bold tracking-wider text-blue-400 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                <span>Confirmación de Acceso</span>
              </div>
              <div className="text-xs sm:text-sm font-bold text-white">
                Ingresando como <span className="text-blue-300 underline underline-offset-2">{currentUser.name}</span> en <span className="text-white font-black">{activeProject.name}</span>
              </div>
              <p className="text-[10px] text-slate-400">
                Se habilitará el panel completo de Módulos (01 a 05) y la EDT interactiva.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 shrink-0">
              
              {/* Direct access to EDT 1.3 for Sonora Montana */}
              {activeProject.id === 'sonora-montana' && (
                <button
                  onClick={onEnterWbsDirectly}
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-750 text-blue-300 hover:text-white border border-blue-500/40 text-xs font-bold transition-all cursor-pointer shadow-md hover:scale-[1.01]"
                  title="Abrir directamente el módulo 1.3 de Sonora Montana"
                >
                  <Zap className="w-3.5 h-3.5 text-amber-400" />
                  <span>Directo a EDT (1.3)</span>
                </button>
              )}

              {/* Main Enter Button */}
              <button
                onClick={onEnterWorkspace}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-linear-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white font-black text-xs sm:text-sm border border-blue-400/50 transition-all cursor-pointer shadow-lg hover:shadow-blue-500/25 hover:scale-[1.02] group"
              >
                <span>INGRESAR A LOS MÓDULOS (01 - 05)</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

            </div>

          </div>

        </div>

        {/* BOTTOM METADATA & PERSISTENCE INFO */}
        <div className="pt-1 text-center text-[11px] text-slate-500 flex flex-col sm:flex-row items-center justify-center gap-3">
          <div className="flex items-center gap-1.5">
            <HardDrive className="w-3 h-3 text-slate-400" />
            <span>Almacenamiento local seguro en navegador</span>
          </div>
          <span className="hidden sm:inline">·</span>
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-3 h-3 text-emerald-400" />
            <span>Respaldable en tu PC con archivos .json</span>
          </div>
          <span className="hidden sm:inline">·</span>
          <div className="flex items-center gap-1.5">
            <Building2 className="w-3 h-3 text-blue-400" />
            <span>CONSTRUNALMED · Medellín, Colombia</span>
          </div>
        </div>

      </div>
    </div>
  );
};
