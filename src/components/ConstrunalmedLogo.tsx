import React from 'react';

interface ConstrunalmedLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'full' | 'icon' | 'badge';
  withGlow?: boolean;
}

export const ConstrunalmedLogo: React.FC<ConstrunalmedLogoProps> = ({
  className = '',
  size = 'md',
  variant = 'icon',
  withGlow = true,
}) => {
  const sizeMap = {
    sm: { box: 'w-7 h-7', iconSize: 28, text: 'text-xs' },
    md: { box: 'w-10 h-10', iconSize: 40, text: 'text-sm' },
    lg: { box: 'w-14 h-14', iconSize: 56, text: 'text-lg' },
    xl: { box: 'w-20 h-20', iconSize: 80, text: 'text-2xl' },
  };

  const dim = sizeMap[size];

  return (
    <div className={`relative inline-flex items-center justify-center select-none ${className}`}>
      {withGlow && (
        <div className="absolute inset-0 bg-blue-500/25 blur-xl rounded-2xl pointer-events-none transform scale-125" />
      )}
      
      {/* Precision Geometric Isometric Vector Emblem */}
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${dim.box} relative z-10 drop-shadow-md`}
      >
        <defs>
          {/* Gradients */}
          <linearGradient id="cnm_top_facet" x1="50" y1="8" x2="50" y2="46" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#60A5FA" />
            <stop offset="100%" stopColor="#2563EB" />
          </linearGradient>

          <linearGradient id="cnm_left_facet" x1="14" y1="28" x2="50" y2="88" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1E3A8A" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>

          <linearGradient id="cnm_right_facet" x1="50" y1="46" x2="86" y2="88" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#1D4ED8" />
          </linearGradient>

          <linearGradient id="cnm_core_glow" x1="50" y1="35" x2="50" y2="65" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#0284C7" />
          </linearGradient>

          <linearGradient id="cnm_accent_gold" x1="30" y1="20" x2="70" y2="80" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#D97706" />
          </linearGradient>
        </defs>

        {/* Outer Isometric Monolithic Prism (Structural Architecture) */}
        {/* Top Facet (Slab / Roof Level) */}
        <path
          d="M 50 10 L 86 28 L 50 46 L 14 28 Z"
          fill="url(#cnm_top_facet)"
        />

        {/* Left Structural Shear Wall (Hormigón & Cimentación) */}
        <path
          d="M 14 28 L 50 46 L 50 86 L 14 68 Z"
          fill="url(#cnm_left_facet)"
        />

        {/* Right Structural Facade (Módulo Industrializado) */}
        <path
          d="M 50 46 L 86 28 L 86 68 L 50 86 Z"
          fill="url(#cnm_right_facet)"
        />

        {/* Precision Internal Matrix Lines (Retícula Modular WBS / Coordenadas) */}
        {/* Top slab grid lines */}
        <path
          d="M 32 19 L 68 37"
          stroke="#93C5FD"
          strokeWidth="1.2"
          strokeDasharray="2 1.5"
          strokeOpacity="0.8"
        />
        <path
          d="M 68 19 L 32 37"
          stroke="#93C5FD"
          strokeWidth="1.2"
          strokeDasharray="2 1.5"
          strokeOpacity="0.8"
        />

        {/* Vertical Modular Construction Joints (Niveles / Entre-pisos) */}
        <path
          d="M 14 48 L 50 66 L 86 48"
          stroke="#FFFFFF"
          strokeWidth="1.5"
          strokeOpacity="0.5"
        />

        {/* Center Golden Construction Origin Coordinate Point */}
        <circle cx="50" cy="46" r="3.5" fill="url(#cnm_accent_gold)" stroke="#FFFFFF" strokeWidth="1" />

        {/* Stylized "C" and "N" Micro Geometries for Construnalmed */}
        {/* Dynamic Cantilever Overhang (Ingeniería de Avanzada) */}
        <path
          d="M 40 56 L 50 62 L 60 56 L 50 50 Z"
          fill="url(#cnm_core_glow)"
          stroke="#7DD3FC"
          strokeWidth="0.8"
        />
      </svg>
    </div>
  );
};
