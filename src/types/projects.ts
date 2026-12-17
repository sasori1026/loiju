import { WorkPackageProgress } from '../types';

export type UserRole = 
  | 'Arq. Constructor'
  | 'Director de Proyecto'
  | 'Ingeniero Residente'
  | 'Interventoría & Control Calidad'
  | 'Especialista BIM / EDT'
  | 'Contratista de Obra';

export interface UserProfile {
  id: string;
  name: string;
  role: UserRole;
  email: string;
  avatarColor: string;
  department: string;
}

export type FileCategory = 
  | 'plano' 
  | 'especificacion' 
  | 'formato' 
  | 'presupuesto' 
  | 'fotografia' 
  | 'informe'
  | 'memoria';

export type FileType = 'image' | 'pdf' | 'document' | 'spreadsheet' | 'link';

export interface ProjectFile {
  id: string;
  name: string;
  moduleKey: string; // e.g. '1.1', '1.2', '1.4', '1.5', 'modulo-2', 'modulo-3', 'modulo-4', 'modulo-5'
  category: FileCategory;
  type: FileType;
  url?: string; // base64 data url or public url
  thumbnail?: string;
  externalLink?: string; // e.g. Google Drive, BIM 360, Autodesk Viewer, OneDrive, Dropbox, etc.
  size?: string;
  uploadDate: string;
  author: string;
  authorRole?: string;
  description?: string;
  tags?: string[];
  // For "Vista previa tipo impresión" (simulated printable technical sheet / memo / inspection report)
  printableContent?: {
    projectTitle: string;
    documentCode: string;
    revision: string;
    date: string;
    approvedBy: string;
    summary: string;
    sections: {
      title: string;
      body: string;
      items?: string[];
    }[];
    table?: {
      headers: string[];
      rows: string[][];
    };
    notes?: string;
  };
}

export interface ProjectData {
  id: string;
  name: string;
  code: string;
  stage: string;
  location: string;
  description: string;
  createdAt: string;
  lastModified: string;
  createdBy: string;
  totalArea?: string;
  budgetEstimated?: string;
  progressMap: Record<string, WorkPackageProgress>;
  files: ProjectFile[];
  templateType?: 'sonora-montana' | 'clean';
}
