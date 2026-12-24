import { NoToneMapping, LinearSRGBColorSpace, PCFShadowMap, WebGLRenderer } from 'three';
import { Game } from './game/game';
import './ui/style.css';

const canvas = document.querySelector<HTMLCanvasElement>('#view')!;
const ui = document.querySelector<HTMLElement>('#ui')!;

function boot() {
  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ canvas, antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'high-performance' });
  } catch {
    ui.innerHTML = '<p style="padding:2rem;font-size:20px">This game needs WebGL 2. Try a current version of Chrome, Edge, Firefox or Safari, with hardware acceleration on.</p>';
    return;
  }
  // The pipeline converts to display colours itself, once, in its last pass.
  renderer.toneMapping = NoToneMapping;
  renderer.outputColorSpace = LinearSRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  renderer.autoClear = false;
  renderer.info.autoReset = false;

  const game = new Game(renderer, ui);
  // Handle for the headless test scripts in tools/.
  (window as unknown as { game: Game }).game = game;
  if (new URLSearchParams(location.search).has('manual')) return;

  let last = performance.now();
  renderer.setAnimationLoop((now: number) => {
    const dt = Math.max(0, (now - last) / 1000);
    last = now;
    renderer.info.reset();
    game.frame(dt);
  });
}
boot();
