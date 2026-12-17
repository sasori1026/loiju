import React from 'react';
import { WorkPackageProgress } from '../types';
import { NODES, PHASES } from '../data/edtData';
import { ProjectStats } from '../types/modules';
import { ProjectData, ProjectFile, UserProfile } from '../types/projects';
import { INITIAL_PROJECT, INITIAL_USERS, INITIAL_FILES } from '../data/projectData';
import {
  checkAndApplyMasterQuantitiesUpdate,
  syncFromGoogleSheetsUrl,
  getSavedGoogleSheetsUrl,
  clearSavedGoogleSheetsUrl,
  MasterSyncResult
} from '../services/masterAutoSyncService';
import * as XLSX from 'xlsx';
import {
  Entrega3SyncState,
  Entrega3CrossMetrics,
  loadSavedEntrega3State,
  getSavedEntrega3SheetsUrl,
  computeEntrega3CrossMetrics,
  parseEntrega3Workbook,
  parseEntrega3CSV,
  syncEntrega3FromGoogleSheetsUrl,
  clearEntrega3SavedState
} from '../services/entrega3SyncService';
import {
  Entrega4SyncState,
  Entrega4CrossMetrics,
  loadSavedEntrega4State,
  getSavedEntrega4SheetsUrl,
  loadSavedApuPriceOverrides,
  saveApuPriceOverrides,
  loadSavedReportNotes,
  saveReportNotes,
  computeEntrega4CrossMetrics,
  parseEntrega4Workbook,
  parseEntrega4CSV,
  parseMSProjectXML,
  syncEntrega4FromGoogleSheetsUrl,
  clearEntrega4SavedState
} from '../services/entrega4SyncService';

export type OledSheetTabId =
  | 'cantidades'
  | 'sectorizacion'
  | 'cimentacion'
  | 'excavacion_formaleta'
  | 'despieces_mallas'
  | 'tenores_rendimientos'
  | 'suministros'
  | 'sync_sheets'
  | 'e3_provisionales_transporte'
  | 'e3_formaleteria_personal'
  | 'e3_plantas_flujos'
  | 'e4_project_cronograma'
  | 'e4_apu_costos'
  | 'e4_sst_5d';

export interface OledModalState {
  isOpen: boolean;
  activeSheet: OledSheetTabId;
  filterQuery: string;
  contextTitle?: string;
}

interface SharedDataContextType {
  // WBS live state
  progressMap: Record<string, WorkPackageProgress>;
  updateProgress: (code: string, progress: WorkPackageProgress) => void;
  bulkUpdateProgress: (updates: Record<string, WorkPackageProgress>) => void;
  resetAllProgress: () => void;
  selectedCode: string | null;
  setSelectedCode: (code: string | null) => void;
  stats: ProjectStats;

  // Multi-Project Management & Local PC Backup / Cloud
  projects: ProjectData[];
  activeProjectId: string;
  activeProject: ProjectData;
  setActiveProjectId: (id: string) => void;
  createNewProject: (project: { 
    name: string; 
    code: string; 
    stage: string; 
    description: string; 
    location?: string;
    templateType?: 'sonora-montana' | 'clean';
  }) => void;
  exportProjectToPC: (projectId?: string) => void;
  importProjectFromPC: (jsonString: string) => boolean;

  // Multi-User Management
  currentUser: UserProfile;
  setCurrentUser: (user: UserProfile) => void;
  allUsers: UserProfile[];
  addUser: (user: UserProfile) => void;

  // File Preview & Storage across all modules
  projectFiles: ProjectFile[];
  addProjectFile: (file: Omit<ProjectFile, 'id' | 'uploadDate'>) => void;
  deleteProjectFile: (fileId: string) => void;
  previewFile: ProjectFile | null;
  setPreviewFile: (file: ProjectFile | null) => void;

  // Global Project & User Hub Modal state
  isProjectModalOpen: boolean;
  setIsProjectModalOpen: (open: boolean) => void;

  // Global Project Database & Folder Tree Explorer Modal
  isFolderTreeModalOpen: boolean;
  setIsFolderTreeModalOpen: (open: boolean) => void;

  // Active Navigation Module & Delivery Section (Entrega 1, Entrega 2 y Entrega 3)
  seccionActiva: ActiveDeliverySection;
  setSeccionActiva: (seccion: ActiveDeliverySection) => void;
  moduloActivo: 1 | 2 | 3 | 4 | 5;
  setModuloActivo: (m: 1 | 2 | 3 | 4 | 5) => void;

