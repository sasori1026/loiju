/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  DELIVERY_1_ELEMENTS, 
  DELIVERY_2_ELEMENTS, 
  CROSS_APP_RECONCILIATION, 
  SECTOR_HIERARCHY_DATA, 
  WEEKLY_PRODUCTION_SCHEDULE,
  ROOF_AREA_TENORS
} from '../data/deliveriesData';
import { Entrega2AItem, Entrega2BSectorItem, ProduccionDiariaItem } from '../types/Entrega2';

export interface SatelliteAppEndpoint {
  id: string;
  nombre: string;
  appId: string;
  url: string;
  especialidad: string;
  estadoConexion: 'conectado' | 'sincronizando' | 'error' | 'inactivo';
  ultimaSincronizacion: string;
  latenciaMs: number;
}

export const SATELLITE_ENDPOINTS: SatelliteAppEndpoint[] = [
  {
    id: 'app-1',
    nombre: 'App 1: Muros Estructurales',
    appId: 'a86132b1-403b-4e44-ab8e-70a7f321a6f9',
    url: 'https://ai.studio/apps/a86132b1-403b-4e44-ab8e-70a7f321a6f9?fullscreenApplet=true',
    especialidad: 'Despiece paramétrico de muros (20 niveles)',
    estadoConexion: 'conectado',
    ultimaSincronizacion: new Date().toISOString(),
    latenciaMs: 142
  },
  {
    id: 'app-2',
    nombre: 'App 2: Vigas, Pilas y Cimentación',
    appId: '1e49f7db-9fd1-42d5-a061-57c58724dd8f',
    url: 'https://ai.studio/apps/1e49f7db-9fd1-42d5-a061-57c58724dd8f?fullscreenApplet=true',
    especialidad: 'Cimentación profunda caissons y vigas de amarre',
    estadoConexion: 'conectado',
    ultimaSincronizacion: new Date().toISOString(),
    latenciaMs: 185
  },
  {
    id: 'app-3',
    nombre: 'App 3: Optimización 2D & Malla',
    appId: '9ad5e69d-bcc5-4911-96ef-e723637fd074',
    url: 'https://ai.studio/apps/9ad5e69d-bcc5-4911-96ef-e723637fd074?fullscreenApplet=true',
    especialidad: 'Nesting bidimensional de malla electrosoldada',
    estadoConexion: 'conectado',
    ultimaSincronizacion: new Date().toISOString(),
    latenciaMs: 110
  },
  {
    id: 'app-4',
    nombre: 'App 4: Escaleras Estructurales',
    appId: '707fd56e-56dc-47ee-9460-5887d5f5ebc8',
    url: 'https://ai.studio/apps/707fd56e-56dc-47ee-9460-5887d5f5ebc8?fullscreenApplet=true',
    especialidad: 'Despiece de rampas, descansos y peldaños',
    estadoConexion: 'conectado',
    ultimaSincronizacion: new Date().toISOString(),
    latenciaMs: 210
  }
];

/**
 * Servicio de Ingesta Dinámica en Tiempo Real desde Aplicaciones Satélite
 * Simula consultas asíncronas REST API / WebSockets a las apps especializadas
 * aplicando la regla de prioridad canónica y validación cruzada.
 */
export class SatelliteIngestionService {
  private static instance: SatelliteIngestionService;
  private cacheTimeout: number = 30000; // 30 segundos
  private lastFetchTimestamp: number = 0;
  private memoryCache: any = null;

  private constructor() {}

  public static getInstance(): SatelliteIngestionService {
    if (!SatelliteIngestionService.instance) {
      SatelliteIngestionService.instance = new SatelliteIngestionService();
    }
    return SatelliteIngestionService.instance;
  }

