import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import type { OrganId, LayerId } from '../types';
import { ORGAN_DATA } from '../data/organs';
import { VIRUSES } from '../data/viruses';
import { HumanBodyModel } from './HumanBodyModel';
import { createOrgan, type OrganInstance } from './organs/OrganFactory';
import { VirusParticles } from './VirusParticles';
import { ImmuneCells } from './ImmuneCells';
import { DamageOverlay } from './DamageOverlay';
import { OrbitCameraController } from './OrbitCameraController';
import { LayerManager } from './LayerManager';

interface Props {
  stageRef: React.RefObject<number>;
  progressRef: React.RefObject<number>;
  virusRef: React.RefObject<string>;
  playingRef: React.RefObject<boolean>;
  speedRef: React.RefObject<number>;
  layersRef: React.RefObject<Set<LayerId>>;
  computeOrganEffects: () => Record<OrganId, { inflammation: number; viralLoad: number; damageLevel: number; glowIntensity: number; glowColor: number }>;
  computeTotalViralLoad: () => number;
  computeImmuneActivity: () => number;
  setStageProgress: (v: number | ((p: number) => number)) => void;
  setCurrentStage: (v: number | ((p: number) => number)) => void;
  onOrganClick: (organId: OrganId | null) => void;
  onOrganHover: (organId: OrganId | null, screenX: number, screenY: number) => void;
  focusedOrgan: OrganId | null;
}