  // 3D Building Viewer & Bidirectional Level Selection State
  active3DLevel: string | null;
  setActive3DLevel: (levelId: string | null) => void;
  hovered3DLevel: string | null;
  setHovered3DLevel: (levelId: string | null) => void;
  is3DModalOpen: boolean;
  setIs3DModalOpen: (open: boolean) => void;
  is3DRenderingPaused: boolean;
  setIs3DRenderingPaused: (paused: boolean) => void;
  navigateToModuleWithLevel: (moduleId: 1 | 2 | 3 | 4 | 5 | ActiveDeliverySection, levelId: string, pause3D?: boolean) => void;

  // Master Quantities Auto-Sync State (CANTIDADES__31ccc25d + Google Sheets URL - Entrega 2)
  masterSyncResult: MasterSyncResult | null;
  setMasterSyncResult: (res: MasterSyncResult | null) => void;
  isAutoSyncing: boolean;
  runMasterAutoSync: () => Promise<MasterSyncResult | null>;
  googleSheetsUrl: string;
  syncFromSheetsUrl: (url: string) => Promise<MasterSyncResult | null>;
  disconnectSheetsUrl: () => void;

  // Entrega 3 Independent Sync State & Cross-Reference E2->E3
  entrega3SyncState: Entrega3SyncState;
  entrega3CrossMetrics: Entrega3CrossMetrics;
  isE3Syncing: boolean;
  e3SheetsUrl: string;
  importEntrega3Workbook: (wb: XLSX.WorkBook, fileName: string) => Entrega3SyncState;
  importEntrega3CSV: (rawCSV: string, fileName: string) => Entrega3SyncState;
  syncEntrega3SheetsUrl: (url: string) => Promise<Entrega3SyncState>;
  resetEntrega3Baseline: () => Entrega3SyncState;

  // Entrega 4 Independent Sync State (Canal C) & Cross-Reference E2+E3->E4
  entrega4SyncState: Entrega4SyncState;
  entrega4CrossMetrics: Entrega4CrossMetrics;
  isE4Syncing: boolean;
  e4SheetsUrl: string;
  apuPriceOverrides: Record<string, number>;
  updateApuInsumoPrice: (apuCode: string, insumoId: string, newPriceCOP: number) => void;
  resetApuPriceOverrides: () => void;
  reportCustomNotes: Record<string, string>;
  updateReportChapterNote: (chapterId: string, note: string) => void;
  importEntrega4Workbook: (wb: XLSX.WorkBook, fileName: string) => Entrega4SyncState;
  importEntrega4CSV: (rawCSV: string, fileName: string) => Entrega4SyncState;
  importEntrega4MSProjectXML: (xmlString: string, fileName: string) => Entrega4SyncState;
  syncEntrega4SheetsUrl: (url: string) => Promise<Entrega4SyncState>;
  resetEntrega4Baseline: () => Entrega4SyncState;

  // Hipervínculos OLED: Modal Inspector Multipestaña
  oledModalState: OledModalState;
  openOledSheet: (sheet?: OledSheetTabId, filterQuery?: string, contextTitle?: string) => void;
  closeOledModal: () => void;
  setOledSheetTab: (sheet: OledSheetTabId) => void;
  setOledFilterQuery: (q: string) => void;
}

export type ActiveDeliverySection =
  | 'e1_planos'               // 1.1 Inventario de planos y especificaciones (lo que hay y lo que falta)
  | 'e1_edt'                  // 1.2 Proceso constructivo & EDT interactivo (árbol, red y diccionario)
  | 'e1_fichas'               // 1.3 Fichas técnicas de productos y materiales: acero y concreto
  | 'e1_controles'            // 1.4 Formatos de verificación y control de procesos (ITP)
  | 'e2_sectorizacion'        // 2.1 Sectorización y nomenclatura (Módulo 1)
  | 'e2_cantidades'           // 2.2 Cantidades de obra, memorias de cálculo, despieces y dibujos (Módulo 2)
  | 'e2_tenores'              // 2.3 Definición de tenores por actividad y subsistema (Módulo 3)
  | 'e2_rendimientos'         // 2.4 Definición de rendimientos de ejecución (Módulo 4)
  | 'e2_suministros'          // 2.5 Programa de suministros de insumos y materiales (Módulo 5)
  | 'e3_provisionales'        // 3.1 Obras provisionales, criterios de ubicación y accesos
  | 'e3_formaletas'           // 3.2 Definición de formaletas, especificaciones, cantidad y rotación
  | 'e3_diseno_formaleta'     // 3.3 Diseño de formaletería
  | 'e3_transporte'           // 3.4 Equipo de transporte vertical y horizontal y recorridos
  | 'e3_personal_herramienta' // 3.5 Personal operativo y herramienta por actividad
  | 'e3_plantas'              // 3.6 Plantas de procesamiento (formaletas, aceros y concretos)
  | 'e3_flujos_previos'       // 3.7 Flujos de material previos a la ejecución (incl. aligerantes N/A)
  | 'e4_programacion'         // 4.1 Programación ejecución MS Project (precedentes, simultáneas, paralelas)
  | 'e4_apu'                  // 4.2 Definición de APU - Costos Directos
  | 'e4_sst'                  // 4.3 Definición y planificación de medidas de Seguridad Industrial
  | 'e4_planos_5d'            // 4.4 Identificación de planos de ejecución utilizados - Modelado 5D
  | 'e4_modelo_5d_escrito';   // 4.5 Modelo 5D y Recopilación en trabajo escrito

