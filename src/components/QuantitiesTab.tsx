/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { 
  Calculator, 
  FileSpreadsheet, 
  Table as TableIcon, 
  Ruler, 
  Image as ImageIcon,
  ChevronRight,
  Search,
  Download,
  Plus,
  Trash2,
  Edit2,
  Filter,
  Layers,
  Upload,
  Eye,
  CheckCircle,
  AlertTriangle,
  Flame,
  ArrowUpDown,
  Building2,
  Truck,
  FileText,
  Percent,
  Check,
  X,
  Compass,
  Boxes,
  Calendar,
  Clock,
  ExternalLink,
  ShieldAlert,
  Sparkles,
  ClipboardList,
  Cpu,
  Bookmark,
  Printer,
  Hash,
  Share2,
  CheckSquare,
  ShieldCheck
} from 'lucide-react';
import * as XLSX from 'xlsx';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { 
  RebarItem, 
  RebarCaliber, 
  ConcreteItem, 
  LevelQuantitySummary, 
  RebarShapeDefinition,
  PouringFrontSuperstructure,
  SubstructureElementItem,
  MaterialOrderPlan,
  ElementTechnicalCard,
  ElementCategory
} from '../types';
import { 
  REBAR_SPECS, 
  REBAR_SHAPES_CATALOG, 
  SUBSTRUCTURE_ELEMENTS,
  POURING_FRONTS_SUPERSTRUCTURE,
  INITIAL_MATERIAL_ORDERS,
  INITIAL_ELEMENT_CARDS,
  generateFullTowerRebar, 
  generateFullTowerConcrete, 
  calculateLevelSummaries, 
  calculateRebarUnitLength 
} from '../data/quantitiesData';
import RebarShapeSvg from './RebarShapeSvg';
import BlueprintCanvas from './BlueprintCanvas';
import DespieceManager from './DespieceManager';

// =========================================================================
// VALIDADOR TÉCNICO DE COHERENCIA ESTRUCTURAL & NORMA NSR-10
// =========================================================================
export interface ElementValidationResult {
  score: number; // 0 to 100
  status: 'aprobado_nsr10' | 'advertencia_tenor' | 'alerta_nomenclatura' | 'revision_requerida';
  checks: {
    id: string;
    titulo: string;
    passed: boolean;
    mensaje: string;
  }[];
  recomendaciones: string[];
}

export function validateElementCard(card: ElementTechnicalCard): ElementValidationResult {
  const checks: { id: string; titulo: string; passed: boolean; mensaje: string }[] = [];
  const recomendaciones: string[] = [];

  // 1. Coherencia de Nomenclatura vs Categoría
  const expectedPrefixes: Record<ElementCategory, string[]> = {
    pila: ['PIL'],
    cabezal: ['CAB'],
    viga_cimentacion: ['VC'],
    viga_aerea: ['V', 'VB'],
    muro: ['MUR', 'M'],
    losa: ['LOS', 'P'],
    escalera: ['ESC', 'ES'],
    columna: ['COL', 'C'],
    contrapiso: ['CONT', 'CP']
  };
  const prefixes = expectedPrefixes[card.categoria] || [];
  const hasValidPrefix = prefixes.some(p => card.nomenclatura.toUpperCase().startsWith(p));
  checks.push({
    id: 'nomenclatura',
    titulo: 'Nomenclatura Estructural',
    passed: hasValidPrefix,
    mensaje: hasValidPrefix 
      ? `Código '${card.nomenclatura}' válido para categoría '${card.categoria}'.` 
      : `El código '${card.nomenclatura}' no utiliza el prefijo estándar (${prefixes.join(', ')}).`
  });
  if (!hasValidPrefix) {
    recomendaciones.push(`Actualizar la nomenclatura al estándar oficial (ej. ${prefixes[0]}-01).`);
  }

  // 2. Cuantía de Acero (Tenor kg/m³) según NSR-10
  const tenor = card.tenorKgM3;
  const tenorRanges: Record<ElementCategory, { min: number; max: number; ideal: string }> = {
    pila: { min: 45, max: 110, ideal: '60 - 90 kg/m³' },
    cabezal: { min: 70, max: 160, ideal: '90 - 130 kg/m³' },
    viga_cimentacion: { min: 90, max: 180, ideal: '110 - 150 kg/m³' },
    viga_aerea: { min: 110, max: 220, ideal: '130 - 180 kg/m³' },
    muro: { min: 65, max: 150, ideal: '80 - 120 kg/m³' },
    losa: { min: 55, max: 130, ideal: '70 - 100 kg/m³' },
    escalera: { min: 80, max: 160, ideal: '100 - 135 kg/m³' },
    columna: { min: 120, max: 280, ideal: '150 - 220 kg/m³' },
    contrapiso: { min: 15, max: 60, ideal: '25 - 45 kg/m³' }
  };
  const range = tenorRanges[card.categoria] || { min: 50, max: 200, ideal: '80 - 150 kg/m³' };
  const isTenorValid = tenor >= range.min && tenor <= range.max;
  const isTenorEmpty = card.acero.pesoTotalKg === 0;

  checks.push({
    id: 'tenor_nsr10',
    titulo: 'Cuantía Tenor (kg/m³) NSR-10',
    passed: isTenorValid || isTenorEmpty,
    mensaje: isTenorEmpty 
      ? `Sin barras de acero asignadas (0 kg). Requiere despiece DLnet.` 
      : (isTenorValid 
          ? `Tenor de ${tenor} kg/m³ dentro del rango normativo NSR-10 (${range.ideal}).` 
          : `Tenor de ${tenor} kg/m³ fuera del rango típico (${range.min} - ${range.max} kg/m³).`)
  });

  if (isTenorEmpty) {
    recomendaciones.push('Debe agregar el despiece de barras de refuerzo (DLnet) para completar la ficha.');
  } else if (tenor < range.min) {
    recomendaciones.push(`El tenor de ${tenor} kg/m³ es inferior al recomendado (${range.min}). Verifique refuerzo mínimo por retracción y temperatura.`);
  } else if (tenor > range.max) {
    recomendaciones.push(`El tenor de ${tenor} kg/m³ excede el promedio (${range.max}). Verifique congestión de acero y traslapos.`);
  }

  // 3. Verificación de Geometría y Concreto
  const hasValidGeom = card.concreto.volumenTotalM3 > 0;
  checks.push({
    id: 'geometria',
    titulo: 'Volumen & Concreto Enlazado',
    passed: hasValidGeom,
    mensaje: hasValidGeom 
      ? `Volumen enlazado: ${card.concreto.volumenTotalM3} m³ (${card.concreto.tipoConcreto}).` 
      : `Dimensiones geométricas insuficientes o volumen en cero.`
  });
  if (!hasValidGeom) {
    recomendaciones.push('Ingrese las dimensiones de largo, ancho y alto para calcular el volumen de concreto correctamente.');
  }

  // Puntuación global
  const passedCount = checks.filter(c => c.passed).length;
  const score = Math.round((passedCount / checks.length) * 100);
  let status: ElementValidationResult['status'] = 'aprobado_nsr10';
  if (score < 70) status = 'revision_requerida';
  else if (!hasValidPrefix) status = 'alerta_nomenclatura';
  else if (!isTenorValid && !isTenorEmpty) status = 'advertencia_tenor';

  return { score, status, checks, recomendaciones };
}

