/**
 * APPPAL ESTRUCTURAL - TORRE 1 MONTAÑA
 * ENTREGA 1 - SECCIÓN 1.3: FICHAS TÉCNICAS DE PRODUCTOS Y MATERIALES
 * Acero de Refuerzo y Concreto Estructural (Cemento, Arena, Grava, Aditivos y Agua)
 * Normativa: NSR-10 Título C · NTC 121 · NTC 174 · NTC 2289 · ASTM A706 · ACI 318
 */

import React, { useState } from 'react';
import { 
  FileText, 
  Layers, 
  FlaskConical, 
  Scale, 
  ShieldCheck, 
  Download, 
  CheckCircle2, 
  AlertTriangle, 
  Info, 
  Droplets, 
  Mountain, 
  Component, 
  Sparkles,
  Search,
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

interface MaterialSpec {
  id: string;
  categoria: 'concreto' | 'acero' | 'insumo';
  nombre: string;
  especificacion: string;
  normaTecnica: string;
  proveedorAutorizado: string;
  propiedadesMecanicas: { parametro: string; valor: string; unidad: string }[];
  criteriosAceptacion: string[];
  frecuenciaEnsayos: string;
  estadoLiberacion: 'Aprobado' | 'En Verificación' | 'Condicionado';
}

const MATERIAL_SPECS: MaterialSpec[] = [
  {
    id: 'MAT-CONC-21',
    categoria: 'concreto',
    nombre: 'Concreto Fluido f\'c = 21 MPa (3000 PSI)',
    especificacion: 'Concreto premezclado de alta manejabilidad para muros y losas del sistema industrializado tipo túnel. Asentamiento de cono de Abrams 7" a 9" para bombeo vertical.',
    normaTecnica: 'NSR-10 Capítulo C.5 · NTC 3318 · ASTM C94',
    proveedorAutorizado: 'Cementos Argos / Holcim Colombia',
    propiedadesMecanicas: [
      { parametro: 'Resistencia a la compresión (28 días)', valor: '21.0 (≥ 210)', unidad: 'MPa (kg/cm²)' },
      { parametro: 'Resistencia a edad temprana (14 horas)', valor: '≥ 8.5', unidad: 'MPa (desencofrado)' },
      { parametro: 'Módulo de Elasticidad (Ec)', valor: '17,872', unidad: 'MPa' },
      { parametro: 'Asentamiento (Slump)', valor: '8.0 ± 1.0', unidad: 'pulgadas' },
      { parametro: 'Relación Agua / Cemento (A/C)', valor: '0.48', unidad: 'adimensional' },
      { parametro: 'Masa Unitaria fresca', valor: '2,360 ± 50', unidad: 'kg/m³' }
    ],
    criteriosAceptacion: [
      'Promedio de cualquier grupo de 3 ensayos consecutivos de resistencia sea ≥ f\'c',
      'Ningún ensayo individual de resistencia se encuentre por debajo de f\'c en más de 3.5 MPa',
      'Temperatura de entrega entre 15°C y 32°C al momento de descarga en tolva',
      'Tiempo máximo desde mezcla en planta hasta vaciado completo inferior a 90 minutos'
    ],
    frecuenciaEnsayos: '1 juego de 4 probetas (cilindros 15x30 cm o 10x20 cm) por cada 40 m³ o por cada frente/losa diaria vaciada',
    estadoLiberacion: 'Aprobado'
  },
  {
    id: 'MAT-CONC-42',
    categoria: 'concreto',
    nombre: 'Concreto de Alta Resistencia f\'c = 42 MPa (6000 PSI) - Nudos Monolíticos',
    especificacion: 'Concreto de alta resistencia y baja permeabilidad para confinamiento de nudos losa-muro y zonas de transferencia de corte sismo-resistente en niveles inferiores.',
    normaTecnica: 'NSR-10 Capítulo C.21 / C.5 · NTC 3318',
    proveedorAutorizado: 'Cementos Argos / CEMEX',
    propiedadesMecanicas: [
      { parametro: 'Resistencia a la compresión (28 días)', valor: '42.0 (≥ 420)', unidad: 'MPa (kg/cm²)' },
      { parametro: 'Resistencia a 3 días', valor: '≥ 25.0', unidad: 'MPa' },
      { parametro: 'Módulo de Elasticidad (Ec)', valor: '25,270', unidad: 'MPa' },
      { parametro: 'Relación Agua / Material Cementante', valor: '0.36', unidad: 'adimensional' },
      { parametro: 'Asentamiento con superplastificante', valor: '7.5 ± 1.0', unidad: 'pulgadas' }
    ],
    criteriosAceptacion: [
      'Estricta trazabilidad de micro-sílice y aditivos reductores de agua tipo F',
      'Curado húmedo ininterrumpido mínimo durante 7 días continuos',
      'Verificación de curado y temperatura para mitigar retracción plástica'
    ],
    frecuenciaEnsayos: '1 juego de 6 probetas por cada viaje o elemento de confinamiento especial',
    estadoLiberacion: 'Aprobado'
  },
  {
    id: 'MAT-CEMENTO-UG',
    categoria: 'insumo',
    nombre: 'Cemento Hidráulico Tipo UG (Uso General)',
    especificacion: 'Cemento portland modificado de alto desempeño para producción y mezclas in-situ de concretos y morteros de pega/relleno.',
    normaTecnica: 'NTC 121 (Especificación por Desempeño) · ASTM C1157',
    proveedorAutorizado: 'Argos UG / Ultracem',
    propiedadesMecanicas: [
      { parametro: 'Densidad real', valor: '3.12 - 3.15', unidad: 'g/cm³' },
      { parametro: 'Finura Blaine', valor: '380 - 420', unidad: 'm²/kg' },
      { parametro: 'Tiempo de fraguado inicial', valor: '≥ 45', unidad: 'minutos (Vicat)' },
      { parametro: 'Tiempo de fraguado final', valor: '≤ 375', unidad: 'minutos (Vicat)' },
      { parametro: 'Resistencia a 28 días en mortero', valor: '≥ 28.0', unidad: 'MPa' }
    ],
    criteriosAceptacion: [
      'Sacos íntegros sin apelmazamiento, humedad o signos de hidratación previa',
      'Almacenamiento bajo carpa seca sobre estibas de madera a mínimo 15 cm del piso'
    ],
    frecuenciaEnsayos: 'Certificado de calidad del lote del fabricante cada 500 sacos',
    estadoLiberacion: 'Aprobado'
  },
  {
    id: 'MAT-AGR-ARENA',
    categoria: 'insumo',
    nombre: 'Arena Lavada de Río (Agregado Fino)',
    especificacion: 'Arena silícea limpia libre de arcillas y limos perjudiciales para bombeo continuo de mezclas de concreto fluido.',
    normaTecnica: 'NTC 174 · ASTM C33 · ASTM C142',
    proveedorAutorizado: 'Arenera Río Medellín / Triturados San Antonio',
    propiedadesMecanicas: [
      { parametro: 'Módulo de finura', valor: '2.72', unidad: 'adimensional (Rango 2.6 - 2.9)' },
      { parametro: 'Material más fino que tamiz No. 200', valor: '1.8', unidad: '% (Máximo 3.0%)' },
      { parametro: 'Equivalente de arena', valor: '82', unidad: '% (Mínimo 75%)' },
      { parametro: 'Absorción', valor: '1.45', unidad: '%' }
    ],
    criteriosAceptacion: [
      'Inexistencia de materia orgánica (colorimetría con NaOH estándar)',
      'Curva granulométrica continua que garantice manejabilidad en bomba de tubería'
    ],
    frecuenciaEnsayos: 'Granulometría y material pasante tamiz #200 cada 150 m³ recibidos',
    estadoLiberacion: 'Aprobado'
  },
  {
    id: 'MAT-AGR-GRAVA',
    categoria: 'insumo',
    nombre: 'Grava Triturada TM 1/2" y 3/4" (Agregado Grueso)',
    especificacion: 'Grava de trituración angular basáltica/ígnea seleccionada para concreto de formaleta túnel de espesores delgados (10 cm a 15 cm).',
    normaTecnica: 'NTC 174 · ASTM C33 · NTC 93',
    proveedorAutorizado: 'Cantera La Valeria / Triturados El Chocho',
    propiedadesMecanicas: [
      { parametro: 'Tamaño Máximo Nominal (TMN)', valor: '12.7 (1/2")', unidad: 'mm' },
      { parametro: 'Desgaste en Máquina de Los Ángeles', valor: '18.4', unidad: '% (Máximo 35%)' },
      { parametro: 'Densidad seca aparente', valor: '2.64', unidad: 'g/cm³' },
      { parametro: 'Índice de aplanamiento y alargamiento', valor: '≤ 12', unidad: '%' }
    ],
    criteriosAceptacion: [
      'Garantizar paso fluido entre parrillas de barras en muros y mallas electrosoldadas en losas',
      'Libre de partículas friables, carbón o agregados reactivos álcali-sílice'
    ],
    frecuenciaEnsayos: 'Granulometría y desgaste cada 200 m³ suministrados',
    estadoLiberacion: 'Aprobado'
  },
  {
    id: 'MAT-ADIT-SUPER',
    categoria: 'insumo',
    nombre: 'Aditivo Superplastificante de Alto Rango (Polímero)',
    especificacion: 'Aditivo reductor de agua de alto rango e hiperfluidificante base policarboxilato para concreto autocompactante/fluido de formaleta industrializada.',
    normaTecnica: 'ASTM C494 Tipo F y G · NTC 1299',
    proveedorAutorizado: 'Sika Colombia (Sika ViscoCrete) / Toxement',
    propiedadesMecanicas: [
      { parametro: 'Reducción de agua lograda', valor: '22 - 28', unidad: '%' },
      { parametro: 'Densidad a 20°C', valor: '1.08 ± 0.02', unidad: 'kg/L' },
      { parametro: 'Contenido de cloruros', valor: '< 0.1 (Exento)', unidad: '%' },
      { parametro: 'Compatibilidad cemento', valor: 'Total con Tipo UG y Tipo I', unidad: '-' }
    ],
    criteriosAceptacion: [
      'Mantener fluidez requerida durante 60 minutos sin segregación ni exudación excesiva',
      'Homogeneidad del producto en bidones sellados de fábrica'
    ],
    frecuenciaEnsayos: 'Certificado de lote por remesa e inspección visual de no sedimentación',
    estadoLiberacion: 'Aprobado'
  },
  {
    id: 'MAT-ACERO-BARRAS',
    categoria: 'acero',
    nombre: 'Barras Corrugadas Grado 60 fy = 420 MPa (NSR-10)',
    especificacion: 'Barras de acero de refuerzo soldables corrugadas para elementos de concreto con capacidad especial de disipación de energía (DES).',
    normaTecnica: 'NSR-10 Capítulo C.21 · NTC 2289 · ASTM A706 / A615',
    proveedorAutorizado: 'PazdelRío / Ternium / Gerdau Diaco',
    propiedadesMecanicas: [
      { parametro: 'Límite de fluencia real (fy)', valor: '420 a 540', unidad: 'MPa' },
      { parametro: 'Resistencia a la tracción (fu)', valor: '≥ 550 (fu/fy ≥ 1.25)', unidad: 'MPa' },
      { parametro: 'Alargamiento de rotura en 200mm', valor: '≥ 14', unidad: '% (#3 a #6) / ≥ 12% (#7-#10)' },
      { parametro: 'Doblado en frío a 180°', valor: 'Sin fisuras ni agrietamiento', unidad: 'Cumple' },
      { parametro: 'Módulo de Elasticidad (Es)', valor: '200,000', unidad: 'MPa' }
    ],
    criteriosAceptacion: [
      'Relación de tracción a fluencia real fu/fy no menor a 1.25',
      'Corrugas con altura e inclinación reglamentaria según NTC 2289',
      'Sin herrumbre exfoliante, aceite o dobladuras previas no aprobadas'
    ],
    frecuenciaEnsayos: '1 ensayo de tracción y doblado por cada 20 toneladas o por cada colada de fábrica',
    estadoLiberacion: 'Aprobado'
  },
  {
    id: 'MAT-ACERO-MALLAS',
    categoria: 'acero',
    nombre: 'Mallas Electrosoldadas D-106 y D-84 (Exclusivo Losas: Lecho Superior e Inferior)',
    especificacion: 'Paneles de malla electroforjada corrugada de alta resistencia para uso exclusivo en lecho superior (D-106) e inferior (D-84) de losas de entrepiso y cubierta (los muros usan barras corrugadas NTC 2289).',
    normaTecnica: 'NTC 1925 · NTC 2310 · NTC 5806 · ASTM A1064',
    proveedorAutorizado: 'Ternium Colombia / Diaco',
    propiedadesMecanicas: [
      { parametro: 'Límite de fluencia nominal (fy)', valor: '≥ 500', unidad: 'MPa' },
      { parametro: 'Diámetro Malla D-106 (Superior · 1.66 kg/m²)', valor: '4.5 ± 0.05', unidad: 'mm grafilado (As = 1.06 cm²/m)' },
      { parametro: 'Diámetro Malla D-84 (Inferior · 1.32 kg/m²)', valor: '4.0 ± 0.05', unidad: 'mm grafilado (As = 0.84 cm²/m)' },
      { parametro: 'Cuadrícula / Espaciamiento', valor: '150 x 150', unidad: 'mm' },
      { parametro: 'Resistencia al corte de la soldadura', valor: '≥ 250', unidad: 'MPa' }
    ],
    criteriosAceptacion: [
      'Garantizar longitud de traslape mínima de 30 cm (2 cuadrículas completas + 5 cm)',
      'Soldaduras de punto sin desprendimiento durante el transporte e izaje'
    ],
    frecuenciaEnsayos: '1 ensayo de desprendimiento de soldadura y tracción por cada 250 paneles recibidos',
    estadoLiberacion: 'Aprobado'
  }
];

export const MaterialSpecsTab: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'concreto' | 'acero' | 'insumo'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMaterialId, setSelectedMaterialId] = useState<string>('MAT-CONC-21');

  // Simulador de dosificación in-situ
  const [simVolumenM3, setSimVolumenM3] = useState<number>(10);
  const [simFc, setSimFc] = useState<'21' | '28' | '42'>('21');
  const [simSlump, setSimSlump] = useState<number>(8);

  const filteredSpecs = MATERIAL_SPECS.filter((spec) => {
    const matchCat = activeCategory === 'all' || spec.categoria === activeCategory;
    const matchSearch = spec.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        spec.normaTecnica.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        spec.especificacion.toLowerCase().includes(searchTerm.toLowerCase());
    return matchCat && matchSearch;
  });

  const selectedMaterial = MATERIAL_SPECS.find((m) => m.id === selectedMaterialId) || MATERIAL_SPECS[0];

  // Cálculo de insumos para el simulador de dosificación
  const dosificacionPorM3 = {
    '21': { cementoKg: 340, arenaKg: 850, gravaKg: 950, aguaL: 175, aditivoL: 2.8 },
    '28': { cementoKg: 390, arenaKg: 810, gravaKg: 940, aguaL: 170, aditivoL: 3.2 },
    '42': { cementoKg: 460, arenaKg: 760, gravaKg: 920, aguaL: 160, aditivoL: 4.8 },
  }[simFc];

  const totalInsumosSimulados = {
    cementoKg: dosificacionPorM3.cementoKg * simVolumenM3,
    cementoBultos: Math.ceil((dosificacionPorM3.cementoKg * simVolumenM3) / 50),
    arenaM3: Number(((dosificacionPorM3.arenaKg * simVolumenM3) / 1600).toFixed(2)),
    gravaM3: Number(((dosificacionPorM3.gravaKg * simVolumenM3) / 1650).toFixed(2)),
    aguaL: dosificacionPorM3.aguaL * simVolumenM3,
    aditivoL: Number((dosificacionPorM3.aditivoL * simVolumenM3).toFixed(1))
  };

  const handleExportPDF = () => {
    const doc = new jsPDF();
    doc.setFillColor(15, 23, 42);
    doc.rect(0, 0, 210, 25, 'F');
    doc.setFontSize(14);
    doc.setTextColor(255, 255, 255);
    doc.text('APPPAL ESTRUCTURAL - TORRE 1 MONTAÑA', 14, 12);
    doc.setFontSize(10);
    doc.setTextColor(148, 163, 184);
    doc.text('Fichas Técnicas de Productos y Materiales (NSR-10 / NTC)', 14, 19);

    let startY = 32;
    MATERIAL_SPECS.forEach((m, idx) => {
      if (startY > 250) {
        doc.addPage();
        startY = 20;
      }
      doc.setFontSize(11);
      doc.setTextColor(15, 23, 42);
      doc.setFont('helvetica', 'bold');
      doc.text(`${idx + 1}. ${m.nombre}`, 14, startY);
      doc.setFontSize(9);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(71, 85, 105);
      doc.text(`Norma: ${m.normaTecnica} | Proveedor: ${m.proveedorAutorizado}`, 14, startY + 5);

      const tableRows = m.propiedadesMecanicas.map(p => [p.parametro, p.valor, p.unidad]);
      autoTable(doc, {
        startY: startY + 8,
        head: [['Parámetro Mecánico / Físico', 'Valor de Especificación', 'Unidad']],
        body: tableRows,
        theme: 'grid',
        styles: { fontSize: 8 },
        headStyles: { fillColor: [30, 41, 59] },
        margin: { left: 14, right: 14 }
      });
      // @ts-ignore
      startY = doc.lastAutoTable.finalY + 12;
    });

    doc.save(`FICHAS_TECNICAS_MATERIALES_TORRE1_${Date.now()}.pdf`);
  };

  return (
    <div className="space-y-6">
      {/* 1. Header Ejecutivo de la Sección */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl relative overflow-hidden">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
          <div className="flex items-start gap-4">
            <div className="p-3.5 rounded-xl bg-gradient-to-br from-emerald-500/20 to-teal-500/10 border border-emerald-500/30 text-emerald-400 shrink-0 shadow-lg">
              <FlaskConical className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-mono text-emerald-400 font-bold uppercase tracking-wider bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-800">
                  Entrega 1 · Sección 1.3
                </span>
                <span className="text-[10px] font-mono text-slate-400">
                  NSR-10 Título C · ACI 318
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight mt-1">
                Fichas Técnicas de Productos y Materiales
              </h2>
              <p className="text-xs text-slate-300 mt-1 max-w-3xl leading-relaxed">
                Especificaciones canónicas y certificados de calidad de <strong>Acero de Refuerzo</strong> (barras soldables fy=420 MPa, mallas D-106 / D-84) y <strong>Concreto Estructural</strong> (cemento UG, arena lavada, grava seleccionada, aditivos policarboxilato y agua de mezclado).
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 w-full lg:w-auto justify-end">
            <button
              onClick={handleExportPDF}
              className="flex items-center gap-2 px-3.5 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white rounded-lg text-xs font-bold shadow-lg shadow-emerald-600/20 transition cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Exportar Fichas PDF</span>
            </button>
          </div>
        </div>

        {/* Badges de Normativas Cumplidas */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-5 pt-4 border-t border-slate-800/80 text-xs font-mono">
          <div className="p-2.5 rounded-lg bg-slate-950/80 border border-slate-800/80">
            <span className="text-slate-400 text-[10px] block">Acero Estructural</span>
            <strong className="text-cyan-300 text-xs">NTC 2289 / ASTM A706</strong>
          </div>
          <div className="p-2.5 rounded-lg bg-slate-950/80 border border-slate-800/80">
            <span className="text-slate-400 text-[10px] block">Mallas Electrosoldadas</span>
            <strong className="text-emerald-300 text-xs">NTC 1925 / ASTM A1064</strong>
          </div>
          <div className="p-2.5 rounded-lg bg-slate-950/80 border border-slate-800/80">
            <span className="text-slate-400 text-[10px] block">Cemento & Agregados</span>
            <strong className="text-amber-300 text-xs">NTC 121 · NTC 174</strong>
          </div>
          <div className="p-2.5 rounded-lg bg-slate-950/80 border border-slate-800/80">
            <span className="text-slate-400 text-[10px] block">Aditivos Químicos</span>
            <strong className="text-purple-300 text-xs">ASTM C494 Tipo F/G</strong>
          </div>
        </div>
      </div>

      {/* 2. Filtros y Búsqueda */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-slate-900/60 p-3 rounded-xl border border-slate-800">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          <button
            onClick={() => setActiveCategory('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
              activeCategory === 'all'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            Todos ({MATERIAL_SPECS.length})
          </button>
          <button
            onClick={() => setActiveCategory('concreto')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
              activeCategory === 'concreto'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            Concretos f'c (21 & 42 MPa)
          </button>
          <button
            onClick={() => setActiveCategory('acero')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
              activeCategory === 'acero'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            Acero de Refuerzo & Mallas
          </button>
          <button
            onClick={() => setActiveCategory('insumo')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
              activeCategory === 'insumo'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            Insumos Básicos (Cemento, Áridos, Aditivos)
          </button>
        </div>

        <div className="relative min-w-[240px]">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Buscar material o norma..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 text-xs text-white pl-9 pr-3 py-1.5 rounded-lg focus:outline-none focus:border-emerald-500 font-mono"
          />
        </div>
      </div>

      {/* 3. Panel Principal: Lista Izquierda + Detalle Técnico Derecho */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Columna Izquierda: Tarjetas de Materiales */}
        <div className="lg:col-span-5 space-y-2.5">
          {filteredSpecs.map((item) => {
            const isSelected = item.id === selectedMaterialId;
            return (
              <div
                key={item.id}
                onClick={() => setSelectedMaterialId(item.id)}
                className={`p-3.5 rounded-xl border transition-all cursor-pointer select-none ${
                  isSelected
                    ? 'bg-slate-900 border-emerald-500/80 shadow-lg shadow-emerald-500/10 ring-1 ring-emerald-500/50'
                    : 'bg-slate-900/60 border-slate-800 hover:bg-slate-900 hover:border-slate-700'
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-1.5">
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${
                      item.categoria === 'concreto' ? 'bg-emerald-400' :
                      item.categoria === 'acero' ? 'bg-cyan-400' : 'bg-amber-400'
                    }`} />
                    <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">
                      {item.categoria} · {item.id}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800">
                    {item.estadoLiberacion}
                  </span>
                </div>

                <h4 className="text-xs sm:text-sm font-bold text-white group-hover:text-emerald-300">
                  {item.nombre}
                </h4>
                <p className="text-[11px] text-slate-400 mt-1 line-clamp-2">
                  {item.especificacion}
                </p>

                <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 mt-2.5 pt-2 border-t border-slate-850">
                  <span className="text-slate-300">{item.normaTecnica}</span>
                  <span className="text-emerald-400 font-bold flex items-center gap-1">
                    Ver ficha <ChevronRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Columna Derecha: Detalle Completo de la Ficha Técnica Seleccionada */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl">
            <div className="flex items-start justify-between gap-3 border-b border-slate-800 pb-4">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-400 font-bold">
                  Ficha Técnica Certificada
                </span>
                <h3 className="text-lg sm:text-xl font-black text-white mt-0.5">
                  {selectedMaterial.nombre}
                </h3>
                <p className="text-xs text-slate-300 mt-1">
                  {selectedMaterial.especificacion}
                </p>
              </div>
              <span className="p-2 rounded-xl bg-slate-800 border border-slate-700 text-emerald-400 shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </span>
            </div>

            {/* Metadatos Generales */}
            <div className="grid grid-cols-2 gap-3 my-4 text-xs font-mono">
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-850">
                <span className="text-slate-400 text-[10px] block mb-0.5">Norma Reguladora</span>
                <span className="text-cyan-300 font-bold">{selectedMaterial.normaTecnica}</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-850">
                <span className="text-slate-400 text-[10px] block mb-0.5">Proveedor Oficial</span>
                <span className="text-amber-300 font-bold">{selectedMaterial.proveedorAutorizado}</span>
              </div>
            </div>

            {/* Tabla de Propiedades Mecánicas */}
            <div className="mb-5">
              <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Component className="w-3.5 h-3.5 text-emerald-400" />
                <span>Propiedades Mecánicas & Físicas Verificadas</span>
              </h4>
              <div className="overflow-x-auto rounded-xl border border-slate-800">
                <table className="w-full text-left text-xs font-mono">
                  <thead className="bg-slate-950 text-[10px] text-slate-400 uppercase border-b border-slate-800">
                    <tr>
                      <th className="p-2.5">Parámetro de Ensayo</th>
                      <th className="p-2.5 text-right">Valor Especificado</th>
                      <th className="p-2.5 text-center">Unidad</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-850">
                    {selectedMaterial.propiedadesMecanicas.map((prop, idx) => (
                      <tr key={idx} className="hover:bg-slate-850/50">
                        <td className="p-2.5 text-slate-300 font-medium">{prop.parametro}</td>
                        <td className="p-2.5 text-right text-emerald-400 font-bold">{prop.valor}</td>
                        <td className="p-2.5 text-center text-slate-400 text-[11px]">{prop.unidad}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Criterios de Aceptación y Rechazo */}
            <div className="space-y-3">
              <div>
                <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Criterios de Aceptación y Rechazo en Obra</span>
                </h4>
                <ul className="space-y-1.5 text-xs text-slate-300">
                  {selectedMaterial.criteriosAceptacion.map((criterio, i) => (
                    <li key={i} className="flex items-start gap-2 bg-slate-950/60 p-2 rounded-lg border border-slate-850">
                      <span className="text-emerald-400 font-bold">✓</span>
                      <span>{criterio}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-slate-950/90 border border-slate-800 p-3 rounded-xl">
                <span className="text-[10px] font-mono text-amber-400 font-bold uppercase block mb-1">
                  Frecuencia de Muestreo Obligatoria (QA/QC)
                </span>
                <p className="text-xs text-slate-300">
                  {selectedMaterial.frecuenciaEnsayos}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4. Simulador Interactivo de Dosificación de Mezcla en Obra */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl">
        <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4 mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400">
              <Scale className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">
                Simulador Operativo de Dosificación de Mezcla por Volumen
              </h3>
              <p className="text-xs text-slate-400">
                Calcula la demanda exacta de Cemento, Arena, Grava, Agua y Aditivo para cualquier vaciado programado de Torre 1 Montaña.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div>
            <label className="text-xs text-slate-300 block mb-1 font-medium">
              Volumen a Vaciar (m³):
            </label>
            <input
              type="number"
              min="1"
              max="500"
              step="0.5"
              value={simVolumenM3}
              onChange={(e) => setSimVolumenM3(Math.max(1, parseFloat(e.target.value) || 1))}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs font-mono text-white focus:outline-none focus:border-purple-500"
            />
          </div>

          <div>
            <label className="text-xs text-slate-300 block mb-1 font-medium">
              Resistencia de Diseño (f'c):
            </label>
            <select
              value={simFc}
              onChange={(e) => setSimFc(e.target.value as any)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs font-mono text-white focus:outline-none focus:border-purple-500 cursor-pointer"
            >
              <option value="21">f'c = 21 MPa (3000 PSI) - Muros y Losas Tipo</option>
              <option value="28">f'c = 28 MPa (4000 PSI) - Pilas de Cimentación</option>
              <option value="42">f'c = 42 MPa (6000 PSI) - Nudos Monolíticos</option>
            </select>
          </div>

          <div>
            <label className="text-xs text-slate-300 block mb-1 font-medium">
              Asentamiento Requerido (Slump):
            </label>
            <select
              value={simSlump}
              onChange={(e) => setSimSlump(parseInt(e.target.value))}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs font-mono text-white focus:outline-none focus:border-purple-500 cursor-pointer"
            >
              <option value="7">7" - Bombeo estándar</option>
              <option value="8">8" - Formaletería industrializada túnel</option>
              <option value="9">9" - Zonas de alta densidad de refuerzo</option>
            </select>
          </div>
        </div>

        {/* Resultados de la Dosificación */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 font-mono text-xs">
          <div className="p-3 rounded-xl bg-slate-950 border border-slate-850 text-center">
            <span className="text-[10px] text-slate-400 block mb-1 uppercase">Cemento UG</span>
            <strong className="text-emerald-400 text-sm block">
              {totalInsumosSimulados.cementoKg.toLocaleString('es-CO')} kg
            </strong>
            <span className="text-[10px] text-slate-400 mt-0.5 block">
              ({totalInsumosSimulados.cementoBultos} sacos 50kg)
            </span>
          </div>

          <div className="p-3 rounded-xl bg-slate-950 border border-slate-850 text-center">
            <span className="text-[10px] text-slate-400 block mb-1 uppercase">Arena Lavada</span>
            <strong className="text-amber-300 text-sm block">
              {totalInsumosSimulados.arenaM3} m³
            </strong>
            <span className="text-[10px] text-slate-400 mt-0.5 block">
              ~{(totalInsumosSimulados.arenaM3 * 1.6).toFixed(1)} Ton
            </span>
          </div>

          <div className="p-3 rounded-xl bg-slate-950 border border-slate-850 text-center">
            <span className="text-[10px] text-slate-400 block mb-1 uppercase">Grava Triturada</span>
            <strong className="text-cyan-300 text-sm block">
              {totalInsumosSimulados.gravaM3} m³
            </strong>
            <span className="text-[10px] text-slate-400 mt-0.5 block">
              TM 1/2" y 3/4"
            </span>
          </div>

          <div className="p-3 rounded-xl bg-slate-950 border border-slate-850 text-center">
            <span className="text-[10px] text-slate-400 block mb-1 uppercase">Agua de Mezcla</span>
            <strong className="text-blue-400 text-sm block">
              {totalInsumosSimulados.aguaL.toLocaleString('es-CO')} L
            </strong>
            <span className="text-[10px] text-slate-400 mt-0.5 block">
              A/C: {simFc === '21' ? '0.48' : simFc === '28' ? '0.44' : '0.36'}
            </span>
          </div>

          <div className="p-3 rounded-xl bg-slate-950 border border-slate-850 text-center">
            <span className="text-[10px] text-slate-400 block mb-1 uppercase">Aditivo Fluidif.</span>
            <strong className="text-purple-300 text-sm block">
              {totalInsumosSimulados.aditivoL} L
            </strong>
            <span className="text-[10px] text-slate-400 mt-0.5 block">
              Tipo F Policarboxilato
            </span>
          </div>

          <div className="p-3 rounded-xl bg-slate-950 border border-slate-850 text-center">
            <span className="text-[10px] text-slate-400 block mb-1 uppercase">Capacidad Mixers</span>
            <strong className="text-white text-sm block">
              {Math.ceil(simVolumenM3 / 8)} camiones
            </strong>
            <span className="text-[10px] text-slate-400 mt-0.5 block">
              (8 m³ por viaje)
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
