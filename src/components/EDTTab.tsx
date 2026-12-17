/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent, useEffect } from 'react';
import { 
  Folder, 
  ChevronDown, 
  ChevronRight, 
  Search, 
  BookOpen, 
  Sparkles, 
  Clock, 
  User, 
  AlertTriangle,
  Flame,
  Plus,
  Compass,
  Network,
  List,
  CheckCircle,
  Clock3,
  CheckSquare
} from 'lucide-react';
import { WBSNode, WBSDictionaryEntry, FloorState, ActivityStatus } from '../types';
import { WBS_TREAT_DATA, WBS_DICTIONARY_DATA, generateInitialFloors } from '../data/wbsData';
import WBSNetworkDiagram from './WBSNetworkDiagram';
import { useSharedData } from '../context/SharedDataContext';

interface EDTTabProps {
  selectedLevel?: number;
  onSelectLevel?: (level: number) => void;
  onSelectedDictionaryEntry?: (entry: WBSDictionaryEntry) => void;
  selectedCode?: string;
  onSelectCode?: (code: string) => void;
  floors?: FloorState[];
  onUpdateFloors?: (updated: FloorState[]) => void;
}

const DEFAULT_PROJECT_WIDE_CHECKLISTS: Record<string, { label: string; done: boolean }[]> = {
  // Cap D
  'D.1': [
    { label: 'Instalación de bajantes principales de aguas negras', done: true },
    { label: 'Prueba de presión hidráulica en tuberías de abasto', done: false },
    { label: 'Sello y fijación de soportes mecánicos en shafts', done: false }
  ],
  'D.2': [
    { label: 'Instalación de gabinetes de tableros eléctricos', done: true },
    { label: 'Cableado de acometidas principales de cobre', done: false },
    { label: 'Prueba de aislamiento y resistencia dieléctrica', done: false }
  ],
  'D.3': [
    { label: 'Tendido de ductería metálica EMT de telecomunicaciones', done: false },
    { label: 'Conexión de racks de datos en cuartos técnicos', done: false }
  ],
  'D.4': [
    { label: 'Montaje de ductos metálicos de inyección y extracción', done: false },
    { label: 'Prueba de balanceo de aire y compuertas bypass', done: false }
  ],
  'D.5': [
    { label: 'Instalación de gabinetes y tuberías rojas C.I.', done: false },
    { label: 'Prueba de presión de tubería húmeda a 150 PSI', done: false }
  ],
  'D.6': [
    { label: 'Hincado de electrodos revestidos de cobre (cooperweld)', done: true },
    { label: 'Medición de resistencia r < 5 ohmios verificada', done: true }
  ],
  'D.7': [
    { label: 'Certificación de estanquidad total en bajantes', done: false },
    { label: 'Acta de entrega técnica de redes firmada', done: false }
  ],
  // Cap E
  'E.1': [
    { label: 'Recepción e izaje de placas de yeso/drywall', done: true },
    { label: 'Armado de estructura metálica autoportante', done: false },
    { label: 'Emboquillado de juntas con cinta y masilla', done: false }
  ],
  'E.2': [
    { label: 'Preparación de revoques finos e imprimante', done: false },
    { label: 'Lijado de asperezas mecánicas en muros secos', done: false }
  ],
  'E.3': [
    { label: 'Preparación de mortero de pega de baja contracción', done: false },
    { label: 'Colocación de cerámicos con juntas de 2mm', done: false }
  ],
  'E.4': [
    { label: 'Instalación de marcos y bisagras de madera', done: false },
    { label: 'Ajuste de cajones de cocinas integradas y herrajes', done: false }
  ],
  'E.5': [
    { label: 'Aplicación de dos manos de pintura látex vinilo', done: false },
    { label: 'Pintura texturizada impermeable de fachadas', done: false }
  ],
  'E.6': [
    { label: 'Nivelación láser de perfiles de sujeción', done: false },
    { label: 'Fijación de placas de yeso acústicas', done: false }
  ],
  'E.7': [
    { label: 'Anclaje de perfiles de aluminio estructurales', done: false },
    { label: 'Montaje de vidrios templados de seguridad acústica', done: false }
  ],
  // Cap F
  'F.1': [
    { label: 'Barrido final neumático de tuberías de presión', done: false },
    { label: 'Prueba de continuidad eléctrica y redes activas', done: false }
  ],
  'F.2': [
    { label: 'Levantamiento de Punch List de detalles constructivos', done: false },
    { label: 'Sello de fisuras superficiales y retoques de pintura', done: false }
  ],
  'F.3': [
    { label: 'Digitalización CAD 3D de planos récord estructurales', done: false },
    { label: 'Acta de entrega en medio magnético firmada', done: false }
  ],
  'F.4': [
    { label: 'Recopilación de manuales de uso y mantenimiento general', done: false },
    { label: 'Fichas técnicas y certificados de calidad de materiales', done: false }
  ],
  'F.5': [
    { label: 'Suscripción de acta final de entrega técnica', done: false },
    { label: 'Entrega física de llaves e inventarios', done: false }
  ]
};

const DEFAULT_PROJECT_WIDE_STATUS: Record<string, { status: ActivityStatus; progress: number }> = {
  'D.1': { status: 'in_progress', progress: 33 },
  'D.2': { status: 'in_progress', progress: 33 },
  'D.3': { status: 'pending', progress: 0 },
  'D.4': { status: 'pending', progress: 0 },
  'D.5': { status: 'pending', progress: 0 },
  'D.6': { status: 'completed', progress: 100 },
  'D.7': { status: 'pending', progress: 0 },
  'E.1': { status: 'in_progress', progress: 33 },
  'E.2': { status: 'pending', progress: 0 },
  'E.3': { status: 'pending', progress: 0 },
  'E.4': { status: 'pending', progress: 0 },
  'E.5': { status: 'pending', progress: 0 },
  'E.6': { status: 'pending', progress: 0 },
  'E.7': { status: 'pending', progress: 0 },
  'F.1': { status: 'pending', progress: 0 },
  'F.2': { status: 'pending', progress: 0 },
  'F.3': { status: 'pending', progress: 0 },
  'F.4': { status: 'pending', progress: 0 },
  'F.5': { status: 'pending', progress: 0 }
};