const SharedDataContext = React.createContext<SharedDataContextType | undefined>(undefined);

export const SharedDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [selectedCode, setSelectedCode] = React.useState<string | null>('2.1');
  const [previewFile, setPreviewFile] = React.useState<ProjectFile | null>(null);
  const [isProjectModalOpen, setIsProjectModalOpen] = React.useState<boolean>(false);
  const [isFolderTreeModalOpen, setIsFolderTreeModalOpen] = React.useState<boolean>(false);

  // Navegación Unificada entre Entrega 1, Entrega 2 y Entrega 3
  const [seccionActiva, setSeccionActivaState] = React.useState<ActiveDeliverySection>('e2_cantidades');
  const [moduloActivo, setModuloActivoState] = React.useState<1 | 2 | 3 | 4 | 5>(2);

  const setSeccionActiva = React.useCallback((seccion: ActiveDeliverySection) => {
    setSeccionActivaState(seccion);
    if (seccion === 'e2_sectorizacion') setModuloActivoState(1);
    else if (seccion === 'e2_cantidades') setModuloActivoState(2);
    else if (seccion === 'e2_tenores') setModuloActivoState(3);
    else if (seccion === 'e2_rendimientos') setModuloActivoState(4);
    else if (seccion === 'e2_suministros' || seccion.startsWith('e3_')) setModuloActivoState(5);
  }, []);

  const setModuloActivo = React.useCallback((m: 1 | 2 | 3 | 4 | 5) => {
    setModuloActivoState(m);
    const map: Record<1 | 2 | 3 | 4 | 5, ActiveDeliverySection> = {
      1: 'e2_sectorizacion',
      2: 'e2_cantidades',
      3: 'e2_tenores',
      4: 'e2_rendimientos',
      5: 'e2_suministros'
    };
    setSeccionActivaState(map[m]);
  }, []);

  // 3D Building Level selection and modal state
  const [active3DLevel, setActive3DLevel] = React.useState<string | null>('P-02');
  const [hovered3DLevel, setHovered3DLevel] = React.useState<string | null>(null);
  const [is3DModalOpen, setIs3DModalOpen] = React.useState<boolean>(false);
  const [is3DRenderingPaused, setIs3DRenderingPaused] = React.useState<boolean>(false);

  // Master Quantities Auto-Sync State & Google Sheets URL (Entrega 2)
  const [masterSyncResult, setMasterSyncResult] = React.useState<MasterSyncResult | null>(null);
  const [isAutoSyncing, setIsAutoSyncing] = React.useState<boolean>(false);
  const [googleSheetsUrl, setGoogleSheetsUrl] = React.useState<string>(() => getSavedGoogleSheetsUrl());

  // Entrega 3 Independent Sync State & Cross-Metrics (Entrega 3 + Referencias E2)
  const [entrega3SyncState, setEntrega3SyncState] = React.useState<Entrega3SyncState>(() =>
    loadSavedEntrega3State()
  );
  const [e3SheetsUrl, setE3SheetsUrl] = React.useState<string>(() => getSavedEntrega3SheetsUrl());
  const [isE3Syncing, setIsE3Syncing] = React.useState<boolean>(false);

  const entrega3CrossMetrics = React.useMemo(
    () => computeEntrega3CrossMetrics(masterSyncResult, entrega3SyncState.data),
    [masterSyncResult, entrega3SyncState.data]
  );

  const importEntrega3Workbook = React.useCallback(
    (wb: XLSX.WorkBook, fileName: string) => {
      const next = parseEntrega3Workbook(wb, fileName, entrega3SyncState.data);
      setEntrega3SyncState(next);
      return next;
    },
    [entrega3SyncState.data]
  );

  const importEntrega3CSV = React.useCallback(
    (rawCSV: string, fileName: string) => {
      const next = parseEntrega3CSV(rawCSV, fileName, undefined, entrega3SyncState.data);
      setEntrega3SyncState(next);
      return next;
    },
    [entrega3SyncState.data]
  );

  const syncEntrega3SheetsUrl = React.useCallback(
    async (url: string) => {
      setIsE3Syncing(true);
      try {
        const next = await syncEntrega3FromGoogleSheetsUrl(url, entrega3SyncState.data);
        setE3SheetsUrl(url.trim());
        setEntrega3SyncState(next);
        return next;
      } finally {
        setIsE3Syncing(false);
      }
    },
    [entrega3SyncState.data]
  );

  const resetEntrega3Baseline = React.useCallback(() => {
    const base = clearEntrega3SavedState();
    setE3SheetsUrl('');
    setEntrega3SyncState(base);
    return base;
  }, []);

  // Entrega 4 Independent Sync State (Canal C) & Cross-Metrics E2+E3->E4
  const [entrega4SyncState, setEntrega4SyncState] = React.useState<Entrega4SyncState>(() =>
    loadSavedEntrega4State()
  );
  const [e4SheetsUrl, setE4SheetsUrl] = React.useState<string>(() => getSavedEntrega4SheetsUrl());
  const [isE4Syncing, setIsE4Syncing] = React.useState<boolean>(false);
  const [apuPriceOverrides, setApuPriceOverrides] = React.useState<Record<string, number>>(() =>
    loadSavedApuPriceOverrides()
  );
  const [reportCustomNotes, setReportCustomNotes] = React.useState<Record<string, string>>(() =>
    loadSavedReportNotes()
  );

  const entrega4CrossMetrics = React.useMemo(
    () =>
      computeEntrega4CrossMetrics(
        masterSyncResult,
        entrega3CrossMetrics,
        entrega4SyncState.data,
        apuPriceOverrides
      ),
    [masterSyncResult, entrega3CrossMetrics, entrega4SyncState.data, apuPriceOverrides]
  );

  const updateApuInsumoPrice = React.useCallback(
    (apuCode: string, insumoId: string, newPriceCOP: number) => {
      setApuPriceOverrides((prev) => {
        const next = { ...prev, [`${apuCode}::${insumoId}`]: Math.max(0, newPriceCOP) };
        saveApuPriceOverrides(next);
        return next;
      });
    },
    []
  );

  const resetApuPriceOverrides = React.useCallback(() => {
    setApuPriceOverrides({});
    saveApuPriceOverrides({});
  }, []);

  const updateReportChapterNote = React.useCallback((chapterId: string, note: string) => {
    setReportCustomNotes((prev) => {
      const next = { ...prev, [chapterId]: note };
      saveReportNotes(next);
      return next;
    });
  }, []);

  const importEntrega4Workbook = React.useCallback(
    (wb: XLSX.WorkBook, fileName: string) => {
      const next = parseEntrega4Workbook(wb, fileName, entrega4SyncState.data);
      setEntrega4SyncState(next);
      return next;
    },
    [entrega4SyncState.data]
  );

  const importEntrega4CSV = React.useCallback(
    (rawCSV: string, fileName: string) => {
      const next = parseEntrega4CSV(rawCSV, fileName, undefined, entrega4SyncState.data);
      setEntrega4SyncState(next);
      return next;
    },
    [entrega4SyncState.data]
  );

  const importEntrega4MSProjectXML = React.useCallback(
    (xmlString: string, fileName: string) => {
      const next = parseMSProjectXML(xmlString, fileName, entrega4SyncState.data);
      setEntrega4SyncState(next);
      return next;
    },
    [entrega4SyncState.data]
  );

  const syncEntrega4SheetsUrl = React.useCallback(
    async (url: string) => {
      setIsE4Syncing(true);
      try {
        const next = await syncEntrega4FromGoogleSheetsUrl(url, entrega4SyncState.data);
        setE4SheetsUrl(url.trim());
        setEntrega4SyncState(next);
        return next;
      } finally {
        setIsE4Syncing(false);
      }
    },
    [entrega4SyncState.data]
  );

  const resetEntrega4Baseline = React.useCallback(() => {
    const base = clearEntrega4SavedState();
    setE4SheetsUrl('');
    setApuPriceOverrides({});
    saveApuPriceOverrides({});
    setEntrega4SyncState(base);
    return base;
  }, []);

  // Hipervínculos OLED: Modal Inspector Multipestaña
  const [oledModalState, setOledModalState] = React.useState<OledModalState>({
    isOpen: false,
    activeSheet: 'cantidades',
    filterQuery: '',
    contextTitle: undefined
  });

  const openOledSheet = React.useCallback(
    (sheet: OledSheetTabId = 'cantidades', filterQuery: string = '', contextTitle?: string) => {
      setOledModalState({
        isOpen: true,
        activeSheet: sheet,
        filterQuery,
        contextTitle
      });
    },
    []
  );

  const closeOledModal = React.useCallback(() => {
    setOledModalState((prev) => ({ ...prev, isOpen: false }));
  }, []);

  const setOledSheetTab = React.useCallback((sheet: OledSheetTabId) => {
    setOledModalState((prev) => ({ ...prev, activeSheet: sheet }));
  }, []);

  const setOledFilterQuery = React.useCallback((q: string) => {
    setOledModalState((prev) => ({ ...prev, filterQuery: q }));
  }, []);

  // Navegación modular con descanso de memoria 3D
  const navigateToModuleWithLevel = React.useCallback((moduleId: 1 | 2 | 3 | 4 | 5 | ActiveDeliverySection, levelId: string, pause3D: boolean = true) => {
    setActive3DLevel(levelId);
    if (typeof moduleId === 'number') {
      setModuloActivo(moduleId);
    } else {
      setSeccionActiva(moduleId);
    }
    if (pause3D) {
      setIs3DModalOpen(false);
      setIs3DRenderingPaused(true);
    }
  }, [setModuloActivo, setSeccionActiva]);

  // Función para ejecutar sincronización del archivo maestro
  const runMasterAutoSync = React.useCallback(async () => {
    setIsAutoSyncing(true);
    try {
      const result = await checkAndApplyMasterQuantitiesUpdate();
      setMasterSyncResult(result);
      return result;
    } catch (err) {
      console.error('Error sincronizando archivo maestro:', err);
      return null;
    } finally {
      setIsAutoSyncing(false);
    }
  }, []);

  const syncFromSheetsUrl = React.useCallback(async (url: string) => {
    setIsAutoSyncing(true);
    try {
      const result = await syncFromGoogleSheetsUrl(url);
      setGoogleSheetsUrl(url.trim());
      setMasterSyncResult(result);
      return result;
    } finally {
      setIsAutoSyncing(false);
    }
  }, []);

  const disconnectSheetsUrl = React.useCallback(() => {
    clearSavedGoogleSheetsUrl();
    setGoogleSheetsUrl('');
    runMasterAutoSync();
  }, [runMasterAutoSync]);

  // Ejecución automática al montar la app (en segundo plano)
  React.useEffect(() => {
    runMasterAutoSync();
  }, [runMasterAutoSync]);

  // 1. Multi-User State (Arq. Constructor Sebastian Tabares, Edwin Vargas, Cristina Rios)
  const [allUsers, setAllUsers] = React.useState<UserProfile[]>(() => {
    try {
      const saved = localStorage.getItem('construnalmed_users_v2');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.some((u) => u.name.includes('Sebastian Tabares') || u.name.includes('Edwin Vargas'))) {
          return parsed;
        }
      }
    } catch (e) {
      console.warn(e);
    }
    return INITIAL_USERS;
  });

  const [currentUser, setCurrentUser] = React.useState<UserProfile>(() => {
    try {
      const saved = localStorage.getItem('construnalmed_active_user_v2');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed?.name && (parsed.name.includes('Sebastian Tabares') || parsed.name.includes('Edwin Vargas') || parsed.name.includes('Cristina Rios'))) {
          return parsed;
        }
      }
    } catch (e) {
      console.warn(e);
    }
    return INITIAL_USERS[0];
  });

  React.useEffect(() => {
    try {
      localStorage.setItem('construnalmed_users_v2', JSON.stringify(allUsers));
    } catch (e) {
      console.warn(e);
    }
  }, [allUsers]);

  React.useEffect(() => {
    try {
      localStorage.setItem('construnalmed_active_user_v2', JSON.stringify(currentUser));
    } catch (e) {
      console.warn(e);
    }
  }, [currentUser]);

  const addUser = React.useCallback((user: UserProfile) => {
    setAllUsers((prev) => [...prev, user]);
  }, []);

  // 2. Multi-Project State (Sonora Montana is the primary project with full 1.3 module)
  const [projects, setProjects] = React.useState<ProjectData[]>(() => {
    try {
      const saved = localStorage.getItem('construnalmed_projects_v2');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          // Ensure first project is explicitly Sonora Montana with correct details
          return parsed.map((p, idx) =>
            idx === 0
              ? {
                  ...p,
                  id: 'sonora-montana',
                  name: 'Sonora Montana',
                  code: p.code || 'SM-ET1',
                  createdBy: p.createdBy || 'Arq. Constructor Sebastian Tabares',
                  files: p.files && p.files.length > 0 ? p.files : INITIAL_FILES,
                }
              : p
          );
        }
      }
    } catch (e) {
      console.warn(e);
    }
    return [INITIAL_PROJECT];
  });

  const [activeProjectId, setActiveProjectIdRaw] = React.useState<string>(() => {
    try {
      const saved = localStorage.getItem('construnalmed_active_project_id_v2');
      if (saved) return saved;
    } catch (e) {
      console.warn(e);
    }
    return INITIAL_PROJECT.id;
  });

  const activeProject = React.useMemo(() => {
    return projects.find((p) => p.id === activeProjectId) || projects[0] || INITIAL_PROJECT;
  }, [projects, activeProjectId]);

  // 3. Isolated Progress Map per Project (Clean for new projects, preserved for Sonora Montana)
  const [progressMap, setProgressMap] = React.useState<Record<string, WorkPackageProgress>>(() => {
    try {
      const savedMap = localStorage.getItem(`edt_progress_${activeProjectId}`);
      if (savedMap) return JSON.parse(savedMap);
    } catch (e) {
      console.warn(e);
    }
    return activeProject.progressMap || {};
  });

  // Switch active project and load that project's independent progress map
  const setActiveProjectId = React.useCallback((newId: string) => {
    // 1. Save current progress map to active project
    setProjects((prev) =>
      prev.map((proj) =>
        proj.id === activeProjectId
          ? { ...proj, progressMap, lastModified: new Date().toISOString().split('T')[0] }
          : proj
      )
    );

    // 2. Switch ID
    setActiveProjectIdRaw(newId);

    // 3. Load incoming project's progress map
    const targetProj = projects.find((p) => p.id === newId);
    if (targetProj) {
      setProgressMap(targetProj.progressMap || {});
    } else {
      setProgressMap({});
    }
  }, [activeProjectId, progressMap, projects]);

  // Synchronize localStorage
  React.useEffect(() => {
    try {
      localStorage.setItem('construnalmed_projects_v2', JSON.stringify(projects));
      localStorage.setItem('construnalmed_active_project_id_v2', activeProjectId);
      localStorage.setItem(`edt_progress_${activeProjectId}`, JSON.stringify(progressMap));
    } catch (e) {
      console.warn(e);
    }
  }, [projects, activeProjectId, progressMap]);

  const updateProgress = React.useCallback((code: string, progress: WorkPackageProgress) => {
    setProgressMap((prev) => {
      const next = { ...prev, [code]: progress };
      // Keep project.progressMap updated
      setProjects((allProj) =>
        allProj.map((proj) =>
          proj.id === activeProjectId
            ? { ...proj, progressMap: next, lastModified: new Date().toISOString().split('T')[0] }
            : proj
        )
      );
      return next;
    });
  }, [activeProjectId]);

  const bulkUpdateProgress = React.useCallback((updates: Record<string, WorkPackageProgress>) => {
    setProgressMap((prev) => {
      const next = { ...prev, ...updates };
      setProjects((allProj) =>
        allProj.map((proj) =>
          proj.id === activeProjectId
            ? { ...proj, progressMap: next, lastModified: new Date().toISOString().split('T')[0] }
            : proj
        )
      );
      return next;
    });
  }, [activeProjectId]);

  const resetAllProgress = React.useCallback(() => {
    setProgressMap({});
    setProjects((allProj) =>
      allProj.map((proj) =>
        proj.id === activeProjectId
          ? { ...proj, progressMap: {}, lastModified: new Date().toISOString().split('T')[0] }
          : proj
      )
    );
    try {
      localStorage.removeItem(`edt_progress_${activeProjectId}`);
    } catch (e) {
      console.warn(e);
    }
  }, [activeProjectId]);

  // Project Files
  const projectFiles = React.useMemo(() => {
    return activeProject.files || [];
  }, [activeProject]);

  const addProjectFile = React.useCallback((fileData: Omit<ProjectFile, 'id' | 'uploadDate'>) => {
    const newFile: ProjectFile = {
      ...fileData,
      id: `file-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      uploadDate: new Date().toISOString().split('T')[0],
    };

    setProjects((prev) =>
      prev.map((proj) => {
        if (proj.id === activeProjectId) {
          return {
            ...proj,
            files: [newFile, ...(proj.files || [])],
            lastModified: new Date().toISOString().split('T')[0],
          };
        }
        return proj;
      })
    );
  }, [activeProjectId]);

  const deleteProjectFile = React.useCallback((fileId: string) => {
    setProjects((prev) =>
      prev.map((proj) => {
        if (proj.id === activeProjectId) {
          return {
            ...proj,
            files: (proj.files || []).filter((f) => f.id !== fileId),
            lastModified: new Date().toISOString().split('T')[0],
          };
        }
        return proj;
      })
    );
  }, [activeProjectId]);

  // Create New Project with Clean Technical Data & 100% Operational Module 1.3
  const createNewProject = React.useCallback((data: { 
    name: string; 
    code: string; 
    stage: string; 
    description: string; 
    location?: string;
    templateType?: 'sonora-montana' | 'clean';
  }) => {
    const newId = `prj-${Date.now()}`;
    const newProj: ProjectData = {
      id: newId,
      name: data.name,
      code: data.code,
      stage: data.stage,
      location: data.location || 'Colombia',
      description: data.description,
      createdAt: new Date().toISOString().split('T')[0],
      lastModified: new Date().toISOString().split('T')[0],
      createdBy: currentUser.name,
      progressMap: {}, // Starts 100% clean (0% progress)
      files: [],       // Starts clean
      templateType: data.templateType || 'sonora-montana',
    };

    setProjects((prev) => [...prev, newProj]);
    setActiveProjectIdRaw(newId);
    setProgressMap({}); // Clean slate for the new project
  }, [currentUser.name]);

  // Export Project to PC as .construnalmed.json
  const exportProjectToPC = React.useCallback((targetProjectId?: string) => {
    const projToExport = targetProjectId 
      ? projects.find((p) => p.id === targetProjectId) || activeProject 
      : activeProject;

    const exportPayload = {
      version: '2.0-construnalmed',
      exportedAt: new Date().toISOString(),
      exportedBy: currentUser.name,
      exportedByRole: currentUser.role,
      project: {
        ...projToExport,
        progressMap: projToExport.id === activeProjectId ? progressMap : projToExport.progressMap,
      },
    };

    const jsonString = JSON.stringify(exportPayload, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const safeCode = projToExport.code.toLowerCase().replace(/[^a-z0-9_-]/g, '_');
    const dateStr = new Date().toISOString().split('T')[0];
    
    const a = document.createElement('a');
    a.href = url;
    a.download = `CONSTRUNALMED_${safeCode}_${dateStr}.construnalmed.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [projects, activeProject, activeProjectId, progressMap, currentUser]);

  // Import Project from PC file content
  const importProjectFromPC = React.useCallback((jsonString: string): boolean => {
    try {
      const data = JSON.parse(jsonString);
      const incomingProject: ProjectData = data.project || data;

      if (!incomingProject.id || !incomingProject.name) {
        console.error('Formato de proyecto inválido');
        return false;
      }

      setProjects((prev) => {
        const index = prev.findIndex((p) => p.id === incomingProject.id);
        if (index >= 0) {
          const updated = [...prev];
          updated[index] = incomingProject;
          return updated;
        }
        return [...prev, incomingProject];
      });

      setActiveProjectIdRaw(incomingProject.id);
      setProgressMap(incomingProject.progressMap || {});
      return true;
    } catch (e) {
      console.error('Error importando proyecto:', e);
      return false;
    }
  }, []);

  // Compute live shared statistics for the active project
  const stats = React.useMemo<ProjectStats>(() => {
    const allNodeKeys = Object.keys(NODES);
    const totalNodes = allNodeKeys.length;

    const workPackages = allNodeKeys.filter((code) => {
      const node = NODES[code];
      return node && node.depth >= 3;
    });

    const statusCounts = {
      noIniciado: 0,
      enProceso: 0,
      enInspeccion: 0,
      liberado: 0,
    };

    let totalProgressSum = 0;
    let registeredProgressCount = 0;

    const macroStats: ProjectStats['macroStats'] = {
      F0: { code: 'F0', name: PHASES.F0.name, total: 0, progress: 0, liberados: 0, enProceso: 0 },
      F1: { code: 'F1', name: PHASES.F1.name, total: 0, progress: 0, liberados: 0, enProceso: 0 },
      F2: { code: 'F2', name: PHASES.F2.name, total: 0, progress: 0, liberados: 0, enProceso: 0 },
      F3: { code: 'F3', name: PHASES.F3.name, total: 0, progress: 0, liberados: 0, enProceso: 0 },
    };

    workPackages.forEach((code) => {
      const p = progressMap[code];
      const percent = p ? p.progressPercent : 0;
      const status = p ? p.status : 'No iniciado';

      if (p) registeredProgressCount++;
      totalProgressSum += percent;

      if (status === 'Liberado') statusCounts.liberado++;
      else if (status === 'En inspección') statusCounts.enInspeccion++;
      else if (status === 'En proceso') statusCounts.enProceso++;
      else statusCounts.noIniciado++;

      let macroKey = 'F0';
      if (code.startsWith('1.')) macroKey = 'F1';
      else if (code.startsWith('2.')) macroKey = 'F2';
      else if (code.startsWith('3.')) macroKey = 'F3';
      else if (code.startsWith('0.')) macroKey = 'F0';

      if (macroStats[macroKey]) {
        macroStats[macroKey].total++;
        macroStats[macroKey].progress += percent;
        if (status === 'Liberado') macroStats[macroKey].liberados++;
        if (status === 'En proceso' || status === 'En inspección') macroStats[macroKey].enProceso++;
      }
    });

    Object.keys(macroStats).forEach((k) => {
      const m = macroStats[k];
      m.progress = m.total > 0 ? Math.round(m.progress / m.total) : 0;
    });

    const averageProgress = workPackages.length > 0 ? Math.round(totalProgressSum / workPackages.length) : 0;

    return {
      totalNodes,
      totalWorkPackages: workPackages.length,
      registeredProgressCount,
      averageProgress,
      statusCounts,
      macroStats,
    };
  }, [progressMap]);

  return (
    <SharedDataContext.Provider
      value={{
        progressMap,
        updateProgress,
        bulkUpdateProgress,
        resetAllProgress,
        selectedCode,
        setSelectedCode,
        stats,

        // Projects & Users & Files
        projects,
        activeProjectId,
        activeProject,
        setActiveProjectId,
        createNewProject,
        exportProjectToPC,
        importProjectFromPC,

        currentUser,
        setCurrentUser,
        allUsers,
        addUser,

        projectFiles,
        addProjectFile,
        deleteProjectFile,
        previewFile,
        setPreviewFile,

        isProjectModalOpen,
        setIsProjectModalOpen,

        isFolderTreeModalOpen,
        setIsFolderTreeModalOpen,

        // Active Navigation Delivery & Module (Entrega 1 y Entrega 2)
        seccionActiva,
        setSeccionActiva,
        moduloActivo,
        setModuloActivo,

        // 3D Building Viewer & Bidirectional Selection
        active3DLevel,
        setActive3DLevel,
        hovered3DLevel,
        setHovered3DLevel,
        is3DModalOpen,
        setIs3DModalOpen,
        is3DRenderingPaused,
        setIs3DRenderingPaused,
        navigateToModuleWithLevel,

        // Master Quantities Auto-Sync & Google Sheets URL (Entrega 2)
        masterSyncResult,
        setMasterSyncResult,
        isAutoSyncing,
        runMasterAutoSync,
        googleSheetsUrl,
        syncFromSheetsUrl,
        disconnectSheetsUrl,

        // Entrega 3 Independent Sync & Cross-Metrics
        entrega3SyncState,
        entrega3CrossMetrics,
        isE3Syncing,
        e3SheetsUrl,
        importEntrega3Workbook,
        importEntrega3CSV,
        syncEntrega3SheetsUrl,
        resetEntrega3Baseline,

        // Entrega 4 Independent Sync (Canal C) & Cross-Metrics
        entrega4SyncState,
        entrega4CrossMetrics,
        isE4Syncing,
        e4SheetsUrl,
        apuPriceOverrides,
        updateApuInsumoPrice,
        resetApuPriceOverrides,
        reportCustomNotes,
        updateReportChapterNote,
        importEntrega4Workbook,
        importEntrega4CSV,
        importEntrega4MSProjectXML,
        syncEntrega4SheetsUrl,
        resetEntrega4Baseline,

        // Hipervínculos OLED
        oledModalState,
        openOledSheet,
        closeOledModal,
        setOledSheetTab,
        setOledFilterQuery
      }}
    >
      {children}
    </SharedDataContext.Provider>
  );
};

export const useSharedData = () => {
  const context = React.useContext(SharedDataContext);
  if (!context) {
    throw new Error('useSharedData must be used within a SharedDataProvider');
  }
  return context;
};
