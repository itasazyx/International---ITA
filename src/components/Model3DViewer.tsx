"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/addons/loaders/DRACOLoader.js";
import { mergeVertices } from "three/addons/utils/BufferGeometryUtils.js";
import {
  Box,
  Expand,
  Grid3X3,
  Layers,
  Pause,
  Play,
  RotateCcw,
  ZoomIn,
  ZoomOut,
} from "lucide-react";

export interface PartFinishOverride {
  color: string;
  roughness: number;
  metalness: number;
  clearcoat?: number;
}

interface DissectPart {
  mesh: THREE.Mesh;
  basePos: THREE.Vector3;
  explodeVec: THREE.Vector3;
  rawName: string;
  name: string;
  triangles: number;
  origEmissive: THREE.Color[];
  origEmissiveIntensity: number[];
}

/**
 * Builds a custom dark luxury automotive studio HDR-like environment scene
 * (deep matte obsidian enclosure + sleek overhead cinema softboxes) instead of
 * Three.js's blinding white RoomEnvironment, eliminating crinkled foil glare
 * and bringing out deep carbon-satin contrast.
 */
function createDarkAutoStudioEnv(renderer: THREE.WebGLRenderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x06070a);

  const softboxMatMain = new THREE.MeshBasicMaterial({
    color: new THREE.Color(2.4, 2.45, 2.6),
    side: THREE.DoubleSide,
  });
  const softboxMatWarm = new THREE.MeshBasicMaterial({
    color: new THREE.Color(1.9, 1.15, 0.72),
    side: THREE.DoubleSide,
  });
  const softboxMatCool = new THREE.MeshBasicMaterial({
    color: new THREE.Color(0.55, 1.15, 1.8),
    side: THREE.DoubleSide,
  });

  // Overhead diffused cinema softbox (smoothly blurred in PMREM for silky glass reflections)
  const topStrip = new THREE.Mesh(new THREE.PlaneGeometry(8.5, 2.6), softboxMatMain);
  topStrip.position.set(0, 6.8, 0.2);
  topStrip.rotation.x = Math.PI / 2;
  envScene.add(topStrip);

  // Secondary subtle side rim softboxes
  const leftSoftbox = new THREE.Mesh(new THREE.PlaneGeometry(5.5, 1.4), softboxMatWarm);
  leftSoftbox.position.set(-5.8, 2.2, 1.8);
  leftSoftbox.lookAt(0, 0.6, 0);
  envScene.add(leftSoftbox);

  const rightSoftbox = new THREE.Mesh(new THREE.PlaneGeometry(5.5, 1.4), softboxMatCool);
  rightSoftbox.position.set(5.8, 2.4, -1.6);
  rightSoftbox.lookAt(0, 0.6, 0);
  envScene.add(rightSoftbox);

  const frontFill = new THREE.Mesh(
    new THREE.PlaneGeometry(5.0, 1.2),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(0.65, 0.68, 0.76), side: THREE.DoubleSide })
  );
  frontFill.position.set(0, 1.8, 6.2);
  frontFill.lookAt(0, 0.5, 0);
  envScene.add(frontFill);

  // Higher sigma (0.14) diffuses studio softboxes into buttery reflections across curved glass
  const envRT = pmrem.fromScene(envScene, 0.14);

  // Dispose temporary studio geometry/materials
  envScene.traverse((obj) => {
    if (obj instanceof THREE.Mesh) {
      obj.geometry.dispose();
      (obj.material as THREE.Material).dispose();
    }
  });
  pmrem.dispose();

  return envRT;
}

/**
 * Generates a soft dark-radial contact shadow texture so the car sits grounded
 * on the studio floor with zero hard cutout edges.
 */
function createContactShadowTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 16, 128, 128, 124);
    grad.addColorStop(0, "rgba(0, 0, 0, 0.88)");
    grad.addColorStop(0.45, "rgba(0, 0, 0, 0.52)");
    grad.addColorStop(0.78, "rgba(0, 0, 0, 0.14)");
    grad.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

