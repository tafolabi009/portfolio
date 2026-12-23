import { rotation } from './rotation.client';
import * as T from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

function alloy() {
  return new T.ShaderMaterial({
    side: T.DoubleSide,
    vertexShader: `
 varying vec3 n;
 varying vec2 coord;
 varying vec3 pos;
 void main(){
   n=normalize(normalMatrix*normal);
   coord=uv;
   vec4 p=modelViewMatrix*vec4(position,1.);
   pos=p.xyz;
   gl_Position=projectionMatrix*p;
 }`,
    fragmentShader: `
 varying vec3 n;
 varying vec2 coord;
 varying vec3 pos;
 void main(){
   vec3 view=normalize(-pos);
   vec3 N=normalize(n);
   if(dot(N,view)<0.) N=-N;
   vec3 R=reflect(-view,N);
   float edge=pow(1.-max(0.,dot(N,view)),2.);
   float u=coord.y*64.+coord.x*2.;
   float lines=sin(6.283185*u)*(1.-smoothstep(.12,.62,fwidth(u)));
   float soft=smoothstep(-.55,.9,dot(N,normalize(vec3(.65,.8,.28))));
   float band=dot(R,normalize(vec3(-.4,.85,.42)))+.035*lines;
   float glow=exp(-pow(abs(band-.69)*4.,2.));
   float shine=exp(-pow(abs(band-.73)*16.,2.));
   float rear=pow(max(dot(R,normalize(vec3(.7,-.2,-.64))),0.),5.);
   vec3 col=mix(vec3(.023,.036,.068),vec3(.15,.26,.57),soft);
   col+=glow*vec3(.19,.39,.65)+shine*vec3(.52,.54,.67);
   col+=rear*vec3(.19,.86,.94)+edge*vec3(.32,.54,.77);
   col+=pow(max(0.,dot(R,normalize(vec3(-.65,-.45,.3)))),7.)*vec3(.36,.22,.7);
   float lip=pow(abs(cos(coord.y*6.283185)),38.);
   col*=.9+.12*lines;
   col+=lip*vec3(.28,.38,.48)*(.22+.78*soft);
   col*=.67+.33*abs(floor(coord.x)-2.)/2.;
   gl_FragColor=vec4(col,1.);
 }`,
  });
}

export async function mount(canvas, screen, reverse, signal, onPlay) {
  const hero = !screen;
  const loader = new GLTFLoader();
  const [{ scene: model }, texture] = await Promise.all([
    loader.loadAsync('/models/' + (hero ? 'phase' : 'laptop') + '.glb'),
    screen ? new T.TextureLoader().loadAsync(screen) : null,
  ]);
  if (signal.aborted) return;
  const renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: true });
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(hero ? 38 : 31, 1, 0.1, 50);
  camera.position.z = hero ? 11.25 : 10.6;
  const group = new T.Group();
  scene.add(group);
  group.add(model);
  if (hero) {
    model.getObjectByName('Phase').material = alloy();
  } else {
    texture.flipY = false;
    texture.colorSpace = T.SRGBColorSpace;
    texture.anisotropy = 4;
    model.position.y = -1.33;
    model.traverse(o => {
      if (!o.isMesh) return;
      const dark = /Glass|Keys|Well|Border|Port|Lip/.test(o.name);
      o.material =
        o.name === 'Display'
          ? new T.MeshBasicMaterial({ map: texture })
          : new T.MeshStandardMaterial({
              color: dark ? 0x171921 : o.name === 'Pad' ? 0x747c8d : 0x9aa4b6,
              metalness: dark ? 0.17 : 0.47,
              roughness: 0.32,
            });
    });
    scene.add(new T.HemisphereLight(0xf3f6ff, 0x7d8fb3, 1.7));
    for (const [x, y, z, color, power] of [
      [-3, 6, 3, 0xffffff, 2.6],
      [3, 2, -3, 0x8aaaff, 4],
      [2, -3, 4, 0xffffff, 1],
    ]) {
      const light = new T.DirectionalLight(color, power);
      light.position.set(x, y, z);
      scene.add(light);
    }
  }
  const lid = model.getObjectByName('Lid');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let frame,
    lastDraw = 0,
    started,
    active = false,
    px = 0,
    py = 0,
    x = 0,
    y = 0;
  const controls = hero
    ? rotation(canvas, group, reduced, signal, request, onPlay)
    : null;
  function draw(now) {
    frame = null;
    if (!active) return;
    const dt = Math.min(0.05, (now - lastDraw) / 1000);
    lastDraw = now;
    started ??= now;
    const t = reduced.matches ? 0 : (now - started) / 1000;
    x += (px - x) * 0.075;
    y += (py - y) * 0.075;
    if (hero) {
      if (controls.tick(dt)) request();
    } else {
      lid.rotation.x = -0.19 + (reduced.matches ? 0 : 1.62 * Math.exp(-5 * t));
      group.rotation.set(
        0.22 + y * 0.21,
        (reverse ? 0.34 : -0.34) + x * 0.34,
        reverse ? -0.05 : 0.05
      );
    }
    renderer.render(scene, camera);
    canvas.dataset.ready = 'true';
    if (
      !hero &&
      !reduced.matches &&
      (t < 1.8 || Math.abs(px - x) + Math.abs(py - y) > 0.001)
    )
      request();
  }
  function request() {
    if (active && !frame) frame = requestAnimationFrame(draw);
  }
  function pointer(e) {
    if (!active || reduced.matches) return;
    px = e.clientX / innerWidth - 0.5;
    py = e.clientY / innerHeight - 0.5;
    request();
  }
  const visible = new IntersectionObserver(([entry]) => {
    active = entry.isIntersecting;
    request();
  });
  visible.observe(canvas);
  const resize = new ResizeObserver(() => {
    camera.aspect = canvas.clientWidth / canvas.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(devicePixelRatio, hero ? 1.5 : 2));
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
    request();
  });
  resize.observe(canvas);
  if (!hero) window.addEventListener('pointermove', pointer, { signal });
  if (!hero) reduced.addEventListener('change', request, { signal });
  signal.addEventListener('abort', () => {
    cancelAnimationFrame(frame);
    visible.disconnect();
    resize.disconnect();
    model.traverse(o => {
      if (o.isMesh) {
        o.geometry.dispose();
        o.material.dispose();
      }
    });
    texture?.dispose();
    renderer.dispose();
  });
  return controls;
}
