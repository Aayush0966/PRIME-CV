import * as T from 'three';
import { frame } from './story';

export function createStudio(host: HTMLElement, ready: (visible: boolean) => void) {
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('webgl2', { alpha: true, antialias: true });
  if (!context) return;
  const renderer = new T.WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  const world = new T.Scene();
  const camera = new T.PerspectiveCamera(32, 1, 0.1, 30);
  const key = new T.DirectionalLight(0xfff6e8, 1.85);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.radius = 3;
  Object.assign(key.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3, near: 0.1, far: 16 });
  key.shadow.normalBias = 0.005;
  key.shadow.bias = -0.00025;
  const fill = new T.HemisphereLight(0xfffaff, 0xffebdc, 1.63);
  const rim = new T.DirectionalLight(0xbfefff, 0.55);
  rim.position.set(4, 3, 1);
  world.add(key, fill, rim);
  const ground = new T.Mesh(
    new T.PlaneGeometry(20, 20),
    new T.ShadowMaterial({ opacity: 0.13, color: 0x442509 }),
  );
  ground.position.z = -0.44;
  ground.receiveShadow = true;
  world.add(ground);
  const folio = new T.Group();
  world.add(folio);
  function mesh(geometry: T.BufferGeometry, colour: string) {
    const obj = new T.Mesh(
      geometry,
      new T.MeshStandardMaterial({ color: colour, roughness: 0.78, side: T.DoubleSide }),
    );
    obj.castShadow = obj.receiveShadow = true;
    folio.add(obj);
    return obj;
  }
  function cut(points: number[][], colour: string) {
    const shape = new T.Shape(points.map(([x, y]) => new T.Vector2(x, y)));
    return mesh(
      new T.ExtrudeGeometry(shape, {
        depth: 0.018,
        bevelThickness: 0.005,
        bevelSize: 0.008,
        bevelSegments: 3,
      }),
      colour,
    );
  }
  const folder = cut(
    [
      [-1.11, -1.52],
      [1.11, -1.52],
      [1.11, 1.48],
      [-0.21, 1.48],
      [-0.35, 1.63],
      [-1.11, 1.63],
    ],
    '#ff591b',
  );
  const liner = mesh(new T.BoxGeometry(2.07, 2.89, 0.019), '#086260');
  const alternatives = [-1, 1].map(() => mesh(new T.PlaneGeometry(2, 2.8275), '#ffffff'));
  const h = (2 * 377) / 800;
  const sheets = [1, 0, -1].map(() => mesh(new T.PlaneGeometry(2, h + 0.001), '#fffdf8'));
  // A swept wire with a return behind the paper and a polished front loop.
  const wire = new T.CatmullRomCurve3(
    [
      [-0.092, -0.34, -0.016],
      [-0.092, 0.01, -0.016],
      [-0.07, 0.06, 0.016],
      [0, 0.08, 0.034],
      [0.07, 0.055, 0.04],
      [0.09, 0.008, 0.04],
      [0.09, -0.34, 0.04],
      [0.066, -0.398, 0.04],
      [0.01, -0.41, 0.04],
      [-0.045, -0.38, 0.04],
      [-0.05, -0.3, 0.04],
      [-0.05, -0.04, 0.04],
    ].map(([x, y, z]) => new T.Vector3(x, y, z)),
  );
  const clip = mesh(new T.TubeGeometry(wire, 96, 0.014, 12, false), '#ac9c82');
  clip.scale.setScalar(0.69);
  Object.assign(clip.material, { metalness: 0.54, roughness: 0.23 });
  const pocket = cut(
    [
      [-1.105, -1.51],
      [1.105, -1.51],
      [1.105, 0.02],
      [0, -0.64],
      [-1.105, 0.02],
    ],
    '#ff702b',
  );
  const flap = cut(
    [
      [-1.1, -1.51],
      [0, -0.55],
      [1.1, -1.51],
    ],
    '#ed4916',
  );
  const seal = mesh(new T.CylinderGeometry(0.155, 0.155, 0.035, 48), '#125250');
  seal.rotation.x = Math.PI / 2;
  const tick = cut(
    [
      [-0.085, 0],
      [-0.065, 0.02],
      [-0.022, -0.02],
      [0.066, 0.064],
      [0.085, 0.044],
      [-0.022, -0.065],
    ],
    '#fffaf2',
  );

  let disposed = false,
    visible = true,
    progress = 0,
    version = 0,
    loaded = false,
    lost = false;
  function render() {
    if (disposed || !visible || document.hidden || lost || !loaded) return;
    const f = frame(progress);
    const distance = (7.15 / f.zoom) * Math.max(1, 1.04 / camera.aspect);
    camera.position.set(distance * Math.sin(f.orbit), distance * f.tilt, distance * Math.cos(f.orbit));
    camera.lookAt(0, 0, 0);
    key.position.set(-3 + f.light * 4, 4, 6);
    folio.rotation.z = f.roll;
    alternatives.forEach((sheet, i) => {
      const side = i ? 1 : -1;
      sheet.visible = f.fan > 0.001;
      sheet.rotation.z = -side * 0.45 * f.fan;
      sheet.position.set(side * 0.71 * f.fan, -0.1 * f.fan, -0.03 + 0.04 * i);
    });
    folder.rotation.z = 0.25 * (1 - f.send) + 0.29 * f.fan;
    folder.position.set(-0.105 * (1 - f.send) - 0.48 * f.fan, 0, -0.23);
    liner.rotation.z = 0.115 * (1 - f.send) - 0.63 * f.fan;
    liner.position.set(0.11 * (1 - f.send) + 0.54 * f.fan, 0, -0.112);
    sheets.forEach((sheet, i) => {
      const offset = 1 - i;
      sheet.position.set(
        offset * 0.26 * f.spread,
        offset * (h + 0.22 * f.spread) + f.send * 0.13,
        0.045 + f.spread * (0.6 - 0.28 * i),
      );
      sheet.rotation.z = offset * 0.09 * f.spread;
    });
    clip.position.copy(sheets[0].position);
    clip.position.x += 0.32;
    clip.position.y += h / 2 - 0.014 * f.spread;
    clip.rotation.z = 0.09 * f.spread;
    pocket.position.set(0, 0, 0.13);
    flap.position.set(0, 0, 0.17);
    seal.position.set(0, -0.62, 0.23);
    tick.position.set(0, -0.62, 0.26);
    for (const item of [pocket, flap, seal, tick]) {
      item.visible = f.send > 0.001;
      item.scale.y = f.send;
      item.position.y = -1.51 + (item.position.y + 1.51) * f.send;
    }
    seal.scale.z = f.send;
    renderer.render(world, camera);
    ready(true);
  }
  function resize() {
    const { clientWidth: w, clientHeight: h } = host;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio, w < 500 ? 1.35 : 1.75));
    renderer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    render();
  }
  const observer = new ResizeObserver(resize);
  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    render();
  });
  function onLost(event: Event) {
    event.preventDefault();
    lost = true;
    ready(false);
  }
  function onRestore() {
    lost = false;
    render();
  }
  canvas.addEventListener('webglcontextlost', onLost);
  canvas.addEventListener('webglcontextrestored', onRestore);
  document.addEventListener('visibilitychange', render);
  host.append(canvas);
  observer.observe(host);
  intersection.observe(host);
  resize();
  return {
    seek(value: number) {
      progress = value;
      render();
    },
    async print(urls: string[]) {
      const id = ++version;
      const images = urls.map((src) => {
        const image = new Image();
        image.src = src;
        return image;
      });
      try {
        await Promise.all(images.map((image) => image.decode()));
      } catch {
        if (id === version) {
          loaded = false;
          ready(false);
        }
        return;
      }
      if (disposed || id !== version) return;
      [...sheets, ...alternatives].forEach(({ material }, i) => {
        const map = new T.Texture(images[i]);
        map.colorSpace = T.SRGBColorSpace;
        map.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 4);
        map.needsUpdate = true;
        material.map?.dispose();
        material.map = map;
        material.needsUpdate = true;
      });
      loaded = true;
      render();
    },
    dispose() {
      disposed = true;
      observer.disconnect();
      intersection.disconnect();
      document.removeEventListener('visibilitychange', render);
      canvas.removeEventListener('webglcontextlost', onLost);
      canvas.removeEventListener('webglcontextrestored', onRestore);
      world.traverse((obj) => {
        if (obj instanceof T.Mesh) {
          obj.geometry.dispose();
          obj.material.map?.dispose();
          obj.material.dispose();
        }
      });
      key.shadow.dispose();
      renderer.dispose();
      canvas.remove();
    },
  };
}
