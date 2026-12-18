/**
 * 摸魚三缺一 · 3D 牌桌場景
 * Three.js：翠絨牌桌、胡桃木框、玉背象牙麻將牌、四風羅盤、
 * 牌牆、牌河、副露、立直手牌與歌廳風燈光。
 */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { getFaceCanvas, getBackCanvas } from './tilefaces.js';
import {
  makeFeltCanvas,
  makeRugCanvas,
  makeMedallionCanvas,
  makeGlowCanvas,
  makeHaloCanvas,
  makeWoodCanvas,
} from './textures.js';

const TILE_W = 0.56;
const TILE_H = 0.78;
const TILE_T = 0.28;
const HAND_STEP = 0.535;
const HAND_Z = 3.8;
const HAND_DRAWN_GAP = 0.17;
const OPP_STEP = 0.48;
const OPP_Z = 3.83;
const OPP_SCALE = 0.84;
const MELD_SCALE = 0.8;
const MELD_STEP = 0.44;
const MELD_Z = 3.13;
const RIVER_COLS = 7;
const RIVER_STEP_X = 0.455;
const RIVER_STEP_Z = 0.365;
const RIVER_START_Z = 1.55;
const RIVER_SCALE = 0.74;
const WALL_SCALE = 0.47;
const WALL_R = 1.055;
const WALL_STEP = 0.22;
const FELT_Y = 0.03;
const FLOOR_Y = -2.04;

const TAU = Math.PI * 2;
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

function roundedShapePath(path, w, h, r) {
  const x = -w / 2;
  const y = -h / 2;
  const rr = Math.min(r, w / 2, h / 2);
  path.moveTo(x + rr, y);
  path.lineTo(x + w - rr, y);
  path.quadraticCurveTo(x + w, y, x + w, y + rr);
  path.lineTo(x + w, y + h - rr);
  path.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
  path.lineTo(x + rr, y + h);
  path.quadraticCurveTo(x, y + h, x, y + h - rr);
  path.lineTo(x, y + rr);
  path.quadraticCurveTo(x, y, x + rr, y);
  return path;
}

function roundedShape(w, h, r) {
  return roundedShapePath(new THREE.Shape(), w, h, r);
}

function roundedRingShape(ow, oh, or, iw, ih, ir) {
  const shape = roundedShape(ow, oh, or);
  const hole = new THREE.Path();
  roundedShapePath(hole, iw, ih, ir);
  shape.holes.push(hole);
  return shape;
}

function canvasTexture(canvas, anisotropy = 1, srgb = true) {
  const t = new THREE.CanvasTexture(canvas);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = anisotropy;
  t.needsUpdate = true;
  return t;
}

function localToWorld(v, x, z) {
  const a = (v * Math.PI) / 2;
  const c = Math.cos(a);
  const s = Math.sin(a);
  return [x * c + z * s, -x * s + z * c];
}

function idsFromTypes(types) {
  const copies = new Array(34).fill(0);
  return types.map((t) => t * 4 + copies[t]++);
}

function showcaseView() {
  const handTypes = [0, 1, 2, 3, 4, 5, 10, 11, 12, 16, 16, 19, 20, 21, 23, 23, 17];
  const hand = idsFromTypes(handTypes);
  const mk = (types) => idsFromTypes(types);
  const discards = [
    mk([27, 9, 22, 15, 33, 4, 18, 30, 13, 7, 25, 32]),
    mk([28, 32, 13, 1, 24, 17, 6]),
    mk([26, 12, 30, 3, 20, 31, 14, 8]),
    mk([29, 17, 2, 21, 10, 33, 15, 6]),
  ];
  return {
    handNo: 1,
    dealer: 0,
    teamMode: true,
    turn: 0,
    phase: 'discard',
    wallCount: 41,
    hand,
    drawnTileId: hand[hand.length - 1],
    drawnFromKong: false,
    melds: [
      [],
      [
        { kind: 'peng', tile: 28, tiles: [28, 28, 28], concealed: false, from: 0 },
        { kind: 'chow', tile: 9, tiles: [9, 10, 11], concealed: false, from: 0 },
      ],
      [],
      [
        { kind: 'chow', tile: 4, tiles: [4, 5, 6], concealed: false, from: 2 },
        { kind: 'angang', tile: 31, tiles: [31, 31, 31, 31], concealed: true, from: 3 },
      ],
    ],
    discards,
    handCounts: [17, 10, 16, 10],
    scores: [12, -4, 7, -15],
    lastDiscard: { seat: 2, tileId: discards[2][discards[2].length - 1], tileType: 8 },
    discardCount: 31,
    selfActions: { canHu: false, angang: [], addGang: [] },
    claimOptions: null,
    logs: [],
    result: null,
  };
}

export class MahjongScene {
  constructor(canvas, { onTileClick } = {}) {
    this.canvas = canvas;
    this.onTileClick = onTileClick || (() => {});
    this.cameraMode = 'hero';
    this.userYaw = 0;
    this.hoveredTileId = null;
    this.selectedTileId = null;
    this.handMap = new Map();
    this.handTileObjects = [];
    this.tilePool = [];
    this.tileUsed = 0;
    this.wallMeshes = [];
    this.wallCount = 0;
    this.lastView = null;
    this.lastMeta = null;
    this.pointerDown = null;
    this.pointerMoved = false;
    this.isDragging = false;
    this.reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches || false;
    this.lite = new URLSearchParams(location.search).has('lite');
    this.lastT = 0;
    this.time = 0;
    this.cameraGoal = { pos: new THREE.Vector3(5, 6, 10), target: new THREE.Vector3(0, 0, 0) };
    this.arrowTarget = 0;
    this.arrowAngle = 0;
    this.initialized = false;
  }