export function BodyScene({
  stageRef, progressRef, virusRef, playingRef, speedRef, layersRef,
  computeOrganEffects, computeTotalViralLoad, computeImmuneActivity,
  setStageProgress, setCurrentStage,
  onOrganClick, onOrganHover, focusedOrgan,
}: Props) {
  const mountRef = useRef<HTMLDivElement>(null);
  const focusedOrganRef = useRef(focusedOrgan);
  focusedOrganRef.current = focusedOrgan;

  // Store previous virus to detect changes
  const prevVirusRef = useRef(virusRef.current);

  useEffect(() => {
    const container = mountRef.current!;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setClearColor(0x060d1a);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    // Scene
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x060d1a, 0.04);

    // Camera
    const camera = new THREE.PerspectiveCamera(
      55,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );

    // Lighting
    scene.add(new THREE.AmbientLight(0x223344, 2.0));
    const keyLight = new THREE.PointLight(0xff9966, 3.0, 40);
    keyLight.position.set(4, 6, 6);
    scene.add(keyLight);
    const fillLight = new THREE.PointLight(0x4466ff, 1.5, 30);
    fillLight.position.set(-5, 3, -4);
    scene.add(fillLight);
    const rimLight = new THREE.PointLight(0xffffff, 1.0, 25);
    rimLight.position.set(0, -3, -6);
    scene.add(rimLight);
    const topLight = new THREE.PointLight(0x88aaff, 1.0, 20);
    topLight.position.set(0, 8, 0);
    scene.add(topLight);

    // Body silhouette
    const bodyModel = new HumanBodyModel();
    scene.add(bodyModel.object3D);

    // Organs
    const organs = new Map<OrganId, OrganInstance>();
    const organMeshes: THREE.Object3D[] = [];
    const organIds: OrganId[] = ['lungs', 'heart', 'liver', 'brain', 'kidneys', 'intestines'];

    for (const id of organIds) {
      const organ = createOrgan(id);
      organs.set(id, organ);
      scene.add(organ.object3D);
      organMeshes.push(organ.object3D);
    }

    // Virus particles
    const virusParticles = new VirusParticles();
    scene.add(virusParticles.object3D);

    // Immune cells
    const immuneCells = new ImmuneCells();
    scene.add(immuneCells.object3D);

    // Damage overlay
    const damageOverlay = new DamageOverlay();
    scene.add(damageOverlay.object3D);

    // Camera controller
    const cameraController = new OrbitCameraController(camera, renderer.domElement);

    // Layer manager
    const layerManager = new LayerManager(virusParticles, immuneCells, damageOverlay, bodyModel, organs);

    // Raycaster
    const raycaster = new THREE.Raycaster();

    // Set initial virus color
    const initialVirus = VIRUSES[virusRef.current!];
    virusParticles.setColor(initialVirus.color);
    virusParticles.setTargetOrgans(initialVirus.targetOrgans);

    // Animation loop
    let animId: number;
    let time = 0;
    let frameCount = 0;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      time += 0.016;
      frameCount++;

      // Detect virus change
      if (prevVirusRef.current !== virusRef.current) {
        prevVirusRef.current = virusRef.current;
        const v = VIRUSES[virusRef.current!];
        virusParticles.setColor(v.color);
        virusParticles.setTargetOrgans(v.targetOrgans);
      }

      // Timeline advancement
      if (playingRef.current) {
        const v = VIRUSES[virusRef.current!];
        const stage = v.stages[stageRef.current!];
        const daySpan = stage.dayRange[1] - stage.dayRange[0];
        const framesPerDay = 120; // ~2 seconds per day at 60fps
        const increment = (1 / (daySpan * framesPerDay)) * speedRef.current!;

        const newProgress = progressRef.current! + increment;
        if (newProgress >= 1.0) {
          if (stageRef.current! < v.stages.length - 1) {
            setCurrentStage((s: number) => s + 1);
            setStageProgress(0);
          } else {
            setStageProgress(1);
          }
        } else {
          setStageProgress(newProgress);
        }
      }

      // Get current effects
      const effects = computeOrganEffects();
      const totalViral = computeTotalViralLoad();
      const immuneActivity = computeImmuneActivity();
      const v = VIRUSES[virusRef.current!];

      // Update organs
      for (const [id, organ] of organs) {
        const effect = effects[id];
        organ.setInflammation(effect.inflammation);
        organ.setGlow(effect.glowIntensity, effect.glowColor);
        organ.setDamage(effect.damageLevel);
        organ.update?.(time);
      }

      // Update particles
      virusParticles.update(time, totalViral, v.targetOrgans);
      immuneCells.update(time, immuneActivity, v.targetOrgans);

      // Update damage overlay
      for (const id of organIds) {
        damageOverlay.setDamage(id, effects[id].damageLevel);
      }

      // Update layers
      const layers = layersRef.current!;
      const allLayers: LayerId[] = ['viral_particles', 'immune_system', 'organ_systems', 'symptoms'];
      for (const layerId of allLayers) {
        layerManager.setLayerActive(layerId, layers.has(layerId));
      }

      // Camera
      cameraController.update();

      // Raycasting for clicks (every frame for responsiveness)
      const click = cameraController.consumePendingClick();
      if (click) {
        raycaster.setFromCamera(click, camera);
        const intersects = raycaster.intersectObjects(organMeshes, true);
        if (intersects.length > 0) {
          // Find which organ was clicked
          const hit = intersects[0].object;
          for (const [id, organ] of organs) {
            if (organ.object3D === hit || organ.object3D.children.includes(hit)) {
              onOrganClick(id);
              const pos = new THREE.Vector3(...ORGAN_DATA[id].position);
              cameraController.focusOrgan(pos);
              break;
            }
          }
        } else if (focusedOrganRef.current) {
          onOrganClick(null);
          cameraController.resetToBody();
        }
      }

      // Raycasting for hover (throttled)
      if (frameCount % 3 === 0) {
        const hover = cameraController.consumePendingHover();
        if (hover) {
          raycaster.setFromCamera(hover, camera);
          const intersects = raycaster.intersectObjects(organMeshes, true);
          if (intersects.length > 0) {
            const hit = intersects[0].object;
            for (const [id, organ] of organs) {
              if (organ.object3D === hit || organ.object3D.children.includes(hit)) {
                const screenPos = new THREE.Vector3(...ORGAN_DATA[id].position);
                screenPos.project(camera);
                const x = (screenPos.x + 1) / 2 * container.clientWidth;
                const y = (-screenPos.y + 1) / 2 * container.clientHeight;
                onOrganHover(id, x, y);
                break;
              }
            }
          } else {
            onOrganHover(null, 0, 0);
          }
        }
      }

      renderer.render(scene, camera);
    };

    animate();

    // Resize handler
    const onResize = () => {
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
      cameraController.destroy();
      renderer.dispose();
      container.removeChild(renderer.domElement);
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return <div ref={mountRef} style={{ width: '100%', height: '100%' }} />;
}