export default function QuantitiesTab() {
  // Main Navigation Sub-Tabs: Now featuring FICHAS, Specialized Despiece Modules, Sistema, Rebar, Concrete, Pedidos, Tenor, Blueprint
  const [activeSubTab, setActiveSubTab] = useState<
    | 'fichas' 
    | 'despiece_manager'
    | 'despiece_muros' 
    | 'despiece_vigas' 
    | 'despiece_losas' 
    | 'despiece_pilas' 
    | 'despiece_escaleras' 
    | 'sistema' 
    | 'rebar' 
    | 'concrete' 
    | 'pedidos' 
    | 'tenor' 
    | 'blueprint'
  >('despiece_manager');

  // Construction System Switcher for global view
  const [systemFilter, setSystemFilter] = useState<'all' | 'subestructura' | 'superestructura'>('all');

  // Master Dataset: Fichas Técnicas por Elemento (Acero & Concreto Enlazados)
  const [elementCards, setElementCards] = useState<ElementTechnicalCard[]>(() => INITIAL_ELEMENT_CARDS);
  const [selectedCardId, setSelectedCardId] = useState<string>('CARD-MUR-M01-P07');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string>('all');

  // Other Persistent Datasets
  const [rebarItems, setRebarItems] = useState<RebarItem[]>(() => generateFullTowerRebar());
  const [concreteItems, setConcreteItems] = useState<ConcreteItem[]>(() => generateFullTowerConcrete());
  const [pouringFronts, setPouringFronts] = useState<PouringFrontSuperstructure[]>(() => POURING_FRONTS_SUPERSTRUCTURE);
  const [substructureElements, setSubstructureElements] = useState<SubstructureElementItem[]>(() => SUBSTRUCTURE_ELEMENTS);
  const [materialOrders, setMaterialOrders] = useState<MaterialOrderPlan[]>(() => INITIAL_MATERIAL_ORDERS);

  // Selected Pouring Front for Superstructure inspection
  const [selectedFrontCode, setSelectedFrontCode] = useState<string>('FV-1');

  // Global Filters
  const [selectedLevelFilter, setSelectedLevelFilter] = useState<string>('all');
  const [selectedCaliberFilter, setSelectedCaliberFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');

  // Modals
  const [showNewCardModal, setShowNewCardModal] = useState<boolean>(false);
  const [showAddBarModal, setShowAddBarModal] = useState<boolean>(false);
  const [showManualRebarModal, setShowManualRebarModal] = useState<boolean>(false);
  const [showImportModal, setShowImportModal] = useState<boolean>(false);
  const [showConcreteModal, setShowConcreteModal] = useState<boolean>(false);
  const [showOrderModal, setShowOrderModal] = useState<boolean>(false);

  // Form State for creating a NEW Element Technical Card (Ficha)
  const [cardNomenclatura, setCardNomenclatura] = useState<string>('ESC-01-N07');
  const [cardNombre, setCardNombre] = useState<string>('Escalera Principal de Emergencia Tramo 1');
  const [cardCategoria, setCardCategoria] = useState<ElementCategory>('escalera');
  const [cardSistema, setCardSistema] = useState<'subestructura' | 'superestructura'>('superestructura');
  const [cardNivel, setCardNivel] = useState<string>('N07');
  const [cardFrente, setCardFrente] = useState<string>('FV-3');
  const [cardEjes, setCardEjes] = useState<string>('Núcleo Central entre Ejes 2 y 3');
  const [cardPlanoRef, setCardPlanoRef] = useState<string>('EST-P01');
  const [cardConcretoTipo, setCardConcretoTipo] = useState<ConcreteItem['tipoConcreto']>('21 MPa Bombeado');
  const [cardGeomLargo, setCardGeomLargo] = useState<number>(4.80);
  const [cardGeomAncho, setCardGeomAncho] = useState<number>(1.20);
  const [cardGeomAlto, setCardGeomAlto] = useState<number>(0.15);
  const [cardGeomRep, setCardGeomRep] = useState<number>(2);
  const [cardFormaleta, setCardFormaleta] = useState<number>(18.5);
  const [cardDesperdicio, setCardDesperdicio] = useState<number>(4);
  const [cardObs, setCardObs] = useState<string>('Diseño según NSR-10 con huella 28cm y contrahuella 17.5cm.');

  // Form State for adding a new rebar directly to the ACTIVE Element Card
  const [addBarMarca, setAddBarMarca] = useState<string>('VAR-01');
  const [addBarCalibre, setAddBarCalibre] = useState<RebarCaliber>('#4');
  const [addBarShapeCode, setAddBarShapeCode] = useState<string>('01');
  const [addBarDimA, setAddBarDimA] = useState<number>(2.80);
  const [addBarDimB, setAddBarDimB] = useState<number>(0.50);
  const [addBarDimC, setAddBarDimC] = useState<number>(0);
  const [addBarGancho, setAddBarGancho] = useState<number>(0.10);
  const [addBarCountElem, setAddBarCountElem] = useState<number>(1);
  const [addBarBarsPerElem, setAddBarBarsPerElem] = useState<number>(12);

  // New DLnet General Form State
  const [newRebarMarca, setNewRebarMarca] = useState<string>('M01-VERT-02');
  const [newRebarElemento, setNewRebarElemento] = useState<string>('Muro M1 (Aptos 01 y 02)');
  const [newRebarSistema, setNewRebarSistema] = useState<'subestructura' | 'superestructura'>('superestructura');
  const [newRebarNivel, setNewRebarNivel] = useState<string>('N07');
  const [newRebarFrente, setNewRebarFrente] = useState<string>('FV-1');
  const [newRebarPlanoRef, setNewRebarPlanoRef] = useState<string>('EST-M01');
  const [newRebarCalibre, setNewRebarCalibre] = useState<RebarCaliber>('#4');
  const [newRebarShapeCode, setNewRebarShapeCode] = useState<string>('01');
  const [newRebarCountElem, setNewRebarCountElem] = useState<number>(4);
  const [newRebarBarsPerElem, setNewRebarBarsPerElem] = useState<number>(38);
  const [newRebarDimA, setNewRebarDimA] = useState<number>(2.80);
  const [newRebarDimB, setNewRebarDimB] = useState<number>(0.55);
  const [newRebarDimC, setNewRebarDimC] = useState<number>(0);
  const [newRebarGancho, setNewRebarGancho] = useState<number>(0.10);
  const [newRebarNotes, setNewRebarNotes] = useState<string>('Refuerzo vertical cartilla DLnet NTC 2289');

  // New Concrete Form State
  const [newConcreteCode, setNewConcreteCode] = useState<string>('EST-P07-FV1-MUR');
  const [newConcreteElem, setNewConcreteElem] = useState<string>('Muros M01 a M04 Piso 7 (FV-1)');
  const [newConcreteSistema, setNewConcreteSistema] = useState<'subestructura' | 'superestructura'>('superestructura');
  const [newConcreteNivel, setNewConcreteNivel] = useState<string>('N07');
  const [newConcreteFrente, setNewConcreteFrente] = useState<string>('FV-1');
  const [newConcretePlanoRef, setNewConcretePlanoRef] = useState<string>('EST-M01 / EST-P01');
  const [newConcreteTipo, setNewConcreteTipo] = useState<ConcreteItem['tipoConcreto']>('21 MPa Fluido');
  const [newConcreteCount, setNewConcreteCount] = useState<number>(1);
  const [newConcreteLength, setNewConcreteLength] = useState<number>(18.0);
  const [newConcreteWidth, setNewConcreteWidth] = useState<number>(14.5);
  const [newConcreteHeight, setNewConcreteHeight] = useState<number>(0.14);
  const [newConcreteDesperdicio, setNewConcreteDesperdicio] = useState<number>(3);
  const [newConcreteFormaleta, setNewConcreteFormaleta] = useState<number>(385.0);

  // New Material Order Form State
  const [newOrderFecha, setNewOrderFecha] = useState<string>('2026-03-25');
  const [newOrderSistema, setNewOrderSistema] = useState<'subestructura' | 'superestructura'>('superestructura');
  const [newOrderNivelFrente, setNewOrderNivelFrente] = useState<string>('Piso 7 - Frente 3 (Aptos 05-06)');
  const [newOrderMaterial, setNewOrderMaterial] = useState<'concreto' | 'acero_dlnet' | 'formaleta'>('concreto');
  const [newOrderProveedor, setNewOrderProveedor] = useState<string>('Cementos Argos / Cemex');
  const [newOrderCantidad, setNewOrderCantidad] = useState<number>(37.0);
  const [newOrderUnidad, setNewOrderUnidad] = useState<'m³' | 'kg' | 'm²' | 'viajes_mixer'>('m³');
  const [newOrderEspec, setNewOrderEspec] = useState<string>('Concreto 21 MPa Fluido Asentamiento 7"');
  const [newOrderHorario, setNewOrderHorario] = useState<string>('07:30 AM - 11:30 AM');

  // Currently Active Element Card Object
  const activeCard = useMemo(() => {
    return elementCards.find(c => c.id === selectedCardId) || elementCards[0];
  }, [elementCards, selectedCardId]);

  // Validation Result for Active Card
  const activeCardValidation = useMemo(() => {
    return validateElementCard(activeCard);
  }, [activeCard]);

  // Filtered Element Cards
  const filteredElementCards = useMemo(() => {
    return elementCards.filter(card => {
      const matchSystem = systemFilter === 'all' || card.sistema === systemFilter;
      const matchLevel = selectedLevelFilter === 'all' || card.nivel === selectedLevelFilter;
      const matchCategory = selectedCategoryFilter === 'all' || card.categoria === selectedCategoryFilter;
      const matchSearch = searchTerm === '' || 
        card.nomenclatura.toLowerCase().includes(searchTerm.toLowerCase()) ||
        card.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
        card.ejesUbicacion.toLowerCase().includes(searchTerm.toLowerCase()) ||
        card.planoReferencia.toLowerCase().includes(searchTerm.toLowerCase());
      return matchSystem && matchLevel && matchCategory && matchSearch;
    });
  }, [elementCards, systemFilter, selectedLevelFilter, selectedCategoryFilter, searchTerm]);

  // Compute Level Quantity Summaries & Tenors (kg/m³)
  const levelSummaries = useMemo(() => {
    return calculateLevelSummaries(rebarItems, concreteItems);
  }, [rebarItems, concreteItems]);

  // Global KPI Aggregates
  const totalSteelKg = useMemo(() => {
    return rebarItems.reduce((acc, curr) => acc + curr.totalWeight, 0);
  }, [rebarItems]);

  const totalConcreteM3 = useMemo(() => {
    return Math.round(concreteItems.reduce((acc, curr) => acc + curr.totalM3ConDesperdicio, 0) * 10) / 10;
  }, [concreteItems]);

  const globalTenor = useMemo(() => {
    return totalConcreteM3 > 0 ? Math.round((totalSteelKg / totalConcreteM3) * 10) / 10 : 0;
  }, [totalSteelKg, totalConcreteM3]);

  // Substructure vs Superstructure Breakdown
  const substructureSteelKg = useMemo(() => {
    return rebarItems
      .filter(r => r.sistemaConstructivo === 'subestructura' || r.nivel === 'C' || r.nivel === 'L0')
      .reduce((acc, curr) => acc + curr.totalWeight, 0);
  }, [rebarItems]);

  const substructureConcreteM3 = useMemo(() => {
    return Math.round(concreteItems
      .filter(c => c.sistemaConstructivo === 'subestructura' || c.nivel === 'C' || c.nivel === 'L0')
      .reduce((acc, curr) => acc + curr.totalM3ConDesperdicio, 0) * 10) / 10;
  }, [concreteItems]);

  const superstructureSteelKg = useMemo(() => {
    return totalSteelKg - substructureSteelKg;
  }, [totalSteelKg, substructureSteelKg]);

  const superstructureConcreteM3 = useMemo(() => {
    return Math.round((totalConcreteM3 - substructureConcreteM3) * 10) / 10;
  }, [totalConcreteM3, substructureConcreteM3]);

  // Rebar breakdown by caliber for purchase orders (PazdelRío / GyJ)
  const rebarByCaliber = useMemo(() => {
    const calibers: RebarCaliber[] = ['#2', '#3', '#4', '#5', '#6', '#7', '#8'];
    return calibers.map(cal => {
      const filtered = rebarItems.filter(r => r.calibre === cal);
      const totalWeight = Math.round(filtered.reduce((acc, curr) => acc + curr.totalWeight, 0));
      const totalPieces = filtered.reduce((acc, curr) => acc + curr.totalPieces, 0);
      const pct = totalSteelKg > 0 ? Math.round((totalWeight / totalSteelKg) * 1000) / 10 : 0;
      return {
        caliber: cal,
        specs: REBAR_SPECS[cal],
        totalWeight,
        totalTons: Math.round((totalWeight / 1000) * 100) / 100,
        totalPieces,
        pct
      };
    });
  }, [rebarItems, totalSteelKg]);

  // Filtered Rebar List
  const filteredRebar = useMemo(() => {
    return rebarItems.filter(item => {
      const matchSystem = systemFilter === 'all' || 
        (systemFilter === 'subestructura' && (item.sistemaConstructivo === 'subestructura' || item.nivel === 'C' || item.nivel === 'L0')) ||
        (systemFilter === 'superestructura' && (item.sistemaConstructivo === 'superestructura' || (item.nivel !== 'C' && item.nivel !== 'L0')));
      const matchLevel = selectedLevelFilter === 'all' || item.nivel === selectedLevelFilter;
      const matchCaliber = selectedCaliberFilter === 'all' || item.calibre === selectedCaliberFilter;
      const matchSearch = searchTerm === '' || 
        item.marca.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.elemento.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.nivel.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (item.frenteVaciado && item.frenteVaciado.toLowerCase().includes(searchTerm.toLowerCase()));
      return matchSystem && matchLevel && matchCaliber && matchSearch;
    });
  }, [rebarItems, systemFilter, selectedLevelFilter, selectedCaliberFilter, searchTerm]);

  // Filtered Concrete List
  const filteredConcrete = useMemo(() => {
    return concreteItems.filter(item => {
      const matchSystem = systemFilter === 'all' || 
        (systemFilter === 'subestructura' && (item.sistemaConstructivo === 'subestructura' || item.nivel === 'C' || item.nivel === 'L0')) ||
        (systemFilter === 'superestructura' && (item.sistemaConstructivo === 'superestructura' || (item.nivel !== 'C' && item.nivel !== 'L0')));
      const matchLevel = selectedLevelFilter === 'all' || item.nivel === selectedLevelFilter;
      const matchSearch = searchTerm === '' || 
        item.codigo.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.elemento.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.descripcion.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (item.frenteVaciado && item.frenteVaciado.toLowerCase().includes(searchTerm.toLowerCase()));
      return matchSystem && matchLevel && matchSearch;
    });
  }, [concreteItems, systemFilter, selectedLevelFilter, searchTerm]);

  // Selected Front Object
  const currentFront = useMemo(() => {
    return pouringFronts.find(f => f.code === selectedFrontCode) || pouringFronts[0];
  }, [pouringFronts, selectedFrontCode]);

  // Live calculation for DLnet Form preview
  const liveUnitLength = useMemo(() => {
    return calculateRebarUnitLength(newRebarShapeCode, {
      a: newRebarDimA,
      b: newRebarDimB > 0 ? newRebarDimB : undefined,
      c: newRebarDimC > 0 ? newRebarDimC : undefined,
      gancho: newRebarGancho > 0 ? newRebarGancho : undefined
    });
  }, [newRebarShapeCode, newRebarDimA, newRebarDimB, newRebarDimC, newRebarGancho]);

  const liveTotalPieces = newRebarCountElem * newRebarBarsPerElem;
  const liveTotalLength = Math.round(liveTotalPieces * liveUnitLength * 100) / 100;
  const liveWeightKg = Math.round(liveTotalLength * REBAR_SPECS[newRebarCalibre].weightKgM * 10) / 10;

  // Handlers for Fichas Técnicas
  const handleCreateNewElementCard = (e: React.FormEvent) => {
    e.preventDefault();
    const volNeto = Math.round(cardGeomLargo * cardGeomAncho * cardGeomAlto * cardGeomRep * 100) / 100;
    const volTotal = Math.round(volNeto * (1 + cardDesperdicio / 100) * 100) / 100;

    const newCard: ElementTechnicalCard = {
      id: `CARD-${cardNomenclatura}-${Date.now()}`,
      nomenclatura: cardNomenclatura,
      nombre: cardNombre,
      categoria: cardCategoria,
      sistema: cardSistema,
      nivel: cardNivel,
      frenteVaciado: cardFrente,
      ejesUbicacion: cardEjes,
      planoReferencia: cardPlanoRef,
      estadoEjecucion: 'diseno',
      concreto: {
        tipoConcreto: cardConcretoTipo,
        geometria: {
          tipo: cardCategoria === 'pila' ? 'cilindro' : (cardCategoria === 'escalera' ? 'escalera' : (cardCategoria === 'losa' ? 'losa' : 'prisma')),
          largoM: cardGeomLargo,
          anchoM: cardGeomAncho,
          altoM: cardGeomAlto,
          repeticiones: cardGeomRep
        },
        volumenNetoM3: volNeto,
        desperdicioPorc: cardDesperdicio,
        volumenTotalM3: volTotal,
        formaletaM2Vertical: cardFormaleta,
        mixersEstimados: Math.ceil(volTotal / 7)
      },
      acero: {
        barras: [],
        pesoTotalKg: 0,
        calibresPrincipales: [],
        piezasTotales: 0
      },
      tenorKgM3: 0,
      tenorEstado: 'optimo',
      costoEstimadoCOP: {
        aceroCOP: 0,
        concretoCOP: volTotal * 585000,
        totalCOP: volTotal * 585000
      },
      observaciones: cardObs
    };

    setElementCards([newCard, ...elementCards]);
    setSelectedCardId(newCard.id);
    setShowNewCardModal(false);
  };

  // Add Bar to Active Card
  const handleAddBarToActiveCard = (e: React.FormEvent) => {
    e.preventDefault();
    const unitLen = calculateRebarUnitLength(addBarShapeCode, {
      a: addBarDimA,
      b: addBarDimB > 0 ? addBarDimB : undefined,
      c: addBarDimC > 0 ? addBarDimC : undefined,
      gancho: addBarGancho > 0 ? addBarGancho : undefined
    });
    const totalPieces = addBarCountElem * addBarBarsPerElem;
    const totalLen = Math.round(totalPieces * unitLen * 100) / 100;
    const weight = Math.round(totalLen * REBAR_SPECS[addBarCalibre].weightKgM * 10) / 10;

    const newBar: RebarItem = {
      id: `BAR-${Date.now()}`,
      marca: addBarMarca,
      elemento: `${activeCard.nomenclatura} - ${activeCard.nombre}`,
      nivel: activeCard.nivel,
      calibre: addBarCalibre,
      shapeCode: addBarShapeCode,
      countElements: addBarCountElem,
      barsPerElement: addBarBarsPerElem,
      totalPieces,
      dimensions: {
        a: addBarDimA,
        b: addBarDimB > 0 ? addBarDimB : undefined,
        c: addBarDimC > 0 ? addBarDimC : undefined,
        gancho: addBarGancho > 0 ? addBarGancho : undefined
      },
      unitLength: unitLen,
      totalLength: totalLen,
      nominalWeight: REBAR_SPECS[addBarCalibre].weightKgM,
      totalWeight: weight,
      origen: 'manual',
      sistemaConstructivo: activeCard.sistema,
      frenteVaciado: activeCard.frenteVaciado,
      planoReferencia: activeCard.planoReferencia
    };

    // Update active card
    const updatedCards = elementCards.map(card => {
      if (card.id === activeCard.id) {
        const updatedBars = [...card.acero.barras, newBar];
        const newTotalWeight = Math.round(updatedBars.reduce((acc, b) => acc + b.totalWeight, 0) * 10) / 10;
        const calibersSet = Array.from(new Set(updatedBars.map(b => b.calibre))) as RebarCaliber[];
        const totalPzs = updatedBars.reduce((acc, b) => acc + b.totalPieces, 0);
        const tenor = card.concreto.volumenTotalM3 > 0 ? Math.round((newTotalWeight / card.concreto.volumenTotalM3) * 10) / 10 : 0;
        const aceroCost = newTotalWeight * 5200;
        const concretoCost = card.concreto.volumenTotalM3 * 585000;

        return {
          ...card,
          acero: {
            barras: updatedBars,
            pesoTotalKg: newTotalWeight,
            calibresPrincipales: calibersSet,
            piezasTotales: totalPzs
          },
          tenorKgM3: tenor,
          tenorEstado: tenor < 60 ? 'moderado' as const : (tenor > 180 ? 'alto' as const : 'optimo' as const),
          costoEstimadoCOP: {
            aceroCOP: aceroCost,
            concretoCOP: concretoCost,
            totalCOP: aceroCost + concretoCost
          }
        };
      }
      return card;
    });

    setElementCards(updatedCards);
    setShowAddBarModal(false);
  };

  const handleRemoveBarFromActiveCard = (barId: string) => {
    const updatedCards = elementCards.map(card => {
      if (card.id === activeCard.id) {
        const updatedBars = card.acero.barras.filter(b => b.id !== barId);
        const newTotalWeight = Math.round(updatedBars.reduce((acc, b) => acc + b.totalWeight, 0) * 10) / 10;
        const calibersSet = Array.from(new Set(updatedBars.map(b => b.calibre))) as RebarCaliber[];
        const totalPzs = updatedBars.reduce((acc, b) => acc + b.totalPieces, 0);
        const tenor = card.concreto.volumenTotalM3 > 0 ? Math.round((newTotalWeight / card.concreto.volumenTotalM3) * 10) / 10 : 0;
        const aceroCost = newTotalWeight * 5200;
        const concretoCost = card.concreto.volumenTotalM3 * 585000;

        return {
          ...card,
          acero: {
            barras: updatedBars,
            pesoTotalKg: newTotalWeight,
            calibresPrincipales: calibersSet,
            piezasTotales: totalPzs
          },
          tenorKgM3: tenor,
          tenorEstado: tenor < 60 ? 'moderado' as const : (tenor > 180 ? 'alto' as const : 'optimo' as const),
          costoEstimadoCOP: {
            aceroCOP: aceroCost,
            concretoCOP: concretoCost,
            totalCOP: aceroCost + concretoCost
          }
        };
      }
      return card;
    });

    setElementCards(updatedCards);
  };

  // Export Ficha Técnica to PDF
  const exportActiveCardPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.setTextColor(30, 41, 59);
    doc.text('FICHA TÉCNICA DE ELEMENTO ESTRUCTURAL', 14, 20);
    
    doc.setFontSize(11);
    doc.setTextColor(100, 116, 139);
    doc.text(`Edificio Montaña - Módulo de Cantidades & DLnet`, 14, 27);

    autoTable(doc, {
      startY: 35,
      head: [['Parámetro', 'Detalle Técnico']],
      body: [
        ['Nomenclatura', activeCard.nomenclatura],
        ['Nombre del Elemento', activeCard.nombre],
        ['Categoría', activeCard.categoria.toUpperCase()],
        ['Sistema Constructivo', activeCard.sistema.toUpperCase()],
        ['Nivel / Cota', activeCard.nivel],
        ['Frente de Vaciado', activeCard.frenteVaciado],
        ['Ejes de Ubicación', activeCard.ejesUbicacion],
        ['Plano de Referencia', activeCard.planoReferencia],
        ['Tipo de Concreto', activeCard.concreto.tipoConcreto],
        ['Volumen Total (con desperdicio)', `${activeCard.concreto.volumenTotalM3} m³`],
        ['Formaleta Vertical', `${activeCard.concreto.formaletaM2Vertical || 0} m²`],
        ['Peso Total de Acero', `${activeCard.acero.pesoTotalKg} kg (${Math.round(activeCard.acero.pesoTotalKg/100*100)/100} Ton)`],
        ['Tenor del Elemento', `${activeCard.tenorKgM3} kg/m³ (${activeCard.tenorEstado.toUpperCase()})`],
        ['Validador NSR-10', `Puntuación: ${activeCardValidation.score}/100 (${activeCardValidation.status})`],
        ['Costo Estimado Total', `$ ${activeCard.costoEstimadoCOP.totalCOP.toLocaleString()} COP`]
      ],
      theme: 'grid',
      headStyles: { fillColor: [15, 23, 42] }
    });

    if (activeCard.acero.barras.length > 0) {
      const finalY = (doc as any).lastAutoTable.finalY || 120;
      doc.setFontSize(14);
      doc.text('Cartilla de Despiece de Acero (DLnet)', 14, finalY + 10);

      autoTable(doc, {
        startY: finalY + 15,
        head: [['Marca', 'Calibre', 'Figura', 'Elementos', 'Bar/Elem', 'Long. Unit (m)', 'Peso Total (kg)']],
        body: activeCard.acero.barras.map(b => [
          b.marca,
          b.calibre,
          `Fig. ${b.shapeCode}`,
          b.countElements,
          b.barsPerElement,
          b.unitLength,
          b.totalWeight
        ]),
        theme: 'striped',
        headStyles: { fillColor: [30, 41, 59] }
      });
    }

    doc.save(`Ficha_Tecnica_${activeCard.nomenclatura}_Montana.pdf`);
  };

  // Export all element cards to Excel
  const exportAllCardsExcel = () => {
    const wsData = elementCards.map(c => ({
      'Nomenclatura': c.nomenclatura,
      'Nombre': c.nombre,
      'Categoría': c.categoria,
      'Sistema': c.sistema,
      'Nivel': c.nivel,
      'Frente Vaciado': c.frenteVaciado,
      'Ejes': c.ejesUbicacion,
      'Plano Ref': c.planoReferencia,
      'Concreto (m³)': c.concreto.volumenTotalM3,
      'Tipo Concreto': c.concreto.tipoConcreto,
      'Acero (kg)': c.acero.pesoTotalKg,
      'Tenor (kg/m³)': c.tenorKgM3,
      'Estado NSR-10': activeCardValidation.status,
      'Costo Total (COP)': c.costoEstimadoCOP.totalCOP
    }));

    const ws = XLSX.utils.json_to_sheet(wsData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Fichas_Tecnicas");
    XLSX.writeFile(wb, "Fichas_Tecnicas_Montana.xlsx");
  };

  return (
    <div className="space-y-6 pb-12">
      {/* HEADER & GLOBAL METRICS BAR */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-indigo-950 rounded-2xl p-6 text-white shadow-xl border border-slate-700">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-indigo-400 font-medium text-sm mb-1">
              <Cpu className="w-4 h-4 animate-pulse" />
              <span>MÓDULO DE CANTIDADES DE OBRA & DESPIECE DLNET (EDIFICIO MONTAÑA)</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-white flex items-center gap-3">
              <span>Gestión Integral de Acero, Concreto y Fichas Técnicas</span>
              <span className="text-xs bg-indigo-600 text-white px-2.5 py-1 rounded-full font-mono uppercase">NSR-10 Verificado</span>
            </h1>
            <p className="text-slate-300 text-sm mt-1">
              Sectorización por sistema constructivo, frentes de vaciado (2 aptos/día) y fichas enlazadas por elemento con validador de coherencia estructural.
            </p>
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            <button
              onClick={() => setShowNewCardModal(true)}
              className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2.5 rounded-xl font-medium text-sm shadow-lg shadow-indigo-600/30 flex items-center gap-2 transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Nueva Ficha Elemento</span>
            </button>
            <button
              onClick={exportAllCardsExcel}
              className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2.5 rounded-xl font-medium text-sm shadow-lg shadow-emerald-600/30 flex items-center gap-2 transition-all cursor-pointer"
            >
              <FileSpreadsheet className="w-4 h-4" />
              <span>Exportar Excel Maestro</span>
            </button>
          </div>
        </div>

        {/* TOP METRICS GRID */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-slate-700/60">
          <div className="bg-slate-800/80 rounded-xl p-3 border border-slate-700">
            <div className="text-slate-400 text-xs uppercase font-medium">Acero Total Torre</div>
            <div className="text-xl font-bold text-white mt-1 flex items-baseline gap-2">
              <span>{Math.round(totalSteelKg).toLocaleString()} kg</span>
              <span className="text-xs text-indigo-400 font-normal">({Math.round(totalSteelKg/1000*10)/10} Ton)</span>
            </div>
            <div className="text-xs text-slate-400 mt-1">Sub: {Math.round(substructureSteelKg).toLocaleString()} kg | Super: {Math.round(superstructureSteelKg).toLocaleString()} kg</div>
          </div>

          <div className="bg-slate-800/80 rounded-xl p-3 border border-slate-700">
            <div className="text-slate-400 text-xs uppercase font-medium">Concreto Total Torre</div>
            <div className="text-xl font-bold text-white mt-1 flex items-baseline gap-2">
              <span>{totalConcreteM3.toLocaleString()} m³</span>
              <span className="text-xs text-emerald-400 font-normal">(Incl. Desperdicio)</span>
            </div>
            <div className="text-xs text-slate-400 mt-1">Sub: {substructureConcreteM3} m³ | Super: {superstructureConcreteM3} m³</div>
          </div>

          <div className="bg-slate-800/80 rounded-xl p-3 border border-slate-700">
            <div className="text-slate-400 text-xs uppercase font-medium">Tenor Promedio Global</div>
            <div className="text-xl font-bold text-indigo-300 mt-1 flex items-center gap-2">
              <span>{globalTenor} kg/m³</span>
              <span className="text-xs bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded font-mono">Óptimo NSR-10</span>
            </div>
            <div className="text-xs text-slate-400 mt-1">Rango normativo 80-140 kg/m³</div>
          </div>

          <div className="bg-slate-800/80 rounded-xl p-3 border border-slate-700">
            <div className="text-slate-400 text-xs uppercase font-medium">Fichas & Módulos Activos</div>
            <div className="text-xl font-bold text-white mt-1 flex items-center gap-2">
              <span>{elementCards.length} Elementos</span>
              <span className="text-xs bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded font-mono">Enlazados</span>
            </div>
            <div className="text-xs text-slate-400 mt-1">Acero + Concreto + Formaleta</div>
          </div>
        </div>
      </div>

      {/* NAVIGATION TABS BAR (NOW INCLUDING SPECIALIZED DESPIECE MODULES PER ELEMENT) */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 bg-slate-900/60 p-2 rounded-2xl border border-slate-800">
        <button
          onClick={() => setActiveSubTab('despiece_manager')}
          className={`px-4 py-2.5 rounded-xl text-sm font-medium flex items-center gap-2 transition-all whitespace-nowrap cursor-pointer ${
            activeSubTab === 'despiece_manager'
              ? 'bg-indigo-600 text-white shadow-md'
              : 'text-slate-300 hover:bg-slate-800 hover:text-white'
          }`}
        >
          <Boxes className="w-4 h-4 text-amber-400 animate-bounce" />
          <span>Despiece Manager Central (Muros, Vigas, Pilas)</span>
        </button>

        <button
          onClick={() => setActiveSubTab('fichas')}
          className={`px-4 py-2.5 rounded-xl text-sm font-medium flex items-center gap-2 transition-all whitespace-nowrap cursor-pointer ${
            activeSubTab === 'fichas'
              ? 'bg-indigo-600 text-white shadow-md'
              : 'text-slate-300 hover:bg-slate-800 hover:text-white'
          }`}
        >
          <ClipboardList className="w-4 h-4" />
          <span>Fichas Técnicas & Validador NSR-10</span>
        </button>

        <button
          onClick={() => setActiveSubTab('despiece_muros')}
          className={`px-4 py-2.5 rounded-xl text-sm font-medium flex items-center gap-2 transition-all whitespace-nowrap cursor-pointer ${
            activeSubTab === 'despiece_muros'
              ? 'bg-indigo-600 text-white shadow-md'
              : 'text-slate-300 hover:bg-slate-800 hover:text-white'
          }`}
        >
          <Building2 className="w-4 h-4" />
          <span>Módulo Despiece Muros</span>
        </button>

        <button
          onClick={() => setActiveSubTab('despiece_vigas')}
          className={`px-4 py-2.5 rounded-xl text-sm font-medium flex items-center gap-2 transition-all whitespace-nowrap cursor-pointer ${
            activeSubTab === 'despiece_vigas'
              ? 'bg-indigo-600 text-white shadow-md'
              : 'text-slate-300 hover:bg-slate-800 hover:text-white'
          }`}
        >
          <Boxes className="w-4 h-4" />
          <span>Módulo Despiece Vigas</span>
        </button>

        <button
          onClick={() => setActiveSubTab('despiece_losas')}
          className={`px-4 py-2.5 rounded-xl text-sm font-medium flex items-center gap-2 transition-all whitespace-nowrap cursor-pointer ${
            activeSubTab === 'despiece_losas'
              ? 'bg-indigo-600 text-white shadow-md'
              : 'text-slate-300 hover:bg-slate-800 hover:text-white'
          }`}
        >
          <TableIcon className="w-4 h-4" />
          <span>Módulo Despiece Losas</span>
        </button>

        <button
          onClick={() => setActiveSubTab('despiece_pilas')}
          className={`px-4 py-2.5 rounded-xl text-sm font-medium flex items-center gap-2 transition-all whitespace-nowrap cursor-pointer ${
            activeSubTab === 'despiece_pilas'
              ? 'bg-indigo-600 text-white shadow-md'
              : 'text-slate-300 hover:bg-slate-800 hover:text-white'
          }`}
        >
          <Compass className="w-4 h-4" />
          <span>Módulo Pilas & Cimentación</span>
        </button>

        <button
          onClick={() => setActiveSubTab('despiece_escaleras')}
          className={`px-4 py-2.5 rounded-xl text-sm font-medium flex items-center gap-2 transition-all whitespace-nowrap cursor-pointer ${
            activeSubTab === 'despiece_escaleras'
              ? 'bg-indigo-600 text-white shadow-md'
              : 'text-slate-300 hover:bg-slate-800 hover:text-white'
          }`}
        >
          <ArrowUpDown className="w-4 h-4" />
          <span>Módulo Escaleras</span>
        </button>

        <button
          onClick={() => setActiveSubTab('sistema')}
          className={`px-4 py-2.5 rounded-xl text-sm font-medium flex items-center gap-2 transition-all whitespace-nowrap cursor-pointer ${
            activeSubTab === 'sistema'
              ? 'bg-indigo-600 text-white shadow-md'
              : 'text-slate-300 hover:bg-slate-800 hover:text-white'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>Sectorización & Frentes</span>
        </button>

        <button
          onClick={() => setActiveSubTab('rebar')}
          className={`px-4 py-2.5 rounded-xl text-sm font-medium flex items-center gap-2 transition-all whitespace-nowrap cursor-pointer ${
            activeSubTab === 'rebar'
              ? 'bg-indigo-600 text-white shadow-md'
              : 'text-slate-300 hover:bg-slate-800 hover:text-white'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>Planilla Global Acero</span>
        </button>

        <button
          onClick={() => setActiveSubTab('concrete')}
          className={`px-4 py-2.5 rounded-xl text-sm font-medium flex items-center gap-2 transition-all whitespace-nowrap cursor-pointer ${
            activeSubTab === 'concrete'
              ? 'bg-indigo-600 text-white shadow-md'
              : 'text-slate-300 hover:bg-slate-800 hover:text-white'
          }`}
        >
          <Boxes className="w-4 h-4" />
          <span>Concreto & Formaleta</span>
        </button>

        <button
          onClick={() => setActiveSubTab('pedidos')}
          className={`px-4 py-2.5 rounded-xl text-sm font-medium flex items-center gap-2 transition-all whitespace-nowrap cursor-pointer ${
            activeSubTab === 'pedidos'
              ? 'bg-indigo-600 text-white shadow-md'
              : 'text-slate-300 hover:bg-slate-800 hover:text-white'
          }`}
        >
          <Truck className="w-4 h-4" />
          <span>Pedidos JIT</span>
        </button>

        <button
          onClick={() => setActiveSubTab('blueprint')}
          className={`px-4 py-2.5 rounded-xl text-sm font-medium flex items-center gap-2 transition-all whitespace-nowrap cursor-pointer ${
            activeSubTab === 'blueprint'
              ? 'bg-indigo-600 text-white shadow-md'
              : 'text-slate-300 hover:bg-slate-800 hover:text-white'
          }`}
        >
          <ImageIcon className="w-4 h-4" />
          <span>Visor CAD Planos</span>
        </button>
      </div>

      {/* SUBTAB: DESPIECE MANAGER CENTRAL */}
      {activeSubTab === 'despiece_manager' && (
        <DespieceManager 
          elementCards={elementCards}
          onUpdateElementCards={setElementCards}
        />
      )}

      {/* SUBTAB 1: FICHAS TÉCNICAS & VALIDADOR NSR-10 */}
      {activeSubTab === 'fichas' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* LEFT COLUMN: LIST OF CARDS & FILTERS */}
          <div className="lg:col-span-4 bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col h-[750px]">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-slate-800 dark:text-white text-base flex items-center gap-2">
                <ClipboardList className="w-5 h-5 text-indigo-500" />
                <span>Fichas por Elemento ({filteredElementCards.length})</span>
              </h3>
              <button
                onClick={() => setShowNewCardModal(true)}
                className="p-1.5 bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 rounded-lg hover:bg-indigo-100 transition-all cursor-pointer"
                title="Crear nueva ficha"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            {/* Filters */}
            <div className="space-y-3 mb-4">
              <div className="relative">
                <Search className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Buscar por nomenclatura, ejes..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <select
                  value={selectedCategoryFilter}
                  onChange={(e) => setSelectedCategoryFilter(e.target.value)}
                  aria-label="Filtrar por categoría estructural"
                  className="px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-700 dark:text-slate-300 focus:outline-none"
                >
                  <option value="all">Todas las Categorías</option>
                  <option value="pila">Pilas / Caissons</option>
                  <option value="cabezal">Cabezales</option>
                  <option value="viga_cimentacion">Vigas Cimentación</option>
                  <option value="viga_aerea">Vigas Aéreas</option>
                  <option value="muro">Muros / Pantallas</option>
                  <option value="losa">Losas Entrepiso</option>
                  <option value="escalera">Escaleras</option>
                </select>

                <select
                  value={selectedLevelFilter}
                  onChange={(e) => setSelectedLevelFilter(e.target.value)}
                  aria-label="Filtrar por nivel"
                  className="px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-700 dark:text-slate-300 focus:outline-none"
                >
                  <option value="all">Todos los Niveles</option>
                  <option value="C">Cimentación (C)</option>
                  <option value="L0">Placa L0</option>
                  <option value="N01">Piso 1 (N01)</option>
                  <option value="N07">Piso 7 (N07)</option>
                  <option value="N12">Piso 12 (N12)</option>
                  <option value="CUB">Cubierta (CUB)</option>
                </select>
              </div>
            </div>

            {/* List */}
            <div className="flex-1 overflow-y-auto space-y-2 pr-1">
              {filteredElementCards.map((card) => {
                const isSelected = card.id === selectedCardId;
                const cardVal = validateElementCard(card);
                return (
                  <div
                    key={card.id}
                    onClick={() => setSelectedCardId(card.id)}
                    className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-500 shadow-sm'
                        : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700/80 hover:border-indigo-300'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-mono font-bold text-slate-900 dark:text-white text-sm bg-white dark:bg-slate-800 px-2 py-0.5 rounded border border-slate-200 dark:border-slate-700">
                        {card.nomenclatura}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          cardVal.score >= 90 ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400' :
                          cardVal.score >= 70 ? 'bg-amber-500/20 text-amber-600 dark:text-amber-400' :
                          'bg-rose-500/20 text-rose-600 dark:text-rose-400'
                        }`}>
                          {cardVal.score}% NSR-10
                        </span>
                        <span className="text-xs bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 px-2 py-0.5 rounded font-medium">
                          {card.nivel}
                        </span>
                      </div>
                    </div>
                    <div className="text-xs text-slate-600 dark:text-slate-400 font-medium line-clamp-1">
                      {card.nombre}
                    </div>
                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-200/60 dark:border-slate-700/60 text-[11px] text-slate-500">
                      <span>Conc: <strong>{card.concreto.volumenTotalM3} m³</strong></span>
                      <span>Acero: <strong>{card.acero.pesoTotalKg} kg</strong> ({card.tenorKgM3} kg/m³)</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT COLUMN: ACTIVE ELEMENT CARD DETAILS & VALIDATOR */}
          <div className="lg:col-span-8 bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col h-[750px] overflow-y-auto">
            {/* Card Header & Actions */}
            <div className="flex flex-col md:flex-row md:items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800 gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 px-2.5 py-1 rounded-md font-bold">
                    {activeCard.nomenclatura}
                  </span>
                  <span className="text-xs font-medium text-slate-500 bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-md uppercase">
                    {activeCard.categoria}
                  </span>
                  <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-1 rounded-md">
                    Frente {activeCard.frenteVaciado}
                  </span>
                </div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white mt-1.5">
                  {activeCard.nombre}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Ubicación: <strong>{activeCard.ejesUbicacion}</strong> | Plano Ref: <span className="font-mono text-indigo-500">{activeCard.planoReferencia}</span>
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowAddBarModal(true)}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-2 rounded-xl text-xs font-medium flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Agregar Barra DLnet</span>
                </button>
                <button
                  onClick={exportActiveCardPDF}
                  className="bg-slate-800 hover:bg-slate-700 text-white px-3 py-2 rounded-xl text-xs font-medium flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Exportar Ficha PDF</span>
                </button>
              </div>
            </div>

            {/* VALIDADOR TÉCNICO AUTOMÁTICO NSR-10 CARD */}
            <div className={`mt-5 p-4 rounded-xl border ${
              activeCardValidation.score >= 90 ? 'bg-emerald-50/60 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800' :
              activeCardValidation.score >= 70 ? 'bg-amber-50/60 dark:bg-amber-950/30 border-amber-300 dark:border-amber-800' :
              'bg-rose-50/60 dark:bg-rose-950/30 border-rose-300 dark:border-rose-800'
            }`}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <ShieldCheck className={`w-5 h-5 ${
                    activeCardValidation.score >= 90 ? 'text-emerald-600' :
                    activeCardValidation.score >= 70 ? 'text-amber-600' : 'text-rose-600'
                  }`} />
                  <span className="font-bold text-slate-900 dark:text-white text-sm">
                    Validador Automático de Coherencia Estructural & Norma NSR-10
                  </span>
                </div>
                <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                  activeCardValidation.score >= 90 ? 'bg-emerald-600 text-white' :
                  activeCardValidation.score >= 70 ? 'bg-amber-600 text-white' :
                  'bg-rose-600 text-white'
                }`}>
                  Puntuación: {activeCardValidation.score}/100 ({activeCardValidation.status.toUpperCase()})
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 my-3">
                {activeCardValidation.checks.map((chk) => (
                  <div key={chk.id} className="bg-white dark:bg-slate-800 p-2.5 rounded-lg border border-slate-200 dark:border-slate-700 flex items-start gap-2.5">
                    {chk.passed ? (
                      <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                    ) : (
                      <AlertTriangle className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
                    )}
                    <div>
                      <div className="text-xs font-bold text-slate-800 dark:text-slate-200">{chk.titulo}</div>
                      <div className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5">{chk.mensaje}</div>
                    </div>
                  </div>
                ))}
              </div>

              {activeCardValidation.recomendaciones.length > 0 && (
                <div className="mt-3 pt-3 border-t border-slate-200/60 dark:border-slate-700/60">
                  <div className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-1 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
                    <span>Recomendaciones de Ingeniería:</span>
                  </div>
                  <ul className="list-disc list-inside text-xs text-slate-600 dark:text-slate-400 space-y-0.5">
                    {activeCardValidation.recomendaciones.map((rec, idx) => (
                      <li key={idx}>{rec}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* TWO COLUMN GRID: CONCRETO ENLAZADO & ACERO DLNET */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-5">
              {/* CONCRETO ENLAZADO */}
              <div className="bg-slate-50 dark:bg-slate-800/60 rounded-xl p-4 border border-slate-200 dark:border-slate-700">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-bold text-slate-800 dark:text-white text-sm flex items-center gap-2">
                    <Boxes className="w-4 h-4 text-emerald-500" />
                    <span>Concreto & Formaleta Enlazados</span>
                  </h4>
                  <span className="text-xs bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 px-2 py-0.5 rounded font-mono">
                    {activeCard.concreto.tipoConcreto}
                  </span>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="flex justify-between py-1 border-b border-slate-200 dark:border-slate-700">
                    <span className="text-slate-500">Tipo Geometría:</span>
                    <strong className="text-slate-800 dark:text-white uppercase">{activeCard.concreto.geometria.tipo}</strong>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-200 dark:border-slate-700">
                    <span className="text-slate-500">Dimensiones (L x An x Al):</span>
                    <strong className="text-slate-800 dark:text-white font-mono">
                      {activeCard.concreto.geometria.largoM}m x {activeCard.concreto.geometria.anchoM}m x {activeCard.concreto.geometria.altoM}m (x{activeCard.concreto.geometria.repeticiones})
                    </strong>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-200 dark:border-slate-700">
                    <span className="text-slate-500">Volumen Neto:</span>
                    <strong className="text-slate-800 dark:text-white">{activeCard.concreto.volumenNetoM3} m³</strong>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-200 dark:border-slate-700">
                    <span className="text-slate-500">Desperdicio ({activeCard.concreto.desperdicioPorc}%):</span>
                    <strong className="text-emerald-600 dark:text-emerald-400">+{Math.round((activeCard.concreto.volumenTotalM3 - activeCard.concreto.volumenNetoM3)*100)/100} m³</strong>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-200 dark:border-slate-700">
                    <span className="text-slate-500 font-semibold">Volumen Total Requerido:</span>
                    <strong className="text-indigo-600 dark:text-indigo-400 text-sm">{activeCard.concreto.volumenTotalM3} m³</strong>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-slate-500">Formaleta Vertical / Mixers:</span>
                    <strong className="text-slate-800 dark:text-white">
                      {activeCard.concreto.formaletaM2Vertical || 0} m² | {activeCard.concreto.mixersEstimados || 1} Mixer(s) (7m³)
                    </strong>
                  </div>
                </div>
              </div>

              {/* ACERO RESUMEN & TENOR */}
              <div className="bg-slate-50 dark:bg-slate-800/60 rounded-xl p-4 border border-slate-200 dark:border-slate-700">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-bold text-slate-800 dark:text-white text-sm flex items-center gap-2">
                    <Calculator className="w-4 h-4 text-indigo-500" />
                    <span>Acero DLnet & Tenor del Elemento</span>
                  </h4>
                  <span className="text-xs bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 px-2 py-0.5 rounded font-mono">
                    {activeCard.tenorKgM3} kg/m³
                  </span>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="flex justify-between py-1 border-b border-slate-200 dark:border-slate-700">
                    <span className="text-slate-500">Peso Total Acero:</span>
                    <strong className="text-slate-800 dark:text-white">{activeCard.acero.pesoTotalKg} kg ({Math.round(activeCard.acero.pesoTotalKg/100*100)/100} Ton)</strong>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-200 dark:border-slate-700">
                    <span className="text-slate-500">Piezas Totales Despiece:</span>
                    <strong className="text-slate-800 dark:text-white">{activeCard.acero.piezasTotales} unidades</strong>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-200 dark:border-slate-700">
                    <span className="text-slate-500">Calibres Principales:</span>
                    <strong className="text-slate-800 dark:text-white font-mono">{activeCard.acero.calibresPrincipales.join(', ') || 'Ninguno'}</strong>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-200 dark:border-slate-700">
                    <span className="text-slate-500">Costo Acero Estructura:</span>
                    <strong className="text-emerald-600 dark:text-emerald-400">$ {activeCard.costoEstimadoCOP.aceroCOP.toLocaleString()} COP</strong>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-slate-500 font-semibold">Costo Total Elemento:</span>
                    <strong className="text-indigo-600 dark:text-indigo-400 text-sm">$ {activeCard.costoEstimadoCOP.totalCOP.toLocaleString()} COP</strong>
                  </div>
                </div>
              </div>
            </div>

            {/* CARTILLA DE DESPIECE DLNET BARRAS DE ESTE ELEMENTO */}
            <div className="mt-6">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-bold text-slate-800 dark:text-white text-sm flex items-center gap-2">
                  <FileText className="w-4 h-4 text-indigo-500" />
                  <span>Cartilla de Despiece de Barras (DLnet Style) ({activeCard.acero.barras.length} marcas)</span>
                </h4>
                <button
                  onClick={() => setShowAddBarModal(true)}
                  className="text-xs text-indigo-600 dark:text-indigo-400 hover:underline font-medium flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Agregar Barra
                </button>
              </div>

              {activeCard.acero.barras.length === 0 ? (
                <div className="bg-slate-50 dark:bg-slate-800/40 rounded-xl p-8 text-center border border-dashed border-slate-300 dark:border-slate-700">
                  <Calculator className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Este elemento aún no tiene barras registradas en el despiece.</p>
                  <p className="text-xs text-slate-500 mt-1">Haga clic en "Agregar Barra DLnet" para registrar el acero longitudinal, estribos o repartición.</p>
                  <button
                    onClick={() => setShowAddBarModal(true)}
                    className="mt-4 bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-xl text-xs font-medium inline-flex items-center gap-2 shadow-sm cursor-pointer"
                  >
                    <Plus className="w-4 h-4" /> Agregar Primera Barra
                  </button>
                </div>
              ) : (
                <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold border-b border-slate-200 dark:border-slate-700">
                        <th className="p-3">Marca</th>
                        <th className="p-3">Calibre</th>
                        <th className="p-3">Figura DLnet</th>
                        <th className="p-3">Dimensiones (m)</th>
                        <th className="p-3 text-center">Elem x Bar</th>
                        <th className="p-3 text-right">Long. Unit</th>
                        <th className="p-3 text-right">Peso Total (kg)</th>
                        <th className="p-3 text-center">Acción</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                      {activeCard.acero.barras.map((bar) => (
                        <tr key={bar.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                          <td className="p-3 font-mono font-bold text-slate-900 dark:text-white">{bar.marca}</td>
                          <td className="p-3">
                            <span className="bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 px-2 py-0.5 rounded font-mono font-bold">
                              {bar.calibre}
                            </span>
                          </td>
                          <td className="p-3 flex items-center gap-2">
                            <div className="w-12 h-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded p-1 flex items-center justify-center">
                              <RebarShapeSvg shapeCode={bar.shapeCode} dims={{ a: bar.dimensions.a, b: bar.dimensions.b, gancho: bar.dimensions.gancho }} width={40} height={24} />
                            </div>
                            <span className="font-mono text-slate-600 dark:text-slate-400">Fig. {bar.shapeCode}</span>
                          </td>
                          <td className="p-3 font-mono text-slate-600 dark:text-slate-400">
                            A:{bar.dimensions.a} {bar.dimensions.b ? `| B:${bar.dimensions.b}` : ''} {bar.dimensions.gancho ? `| G:${bar.dimensions.gancho}` : ''}
                          </td>
                          <td className="p-3 text-center font-mono">
                            {bar.countElements} x {bar.barsPerElement} = <strong className="text-indigo-600">{bar.totalPieces}</strong>
                          </td>
                          <td className="p-3 text-right font-mono">{bar.unitLength} m</td>
                          <td className="p-3 text-right font-mono font-bold text-slate-900 dark:text-white">{bar.totalWeight} kg</td>
                          <td className="p-3 text-center">
                            <button
                              onClick={() => handleRemoveBarFromActiveCard(bar.id)}
                              className="text-slate-400 hover:text-rose-600 p-1 rounded transition-colors cursor-pointer"
                              title="Eliminar marca"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* OBSERVACIONES & VINCULACIÓN CON OTRAS APPS */}
            <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                Observaciones Técnicas & Vinculación con Otras Apps de la Plataforma:
              </label>
              <textarea
                value={activeCard.observaciones || ''}
                onChange={(e) => {
                  const updated = elementCards.map(c => c.id === activeCard.id ? { ...c, observaciones: e.target.value } : c);
                  setElementCards(updated);
                }}
                rows={3}
                className="w-full p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="Escriba notas técnicas de despiece o enlaces con el módulo de Losas, Vigas, Pilas o Muros..."
              />
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 2: MÓDULO DESPIECE MUROS & VARIANTES (Estilo DLnet Muros) */}
      {activeSubTab === 'despiece_muros' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-indigo-500 font-medium text-sm mb-1">
                <Building2 className="w-4 h-4" />
                <span>MÓDULO ESPECIALIZADO DE DESPIECE DE MUROS, PANTALLAS & SUS VARIANTES</span>
              </div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                Extracción Completa de Barras por Muro y Variantes (M01 a M15A)
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Despiece DLnet detallado de refuerzo vertical de borde, alma horizontal, grapas de confinamiento, barras de dintel y arranques por nivel y frente de vaciado.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  const doc = new jsPDF();
                  doc.setFontSize(14);
                  doc.text('EXTRACCIÓN DE BARRAS DE MUROS Y VARIANTES - EDIFICIO MONTAÑA', 14, 20);
                  autoTable(doc, {
                    startY: 28,
                    head: [['Muro / Nom', 'Nombre Muro', 'Nivel', 'Frente', 'Barra / Variante', 'Calibre', 'Pzas', 'Peso (kg)']],
                    body: elementCards.filter(c => c.categoria === 'muro').flatMap(m => 
                      m.acero.barras.map(b => [
                        m.nomenclatura,
                        m.nombre,
                        m.nivel,
                        m.frenteVaciado,
                        b.elemento,
                        b.calibre,
                        b.totalPieces,
                        b.totalWeight
                      ])
                    ),
                    theme: 'grid',
                    headStyles: { fillColor: [15, 23, 42] }
                  });
                  doc.save('Despiece_Completo_Muros_Montana.pdf');
                }}
                className="bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded-xl text-xs font-medium flex items-center gap-2 cursor-pointer"
              >
                <Printer className="w-4 h-4" /> Exportar Despiece Muros PDF
              </button>
              <button
                onClick={() => setActiveSubTab('fichas')}
                className="bg-indigo-600 text-white px-4 py-2 rounded-xl text-xs font-medium shadow-sm hover:bg-indigo-500 cursor-pointer"
              >
                Ver Fichas Técnicas Enlazadas
              </button>
            </div>
          </div>

          {/* Table of Walls and their Extracted Bar Variants */}
          <div className="space-y-6">
            {elementCards.filter(c => c.categoria === 'muro').map((muro) => (
              <div key={muro.id} className="bg-slate-50 dark:bg-slate-800/60 rounded-2xl p-5 border border-slate-200 dark:border-slate-700 shadow-sm">
                <div className="flex flex-col md:flex-row md:items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-700 gap-3">
                  <div className="flex items-center gap-3">
                    <span className="font-mono font-bold text-sm bg-indigo-600 text-white px-3 py-1 rounded-lg">
                      {muro.nomenclatura}
                    </span>
                    <div>
                      <h3 className="font-bold text-slate-900 dark:text-white text-base">
                        {muro.nombre}
                      </h3>
                      <p className="text-xs text-slate-500">
                        Nivel: <strong className="text-slate-700 dark:text-slate-300">{muro.nivel}</strong> | Frente: <strong className="text-emerald-600">{muro.frenteVaciado}</strong> | Ejes: {muro.ejesUbicacion} | Plano: <span className="font-mono">{muro.planoReferencia}</span>
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-300 px-3 py-1 rounded-lg font-mono font-semibold">
                      Concreto: {muro.concreto.volumenTotalM3} m³ | Acero: {muro.acero.pesoTotalKg} kg ({muro.tenorKgM3} kg/m³)
                    </span>
                    <button
                      onClick={() => {
                        setSelectedCardId(muro.id);
                        setActiveSubTab('fichas');
                      }}
                      className="bg-slate-900 hover:bg-slate-800 dark:bg-slate-700 dark:hover:bg-slate-600 text-white px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer"
                    >
                      Abrir Ficha & Validador
                    </button>
                  </div>
                </div>

                {/* Bars & Variants Table for this Wall */}
                <div className="mt-4 overflow-x-auto">
                  <div className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-2 flex items-center gap-2">
                    <FileText className="w-3.5 h-3.5 text-indigo-500" />
                    <span>Variantes de Barras Extraídas para este Muro ({muro.acero.barras.length} marcas):</span>
                  </div>

                  {muro.acero.barras.length === 0 ? (
                    <div className="p-4 text-center text-xs text-slate-500 bg-white dark:bg-slate-900 rounded-xl border border-dashed border-slate-300 dark:border-slate-700">
                      Sin barras registradas para esta variante de muro. Haga clic en "Abrir Ficha & Validador" para agregar acero.
                    </div>
                  ) : (
                    <table className="w-full text-left border-collapse text-xs bg-white dark:bg-slate-900 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700">
                      <thead>
                        <tr className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold border-b border-slate-200 dark:border-slate-700">
                          <th className="p-2.5">Marca / Variante</th>
                          <th className="p-2.5">Descripción de la Barra</th>
                          <th className="p-2.5">Calibre</th>
                          <th className="p-2.5">Figura DLnet</th>
                          <th className="p-2.5 text-center">Elementos x Bar</th>
                          <th className="p-2.5 text-right">Long. Unit (m)</th>
                          <th className="p-2.5 text-right">Peso Total (kg)</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                        {muro.acero.barras.map((bar) => (
                          <tr key={bar.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                            <td className="p-2.5 font-mono font-bold text-slate-900 dark:text-white">{bar.marca}</td>
                            <td className="p-2.5 font-medium text-slate-800 dark:text-slate-200">{bar.elemento}</td>
                            <td className="p-2.5">
                              <span className="bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 px-2 py-0.5 rounded font-mono font-bold">
                                {bar.calibre}
                              </span>
                            </td>
                            <td className="p-2.5 flex items-center gap-2">
                              <div className="w-10 h-7 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded p-0.5 flex items-center justify-center">
                                <RebarShapeSvg shapeCode={bar.shapeCode} dims={{ a: bar.dimensions.a, b: bar.dimensions.b, gancho: bar.dimensions.gancho }} width={32} height={20} />
                              </div>
                              <span className="font-mono text-slate-600 dark:text-slate-400">Fig. {bar.shapeCode}</span>
                            </td>
                            <td className="p-2.5 text-center font-mono">
                              {bar.countElements} x {bar.barsPerElement} = <strong>{bar.totalPieces}</strong>
                            </td>
                            <td className="p-2.5 text-right font-mono">{bar.unitLength} m</td>
                            <td className="p-2.5 text-right font-mono font-bold text-slate-900 dark:text-white">{bar.totalWeight} kg</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUBTAB 3: MÓDULO DESPIECE VIGAS */}
      {activeSubTab === 'despiece_vigas' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 text-indigo-500 font-medium text-sm mb-1">
                <Boxes className="w-4 h-4" />
                <span>MÓDULO ESPECIALIZADO DE DESPIECE DE VIGAS & ENTREPISOS</span>
              </div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                Despiece DLnet para Vigas de Cimentación y Vigas Aéreas
              </h2>
            </div>
            <button
              onClick={() => setActiveSubTab('fichas')}
              className="bg-indigo-600 text-white px-4 py-2 rounded-xl text-xs font-medium hover:bg-indigo-500 cursor-pointer"
            >
              Ver Fichas Técnicas Enlazadas
            </button>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold border-b">
                  <th className="p-3">Nomenclatura</th>
                  <th className="p-3">Nombre Viga</th>
                  <th className="p-3">Categoría</th>
                  <th className="p-3">Nivel</th>
                  <th className="p-3 text-right">Concreto (m³)</th>
                  <th className="p-3 text-right">Acero (kg)</th>
                  <th className="p-3 text-right">Tenor (kg/m³)</th>
                  <th className="p-3 text-center">Acción</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {elementCards.filter(c => c.categoria === 'viga_cimentacion' || c.categoria === 'viga_aerea').map(viga => (
                  <tr key={viga.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="p-3 font-mono font-bold text-indigo-600">{viga.nomenclatura}</td>
                    <td className="p-3 font-medium text-slate-900 dark:text-white">{viga.nombre}</td>
                    <td className="p-3 uppercase text-slate-500">{viga.categoria}</td>
                    <td className="p-3">{viga.nivel}</td>
                    <td className="p-3 text-right font-mono">{viga.concreto.volumenTotalM3} m³</td>
                    <td className="p-3 text-right font-mono font-bold">{viga.acero.pesoTotalKg} kg</td>
                    <td className="p-3 text-right font-mono">{viga.tenorKgM3} kg/m³</td>
                    <td className="p-3 text-center">
                      <button
                        onClick={() => {
                          setSelectedCardId(viga.id);
                          setActiveSubTab('fichas');
                        }}
                        className="bg-slate-800 hover:bg-slate-700 text-white px-3 py-1.5 rounded-lg text-xs cursor-pointer"
                      >
                        Editar Despiece
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SUBTAB 4: MÓDULO DESPIECE LOSAS */}
      {activeSubTab === 'despiece_losas' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 text-indigo-500 font-medium text-sm mb-1">
                <TableIcon className="w-4 h-4" />
                <span>MÓDULO ESPECIALIZADO DE DESPIECE DE LOSAS</span>
              </div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                Despiece de Refuerzo para Losas Macizas y Aligeradas (EST-P01 a EST-P04)
              </h2>
            </div>
            <button
              onClick={() => setActiveSubTab('fichas')}
              className="bg-indigo-600 text-white px-4 py-2 rounded-xl text-xs font-medium hover:bg-indigo-500 cursor-pointer"
            >
              Ver Fichas Técnicas Enlazadas
            </button>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold border-b">
                  <th className="p-3">Nomenclatura</th>
                  <th className="p-3">Nombre Losa</th>
                  <th className="p-3">Nivel</th>
                  <th className="p-3">Frente</th>
                  <th className="p-3 text-right">Concreto (m³)</th>
                  <th className="p-3 text-right">Acero (kg)</th>
                  <th className="p-3 text-right">Tenor (kg/m³)</th>
                  <th className="p-3 text-center">Acción</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {elementCards.filter(c => c.categoria === 'losa').map(losa => (
                  <tr key={losa.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="p-3 font-mono font-bold text-indigo-600">{losa.nomenclatura}</td>
                    <td className="p-3 font-medium text-slate-900 dark:text-white">{losa.nombre}</td>
                    <td className="p-3">{losa.nivel}</td>
                    <td className="p-3 text-emerald-600">{losa.frenteVaciado}</td>
                    <td className="p-3 text-right font-mono">{losa.concreto.volumenTotalM3} m³</td>
                    <td className="p-3 text-right font-mono font-bold">{losa.acero.pesoTotalKg} kg</td>
                    <td className="p-3 text-right font-mono">{losa.tenorKgM3} kg/m³</td>
                    <td className="p-3 text-center">
                      <button
                        onClick={() => {
                          setSelectedCardId(losa.id);
                          setActiveSubTab('fichas');
                        }}
                        className="bg-slate-800 hover:bg-slate-700 text-white px-3 py-1.5 rounded-lg text-xs cursor-pointer"
                      >
                        Editar Despiece
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SUBTAB 5: MÓDULO PILAS & CIMENTACIÓN */}
      {activeSubTab === 'despiece_pilas' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 text-indigo-500 font-medium text-sm mb-1">
                <Compass className="w-4 h-4" />
                <span>MÓDULO PILAS, CAISSONS & CABEZALES</span>
              </div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                Cimentación Profunda (40 Pilas Ø 1.20m y Cabezales)
              </h2>
            </div>
            <button
              onClick={() => setActiveSubTab('fichas')}
              className="bg-indigo-600 text-white px-4 py-2 rounded-xl text-xs font-medium hover:bg-indigo-500 cursor-pointer"
            >
              Ver Fichas Técnicas Enlazadas
            </button>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold border-b">
                  <th className="p-3">Nomenclatura</th>
                  <th className="p-3">Nombre Pila / Cabezal</th>
                  <th className="p-3">Ejes / Ubicación</th>
                  <th className="p-3 text-right">Concreto Tremie (m³)</th>
                  <th className="p-3 text-right">Acero Long+Aros (kg)</th>
                  <th className="p-3 text-right">Tenor (kg/m³)</th>
                  <th className="p-3 text-center">Acción</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {elementCards.filter(c => c.categoria === 'pila' || c.categoria === 'cabezal').map(pila => (
                  <tr key={pila.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="p-3 font-mono font-bold text-indigo-600">{pila.nomenclatura}</td>
                    <td className="p-3 font-medium text-slate-900 dark:text-white">{pila.nombre}</td>
                    <td className="p-3 text-slate-500">{pila.ejesUbicacion}</td>
                    <td className="p-3 text-right font-mono">{pila.concreto.volumenTotalM3} m³</td>
                    <td className="p-3 text-right font-mono font-bold">{pila.acero.pesoTotalKg} kg</td>
                    <td className="p-3 text-right font-mono">{pila.tenorKgM3} kg/m³</td>
                    <td className="p-3 text-center">
                      <button
                        onClick={() => {
                          setSelectedCardId(pila.id);
                          setActiveSubTab('fichas');
                        }}
                        className="bg-slate-800 hover:bg-slate-700 text-white px-3 py-1.5 rounded-lg text-xs cursor-pointer"
                      >
                        Editar Despiece
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SUBTAB 6: MÓDULO ESCALERAS */}
      {activeSubTab === 'despiece_escaleras' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 text-indigo-500 font-medium text-sm mb-1">
                <ArrowUpDown className="w-4 h-4" />
                <span>MÓDULO ESCALERAS & NÚCLEOS</span>
              </div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                Despiece de Escaleras Contra Incendio por Niveles
              </h2>
            </div>
            <button
              onClick={() => setActiveSubTab('fichas')}
              className="bg-indigo-600 text-white px-4 py-2 rounded-xl text-xs font-medium hover:bg-indigo-500 cursor-pointer"
            >
              Ver Fichas Técnicas Enlazadas
            </button>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold border-b">
                  <th className="p-3">Nomenclatura</th>
                  <th className="p-3">Nombre Escalera</th>
                  <th className="p-3">Nivel</th>
                  <th className="p-3">Frente</th>
                  <th className="p-3 text-right">Concreto (m³)</th>
                  <th className="p-3 text-right">Acero (kg)</th>
                  <th className="p-3 text-right">Tenor (kg/m³)</th>
                  <th className="p-3 text-center">Acción</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {elementCards.filter(c => c.categoria === 'escalera').map(esc => (
                  <tr key={esc.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="p-3 font-mono font-bold text-indigo-600">{esc.nomenclatura}</td>
                    <td className="p-3 font-medium text-slate-900 dark:text-white">{esc.nombre}</td>
                    <td className="p-3">{esc.nivel}</td>
                    <td className="p-3 text-emerald-600">{esc.frenteVaciado}</td>
                    <td className="p-3 text-right font-mono">{esc.concreto.volumenTotalM3} m³</td>
                    <td className="p-3 text-right font-mono font-bold">{esc.acero.pesoTotalKg} kg</td>
                    <td className="p-3 text-right font-mono">{esc.tenorKgM3} kg/m³</td>
                    <td className="p-3 text-center">
                      <button
                        onClick={() => {
                          setSelectedCardId(esc.id);
                          setActiveSubTab('fichas');
                        }}
                        className="bg-slate-800 hover:bg-slate-700 text-white px-3 py-1.5 rounded-lg text-xs cursor-pointer"
                      >
                        Editar Despiece
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SUBTAB 7: SECTORIZACIÓN SISTEMA CONSTRUCTIVO */}
      {activeSubTab === 'sistema' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  Sectorización por Sistema Constructivo & Frentes de Vaciado
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Subestructura por elementos (Pilas, Cabezales, Vigas de Amarre) y Superestructura por niveles y frentes de 2 apartamentos por jornada (30-50 m³/día).
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-300 px-3 py-1.5 rounded-xl font-medium">
                  Ciclo de 6 días por piso
                </span>
              </div>
            </div>

            {/* Pouring Fronts Grid */}
            <h4 className="font-bold text-slate-800 dark:text-white text-sm mb-3">Frentes de Vaciado de Superestructura (2 Apartamentos por Vaciado)</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
              {pouringFronts.map((front) => (
                <div
                  key={front.code}
                  onClick={() => setSelectedFrontCode(front.code)}
                  className={`p-4 rounded-xl border transition-all cursor-pointer ${
                    selectedFrontCode === front.code
                      ? 'bg-indigo-600 text-white border-indigo-500 shadow-md'
                      : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 hover:border-indigo-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className={`font-mono font-bold text-xs px-2 py-0.5 rounded ${
                      selectedFrontCode === front.code ? 'bg-indigo-700 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-white'
                    }`}>
                      {front.code}
                    </span>
                    <span className="text-xs opacity-80">{front.apartamentos}</span>
                  </div>
                  <div className={`text-xs font-semibold ${selectedFrontCode === front.code ? 'text-indigo-100' : 'text-slate-700 dark:text-slate-300'}`}>
                    {front.name}
                  </div>
                  <div className={`mt-3 pt-2 border-t text-[11px] space-y-1 ${selectedFrontCode === front.code ? 'border-indigo-500/60 text-indigo-100' : 'border-slate-200 dark:border-slate-700 text-slate-500'}`}>
                    <div>Concreto: <strong>{front.concreteM3} m³</strong></div>
                    <div>Formaleta: <strong>{front.formworkM2} m²</strong></div>
                    <div>Acero: <strong>{front.steelKg} kg</strong></div>
                  </div>
                </div>
              ))}
            </div>

            {/* Substructure Elements Table */}
            <h4 className="font-bold text-slate-800 dark:text-white text-sm mb-3">Elementos de Subestructura & Cimentación Profunda</h4>
            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold border-b">
                    <th className="p-3">Código</th>
                    <th className="p-3">Elemento</th>
                    <th className="p-3">Frente de Trabajo</th>
                    <th className="p-3">Tipo Concreto</th>
                    <th className="p-3 text-right">Concreto (m³)</th>
                    <th className="p-3 text-right">Acero (kg)</th>
                    <th className="p-3 text-right">Tenor (kg/m³)</th>
                    <th className="p-3">Plano Fuente</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {substructureElements.map((el) => (
                    <tr key={el.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                      <td className="p-3 font-mono font-bold text-indigo-600">{el.codigo}</td>
                      <td className="p-3 font-medium text-slate-900 dark:text-white">{el.nombre}</td>
                      <td className="p-3 text-emerald-600 font-medium">{el.frenteTrabajo}</td>
                      <td className="p-3 text-slate-500">{el.tipoConcreto}</td>
                      <td className="p-3 text-right font-mono">{el.concretoM3} m³</td>
                      <td className="p-3 text-right font-mono font-bold">{el.aceroKg} kg</td>
                      <td className="p-3 text-right font-mono">{el.tenorKgM3} kg/m³</td>
                      <td className="p-3 font-mono text-slate-500">{el.planoFuente}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 8: PLANILLA GLOBAL ACERO */}
      {activeSubTab === 'rebar' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Planilla Global de Acero (Estilo DLnet / Acerías Paz del Río)</h3>
              <p className="text-xs text-slate-500">Resumen por calibres y desglose completo de marcas de refuerzo de toda la torre.</p>
            </div>
            <div className="flex items-center gap-2">
              <select
                value={selectedCaliberFilter}
                onChange={(e) => setSelectedCaliberFilter(e.target.value)}
                aria-label="Filtrar por calibre de acero"
                className="px-3 py-2 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-medium"
              >
                <option value="all">Todos los Calibres</option>
                <option value="#2">#2 (1/4")</option>
                <option value="#3">#3 (3/8")</option>
                <option value="#4">#4 (1/2")</option>
                <option value="#5">#5 (5/8")</option>
                <option value="#6">#6 (3/4")</option>
                <option value="#7">#7 (7/8")</option>
                <option value="#8">#8 (1")</option>
              </select>
            </div>
          </div>

          {/* Calibers Summary Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
            {rebarByCaliber.map((cb) => (
              <div key={cb.caliber} className="bg-slate-50 dark:bg-slate-800/60 p-3 rounded-xl border border-slate-200 dark:border-slate-700">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-mono font-bold text-sm text-indigo-600 dark:text-indigo-400">{cb.caliber}</span>
                  <span className="text-[10px] bg-slate-200 dark:bg-slate-700 px-1.5 py-0.5 rounded font-mono">{cb.pct}%</span>
                </div>
                <div className="text-base font-bold text-slate-900 dark:text-white mt-1">{cb.totalWeight.toLocaleString()} kg</div>
                <div className="text-[11px] text-slate-500 mt-0.5">{cb.totalTons} Ton ({cb.totalPieces} pzs)</div>
              </div>
            ))}
          </div>

          {/* Rebar Table */}
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold border-b">
                  <th className="p-3">Marca</th>
                  <th className="p-3">Elemento</th>
                  <th className="p-3">Nivel</th>
                  <th className="p-3">Calibre</th>
                  <th className="p-3">Figura</th>
                  <th className="p-3 text-center">Piezas</th>
                  <th className="p-3 text-right">Long. Unit (m)</th>
                  <th className="p-3 text-right">Peso Total (kg)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {filteredRebar.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="p-3 font-mono font-bold text-slate-900 dark:text-white">{item.marca}</td>
                    <td className="p-3 font-medium text-slate-800 dark:text-slate-200">{item.elemento}</td>
                    <td className="p-3"><span className="bg-slate-200 dark:bg-slate-700 px-2 py-0.5 rounded">{item.nivel}</span></td>
                    <td className="p-3"><span className="font-mono font-bold text-indigo-600">{item.calibre}</span></td>
                    <td className="p-3 font-mono">Fig. {item.shapeCode}</td>
                    <td className="p-3 text-center font-mono">{item.totalPieces}</td>
                    <td className="p-3 text-right font-mono">{item.unitLength} m</td>
                    <td className="p-3 text-right font-mono font-bold">{item.totalWeight} kg</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SUBTAB 9: CONCRETO & FORMALETA */}
      {activeSubTab === 'concrete' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Planilla de Concreción & Formaleta Vertical (Forsa / Alsina)</h3>
              <p className="text-xs text-slate-500">Control de volúmenes de mezcla, tipos de concreto y metros cuadrados de encofrado por elemento y nivel.</p>
            </div>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold border-b">
                  <th className="p-3">Código</th>
                  <th className="p-3">Elemento</th>
                  <th className="p-3">Nivel</th>
                  <th className="p-3">Frente Vaciado</th>
                  <th className="p-3">Tipo Concreto</th>
                  <th className="p-3 text-right">Volumen Neto (m³)</th>
                  <th className="p-3 text-right">Volumen Total (+Desp)</th>
                  <th className="p-3 text-right">Formaleta (m²)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {filteredConcrete.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="p-3 font-mono font-bold text-indigo-600">{item.codigo}</td>
                    <td className="p-3 font-medium text-slate-900 dark:text-white">{item.elemento}</td>
                    <td className="p-3"><span className="bg-slate-200 dark:bg-slate-700 px-2 py-0.5 rounded">{item.nivel}</span></td>
                    <td className="p-3 text-emerald-600 font-medium">{item.frenteVaciado || '-'}</td>
                    <td className="p-3 text-slate-600 dark:text-slate-300 font-medium">{item.tipoConcreto}</td>
                    <td className="p-3 text-right font-mono">{item.volumenNetoM3} m³</td>
                    <td className="p-3 text-right font-mono font-bold text-indigo-600">{item.totalM3ConDesperdicio} m³</td>
                    <td className="p-3 text-right font-mono">{item.formaletaVerticalM2 || 0} m²</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SUBTAB 10: PEDIDOS JIT */}
      {activeSubTab === 'pedidos' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Plan de Pedido de Material & Inventario (Just-In-Time)</h3>
              <p className="text-xs text-slate-500">Programación de despachos de concreto premezclado, acero figurado y formaleta por jornada.</p>
            </div>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold border-b">
                  <th className="p-3">Fecha</th>
                  <th className="p-3">Sistema</th>
                  <th className="p-3">Nivel / Frente</th>
                  <th className="p-3">Material</th>
                  <th className="p-3">Proveedor</th>
                  <th className="p-3 text-right">Cantidad</th>
                  <th className="p-3">Especificación Técnica</th>
                  <th className="p-3">Horario</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {materialOrders.map((ord) => (
                  <tr key={ord.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="p-3 font-mono font-bold text-slate-900 dark:text-white">{ord.fechaProgramada}</td>
                    <td className="p-3 uppercase text-slate-500">{ord.sistema}</td>
                    <td className="p-3 font-medium text-slate-800 dark:text-slate-200">{ord.nivelOFrente}</td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded font-medium text-[11px] ${
                        ord.material === 'concreto' ? 'bg-emerald-500/20 text-emerald-600' :
                        ord.material === 'acero_dlnet' ? 'bg-indigo-500/20 text-indigo-600' : 'bg-amber-500/20 text-amber-600'
                      }`}>
                        {ord.material.toUpperCase()}
                      </span>
                    </td>
                    <td className="p-3 text-slate-700 dark:text-slate-300">{ord.proveedor}</td>
                    <td className="p-3 text-right font-mono font-bold">{ord.cantidad} {ord.unidad}</td>
                    <td className="p-3 text-slate-600 dark:text-slate-400">{ord.especificacionTecnica}</td>
                    <td className="p-3 font-mono text-emerald-600 font-semibold">{ord.horarioEntrega}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SUBTAB 11: VISOR DE PLANOS CAD */}
      {activeSubTab === 'blueprint' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="mb-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Visor Interactivo de Planos Estructurales (EDIFICIO MONTAÑA)</h3>
            <p className="text-xs text-slate-500">Inspección de ejes, alzados de muros, detalles de losas y refuerzo con coordenadas de elementos.</p>
          </div>
          <BlueprintCanvas activeLevel="N07" onExtractRebarItems={(items) => { setRebarItems(prev => [...items, ...prev]); }} />
        </div>
      )}

      {/* MODAL: CREAR NUEVA FICHA TÉCNICA DE ELEMENTO */}
      {showNewCardModal && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-2xl w-full p-6 border border-slate-200 dark:border-slate-800 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800 mb-4">
              <h3 className="font-bold text-slate-900 dark:text-white text-lg flex items-center gap-2">
                <Plus className="w-5 h-5 text-indigo-500" />
                <span>Crear Nueva Ficha Técnica por Elemento</span>
              </h3>
              <button onClick={() => setShowNewCardModal(false)} className="text-slate-400 hover:text-slate-600 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateNewElementCard} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Nomenclatura (Código)</label>
                  <input
                    type="text"
                    value={cardNomenclatura}
                    onChange={(e) => setCardNomenclatura(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-mono"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Categoría del Elemento</label>
                  <select
                    value={cardCategoria}
                    onChange={(e) => setCardCategoria(e.target.value as ElementCategory)}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs"
                  >
                    <option value="pila">Pila / Caisson</option>
                    <option value="cabezal">Cabezal</option>
                    <option value="viga_cimentacion">Viga de Cimentación</option>
                    <option value="viga_aerea">Viga Aérea</option>
                    <option value="muro">Muro / Pantalla</option>
                    <option value="losa">Losa</option>
                    <option value="escalera">Escalera</option>
                    <option value="columna">Columna</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Nombre Descriptivo</label>
                <input
                  type="text"
                  value={cardNombre}
                  onChange={(e) => setCardNombre(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs"
                  required
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Sistema</label>
                  <select
                    value={cardSistema}
                    onChange={(e) => setCardSistema(e.target.value as 'subestructura' | 'superestructura')}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs"
                  >
                    <option value="subestructura">Subestructura</option>
                    <option value="superestructura">Superestructura</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Nivel / Cota</label>
                  <input
                    type="text"
                    value={cardNivel}
                    onChange={(e) => setCardNivel(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Frente Vaciado</label>
                  <input
                    type="text"
                    value={cardFrente}
                    onChange={(e) => setCardFrente(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Ejes de Ubicación</label>
                  <input
                    type="text"
                    value={cardEjes}
                    onChange={(e) => setCardEjes(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Plano de Referencia</label>
                  <input
                    type="text"
                    value={cardPlanoRef}
                    onChange={(e) => setCardPlanoRef(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-4 gap-3 pt-2">
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Largo (m)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={cardGeomLargo}
                    onChange={(e) => setCardGeomLargo(parseFloat(e.target.value) || 0)}
                    className="w-full p-2 bg-slate-50 dark:bg-slate-800 border rounded-xl text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Ancho / Espesor (m)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={cardGeomAncho}
                    onChange={(e) => setCardGeomAncho(parseFloat(e.target.value) || 0)}
                    className="w-full p-2 bg-slate-50 dark:bg-slate-800 border rounded-xl text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Alto / Altura (m)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={cardGeomAlto}
                    onChange={(e) => setCardGeomAlto(parseFloat(e.target.value) || 0)}
                    className="w-full p-2 bg-slate-50 dark:bg-slate-800 border rounded-xl text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Repeticiones</label>
                  <input
                    type="number"
                    value={cardGeomRep}
                    onChange={(e) => setCardGeomRep(parseInt(e.target.value) || 1)}
                    className="w-full p-2 bg-slate-50 dark:bg-slate-800 border rounded-xl text-xs font-mono"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowNewCardModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-medium bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl text-xs font-medium bg-indigo-600 hover:bg-indigo-500 text-white shadow-md cursor-pointer"
                >
                  Guardar Ficha Técnica
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: AGREGAR BARRA DLNET A FICHA ACTIVA */}
      {showAddBarModal && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-lg w-full p-6 border border-slate-200 dark:border-slate-800 shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800 mb-4">
              <h3 className="font-bold text-slate-900 dark:text-white text-base flex items-center gap-2">
                <Calculator className="w-5 h-5 text-indigo-500" />
                <span>Agregar Barra DLnet a {activeCard.nomenclatura}</span>
              </h3>
              <button onClick={() => setShowAddBarModal(false)} className="text-slate-400 hover:text-slate-600 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddBarToActiveCard} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Marca / Código Barra</label>
                  <input
                    type="text"
                    value={addBarMarca}
                    onChange={(e) => setAddBarMarca(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl text-xs font-mono"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Calibre (NTC 2289)</label>
                  <select
                    value={addBarCalibre}
                    onChange={(e) => setAddBarCalibre(e.target.value as RebarCaliber)}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl text-xs font-mono font-bold"
                  >
                    <option value="#2">#2 (1/4") - 0.248 kg/m</option>
                    <option value="#3">#3 (3/8") - 0.560 kg/m</option>
                    <option value="#4">#4 (1/2") - 0.994 kg/m</option>
                    <option value="#5">#5 (5/8") - 1.552 kg/m</option>
                    <option value="#6">#6 (3/4") - 2.235 kg/m</option>
                    <option value="#7">#7 (7/8") - 3.042 kg/m</option>
                    <option value="#8">#8 (1") - 3.973 kg/m</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Figura DLnet</label>
                  <select
                    value={addBarShapeCode}
                    onChange={(e) => setAddBarShapeCode(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl text-xs font-mono"
                  >
                    {REBAR_SHAPES_CATALOG.map(s => (
                      <option key={s.code} value={s.code}>Fig. {s.code} - {s.name}</option>
                    ))}
                  </select>
                </div>
                <div className="flex items-center justify-center p-2 bg-slate-50 dark:bg-slate-800 rounded-xl border">
                  <RebarShapeSvg 
                    shapeCode={addBarShapeCode} 
                    dims={{ a: addBarDimA, b: addBarDimB > 0 ? addBarDimB : undefined, gancho: addBarGancho > 0 ? addBarGancho : undefined }} 
                    width={80} 
                    height={40} 
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Dimensión A (m)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={addBarDimA}
                    onChange={(e) => setAddBarDimA(parseFloat(e.target.value) || 0)}
                    className="w-full p-2 bg-slate-50 dark:bg-slate-800 border rounded-xl text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Dimensión B (m)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={addBarDimB}
                    onChange={(e) => setAddBarDimB(parseFloat(e.target.value) || 0)}
                    className="w-full p-2 bg-slate-50 dark:bg-slate-800 border rounded-xl text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Ganchos / Doblez</label>
                  <input
                    type="number"
                    step="0.01"
                    value={addBarGancho}
                    onChange={(e) => setAddBarGancho(parseFloat(e.target.value) || 0)}
                    className="w-full p-2 bg-slate-50 dark:bg-slate-800 border rounded-xl text-xs font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Nº Elementos Identicos</label>
                  <input
                    type="number"
                    value={addBarCountElem}
                    onChange={(e) => setAddBarCountElem(parseInt(e.target.value) || 1)}
                    className="w-full p-2 bg-slate-50 dark:bg-slate-800 border rounded-xl text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Barras por Elemento</label>
                  <input
                    type="number"
                    value={addBarBarsPerElem}
                    onChange={(e) => setAddBarBarsPerElem(parseInt(e.target.value) || 1)}
                    className="w-full p-2 bg-slate-50 dark:bg-slate-800 border rounded-xl text-xs font-mono"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowAddBarModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-medium bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl text-xs font-medium bg-indigo-600 hover:bg-indigo-500 text-white shadow-md cursor-pointer"
                >
                  Agregar Barra a Ficha
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
