import { WorkPackageProgress } from '../types';

export interface ProjectStats {
  totalNodes: number;
  totalWorkPackages: number;
  registeredProgressCount: number;
  averageProgress: number;
  statusCounts: {
    noIniciado: number;
    enProceso: number;
    enInspeccion: number;
    liberado: number;
  };
  macroStats: Record<string, {
    code: string;
    name: string;
    total: number;
    progress: number;
    liberados: number;
    enProceso: number;
  }>;
}

export type ModuleId = 'caso-estudio' | 'modulo-2' | 'modulo-3' | 'modulo-4' | 'modulo-5';

export interface ModuleConfig {
  id: ModuleId;
  name: string;
  badge?: string;
  description: string;
  iconName: string;
  isAvailable: boolean;
}
