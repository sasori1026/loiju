/**
 * APPPAL ESTRUCTURAL - TORRE 1 MONTAÑA
 * Visor 3D Estructural Interactivo en Three.js con Silueta Arquitectónica Real Extruida Nivel por Nivel
 * Extracción geométrica de Sin_t_tulo_7d4836d6.png (Ejes 1 al 34 · Frentes 1 a 4)
 * Estética conceptual Rayos X con bordes resaltados e iluminación técnica PBR
 * Vinculación bidireccional completa con cantidades de concreto (m3) y acero (kg)
 */

import React, { useEffect, useRef, useState, useMemo, useCallback } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import {
  Eye,
  Layers,
  RotateCcw,
  Filter,
  Check,
  ChevronDown,
  ChevronUp,
  Building,
  ArrowRight,
  Download
} from 'lucide-react';
import {
  LEVELS_3D_DATA,
  TOWER_OUTER_POLYGON,
  TOWER_SHAFTS_HOLES,
  PILES_COORDINATES,
  FRENTES_3D_CONFIG,
  FRENTE_SECTOR_REGIONS,
  FrenteId,
  SectorBandId,
  Level3DInfo
} from '../data/buildingGeometryData';
import { MASTER_OLED_DATABASE } from '../data/verifiedMasterData';
import { LevelModuleNavModal } from './LevelModuleNavModal';
import { useSharedData } from '../context/SharedDataContext';
import { downloadVisor3DHtml } from '../services/portableHtmlExporter';

interface Building3DViewerProps {
  selectedLevelId?: string | null;
  onSelectLevel?: (levelId: string) => void;
  onFilterTableToLevel?: (levelId: string) => void;
  onSyncWithEdtNode?: (nodeCode: string) => void;
  height?: string | number;
  isCompact?: boolean;
  levelProgressMap?: Record<string, 'completed' | 'in_progress' | 'pending'>;
  ignorePause?: boolean;
}

interface RegionMaterialEntry {
  levelId: string;
  frente: FrenteId;
  sector: SectorBandId;
  slabMat: THREE.MeshPhysicalMaterial;
  wallMat?: THREE.MeshPhysicalMaterial;
  edgeMat?: THREE.LineBasicMaterial;
  edgeLine?: THREE.LineSegments;
}

interface SubElementMaterialEntry {
  frente: FrenteId;
  mat: THREE.MeshStandardMaterial;
  rebarMat?: THREE.MeshBasicMaterial;
}