export function Model3DViewer({
  modelUrl,
  accentColor = "#FB923C",
  title = "3D Interactive Model",
  glassParts = [],
  partFinishes,
}: {
  modelUrl: string;
  accentColor?: string;
  title?: string;
  glassParts?: string[];
  partFinishes?: Record<string, PartFinishOverride>;
}) {
  const mountRef = useRef<HTMLDivElement>(null);

  // Interactive UI controls
  const [explode, setExplode] = useState(0); // 0..100
  const [autoRotate, setAutoRotate] = useState(true);
  const [wireframe, setWireframe] = useState(false);
  const [loadingPct, setLoadingPct] = useState(0);
  const [ready, setReady] = useState(false);
  const [loadError, setLoadError] = useState("");
  const [stats, setStats] = useState({ parts: 0, triangles: 0 });
  const [selectedPart, setSelectedPart] = useState<{
    name: string;
    triangles: number;
  } | null>(null);

  const targetExplodeRef = useRef(0);
  const currentExplodeRef = useRef(0);
  const autoRotateRef = useRef(true);
  const wireframeRef = useRef(false);
  const accentColorRef = useRef(accentColor);
  const partFinishesRef = useRef<Record<string, PartFinishOverride> | undefined>(
    partFinishes
  );
  const selectedMeshRef = useRef<THREE.Mesh | null>(null);
  const resetCameraFnRef = useRef<(() => void) | null>(null);
  const zoomFnRef = useRef<((factor: number) => void) | null>(null);
  const glassPartsKey = glassParts.join("|");
  const hasPartFinishes = Boolean(partFinishes);

  useEffect(() => {
    targetExplodeRef.current = explode / 100;
  }, [explode]);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    wireframeRef.current = wireframe;
  }, [wireframe]);

  useEffect(() => {
    accentColorRef.current = accentColor;
  }, [accentColor]);

  useEffect(() => {
    partFinishesRef.current = partFinishes;
  }, [partFinishes]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let disposed = false;
    let isVisible = true;
    let isDocumentVisible = !document.hidden;

    const width = container.clientWidth || 720;
    const height = container.clientHeight || 460;

    // 1. Renderer — cinema-grade AgX tone mapping with controlled dark studio exposure
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.AgXToneMapping;
    renderer.toneMappingExposure = 0.94;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();

    // 2. Scene + Custom Dark Automotive Studio IBL Environment
    const scene = new THREE.Scene();
    const envTarget = createDarkAutoStudioEnv(renderer);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = 0.72;

    // 3. Cinema Automotive/Product Telephoto Camera with Wide Zoom Range
    const camera = new THREE.PerspectiveCamera(32, width / height, 0.08, 120);
    const initialCamPos = new THREE.Vector3(4.8, 1.8, 5.2);
    const initialTarget = new THREE.Vector3(0, 0.85, 0);
    camera.position.copy(initialCamPos);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.copy(initialTarget);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.enableZoom = true;
    controls.zoomSpeed = 1.4;
    controls.minDistance = 1.5;
    controls.maxDistance = 22;
    controls.minPolarAngle = Math.PI * 0.08;
    controls.maxPolarAngle = Math.PI * 0.52;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.75;
    controls.update();

    resetCameraFnRef.current = () => {
      camera.position.copy(initialCamPos);
      controls.target.copy(initialTarget);
      controls.update();
      selectedMeshRef.current = null;
      setSelectedPart(null);
      setExplode(0);
    };

    zoomFnRef.current = (factor: number) => {
      const offset = new THREE.Vector3().subVectors(camera.position, controls.target);
      const nextLen = Math.max(
        controls.minDistance,
        Math.min(controls.maxDistance, offset.length() * factor)
      );
      offset.setLength(nextLen);
      camera.position.copy(controls.target).add(offset);
      controls.update();
    };

    // 4. Sculpted Dark Studio Lighting (Controlled — no blown-out specular hotspots!)
    const hemi = new THREE.HemisphereLight(0xcbd5e1, 0x09090b, 0.42);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff7ed, 1.35);
    keyLight.position.set(4.0, 5.8, 3.8);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.bias = -0.0004;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0x93c5fd, 0.48);
    fillLight.position.set(-4.5, 2.8, 2.5);
    scene.add(fillLight);

    const rimLightA = new THREE.SpotLight(
      accentColorRef.current,
      6.5,
      14,
      Math.PI * 0.34,
      0.85,
      1.6
    );
    rimLightA.position.set(-3.4, 2.6, -3.2);
    scene.add(rimLightA);

    const rimLightB = new THREE.SpotLight(
      0x38bdf8,
      3.4,
      14,
      Math.PI * 0.36,
      0.9,
      1.6
    );
    rimLightB.position.set(3.6, 2.1, -3.0);
    scene.add(rimLightB);

    // 5. Grounded Dark Concrete Stage + Soft Contact Shadow + Subtle Floor Glow
    const stageFloorGeo = new THREE.CircleGeometry(6.2, 64);
    const stageFloorMat = new THREE.MeshStandardMaterial({
      color: 0x090a0e,
      roughness: 0.78,
      metalness: 0.15,
      envMapIntensity: 0.35,
    });
    const stageFloor = new THREE.Mesh(stageFloorGeo, stageFloorMat);
    stageFloor.rotation.x = -Math.PI / 2;
    stageFloor.position.y = 0;
    stageFloor.receiveShadow = true;
    scene.add(stageFloor);

    const contactTex = createContactShadowTexture();
    const contactGeo = new THREE.PlaneGeometry(4.1, 2.5);
    const contactMat = new THREE.MeshBasicMaterial({
      map: contactTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.92,
    });
    const contactShadow = new THREE.Mesh(contactGeo, contactMat);
    contactShadow.rotation.x = -Math.PI / 2;
    contactShadow.position.y = 0.005;
    scene.add(contactShadow);

    const ringGeo = new THREE.RingGeometry(2.38, 2.415, 96);
    const ringMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(accentColorRef.current),
      transparent: true,
      opacity: 0.32,
      side: THREE.DoubleSide,
    });
    const studioRing = new THREE.Mesh(ringGeo, ringMat);
    studioRing.rotation.x = -Math.PI / 2;
    studioRing.position.y = 0.006;
    scene.add(studioRing);

    // 6. Load GLB + Calibrate Satin-Carbon PBR Materials + Compute Explode Vectors
    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath(
      "https://www.gstatic.com/draco/versioned/decoders/1.5.7/"
    );

    const gltfLoader = new GLTFLoader();
    gltfLoader.setDRACOLoader(dracoLoader);

    const modelGroup = new THREE.Group();
    scene.add(modelGroup);

    const parts: DissectPart[] = [];
    let appliedWireframe = false;

    gltfLoader.load(
      modelUrl,
      (gltf) => {
        if (disposed) return;

        const root = gltf.scene;
        modelGroup.add(root);

        root.updateMatrixWorld(true);
        const box = new THREE.Box3().setFromObject(root);
        const size = new THREE.Vector3();
        box.getSize(size);

        const maxDim = Math.max(size.x, size.y, size.z) || 1;
        const targetSize = 3.55;
        const scale = targetSize / maxDim;
        root.scale.setScalar(scale);

        root.updateMatrixWorld(true);
        const scaledBox = new THREE.Box3().setFromObject(root);
        const scaledCenter = new THREE.Vector3();
        const scaledSize = new THREE.Vector3();
        scaledBox.getCenter(scaledCenter);
        scaledBox.getSize(scaledSize);

        root.position.set(
          -scaledCenter.x,
          -scaledBox.min.y + 0.01,
          -scaledCenter.z
        );
        root.updateMatrixWorld(true);

        // Size contact shadow neatly to the model footprint
        contactShadow.scale.set(
          Math.max(0.85, (scaledSize.x * 1.22) / 4.1),
          Math.max(0.85, (scaledSize.z * 1.28) / 2.5),
          1
        );

        const finalBox = new THREE.Box3().setFromObject(root);
        const modelCenterWorld = new THREE.Vector3();
        const finalSphere = new THREE.Sphere();
        finalBox.getCenter(modelCenterWorld);
        finalBox.getBoundingSphere(finalSphere);

        // Auto-frame camera cleanly for both low cars & tall headphones, with generous zoom-out
        const r = Math.max(1.2, finalSphere.radius);
        initialTarget.set(0, modelCenterWorld.y, 0);
        initialCamPos.set(r * 2.15, modelCenterWorld.y + r * 0.55, r * 2.35);
        controls.minDistance = Math.max(1.2, r * 0.85);
        controls.maxDistance = Math.max(20, r * 9.5);
        camera.position.copy(initialCamPos);
        controls.target.copy(initialTarget);
        controls.update();

        let totalTris = 0;
        let partIndex = 0;
        const meshBox = new THREE.Box3();
        const meshCenterWorld = new THREE.Vector3();
        const invParentMat = new THREE.Matrix4();
        const dirWorld = new THREE.Vector3();
        const dirLocal = new THREE.Vector3();

        root.traverse((obj) => {
          if (!(obj instanceof THREE.Mesh)) return;
          partIndex++;
          obj.castShadow = true;
          obj.receiveShadow = true;

          // Weld split flat-shaded triangle vertices (preserving UV seams) & recompute
          // silky smooth vertex normals so curved glass, roof & hood lose diagonal faceting!
          try {
            const rawGeo = obj.geometry.clone();
            rawGeo.deleteAttribute("normal");
            const smoothed = mergeVertices(rawGeo, 1e-4);
            rawGeo.dispose();
            smoothed.computeVertexNormals();
            obj.geometry.dispose();
            obj.geometry = smoothed;
          } catch {
            obj.geometry.computeVertexNormals();
          }

          const isGlassPart = glassParts.some(
            (gp) =>
              obj.name.toLowerCase() === gp.toLowerCase() ||
              obj.name.toLowerCase().includes(gp.toLowerCase())
          );

          const finishOverride = partFinishesRef.current?.[obj.name];

          const rawMats = Array.isArray(obj.material)
            ? obj.material
            : [obj.material];
          const clonedMats = isGlassPart
            ? [
                new THREE.MeshPhysicalMaterial({
                  color: new THREE.Color(0x070a10),
                  roughness: 0.055,
                  metalness: 0.12,
                  ior: 1.52,
                  reflectivity: 1.0,
                  clearcoat: 1.0,
                  clearcoatRoughness: 0.03,
                  envMapIntensity: 1.45,
                  transparent: true,
                  opacity: 0.92,
                }),
              ]
            : finishOverride
            ? [
                new THREE.MeshPhysicalMaterial({
                  color: new THREE.Color(finishOverride.color),
                  roughness: finishOverride.roughness,
                  metalness: finishOverride.metalness,
                  clearcoat: finishOverride.clearcoat ?? 0,
                  clearcoatRoughness: 0.16,
                  envMapIntensity: 0.72,
                }),
              ]
            : rawMats.map((m) => {
                const c = m.clone();
                if (c instanceof THREE.MeshStandardMaterial) {
                  // Tame harsh foil-like chrome reflections from AI retopo seams into rich satin-carbon!
                  c.roughness = Math.max(c.roughness, 0.44);
                  c.metalness = Math.min(c.metalness, 0.58);
                  c.envMapIntensity = 0.58;
                  if (c.normalScale) {
                    c.normalScale.multiplyScalar(0.55);
                  }
                  if (c.map) {
                    c.map.anisotropy = maxAnisotropy;
                    c.map.needsUpdate = true;
                  }
                  if (c.normalMap) {
                    c.normalMap.anisotropy = maxAnisotropy;
                  }
                  if (c.roughnessMap) {
                    c.roughnessMap.anisotropy = maxAnisotropy;
                  }
                  c.needsUpdate = true;
                }
                return c;
              });
          obj.material =
            Array.isArray(obj.material) && !isGlassPart && !finishOverride
              ? clonedMats
              : clonedMats[0];

          const origEmissive: THREE.Color[] = [];
          const origEmissiveIntensity: number[] = [];
          for (const m of clonedMats) {
            if ("emissive" in m && m.emissive instanceof THREE.Color) {
              origEmissive.push(m.emissive.clone());
              origEmissiveIntensity.push(
                "emissiveIntensity" in m && typeof m.emissiveIntensity === "number"
                  ? m.emissiveIntensity
                  : 1
              );
            } else {
              origEmissive.push(new THREE.Color(0x000000));
              origEmissiveIntensity.push(0);
            }
          }

          const geo = obj.geometry;
          const triCount = geo.index
            ? Math.round(geo.index.count / 3)
            : Math.round((geo.attributes.position?.count || 0) / 3);
          totalTris += triCount;

          meshBox.setFromObject(obj);
          meshBox.getCenter(meshCenterWorld);

          dirWorld.subVectors(meshCenterWorld, modelCenterWorld);
          const dist = dirWorld.length();
          if (dist < 0.04) {
            dirWorld.set(0, 0.72, 0);
          } else {
            dirWorld.normalize();
            dirWorld.y = Math.max(dirWorld.y + 0.24, -0.04);
            dirWorld.multiplyScalar(0.52 + Math.min(dist * 0.52, 0.88));
          }

          if (obj.parent) {
            invParentMat.copy(obj.parent.matrixWorld).invert();
            dirLocal.copy(dirWorld).transformDirection(invParentMat);
            const parentScale = new THREE.Vector3();
            obj.parent.getWorldScale(parentScale);
            const avgScale =
              (Math.abs(parentScale.x) +
                Math.abs(parentScale.y) +
                Math.abs(parentScale.z)) /
                3 || 1;
            dirLocal.multiplyScalar(dirWorld.length() / avgScale);
          } else {
            dirLocal.copy(dirWorld);
          }

          const cleanName = obj.name
            ? obj.name.replace(/^tripo_part_/i, "Component #")
            : `Component #${String(partIndex).padStart(2, "0")}`;

          parts.push({
            mesh: obj,
            basePos: obj.position.clone(),
            explodeVec: dirLocal.clone(),
            rawName: obj.name,
            name: cleanName,
            triangles: triCount,
            origEmissive,
            origEmissiveIntensity,
          });
        });

        setStats({ parts: parts.length, triangles: totalTris });
        setReady(true);
      },
      (progress) => {
        if (progress.total > 0) {
          setLoadingPct(Math.round((progress.loaded / progress.total) * 100));
        }
      },
      () => {
        if (!disposed) {
          setLoadError("Unable to load 3D model file.");
        }
      }
    );

    // 7. Click Raycaster to Inspect Individual Parts
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    let downX = 0;
    let downY = 0;

    const onPointerDown = (e: PointerEvent) => {
      downX = e.clientX;
      downY = e.clientY;
    };

    const onPointerUp = (e: PointerEvent) => {
      if (Math.hypot(e.clientX - downX, e.clientY - downY) > 5) return;
      if (parts.length === 0) return;

      const rect = renderer.domElement.getBoundingClientRect();
      pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(
        parts.map((p) => p.mesh),
        false
      );

      if (hits.length > 0) {
        const hitMesh = hits[0].object as THREE.Mesh;
        if (selectedMeshRef.current === hitMesh) {
          selectedMeshRef.current = null;
          setSelectedPart(null);
        } else {
          selectedMeshRef.current = hitMesh;
          const found = parts.find((p) => p.mesh === hitMesh);
          if (found) {
            setSelectedPart({ name: found.name, triangles: found.triangles });
          }
        }
      } else {
        selectedMeshRef.current = null;
        setSelectedPart(null);
      }
    };

    renderer.domElement.addEventListener("pointerdown", onPointerDown);
    renderer.domElement.addEventListener("pointerup", onPointerUp);

    // 8. Off-screen & tab-hidden pause
    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    const onVisibilityChange = () => {
      isDocumentVisible = !document.hidden;
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    const resizeObserver = new ResizeObserver(() => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w <= 0 || h <= 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    // 9. r187 Timer-based 60fps loop (zero per-frame allocations)
    const timer = new THREE.Timer();
    timer.connect(document);
    const scratchAccent = new THREE.Color();
    const scratchPartColor = new THREE.Color();
    const scratchPos = new THREE.Vector3();

    renderer.setAnimationLoop((ts) => {
      if (!isVisible || !isDocumentVisible) return;

      timer.update(ts);
      const dt = Math.min(timer.getDelta(), 0.05);

      controls.autoRotate = autoRotateRef.current;
      controls.update();

      scratchAccent.set(accentColorRef.current);
      rimLightA.color.lerp(scratchAccent, Math.min(1, dt * 8));
      ringMat.color.lerp(scratchAccent, Math.min(1, dt * 8));

      const explodeDiff = targetExplodeRef.current - currentExplodeRef.current;
      currentExplodeRef.current += explodeDiff * Math.min(1, dt * 9);
      const expFactor = currentExplodeRef.current;

      // Softly fade ground contact shadow as parts explode into the air
      contactMat.opacity = Math.max(0.25, 0.92 - expFactor * 0.55);

      const wantWireframe = wireframeRef.current;
      const wireframeChanged = wantWireframe !== appliedWireframe;
      if (wireframeChanged) appliedWireframe = wantWireframe;

      const selMesh = selectedMeshRef.current;
      const liveFinishes = partFinishesRef.current;

      for (let i = 0; i < parts.length; i++) {
        const p = parts[i];
        const isSelected = p.mesh === selMesh;
        const partFactor = expFactor + (isSelected ? 0.24 : 0);

        scratchPos.copy(p.basePos).addScaledVector(p.explodeVec, partFactor);
        p.mesh.position.lerp(scratchPos, Math.min(1, dt * 12));

        const mats = Array.isArray(p.mesh.material)
          ? p.mesh.material
          : [p.mesh.material];

        const liveFinish = liveFinishes?.[p.rawName];

        for (let mIdx = 0; mIdx < mats.length; mIdx++) {
          const mat = mats[mIdx];
          if (wireframeChanged && "wireframe" in mat) {
            (mat as THREE.MeshStandardMaterial).wireframe = wantWireframe;
          }
          if (liveFinish && mat instanceof THREE.MeshStandardMaterial) {
            scratchPartColor.set(liveFinish.color);
            mat.color.lerp(scratchPartColor, Math.min(1, dt * 10));
            mat.roughness = liveFinish.roughness;
            mat.metalness = liveFinish.metalness;
          }
          if ("emissive" in mat && mat.emissive instanceof THREE.Color) {
            const stdMat = mat as THREE.MeshStandardMaterial;
            if (isSelected) {
              stdMat.emissive.copy(scratchAccent);
              stdMat.emissiveIntensity = 0.45;
            } else {
              stdMat.emissive.copy(p.origEmissive[mIdx]);
              stdMat.emissiveIntensity = p.origEmissiveIntensity[mIdx];
            }
          }
        }
      }

      renderer.render(scene, camera);
    });

    // 10. Deterministic GPU Cleanup
    return () => {
      disposed = true;
      resetCameraFnRef.current = null;
      zoomFnRef.current = null;
      renderer.setAnimationLoop(null);
      timer.dispose();
      controls.dispose();
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      renderer.domElement.removeEventListener("pointerdown", onPointerDown);
      renderer.domElement.removeEventListener("pointerup", onPointerUp);

      for (const p of parts) {
        p.mesh.geometry.dispose();
        const mats = Array.isArray(p.mesh.material)
          ? p.mesh.material
          : [p.mesh.material];
        for (const m of mats) m.dispose();
      }
      stageFloorGeo.dispose();
      stageFloorMat.dispose();
      contactGeo.dispose();
      contactMat.dispose();
      contactTex.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      envTarget.dispose();
      dracoLoader.dispose();
      renderer.dispose();
    };
  }, [modelUrl, glassPartsKey, hasPartFinishes]);

  return (
    <div
      data-no-drag="true"
      className="relative overflow-hidden rounded-2xl border border-white/15 bg-[radial-gradient(ellipse_at_50%_38%,rgba(34,38,52,0.55)_0%,rgba(10,11,15,0.96)_62%,#050507_100%)]"
    >
      {/* Top HUD Overlay */}
      <div className="pointer-events-none absolute left-3 right-3 top-3 z-20 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 rounded-full border border-white/15 bg-black/65 px-3 py-1 backdrop-blur-md">
          <Box className="h-3.5 w-3.5 text-sky-400" />
          <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-white">
            {title}
          </span>
          {ready && (
            <span className="font-mono text-[10px] text-emerald-300">
              · {stats.parts} Parts · {(stats.triangles / 1000).toFixed(1)}k Tris
            </span>
          )}
        </div>

        <div className="pointer-events-auto flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => zoomFnRef.current?.(1.28)}
            data-cursor-zone="button"
            title="Zoom Out"
            className="btn-glass-tab flex h-8 w-8 items-center justify-center rounded-full text-zinc-200 hover:text-white"
          >
            <ZoomOut className="relative z-10 h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => zoomFnRef.current?.(0.78)}
            data-cursor-zone="button"
            title="Zoom In"
            className="btn-glass-tab flex h-8 w-8 items-center justify-center rounded-full text-zinc-200 hover:text-white"
          >
            <ZoomIn className="relative z-10 h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setAutoRotate((v) => !v)}
            data-cursor-zone="button"
            title={autoRotate ? "Pause Spin" : "Auto Spin"}
            className="btn-glass-tab flex h-8 items-center gap-1 rounded-full px-2.5 text-[11px] font-medium text-zinc-200 hover:text-white"
          >
            {autoRotate ? (
              <Pause className="relative z-10 h-3 w-3" />
            ) : (
              <Play className="relative z-10 h-3 w-3" />
            )}
            <span className="relative z-10 hidden sm:inline">Spin</span>
          </button>

          <button
            type="button"
            onClick={() => setWireframe((v) => !v)}
            data-active={wireframe ? "true" : "false"}
            data-cursor-zone="button"
            title="Toggle Mesh Wireframe"
            className="btn-glass-tab flex h-8 items-center gap-1 rounded-full px-2.5 text-[11px] font-medium text-zinc-200 hover:text-white"
          >
            <Grid3X3 className="relative z-10 h-3 w-3" />
            <span className="relative z-10 hidden sm:inline">Mesh</span>
          </button>

          <button
            type="button"
            onClick={() => resetCameraFnRef.current?.()}
            data-cursor-zone="button"
            title="Reset Camera & Assemble"
            className="btn-glass-tab flex h-8 items-center gap-1 rounded-full px-2.5 text-[11px] font-medium text-zinc-200 hover:text-white"
          >
            <RotateCcw className="relative z-10 h-3 w-3" />
            <span className="relative z-10 hidden sm:inline">Reset</span>
          </button>
        </div>
      </div>

      {/* Selected Part Floating Telemetry Pill */}
      {selectedPart && (
        <div className="pointer-events-none absolute left-3 top-14 z-20 rounded-xl border border-sky-400/35 bg-black/75 px-3 py-2 backdrop-blur-md">
          <p className="font-mono text-[10px] uppercase tracking-wider text-sky-300">
            Inspected Part (Click again to dock)
          </p>
          <p className="text-xs font-semibold text-white">
            {selectedPart.name}{" "}
            <span className="font-mono text-[11px] font-normal text-zinc-400">
              · {selectedPart.triangles.toLocaleString()} tris
            </span>
          </p>
        </div>
      )}

      {/* 3D WebGL Canvas Mount */}
      <div
        ref={mountRef}
        data-no-drag="true"
        className="relative h-[380px] w-full cursor-grab active:cursor-grabbing sm:h-[470px]"
      />

      {/* Loading / Error State */}
      {!ready && !loadError && (
        <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-sky-400 border-t-transparent" />
          <p className="mt-3 font-mono text-xs text-zinc-300">
            Loading 3D Model... {loadingPct > 0 ? `${loadingPct}%` : ""}
          </p>
        </div>
      )}

      {loadError && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/70 p-6 text-center">
          <p className="text-sm text-rose-300">{loadError}</p>
        </div>
      )}

      {/* Bottom Exploded View Dissection Control Bar */}
      <div className="relative z-20 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-black/65 px-4 py-3 backdrop-blur-md">
        <div className="flex flex-1 items-center gap-3">
          <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[11px] font-semibold text-sky-300">
            <Layers className="h-3.5 w-3.5" />
            DISSECT / EXPLODE
          </span>

          <input
            type="range"
            min={0}
            max={100}
            value={explode}
            onChange={(e) => setExplode(Number(e.target.value))}
            aria-label="Explode 3D model parts"
            className="h-1.5 w-full max-w-[260px] accent-sky-400"
          />

          <span className="w-10 font-mono text-xs font-semibold text-white">
            {explode}%
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setExplode((v) => (v > 50 ? 0 : 100))}
            data-cursor-zone="button"
            className="btn-glass-card inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-white"
          >
            <Expand className="relative z-10 h-3.5 w-3.5 text-sky-300" />
            <span className="relative z-10">
              {explode > 50 ? "Assemble" : "Explode Parts"}
            </span>
          </button>

          <span className="hidden font-mono text-[10px] text-zinc-400 md:inline">
            Drag to orbit · Click any part to inspect
          </span>
        </div>
      </div>
    </div>
  );
}
