import React, { useState, useEffect, useRef } from 'react';
import {
  FileText,
  Presentation,
  Upload,
  Download,
  Eye,
  Check,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Building,
  ShieldCheck,
  Home,
  Save,
  RotateCcw,
  CheckCircle2,
  Layers,
  Sparkles,
  Maximize2,
  Calendar,
  Users,
  Compass,
  FileCheck,
  FileUp,
  Trash2,
  ExternalLink,
  Flame,
  Award
} from 'lucide-react';
import { useSharedData } from '../../context/SharedDataContext';

// Datos predeterminados oficiales extraídos de la presentación Sonora Montana
export interface FichaTecnicaData {
  projectName: string;
  projectCode: string;
  projectType: string;
  developer: string;
  authors: string;
  address: string;
  municipality: string;
  department: string;
  referencePoints: string;
  connectivity: string;
  seismicThreat: string;
  seismicNorm: string;
  structuralSystem: string;
  energyDissipation: string;
  constructionSystem: string;
  tower1Sales: string;
  tower1Status: string;
  tower2Sales: string;
  tower2Status: string;
  tower3Sales: string;
  tower3Status: string;
  apto1Area: string;
  apto1Rooms: string;
  apto2Area: string;
  apto2Rooms: string;
  apto3Area: string;
  apto3Rooms: string;
  commonAreas: string[];
  notes: string;
}

const DEFAULT_FICHA_DATA: FichaTecnicaData = {
  projectName: 'Sonora Montana – Valle Residencial',
  projectCode: 'SM-VR-ET1',
  projectType: 'Proyecto VIS Campestre (Vivienda de Interés Social)',
  developer: 'Coninsa Ramón H. (Construimos Bienestar)',
  authors: 'Sebastian Tabares y Cristina Rios (Taller 1)',
  address: 'Cl. 117 Sur #51B 44',
  municipality: 'Caldas',
  department: 'Antioquia',
  referencePoints: 'Universidad de La Salle, Clínica Veterinaria Lasallista, Parque Principal de Caldas, Río Medellín',
  connectivity: 'Variante de Caldas (Conexión rápida al sur del Valle de Aburrá), Rutas Integradas Metro de Medellín, Cra 50 y 51',
  seismicThreat: 'Intermedia a Alta (Zona Andina / Falla Romeral y cordillera Occidental-Central)',
  seismicNorm: 'NSR-10 (Reglamento Colombiano de Construcción Sismo Resistente - Título C)',
  structuralSystem: 'Muros de carga de concreto reforzado (sin pórticos completos)',
  energyDissipation: 'Disipación Moderada a Alta DMA (NSR-10 Cap. A.3 Tabla A.3-1)',
  constructionSystem: 'Sistema industrializado tipo Túnel/Outinord con formaletas moduladas de rotación diaria',
  tower1Sales: '180 Negocios Cerrados (95% de comercialización)',
  tower1Status: 'Autorización oficial para iniciar actividades preliminares de construcción (Octubre 2025)',
  tower2Sales: '149 Negocios Cerrados (75% de comercialización)',
  tower2Status: 'Ventas activas y estructuración de punto de equilibrio',
  tower3Sales: 'Etapa de Lanzamiento Comercial',
  tower3Status: 'Financiación hasta más de 40 meses para pago de cuota inicial',
  apto1Area: '50.90 m²',
  apto1Rooms: '3 Alcobas, 2 Baños, Salón-Comedor, Cocina, Zona Ropas, Estudio, Balcón',
  apto2Area: '51.13 m²',
  apto2Rooms: '3 Alcobas, 2 Baños, Salón-Comedor, Cocina, Zona Ropas, Estudio, Balcón',
  apto3Area: '51.66 m²',
  apto3Rooms: '3 Alcobas, 2 Baños, Salón-Comedor, Cocina, Zona Ropas, Estudio, Balcón',
  commonAreas: [
    'Sauna y Turco',
    'Sala de Cine',
    'Taller de Hobbies',
    'Pista de Trote o Triciclos',
    'Piscina Adultos y Niños',
    'Salón de Yoga',
    'Sala de Videojuegos',
    'Sala de Entretenimiento',
    'Estancia Exterior Campestre',
    'Zona Pet Friendly',
    'Juegos para Niños',
    'Coworking y Trabajo Remoto',
    'Espacios para Agricultura Urbana y Jardinería'
  ],
  notes: 'Proyecto modelo piloto para la implementación de la EDT/WBS interactiva y trazabilidad de obra bajo metodología PMI y NSR-10.'
};

