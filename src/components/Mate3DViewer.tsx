import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RotateCw, ZoomIn, RefreshCw, X, Sparkles, Layers, Sliders } from 'lucide-react';
import { Currency } from '../types';
import { formatPrice } from '../data/i18n';

interface Mate3DViewerProps {
  model: 'imperial' | 'camionero' | 'torpedo' | 'cuia';
  virolaStyle: 'flores' | 'pampa' | 'sol' | 'lisa';
  leatherColor: 'negro' | 'tabaco' | 'suela' | 'crudo';
  engravingText: string;
  fontStyle: 'cursiva' | 'clasica' | 'gotica';
  motif: 'sol' | 'flor' | 'laurel' | 'pampa';
  currency: Currency;
  totalPriceEur: number;
  onClose?: () => void;
  isModal?: boolean;
}

export const Mate3DViewer: React.FC<Mate3DViewerProps> = ({
  model,
  virolaStyle,
  leatherColor,
  engravingText,
  fontStyle,
  motif,
  currency,
  totalPriceEur,
  onClose,
  isModal = false,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [autoRotate, setAutoRotate] = useState(true);
  const [inspectFocus, setInspectFocus] = useState<'overall' | 'virola'>('overall');

  // Three.js instances ref
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const mateGroupRef = useRef<THREE.Group | null>(null);
  const virolaTextureRef = useRef<THREE.CanvasTexture | null>(null);
  const virolaBumpTextureRef = useRef<THREE.CanvasTexture | null>(null);
  const virolaMeshRef = useRef<THREE.Mesh | null>(null);
  const bodyMeshRef = useRef<THREE.Mesh | null>(null);
  const leatherBumpTexRef = useRef<THREE.CanvasTexture | null>(null);
  const leatherDiffuseTexRef = useRef<THREE.CanvasTexture | null>(null);

  // Helper: Hex color based on selected leather tone
  const getBaseLeatherColor = () => {
    switch (leatherColor) {
      case 'negro':
        return { base: '#17171a', highlight: '#29292e', stitch: '#45454d' };
      case 'tabaco':
        return { base: '#3a1e12', highlight: '#522b1a', stitch: '#b48358' };
      case 'suela':
        return { base: '#8d481b', highlight: '#b46328', stitch: '#f3c28c' };
      case 'crudo':
        return { base: '#c99b66', highlight: '#ddb380', stitch: '#ffffff' };
      default:
        return { base: '#3a1e12', highlight: '#522b1a', stitch: '#b48358' };
    }
  };

  // High-Resolution Procedural Leather Texture with Authentic Pores, Wrinkles & Artisan Stitching
  const generateLeatherTextures = () => {
    const size = 1024;
    const diffCanvas = document.createElement('canvas');
    diffCanvas.width = size;
    diffCanvas.height = size;
    const diffCtx = diffCanvas.getContext('2d');

    const bumpCanvas = document.createElement('canvas');
    bumpCanvas.width = size;
    bumpCanvas.height = size;
    const bumpCtx = bumpCanvas.getContext('2d');

    if (!diffCtx || !bumpCtx) return null;

    const colors = getBaseLeatherColor();

    // 1. Base gradient coat
    const grad = diffCtx.createRadialGradient(size / 2, size / 2, 40, size / 2, size / 2, size * 0.7);
    grad.addColorStop(0, colors.highlight);
    grad.addColorStop(1, colors.base);
    diffCtx.fillStyle = grad;
    diffCtx.fillRect(0, 0, size, size);

    bumpCtx.fillStyle = '#808080';
    bumpCtx.fillRect(0, 0, size, size);

    // 2. Authentic micro-grain pores
    const poreCount = 45000;
    const diffImgData = diffCtx.getImageData(0, 0, size, size);
    const bumpImgData = bumpCtx.getImageData(0, 0, size, size);
    const dData = diffImgData.data;
    const bData = bumpImgData.data;

    for (let i = 0; i < poreCount; i++) {
      const px = Math.floor(Math.random() * size);
      const py = Math.floor(Math.random() * size);
      const idx = (py * size + px) * 4;
      const noise = (Math.random() - 0.5) * 28;

      dData[idx] = Math.max(0, Math.min(255, dData[idx] + noise));
      dData[idx + 1] = Math.max(0, Math.min(255, dData[idx + 1] + noise * 0.8));
      dData[idx + 2] = Math.max(0, Math.min(255, dData[idx + 2] + noise * 0.6));

      bData[idx] = Math.max(0, Math.min(255, 128 + noise * 2.2));
      bData[idx + 1] = bData[idx];
      bData[idx + 2] = bData[idx];
    }
    diffCtx.putImageData(diffImgData, 0, 0);
    bumpCtx.putImageData(bumpImgData, 0, 0);

    // 3. Four vertical hand-stitched artisan seams (costuras de tiento en cruz)
    const seamColumns = [size * 0.25, size * 0.5, size * 0.75, size * 0.98];
    seamColumns.forEach((colX) => {
      // Dark indented groove for the seam
      diffCtx.strokeStyle = 'rgba(0, 0, 0, 0.45)';
      diffCtx.lineWidth = 4;
      diffCtx.beginPath();
      diffCtx.moveTo(colX, 0);
      diffCtx.lineTo(colX, size);
      diffCtx.stroke();

      bumpCtx.strokeStyle = '#202020';
      bumpCtx.lineWidth = 4;
      bumpCtx.beginPath();
      bumpCtx.moveTo(colX, 0);
      bumpCtx.lineTo(colX, size);
      bumpCtx.stroke();

      // Cross-stitches with natural leather thong ("tiento")
      const stitchSpacing = 28;
      for (let y = 14; y < size; y += stitchSpacing) {
        // Angled stitch
        diffCtx.strokeStyle = colors.stitch;
        diffCtx.lineWidth = 3.5;
        diffCtx.beginPath();
        diffCtx.moveTo(colX - 8, y - 6);
        diffCtx.lineTo(colX + 8, y + 6);
        diffCtx.stroke();

        // Stitch knot / highlight in bump
        bumpCtx.strokeStyle = '#ffffff';
        bumpCtx.lineWidth = 3;
        bumpCtx.beginPath();
        bumpCtx.moveTo(colX - 8, y - 6);
        bumpCtx.lineTo(colX + 8, y + 6);
        bumpCtx.stroke();
      }
    });

    const diffTexture = new THREE.CanvasTexture(diffCanvas);
    diffTexture.wrapS = THREE.RepeatWrapping;
    diffTexture.wrapT = THREE.RepeatWrapping;
    diffTexture.repeat.set(2, 1);
    diffTexture.colorSpace = THREE.SRGBColorSpace;

    const bumpTexture = new THREE.CanvasTexture(bumpCanvas);
    bumpTexture.wrapS = THREE.RepeatWrapping;
    bumpTexture.wrapT = THREE.RepeatWrapping;
    bumpTexture.repeat.set(2, 1);

    return { diffTexture, bumpTexture };
  };

  // High-Resolution Procedural Engraved Texture with Real Depth & Relief (Virola)
  const generateEngravedTextures = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 2048;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    const bumpCanvas = document.createElement('canvas');
    bumpCanvas.width = 2048;
    bumpCanvas.height = 512;
    const bumpCtx = bumpCanvas.getContext('2d');

    if (!ctx || !bumpCtx) return null;

    // 1. Realistic brushed alpaca silver metallic base
    const grad = ctx.createLinearGradient(0, 0, 2048, 0);
    grad.addColorStop(0.0, '#cbd5e1');
    grad.addColorStop(0.2, '#f8fafc');
    grad.addColorStop(0.35, '#e2e8f0');
    grad.addColorStop(0.5, '#ffffff');
    grad.addColorStop(0.65, '#e2e8f0');
    grad.addColorStop(0.85, '#f8fafc');
    grad.addColorStop(1.0, '#cbd5e1');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 2048, 512);

    bumpCtx.fillStyle = '#808080'; // Neutral midpoint
    bumpCtx.fillRect(0, 0, 2048, 512);

    // 2. Micro fine horizontal lathed/brushed rings
    ctx.fillStyle = 'rgba(100, 116, 139, 0.08)';
    for (let y = 0; y < 512; y += 4) {
      ctx.fillRect(0, y, 2048, 1.5);
    }

    // 3. Upper and lower embossed relief bands (guardas cinceladas)
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(0, 48);
    ctx.lineTo(2048, 48);
    ctx.moveTo(0, 464);
    ctx.lineTo(2048, 464);
    ctx.stroke();

    bumpCtx.strokeStyle = '#202020';
    bumpCtx.lineWidth = 6;
    bumpCtx.beginPath();
    bumpCtx.moveTo(0, 48);
    bumpCtx.lineTo(2048, 48);
    bumpCtx.moveTo(0, 464);
    bumpCtx.lineTo(2048, 464);
    bumpCtx.stroke();

    // Secondary inner frame hairlines
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 3;
    ctx.strokeRect(0, 68, 2048, 0);
    ctx.strokeRect(0, 444, 2048, 0);

    // Decorative edge motifs along top and bottom perimeter
    if (virolaStyle === 'flores') {
      ctx.fillStyle = '#334155';
      bumpCtx.fillStyle = '#101010';
      for (let x = 40; x < 2048; x += 96) {
        // Petal floral embossing
        for (let r = 0; r < 4; r++) {
          const angle = (r * Math.PI) / 2;
          const ox = Math.cos(angle) * 12;
          const oy = Math.sin(angle) * 12;
          ctx.beginPath();
          ctx.arc(x + ox, 26 + oy, 5, 0, Math.PI * 2);
          ctx.fill();
          bumpCtx.beginPath();
          bumpCtx.arc(x + ox, 26 + oy, 5, 0, Math.PI * 2);
          bumpCtx.fill();

          ctx.beginPath();
          ctx.arc(x + ox, 486 + oy, 5, 0, Math.PI * 2);
          ctx.fill();
          bumpCtx.beginPath();
          bumpCtx.arc(x + ox, 486 + oy, 5, 0, Math.PI * 2);
          bumpCtx.fill();
        }
      }
    } else if (virolaStyle === 'pampa') {
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 4;
      bumpCtx.strokeStyle = '#101010';
      bumpCtx.lineWidth = 4;
      for (let x = 30; x < 2048; x += 70) {
        // Traditional Inca / Pampa diamond greca
        ctx.strokeRect(x, 14, 24, 20);
        ctx.strokeRect(x, 478, 24, 20);
        bumpCtx.strokeRect(x, 14, 24, 20);
        bumpCtx.strokeRect(x, 478, 24, 20);
      }
    }

    // 4. Central Ornamental Inscription Plaque (Chapa central cincelada)
    // Front face centered at x = 1024
    const plaqueW = 1400;
    const plaqueH = 320;
    const plaqueX = (2048 - plaqueW) / 2;
    const plaqueY = (512 - plaqueH) / 2;

    // Plaque background with beveled border
    ctx.fillStyle = '#f8fafc';
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.roundRect(plaqueX, plaqueY, plaqueW, plaqueH, 24);
    ctx.fill();
    ctx.stroke();

    bumpCtx.fillStyle = '#c0c0c0'; // slightly raised plaque
    bumpCtx.strokeStyle = '#1a1a1a'; // deep groove outline
    bumpCtx.lineWidth = 8;
    bumpCtx.beginPath();
    bumpCtx.roundRect(plaqueX, plaqueY, plaqueW, plaqueH, 24);
    bumpCtx.fill();
    bumpCtx.stroke();

    // Secondary interior filigree boundary
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 3;
    ctx.strokeRect(plaqueX + 22, plaqueY + 22, plaqueW - 44, plaqueH - 44);

    // Side motifs on plaque (Sun, Fleur, Laurel, Pampa)
    ctx.font = '54px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const leftMotifX = plaqueX + 110;
    const rightMotifX = plaqueX + plaqueW - 110;
    const motifY = 256;

    let motifSymbol = '☀️';
    if (motif === 'flor') motifSymbol = '⚜️';
    else if (motif === 'laurel') motifSymbol = '🌿';
    else if (motif === 'pampa') motifSymbol = '◈';

    ctx.fillText(motifSymbol, leftMotifX, motifY);
    ctx.fillText(motifSymbol, rightMotifX, motifY);

    // 5. Deep Chiseled Text Inscription
    const displayText = engravingText.trim() || 'MATEMON';
    let chosenFont = 'bold 96px "Plus Jakarta Sans", sans-serif';
    if (fontStyle === 'cursiva') {
      chosenFont = 'italic bold 108px "Playfair Display", Georgia, serif';
    } else if (fontStyle === 'gotica') {
      chosenFont = 'bold 90px "JetBrains Mono", monospace';
    }

    ctx.font = chosenFont;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // Deep chisel groove (shadow effect)
    ctx.fillStyle = '#0f172a';
    ctx.shadowColor = '#020617';
    ctx.shadowBlur = 4;
    ctx.shadowOffsetX = 2;
    ctx.shadowOffsetY = 2;
    ctx.fillText(displayText, 1024, 256);

    // Highlight rim on chisel bevel
    ctx.shadowColor = 'transparent';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
    ctx.fillText(displayText, 1023, 254);

    // Deep impression on bump map for light specular catching
    bumpCtx.font = chosenFont;
    bumpCtx.textAlign = 'center';
    bumpCtx.textBaseline = 'middle';
    bumpCtx.fillStyle = '#101010'; // Inset cut
    bumpCtx.fillText(displayText, 1024, 256);

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.ClampToEdgeWrapping;
    texture.repeat.set(1, 1);
    texture.needsUpdate = true;

    const bumpTexture = new THREE.CanvasTexture(bumpCanvas);
    bumpTexture.wrapS = THREE.RepeatWrapping;
    bumpTexture.wrapT = THREE.ClampToEdgeWrapping;
    bumpTexture.repeat.set(1, 1);
    bumpTexture.needsUpdate = true;

    return { texture, bumpTexture };
  };

  // High-Resolution Procedural Yerba Mate Mound Texture (crushed leaves, stems & dust)
  const generateYerbaTexture = () => {
    const size = 512;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    // Organic forest olive ground
    ctx.fillStyle = '#22381e';
    ctx.fillRect(0, 0, size, size);

    // Flaked yerba leaves ("hoja molida")
    for (let i = 0; i < 4000; i++) {
      const x = Math.random() * size;
      const y = Math.random() * size;
      const w = 2 + Math.random() * 5;
      const h = 1.5 + Math.random() * 3.5;
      const rot = Math.random() * Math.PI;

      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);

      const colorRoll = Math.random();
      if (colorRoll > 0.6) {
        ctx.fillStyle = '#3a5f2d'; // bright cured leaf
      } else if (colorRoll > 0.25) {
        ctx.fillStyle = '#1e331a'; // deep toasted leaf
      } else {
        ctx.fillStyle = '#8f925b'; // white yerba stem fleck ("palo")
      }

      ctx.fillRect(-w / 2, -h / 2, w, h);
      ctx.restore();
    }

    // Natural yerba dust ("polvillo") mist
    ctx.fillStyle = 'rgba(74, 98, 54, 0.15)';
    ctx.fillRect(0, 0, size, size);

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(3, 3);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Detect software WebGL per Three.js skill
    const gl = document.createElement('canvas').getContext('webgl2');
    const isSoftwareGl = (() => {
      if (!gl) return true;
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
      const gpu = String(gl.getParameter(param));
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    })();

    const width = container.clientWidth || 600;
    const height = container.clientHeight || 500;

    // 1. Scene
    const scene = new THREE.Scene();
    sceneRef.current = scene;
    scene.background = new THREE.Color(0x0b1120); // Luxury midnight slate

    // 2. Camera with pleasant portrait focal length
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 2.1, 4.4);
    cameraRef.current = camera;

    // 3. Renderer with ACESFilmicToneMapping & RoomEnvironment
    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
      alpha: true,
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25; // Rich contrast and specular sparkle
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    rendererRef.current = renderer;

    container.appendChild(renderer.domElement);

    // 4. Generate Studio HDR Environment Map for Realistic Alpaca Metal Reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    pmremGenerator.compileEquirectangularShader();
    const roomEnv = new RoomEnvironment();
    const envTexture = pmremGenerator.fromScene(roomEnv).texture;
    scene.environment = envTexture;

    // 5. OrbitControls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.minDistance = 2.0;
    controls.maxDistance = 6.0;
    controls.maxPolarAngle = Math.PI / 2 + 0.08; // prevent extreme bottom clipping
    controls.target.set(0, 0.7, 0);
    controlsRef.current = controls;

    // 6. Direct Three-Point Studio Lighting Rig
    // Warm Key Light (Sun-like artisanal spotlight)
    const keyLight = new THREE.DirectionalLight(0xfff5eb, 3.2);
    keyLight.position.set(4, 6, 4.5);
    keyLight.castShadow = !isSoftwareGl;
    if (!isSoftwareGl) {
      keyLight.shadow.mapSize.width = 2048;
      keyLight.shadow.mapSize.height = 2048;
      keyLight.shadow.radius = 2;
      keyLight.shadow.bias = -0.0004;
      keyLight.shadow.camera.near = 0.5;
      keyLight.shadow.camera.far = 15;
    }
    scene.add(keyLight);

    // Cool Fill Light (Soft sky bounce)
    const fillLight = new THREE.DirectionalLight(0xbae6fd, 1.4);
    fillLight.position.set(-5, 3, 2.5);
    scene.add(fillLight);

    // Back / Rim Light (Edge metallic gloss)
    const rimLight = new THREE.DirectionalLight(0xfef08a, 2.4);
    rimLight.position.set(0, 5, -4.5);
    scene.add(rimLight);

    // Overhead soft fill
    const topLight = new THREE.PointLight(0xffffff, 1.2, 10);
    topLight.position.set(0, 4, 0);
    scene.add(topLight);

    // 7. Luxury Exhibition Pedestal & Soft Ground Contact Shadow
    const pedestalGroup = new THREE.Group();
    scene.add(pedestalGroup);

    // Matte Warm Earth Display Plinth matching #5C5346 / #AFD5AA
    const plinthGeo = new THREE.CylinderGeometry(1.65, 1.75, 0.12, 64);
    const plinthMat = new THREE.MeshStandardMaterial({
      color: 0x3b342b,
      roughness: 0.85,
      metalness: 0.1,
    });
    const plinthMesh = new THREE.Mesh(plinthGeo, plinthMat);
    plinthMesh.position.y = -0.06;
    plinthMesh.receiveShadow = !isSoftwareGl;
    pedestalGroup.add(plinthMesh);

    // Brushed sage-alpaca accent ring around pedestal
    const plinthRingGeo = new THREE.TorusGeometry(1.68, 0.02, 16, 64);
    const plinthRingMat = new THREE.MeshStandardMaterial({
      color: 0xafd5aa,
      roughness: 0.35,
      metalness: 0.72,
    });
    const plinthRingMesh = new THREE.Mesh(plinthRingGeo, plinthRingMat);
    plinthRingMesh.rotation.x = Math.PI / 2;
    plinthRingMesh.position.y = -0.01;
    pedestalGroup.add(plinthRingMesh);

    // Radial gradient contact shadow
    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = 256;
    shadowCanvas.height = 256;
    const sCtx = shadowCanvas.getContext('2d');
    if (sCtx) {
      const sGrad = sCtx.createRadialGradient(128, 128, 10, 128, 128, 120);
      sGrad.addColorStop(0, 'rgba(0, 0, 0, 0.85)');
      sGrad.addColorStop(0.4, 'rgba(0, 0, 0, 0.45)');
      sGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      sCtx.fillStyle = sGrad;
      sCtx.fillRect(0, 0, 256, 256);
    }
    const shadowTexture = new THREE.CanvasTexture(shadowCanvas);
    const contactShadowGeo = new THREE.PlaneGeometry(2.4, 2.4);
    const contactShadowMat = new THREE.MeshBasicMaterial({
      map: shadowTexture,
      transparent: true,
      opacity: 0.8,
      depthWrite: false,
    });
    const contactShadowMesh = new THREE.Mesh(contactShadowGeo, contactShadowMat);
    contactShadowMesh.rotation.x = -Math.PI / 2;
    contactShadowMesh.position.y = 0.005;
    scene.add(contactShadowMesh);

    // 8. Mate Group
    const mateGroup = new THREE.Group();
    mateGroupRef.current = mateGroup;
    scene.add(mateGroup);

    // A. Sculpted Organic Leather Body (High-segment Lathe Curve)
    const points: THREE.Vector2[] = [];
    if (model === 'cuia') {
      // Brazilian cuia (narrow waist with wide crown)
      points.push(new THREE.Vector2(0.38, 0.0));
      points.push(new THREE.Vector2(0.48, 0.18));
      points.push(new THREE.Vector2(0.66, 0.45));
      points.push(new THREE.Vector2(0.74, 0.75));
      points.push(new THREE.Vector2(0.56, 1.15));
      points.push(new THREE.Vector2(0.78, 1.48));
      points.push(new THREE.Vector2(0.84, 1.55));
    } else if (model === 'camionero') {
      // Uruguayan / Argentine Camionero (broad, grounded, open mouth)
      points.push(new THREE.Vector2(0.46, 0.0));
      points.push(new THREE.Vector2(0.72, 0.28));
      points.push(new THREE.Vector2(0.85, 0.68));
      points.push(new THREE.Vector2(0.82, 1.15));
      points.push(new THREE.Vector2(0.79, 1.32));
    } else if (model === 'torpedo') {
      // Uruguayan Torpedo (tapered bullet silhouette)
      points.push(new THREE.Vector2(0.36, 0.0));
      points.push(new THREE.Vector2(0.58, 0.38));
      points.push(new THREE.Vector2(0.72, 0.85));
      points.push(new THREE.Vector2(0.66, 1.28));
      points.push(new THREE.Vector2(0.61, 1.38));
    } else {
      // Imperial (prestigious Argentine curve)
      points.push(new THREE.Vector2(0.42, 0.0));
      points.push(new THREE.Vector2(0.70, 0.32));
      points.push(new THREE.Vector2(0.78, 0.76));
      points.push(new THREE.Vector2(0.68, 1.22));
      points.push(new THREE.Vector2(0.66, 1.32));
    }

    const leatherTex = generateLeatherTextures();
    if (leatherTex) {
      leatherDiffuseTexRef.current = leatherTex.diffTexture;
      leatherBumpTexRef.current = leatherTex.bumpTexture;
    }

    const bodyGeo = new THREE.LatheGeometry(points, 72);
    const bodyMat = new THREE.MeshStandardMaterial({
      map: leatherTex?.diffTexture || undefined,
      bumpMap: leatherTex?.bumpTexture || undefined,
      bumpScale: 0.035,
      roughness: 0.58,
      metalness: 0.06,
    });
    const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
    bodyMesh.castShadow = !isSoftwareGl;
    bodyMesh.receiveShadow = !isSoftwareGl;
    bodyMeshRef.current = bodyMesh;
    mateGroup.add(bodyMesh);

    // B. High-End Chiseled Alpaca Virola (Crown Rim)
    const engravedTextures = generateEngravedTextures();
    if (engravedTextures) {
      virolaTextureRef.current = engravedTextures.texture;
      virolaBumpTextureRef.current = engravedTextures.bumpTexture;
    }

    const topRadius = points[points.length - 1].x;
    const virolaHeight = 0.38;
    const virolaGeo = new THREE.CylinderGeometry(
      topRadius + 0.038,
      topRadius + 0.018,
      virolaHeight,
      96,
      1,
      true
    );

    const isGoldVirola = virolaStyle === 'sol';
    const virolaMat = new THREE.MeshStandardMaterial({
      color: isGoldVirola ? 0xffea9f : 0xf1f5f9,
      metalness: 0.96,
      roughness: 0.16,
      map: engravedTextures?.texture || undefined,
      bumpMap: engravedTextures?.bumpTexture || undefined,
      bumpScale: 0.025,
      side: THREE.DoubleSide,
    });
    const virolaMesh = new THREE.Mesh(virolaGeo, virolaMat);
    virolaMesh.position.y = points[points.length - 1].y - 0.08;
    virolaMesh.castShadow = !isSoftwareGl;
    virolaMeshRef.current = virolaMesh;
    mateGroup.add(virolaMesh);

    // Rounded mirror-polished alpaca top rim lip
    const topLipGeo = new THREE.TorusGeometry(topRadius + 0.032, 0.032, 24, 96);
    const lipMat = new THREE.MeshStandardMaterial({
      color: isGoldVirola ? 0xffdf80 : 0xf8fafc,
      metalness: 0.98,
      roughness: 0.12,
    });
    const topLipMesh = new THREE.Mesh(topLipGeo, lipMat);
    topLipMesh.rotation.x = Math.PI / 2;
    topLipMesh.position.y = virolaMesh.position.y + virolaHeight / 2;
    mateGroup.add(topLipMesh);

    // C. Photorealistic Yerba Infusion with Steeped Crater & "Montañita"
    const yerbaGroup = new THREE.Group();
    mateGroup.add(yerbaGroup);

    const yerbaTex = generateYerbaTexture();
    const yerbaBaseRadius = topRadius * 0.92;

    // Sculpted organic yerba mound
    const yerbaGeo = new THREE.CylinderGeometry(yerbaBaseRadius * 0.88, yerbaBaseRadius, 0.32, 48);
    const yerbaMat = new THREE.MeshStandardMaterial({
      map: yerbaTex || undefined,
      color: 0x2b4624,
      roughness: 0.92,
      metalness: 0.02,
      bumpMap: yerbaTex || undefined,
      bumpScale: 0.06,
    });
    const yerbaMesh = new THREE.Mesh(yerbaGeo, yerbaMat);
    yerbaMesh.position.set(0.02, topLipMesh.position.y - 0.14, 0.02);
    yerbaMesh.rotation.z = 0.15; // Sloped dry mountain ("montañita seca")
    yerbaGroup.add(yerbaMesh);

    // Steeped crater water foam ("espuma verde")
    const foamGeo = new THREE.CircleGeometry(yerbaBaseRadius * 0.42, 32);
    const foamMat = new THREE.MeshStandardMaterial({
      color: 0x3d6630,
      roughness: 0.3,
      metalness: 0.4,
    });
    const foamMesh = new THREE.Mesh(foamGeo, foamMat);
    foamMesh.rotation.x = -Math.PI / 2 + 0.2;
    foamMesh.position.set(-0.16, topLipMesh.position.y - 0.12, -0.06);
    yerbaGroup.add(foamMesh);

    // D. Curved Surgical-Grade Alpaca Bombilla Straw with Filter Spoon
    const bombillaGroup = new THREE.Group();
    bombillaGroup.position.set(-0.16, topLipMesh.position.y - 0.2, -0.08);

    // Smooth spline curve for ergonomic mouthpiece curve
    const bombillaCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0), // filter base submerged in yerba
      new THREE.Vector3(0.04, 0.45, 0.02),
      new THREE.Vector3(0.12, 0.95, 0.06),
      new THREE.Vector3(0.28, 1.45, 0.12),
      new THREE.Vector3(0.55, 1.82, 0.18), // elegant outward bend for mouthpiece
    ]);

    const tubeGeo = new THREE.TubeGeometry(bombillaCurve, 64, 0.03, 24, false);
    const bombillaMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      metalness: 0.98,
      roughness: 0.12,
    });
    const tubeMesh = new THREE.Mesh(tubeGeo, bombillaMat);
    tubeMesh.castShadow = !isSoftwareGl;
    bombillaGroup.add(tubeMesh);

    // Polished gold cooling rings (anillos disipadores de calor)
    const coolingRingGeo = new THREE.TorusGeometry(0.042, 0.014, 16, 32);
    const coolingRingMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      metalness: 0.95,
      roughness: 0.18,
    });
    const ring1 = new THREE.Mesh(coolingRingGeo, coolingRingMat);
    ring1.rotation.x = Math.PI / 2;
    ring1.position.set(0.26, 1.38, 0.11);
    bombillaGroup.add(ring1);

    const ring2 = new THREE.Mesh(coolingRingGeo, coolingRingMat);
    ring2.rotation.x = Math.PI / 2;
    ring2.position.set(0.29, 1.44, 0.125);
    bombillaGroup.add(ring2);

    // Traditional Slotted Spoon Filter ("Cuchara Ranurada")
    const spoonGeo = new THREE.CylinderGeometry(0.09, 0.07, 0.06, 32);
    spoonGeo.scale(1.2, 0.5, 1.8);
    const spoonMesh = new THREE.Mesh(spoonGeo, bombillaMat);
    spoonMesh.position.set(0, 0.02, 0);
    bombillaGroup.add(spoonMesh);

    mateGroup.add(bombillaGroup);

    // E. Realistic Leather Reinforced 4 Base Tabs with Brass Rivet Domes
    const legGroup = new THREE.Group();
    for (let i = 0; i < 4; i++) {
      const angle = (i * Math.PI) / 2 + Math.PI / 4;
      const legDist = 0.38;

      // Sculpted curved leather tab
      const tabGeo = new THREE.CylinderGeometry(0.08, 0.12, 0.24, 24);
      const tabMat = new THREE.MeshStandardMaterial({
        color: bodyMat.color,
        roughness: 0.7,
        metalness: 0.08,
      });
      const tabMesh = new THREE.Mesh(tabGeo, tabMat);
      tabMesh.position.set(Math.cos(angle) * legDist, 0.12, Math.sin(angle) * legDist);
      tabMesh.rotation.y = angle;
      tabMesh.castShadow = !isSoftwareGl;
      legGroup.add(tabMesh);

      // Polished brass structural rivet dome ("remache de alpaca/bronce")
      const rivetGeo = new THREE.SphereGeometry(0.026, 16, 16);
      const rivetMat = new THREE.MeshStandardMaterial({
        color: 0xf59e0b,
        metalness: 0.95,
        roughness: 0.15,
      });
      const rivetMesh = new THREE.Mesh(rivetGeo, rivetMat);
      rivetMesh.position.set(Math.cos(angle) * (legDist + 0.075), 0.16, Math.sin(angle) * (legDist + 0.075));
      legGroup.add(rivetMesh);
    }
    mateGroup.add(legGroup);

    // Position mate grounded on pedestal
    mateGroup.position.y = 0.02;

    // Animation Render Loop
    let animationFrameId: number;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      if (autoRotate && controlsRef.current) {
        mateGroup.rotation.y += 0.005;
      }

      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    // Responsive Canvas Resize
    const handleResize = () => {
      if (!container || !renderer || !camera) return;
      const newWidth = container.clientWidth;
      const newHeight = container.clientHeight;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };
    window.addEventListener('resize', handleResize);

    // Cleanup resources
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      pmremGenerator.dispose();
      envTexture.dispose();
      controls.dispose();
      renderer.dispose();
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [model]);

  // Update Engraved Texture dynamically when text, font, motif, or virolaStyle changes
  useEffect(() => {
    if (!virolaMeshRef.current) return;
    const newTex = generateEngravedTextures();
    if (newTex) {
      if (virolaTextureRef.current) virolaTextureRef.current.dispose();
      if (virolaBumpTextureRef.current) virolaBumpTextureRef.current.dispose();

      virolaTextureRef.current = newTex.texture;
      virolaBumpTextureRef.current = newTex.bumpTexture;

      const mat = virolaMeshRef.current.material as THREE.MeshStandardMaterial;
      mat.map = newTex.texture;
      mat.bumpMap = newTex.bumpTexture;
      mat.color.set(virolaStyle === 'sol' ? 0xffea9f : 0xf1f5f9);
      mat.needsUpdate = true;
    }
  }, [engravingText, fontStyle, motif, virolaStyle]);

  // Update Leather Texture & Color dynamically
  useEffect(() => {
    if (!bodyMeshRef.current) return;
    const newLeather = generateLeatherTextures();
    if (newLeather) {
      if (leatherDiffuseTexRef.current) leatherDiffuseTexRef.current.dispose();
      if (leatherBumpTexRef.current) leatherBumpTexRef.current.dispose();

      leatherDiffuseTexRef.current = newLeather.diffTexture;
      leatherBumpTexRef.current = newLeather.bumpTexture;

      const mat = bodyMeshRef.current.material as THREE.MeshStandardMaterial;
      mat.map = newLeather.diffTexture;
      mat.bumpMap = newLeather.bumpTexture;
      mat.needsUpdate = true;
    }
  }, [leatherColor]);

  // Focus Virola Inspection
  const handleFocusVirola = () => {
    if (!cameraRef.current || !controlsRef.current) return;
    setAutoRotate(false);
    setInspectFocus('virola');
    cameraRef.current.position.set(0, 1.45, 2.3);
    controlsRef.current.target.set(0, 1.25, 0);
  };

  const handleResetCamera = () => {
    if (!cameraRef.current || !controlsRef.current) return;
    setInspectFocus('overall');
    cameraRef.current.position.set(0, 2.1, 4.4);
    controlsRef.current.target.set(0, 0.7, 0);
  };

  return (
    <div
      className={`relative w-full rounded-2xl overflow-hidden bg-gradient-to-b from-[#2D2821] via-[#3A332B] to-[#23201B] border border-[#5C5346]/45 shadow-2xl flex flex-col ${
        isModal ? 'h-full min-h-[380px]' : 'h-[350px] sm:h-[480px] lg:h-[520px]'
      }`}
    >
      {/* 3D Viewport Header Overlay */}
      <div className="absolute top-3 inset-x-3 sm:top-4 sm:inset-x-4 z-20 flex items-center justify-between pointer-events-none">
        <div className="bg-[#2D2821]/90 backdrop-blur-md px-2.5 sm:px-3.5 py-1.5 rounded-xl border border-[#5C5346]/60 shadow-lg flex items-center gap-1.5 sm:gap-2 pointer-events-auto">
          <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#AFD5AA] shrink-0" />
          <span className="font-display text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#FFFCF7]">
            Visor 3D Studio HD
          </span>
          <span className="hidden sm:inline text-[10px] font-bold px-1.5 py-0.2 rounded bg-[#AFD5AA]/20 text-[#AFD5AA] font-mono border border-[#AFD5AA]/35">
            PBR
          </span>
        </div>

        <div className="flex items-center gap-2 pointer-events-auto">
          {onClose && (
            <button
              onClick={onClose}
              className="p-2 text-[#FFFCF7] hover:bg-[#5C5346] bg-[#2D2821]/85 backdrop-blur-md rounded-xl border border-[#5C5346]/60 cursor-pointer shadow-md"
              title="Tancar vista 3D"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* WebGL Canvas Mount Container */}
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* 3D Dock Controls Bar */}
      <div className="absolute bottom-3 inset-x-3 sm:bottom-4 sm:inset-x-4 z-20 pointer-events-none">
        <div className="max-w-xl mx-auto bg-[#2D2821]/92 backdrop-blur-md border border-[#5C5346]/60 rounded-xl p-2 sm:p-2.5 shadow-2xl flex flex-wrap items-center justify-between gap-2 sm:gap-3 pointer-events-auto">
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <button
              onClick={() => setAutoRotate(!autoRotate)}
              className={`px-2.5 sm:px-3 py-1.5 text-[11px] sm:text-xs font-medium rounded-lg border flex items-center gap-1 sm:gap-1.5 cursor-pointer ${
                autoRotate
                  ? 'bg-[#AFD5AA] text-[#2D2821] font-bold border-[#AFD5AA] shadow-xs'
                  : 'bg-[#5C5346]/45 text-[#FFFCF7] border-[#5C5346]/60 hover:bg-[#5C5346]/70'
              }`}
            >
              <RotateCw className="w-3.5 h-3.5" />
              <span>{autoRotate ? '360°' : 'Pausa'}</span>
            </button>

            <button
              onClick={handleFocusVirola}
              className={`px-2.5 sm:px-3 py-1.5 text-[11px] sm:text-xs font-medium rounded-lg border flex items-center gap-1 sm:gap-1.5 cursor-pointer ${
                inspectFocus === 'virola'
                  ? 'bg-[#5C5346] text-[#FFFCF7] font-bold border-[#AFD5AA]/60 shadow-xs'
                  : 'bg-[#5C5346]/45 text-[#FFFCF7] border-[#5C5346]/60 hover:bg-[#5C5346]/70'
              }`}
            >
              <ZoomIn className="w-3.5 h-3.5" />
              <span>Cincelat</span>
            </button>

            <button
              onClick={handleResetCamera}
              className="px-2 sm:px-2.5 py-1.5 text-xs font-medium text-[#FFFCF7] hover:bg-[#5C5346]/70 bg-[#5C5346]/45 rounded-lg border border-[#5C5346]/60 cursor-pointer"
              title="Restablir càmera"
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="text-right ml-auto">
            <span className="hidden sm:block text-[10px] text-[#FFFCF7]/70 font-mono">Arrossega per girar</span>
            <span className="font-mono text-xs font-bold text-[#AFD5AA] tabular-nums">
              {formatPrice(totalPriceEur, currency)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