export const Building3DViewer: React.FC<Building3DViewerProps> = ({
  selectedLevelId,
  onSelectLevel,
  onFilterTableToLevel,
  onSyncWithEdtNode,
  height = '100%',
  isCompact = false,
  levelProgressMap,
  ignorePause = false
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Contexto compartido para navegación, descanso de GPU y sync maestro
  const { navigateToModuleWithLevel, is3DRenderingPaused, masterSyncResult } = useSharedData();

  // Estados interactivos
  const [activeLevel, setActiveLevel] = useState<string>(selectedLevelId || 'P-02');
  const [hoveredLevel, setHoveredLevel] = useState<string | null>(null);
  const [tooltipPos, setTooltipPos] = useState<{ x: number; y: number } | null>(null);
  const [explodedOffset, setExplodedOffset] = useState<number>(0);
  const [isolatedLevel, setIsolatedLevel] = useState<string | null>(null);
  const [showSubstructure, setShowSubstructure] = useState<boolean>(true);
  const [showEdges, setShowEdges] = useState<boolean>(true);
  const [wireframeMode, setWireframeMode] = useState<boolean>(false);
  const [colorMode, setColorMode] = useState<'frentes' | 'xray'>('frentes');
  const [activeFront, setActiveFront] = useState<'todos' | FrenteId>('todos');
  const [hudCollapsed, setHudCollapsed] = useState<boolean>(false);
  const [isRotating, setIsRotating] = useState<boolean>(false);
  const [isNavModalOpen, setIsNavModalOpen] = useState<boolean>(false);
  const [htmlExported, setHtmlExported] = useState<boolean>(false);

  const isPausedRef = useRef(is3DRenderingPaused);
  useEffect(() => {
    isPausedRef.current = is3DRenderingPaused;
  }, [is3DRenderingPaused]);

  const ignorePauseRef = useRef(ignorePause);
  useEffect(() => {
    ignorePauseRef.current = ignorePause;
  }, [ignorePause]);

  // Sincronizar selección externa (cuando se selecciona desde tablas o EDT)
  useEffect(() => {
    if (selectedLevelId && selectedLevelId !== activeLevel) {
      setActiveLevel(selectedLevelId);
    }
  }, [selectedLevelId]);

  // Referencias mutables para el renderizador y objetos de Three.js
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const levelGroupsRef = useRef<Map<string, THREE.Group>>(new Map());
  const regionEntriesRef = useRef<RegionMaterialEntry[]>([]);
  const subElementEntriesRef = useRef<SubElementMaterialEntry[]>([]);
  const raycastMeshesRef = useRef<THREE.Mesh[]>([]);
  const animationFrameIdRef = useRef<number | null>(null);
  const targetLookAtRef = useRef<THREE.Vector3 | null>(null);

  const activeFrontData = useMemo(() => {
    if (activeFront === 'todos') return null;
    const cfg = FRENTES_3D_CONFIG.find((f) => f.id === activeFront);
    const metrics = MASTER_OLED_DATABASE.frentesTrabajo.find((f) => f.frente === activeFront);
    const muros = MASTER_OLED_DATABASE.nomenclaturaMuros.filter((m) => m.frente === activeFront);
    return cfg ? { cfg, metrics, muros } : null;
  }, [activeFront]);

  const handleExport3DHtml = () => {
    downloadVisor3DHtml({ masterSyncResult });
    setHtmlExported(true);
    setTimeout(() => setHtmlExported(false), 2600);
  };

  // Datos del nivel actualmente seleccionado
  const currentLevelData = useMemo<Level3DInfo | undefined>(() => {
    return LEVELS_3D_DATA.find(lvl => lvl.id === activeLevel) || LEVELS_3D_DATA[2]; // P-02 por defecto
  }, [activeLevel]);

  // Datos del nivel hovered
  const hoveredLevelData = useMemo<Level3DInfo | undefined>(() => {
    if (!hoveredLevel) return undefined;
    return LEVELS_3D_DATA.find(lvl => lvl.id === hoveredLevel);
  }, [hoveredLevel]);

  // Handler de selección de nivel
  const handleLevelClick = useCallback((levelId: string) => {
    setActiveLevel(levelId);
    if (onSelectLevel) {
      onSelectLevel(levelId);
    }
    // Animar cámara hacia el nivel seleccionado
    const group = levelGroupsRef.current.get(levelId);
    if (group && controlsRef.current && cameraRef.current) {
      const box = new THREE.Box3().setFromObject(group);
      const center = box.getCenter(new THREE.Vector3());
      targetLookAtRef.current = new THREE.Vector3(center.x * 0.4, center.y, center.z * 0.4);
    }
  }, [onSelectLevel]);

  // INICIALIZACIÓN DE LA ESCENA THREE.JS
  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    // 1. Detección de WebGL de software vs hardware
    const isSoftwareGl = (() => {
      const probeCanvas = document.createElement('canvas');
      const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
      if (!gl) return true;
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
      const gpu = String(gl.getParameter(param));
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    })();

    // 2. Creación del Renderer
    const width = mount.clientWidth || 800;
    const heightPx = mount.clientHeight || 550;

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
      alpha: true
    });
    renderer.setSize(width, heightPx);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    mount.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // 3. Creación de la Escena
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x020617); // Slate-950 ultra oscuro
    scene.fog = new THREE.FogExp2(0x020617, 0.008);
    sceneRef.current = scene;

    // 4. Entorno de reflexión de estudio con RoomEnvironment
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    pmremGenerator.compileEquirectangularShader();
    const studioEnv = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = studioEnv;
    pmremGenerator.dispose();

    // 5. Cámara Perspectiva
    const camera = new THREE.PerspectiveCamera(42, width / heightPx, 0.5, 1000);
    // Posición inicial panorámica mostrando la longitud total del edificio
    camera.position.set(45, 38, 55);
    cameraRef.current = camera;

    // 6. OrbitControls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.maxPolarAngle = Math.PI / 2 + 0.08; // Permitir ligera vista inferior
    controls.minDistance = 10;
    controls.maxDistance = 220;
    controls.target.set(0, 18, 0); // Centro de la torre
    controlsRef.current = controls;

    // 7. Iluminación de 3 Puntos de Estudio
    // Luz Clave (Key Light) cálida estructural
    const keyLight = new THREE.DirectionalLight(0xfff7ed, 2.2);
    keyLight.position.set(50, 80, 45);
    keyLight.castShadow = !isSoftwareGl;
    if (keyLight.castShadow) {
      keyLight.shadow.mapSize.width = 1024;
      keyLight.shadow.mapSize.height = 1024;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
      const d = 40;
      keyLight.shadow.camera.left = -d;
      keyLight.shadow.camera.right = d;
      keyLight.shadow.camera.top = d;
      keyLight.shadow.camera.bottom = -d;
    }
    scene.add(keyLight);

    // Luz de Relleno (Fill Light) fría cian técnica
    const hemiLight = new THREE.HemisphereLight(0x38bdf8, 0x0f172a, 1.4);
    hemiLight.position.set(0, 50, 0);
    scene.add(hemiLight);

    // Luz de Contorno (Rim Light) azul esmeralda desde atrás
    const rimLight = new THREE.DirectionalLight(0x06b6d4, 1.6);
    rimLight.position.set(-50, 30, -45);
    scene.add(rimLight);

    // Luz tenue inferior para destacar cimentación y pilas
    const underLight = new THREE.DirectionalLight(0x0284c7, 0.8);
    underLight.position.set(0, -30, 0);
    scene.add(underLight);

    // 8. Suelo con rejilla de coordenadas estructurales
    const gridHelper = new THREE.GridHelper(100, 50, 0x0284c7, 0x1e293b);
    gridHelper.position.y = -4.51;
    scene.add(gridHelper);

    // Sombra de contacto suave bajo el edificio
    const shadowGeo = new THREE.PlaneGeometry(80, 30);
    const shadowMat = new THREE.MeshBasicMaterial({
      color: 0x000000,
      transparent: true,
      opacity: 0.5,
      depthWrite: false
    });
    const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
    shadowMesh.rotation.x = -Math.PI / 2;
    shadowMesh.position.y = -4.5;
    scene.add(shadowMesh);

    // 9. CONSTRUCCIÓN DE GEOMETRÍAS EXTRUIDAS POR FRENTE (F1-F4) Y SECTOR (NORTE, CORREDOR, SUR)
    const disposableGeometries: THREE.BufferGeometry[] = [];
    const disposableMaterials: THREE.Material[] = [];

    const fullTowerShape = new THREE.Shape();
    TOWER_OUTER_POLYGON.forEach((pt, index) => {
      if (index === 0) fullTowerShape.moveTo(pt.x, pt.y);
      else fullTowerShape.lineTo(pt.x, pt.y);
    });
    fullTowerShape.closePath();
    TOWER_SHAFTS_HOLES.forEach((shaftPoints) => {
      const holePath = new THREE.Path();
      shaftPoints.forEach((pt, idx) => {
        if (idx === 0) holePath.moveTo(pt.x, pt.y);
        else holePath.lineTo(pt.x, pt.y);
      });
      holePath.closePath();
      fullTowerShape.holes.push(holePath);
    });

    const slabExtrudeSettings: THREE.ExtrudeGeometryOptions = {
      depth: 0.25,
      bevelEnabled: true,
      bevelSegments: 2,
      steps: 1,
      bevelSize: 0.04,
      bevelThickness: 0.04
    };
    const wallExtrudeSettings: THREE.ExtrudeGeometryOptions = {
      depth: 2.2,
      bevelEnabled: false,
      steps: 1
    };

    const proxySlabGeometry = new THREE.ExtrudeGeometry(fullTowerShape, slabExtrudeSettings);
    proxySlabGeometry.rotateX(-Math.PI / 2);
    disposableGeometries.push(proxySlabGeometry);

    const regionGeometries = FRENTE_SECTOR_REGIONS.map((region) => {
      const shape = new THREE.Shape();
      region.outer.forEach((pt, idx) => {
        if (idx === 0) shape.moveTo(pt.x, pt.y);
        else shape.lineTo(pt.x, pt.y);
      });
      shape.closePath();

      region.holes.forEach((holePts) => {
        const holePath = new THREE.Path();
        holePts.forEach((pt, idx) => {
          if (idx === 0) holePath.moveTo(pt.x, pt.y);
          else holePath.lineTo(pt.x, pt.y);
        });
        holePath.closePath();
        shape.holes.push(holePath);
      });

      const slabGeo = new THREE.ExtrudeGeometry(shape, slabExtrudeSettings);
      slabGeo.rotateX(-Math.PI / 2);
      const wallGeo = new THREE.ExtrudeGeometry(shape, wallExtrudeSettings);
      wallGeo.rotateX(-Math.PI / 2);
      const edgesGeo = new THREE.EdgesGeometry(slabGeo, 24);
      disposableGeometries.push(slabGeo, wallGeo, edgesGeo);

      return { region, slabGeo, wallGeo, edgesGeo };
    });

    // Limpiar mapas de referencias
    levelGroupsRef.current.clear();
    regionEntriesRef.current = [];
    subElementEntriesRef.current = [];
    raycastMeshesRef.current = [];

    // 10. GENERACIÓN DE CADA NIVEL (0 a 20)
    LEVELS_3D_DATA.forEach((levelData) => {
      const levelGroup = new THREE.Group();
      levelGroup.name = `Group_${levelData.id}`;
      levelGroup.userData = { levelId: levelData.id, levelData };

      const isSub = levelData.nivelNumero === 0;
      const isRoof = levelData.nivelNumero === 20;

      if (isSub) {
        // --- SUBESTRUCTURA (40 Pilas Profundas a 22m + Vigas VF segmentadas por Frente) ---
        const subGroup = new THREE.Group();

        // 1. Losa/Cabezales segmentados por Frente y Sector
        regionGeometries.forEach(({ region, slabGeo, edgesGeo }) => {
          const slabMat = new THREE.MeshPhysicalMaterial({
            color: region.colorHex,
            roughness: 0.28,
            metalness: 0.15,
            transmission: isSoftwareGl ? 0 : 0.45,
            transparent: true,
            opacity: 0.82,
            ior: 1.45,
            reflectivity: 0.4
          });
          disposableMaterials.push(slabMat);
          const subSlab = new THREE.Mesh(slabGeo, slabMat);
          subSlab.castShadow = !isSoftwareGl;
          subSlab.receiveShadow = !isSoftwareGl;
          subGroup.add(subSlab);

          const edgesMat = new THREE.LineBasicMaterial({
            color: region.lightHex,
            transparent: true,
            opacity: 0.85
          });
          disposableMaterials.push(edgesMat);
          const lineSeg = new THREE.LineSegments(edgesGeo, edgesMat);
          lineSeg.position.y = 0.02;
          subGroup.add(lineSeg);

          regionEntriesRef.current.push({
            levelId: levelData.id,
            frente: region.frente,
            sector: region.sector,
            slabMat,
            edgeMat: edgesMat,
            edgeLine: lineSeg
          });
        });

        // 2. Vigas de Amarre VF segmentadas por Frente (F1-F4)
        FRENTES_3D_CONFIG.forEach((fCfg) => {
          const span = Math.max(8, Math.min(30.5, fCfg.xMax) - Math.max(-30.5, fCfg.xMin));
          const cx = (Math.max(-30.5, fCfg.xMin) + Math.min(30.5, fCfg.xMax)) * 0.5;
          const vfGeo = new THREE.BoxGeometry(span, 0.8, 0.6);
          disposableGeometries.push(vfGeo);

          const beamMat = new THREE.MeshStandardMaterial({
            color: fCfg.colorHex,
            roughness: 0.35,
            metalness: 0.2,
            transparent: true,
            opacity: 0.9
          });
          disposableMaterials.push(beamMat);

          [6.0, 0.0, -6.0].forEach((zPos) => {
            const vfMesh = new THREE.Mesh(vfGeo, beamMat);
            vfMesh.position.set(cx, -0.4, zPos);
            subGroup.add(vfMesh);
          });

          subElementEntriesRef.current.push({ frente: fCfg.id, mat: beamMat });
        });

        // 3. 40 Pilas Profundas (Fuste + Campana + Armadura) etiquetadas por Frente
        const pileDepth = 12.0;
        PILES_COORDINATES.forEach((pile) => {
          const fCfg = FRENTES_3D_CONFIG.find((f) => f.id === pile.frente) || FRENTES_3D_CONFIG[0];
          const pileGroup = new THREE.Group();
          pileGroup.position.set(pile.x, -0.8, pile.y);

          const shaftGeo = new THREE.CylinderGeometry(pile.diam * 0.5, pile.diam * 0.5, pileDepth, 14);
          disposableGeometries.push(shaftGeo);
          const shaftMat = new THREE.MeshStandardMaterial({
            color: fCfg.colorHex,
            roughness: 0.38,
            metalness: 0.15,
            transparent: true,
            opacity: 0.82
          });
          disposableMaterials.push(shaftMat);

          const shaftMesh = new THREE.Mesh(shaftGeo, shaftMat);
          shaftMesh.position.y = -pileDepth / 2;
          pileGroup.add(shaftMesh);

          if (pile.bell > 0) {
            const bellGeo = new THREE.CylinderGeometry(pile.diam * 0.5, pile.bell * 0.5, 2.0, 14);
            disposableGeometries.push(bellGeo);
            const bellMesh = new THREE.Mesh(bellGeo, shaftMat);
            bellMesh.position.y = -pileDepth + 1.0;
            pileGroup.add(bellMesh);
          }

          const rebarGeo = new THREE.CylinderGeometry(pile.diam * 0.42, pile.diam * 0.42, pileDepth + 1, 8, 4, true);
          disposableGeometries.push(rebarGeo);
          const rebarMat = new THREE.MeshBasicMaterial({
            color: fCfg.lightHex,
            wireframe: true,
            transparent: true,
            opacity: 0.35
          });
          disposableMaterials.push(rebarMat);
          const rebarMesh = new THREE.Mesh(rebarGeo, rebarMat);
          rebarMesh.position.y = -pileDepth / 2;
          pileGroup.add(rebarMesh);

          subElementEntriesRef.current.push({ frente: pile.frente, mat: shaftMat, rebarMat });
          subGroup.add(pileGroup);
        });

        // Proxy invisible para raycasting de la subestructura completa
        const subProxyGeo = new THREE.BoxGeometry(68, pileDepth + 2, 20);
        const subProxyMat = new THREE.MeshBasicMaterial({ visible: false });
        disposableGeometries.push(subProxyGeo);
        disposableMaterials.push(subProxyMat);
        const subProxy = new THREE.Mesh(subProxyGeo, subProxyMat);
        subProxy.position.set(0, -pileDepth / 2, 0);
        subProxy.userData = { levelId: levelData.id, levelData };
        levelGroup.add(subProxy);
        raycastMeshesRef.current.push(subProxy);

        levelGroup.add(subGroup);
      } else {
        // --- NIVELES 1 A 20 (SUPERESTRUCTURA SEGMENTADA POR FRENTES Y SECTORES) ---
        regionGeometries.forEach(({ region, slabGeo, wallGeo, edgesGeo }) => {
          const slabMat = new THREE.MeshPhysicalMaterial({
            color: region.colorHex,
            roughness: 0.25,
            metalness: 0.15,
            transmission: isSoftwareGl ? 0 : 0.48,
            transparent: true,
            opacity: 0.82,
            ior: 1.45,
            reflectivity: 0.4,
            emissive: new THREE.Color(0x000000),
            emissiveIntensity: 0.0
          });
          disposableMaterials.push(slabMat);

          const slabMesh = new THREE.Mesh(slabGeo, slabMat);
          slabMesh.position.y = 0;
          slabMesh.castShadow = !isSoftwareGl;
          slabMesh.receiveShadow = !isSoftwareGl;
          levelGroup.add(slabMesh);

          let wallMat: THREE.MeshPhysicalMaterial | undefined;
          if (!isRoof) {
            wallMat = new THREE.MeshPhysicalMaterial({
              color: region.colorHex,
              roughness: 0.32,
              metalness: 0.1,
              transmission: isSoftwareGl ? 0 : 0.65,
              transparent: true,
              opacity: 0.42,
              ior: 1.4
            });
            disposableMaterials.push(wallMat);
            const wallMesh = new THREE.Mesh(wallGeo, wallMat);
            wallMesh.position.y = 0.25;
            levelGroup.add(wallMesh);
          }

          const edgeMat = new THREE.LineBasicMaterial({
            color: region.lightHex,
            transparent: true,
            opacity: 0.85
          });
          disposableMaterials.push(edgeMat);
          const lineSegments = new THREE.LineSegments(edgesGeo, edgeMat);
          lineSegments.position.y = 0.02;
          levelGroup.add(lineSegments);

          regionEntriesRef.current.push({
            levelId: levelData.id,
            frente: region.frente,
            sector: region.sector,
            slabMat,
            wallMat,
            edgeMat,
            edgeLine: lineSegments
          });
        });

        // Proxy de Raycasting para selección exacta del piso
        const proxyMat = new THREE.MeshBasicMaterial({ visible: false });
        disposableMaterials.push(proxyMat);
        const proxyMesh = new THREE.Mesh(proxySlabGeometry, proxyMat);
        proxyMesh.userData = { levelId: levelData.id, levelData };
        levelGroup.add(proxyMesh);
        raycastMeshesRef.current.push(proxyMesh);
      }

      // Posicionar en su elevación base Z (en Three.js eje Y)
      levelGroup.position.y = levelData.alturaZ;
      scene.add(levelGroup);
      levelGroupsRef.current.set(levelData.id, levelGroup);
    });

    // 11. DETECCIÓN DE RAYCASTING (HOVER & CLICK)
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    let lastRaycastTime = 0;

    const onPointerMove = (event: MouseEvent) => {
      const now = performance.now();
      if (now - lastRaycastTime < 25) return; // Throttling a ~40fps
      lastRaycastTime = now;

      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(raycastMeshesRef.current, false);

      if (intersects.length > 0) {
        const hit = intersects[0];
        const hitLevelId = hit.object.userData?.levelId as string;
        if (hitLevelId) {
          setHoveredLevel(hitLevelId);
          setTooltipPos({ x: event.clientX - rect.left, y: event.clientY - rect.top });
          renderer.domElement.style.cursor = 'pointer';
          return;
        }
      }
      setHoveredLevel(null);
      setTooltipPos(null);
      renderer.domElement.style.cursor = 'default';
    };

    const onPointerClick = (event: MouseEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(raycastMeshesRef.current, false);

      if (intersects.length > 0) {
        const hit = intersects[0];
        const hitLevelId = hit.object.userData?.levelId as string;
        if (hitLevelId) {
          handleLevelClick(hitLevelId);
          setIsNavModalOpen(true);
        }
      }
    };

    const domElement = renderer.domElement;
    domElement.addEventListener('pointermove', onPointerMove);
    domElement.addEventListener('click', onPointerClick);

    // 12. RESPONSIVE RESIZE OBSERVER
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width: newW, height: newH } = entry.contentRect;
        if (newW > 0 && newH > 0) {
          camera.aspect = newW / newH;
          camera.updateProjectionMatrix();
          renderer.setSize(newW, newH);
        }
      }
    });
    resizeObserver.observe(mount);

    // 13. LOOP DE ANIMACIÓN CON FRAME PACING Y DAMPING
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameIdRef.current = requestAnimationFrame(animate);

      // Descanso de memoria y GPU: si está pausado, no realizar cómputo ni renderizado
      if (isPausedRef.current && !ignorePauseRef.current) {
        return;
      }

      const delta = clock.getDelta();

      // Rotación automática suave opcional
      if (isRotating && controlsRef.current) {
        controlsRef.current.autoRotate = true;
        controlsRef.current.autoRotateSpeed = 1.2;
      } else if (controlsRef.current) {
        controlsRef.current.autoRotate = false;
      }

      // Suavizado de cámara hacia el punto objetivo
      if (targetLookAtRef.current && controlsRef.current) {
        controlsRef.current.target.lerp(targetLookAtRef.current, delta * 3.5);
        if (controlsRef.current.target.distanceTo(targetLookAtRef.current) < 0.1) {
          targetLookAtRef.current = null;
        }
      }

      controls.update();
      renderer.render(scene, camera);
    };

    animate();

    // LIMPIEZA AL DESMONTAR
    return () => {
      if (animationFrameIdRef.current) {
        cancelAnimationFrame(animationFrameIdRef.current);
      }
      resizeObserver.disconnect();
      domElement.removeEventListener('pointermove', onPointerMove);
      domElement.removeEventListener('click', onPointerClick);
      controls.dispose();
      studioEnv.dispose();
      disposableGeometries.forEach((g) => g.dispose());
      disposableMaterials.forEach((m) => m.dispose());
      renderer.dispose();
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, [handleLevelClick, isRotating]);

  // ACTUALIZACIÓN REACTIVA DE MATERIALES (COLORES POR FRENTES / RAYOS X, SELECCIÓN, HOVER, WIREFRAME Y PROGRESO 5D)
  useEffect(() => {
    const regionLookup = new Map<string, typeof FRENTE_SECTOR_REGIONS[number]>();
    FRENTE_SECTOR_REGIONS.forEach((r) => {
      regionLookup.set(`${r.frente}::${r.sector}`, r);
    });

    regionEntriesRef.current.forEach((entry) => {
      const { levelId, frente, sector, slabMat, wallMat, edgeMat, edgeLine } = entry;
      const isSelected = levelId === activeLevel;
      const isHovered = levelId === hoveredLevel;
      const isSub = levelId === 'SUBESTRUCTURA';
      const isRoof = levelId === 'P-20';
      const progressState = levelProgressMap?.[levelId];
      const isFrontMatch = activeFront === 'todos' || activeFront === frente;
      const regionCfg = regionLookup.get(`${frente}::${sector}`);

      slabMat.wireframe = wireframeMode || progressState === 'pending';
      if (wallMat) wallMat.wireframe = wireframeMode || progressState === 'pending';

      if (progressState) {
        if (progressState === 'in_progress') {
          slabMat.color.setHex(0xf59e0b);
          slabMat.emissive.setHex(0xd97706);
          slabMat.emissiveIntensity = 0.75;
          slabMat.opacity = isFrontMatch ? 0.94 : 0.22;
        } else if (progressState === 'completed') {
          slabMat.color.setHex(0x10b981);
          slabMat.emissive.setHex(0x047857);
          slabMat.emissiveIntensity = 0.35;
          slabMat.opacity = isFrontMatch ? 0.85 : 0.2;
        } else {
          slabMat.color.setHex(0x334155);
          slabMat.emissive.setHex(0x000000);
          slabMat.emissiveIntensity = 0.0;
          slabMat.opacity = 0.14;
        }
        if (wallMat) {
          wallMat.color.copy(slabMat.color);
          wallMat.opacity = Math.min(0.45, slabMat.opacity * 0.55);
        }
      } else if (colorMode === 'frentes' && regionCfg) {
        slabMat.color.setHex(regionCfg.colorHex);
        if (isSelected) {
          slabMat.emissive.setHex(regionCfg.colorHex);
          slabMat.emissiveIntensity = isFrontMatch ? 0.42 : 0.08;
          slabMat.opacity = isFrontMatch ? 0.96 : 0.22;
        } else if (isHovered) {
          slabMat.emissive.setHex(regionCfg.lightHex);
          slabMat.emissiveIntensity = isFrontMatch ? 0.32 : 0.06;
          slabMat.opacity = isFrontMatch ? 0.92 : 0.2;
        } else {
          slabMat.emissive.setHex(0x000000);
          slabMat.emissiveIntensity = 0.0;
          slabMat.opacity = isFrontMatch ? (isSub ? 0.84 : 0.78) : 0.14;
        }
        if (wallMat) {
          wallMat.color.setHex(regionCfg.colorHex);
          wallMat.emissive.setHex(isSelected && isFrontMatch ? regionCfg.colorHex : 0x000000);
          wallMat.emissiveIntensity = isSelected && isFrontMatch ? 0.25 : 0;
          wallMat.opacity = isFrontMatch ? (isSelected ? 0.56 : 0.38) : 0.06;
        }
      } else {
        // Modo Rayos X clásico
        if (isSelected) {
          slabMat.color.setHex(0xf59e0b);
          slabMat.emissive.setHex(0xd97706);
          slabMat.emissiveIntensity = 0.82;
          slabMat.opacity = isFrontMatch ? 0.95 : 0.22;
        } else if (isHovered) {
          slabMat.color.setHex(0x10b981);
          slabMat.emissive.setHex(0x059669);
          slabMat.emissiveIntensity = 0.55;
          slabMat.opacity = isFrontMatch ? 0.88 : 0.2;
        } else {
          const baseHex = isSub ? 0x0284c7 : isRoof ? 0x8b5cf6 : 0x0369a1;
          slabMat.color.setHex(baseHex);
          slabMat.emissive.setHex(0x000000);
          slabMat.emissiveIntensity = 0.0;
          slabMat.opacity = isFrontMatch ? (isSub ? 0.75 : 0.6) : 0.14;
        }
        if (wallMat) {
          wallMat.color.copy(slabMat.color);
          wallMat.emissive.setHex(0x000000);
          wallMat.emissiveIntensity = 0;
          wallMat.opacity = isFrontMatch ? 0.38 : 0.06;
        }
      }

      if (edgeLine && edgeMat) {
        edgeLine.visible = showEdges;
        if (progressState === 'in_progress') {
          edgeMat.color.setHex(0xfef08a);
          edgeMat.opacity = isFrontMatch ? 1.0 : 0.22;
        } else if (progressState === 'completed') {
          edgeMat.color.setHex(0x34d399);
          edgeMat.opacity = isFrontMatch ? 0.9 : 0.2;
        } else if (progressState === 'pending') {
          edgeMat.color.setHex(0x475569);
          edgeMat.opacity = 0.22;
        } else if (colorMode === 'frentes' && regionCfg) {
          edgeMat.color.setHex(isSelected ? 0xfef08a : isHovered ? 0xffffff : regionCfg.lightHex);
          edgeMat.opacity = isFrontMatch ? (isSelected ? 1.0 : 0.82) : 0.16;
        } else if (isSelected) {
          edgeMat.color.setHex(0xfef08a);
          edgeMat.opacity = isFrontMatch ? 1.0 : 0.25;
        } else if (isHovered) {
          edgeMat.color.setHex(0x6ee7b7);
          edgeMat.opacity = isFrontMatch ? 0.95 : 0.22;
        } else {
          edgeMat.color.setHex(0x38bdf8);
          edgeMat.opacity = isFrontMatch ? 0.7 : 0.15;
        }
      }
    });

    // Actualizar colores de Pilas Profundas y Vigas VF según Modo y Frente seleccionado
    subElementEntriesRef.current.forEach(({ frente, mat, rebarMat }) => {
      const fCfg = FRENTES_3D_CONFIG.find((f) => f.id === frente) || FRENTES_3D_CONFIG[0];
      const isFrontMatch = activeFront === 'todos' || activeFront === frente;
      if (colorMode === 'frentes') {
        mat.color.setHex(fCfg.colorHex);
        mat.opacity = isFrontMatch ? 0.86 : 0.14;
        if (rebarMat) {
          rebarMat.color.setHex(fCfg.lightHex);
          rebarMat.opacity = isFrontMatch ? 0.4 : 0.08;
        }
      } else {
        mat.color.setHex(0x0369a1);
        mat.opacity = isFrontMatch ? 0.78 : 0.14;
        if (rebarMat) {
          rebarMat.color.setHex(0x38bdf8);
          rebarMat.opacity = isFrontMatch ? 0.35 : 0.08;
        }
      }
    });
  }, [activeLevel, hoveredLevel, wireframeMode, showEdges, levelProgressMap, colorMode, activeFront]);

  // ACTUALIZACIÓN DE VISTA EXPLOSIONADA Y AISLAMIENTO DE NIVEL
  useEffect(() => {
    LEVELS_3D_DATA.forEach((levelData) => {
      const group = levelGroupsRef.current.get(levelData.id);
      if (!group) return;

      // Visibilidad por subestructura o aislamiento
      if (levelData.id === 'SUBESTRUCTURA' && !showSubstructure) {
        group.visible = false;
        return;
      }

      if (isolatedLevel !== null) {
        group.visible = levelData.id === isolatedLevel;
      } else {
        group.visible = true;
      }

      // Separación vertical en modo explosionado
      const baseZ = levelData.alturaZ;
      const idx = levelData.nivelNumero;
      const extraSeparation = idx * (explodedOffset * 1.8);
      group.position.y = baseZ + extraSeparation;
    });
  }, [explodedOffset, isolatedLevel, showSubstructure]);

  // PRESETS DE CÁMARA
  const setCameraPreset = (preset: 'persp' | 'iso' | 'top' | 'front' | 'sub') => {
    if (!cameraRef.current || !controlsRef.current) return;
    const camera = cameraRef.current;
    const controls = controlsRef.current;

    switch (preset) {
      case 'persp':
        camera.position.set(45, 38, 55);
        controls.target.set(0, 18, 0);
        break;
      case 'iso':
        camera.position.set(50, 45, 50);
        controls.target.set(0, 20, 0);
        break;
      case 'top':
        camera.position.set(0, 95, 0.1);
        controls.target.set(0, 0, 0);
        break;
      case 'front':
        camera.position.set(0, 22, 75);
        controls.target.set(0, 22, 0);
        break;
      case 'sub':
        camera.position.set(30, -12, 35);
        controls.target.set(0, -5, 0);
        break;
    }
  };

  return (
    <div 
      id="building-3d-container" 
      ref={containerRef}
      className="relative w-full h-full min-h-[500px] bg-slate-950 overflow-hidden flex flex-col font-sans select-none border border-slate-800 rounded-2xl shadow-2xl"
      style={{ height }}
    >
      {/* 1. HEADER HUD SUPERIOR: IDENTIFICACIÓN, COLORES POR FRENTES Y EXPORTACIÓN HTML */}
      <div className="absolute top-3 left-3 right-3 z-20 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
        {/* Título y selector rápido de Frentes 1-4 */}
        <div className="flex flex-col gap-1.5 pointer-events-auto">
          <div className="flex items-center gap-2.5 bg-slate-900/95 px-3.5 py-2 rounded-xl border border-slate-700/80 shadow-lg">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-cyan-600 to-blue-600 flex items-center justify-center text-white shadow-md">
              <Building className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-black tracking-tight text-white uppercase">
                  Torre 1 Montaña · Visor 3D
                </span>
                <span className="text-[10px] text-cyan-300 font-mono">
                  19 Pisos + Cubierta + 40 Pilas
                </span>
              </div>
              <p className="text-[10px] text-slate-400">
                Ejes 1–34 · Sectores Norte / Corredor / Sur por Frente
              </p>
            </div>
          </div>

          {/* Barra de Leyenda y Filtro por Frentes 1–4 */}
          <div className="flex flex-wrap items-center gap-1 bg-slate-900/95 p-1 rounded-xl border border-slate-700/80 shadow-lg">
            <button
              type="button"
              onClick={() => setActiveFront('todos')}
              className={`px-2 py-1 rounded-lg text-[10.5px] font-semibold transition cursor-pointer whitespace-nowrap ${
                activeFront === 'todos'
                  ? 'bg-cyan-600 text-white'
                  : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              Todos
            </button>
            {FRENTES_3D_CONFIG.map((f) => {
              const selected = activeFront === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setActiveFront(selected ? 'todos' : f.id)}
                  className={`flex items-center gap-1.5 px-2 py-1 rounded-lg text-[10.5px] font-semibold transition cursor-pointer whitespace-nowrap ${
                    selected
                      ? 'bg-slate-800 text-white ring-1 ring-cyan-400'
                      : 'text-slate-300 hover:bg-slate-800'
                  }`}
                  title={`${f.id} (${f.ejes}): ${f.descripcion}`}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-sm shrink-0"
                    style={{ backgroundColor: f.colorCss }}
                  />
                  <span>{f.shortLabel}</span>
                  <span className="text-[10px] text-slate-400 font-mono hidden sm:inline">{f.ejes}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Presets de vista, conmutador Frentes / Rayos X y Descarga HTML 3D */}
        <div className="flex flex-wrap items-center gap-1.5 bg-slate-900/95 p-1.5 rounded-xl border border-slate-700/80 shadow-lg pointer-events-auto text-xs">
          <div className="flex items-center bg-slate-950 p-0.5 rounded-lg border border-slate-800">
            <button
              type="button"
              onClick={() => setColorMode('frentes')}
              className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition cursor-pointer whitespace-nowrap ${
                colorMode === 'frentes'
                  ? 'bg-cyan-600 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
              title="Colorear Frentes 1 a 4 y Sectores Norte / Corredor / Sur"
            >
              Frentes
            </button>
            <button
              type="button"
              onClick={() => setColorMode('xray')}
              className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition cursor-pointer whitespace-nowrap ${
                colorMode === 'xray'
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
              title="Alternar a vista Rayos X monocromática"
            >
              Rayos X
            </button>
          </div>

          <div className="w-[1px] h-4 bg-slate-700 mx-0.5"></div>

          <button
            type="button"
            onClick={() => setCameraPreset('persp')}
            className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-[11px] font-medium transition cursor-pointer"
            title="Vista Perspectiva 3D"
          >
            3D
          </button>
          <button
            type="button"
            onClick={() => setCameraPreset('iso')}
            className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-[11px] font-medium transition cursor-pointer"
            title="Vista Axonométrica Isométrica"
          >
            ISO
          </button>
          <button
            type="button"
            onClick={() => setCameraPreset('top')}
            className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-[11px] font-medium transition cursor-pointer"
            title="Vista Planta Superior"
          >
            Planta
          </button>
          <button
            type="button"
            onClick={() => setCameraPreset('front')}
            className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-[11px] font-medium transition cursor-pointer"
            title="Vista Fachada Longitudinal"
          >
            Fachada
          </button>
          <button
            type="button"
            onClick={() => setCameraPreset('sub')}
            className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-cyan-300 rounded-lg text-[11px] font-medium transition cursor-pointer"
            title="Ver Cimentación y 40 Pilas Profundas"
          >
            Pilas 22m
          </button>

          <button
            type="button"
            onClick={() => setIsRotating(!isRotating)}
            className={`p-1.5 rounded-lg text-xs transition cursor-pointer ${
              isRotating ? 'bg-cyan-600 text-white shadow-md' : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
            }`}
            title="Giro orbital continuo"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>

          <div className="w-[1px] h-4 bg-slate-700 mx-0.5"></div>

          <button
            type="button"
            onClick={handleExport3DHtml}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer whitespace-nowrap ${
              htmlExported
                ? 'bg-emerald-600 text-white'
                : 'bg-emerald-700/90 hover:bg-emerald-600 text-white border border-emerald-400/40'
            }`}
            title="Descargar este Visor 3D en HTML portátil 100% offline con colores por Frentes"
          >
            {htmlExported ? <Check className="w-3.5 h-3.5" /> : <Download className="w-3.5 h-3.5" />}
            <span>{htmlExported ? 'HTML Listo' : 'HTML 3D'}</span>
          </button>
        </div>
      </div>

      {/* 2. LIENZO THREE.JS CONTAINER */}
      <div 
        ref={mountRef} 
        className="w-full flex-1 relative cursor-grab active:cursor-grabbing"
      />

      {/* 3. TOOLTIP FLOTANTE EN HOVER CON RAYCASTING */}
      {hoveredLevel && tooltipPos && hoveredLevelData && (
        <div 
          className="absolute z-30 pointer-events-none bg-slate-900/95 border border-emerald-500/60 p-2.5 rounded-xl shadow-2xl text-xs transform -translate-x-1/2 -translate-y-full mb-3"
          style={{ left: tooltipPos.x, top: tooltipPos.y }}
        >
          <div className="font-bold text-emerald-400 mb-1">
            {hoveredLevelData.nombre}
          </div>
          <div className="grid grid-cols-2 gap-x-3 gap-y-0.5 text-[11px] font-mono text-slate-300">
            <div>Concreto: <span className="text-white font-bold">{hoveredLevelData.concretoTotalNivelM3.toFixed(2)} m³</span></div>
            <div>Acero: <span className="text-cyan-300 font-bold">{hoveredLevelData.aceroTotalNivelKg.toLocaleString('es-CO')} kg</span></div>
            <div>Cuantía: <span className="text-amber-300 font-bold">{hoveredLevelData.cuantiaKgM3.toFixed(2)} kg/m³</span></div>
            <div>Área: <span className="text-purple-300 font-bold">{hoveredLevelData.areaNetaM2.toFixed(1)} m²</span></div>
          </div>
          <div className="text-[10px] text-slate-400 mt-1 italic">
            Clic para aislar y filtrar tablas
          </div>
        </div>
      )}

      {/* 4. TARJETA FLOTANTE DE DETALLES DEL NIVEL Y FRENTE SELECCIONADO */}
      {currentLevelData && (
        <div className="absolute top-24 right-3 z-20 w-80 max-w-[calc(100vw-2rem)] bg-slate-900/95 border border-slate-700/80 rounded-2xl p-3.5 shadow-2xl">
          <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-800">
            <div>
              <span className="text-xs font-black text-white block">
                {currentLevelData.nombre}
              </span>
              <span className="text-[10px] text-slate-400 font-mono">
                Elevación Z: {currentLevelData.alturaZ.toFixed(2)} m · {currentLevelData.fcMPa}
              </span>
            </div>
            <span className="text-[11px] font-mono bg-amber-950/70 text-amber-300 px-2 py-0.5 rounded border border-amber-800/80 font-bold shrink-0">
              {currentLevelData.id}
            </span>
          </div>

          {activeFrontData?.metrics && (
            <div className="mb-2.5 p-2 rounded-xl bg-slate-950/90 border border-slate-800">
              <div className="flex items-center justify-between text-[11px] font-bold text-white mb-1">
                <span className="flex items-center gap-1.5">
                  <span
                    className="w-2.5 h-2.5 rounded-sm"
                    style={{ backgroundColor: activeFrontData.cfg.colorCss }}
                  />
                  <span>{activeFrontData.cfg.id} · {activeFrontData.cfg.ejes}</span>
                </span>
                <span className="font-mono text-emerald-400">{activeFrontData.metrics.areaNetaLosaM2.toFixed(1)} m²</span>
              </div>
              <div className="grid grid-cols-2 gap-1 text-[10px] font-mono text-slate-300">
                <div>Concreto/piso: <strong className="text-white">{activeFrontData.metrics.volumenConcretoPisoM3.toFixed(2)} m³</strong></div>
                <div>Acero/piso: <strong className="text-cyan-300">{activeFrontData.metrics.aceroKgPiso.toLocaleString('es-CO')} kg</strong></div>
                <div>Muros: <strong className="text-white">{activeFrontData.muros.map((m) => m.codigo).join(', ')}</strong></div>
                <div>Mallas losa: <strong className="text-amber-300">{activeFrontData.metrics.panelesMalla} un</strong></div>
              </div>
            </div>
          )}

          {/* Grilla de Métricas Estructurales Exactas */}
          <div className="grid grid-cols-2 gap-2 mb-3">
            {/* Concreto */}
            <div className="bg-slate-950/80 border border-slate-800/80 p-2 rounded-xl">
              <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">
                Concreto Total
              </span>
              <div className="text-base font-black text-emerald-400 font-mono">
                {currentLevelData.concretoTotalNivelM3.toLocaleString('es-CO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                <span className="text-xs font-normal text-slate-400 ml-1">m³</span>
              </div>
              <div className="text-[10px] text-slate-400 font-mono mt-0.5">
                Losa: {currentLevelData.concretoLosaM3.toFixed(1)} | Muros: {currentLevelData.concretoMurosM3.toFixed(1)}
              </div>
            </div>

            {/* Acero */}
            <div className="bg-slate-950/80 border border-slate-800/80 p-2 rounded-xl">
              <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">
                Acero Total
              </span>
              <div className="text-base font-black text-cyan-300 font-mono">
                {currentLevelData.aceroTotalNivelKg.toLocaleString('es-CO')}
                <span className="text-xs font-normal text-slate-400 ml-1">kg</span>
              </div>
              <div className="text-[10px] text-slate-400 font-mono mt-0.5">
                {(currentLevelData.aceroTotalNivelKg / 1000).toFixed(2)} Ton figuradas
              </div>
            </div>

            {/* Área y Buitrones */}
            <div className="bg-slate-950/80 border border-slate-800/80 p-2 rounded-xl">
              <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">
                Área Neta Losa
              </span>
              <div className="text-base font-black text-purple-300 font-mono">
                {currentLevelData.areaNetaM2.toFixed(1)}
                <span className="text-xs font-normal text-slate-400 ml-1">m²</span>
              </div>
              <div className="text-[10px] text-slate-400 font-mono mt-0.5">
                Bruta: {currentLevelData.areaBrutaM2.toFixed(1)} m²
              </div>
            </div>

            {/* Cuantía / Tenor */}
            <div className="bg-slate-950/80 border border-slate-800/80 p-2 rounded-xl">
              <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">
                Cuantía Nivel
              </span>
              <div className="text-base font-black text-amber-300 font-mono">
                {currentLevelData.cuantiaKgM3.toFixed(2)}
                <span className="text-xs font-normal text-slate-400 ml-1">kg/m³</span>
              </div>
              <div className="text-[10px] text-slate-400 font-mono mt-0.5">
                {currentLevelData.cuantiaKgM2.toFixed(2)} kg/m²
              </div>
            </div>
          </div>

          {/* Muros y elementos clave del nivel */}
          <div className="text-[11px] text-slate-300 bg-slate-950/60 p-2 rounded-xl border border-slate-800 mb-2.5">
            <span className="text-[10px] font-bold text-cyan-400 block mb-0.5">Elementos Constructivos:</span>
            <div className="flex flex-wrap gap-1 text-[10px] font-mono">
              {currentLevelData.murosPrincipales.map((muro, i) => (
                <span key={i} className="bg-slate-800 text-slate-300 px-1.5 py-0.5 rounded">
                  {muro}
                </span>
              ))}
            </div>
            <p className="text-[10px] text-slate-400 mt-1.5 leading-snug">
              {currentLevelData.detallesTecnicos}
            </p>
          </div>

          {/* Acciones de vinculación bidireccional */}
          <div className="flex items-center gap-2">
            {onFilterTableToLevel && (
              <button
                onClick={() => onFilterTableToLevel(currentLevelData.id)}
                className="flex-1 flex items-center justify-center gap-1.5 px-2.5 py-1.5 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white rounded-lg text-xs font-semibold shadow-md transition cursor-pointer"
              >
                <Filter className="w-3.5 h-3.5" />
                <span>Filtrar Tablas</span>
              </button>
            )}

            {onSyncWithEdtNode && (
              <button
                onClick={() => onSyncWithEdtNode(currentLevelData.edtNodeCode)}
                className="flex items-center gap-1 px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg text-xs font-medium transition cursor-pointer"
                title={`Sincronizar con paquete EDT ${currentLevelData.edtNodeCode}`}
              >
                <Layers className="w-3.5 h-3.5 text-cyan-400" />
                <span>EDT {currentLevelData.edtNodeCode}</span>
              </button>
            )}

            <button
              onClick={() => setIsolatedLevel(isolatedLevel === currentLevelData.id ? null : currentLevelData.id)}
              className={`p-1.5 rounded-lg border transition cursor-pointer ${
                isolatedLevel === currentLevelData.id
                  ? 'bg-amber-600 border-amber-500 text-white shadow-md'
                  : 'bg-slate-800 border-slate-700 hover:bg-slate-700 text-slate-300'
              }`}
              title={isolatedLevel === currentLevelData.id ? "Mostrar todos los pisos" : "Aislar este nivel"}
            >
              <Eye className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Botón Principal: Transferir Nivel a Módulo & Descansar Memoria */}
          <button
            onClick={() => setIsNavModalOpen(true)}
            className="w-full mt-2.5 flex items-center justify-center gap-2 px-3 py-2 bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black rounded-xl text-xs shadow-lg shadow-amber-500/20 transition transform active:scale-95 cursor-pointer"
            title="Seleccionar a qué módulo ir con este nivel y pausar el visor 3D"
          >
            <ArrowRight className="w-4 h-4 text-slate-950" />
            <span>Transferir a Módulo (Liberar Memoria 3D)</span>
          </button>
        </div>
      )}

      {/* 5. DOCK DE CONTROL INFERIOR (ERGONÓMICO, COLAPSABLE, CERO OCLUSIÓN) */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 w-[96%] max-w-4xl pointer-events-none">
        {/* Toggle para colapsar/expandir el dock (Modo Cine) */}
        <div className="flex justify-center mb-1">
          <button
            onClick={() => setHudCollapsed(!hudCollapsed)}
            className="flex items-center gap-1 px-3 py-1 bg-slate-900/95 hover:bg-slate-800 border border-slate-700/80 rounded-full text-[11px] text-slate-300 shadow-lg pointer-events-auto transition cursor-pointer"
          >
            {hudCollapsed ? (
              <>
                <ChevronUp className="w-3.5 h-3.5 text-cyan-400" />
                <span>Mostrar Controles 3D</span>
              </>
            ) : (
              <>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                <span>Ocultar Controles (Modo Cine)</span>
              </>
            )}
          </button>
        </div>

        {/* Panel del dock expandido */}
        {!hudCollapsed && (
          <div className="bg-slate-900/95 border border-slate-800 rounded-2xl p-3 shadow-2xl pointer-events-auto flex flex-col md:flex-row items-center justify-between gap-3 text-xs">
            {/* Selector de Niveles (Scroll horizontal) */}
            <div className="w-full md:w-auto flex-1 overflow-x-auto no-scrollbar flex items-center gap-1 py-1">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mr-1 shrink-0">
                Piso:
              </span>
              {LEVELS_3D_DATA.map((lvl) => {
                const isSelected = lvl.id === activeLevel;
                return (
                  <button
                    key={lvl.id}
                    onClick={() => handleLevelClick(lvl.id)}
                    className={`px-2.5 py-1 rounded-lg font-mono text-xs whitespace-nowrap transition cursor-pointer ${
                      isSelected
                        ? 'bg-amber-500 text-slate-950 font-black shadow-md shadow-amber-500/20 scale-105'
                        : 'bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700/60'
                    }`}
                  >
                    {lvl.id === 'SUBESTRUCTURA' ? 'SUB' : lvl.id}
                  </button>
                );
              })}
            </div>

            {/* Controles de vista: Deslizador de Explosión + Toggles */}
            <div className="flex items-center gap-3 shrink-0 border-t md:border-t-0 md:border-l border-slate-800 pt-2 md:pt-0 md:pl-3 w-full md:w-auto justify-between md:justify-end">
              {/* Deslizador de Vista Explosionada */}
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-medium text-slate-400 whitespace-nowrap">
                  Explosión:
                </span>
                <input
                  type="range"
                  min="0"
                  max="1.5"
                  step="0.05"
                  value={explodedOffset}
                  onChange={(e) => setExplodedOffset(parseFloat(e.target.value))}
                  className="w-24 accent-cyan-500 cursor-pointer"
                  title="Separar verticalmente los niveles del edificio"
                />
                <span className="text-[10px] font-mono text-cyan-300 w-7">
                  {(explodedOffset * 100).toFixed(0)}%
                </span>
              </div>

              {/* Toggles Rápidos */}
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setShowSubstructure(!showSubstructure)}
                  className={`px-2 py-1 rounded-lg text-[10px] font-semibold border transition cursor-pointer ${
                    showSubstructure 
                      ? 'bg-cyan-950 border-cyan-700 text-cyan-300' 
                      : 'bg-slate-800 border-slate-700 text-slate-500'
                  }`}
                  title="Mostrar u ocultar pilas y vigas de cimentación"
                >
                  Pilas 22m
                </button>

                <button
                  onClick={() => setShowEdges(!showEdges)}
                  className={`px-2 py-1 rounded-lg text-[10px] font-semibold border transition cursor-pointer ${
                    showEdges 
                      ? 'bg-blue-950 border-blue-700 text-blue-300' 
                      : 'bg-slate-800 border-slate-700 text-slate-500'
                  }`}
                  title="Bordes y aristas técnicas"
                >
                  Aristas
                </button>

                <button
                  onClick={() => setWireframeMode(!wireframeMode)}
                  className={`px-2 py-1 rounded-lg text-[10px] font-semibold border transition cursor-pointer ${
                    wireframeMode 
                      ? 'bg-purple-950 border-purple-700 text-purple-300' 
                      : 'bg-slate-800 border-slate-700 text-slate-500'
                  }`}
                  title="Modo malla de alambre"
                >
                  Wireframe
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Modal Emergente de Navegación Modular y Descanso de Memoria */}
      <LevelModuleNavModal
        isOpen={isNavModalOpen}
        levelId={activeLevel}
        onClose={() => setIsNavModalOpen(false)}
        onNavigateToModule={(moduleId, pause3D) => {
          setIsNavModalOpen(false);
          if (onFilterTableToLevel) {
            onFilterTableToLevel(activeLevel);
          }
          navigateToModuleWithLevel(moduleId, activeLevel, pause3D);
        }}
      />
    </div>
  );
};