export default function EDTTab({ 
  selectedLevel = 7,
  onSelectLevel,
  onSelectedDictionaryEntry,
  selectedCode,
  onSelectCode,
  floors = [],
  onUpdateFloors
}: EDTTabProps) {
  const { active3DLevel, setActive3DLevel, setIs3DModalOpen } = useSharedData();
  const [searchTerm, setSearchTerm] = useState('');
  const [edtViewMode, setEdtViewMode] = useState<'network' | 'list'>('network');
  const [expandedNodes, setExpandedNodes] = useState<Record<string, boolean>>({
    'A': true,
    'B': true,
    'C': true,
    'D': false,
    'E': false,
    'F': false
  });
  const [selectedEntry, setSelectedEntry] = useState<WBSDictionaryEntry | null>(WBS_DICTIONARY_DATA['B.1.3']); // default view
  const [customNodes, setCustomNodes] = useState<WBSNode[]>(WBS_TREAT_DATA);

  // Tab sessions storage for Project-Wide elements (D, E, F)
  const [projectWideChecklists, setProjectWideChecklists] = useState<Record<string, { label: string; done: boolean }[]>>(DEFAULT_PROJECT_WIDE_CHECKLISTS);
  const [projectWideStatus, setProjectWideStatus] = useState<Record<string, { status: ActivityStatus; progress: number }>>(DEFAULT_PROJECT_WIDE_STATUS);

  // Recursively find the path to a node and return node ids in the path
  const findPathToNode = (nodes: WBSNode[], targetCode: string, currentPath: string[] = []): string[] | null => {
    for (const node of nodes) {
      const pathWithNode = [...currentPath, node.id];
      if (node.code === targetCode) {
        return pathWithNode;
      }
      if (node.children) {
        const foundPath = findPathToNode(node.children, targetCode, pathWithNode);
        if (foundPath) return foundPath;
      }
    }
    return null;
  };

  // Sync with global selectedCode prop
  useEffect(() => {
    if (selectedCode) {
      const entry = getDictionaryEntry(selectedCode);
      if (entry) {
        setSelectedEntry(entry);
      }
      
      // Auto-expand path to the selected code in the list view
      const path = findPathToNode(customNodes, selectedCode);
      if (path) {
        setExpandedNodes(prev => {
          const updated = { ...prev };
          path.forEach(id => {
            updated[id] = true;
          });
          return updated;
        });
      }
    }
  }, [selectedCode, customNodes]);

  // Toggle node expand state
  const toggleNode = (nodeId: string) => {
    setExpandedNodes(prev => ({
      ...prev,
      [nodeId]: !prev[nodeId]
    }));
  };

  // Recursive helper to locate any node by code dynamically (including custom nodes)
  const findNodeByCode = (nodes: WBSNode[], targetCode: string): WBSNode | null => {
    for (const node of nodes) {
      if (node.code === targetCode) return node;
      if (node.children) {
        const found = findNodeByCode(node.children, targetCode);
        if (found) return found;
      }
    }
    return null;
  };

  // Helper to locate dynamic floor activity by code
  const findActivityInFloors = (code: string) => {
    const activeFloors = (floors && floors.length > 0) ? floors : generateInitialFloors();
    for (const f of activeFloors) {
      const act = f.cycleActivities.find(a => a.code === code);
      if (act) return act;
    }
    return null;
  };

  // Check dictionary exists
  const getDictionaryEntry = (code: string): WBSDictionaryEntry | null => {
    // 1. Exact match or matches a generic cycle template
    if (WBS_DICTIONARY_DATA[code]) return WBS_DICTIONARY_DATA[code];

    // 2. Specific key mapping fallbacks
    if (code === 'A.1') {
      return {
        ...WBS_DICTIONARY_DATA['A.1.1'],
        code: 'A.1',
        name: 'Obras provisionales (Instalación cubierta temporal tipo invernadero)'
      };
    }
    if (code === 'B.1') {
      return {
        ...WBS_DICTIONARY_DATA['B.1.3'],
        code: 'B.1',
        name: 'Excavación manual y anillado de pilas (Cota de desplante)'
      };
    }
    if (code === 'B.5') {
      return {
        ...WBS_DICTIONARY_DATA['B.3.5'],
        code: 'B.5',
        name: 'Instalación de barras de espera (“pelos”) para muros estructurales'
      };
    }

    // 3. Check if it's a dynamic cycle level (e.g. C.1.3, C.2.3, C.12.3 etc.) -> bind to representative template C.1.3
    const parts = code.split('.');
    if (parts.length === 3 && parts[0] === 'C') {
      const templateCode = `C.1.${parts[2]}`;
      if (WBS_DICTIONARY_DATA[templateCode]) {
        return {
          ...WBS_DICTIONARY_DATA[templateCode],
          code: code,
          name: `${WBS_DICTIONARY_DATA[templateCode].name} (Nivel ${parts[1]})`
        };
      }
    }

    // 4. Check in dynamic floor cycle activities
    const floorAct = findActivityInFloors(code);
    if (floorAct) {
      return {
        code: floorAct.code,
        name: floorAct.name,
        description: `Procedimiento de control de aseguramiento de calidad y ejecución técnica para la actividad sismorresistente '${floorAct.name}'. Incluye control de tolerancias de diseño o plomos, uso de cuadrillas autorizadas y normas SST.`,
        scope: [
          `Verificación dimensional y replanteo de alineaciones bajo dirección de ${floorAct.responsable || 'Coordinador Técnico'}.`,
          `Fijación, montaje o excavación controlada conforme a los planos estructurales de diseño y las recomendaciones de geotecnia.`,
          `Inspección y control geométrico del elemento por parte del equipo de supervisión de obra.`,
          `Liberación formal y entrega del área con acta firmada por el interventor.`
        ],
        responsable: floorAct.responsable || 'Residente de Obra / Coordinador Sismorresistente',
        labor: ['Oficial calificado especialista (1)', 'Ayudantes de soporte constructivo civil (2)'],
        materials: ['Insumos estructurales / acero / agregados', 'Accesorios menores de anclaje', 'Cintas reflectivas de demarcación perimetral'],
        equipment: ['Juego de herramientas de mano estándar', 'Instrumentos de nivelación, calibración y medición a plomo', 'Equipos de protección obligatorios contra riesgos y caídas (EPP/EPCC)'],
        predecessor: 'Entrega formal y liberación del proceso constructivo anterior conforme a planos',
        successor: 'Actividad sucesora directa en la ruta del flujo de procesos',
        risks: ['Riesgos físicos y mecánicos ergonómicos y por caída de objetos.', 'Riesgo eléctrico por herramientas o equipos con cables expuestos.'],
        restrictions: ['Bajo ninguna circunstancia se omitirá el uso de elementos de bioseguridad y protección activa.', 'Suspender trabajos de altura si la velocidad de viento supera 25 km/h o presencia de lluvias.'],
        qaqc: ['Supervisión permanente del vaciado, anclaje o terminado.', 'Inspección de tolerancias de nivelación.'],
        acceptanceCriteria: ['Ubicación y simetría geométrica de acuerdo a planos.', 'Área de cuadrilla limpia y clasificada de escombros de desecho.'],
        normative: 'NSR-10 Norma Técnica de Sismicidad Colombiana / Resoluciones de SST vigentes',
        holdPoint: 'HP-GEN-01 (Aprobación Crítica de Interventor)',
        deliverables: ['Registro diario del avance completado', 'Acta técnica firmada por dirección técnica / interventoría']
      };
    }

    // 5. Dynamic general fallback search from customNodes/WBS_TREAT_DATA
    const node = findNodeByCode(customNodes, code);
    if (node) {
      return {
        code: node.code,
        name: node.name,
        description: `Procedimiento de ejecución técnico y de control de procesos constructivos para la actividad sismorresistente '${node.name}'. Incluye la logística de insumos, uso de equipos y medidas de seguridad industrial.`,
        scope: [
          `Verificación dimensional y replanteo de alineaciones bajo dirección de ${node.responsable || 'Coordinador Técnico'}.`,
          `Fijación, montaje o excavación controlada conforme a los planos estructurales de diseño y las recomendaciones de geotecnia.`,
          `Inspección y control geométrico del elemento por parte del equipo de supervisión de obra.`,
          `Liberación formal y entrega del área con orden y aseo rigurosos.`
        ],
        responsable: node.responsable || 'Residente de Obra / Coordinador Sismorresistente',
        labor: ['Oficial calificado especialista (1)', 'Ayudantes de soporte constructivo civil (2)'],
        materials: ['Insumos estructurales / insumos diversos', 'Accesorios menores de anclaje', 'Cintas reflectivas de demarcación vial y perimetral'],
        equipment: ['Juego de herramientas de mano estándar', 'Instrumentos de nivelación, calibración y medición a plomo', 'Equipos de protección obligatorios contra riesgos y caídas (EPP/EPCC)'],
        predecessor: 'Entrega formal y liberación del proceso constructivo anterior conforme a planos',
        successor: 'Actividad sucesora directa en la ruta del flujo de procesos',
        risks: ['Riesgos físicos y mecánicos ergonómicos y por caída de objetos.', 'Riesgo eléctrico por herramientas o equipos con cables expuestos.'],
        restrictions: ['Bajo ninguna circunstancia se omitirá el uso de elementos de bioseguridad y protección activa.', 'Suspender trabajos de altura si la velocidad de viento supera 25 km/h o presencia de lluvias.'],
        qaqc: ['Supervisión permanente del vaciado, anclaje o terminado.', 'Inspección de tolerancias máxima de ±1 cm en elementos de soporte.'],
        acceptanceCriteria: ['Ubicación y simetría geométrica de acuerdo a planos.', 'Área de cuadrilla limpia y clasificada de escombros de desecho.'],
        normative: 'NSR-10 Norma Técnica de Sismicidad Colombiana / Resoluciones de SST vigentes',
        holdPoint: node.isCritical ? 'HP-GEN-01 (Aprobación Crítica de Interventor)' : undefined,
        deliverables: ['Registro diario del volumen/longitud completado', 'Acta técnica firmada por el director técnico / interventor']
      };
    }

    return null;
  };

  const handleSelectNode = (code: string) => {
    const entry = getDictionaryEntry(code);
    if (entry) {
      setSelectedEntry(entry);
      if (onSelectCode) onSelectCode(code);
      if (onSelectedDictionaryEntry) onSelectedDictionaryEntry(entry);
    }

    // Sincronización bidireccional con el Visor 3D
    if (code.startsWith('B.')) {
      setActive3DLevel('NIVEL_SUB');
    } else if (code.startsWith('C.')) {
      const parts = code.split('.');
      if (parts.length >= 2) {
        const parsed = parseInt(parts[1]);
        if (!isNaN(parsed) && parsed >= 1 && parsed <= 20) {
          setActive3DLevel(`P-${String(parsed).padStart(2, '0')}`);
        }
      }
    }
  };

  // Reaccionar cuando el usuario interactúa desde el Visor 3D
  useEffect(() => {
    if (!active3DLevel) return;
    if (active3DLevel === 'NIVEL_SUB') {
      const entry = getDictionaryEntry('B.1');
      if (entry) setSelectedEntry(entry);
    } else if (active3DLevel.startsWith('P-')) {
      const num = parseInt(active3DLevel.replace('P-', ''));
      if (!isNaN(num) && num >= 1 && num <= 20) {
        const entry = getDictionaryEntry(`C.${num}`);
        if (entry) setSelectedEntry(entry);
      }
    }
  }, [active3DLevel]);

  // Target level resolver
  const getFloorLevelForCode = (code: string): number => {
    if (code.startsWith('A.')) return -2;
    if (code.startsWith('B.1.')) return -1;
    if (code.startsWith('B.2.')) return 0;
    if (code.startsWith('C.')) {
      const parts = code.split('.');
      if (parts.length >= 2) {
        const parsed = parseInt(parts[1]);
        if (!isNaN(parsed)) return parsed;
      }
    }
    return selectedLevel !== undefined ? selectedLevel : 7;
  };

  // Read current checklist/status metadata
  const getActivityData = (code: string) => {
    const isProjectWide = code.startsWith('D.') || code.startsWith('E.') || code.startsWith('F.');
    if (isProjectWide) {
      const list = projectWideChecklists[code] || [];
      const meta = projectWideStatus[code] || { status: 'pending' as ActivityStatus, progress: 0 };
      return {
        levelName: 'Plan Global Proyecto',
        checklist: list,
        status: meta.status,
        progress: meta.progress,
        isProjectWide: true
      };
    }

    const targetLevel = getFloorLevelForCode(code);
    const floor = floors.find(f => f.level === targetLevel);
    const levelName = floor ? (floor.displayName || `Piso ${floor.level}`) : `Nivel ${targetLevel}`;
    const activity = floor?.cycleActivities.find(act => act.code === code);

    if (!activity) {
      // Create lazy template backup in case the level does not exist or node is unmatched leaf
      return {
        levelName,
        checklist: [
          { label: 'Verificación de tolerancias técnicas y geometría', done: false },
          { label: 'Liberación de áreas de trabajo e interventoría', done: false }
        ],
        status: 'pending' as ActivityStatus,
        progress: 0,
        isProjectWide: false
      };
    }

    return {
      levelName,
      checklist: activity.checklist,
      status: activity.status,
      progress: activity.progress,
      isProjectWide: false
    };
  };

  // Update dynamic activity checklist state
  const handleToggleChecklist = (code: string, checklistIndex: number) => {
    const isProjectWide = code.startsWith('D.') || code.startsWith('E.') || code.startsWith('F.');
    if (isProjectWide) {
      const currentList = projectWideChecklists[code] || [];
      const updatedList = currentList.map((item, idx) => {
        if (idx === checklistIndex) {
          return { ...item, done: !item.done };
        }
        return item;
      });
      
      const checkedCount = updatedList.filter(i => i.done).length;
      const newProgress = Math.round((checkedCount / updatedList.length) * 100);
      let newStatus: ActivityStatus = 'in_progress';
      if (newProgress === 100) newStatus = 'completed';
      else if (newProgress > 0) newStatus = 'in_progress';
      else newStatus = 'pending';

      setProjectWideChecklists(prev => ({ ...prev, [code]: updatedList }));
      setProjectWideStatus(prev => ({
        ...prev,
        [code]: { status: newStatus, progress: newProgress }
      }));
      return;
    }

    if (!onUpdateFloors) return;
    const targetLevel = getFloorLevelForCode(code);
    
    const updatedFloors = floors.map(f => {
      if (f.level === targetLevel) {
        const updatedActivities = f.cycleActivities.map(act => {
          if (act.code === code) {
            const updatedChecklist = act.checklist.map((item, idx) => {
              if (idx === checklistIndex) {
                return { ...item, done: !item.done };
              }
              return item;
            });

            const doneCount = updatedChecklist.filter(chk => chk.done).length;
            const computedProgress = Math.round((doneCount / updatedChecklist.length) * 100);
            
            let actStatus: ActivityStatus = act.status;
            if (computedProgress === 100) actStatus = 'completed';
            else if (computedProgress > 0) actStatus = 'in_progress';
            else actStatus = 'pending';

            return {
              ...act,
              checklist: updatedChecklist,
              progress: computedProgress,
              status: actStatus
            };
          }
          return act;
        });

        const totProgress = updatedActivities.reduce((acc, curr) => acc + curr.progress, 0);
        const calculatedProgress = Math.round(totProgress / updatedActivities.length);

        let floorStatus = f.status;
        if (calculatedProgress === 100) floorStatus = 'completed';
        else if (calculatedProgress >= 80 && f.status !== 'blocked') floorStatus = 'qa_qc';
        else if (calculatedProgress > 0 && f.status !== 'blocked') floorStatus = 'in_progress';

        return {
          ...f,
          cycleActivities: updatedActivities,
          progress: calculatedProgress,
          status: floorStatus
        };
      }
      return f;
    });

    onUpdateFloors(updatedFloors);
  };

  // Update overall activity status via drop-down
  const handleStatusChange = (code: string, newStatus: ActivityStatus) => {
    const isProjectWide = code.startsWith('D.') || code.startsWith('E.') || code.startsWith('F.');
    if (isProjectWide) {
      let nextProgress = 0;
      if (newStatus === 'completed') nextProgress = 100;
      else if (newStatus === 'qa_qc') nextProgress = 85;
      else if (newStatus === 'in_progress') nextProgress = 40;
      
      const currentList = projectWideChecklists[code] || [];
      const updatedList = currentList.map(item => ({
        ...item,
        done: newStatus === 'completed' ? true : newStatus === 'pending' ? false : item.done
      }));

      setProjectWideChecklists(prev => ({ ...prev, [code]: updatedList }));
      setProjectWideStatus(prev => ({
        ...prev,
        [code]: { status: newStatus, progress: nextProgress }
      }));
      return;
    }

    if (!onUpdateFloors) return;
    const targetLevel = getFloorLevelForCode(code);

    const updatedFloors = floors.map(f => {
      if (f.level === targetLevel) {
        const updatedActivities = f.cycleActivities.map(act => {
          if (act.code === code) {
            let actProg = act.progress;
            if (newStatus === 'completed') actProg = 100;
            else if (newStatus === 'qa_qc' && act.progress < 85) actProg = 85;
            else if (newStatus === 'in_progress' && act.progress < 20) actProg = 40;
            else if (newStatus === 'pending') actProg = 0;

            const updatedChecklist = act.checklist.map(chk => ({
              ...chk,
              done: newStatus === 'completed' ? true : newStatus === 'pending' ? false : chk.done
            }));

            return {
              ...act,
              status: newStatus,
              progress: actProg,
              checklist: updatedChecklist
            };
          }
          return act;
        });

        const totProgress = updatedActivities.reduce((acc, curr) => acc + curr.progress, 0);
        const calculatedProgress = Math.round(totProgress / updatedActivities.length);

        let floorStatus = f.status;
        if (calculatedProgress === 100) floorStatus = 'completed';
        else if (calculatedProgress >= 80 && f.status !== 'blocked') floorStatus = 'qa_qc';
        else if (calculatedProgress > 0 && f.status !== 'blocked') floorStatus = 'in_progress';

        return {
          ...f,
          cycleActivities: updatedActivities,
          progress: calculatedProgress,
          status: floorStatus
        };
      }
      return f;
    });

    onUpdateFloors(updatedFloors);
  };

  // Add dynamic sub-activity
  const [newActName, setNewActName] = useState('');
  const [selectedParentId, setSelectedParentId] = useState('A');

  const handleAddCustomActivity = (e: FormEvent) => {
    e.preventDefault();
    if (!newActName.trim()) return;

    const updated = customNodes.map(chapter => {
      if (chapter.id === selectedParentId) {
        const nextSubID = `${chapter.id}.${(chapter.children?.length || 0) + 1}`;
        const newNode: WBSNode = {
          id: nextSubID,
          code: nextSubID,
          name: newActName,
          responsable: 'Equipo General',
          duration: '3 días'
        };
        return {
          ...chapter,
          children: [...(chapter.children || []), newNode]
        };
      }
      return chapter;
    });

    setCustomNodes(updated);
    setNewActName('');
  };

  // Recursive render component for the WBS tree matching filter
  const renderTree = (nodes: WBSNode[], depth = 0) => {
    return nodes.map((node) => {
      const isExpanded = expandedNodes[node.id];
      const hasChildren = node.children && node.children.length > 0;
      const dictEntry = getDictionaryEntry(node.code);
      const isSelected = selectedEntry?.code === node.code;

      // Filter logic
      const matchesSearch = node.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            node.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            (node.responsable && node.responsable.toLowerCase().includes(searchTerm.toLowerCase()));

      // If we are searching and this node/none of children match, hide it
      if (searchTerm && !matchesSearch && !hasChildren) {
        return null;
      }

      // Read current activity interaction properties
      const actData = !hasChildren ? getActivityData(node.code) : null;

      return (
        <div key={node.id} className="flex flex-col" style={{ marginLeft: `${depth * 14}px` }}>
          <div 
            className={`flex items-center justify-between py-1.5 px-2.5 rounded-lg my-0.5 transition-all group cursor-pointer
              ${isSelected ? 'bg-slate-700/80 border-l-4 border-l-[#3b82f6] text-white font-semibold' : 'hover:bg-slate-800/40 text-slate-300'}
            `}
            onClick={() => handleSelectNode(node.code)}
          >
            <div className="flex items-center gap-2 shrink-0 overflow-hidden pr-2">
              {hasChildren ? (
                <button 
                  onClick={(e) => {
                    e.stopPropagation(); // prevent selecting parent folder as target
                    toggleNode(node.id);
                  }}
                  className="p-1 hover:bg-slate-700 rounded text-gray-400 hover:text-white"
                >
                  {isExpanded ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
                </button>
              ) : (
                <span className="w-5" />
              )}

              <span className="font-mono text-[11px] bg-slate-800 text-gray-400 px-1.5 py-0.5 rounded font-semibold shrink-0">
                {node.code}
              </span>

              {hasChildren ? (
                <Folder className="w-4 h-4 text-[#f59e0b] shrink-0" />
              ) : (
                <span className="w-2 h-2 rounded-full bg-slate-600 shrink-0" />
              )}

              <span 
                className={`text-xs font-medium ${dictEntry ? 'underline decoration-[#3b82f6]/40 hover:text-white hover:decoration-[#3b82f6]' : ''}`}
              >
                {node.name}
              </span>

              {node.isCritical && (
                <div className="flex items-center gap-0.5 text-[9px] font-bold text-[#ef4444] bg-[#ef4444]/15 px-1.5 py-0.2 rounded shrink-0 leading-3">
                  <Flame className="w-2.5 h-2.5 fill-current animate-pulse" />
                  CRÍTICO
                </div>
              )}
            </div>

            <div className="flex items-center gap-4 text-[10px] text-gray-500 shrink-0 select-none group-hover:text-gray-300">
              {node.responsable && (
                <span className="hidden sm:inline-flex items-center gap-1">
                  <User className="w-3 h-3 text-slate-500" />
                  {node.responsable}
                </span>
              )}
              {node.duration && (
                <span className="inline-flex items-center gap-1 font-mono">
                  <Clock className="w-3 h-3 text-slate-500" />
                  {node.duration}
                </span>
              )}
              {dictEntry && (
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSelectNode(node.code);
                  }}
                  className="px-1.5 py-0.5 rounded bg-[#3b82f6]/10 text-[#3b82f6] border border-[#3b82f6]/20 text-[9px] font-bold hover:bg-[#3b82f6]/20"
                >
                  VER TAREAS
                </button>
              )}
            </div>
          </div>

          {/* Interactive Checklist Expansion directly inline under the selected leaf activity node */}
          {isSelected && !hasChildren && actData && (
            <div 
              className="mt-1 mb-2.5 ml-8 p-3.5 bg-[#111c30] border border-blue-900/45 rounded-lg text-xs flex flex-col gap-2.5 shadow-md animate-fade-in text-slate-300"
              onClick={(e) => e.stopPropagation()} // retain focus inside card
            >
              <div className="flex items-center justify-between border-b border-slate-700/50 pb-2">
                <span className="font-bold text-slate-200 flex items-center gap-1.5">
                  <CheckSquare className="w-4 h-4 text-[#3b82f6]" />
                  Tareas de Control Operativo
                </span>
                <span className="text-[10px] font-mono text-gray-400 bg-slate-800 px-2 py-0.5 rounded">
                  {actData.levelName}
                </span>
              </div>

              {/* Checklist interactive check-boxes */}
              <div className="flex flex-col gap-2 bg-[#090e1a]/80 p-2.5 rounded border border-slate-800/80 max-h-48 overflow-y-auto">
                {actData.checklist.length === 0 ? (
                  <span className="text-gray-500 italic">No hay sub-tareas configuradas para este elemento</span>
                ) : (
                  actData.checklist.map((item, chkIdx) => (
                    <label 
                      key={chkIdx} 
                      className="flex items-start gap-2.5 cursor-pointer hover:text-white transition select-none py-0.5"
                    >
                      <input 
                        type="checkbox"
                        checked={item.done}
                        onChange={() => handleToggleChecklist(node.code, chkIdx)}
                        className="mt-0.5 rounded border-slate-700 bg-slate-900 text-[#3b82f6] focus:ring-0 cursor-pointer w-3.5 h-3.5"
                      />
                      <span className={`${item.done ? 'line-through text-slate-500' : 'text-slate-200 font-medium font-sans text-xs'}`}>
                        {item.label}
                      </span>
                    </label>
                  ))
                )}
              </div>

              {/* Status and Progress HUD */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2 border-t border-slate-700/40">
                <div className="flex items-center gap-2">
                  <span className="text-gray-400 text-[10px] font-mono uppercase font-bold text-[9px] tracking-wider">ESTADO:</span>
                  <select
                    value={actData.status}
                    onChange={(e) => handleStatusChange(node.code, e.target.value as any)}
                    className="bg-[#090e1a] text-slate-200 border border-slate-800 text-[11px] rounded px-2.5 py-1 font-semibold focus:outline-none focus:border-[#3b82f6] outline-none cursor-pointer"
                  >
                    <option value="pending">Pendiente</option>
                    <option value="in_progress">En Curso</option>
                    <option value="qa_qc">Listo p/ QA (Línea Base)</option>
                    <option value="completed">Terminado (OK)</option>
                    <option value="blocked">Detenido (Bloqueo)</option>
                  </select>
                </div>

                <div className="flex items-center gap-2 font-mono text-[11px] font-semibold text-gray-300">
                  <span>Avance:</span>
                  <span className="text-blue-400 font-bold">{actData.progress}%</span>
                  <div className="w-20 h-2 bg-slate-900 rounded-full overflow-hidden border border-slate-800 outline-none">
                    <div 
                      className={`h-full transition-all duration-300 ${actData.status === 'completed' ? 'bg-[#10b981]' : actData.status === 'blocked' ? 'bg-[#ef4444]' : 'bg-[#3b82f6]'}`} 
                      style={{ width: `${actData.progress}%` }} 
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {hasChildren && isExpanded && (
            <div className="border-l border-slate-800 ml-3.5 pl-1.5 flex flex-col animate-fade-in">
              {renderTree(node.children || [], depth + 1)}
            </div>
          )}
        </div>
      );
    });
  };

  // Get active selected node interactive statistics
  const activeTaskStats = selectedEntry ? getActivityData(selectedEntry.code) : null;

  return (
    <div className="flex flex-col gap-3.5 w-full" id="edt-tab-container">
      
      {/* View Switcher bar */}
      <div className="bg-[#090e1a]/85 border border-[#1e293b] p-1.5 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 w-full">
        <div className="flex items-center gap-2 pl-2">
          <BookOpen className="text-[#3b82f6] w-4.5 h-4.5" />
          <span className="text-xs font-semibold text-slate-200">Plataforma de Control Integrado de Tareas (EDT / WBS)</span>
        </div>
        <div className="flex bg-[#111827] border border-[#1e293b] rounded-lg p-0.5 self-end sm:self-auto shrink-0">
          <button
            onClick={() => setEdtViewMode('network')}
            className={`flex items-center gap-1.5 p-1.5 px-3.5 text-xs font-bold rounded-md transition-all outline-none
              ${edtViewMode === 'network' 
                ? 'bg-gradient-to-r from-blue-600 to-[#3b82f6] text-white shadow' 
                : 'text-gray-400 hover:text-white'
              }
            `}
          >
            <Network className="w-3.5 h-3.5" />
            Red Gráfica Interactiva
          </button>
          <button
            onClick={() => setEdtViewMode('list')}
            className={`flex items-center gap-1.5 p-1.5 px-3.5 text-xs font-bold rounded-md transition-all outline-none
              ${edtViewMode === 'list' 
                ? 'bg-gradient-to-r from-blue-600 to-[#3b82f6] text-white shadow' 
                : 'text-gray-400 hover:text-white'
              }
            `}
          >
            <List className="w-3.5 h-3.5" />
            Lista Estructural
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="edt-tab-view">
        {/* Interactive WBS Tree Outline Column */}
        {edtViewMode === 'network' ? (
          <div className="lg:col-span-7 flex flex-col gap-4">
            <WBSNetworkDiagram 
              onSelectNodeCode={(code) => handleSelectNode(code)}
              selectedNodeCode={selectedEntry?.code || null}
              selectedFloor={selectedLevel}
              onSelectFloor={onSelectLevel}
              floors={floors}
              onToggleChecklist={handleToggleChecklist}
              onStatusChange={handleStatusChange}
              projectWideChecklists={projectWideChecklists}
              projectWideStatus={projectWideStatus}
            />
          </div>
        ) : (
          <div className="lg:col-span-7 bg-[#0d1527] border border-[#1e293b] rounded-xl p-5 flex flex-col gap-4">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 border-b border-[#1e293b] pb-3">
              <div className="flex items-center gap-2">
                <Compass className="text-[#3b82f6] w-5 h-5" />
                <h3 className="font-semibold text-white tracking-tight text-sm">Árbol Estructural (EDT / WBS Activo)</h3>
              </div>
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 w-3.5 h-3.5 text-gray-400" />
                <input 
                  type="text"
                  placeholder="Buscar código o tarea..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-8 pr-3 py-1.5 bg-[#111827] border border-slate-800 rounded-lg text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#3b82f6] w-48"
                />
              </div>
            </div>

            <p className="text-[11px] text-slate-400 leading-relaxed bg-slate-800/20 p-2.5 rounded border border-slate-800">
              💡 <strong>Navegación Interactiva Avanzada:</strong> Expande las fases principales y haz clic en cualquier actividad para expandir su <strong>Checklist del Ciclo Sismorresistente</strong>. Al marcar tareas o cambiar estados, el Gemelo Digital se actualizará automáticamente.
            </p>

            {/* Dynamic Tree Drawing Container */}
            <div className="overflow-y-auto max-h-[460px] pr-2 scrollbar-thin flex flex-col gap-1 select-none">
              {renderTree(customNodes)}
            </div>

            {/* Addition of Customized Task */}
            <form onSubmit={handleAddCustomActivity} className="border-t border-[#1e293b] pt-4 mt-2 flex flex-col gap-2.5">
              <span className="text-xs font-semibold text-white flex items-center gap-1">
                <Plus className="w-3.5 h-3.5 text-[#10b981]" />
                Adicionar Actividad al EDT Maestro
              </span>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-2">
                <div className="md:col-span-4">
                  <select 
                    value={selectedParentId}
                    onChange={(e) => setSelectedParentId(e.target.value)}
                    className="w-full bg-[#111827] border border-slate-800 text-slate-200 text-xs rounded-lg p-2 focus:outline-none focus:border-[#3b82f6] cursor-pointer"
                  >
                    <option value="A">Cap 1. Preliminares</option>
                    <option value="B">Cap 2. Subestructura</option>
                    <option value="D">Cap 4. Redes MEP</option>
                    <option value="E">Cap 5. Acabados</option>
                    <option value="F">Cap 6. Cierres</option>
                  </select>
                </div>
                <div className="md:col-span-6">
                  <input 
                    type="text"
                    placeholder="Nombre de la nueva tarea de obra..."
                    value={newActName}
                    onChange={(e) => setNewActName(e.target.value)}
                    className="w-full bg-[#111827] border border-slate-800 text-xs rounded-lg p-2 text-white placeholder-gray-500 focus:outline-none focus:border-[#3b82f6]"
                  />
                </div>
                <button 
                  type="submit"
                  className="md:col-span-2 bg-[#10b981] hover:bg-[#10b981]/90 text-white font-semibold text-xs py-2 px-3 rounded-lg transition-colors flex items-center justify-center gap-1"
                >
                  Agregar
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Dictionary Card Inspector Column */}
        <div className="lg:col-span-5 flex flex-col gap-4" id="dictionary-inspector">
          {selectedEntry ? (
            <div className="bg-[#0f172a] border border-[#1e293b] rounded-xl p-5 flex flex-col gap-4" id="dictionary-entry-card">
              <div className="flex justify-between items-start border-b border-slate-800 pb-3" id="dict-header">
                <div className="flex flex-col">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono bg-[#3b82f6]/10 text-[#3b82f6] border border-[#3b82f6]/20 font-bold px-2 py-0.5 rounded">
                      Código {selectedEntry.code}
                    </span>
                    {selectedEntry.holdPoint && (
                      <span className="text-[9px] font-bold bg-[#ef4444]/10 text-[#ef4444] border border-[#ef4444]/20 px-1.5 py-0.5 rounded flex items-center gap-0.5 animate-pulse">
                        <Flame className="w-2.5 h-2.5 fill-current" />
                        Hold Point
                      </span>
                    )}
                  </div>
                  <h4 className="font-bold text-white text-base mt-2 tracking-tight leading-tight">{selectedEntry.name}</h4>
                </div>
                <BookOpen className="text-[#3b82f6] w-6 h-6 shrink-0 mt-1" />
              </div>

              <div className="flex flex-col gap-3.5 overflow-y-auto max-h-[510px] pr-2 scrollbar-thin text-xs" id="dict-content">
                
                {/* INTERACTIVE TRACKING PANEL INSIDE THE CARD */}
                {activeTaskStats && (
                  <div className="bg-[#1e293b]/70 border border-blue-900/40 p-3.5 rounded-xl flex flex-col gap-2.5">
                    <div className="flex items-center justify-between border-b border-slate-700/60 pb-1.5">
                      <span className="font-bold text-white text-[11px] flex items-center gap-1.5">
                        <CheckSquare className="w-3.5 h-3.5 text-[#3b82f6]" />
                        Tareas e Interacción en Vivo
                      </span>
                      <span className="text-[9px] font-mono text-gray-400 bg-slate-900 px-2 py-0.5 rounded">
                        {activeTaskStats.levelName}
                      </span>
                    </div>

                    <div className="flex flex-col gap-2 bg-[#090e1a]/70 p-2.5 rounded border border-slate-800">
                      {activeTaskStats.checklist.length === 0 ? (
                        <span className="text-gray-500 italic text-[10px]">No hay sub-tareas configuradas</span>
                      ) : (
                        activeTaskStats.checklist.map((item, chkIdx) => (
                          <label 
                            key={`dict-chk-${chkIdx}`} 
                            className="flex items-start gap-2.5 cursor-pointer hover:text-white transition select-none"
                          >
                            <input 
                              type="checkbox"
                              checked={item.done}
                              onChange={() => handleToggleChecklist(selectedEntry.code, chkIdx)}
                              className="mt-0.5 rounded border-slate-700 bg-slate-900 text-[#3b82f6] focus:ring-0 cursor-pointer w-3.5 h-3.5"
                            />
                            <span className={`${item.done ? 'line-through text-slate-500' : 'text-slate-200'}`}>
                              {item.label}
                            </span>
                          </label>
                        ))
                      )}
                    </div>

                    <div className="flex justify-between items-center gap-2 pt-1">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] uppercase text-gray-400 font-bold font-mono">Estado:</span>
                        <select
                          value={activeTaskStats.status}
                          onChange={(e) => handleStatusChange(selectedEntry.code, e.target.value as any)}
                          className="bg-[#090e1a] text-slate-200 border border-slate-800 text-[10.5px] rounded px-2 py-0.5 font-bold focus:outline-none"
                        >
                          <option value="pending">Pendiente</option>
                          <option value="in_progress">En Curso</option>
                          <option value="qa_qc">Listo p/ QA</option>
                          <option value="completed">Terminado</option>
                          <option value="blocked">Detenido</option>
                        </select>
                      </div>

                      <div className="flex items-center gap-2 font-mono text-[10.5px] font-bold">
                        <span>Progreso:</span>
                        <span className="text-blue-400">{activeTaskStats.progress}%</span>
                        <div className="w-16 h-1.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                          <div 
                            className={`h-full ${activeTaskStats.status === 'completed' ? 'bg-[#10b981]' : activeTaskStats.status === 'blocked' ? 'bg-[#ef4444]' : 'bg-[#3b82f6]'}`} 
                            style={{ width: `${activeTaskStats.progress}%` }} 
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Description */}
                <div className="flex flex-col gap-1">
                  <span className="text-gray-400 font-semibold text-[10px] uppercase tracking-wider">Descripción del Proceso</span>
                  <p className="text-slate-300 leading-relaxed bg-slate-800/10 p-2 rounded border border-slate-800/45">{selectedEntry.description}</p>
                </div>

                {/* Responsable */}
                <div className="grid grid-cols-2 gap-3 bg-[#111827] p-2.5 rounded border border-slate-800/60 text-[10.5px]">
                  <div>
                    <span className="text-gray-400 block font-semibold text-[9px] uppercase">Líder del Control</span>
                    <span className="text-white font-medium">{selectedEntry.responsable}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block font-semibold text-[9px] uppercase">Norma Técnica Base</span>
                    <span className="text-white font-medium">{selectedEntry.normative}</span>
                  </div>
                </div>

                {/* Scope */}
                <div className="flex flex-col gap-1.5">
                  <span className="text-gray-400 font-semibold text-[10px] uppercase tracking-wider">Alcance Técnico Especificado</span>
                  <ul className="flex flex-col gap-1 pl-2">
                    {selectedEntry.scope.map((s, idx) => (
                      <li key={idx} className="text-slate-300 leading-relaxed flex items-start gap-1.5">
                        <span className="text-[#3b82f6] font-bold mt-0.5 shrink-0">▪</span>
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Resources (Grid) */}
                <div className="grid grid-cols-2 gap-3 border-t border-slate-800 pt-3">
                  <div className="flex flex-col gap-1">
                    <span className="text-[#10b981] font-semibold text-[10px] uppercase tracking-wider">Mano de Obra</span>
                    <div className="flex flex-col gap-0.5 pl-1.5 border-l border-[#10b981]/30">
                      {selectedEntry.labor.map((l, idx) => (
                        <span key={idx} className="text-slate-300 text-[11px]">- {l}</span>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-[#f59e0b] font-semibold text-[10px] uppercase tracking-wider">Maquinaria y Equipamiento</span>
                    <div className="flex flex-col gap-0.5 pl-1.5 border-l border-[#f59e0b]/30">
                      {selectedEntry.equipment.map((e, idx) => (
                        <span key={idx} className="text-slate-300 text-[11px]">- {e}</span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Materials */}
                <div className="flex flex-col gap-1 border-t border-slate-800 pt-3">
                  <span className="text-gray-400 font-semibold text-[10px] uppercase tracking-wider">Materiales Específicos</span>
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    {selectedEntry.materials.map((m, idx) => (
                      <span key={idx} className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded border border-slate-700">
                        {m}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Quality Inspections and Hold Points */}
                {selectedEntry.holdPoint && (
                  <div className="bg-[#ef4444]/10 border border-[#ef4444]/30 rounded-lg p-3 text-[11px]">
                    <span className="font-bold text-[#ef4444] block mb-1">PUNTO DE PARADA OBLIGATORIO (HOLD POINT)</span>
                    <p className="text-slate-300 leading-tight mb-2">
                      Código de Inspección: <strong>{selectedEntry.holdPoint}</strong>. 
                      No se permite avanzar con la actividad sucesora o autorizar el vaciado sin la firma/firma física del interventor técnico.
                    </p>
                    <div>
                      <span className="text-slate-400 block font-semibold text-[9px] uppercase">Criterio de Liberación</span>
                      <ul className="list-disc pl-4 mt-1 flex flex-col gap-0.5 text-slate-300">
                        {selectedEntry.acceptanceCriteria.slice(0, 2).map((c, i) => (
                          <li key={i}>{c}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {/* Risks & Mitigations */}
                <div className="bg-amber-500/10 border border-amber-500/20 rounded-lg p-3 text-[11px] flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-[#f59e0b] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-[#f59e0b] block mb-0.5">Riesgos Identificados de Calidad</span>
                    <p className="text-slate-300 leading-tight">
                      {selectedEntry.risks[0] || 'Desplineamientos mecánicos.'} {selectedEntry.restrictions[0] ? `Restricción técnica: ${selectedEntry.restrictions[0]}` : ''}
                    </p>
                  </div>
                </div>

              </div>
            </div>
          ) : (
            <div className="bg-[#0f172a] border border-[#1e293b] rounded-xl p-5 flex flex-col justify-center items-center text-center py-20">
              <BookOpen className="w-12 h-12 text-slate-700 mb-3 animate-pulse" />
              <h4 className="text-sm font-semibold text-slate-400">Selecciona una actividad para ver el Diccionario</h4>
              <p className="text-xs text-slate-500 max-w-xs mt-1">
                Aquellas actividades en el árbol EDT con la etiqueta Diccionario cargada se detallarán aquí con su alcance, materiales, riesgos y más.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