// Diapositivas oficiales extraídas del PowerPoint presentado
const PRESENTATION_SLIDES = [
  {
    slideNumber: 1,
    title: 'Sonora Montana – Valle Residencial',
    subtitle: 'Taller 1: Presentación de la obra',
    presenters: 'Presentado por: Sebastian Tabares y Cristina Rios',
    company: 'Coninsa · Construimos bienestar',
    badge: 'Carátula Oficial',
    keyPoints: [
      'Proyecto piloto de desarrollo urbano campestre VIS',
      'Desarrollado en articulación con Coninsa',
      'Base para la estructuración de la EDT / WBS de obra'
    ],
    highlight: 'Sonora Montana – Valle Residencial (Taller 1)'
  },
  {
    slideNumber: 2,
    title: 'Así vamos con Sonora Montana',
    subtitle: 'Avance de Ventas y Oportunidades Comerciales',
    presenters: 'Caldas, Antioquia',
    badge: 'Comercialización',
    keyPoints: [
      'Torre 1: 180 Negocios Cerrados (95% de comercialización). Autorización oficial de inicio de preliminares desde octubre 2025.',
      'Torre 2: 149 Negocios Cerrados (75% de comercialización).',
      'Torre 3 (Lanzamiento): Más de 40 meses de plazo para cuota inicial.'
    ],
    highlight: 'Torre 1 al 95% vendida · Obras preliminares habilitadas'
  },
  {
    slideNumber: 3,
    title: 'Ubicación Estratégica',
    subtitle: 'Cl. 117 Sur #51B 44, Caldas, Antioquia',
    presenters: 'Conectividad y Entorno',
    badge: 'Territorio',
    keyPoints: [
      'Localización privilegiada: ambiente campestre con acceso directo a Medellín.',
      'Puntos cercanos de educación: Universidad de La Salle.',
      'Puntos de salud: Clínica Veterinaria Lasallista y red médica municipal.',
      'Recreación y cultura: Parque Principal de Caldas.',
      'Conectividad: Variante de Caldas para salida directa al sur del Valle de Aburrá.'
    ],
    highlight: 'Acceso ágil por Variante de Caldas · Entorno natural campestre'
  },
  {
    slideNumber: 4,
    title: 'Ubicación Geológica y Sismo-Resistente',
    subtitle: 'Marco Normativo NSR-10 y Microzonificación',
    presenters: 'Ingeniería Geotécnica y Estructural',
    badge: 'NSR-10',
    keyPoints: [
      'Enfoque sísmico: Caldas se ubica en franja de amenaza sísmica intermedia a alta.',
      'Norma NSR-10 (Reglamento Colombiano de Construcción Sismo Resistente): diseños adaptados a la aceleración espectral local.',
      'Microzonificación sísmica: evaluación detallada de laderas vs. terrazas aluviales.',
      'Factores de sitio: control de amplificación dinámica en suelos blandos mediante fundaciones reforzadas.'
    ],
    highlight: 'Amenaza Sísmica Intermedia a Alta · Cumplimiento estricto NSR-10'
  },
  {
    slideNumber: 5,
    title: 'Sonora Montana | Valle Residencial',
    subtitle: 'Concepto VIS Campestre y Sostenible',
    presenters: 'Coninsa · Construimos bienestar',
    badge: 'Concepto',
    keyPoints: [
      'Proyecto de Vivienda de Interés Social (VIS) con diseño arquitectónico contemporáneo.',
      'Integración con la topografía natural y preservación de corredores verdes.',
      'Promueve tranquilidad, vida comunitaria y conexión con la naturaleza.'
    ],
    highlight: 'Vivienda VIS con estándar campestre de alta calidad'
  },
  {
    slideNumber: 6,
    title: 'Descripción General Estructural',
    subtitle: 'Sistema de Muros de Carga NSR-10 Título C',
    presenters: 'Estructuras de Concreto',
    badge: 'Muros de Carga',
    keyPoints: [
      'Estructura según NSR-10 Título C: Sistema estructural de muros de carga de concreto.',
      'Cargas verticales (peso propio y sobrecargas) y horizontales (sismo y viento) resistidas por muros de concreto.',
      'Grado de disipación de energía: Moderada Alta DMA (NSR-10 Capítulo A.3 Tabla A.3-1).',
      'Sin dependencia de pórticos convencionales de viga-columna.'
    ],
    highlight: 'Muros portantes vaciados in-situ · Grado de disipación DMA'
  },
  {
    slideNumber: 7,
    title: 'Sistema Industrializado de Muros',
    subtitle: 'Formaleta Metálica Modulada y Rotación Diaria',
    presenters: 'Coninsa · Construimos bienestar',
    badge: 'Construcción Industrializada',
    keyPoints: [
      'Utilización de formaletas modulares metálicas para muros y losas simultáneas.',
      'Rotación diaria de formaleta (ciclo de fundida de 24 horas).',
      'Reducción drástica en tiempos de ejecución y optimización del costo directo.',
      'Alta precisión dimensional, mejor acabado superficial y mínimo desperdicio de materiales.'
    ],
    highlight: 'Ciclo de vaciado cada 24 horas · Precisión dimensional milimétrica'
  },
  {
    slideNumber: 8,
    title: 'Urbanismo y Sectorización de Torre 1',
    subtitle: 'Distribución en Lote y Frentes de Trabajo',
    presenters: 'Logística y Emplazamiento',
    badge: 'Urbanismo',
    keyPoints: [
      'Sectorización del lote para circulación de mixer, bombas de concreto y grúa.',
      'Conexión con vías de acceso perimetrales y retiro sobre la cuenca ambiental.',
      'Delimitación de áreas de acopio de acero figurado y campamentos de obra.'
    ],
    highlight: 'Frentes definidos para Torre 1 y obras exteriores complementarias'
  },
  {
    slideNumber: 9,
    title: 'Plano del Edificio Montana (Planta Típica)',
    subtitle: 'Distribución de Núcleo Central y Corredores',
    presenters: 'Diseño Arquitectónico',
    badge: 'Planta General',
    keyPoints: [
      'Planta típica con circulación central eficiente y puntos fijos de escaleras y ascensores.',
      'Distribución simétrica de 3 tipologías de apartamentos por piso.',
      'Ventilación e iluminación natural en todas las unidades habitacionales.'
    ],
    highlight: 'Circulación optimizada · 3 tipologías habitacionales por nivel'
  },
  {
    slideNumber: 10,
    title: 'Plano del Apartamento Tipo 1',
    subtitle: 'Área Total Construida: 50.90 m²',
    presenters: 'Tipología 1',
    badge: '50.90 m²',
    keyPoints: [
      'Área construida: 50.90 m².',
      'Distribución: Salón-comedor, cocina abierta integrada, zona de ropas independiente.',
      'Balcón con vista exterior.',
      '3 Alcobas: Alcoba principal con baño privado, alcoba 2 y alcoba 3 con baño social.',
      'Espacio funcional para estudio / teletrabajo en hall central.'
    ],
    highlight: '50.90 m² · 3 Alcobas + Estudio + Balcón'
  },
  {
    slideNumber: 11,
    title: 'Plano del Apartamento Tipo 2',
    subtitle: 'Área Total Construida: 51.13 m²',
    presenters: 'Tipología 2',
    badge: '51.13 m²',
    keyPoints: [
      'Área construida: 51.13 m².',
      'Distribución ampliada en área social y distribución de alcobas.',
      'Zona de ropas con ventilación directa, cocina ergonómica.',
      'Balcón exterior, 3 alcobas completas, 2 baños y estudio.'
    ],
    highlight: '51.13 m² · Mayor amplitud en zona social y alcobas'
  },
  {
    slideNumber: 12,
    title: 'Plano del Apartamento Tipo 3',
    subtitle: 'Área Total Construida: 51.66 m²',
    presenters: 'Tipología 3',
    badge: '51.66 m²',
    keyPoints: [
      'Área construida: 51.66 m² (Mayor tipología estándar del proyecto).',
      'Amplitud superior en alcoba principal y zona de vestier.',
      'Cocina lineal con mayor longitud de mesón y muebles.',
      'Espacio óptimo para familias medianas con requerimiento de home-office.'
    ],
    highlight: '51.66 m² · Máximo confort en espacio interior VIS'
  },
  {
    slideNumber: 13,
    title: 'Zonas Comunes y Recreación Activa',
    subtitle: '13 Espacios de Bienestar y Comunidad',
    presenters: 'Club House y Amenidades',
    badge: 'Amenidades',
    keyPoints: [
      'Bienestar hídrico: Piscina para adultos y niños, Sauna y Turco.',
      'Deporte y salud: Pista de trote o triciclos, Gimnasio moderno, Salón de yoga.',
      'Esparcimiento y hobbies: Sala de cine, Sala de videojuegos, Taller de manualidades/hobbies.',
      'Familia y mascotas: Zona pet friendly, Juegos infantiles, Estancias exteriores.',
      'Sostenibilidad: Espacios para agricultura urbana y jardinería comunitaria.'
    ],
    highlight: 'Piscina, Gimnasio, Cine, Yoga, Huertas urbanas y Pet Zone'
  },
  {
    slideNumber: 14,
    title: 'Accesibilidad y Conexiones Territoriales',
    subtitle: 'Integración al Sistema Metro de Medellín',
    presenters: 'Movilidad Metropolitana',
    badge: 'Metro Medellín',
    keyPoints: [
      'Conexión directa con la red integrada del Metro de Medellín (Rutas alimentadoras en Caldas).',
      'Corredor vial Carrera 50, Carrera 51 y Calle 121 Sur.',
      'Acceso rápido a Medellín y municipios vecinos del Valle de Aburrá sin perder la tranquilidad campestre.'
    ],
    highlight: 'Conectividad plena al Sistema Metro · Rutas integradas y directas'
  }
];

