/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SectorizationNode } from '../types';

export const SECTORIZATION_DATA: SectorizationNode[] = [
  {
    id: 'AMB-SUB',
    code: 'C',
    name: 'SUBESTRUCTURA',
    type: 'ambito' as const,
    children: [
      {
        id: 'NIV-C',
        code: 'C',
        name: 'CIMENTACIÓN',
        type: 'nivel' as const,
        children: Array.from({ length: 8 }, (_, i) => ({
          id: `FRE-F0${i + 1}`,
          code: `F0${i + 1}`,
          name: `Frente F0${i + 1}`,
          type: 'frente' as const,
          children: [
            ...Array.from({ length: 5 }, (_, j) => ({
              id: `ELE-PIL-${(i * 5) + j + 1}`,
              code: `PIL-${String((i * 5) + j + 1).padStart(2, '0')}`,
              name: `Pila ${(i * 5) + j + 1}`,
              type: 'elemento' as const,
              metadata: {
                proyecto: 'Montaña',
                ambito: 'Subestructura',
                nivel: 'C',
                frente: `F0${i + 1}`,
                estado: 'Activo' as const,
                responsable: 'Maestro Cimentación'
              }
            })),
            {
              id: `ELE-CAB-${i + 1}`,
              code: `CAB-${String(i + 1).padStart(3, '0')}`,
              name: `Cabezal ${i + 1}`,
              type: 'elemento' as const,
              metadata: {
                proyecto: 'Montaña',
                ambito: 'Subestructura',
                nivel: 'C',
                frente: `F0${i + 1}`,
                estado: 'Activo' as const,
                responsable: 'Maestro Cimentación'
              }
            },
            {
              id: `ELE-VA-${i + 1}`,
              code: `VA-${String(i + 1).padStart(3, '0')}`,
              name: `Viga Amarre ${i + 1}`,
              type: 'elemento' as const,
              metadata: {
                proyecto: 'Montaña',
                ambito: 'Subestructura',
                nivel: 'C',
                frente: `F0${i + 1}`,
                estado: 'Activo' as const,
                responsable: 'Maestro Cimentación'
              }
            }
          ]
        }))
      }
    ]
  },
  {
    id: 'AMB-SUP',
    code: 'SUP',
    name: 'SUPERESTRUCTURA',
    type: 'ambito' as const,
    children: [
      ...Array.from({ length: 19 }, (_, i) => ({
        id: `NIV-N${String(i + 1).padStart(2, '0')}`,
        code: `N${String(i + 1).padStart(2, '0')}`,
        name: `Nivel ${String(i + 1).padStart(2, '0')}`,
        type: 'nivel' as const,
        children: ['S01', 'S02', 'S03', 'S04'].map(sec => ({
          id: `SEC-${sec}-N${i + 1}`,
          code: sec,
          name: `Sector ${sec}`,
          type: 'sector' as const,
          children: [
            { id: `ELE-COL-${sec}-N${i + 1}`, code: 'COL', name: 'Columnas', type: 'elemento' as const },
            { id: `ELE-VIG-${sec}-N${i + 1}`, code: 'VIG', name: 'Vigas', type: 'elemento' as const },
            { id: `ELE-LOS-${sec}-N${i + 1}`, code: 'LOS', name: 'Losas', type: 'elemento' as const },
            { id: `ELE-MUR-${sec}-N${i + 1}`, code: 'MUR', name: 'Muros', type: 'elemento' as const },
            { id: `ELE-NR-${sec}-N${i + 1}`, code: 'NR', name: 'Núcleo Rígido', type: 'elemento' as const },
            { id: `ELE-ESC-${sec}-N${i + 1}`, code: 'ESC', name: 'Escaleras', type: 'elemento' as const }
          ].map(ele => ({
            ...ele,
            metadata: {
              proyecto: 'Montaña',
              ambito: 'Superestructura',
              nivel: `N${String(i + 1).padStart(2, '0')}`,
              sector: sec,
              estado: 'Activo' as const,
              responsable: 'Residente Superestructura'
            }
          }))
        }))
      })),
      {
        id: 'NIV-CUB',
        code: 'CUB',
        name: 'CUBIERTA',
        type: 'nivel' as const,
        children: ['S01', 'S02'].map(sec => ({
          id: `SEC-${sec}-CUB`,
          code: sec,
          name: `Sector ${sec}`,
          type: 'sector' as const,
          children: [
             { id: `ELE-LOS-${sec}-CUB`, code: 'LOS', name: 'Losas', type: 'elemento' as const },
             { id: `ELE-MUR-${sec}-CUB`, code: 'MUR', name: 'Muros', type: 'elemento' as const }
          ].map(ele => ({
            ...ele,
            metadata: {
              proyecto: 'Montaña',
              ambito: 'Superestructura',
              nivel: 'CUB',
              sector: sec,
              estado: 'Activo' as const,
              responsable: 'Residente Superestructura'
            }
          }))
        }))
      }
    ]
  }
];