  init() {
    if (this.initialized) return;
    this.initialized = true;
    const renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    this.renderer = renderer;
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(this.lite ? 0.5 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.04;
    renderer.shadowMap.enabled = !this.lite;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    this.maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());

    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.Fog(0x1a0709, 25, 44);
    this.camera = new THREE.PerspectiveCamera(37, 1, 0.1, 100);
    this.camera.position.copy(this.cameraGoal.pos);
    this.camera.lookAt(this.cameraGoal.target);

    this.root = new THREE.Group();
    this.scene.add(this.root);
    this.tilesGroup = new THREE.Group();
    this.root.add(this.tilesGroup);
    this.wallGroup = new THREE.Group();
    this.root.add(this.wallGroup);

    this._buildMaterials();
    this._buildLights();
    this._buildTable();
    this._buildCenterpiece();
    this._buildWall();
    this._buildDust();
    this._buildLamps();
    this._buildMarkers();

    this._buildPointer();
    this._resize();
    window.addEventListener('resize', () => this._resize());
    if (window.ResizeObserver) {
      this._resizeObserver = new ResizeObserver(() => this._resize());
      this._resizeObserver.observe(this.canvas);
    }
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) this.lastT = 0;
    });
    this._bindPointerEvents();
    renderer.setAnimationLoop((t) => this._tick(t));
    this.setCameraMode('hero');
  }

  _buildMaterials() {
    const aniso = this.maxAniso;
    this.faceMats = [];
    for (let t = 0; t < 34; t++) {
      const tex = canvasTexture(getFaceCanvas(t), aniso);
      this.faceMats.push(
        new THREE.MeshStandardMaterial({
          map: tex,
          roughness: 0.36,
          metalness: 0.0,
          alphaTest: 0.08,
          emissive: new THREE.Color(0xffffff),
          emissiveMap: tex,
          emissiveIntensity: 0.055,
        }),
      );
    }
    const backTex = canvasTexture(getBackCanvas(), aniso);
    this.backMat = new THREE.MeshStandardMaterial({
      map: backTex,
      roughness: 0.34,
      metalness: 0.08,
      alphaTest: 0.08,
      emissive: new THREE.Color(0xffffff),
      emissiveMap: backTex,
      emissiveIntensity: 0.035,
    });
    this.ivoryMat = new THREE.MeshStandardMaterial({ color: 0xf2e6cf, roughness: 0.43, metalness: 0.01 });
    this.backBodyMat = new THREE.MeshStandardMaterial({ color: 0x0c584e, roughness: 0.34, metalness: 0.08 });

    const woodTex = canvasTexture(makeWoodCanvas(), aniso);
    this.woodMat = new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.46, metalness: 0.1 });
    this.woodDarkMat = new THREE.MeshStandardMaterial({ color: 0x1e0b09, roughness: 0.56, metalness: 0.12 });
    this.goldMat = new THREE.MeshStandardMaterial({
      color: 0xd8ae66,
      roughness: 0.27,
      metalness: 0.86,
      emissive: 0x5c3a12,
      emissiveIntensity: 0.16,
    });
    this.arrowMat = new THREE.MeshStandardMaterial({
      color: 0xeac27a,
      roughness: 0.24,
      metalness: 0.78,
      emissive: 0x7d4e17,
      emissiveIntensity: 0.36,
    });

    const feltTex = canvasTexture(makeFeltCanvas(), aniso);
    this.feltMat = new THREE.MeshStandardMaterial({ map: feltTex, roughness: 0.94, metalness: 0.0 });
    const rugTex = canvasTexture(makeRugCanvas(), aniso);
    this.rugMat = new THREE.MeshStandardMaterial({ map: rugTex, roughness: 0.96, metalness: 0.0 });
    this.floorMat = new THREE.MeshStandardMaterial({ color: 0x16070a, roughness: 0.9, metalness: 0.05 });
    const medallionTex = canvasTexture(makeMedallionCanvas(), aniso);
    this.medallionMat = new THREE.MeshStandardMaterial({
      map: medallionTex,
      roughness: 0.38,
      metalness: 0.28,
      emissive: 0x20160a,
      emissiveIntensity: 0.14,
    });

    this.glowTex = canvasTexture(makeGlowCanvas(), 1);
    this.haloTex = canvasTexture(makeHaloCanvas(), 1);
    this.whiteGlowTex = canvasTexture(
      makeGlowCanvas('rgba(255,255,255,1)', 'rgba(255,210,150,0)'),
      1,
    );

    this.tileBodyGeo = new RoundedBoxGeometry(TILE_W, TILE_T, TILE_H, 3, 0.065);
    this.faceGeo = new THREE.PlaneGeometry(TILE_W * 0.955, TILE_H * 0.972);
    this.markerGeo = new THREE.PlaneGeometry(1, 1);
  }

  _buildLights() {
    const hemi = new THREE.HemisphereLight(0xffe8ce, 0x200809, 0.85);
    this.scene.add(hemi);
    this.hemi = hemi;

    const key = new THREE.DirectionalLight(0xffe1bb, 2.35);
    key.position.set(4.6, 11.5, 6.0);
    key.target.position.set(0, 0, 0.3);
    key.castShadow = !this.lite;
    const shadowSize = window.innerWidth < 760 || this.lite ? 1024 : 2048;
    key.shadow.mapSize.set(shadowSize, shadowSize);
    key.shadow.camera.left = -7.5;
    key.shadow.camera.right = 7.5;
    key.shadow.camera.top = 7.5;
    key.shadow.camera.bottom = -7.5;
    key.shadow.camera.near = 1;
    key.shadow.camera.far = 32;
    key.shadow.bias = -0.0005;
    key.shadow.normalBias = 0.025;
    key.shadow.radius = 2.4;
    this.scene.add(key, key.target);
    this.keyLight = key;

    const cool = new THREE.DirectionalLight(0x86b3ff, 0.62);
    cool.position.set(-6.5, 5.5, -6.5);
    cool.target.position.set(0, 0, 0);
    this.scene.add(cool, cool.target);

    const spot = new THREE.SpotLight(0xffd7a2, 420, 34, Math.PI / 4.4, 0.72, 1.65);
    spot.position.set(-2.4, 10.5, 2.0);
    spot.target.position.set(0, 0, 0.4);
    this.scene.add(spot, spot.target);
    this.spotLight = spot;
  }

  _buildTable() {
    // 巨型地毯與深色地面
    const rug = new THREE.Mesh(new THREE.CircleGeometry(8.8, 96), this.rugMat);
    rug.rotation.x = -Math.PI / 2;
    rug.position.y = FLOOR_Y + 0.01;
    rug.receiveShadow = true;
    this.root.add(rug);
    const floor = new THREE.Mesh(new THREE.CircleGeometry(45, 64), this.floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = FLOOR_Y;
    floor.receiveShadow = true;
    this.root.add(floor);

    // 胡桃木桌身
    const slab = new THREE.Mesh(new RoundedBoxGeometry(10.86, 0.66, 10.86, 4, 0.42), this.woodMat);
    slab.position.y = -0.35;
    slab.castShadow = true;
    slab.receiveShadow = true;
    this.root.add(slab);

    // 立體木框
    const frameGeo = new THREE.ExtrudeGeometry(roundedRingShape(10.94, 10.94, 0.58, 9.68, 9.68, 0.18), {
      depth: 0.16,
      bevelEnabled: true,
      bevelThickness: 0.035,
      bevelSize: 0.035,
      bevelSegments: 2,
      curveSegments: 18,
    });
    frameGeo.rotateX(-Math.PI / 2);
    const frame = new THREE.Mesh(frameGeo, this.woodMat);
    frame.position.y = FELT_Y + 0.105;
    frame.castShadow = true;
    frame.receiveShadow = true;
    this.root.add(frame);

    // 金質腰線
    const trimGeo = new THREE.ExtrudeGeometry(roundedRingShape(11.04, 11.04, 0.62, 10.85, 10.85, 0.53), {
      depth: 0.045,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.012,
      bevelSegments: 1,
      curveSegments: 18,
    });
    trimGeo.rotateX(-Math.PI / 2);
    const trim = new THREE.Mesh(trimGeo, this.goldMat);
    trim.position.y = -0.095;
    trim.castShadow = true;
    this.root.add(trim);

    const trimTopGeo = new THREE.ExtrudeGeometry(roundedRingShape(10.96, 10.96, 0.59, 10.85, 10.85, 0.54), {
      depth: 0.035,
      bevelEnabled: false,
      curveSegments: 18,
    });
    trimTopGeo.rotateX(-Math.PI / 2);
    const trimTop = new THREE.Mesh(trimTopGeo, this.goldMat);
    trimTop.position.y = FELT_Y + 0.29;
    this.root.add(trimTop);

    // 翠絨桌面
    const felt = new THREE.Mesh(new THREE.PlaneGeometry(9.78, 9.78), this.feltMat);
    felt.rotation.x = -Math.PI / 2;
    felt.position.y = FELT_Y;
    felt.receiveShadow = true;
    this.root.add(felt);
    const feltShadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(9.6, 9.6),
      new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.0 }),
    );
    feltShadowPlane.position.y = FELT_Y + 0.001;
    feltShadowPlane.rotation.x = -Math.PI / 2;
    this.root.add(feltShadowPlane);

    // 底座
    const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(3.7, 2.7, 1.3, 48), this.woodDarkMat);
    pedestal.position.y = -0.68 - 0.65;
    pedestal.castShadow = true;
    pedestal.receiveShadow = true;
    this.root.add(pedestal);
    for (const [y, r] of [
      [-0.72, 3.72],
      [-1.9, 2.78],
    ]) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.055, 10, 72), this.goldMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = y;
      ring.castShadow = true;
      this.root.add(ring);
    }
  }

  _buildCenterpiece() {
    const med = new THREE.Mesh(new THREE.CircleGeometry(0.75, 72), this.medallionMat);
    med.rotation.x = -Math.PI / 2;
    med.position.y = FELT_Y + 0.022;
    med.receiveShadow = true;
    this.root.add(med);

    const torus = new THREE.Mesh(new THREE.TorusGeometry(0.766, 0.026, 12, 80), this.goldMat);
    torus.rotation.x = Math.PI / 2;
    torus.position.y = FELT_Y + 0.04;
    torus.castShadow = true;
    this.root.add(torus);

    const arrowShape = new THREE.Shape();
    arrowShape.moveTo(0, -0.55);
    arrowShape.lineTo(-0.115, -0.22);
    arrowShape.lineTo(-0.034, -0.22);
    arrowShape.lineTo(-0.034, 0.3);
    arrowShape.lineTo(0.034, 0.3);
    arrowShape.lineTo(0.034, -0.22);
    arrowShape.lineTo(0.115, -0.22);
    arrowShape.closePath();
    const arrowGeo = new THREE.ExtrudeGeometry(arrowShape, {
      depth: 0.03,
      bevelEnabled: true,
      bevelThickness: 0.008,
      bevelSize: 0.008,
      bevelSegments: 1,
    });
    arrowGeo.rotateX(-Math.PI / 2);
    this.arrowGroup = new THREE.Group();
    this.arrowGroup.position.y = FELT_Y + 0.075;
    const arrow = new THREE.Mesh(arrowGeo, this.arrowMat);
    arrow.castShadow = true;
    this.arrowGroup.add(arrow);
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.06, 16, 12), this.arrowMat);
    cap.position.y = 0.04;
    this.arrowGroup.add(cap);
    this.root.add(this.arrowGroup);

    // 四顆方向小寶石
    const gemColors = [0xffc76b, 0x93d5ff, 0xffa377, 0xb7e8c4];
    this.gems = [];
    for (let i = 0; i < 4; i++) {
      const rgb = new THREE.Color(gemColors[i]);
      const mat = new THREE.MeshStandardMaterial({
        color: rgb,
        roughness: 0.2,
        metalness: 0.2,
        emissive: rgb,
        emissiveIntensity: 0.42,
      });
      const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.055, 0), mat);
      const [x, z] = localToWorld(i, 0, 1.055 - 0.31);
      gem.position.set(x, FELT_Y + 0.045, z);
      gem.rotation.y = (i * Math.PI) / 4;
      this.root.add(gem);
      this.gems.push({ mesh: gem, mat });
    }
  }

  _buildWall() {
    const tileGeo = this.tileBodyGeo;
    for (let i = 0; i < 72; i++) {
      const g = new THREE.Group();
      const body = new THREE.Mesh(tileGeo, this.backBodyMat);
      body.receiveShadow = true;
      const cap = new THREE.Mesh(this.faceGeo, this.backMat);
      cap.rotation.x = -Math.PI / 2;
      cap.position.y = TILE_T / 2 + 0.004;
      g.add(body, cap);
      const columnOrdinal = i % 36;
      const layer = Math.floor(i / 36);
      const side = columnOrdinal % 4;
      const col = Math.floor(columnOrdinal / 4);
      const localX = (col - 4) * WALL_STEP;
      const a = (side * Math.PI) / 2;
      const c = Math.cos(a);
      const s = Math.sin(a);
      g.position.set(localX * c + WALL_R * s, FELT_Y + 0.075 + layer * 0.137, -localX * s + WALL_R * c);
      g.rotation.order = 'YXZ';
      g.rotation.y = a;
      g.scale.setScalar(WALL_SCALE);
      g.visible = false;
      g.userData.layer = layer;
      this.wallGroup.add(g);
      this.wallMeshes.push(g);
    }
  }

  _buildDust() {
    const count = 140;
    const positions = new Float32Array(count * 3);
    this.dustData = [];
    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 17;
      const y = 0.25 + Math.random() * 7.2;
      const z = (Math.random() - 0.5) * 13 - 1;
      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;
      this.dustData.push({
        x,
        y,
        z,
        phase: Math.random() * TAU,
        speed: 0.07 + Math.random() * 0.13,
        sway: 0.25 + Math.random() * 0.6,
      });
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.PointsMaterial({
      map: this.glowTex,
      color: 0xffd594,
      size: 0.085,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    });
    this.dust = new THREE.Points(geo, mat);
    this.dust.frustumCulled = false;
    this.root.add(this.dust);
  }

  _buildLamps() {
    this.lampLights = [];
    for (const side of [-1, 1]) {
      const g = new THREE.Group();
      g.position.set(side * 6.55, FLOOR_Y, -2.7);
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.5, 0.22, 24), this.goldMat);
      base.position.y = 0.11;
      g.add(base);
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.085, 5.2, 16), this.goldMat);
      pole.position.y = 2.65;
      g.add(pole);
      const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.11, 0.16, 20), this.goldMat);
      collar.position.y = 4.38;
      g.add(collar);
      const orbMat = new THREE.MeshStandardMaterial({
        color: 0xffc77d,
        emissive: 0xff9838,
        emissiveIntensity: 3.1,
        roughness: 0.24,
        metalness: 0.0,
      });
      const orb = new THREE.Mesh(new THREE.SphereGeometry(0.28, 24, 18), orbMat);
      orb.position.y = 4.78;
      g.add(orb);
      const halo = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: this.glowTex,
          color: 0xffc17a,
          transparent: true,
          opacity: 0.7,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        }),
      );
      halo.scale.setScalar(3.8);
      halo.position.y = 4.78;
      g.add(halo);
      const light = new THREE.PointLight(0xffb36c, 36, 10, 2);
      light.position.y = 4.78;
      g.add(light);
      this.lampLights.push({ orbMat, haloMat: halo.material, light, phase: side === -1 ? 0 : 1.7 });
      this.root.add(g);
    }
  }

  _buildMarkers() {
    const makeMarker = (w, h) => {
      const mat = new THREE.MeshBasicMaterial({
        map: this.haloTex,
        transparent: true,
        opacity: 0.6,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        color: 0xffc46a,
      });
      const mesh = new THREE.Mesh(this.markerGeo, mat);
      mesh.rotation.x = -Math.PI / 2;
      mesh.scale.set(w, h, 1);
      mesh.position.y = FELT_Y + 0.038;
      mesh.visible = false;
      mesh.renderOrder = 1;
      this.root.add(mesh);
      return mesh;
    };
    this.selectionMarker = makeMarker(0.78, 1.05);
    this.lastDiscardMarker = makeMarker(0.62, 0.86);
    this.lastDiscardMarker.material.opacity = 0.38;
  }

  _buildPointer() {
    this.raycaster = new THREE.Raycaster();
    this.pointerNdc = new THREE.Vector2();
  }

  // ------------------------------------------------------------------
  // 牌的池化與配置
  // ------------------------------------------------------------------
  _acquireTile() {
    let g = this.tilePool[this.tileUsed];
    if (!g) {
      g = new THREE.Group();
      const body = new THREE.Mesh(this.tileBodyGeo, this.ivoryMat);
      body.castShadow = true;
      body.receiveShadow = true;
      const cap = new THREE.Mesh(this.faceGeo, this.faceMats[0]);
      cap.rotation.x = -Math.PI / 2;
      cap.position.y = TILE_T / 2 + 0.004;
      cap.receiveShadow = true;
      g.add(body, cap);
      g.userData = { body, cap, hidden: false, type: 0 };
      this.tilesGroup.add(g);
      this.tilePool.push(g);
    }
    this.tileUsed++;
    g.visible = true;
    g.scale.setScalar(1);
    g.rotation.order = 'YXZ';
    g.rotation.set(0, 0, 0);
    g.userData.tileId = null;
    g.userData.baseY = 0;
    g.userData.lift = 0;
    g.userData.liftGoal = 0;
    g.userData.interactive = false;
    return g;
  }

  _styleTile(g, type, hidden) {
    if (g.userData.hidden === hidden && g.userData.type === type) {
      g.userData.body.material = hidden ? this.backBodyMat : this.ivoryMat;
      g.userData.cap.material = hidden ? this.backMat : this.faceMats[type];
      return;
    }
    g.userData.hidden = hidden;
    g.userData.type = type;
    g.userData.body.material = hidden ? this.backBodyMat : this.ivoryMat;
    g.userData.cap.material = hidden ? this.backMat : this.faceMats[type];
  }

  _placeTile(g, localX, localY, localZ, v, { scale = 1, standing = false, type = 0, hidden = false } = {}) {
    const a = (v * Math.PI) / 2;
    const c = Math.cos(a);
    const s = Math.sin(a);
    g.position.set(localX * c + localZ * s, localY, -localX * s + localZ * c);
    g.scale.setScalar(scale);
    g.rotation.order = 'YXZ';
    g.rotation.set(standing ? OPP_PITCH : 0, a, 0);
    g.userData.baseY = localY;
    g.userData.lift = 0;
    g.userData.liftGoal = 0;
    g.userData.localX = localX;
    g.userData.localZ = localZ;
    g.userData.visualSeat = v;
    this._styleTile(g, type, hidden);
    g.visible = true;
  }

  _resetTiles() {
    for (const g of this.tilePool) g.visible = false;
    this.tileUsed = 0;
    this.handMap.clear();
    this.handTileObjects = [];
    this.selectionMarker.visible = false;
    this.lastDiscardMarker.visible = false;
  }

  _setWallCount(count) {
    this.wallCount = clamp(count, 0, 72);
    for (let i = 0; i < this.wallMeshes.length; i++) {
      this.wallMeshes[i].visible = i < this.wallCount;
    }
  }

  _setArrowSeat(absoluteSeat, mySeat) {
    const visual = (((absoluteSeat - mySeat) % 4) + 4) % 4;
    this.arrowTarget = (visual * Math.PI) / 2;
    // 讓指針用最短路徑轉到目標方位
    let diff = this.arrowTarget - this.arrowAngle;
    while (diff > Math.PI) diff -= TAU;
    while (diff < -Math.PI) diff += TAU;
    this.arrowTarget = this.arrowAngle + diff;
  }

  renderView(view, meta = {}) {
    if (!this.initialized) return;
    const mySeat = ((meta.youSeat ?? 0) % 4 + 4) % 4;
    this.lastView = view;
    this.lastMeta = meta;
    this._resetTiles();
    this._setWallCount(view.wallCount ?? 0);
    this._setArrowSeat(
      view.phase === 'over' && view.result?.winner != null ? view.result.winner : view.turn,
      mySeat,
    );

    // 1) 各家手牌、副露與牌河
    for (let abs = 0; abs < 4; abs++) {
      const v = (((abs - mySeat) % 4) + 4) % 4;
      const a = v * Math.PI / 2;

      if (abs === mySeat) {
        // 自己的手牌：讓摸到的牌放在最右邊，和其餘手牌之間留一道小空隙
        const hand = view.hand || [];
        const drawn = view.drawnTileId != null && hand.includes(view.drawnTileId) ? view.drawnTileId : null;
        const rest = drawn != null ? hand.filter((id) => id !== drawn) : hand.slice();
        const ordered = drawn != null ? [...rest, drawn] : rest;
        const n = ordered.length;
        const hasGap = drawn != null && n > 1;
        const totalW = (n - 1) * HAND_STEP + (hasGap ? HAND_DRAWN_GAP : 0);
        const startX = -totalW / 2;
        ordered.forEach((id, i) => {
          const g = this._acquireTile();
          const x = startX + i * HAND_STEP + (hasGap && i === n - 1 ? HAND_DRAWN_GAP : 0);
          const type = Math.floor(id / 4);
          this._placeTile(g, x, FELT_Y + TILE_T / 2 + 0.012, HAND_Z, v, {
            type,
            hidden: false,
          });
          g.userData.tileId = id;
          g.userData.interactive = true;
          this.handMap.set(id, g);
          this.handTileObjects.push(g);
        });
      } else {
        // 對家、上家、下家：手牌蓋在桌上，只露出玉綠色牌背
        const count = view.handCounts?.[abs] ?? 16;
        const totalW = Math.max(0, count - 1) * OPP_STEP;
        const startX = -totalW / 2;
        for (let i = 0; i < count; i++) {
          const g = this._acquireTile();
          this._placeTile(g, startX + i * OPP_STEP, FELT_Y + (TILE_T * OPP_SCALE) / 2 + 0.012, OPP_Z, v, {
            scale: OPP_SCALE,
            hidden: true,
            type: 0,
          });
        }
      }

      // 副露：攤在桌面靠手牌的一列
      const melds = view.melds?.[abs] || [];
      if (melds.length > 0) {
        // 先算總寬度，置中排列
        let totalUnits = 0;
        for (const m of melds) {
          const tiles = m.tiles || [];
          totalUnits += Math.max(1, tiles.length);
        }
        const totalW = (totalUnits - 1) * MELD_STEP + Math.max(0, melds.length - 1) * 0.12;
        let cursor = -totalW / 2;
        for (const meld of melds) {
          const tiles = meld.tiles || [];
          for (let j = 0; j < tiles.length; j++) {
            const g = this._acquireTile();
            const typeVal = tiles[j];
            const hiddenTile = typeVal == null;
            const type = hiddenTile ? 0 : typeVal;
            this._placeTile(g, cursor, FELT_Y + (TILE_T * MELD_SCALE) / 2 + 0.012, MELD_Z, v, {
              scale: MELD_SCALE,
              type,
              hidden: hiddenTile,
            });
            g.userData.isMeld = true;
            g.userData.meldKind = meld.kind;
            cursor += MELD_STEP;
          }
          cursor += 0.12;
        }
      }

      // 牌河：每行 7 張，往自己的方向堆疊
      const river = view.discards?.[abs] || [];
      for (let i = 0; i < river.length; i++) {
        const col = i % RIVER_COLS;
        const row = Math.floor(i / RIVER_COLS);
        const x = (col - (RIVER_COLS - 1) / 2) * RIVER_STEP_X;
        const z = RIVER_START_Z + row * RIVER_STEP_Z + (row % 2 === 0 ? 0 : 0);
        const g = this._acquireTile();
        const id = river[i];
        this._placeTile(g, x, FELT_Y + (TILE_T * RIVER_SCALE) / 2 + 0.013, z, v, {
          scale: RIVER_SCALE,
          type: Math.floor(id / 4),
          hidden: false,
        });
        g.userData.isDiscard = true;
        g.userData.absSeat = abs;
        g.userData.riverIndex = i;
      }
    }

    // 2) 上一張打出牌的提示光圈
    const last = view.lastDiscard;
    if (last && !view.claimOptions) {
      const i = view.discards?.[last.seat]?.indexOf(last.tileId) ?? -1;
      if (i >= 0) {
        const v = (((last.seat - mySeat) % 4) + 4) % 4;
        const col = i % RIVER_COLS;
        const row = Math.floor(i / RIVER_COLS);
        const x = (col - (RIVER_COLS - 1) / 2) * RIVER_STEP_X;
        const z = RIVER_START_Z + row * RIVER_STEP_Z;
        const [wx, wz] = localToWorld(v, x, z);
        this.lastDiscardMarker.position.set(wx, FELT_Y + 0.038, wz);
        this.lastDiscardMarker.rotation.z = -(v * Math.PI) / 2;
        this.lastDiscardMarker.visible = true;
      }
    }

    // 3) 保留選取狀態（若選取的牌还在手牌中）
    if (this.selectedTileId != null && !this.handMap.has(this.selectedTileId)) {
      this.selectedTileId = null;
      this.selectionMarker.visible = false;
    }
    this._syncSelectionMarker();
  }

  _syncSelectionMarker() {
    const g = this.selectedTileId != null ? this.handMap.get(this.selectedTileId) : null;
    if (!g) {
      this.selectionMarker.visible = false;
      return;
    }
    this.selectionMarker.visible = true;
    this.selectionMarker.position.x = g.position.x;
    this.selectionMarker.position.z = g.position.z;
    this.selectionMarker.position.y = FELT_Y + 0.038;
  }

  setSelectedTile(tileId) {
    this.selectedTileId = tileId != null && this.handMap.has(tileId) ? tileId : null;
    this._syncSelectionMarker();
  }

  setHoveredTile(tileId) {
    this.hoveredTileId = tileId;
  }

  /** ambient：hero / lobby / room。清空實戰手牌，擺出一桌陳列用的漂亮牌型。 */
  setAmbient(mode = 'hero') {
    if (!this.initialized) return;
    this.cameraMode = mode === 'lobby' || mode === 'room' ? mode : 'hero';
    this.userYaw = 0;
    this.selectedTileId = null;
    this.hoveredTileId = null;
    this.handTileObjects = [];
    this.handMap.clear();
    const view = showcaseView();
    this.lastView = view;
    this.lastMeta = { youSeat: 0 };
    this.renderView(view, { youSeat: 0 });
    // 陳列模式不能點選手牌
    for (const g of this.handTileObjects) g.userData.interactive = false;
    this.handTileObjects = [];
    this._updateCameraGoal(true);
    this.canvas.style.cursor = 'grab';
  }

  setGameView(view, meta) {
    if (!this.initialized) return;
    const wasGame = this.cameraMode === 'game';
    this.cameraMode = 'game';
    if (!wasGame) this.userYaw = 0;
    this.renderView(view, meta);
    if (!wasGame) this._updateCameraGoal(true);
    else this._updateCameraGoal(false);
  }

  setCameraMode(mode) {
    if (!this.initialized) return;
    const wasGame = this.cameraMode === 'game';
    this.cameraMode = mode === 'game' ? 'game' : mode === 'lobby' ? 'lobby' : 'hero';
    if (this.cameraMode !== 'game' || !wasGame) this.userYaw = 0;
    this._updateCameraGoal(true);
  }

  resetCamera() {
    this.userYaw = 0;
  }

  _baseCamera(mode, aspect) {
    if (mode === 'hero') {
      const fit = Math.max(1, 0.98 / Math.max(aspect, 0.35));
      return {
        pos: new THREE.Vector3(4.9 * fit, 5.65 * fit, 9.35 * fit),
        target: new THREE.Vector3(-0.45, 0.05, 0.15),
        fov: 36,
      };
    }
    if (mode === 'lobby' || mode === 'room') {
      const fit = Math.max(1, 1.03 / Math.max(aspect, 0.35));
      return {
        pos: new THREE.Vector3(0.2, 9.0 * fit, 10.7 * fit),
        target: new THREE.Vector3(0.0, 0.0, 0.25),
        fov: 38,
      };
    }
    // 實戰牌桌：讓整張桌子、四家與近端手牌完整入鏡
    const fit = Math.max(1, 1.06 / Math.max(aspect, 0.35));
    return {
      pos: new THREE.Vector3(0, 10.35 * fit, 11.35 * fit),
      target: new THREE.Vector3(0, -0.18, 0.34),
      fov: 38,
    };
  }

  _updateCameraGoal(immediate = false) {
    const w = this.width || window.innerWidth;
    const h = this.height || window.innerHeight;
    const aspect = w / Math.max(1, h);
    const base = this._baseCamera(this.cameraMode, aspect);
    this.cameraGoal.base = base;
    this.cameraGoal.pos.copy(base.pos);
    this.cameraGoal.target.copy(base.target);
    this.camera.fov = base.fov;
    this.camera.updateProjectionMatrix();
    if (immediate) {
      this.camera.position.copy(base.pos);
      this.camera.lookAt(base.target);
    }
  }

  _resize() {
    if (!this.renderer) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.width = w;
    this.height = h;
    this.renderer.setPixelRatio(this.lite ? 0.5 : Math.min(window.devicePixelRatio || 1, w < 760 ? 1.8 : 2));
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / Math.max(1, h);
    this._updateCameraGoal(false);
  }

  // ------------------------------------------------------------------
  // 指標互動：拖曳旋轉視角、點擊手牌
  // ------------------------------------------------------------------
  _bindPointerEvents() {
    const el = this.canvas;
    el.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      this.pointerDown = { x: e.clientX, y: e.clientY, yaw: this.userYaw };
      this.pointerMoved = false;
      this.isDragging = true;
      el.style.cursor = 'grabbing';
      try {
        el.setPointerCapture(e.pointerId);
      } catch {
        /* ignore */
      }
    });
    el.addEventListener('pointermove', (e) => {
      if (this.pointerDown) {
        const dx = e.clientX - this.pointerDown.x;
        const dy = e.clientY - this.pointerDown.y;
        if (Math.abs(dx) + Math.abs(dy) > 5) this.pointerMoved = true;
        if (this.pointerMoved) {
          const limit = this.cameraMode === 'game' ? 0.5 : 0.62;
          this.userYaw = clamp(this.pointerDown.yaw - dx * 0.0036, -limit, limit);
        }
        return;
      }
      this._updateHover(e);
    });
    const endPointer = (e, cancelled = false) => {
      if (!this.pointerDown) return;
      const moved = this.pointerMoved;
      this.pointerDown = null;
      this.pointerMoved = false;
      this.isDragging = false;
      el.style.cursor = this.cameraMode === 'game' ? 'default' : 'grab';
      try {
        el.releasePointerCapture(e.pointerId);
      } catch {
        /* ignore */
      }
      if (!moved && !cancelled) this._handleClick(e);
      else this._updateHover(e);
    };
    el.addEventListener('pointerup', (e) => endPointer(e, false));
    el.addEventListener('pointercancel', (e) => endPointer(e, true));
    el.addEventListener('pointerleave', () => {
      if (!this.pointerDown) {
        this.hoveredTileId = null;
      }
    });
    el.addEventListener('dblclick', () => {
      this.userYaw = 0;
    });
    el.addEventListener(
      'wheel',
      (e) => {
        // 不攔截頁面捲動；只有真的在牌桌畫布上滾動時才避免縮放
        if (this.cameraMode === 'game') e.preventDefault();
      },
      { passive: false },
    );
  }

  _raycast(e) {
    if (!this.handTileObjects.length) return null;
    const rect = this.canvas.getBoundingClientRect();
    this.pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    this.pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.pointerNdc, this.camera);
    const hits = this.raycaster.intersectObjects(this.handTileObjects, true);
    for (const hit of hits) {
      let o = hit.object;
      while (o && o.userData?.tileId == null) o = o.parent;
      if (o && o.userData.tileId != null) return o;
    }
    return null;
  }

  _updateHover(e) {
    if (this.cameraMode !== 'game') {
      this.hoveredTileId = null;
      this.canvas.style.cursor = 'grab';
      return;
    }
    const hit = this._raycast(e);
    this.hoveredTileId = hit ? hit.userData.tileId : null;
    this.canvas.style.cursor = hit ? 'pointer' : 'grab';
  }

  _handleClick(e) {
    if (this.cameraMode !== 'game') return;
    const hit = this._raycast(e);
    if (hit && hit.userData.tileId != null) {
      this.onTileClick(hit.userData.tileId);
      this._updateHover(e);
    }
  }

  /** 回傳手牌在畫面座標中的位置（供 E2E 與除錯使用）。 */
  projectTile(tileId) {
    const g = this.handMap.get(tileId);
    if (!g || !this.camera) return null;
    const rect = this.canvas.getBoundingClientRect();
    const p = new THREE.Vector3();
    g.getWorldPosition(p);
    p.y += 0.02;
    p.project(this.camera);
    return {
      x: rect.left + (p.x * 0.5 + 0.5) * rect.width,
      y: rect.top + (-p.y * 0.5 + 0.5) * rect.height,
      visible: p.z < 1,
    };
  }

  // ------------------------------------------------------------------
  // 每幀更新
  // ------------------------------------------------------------------
  _tick(ms) {
    if (document.hidden) return;
    const t = ms / 1000;
    const dt = this.lastT ? Math.min(0.05, t - this.lastT) : 0.016;
    this.lastT = t;
    this.time = t;

    // 相機：平滑移動 + 小幅呼吸 + 拖曳偏移
    const base = this.cameraGoal.base || this._baseCamera(this.cameraMode, 1.6);
    const sway = this.reducedMotion ? 0 : Math.sin(t * 0.17) * (this.cameraMode === 'game' ? 0.012 : 0.032);
    const yaw = this.userYaw + sway;
    const offset = new THREE.Vector3().subVectors(base.pos, base.target);
    offset.applyAxisAngle(new THREE.Vector3(0, 1, 0), yaw);
    const goalPos = new THREE.Vector3().addVectors(base.target, offset);
    const k = 1 - Math.exp(-dt * 3.6);
    if (this.camera.position.distanceTo(goalPos) > 0.008) {
      this.camera.position.lerp(goalPos, k);
    } else {
      this.camera.position.copy(goalPos);
    }
    this.camera.lookAt(base.target);
    this.camera.updateMatrixWorld();

    // 羅盤指針
    const ka = 1 - Math.exp(-dt * 5.5);
    if (Math.abs(this.arrowAngle - this.arrowTarget) > 0.002) {
      this.arrowAngle += (this.arrowTarget - this.arrowAngle) * ka;
    } else this.arrowAngle = this.arrowTarget;
    if (this.arrowGroup) this.arrowGroup.rotation.y = this.arrowAngle;
    if (this.gems) {
      for (let i = 0; i < this.gems.length; i++) {
        const g = this.gems[i];
        g.mesh.rotation.y += dt * 0.35;
        g.mat.emissiveIntensity = 0.35 + 0.15 * Math.sin(t * 1.3 + i * 1.4);
      }
    }

    // 手牌抬升（選取、滑過）與金色光暈
    if (this.handTileObjects.length > 0) {
      const kl = 1 - Math.exp(-dt * 15);
      for (const g of this.handTileObjects) {
        const id = g.userData.tileId;
        let goal = 0;
        if (id === this.selectedTileId) goal = 0.17;
        else if (id === this.hoveredTileId) goal = 0.055;
        g.userData.lift += (goal - g.userData.lift) * kl;
        g.position.y = g.userData.baseY + g.userData.lift;
      }
    }
    if (this.selectionMarker.visible) {
      const g = this.selectedTileId != null ? this.handMap.get(this.selectedTileId) : null;
      if (g) {
        this.selectionMarker.position.x = g.position.x;
        this.selectionMarker.position.z = g.position.z;
        this.selectionMarker.material.opacity = 0.68 + 0.18 * Math.sin(t * 4.2);
      }
    }
    if (this.lastDiscardMarker.visible) {
      this.lastDiscardMarker.material.opacity = 0.33 + 0.13 * Math.sin(t * 2.6 + 0.5);
    }

    // 金粉漂浮
    if (this.dust) {
      const arr = this.dust.geometry.attributes.position.array;
      for (let i = 0; i < this.dustData.length; i++) {
        const d = this.dustData[i];
        let y = d.y + t * d.speed * (this.reducedMotion ? 0 : 1);
        if (y > 7.8) y = 0.2 + ((y - 0.2) % 7.6);
        arr[i * 3] = d.x + Math.sin(t * 0.32 + d.phase) * d.sway;
        arr[i * 3 + 1] = y;
        arr[i * 3 + 2] = d.z + Math.cos(t * 0.25 + d.phase) * d.sway * 0.7;
      }
      this.dust.geometry.attributes.position.needsUpdate = true;
    }
    // 燈光呼吸
    if (this.lampLights) {
      for (const l of this.lampLights) {
        const f = 0.88 + 0.12 * Math.sin(t * 2.1 + l.phase) * Math.sin(t * 0.8 + l.phase * 2);
        l.orbMat.emissiveIntensity = 2.9 * f + 0.2;
        l.haloMat.opacity = 0.68 * f + 0.12;
        l.light.intensity = 42 * f;
      }
    }

    this.renderer.render(this.scene, this.camera);
  }
}
