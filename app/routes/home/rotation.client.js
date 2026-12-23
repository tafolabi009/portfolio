import { Euler, Quaternion, Vector3 } from 'three';

// Apply deltas in camera space so dragging right always turns the near side right.
export function rotation(canvas, group, reduced, signal, request, onPlay) {
  const home = new Quaternion().setFromEuler(new Euler(0.23, -0.25, 0.45));
  const axis = new Vector3();
  const delta = new Quaternion();
  const drift = new Vector3(0.15, 0.43, 1).normalize();
  group.quaternion.copy(home);
  let playing = !reduced.matches;
  let drag;
  let vx = 0,
    vy = 0;
  const listen = (name, fn) => canvas.addEventListener(name, fn, { signal });
  function play(value) {
    playing = value;
    onPlay(value);
    vx = vy = 0;
    request();
  }
  function turn(x, y) {
    const length = Math.hypot(x, y);
    if (!length) return;
    axis.set(y / length, x / length, 0);
    group.quaternion.premultiply(delta.setFromAxisAngle(axis, length)).normalize();
    request();
  }
  listen('pointerdown', e => {
    if (!e.isPrimary || e.button !== 0) return;
    canvas.setPointerCapture(e.pointerId);
    drag = {
      id: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      time: e.timeStamp,
      moved: false,
    };
    vx = vy = 0;
  });
  listen('pointermove', e => {
    if (e.pointerId !== drag?.id) return;
    const dx = e.clientX - drag.x,
      dy = e.clientY - drag.y;
    if (!drag.moved) {
      if (Math.hypot(dx, dy) < 4) return;
      if (e.pointerType === 'touch' && Math.abs(dy) > Math.abs(dx)) return;
      play(false);
      drag.moved = true;
    }
    const scale = 4.2 / canvas.clientWidth;
    const dt = Math.max(8, e.timeStamp - drag.time) / 1000;
    vx = Math.max(-3, Math.min(3, (dx * scale) / dt));
    vy = Math.max(-3, Math.min(3, (dy * scale) / dt));
    turn(dx * scale, dy * scale);
    drag.x = e.clientX;
    drag.y = e.clientY;
    drag.time = e.timeStamp;
  });
  function release(e) {
    if (e.pointerId !== drag?.id) return;
    if (e.type !== 'pointerup' || e.timeStamp - drag.time > 70 || reduced.matches)
      vx = vy = 0;
    drag = null;
    request();
  }
  for (const name of ['pointerup', 'pointercancel', 'lostpointercapture'])
    listen(name, release);
  function reset() {
    play(false);
    group.quaternion.copy(home);
  }
  const keys = {
    ArrowLeft: [-0.22, 0],
    ArrowRight: [0.22, 0],
    ArrowUp: [0, -0.22],
    ArrowDown: [0, 0.22],
  };
  listen('keydown', e => {
    if (e.key in keys) {
      play(false);
      turn(...keys[e.key]);
    } else if (e.key === 'Home') reset();
    else if (e.key === ' ') play(!playing);
    else return;
    e.preventDefault();
  });
  reduced.addEventListener('change', () => play(!reduced.matches), { signal });
  onPlay(playing);
  return {
    toggle: () => play(!playing),
    reset,
    tick(dt) {
      if (drag) return false;
      if (playing) {
        group.quaternion.premultiply(delta.setFromAxisAngle(drift, 0.077 * dt));
        return true;
      }
      if (Math.hypot(vx, vy) < 0.024) return false;
      const decay = Math.exp(-10 * dt);
      turn((vx * (1 - decay)) / 10, (vy * (1 - decay)) / 10);
      vx *= decay;
      vy *= decay;
      return true;
    },
  };
}