export const SubmoduleFichaTecnica: React.FC = () => {
  const { activeProject } = useSharedData();

  // Active view tab: 'form' | 'slides' | 'upload'
  const [activeTab, setActiveTab] = useState<'form' | 'slides' | 'upload'>('form');

  // Form state preloaded from DEFAULT_FICHA_DATA or localStorage
  const [formData, setFormData] = useState<FichaTecnicaData>(() => {
    try {
      const saved = localStorage.getItem(`ficha_tecnica_data_${activeProject.id}`);
      if (saved) return JSON.parse(saved);
    } catch {
      // fallback
    }
    return DEFAULT_FICHA_DATA;
  });

  const [savedNotification, setSavedNotification] = useState(false);

  // Presentation slides state
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

  // File Upload State
  const [uploadedFile, setUploadedFile] = useState<{
    name: string;
    size: string;
    type: string;
    uploadedAt: string;
    dataUrl?: string;
  } | null>(() => {
    try {
      const savedFile = localStorage.getItem(`uploaded_presentation_${activeProject.id}`);
      if (savedFile) return JSON.parse(savedFile);
    } catch {
      // fallback
    }
    // Default simulated linked presentation from user
    return {
      name: 'Sonora_Montana_Taller_1_Presentacion_Obra.pptx',
      size: '14.8 MB',
      type: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
      uploadedAt: 'Oficial Coninsa (Sebastian Tabares & Cristina Rios)'
    };
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Handle Form Change
  const handleChange = (field: keyof FichaTecnicaData, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value
    }));
  };

  // Save Form Data to localStorage
  const handleSaveForm = () => {
    try {
      localStorage.setItem(`ficha_tecnica_data_${activeProject.id}`, JSON.stringify(formData));
      setSavedNotification(true);
      setTimeout(() => setSavedNotification(false), 3000);
    } catch (e) {
      console.error('Error saving data', e);
    }
  };

  // Reset to Sonora Montana Defaults
  const handleResetDefaults = () => {
    if (window.confirm('¿Deseas restablecer todos los campos a los valores originales de Sonora Montaña?')) {
      setFormData(DEFAULT_FICHA_DATA);
      try {
        localStorage.removeItem(`ficha_tecnica_data_${activeProject.id}`);
      } catch {
        // ignore
      }
    }
  };

  // Export JSON file
  const handleExportJSON = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(formData, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `Ficha_Tecnica_${formData.projectCode || 'SonoraMontana'}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  // Handle File Upload (PPTX, PPT, PDF)
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const sizeFormatted = file.size > 1024 * 1024 
      ? (file.size / (1024 * 1024)).toFixed(1) + ' MB'
      : (file.size / 1024).toFixed(1) + ' KB';

    const reader = new FileReader();
    reader.onload = (event) => {
      const newFileObj = {
        name: file.name,
        size: sizeFormatted,
        type: file.type || 'application/octet-stream',
        uploadedAt: new Date().toLocaleDateString('es-CO', {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        }),
        dataUrl: (event.target?.result as string) || undefined
      };

      setUploadedFile(newFileObj);
      try {
        localStorage.setItem(`uploaded_presentation_${activeProject.id}`, JSON.stringify(newFileObj));
      } catch {
        // localStorage quota might be exceeded for big files, just keep in memory
      }
    };

    if (file.type === 'application/pdf' || file.size < 4 * 1024 * 1024) {
      reader.readAsDataURL(file);
    } else {
      // Just record file metadata
      const newFileObj = {
        name: file.name,
        size: sizeFormatted,
        type: file.type || 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
        uploadedAt: new Date().toLocaleDateString('es-CO', {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        })
      };
      setUploadedFile(newFileObj);
      try {
        localStorage.setItem(`uploaded_presentation_${activeProject.id}`, JSON.stringify(newFileObj));
      } catch {
        // ignore
      }
    }
  };

  const handleRemoveUploadedFile = () => {
    if (window.confirm('¿Eliminar archivo subido de la presentación?')) {
      setUploadedFile(null);
      localStorage.removeItem(`uploaded_presentation_${activeProject.id}`);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const currentSlide = PRESENTATION_SLIDES[currentSlideIndex];

  return (
    <div className="space-y-6">
      {/* Submodule View Selector Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-800/80 p-2 rounded-2xl border border-slate-700/70 shadow-lg backdrop-blur-sm">
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <button
            onClick={() => setActiveTab('form')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
              activeTab === 'form'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25 scale-[1.02]'
                : 'text-slate-300 hover:text-white hover:bg-slate-700/60'
            }`}
          >
            <FileText className="w-4 h-4 text-blue-200" />
            <span>1. Formulario Ficha Técnica</span>
          </button>

          <button
            onClick={() => setActiveTab('slides')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
              activeTab === 'slides'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25 scale-[1.02]'
                : 'text-slate-300 hover:text-white hover:bg-slate-700/60'
            }`}
          >
            <Presentation className="w-4 h-4 text-emerald-300" />
            <span>2. Presentación Ejecutiva (14 Diapositivas)</span>
          </button>

          <button
            onClick={() => setActiveTab('upload')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
              activeTab === 'upload'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25 scale-[1.02]'
                : 'text-slate-300 hover:text-white hover:bg-slate-700/60'
            }`}
          >
            <Upload className="w-4 h-4 text-purple-300" />
            <span>3. Subir / Ver Archivo (PPTX / PDF)</span>
          </button>
        </div>

        {/* Global actions */}
        <div className="flex items-center gap-2 ml-auto">
          {savedNotification && (
            <span className="text-[11px] font-bold text-emerald-400 flex items-center gap-1 bg-emerald-950/70 border border-emerald-500/40 px-2.5 py-1 rounded-lg animate-in fade-in duration-200">
              <Check className="w-3.5 h-3.5" />
              ¡Guardado exitosamente!
            </span>
          )}
          <button
            onClick={handleExportJSON}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-200 text-xs font-semibold transition-colors cursor-pointer border border-slate-600"
            title="Exportar datos completos a JSON"
          >
            <Download className="w-3.5 h-3.5 text-blue-300" />
            <span className="hidden sm:inline">Exportar JSON</span>
          </button>
        </div>
      </div>

      {/* ========================================================== */}
      {/* TAB 1: FORMULARIO DE INGRESO DE DATOS (FICHA TÉCNICA)     */}
      {/* ========================================================== */}
      {activeTab === 'form' && (
        <div className="bg-slate-850 border border-slate-750 rounded-2xl p-5 sm:p-7 shadow-xl space-y-6">
          {/* Header of Form */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-750">
            <div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                <h3 className="text-lg font-black text-white">
                  Formulario de Ficha Técnica de la Obra
                </h3>
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-blue-900/50 text-blue-300 border border-blue-700/50">
                  {formData.projectCode}
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-1">
                Ingresa o modifica los parámetros estructurales, comerciales y técnicos del proyecto piloto.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleResetDefaults}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-750 text-slate-300 hover:text-white border border-slate-700 text-xs font-bold transition-colors cursor-pointer"
                title="Restablecer datos originales de Sonora Montaña"
              >
                <RotateCcw className="w-3.5 h-3.5 text-amber-400" />
                <span>Restablecer</span>
              </button>

              <button
                onClick={handleSaveForm}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-black transition-all cursor-pointer shadow-md hover:shadow-blue-500/25"
                title="Guardar cambios en la ficha técnica"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Guardar Ficha</span>
              </button>
            </div>
          </div>

          {/* Form Sections Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* 1. Identificación y Actores */}
            <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-4 space-y-4">
              <div className="flex items-center gap-2 text-blue-400 font-bold text-xs uppercase tracking-wider">
                <Building className="w-4 h-4" />
                <span>1. Identificación y Desarrollador</span>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="block text-slate-400 font-semibold mb-1">Nombre Oficial del Proyecto</label>
                  <input
                    type="text"
                    value={formData.projectName}
                    onChange={(e) => handleChange('projectName', e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white font-medium focus:border-blue-500 focus:outline-hidden"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-400 font-semibold mb-1">Código de Obra</label>
                    <input
                      type="text"
                      value={formData.projectCode}
                      onChange={(e) => handleChange('projectCode', e.target.value)}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white font-mono focus:border-blue-500 focus:outline-hidden"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 font-semibold mb-1">Tipo de Proyecto</label>
                    <input
                      type="text"
                      value={formData.projectType}
                      onChange={(e) => handleChange('projectType', e.target.value)}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white focus:border-blue-500 focus:outline-hidden"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-400 font-semibold mb-1">Empresa Constructora / Desarrollador</label>
                  <input
                    type="text"
                    value={formData.developer}
                    onChange={(e) => handleChange('developer', e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white focus:border-blue-500 focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 font-semibold mb-1">Autores / Responsables de Presentación</label>
                  <input
                    type="text"
                    value={formData.authors}
                    onChange={(e) => handleChange('authors', e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-emerald-300 font-medium focus:border-blue-500 focus:outline-hidden"
                  />
                </div>
              </div>
            </div>

            {/* 2. Ubicación y Conectividad */}
            <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-4 space-y-4">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase tracking-wider">
                <MapPin className="w-4 h-4" />
                <span>2. Ubicación y Conectividad</span>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="block text-slate-400 font-semibold mb-1">Dirección del Lote / Obra</label>
                  <input
                    type="text"
                    value={formData.address}
                    onChange={(e) => handleChange('address', e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white focus:border-blue-500 focus:outline-hidden"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-400 font-semibold mb-1">Municipio</label>
                    <input
                      type="text"
                      value={formData.municipality}
                      onChange={(e) => handleChange('municipality', e.target.value)}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white focus:border-blue-500 focus:outline-hidden"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 font-semibold mb-1">Departamento</label>
                    <input
                      type="text"
                      value={formData.department}
                      onChange={(e) => handleChange('department', e.target.value)}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white focus:border-blue-500 focus:outline-hidden"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-400 font-semibold mb-1">Puntos de Referencia Cercanos</label>
                  <textarea
                    rows={2}
                    value={formData.referencePoints}
                    onChange={(e) => handleChange('referencePoints', e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white focus:border-blue-500 focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 font-semibold mb-1">Vías y Conexión (Metro / Variante)</label>
                  <input
                    type="text"
                    value={formData.connectivity}
                    onChange={(e) => handleChange('connectivity', e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white focus:border-blue-500 focus:outline-hidden"
                  />
                </div>
              </div>
            </div>

            {/* 3. Estructura y Parámetros Sismo-Resistentes (NSR-10) */}
            <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-4 space-y-4">
              <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4" />
                <span>3. Estructura y NSR-10 (Sismo-Resistencia)</span>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="block text-slate-400 font-semibold mb-1">Amenaza Sísmica y Geología</label>
                  <input
                    type="text"
                    value={formData.seismicThreat}
                    onChange={(e) => handleChange('seismicThreat', e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white focus:border-blue-500 focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 font-semibold mb-1">Norma Aplicable de Diseño</label>
                  <input
                    type="text"
                    value={formData.seismicNorm}
                    onChange={(e) => handleChange('seismicNorm', e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-amber-300 font-mono focus:border-blue-500 focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 font-semibold mb-1">Sistema Estructural Principal</label>
                  <input
                    type="text"
                    value={formData.structuralSystem}
                    onChange={(e) => handleChange('structuralSystem', e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white focus:border-blue-500 focus:outline-hidden"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-400 font-semibold mb-1">Disipación de Energía</label>
                    <input
                      type="text"
                      value={formData.energyDissipation}
                      onChange={(e) => handleChange('energyDissipation', e.target.value)}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white focus:border-blue-500 focus:outline-hidden"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 font-semibold mb-1">Sistema Constructivo</label>
                    <input
                      type="text"
                      value={formData.constructionSystem}
                      onChange={(e) => handleChange('constructionSystem', e.target.value)}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white focus:border-blue-500 focus:outline-hidden"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* 4. Comercialización y Frentes de Torre */}
            <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-4 space-y-4">
              <div className="flex items-center gap-2 text-purple-400 font-bold text-xs uppercase tracking-wider">
                <Flame className="w-4 h-4" />
                <span>4. Comercialización y Torres</span>
              </div>

              <div className="space-y-3 text-xs">
                <div className="bg-slate-800/80 p-2.5 rounded-lg border border-slate-700/60">
                  <div className="flex items-center justify-between text-blue-300 font-bold mb-1">
                    <span>Torre 1 (Pionera)</span>
                    <span className="text-[10px] bg-blue-900/70 px-1.5 py-0.5 rounded text-blue-200">95% Vendido</span>
                  </div>
                  <input
                    type="text"
                    value={formData.tower1Sales}
                    onChange={(e) => handleChange('tower1Sales', e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 text-white mb-1 focus:outline-hidden"
                  />
                  <input
                    type="text"
                    value={formData.tower1Status}
                    onChange={(e) => handleChange('tower1Status', e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1 text-slate-300 text-[11px] focus:outline-hidden"
                  />
                </div>

                <div className="bg-slate-800/80 p-2.5 rounded-lg border border-slate-700/60">
                  <div className="flex items-center justify-between text-emerald-300 font-bold mb-1">
                    <span>Torre 2</span>
                    <span className="text-[10px] bg-emerald-900/70 px-1.5 py-0.5 rounded text-emerald-200">75% Vendido</span>
                  </div>
                  <input
                    type="text"
                    value={formData.tower2Sales}
                    onChange={(e) => handleChange('tower2Sales', e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 text-white mb-1 focus:outline-hidden"
                  />
                  <input
                    type="text"
                    value={formData.tower2Status}
                    onChange={(e) => handleChange('tower2Status', e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1 text-slate-300 text-[11px] focus:outline-hidden"
                  />
                </div>

                <div className="bg-slate-800/80 p-2.5 rounded-lg border border-slate-700/60">
                  <div className="flex items-center justify-between text-amber-300 font-bold mb-1">
                    <span>Torre 3</span>
                    <span className="text-[10px] bg-amber-900/70 px-1.5 py-0.5 rounded text-amber-200">Lanzamiento</span>
                  </div>
                  <input
                    type="text"
                    value={formData.tower3Sales}
                    onChange={(e) => handleChange('tower3Sales', e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 text-white mb-1 focus:outline-hidden"
                  />
                  <input
                    type="text"
                    value={formData.tower3Status}
                    onChange={(e) => handleChange('tower3Status', e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1 text-slate-300 text-[11px] focus:outline-hidden"
                  />
                </div>
              </div>
            </div>

            {/* 5. Tipologías de Apartamentos */}
            <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-4 space-y-4 md:col-span-2">
              <div className="flex items-center gap-2 text-cyan-400 font-bold text-xs uppercase tracking-wider">
                <Home className="w-4 h-4" />
                <span>5. Tipologías de Apartamentos (Sonora Montaña)</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                {/* Tipo 1 */}
                <div className="bg-slate-800/90 border border-slate-700/80 rounded-xl p-3.5 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white text-sm">Apartamento Tipo 1</span>
                    <span className="font-mono text-cyan-300 bg-cyan-950/80 px-2 py-0.5 rounded text-[11px] font-bold">50.90 m²</span>
                  </div>
                  <div>
                    <label className="block text-slate-400 text-[11px] mb-1">Área Total Construida</label>
                    <input
                      type="text"
                      value={formData.apto1Area}
                      onChange={(e) => handleChange('apto1Area', e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 text-white font-mono focus:outline-hidden"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 text-[11px] mb-1">Distribución de Espacios</label>
                    <textarea
                      rows={2}
                      value={formData.apto1Rooms}
                      onChange={(e) => handleChange('apto1Rooms', e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 text-slate-200 text-[11px] focus:outline-hidden"
                    />
                  </div>
                </div>

                {/* Tipo 2 */}
                <div className="bg-slate-800/90 border border-slate-700/80 rounded-xl p-3.5 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white text-sm">Apartamento Tipo 2</span>
                    <span className="font-mono text-cyan-300 bg-cyan-950/80 px-2 py-0.5 rounded text-[11px] font-bold">51.13 m²</span>
                  </div>
                  <div>
                    <label className="block text-slate-400 text-[11px] mb-1">Área Total Construida</label>
                    <input
                      type="text"
                      value={formData.apto2Area}
                      onChange={(e) => handleChange('apto2Area', e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 text-white font-mono focus:outline-hidden"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 text-[11px] mb-1">Distribución de Espacios</label>
                    <textarea
                      rows={2}
                      value={formData.apto2Rooms}
                      onChange={(e) => handleChange('apto2Rooms', e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 text-slate-200 text-[11px] focus:outline-hidden"
                    />
                  </div>
                </div>

                {/* Tipo 3 */}
                <div className="bg-slate-800/90 border border-slate-700/80 rounded-xl p-3.5 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white text-sm">Apartamento Tipo 3</span>
                    <span className="font-mono text-cyan-300 bg-cyan-950/80 px-2 py-0.5 rounded text-[11px] font-bold">51.66 m²</span>
                  </div>
                  <div>
                    <label className="block text-slate-400 text-[11px] mb-1">Área Total Construida</label>
                    <input
                      type="text"
                      value={formData.apto3Area}
                      onChange={(e) => handleChange('apto3Area', e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 text-white font-mono focus:outline-hidden"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 text-[11px] mb-1">Distribución de Espacios</label>
                    <textarea
                      rows={2}
                      value={formData.apto3Rooms}
                      onChange={(e) => handleChange('apto3Rooms', e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 text-slate-200 text-[11px] focus:outline-hidden"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* 6. Zonas Comunes */}
            <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-4 space-y-3 md:col-span-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-rose-400 font-bold text-xs uppercase tracking-wider">
                  <Award className="w-4 h-4" />
                  <span>6. Zonas Comunes & Espacios Recreativos ({formData.commonAreas.length})</span>
                </div>
                <span className="text-[11px] text-slate-400">Diseñadas para estilo de vida activo y saludable</span>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                {formData.commonAreas.map((area, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-800 text-slate-200 text-xs font-semibold border border-slate-700/80"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>{area}</span>
                  </span>
                ))}
              </div>
            </div>

          </div>

          {/* Bottom Save Action */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-750">
            <button
              onClick={handleSaveForm}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-black text-xs transition-all cursor-pointer shadow-lg hover:shadow-blue-500/30"
            >
              <Save className="w-4 h-4" />
              <span>Guardar Ficha Técnica</span>
            </button>
          </div>
        </div>
      )}

      {/* ========================================================== */}
      {/* TAB 2: PRESENTACIÓN EJECUTIVA OFICIAL (14 DIAPOSITIVAS)   */}
      {/* ========================================================== */}
      {activeTab === 'slides' && (
        <div className="space-y-4">
          {/* Main Slide Screen */}
          <div className="bg-slate-850 border border-slate-750 rounded-2xl p-6 sm:p-10 shadow-2xl relative overflow-hidden min-h-[460px] flex flex-col justify-between">
            {/* Top Slide Meta */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-750/70">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-md bg-blue-600/30 border border-blue-500/40 text-blue-300 font-mono text-xs font-black">
                  Lámina {currentSlide.slideNumber} / {PRESENTATION_SLIDES.length}
                </span>
                <span className="px-2.5 py-0.5 rounded-md bg-slate-800 text-slate-300 text-xs font-bold border border-slate-700">
                  {currentSlide.badge}
                </span>
              </div>

              <div className="text-right">
                <span className="text-[11px] font-bold text-slate-400">
                  Coninsa Ramón H. · Sonora Montaña
                </span>
              </div>
            </div>

            {/* Slide Body */}
            <div className="py-8 space-y-6 max-w-3xl">
              <div>
                <span className="text-xs font-bold text-blue-400 uppercase tracking-wider block mb-1">
                  {currentSlide.subtitle}
                </span>
                <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight leading-tight">
                  {currentSlide.title}
                </h2>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">
                  {currentSlide.presenters}
                </p>
              </div>

              {/* Highlight callout */}
              <div className="p-3.5 rounded-xl bg-blue-950/60 border border-blue-600/40 text-blue-200 text-xs sm:text-sm font-semibold flex items-center gap-2.5 shadow-inner">
                <Sparkles className="w-4 h-4 text-blue-400 shrink-0" />
                <span>{currentSlide.highlight}</span>
              </div>

              {/* Bullet points */}
              <div className="space-y-2.5 pt-2">
                {currentSlide.keyPoints.map((point, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-slate-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 shrink-0" />
                    <span className="leading-relaxed">{point}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Slide Navigation Bottom Controls */}
            <div className="pt-6 border-t border-slate-750/70 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <button
                  disabled={currentSlideIndex === 0}
                  onClick={() => setCurrentSlideIndex((prev) => Math.max(0, prev - 1))}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-750 text-slate-200 text-xs font-bold disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer border border-slate-700"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Anterior</span>
                </button>

                <button
                  disabled={currentSlideIndex === PRESENTATION_SLIDES.length - 1}
                  onClick={() => setCurrentSlideIndex((prev) => Math.min(PRESENTATION_SLIDES.length - 1, prev + 1))}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer shadow-md"
                >
                  <span>Siguiente</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {/* Slide Number Buttons */}
              <div className="flex items-center gap-1 overflow-x-auto max-w-full py-1">
                {PRESENTATION_SLIDES.map((slide, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentSlideIndex(idx)}
                    className={`w-7 h-7 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      currentSlideIndex === idx
                        ? 'bg-blue-600 text-white scale-110 shadow-xs'
                        : 'bg-slate-800 hover:bg-slate-750 text-slate-400 border border-slate-700/60'
                    }`}
                  >
                    {slide.slideNumber}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Quick thumbnails overview */}
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2">
            {PRESENTATION_SLIDES.map((slide, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlideIndex(idx)}
                className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                  currentSlideIndex === idx
                    ? 'bg-blue-950/70 border-blue-500 text-white shadow-md'
                    : 'bg-slate-850 hover:bg-slate-800 border-slate-750 text-slate-400'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] font-mono mb-1">
                  <span>#{slide.slideNumber}</span>
                  <span className="text-[9px] truncate max-w-[60px]">{slide.badge}</span>
                </div>
                <div className="text-[11px] font-bold truncate text-slate-200">
                  {slide.title}
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================== */}
      {/* TAB 3: SUBIR / VER ARCHIVO DE PRESENTACIÓN (PPTX / PDF)   */}
      {/* ========================================================== */}
      {activeTab === 'upload' && (
        <div className="bg-slate-850 border border-slate-750 rounded-2xl p-6 sm:p-8 shadow-xl space-y-6">
          <div>
            <h3 className="text-lg font-black text-white flex items-center gap-2">
              <FileUp className="w-5 h-5 text-purple-400" />
              <span>Carga de Archivo Oficial de la Presentación</span>
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Sube tu archivo de presentación de PowerPoint (.pptx, .ppt) o documento ejecutivo (.pdf) para tenerlo disponible y vinculado directamente en la plataforma.
            </p>
          </div>

          {/* Upload Dropzone */}
          <div
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-slate-700 hover:border-blue-500 bg-slate-900/60 hover:bg-slate-900/90 rounded-2xl p-8 sm:p-12 text-center transition-all cursor-pointer group"
          >
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileUpload}
              accept=".pptx,.ppt,.pdf,.odp"
              className="hidden"
            />
            <div className="w-14 h-14 rounded-2xl bg-blue-600/20 group-hover:bg-blue-600/30 border border-blue-500/30 mx-auto flex items-center justify-center text-blue-400 group-hover:scale-110 transition-all mb-4">
              <Upload className="w-7 h-7" />
            </div>
            <h4 className="text-sm sm:text-base font-bold text-white group-hover:text-blue-300 transition-colors">
              Haz clic para seleccionar o arrastra tu archivo aquí
            </h4>
            <p className="text-xs text-slate-400 mt-1">
              Soporta archivos de PowerPoint (.pptx, .ppt), OpenDocument (.odp) y documentos PDF (.pdf)
            </p>
            <span className="inline-block mt-3 px-3 py-1 rounded-full bg-slate-800 text-[11px] font-semibold text-slate-300 border border-slate-700">
              Tamaño recomendado hasta 50 MB
            </span>
          </div>

          {/* Uploaded File Status Card */}
          {uploadedFile && (
            <div className="bg-slate-900/90 border border-slate-750 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-md">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-xl bg-purple-600/20 border border-purple-500/30 flex items-center justify-center text-purple-400 shrink-0">
                  <Presentation className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Archivo Vinculado Oficialmente
                    </span>
                    <span className="text-[10px] font-mono px-1.5 py-0.2 bg-slate-800 text-slate-400 rounded">
                      {uploadedFile.size}
                    </span>
                  </div>
                  <h4 className="text-sm font-black text-white mt-0.5 break-all">
                    {uploadedFile.name}
                  </h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    Subido: {uploadedFile.uploadedAt}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {uploadedFile.dataUrl ? (
                  <a
                    href={uploadedFile.dataUrl}
                    download={uploadedFile.name}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-all shadow-xs cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Descargar</span>
                  </a>
                ) : (
                  <button
                    onClick={() => alert(`El archivo ${uploadedFile.name} se encuentra registrado y vinculado en la obra Sonora Montaña.`)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-all shadow-xs cursor-pointer"
                  >
                    <FileCheck className="w-3.5 h-3.5" />
                    <span>Ver Detalles</span>
                  </button>
                )}

                <button
                  onClick={handleRemoveUploadedFile}
                  className="p-2 rounded-lg bg-slate-800 hover:bg-red-950/60 text-slate-400 hover:text-red-400 border border-slate-700 hover:border-red-600/50 transition-colors cursor-pointer"
                  title="Eliminar archivo"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* Embedded Viewer if PDF is loaded */}
          {uploadedFile?.dataUrl && uploadedFile.type === 'application/pdf' && (
            <div className="mt-6 border border-slate-750 rounded-xl overflow-hidden shadow-xl">
              <div className="bg-slate-800 px-4 py-2 border-b border-slate-700 flex items-center justify-between text-xs font-bold text-slate-300">
                <span>Visor Integrado de Documento</span>
                <span className="font-mono text-[11px] text-blue-400">{uploadedFile.name}</span>
              </div>
              <iframe
                src={uploadedFile.dataUrl}
                title="Visor PDF Sonora Montaña"
                className="w-full h-[600px] bg-slate-900"
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
};