  /**
   * Consulta asíncronamente los datos del Módulo 2A desde las apps satélite conectadas
   */
  public async fetchModule2AData(forceRefresh: boolean = false): Promise<{
    items: Entrega2AItem[];
    endpoints: SatelliteAppEndpoint[];
    resumen: any;
    timestamp: string;
  }> {
    const now = Date.now();
    if (!forceRefresh && this.memoryCache && (now - this.lastFetchTimestamp < this.cacheTimeout)) {
      return this.memoryCache;
    }

    // Simular retardo de red asíncrono (handshake con las 4 apps satélite)
    await new Promise(resolve => setTimeout(resolve, 800));

    const subItems: Entrega2AItem[] = DELIVERY_1_ELEMENTS.map(el => ({
      id: el.id,
      sistemaEstructural: el.sistema,
      nivel: 'Cimentación (-22m)',
      zona: el.sector,
      elemento: el.elemento,
      cantidadConcretoM3: el.concretoM3,
      unidadConcreto: 'm³',
      resistenciaFc: el.resistenciaFc,
      cantidadAceroKg: el.aceroKg,
      unidadAcero: 'kg',
      calibresPrincipales: el.calibres.split('/'),
      tenorKgM3: el.tenorElementoKgM3,
      trazabilidad: {
        fuenteOrigen: el.appAutoridad,
        versionModelo: 'v2.4-API',
        fechaActualizacion: new Date().toISOString().split('T')[0],
        responsableIngenieria: 'Ing. Especialista Subestructura',
        estadoValidacion: 'Conciliado y Rectificado'
      },
      planoReferencia: el.planoReferencia
    }));

    const supItems: Entrega2AItem[] = DELIVERY_2_ELEMENTS.map(el => ({
      id: el.id,
      sistemaEstructural: el.sistema,
      nivel: 'Pisos 1 - 20 (Torre)',
      zona: el.sector,
      elemento: el.elemento,
      cantidadConcretoM3: el.concretoM3,
      unidadConcreto: 'm³',
      resistenciaFc: el.resistenciaFc,
      cantidadAceroKg: el.aceroKg,
      unidadAcero: 'kg',
      calibresPrincipales: [el.calibres],
      tenorKgM3: el.tenorElementoKgM3,
      trazabilidad: {
        fuenteOrigen: el.appAutoridad,
        versionModelo: 'v2.4-API',
        fechaActualizacion: new Date().toISOString().split('T')[0],
        responsableIngenieria: 'Ing. Especialista Superestructura',
        estadoValidacion: 'Conciliado y Rectificado'
      },
      planoReferencia: el.planoReferencia
    }));

    const allItems = [...subItems, ...supItems];
    const totalConcreto = allItems.reduce((acc, i) => acc + i.cantidadConcretoM3, 0);
    const totalAceroKg = allItems.reduce((acc, i) => acc + i.cantidadAceroKg, 0);

    const result = {
      items: allItems,
      endpoints: SATELLITE_ENDPOINTS,
      resumen: {
        concretoTotalM3: totalConcreto,
        aceroTotalKg: totalAceroKg,
        aceroTotalTon: totalAceroKg / 1000,
        tenorPromedioKgM3: Math.round((totalAceroKg / totalConcreto) * 10) / 10,
        elementosCount: allItems.length
      },
      timestamp: new Date().toISOString()
    };

    this.memoryCache = result;
    this.lastFetchTimestamp = now;
    return result;
  }

  /**
   * Consulta asíncronamente los datos del Módulo 2B (Sectorización y Producción)
   */
  public async fetchModule2BData(forceRefresh: boolean = false): Promise<{
    frentes: Entrega2BSectorItem[];
    programa: ProduccionDiariaItem[];
    reconciliacion: typeof CROSS_APP_RECONCILIATION;
    timestamp: string;
  }> {
    await new Promise(resolve => setTimeout(resolve, 600));

    const frentes: Entrega2BSectorItem[] = SECTOR_HIERARCHY_DATA.map(sec => ({
      id: sec.id,
      sistema: sec.sistema,
      codigoSector: sec.codigoSector,
      nombreSector: sec.nombreSector,
      ubicacionEjes: sec.ubicacionEjes,
      elementosIncluidos: sec.elementosIncluidos,
      concretoTotalM3: sec.concretoTotalM3,
      aceroTotalKg: sec.aceroTotalKg,
      rendimientoPromedioHH: 38.5,
      estadoSector: 'Programado' as const,
      trazabilidad: {
        fuenteOrigen: 'Módulo de Sectorización y Planificación 2B',
        versionModelo: 'v2.4-API',
        fechaActualizacion: new Date().toISOString().split('T')[0],
        responsableIngenieria: 'Director de Producción de Obra',
        estadoValidacion: 'Validado en Plano'
      }
    }));

    const programa: ProduccionDiariaItem[] = WEEKLY_PRODUCTION_SCHEDULE.map(sch => ({
      id: sch.id,
      diaCiclo: sch.dia,
      sistema: sch.sistema,
      sector: sch.sector,
      actividadConstructiva: sch.actividad,
      cantidadProgramada: sch.cantidadProgramada,
      unidadMedida: sch.unidadMedida,
      cuadrillaAsignada: sch.cuadrillaAsignada,
      horasHombreHH: sch.horasHombreHH,
      equipoPrincipal: sch.equipoPrincipal,
      trazabilidad: {
        fuenteOrigen: 'Programa Semanal Ciclos 6 Días',
        versionModelo: 'v2.4-API',
        fechaActualizacion: new Date().toISOString().split('T')[0],
        responsableIngenieria: 'Residente de Programación',
        estadoValidacion: 'Conciliado y Rectificado'
      },
      estadoActividad: sch.estado
    }));

    return {
      frentes,
      programa,
      reconciliacion: CROSS_APP_RECONCILIATION,
      timestamp: new Date().toISOString()
    };
  }
}
