/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface RebarShapeSvgProps {
  shapeCode: string;
  dims?: { a: number; b?: number; c?: number; d?: number; gancho?: number };
  width?: number;
  height?: number;
  strokeColor?: string;
  showLabels?: boolean;
}

export default function RebarShapeSvg({
  shapeCode,
  dims = { a: 1.0 },
  width = 90,
  height = 50,
  strokeColor = '#3b82f6',
  showLabels = false
}: RebarShapeSvgProps) {
  const strokeWidth = 3;

  switch (shapeCode) {
    case '01': // Barra Recta
      return (
        <svg width={width} height={height} viewBox="0 0 100 50" className="overflow-visible select-none">
          <line x1="15" y1="25" x2="85" y2="25" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" />
          <circle cx="15" cy="25" r="2.5" fill={strokeColor} />
          <circle cx="85" cy="25" r="2.5" fill={strokeColor} />
          {showLabels && (
            <text x="50" y="18" fill="#94a3b8" fontSize="10" textAnchor="middle" fontFamily="monospace">
              A={dims.a}m
            </text>
          )}
        </svg>
      );

    case '02': // Pata / Escuadra en L
      return (
        <svg width={width} height={height} viewBox="0 0 100 50" className="overflow-visible select-none">
          <polyline points="15,40 15,15 85,15" fill="none" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="15" cy="40" r="2.5" fill={strokeColor} />
          <circle cx="85" cy="15" r="2.5" fill={strokeColor} />
          {showLabels && (
            <>
              <text x="50" y="10" fill="#94a3b8" fontSize="10" textAnchor="middle" fontFamily="monospace">A={dims.a}m</text>
              <text x="8" y="32" fill="#94a3b8" fontSize="9" textAnchor="end" fontFamily="monospace">B={dims.b || 0.4}m</text>
            </>
          )}
        </svg>
      );

    case '03': // Doble Escuadra en U
      return (
        <svg width={width} height={height} viewBox="0 0 100 50" className="overflow-visible select-none">
          <polyline points="15,12 15,38 85,38 85,12" fill="none" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="15" cy="12" r="2.5" fill={strokeColor} />
          <circle cx="85" cy="12" r="2.5" fill={strokeColor} />
          {showLabels && (
            <>
              <text x="50" y="48" fill="#94a3b8" fontSize="9" textAnchor="middle" fontFamily="monospace">A={dims.a}m</text>
              <text x="10" y="25" fill="#94a3b8" fontSize="8" textAnchor="end" fontFamily="monospace">B</text>
              <text x="90" y="25" fill="#94a3b8" fontSize="8" textAnchor="start" fontFamily="monospace">C</text>
            </>
          )}
        </svg>
      );

    case '04': // Estribo Cerrado con ganchos 135°
      return (
        <svg width={width} height={height} viewBox="0 0 100 50" className="overflow-visible select-none">
          {/* Rectángulo base */}
          <rect x="25" y="10" width="50" height="30" rx="3" fill="none" stroke={strokeColor} strokeWidth={strokeWidth} />
          {/* Ganchos a 135° en esquina sup izq */}
          <line x1="25" y1="18" x2="33" y2="25" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="33" y1="10" x2="26" y2="17" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" />
          {showLabels && (
            <>
              <text x="50" y="8" fill="#94a3b8" fontSize="9" textAnchor="middle" fontFamily="monospace">A={dims.a}m</text>
              <text x="80" y="28" fill="#94a3b8" fontSize="9" textAnchor="start" fontFamily="monospace">B={dims.b}m</text>
              <text x="20" y="32" fill="#10b981" fontSize="8" textAnchor="end" fontFamily="monospace">135°</text>
            </>
          )}
        </svg>
      );

    case '05': // Grapa Sísmica
      return (
        <svg width={width} height={height} viewBox="0 0 100 50" className="overflow-visible select-none">
          <polyline points="20,32 15,25 85,25 90,18" fill="none" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
          {showLabels && (
            <text x="50" y="18" fill="#94a3b8" fontSize="9" textAnchor="middle" fontFamily="monospace">A={dims.a}m</text>
          )}
        </svg>
      );

    case '06': // Bastón
      return (
        <svg width={width} height={height} viewBox="0 0 100 50" className="overflow-visible select-none">
          <path d="M 85 25 L 25 25 A 8 8 0 0 1 17 17 L 17 12" fill="none" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" />
          {showLabels && (
            <text x="55" y="20" fill="#94a3b8" fontSize="9" textAnchor="middle" fontFamily="monospace">A={dims.a}m</text>
          )}
        </svg>
      );

    case '07': // Z / Quiebre
      return (
        <svg width={width} height={height} viewBox="0 0 100 50" className="overflow-visible select-none">
          <polyline points="15,15 45,15 55,35 85,35" fill="none" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
          {showLabels && (
            <text x="50" y="10" fill="#94a3b8" fontSize="9" textAnchor="middle" fontFamily="monospace">Z={dims.a}m</text>
          )}
        </svg>
      );

    case '08': // Aro Circular de Pila / Caisson
      return (
        <svg width={width} height={height} viewBox="0 0 100 50" className="overflow-visible select-none">
          <circle cx="50" cy="25" r="18" fill="none" stroke={strokeColor} strokeWidth={strokeWidth} strokeDasharray="3 0" />
          {/* Traslapo de aro */}
          <path d="M 40 10 A 18 18 0 0 1 60 10" fill="none" stroke="#10b981" strokeWidth="2.5" />
          {showLabels && (
            <text x="50" y="28" fill="#94a3b8" fontSize="9" textAnchor="middle" fontFamily="monospace">Ø={dims.a}m</text>
          )}
        </svg>
      );

    default:
      return (
        <svg width={width} height={height} viewBox="0 0 100 50" className="overflow-visible select-none">
          <line x1="20" y1="25" x2="80" y2="25" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" />
        </svg>
      );
  }
}
