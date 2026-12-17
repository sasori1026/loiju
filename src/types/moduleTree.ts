export interface SubmoduleNode {
  code: string;           // e.g. '1.1', '1.2', '2.1'
  id: string;             // e.g. 'presentacion', 'inventario', 'cronograma'
  title: string;          // e.g. 'Presentación y Ficha Técnica de la Obra'
  subtitle: string;
  folderPath: string;     // e.g. '/Modulo-01-Caso-Estudio/1.1-Presentacion/'
  iconName: string;
  hasInteractiveApp?: boolean;
  acceptedFileTypes: string[];
  description: string;
}

export interface ModuleNode {
  code: string;           // e.g. '01', '02'
  id: string;             // e.g. 'caso-estudio', 'planificacion'
  title: string;
  subtitle: string;
  badge: string;
  folderPath: string;     // e.g. '/Modulo-01-Caso-Estudio/'
  color: string;
  iconName: string;
  submodules: SubmoduleNode[];
}

export interface StoredProjectFile {
  id: string;
  projectId: string;
  moduleCode: string;     // e.g. '01'
  submoduleCode: string;  // e.g. '1.1'
  folderPath: string;     // e.g. '/Modulo-01-Caso-Estudio/1.1-Presentacion/'
  name: string;
  size: string;
  type: string;           // 'pptx' | 'pdf' | 'dwg' | 'xlsx' | 'image' | 'other'
  uploadDate: string;
  uploadedBy: string;
  dataUrl?: string;       // Optional Base64 payload or URL
  notes?: string;
  isDefaultPilotFile?: boolean;
}
