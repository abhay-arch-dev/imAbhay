import content from '../config/content.json';
import { useEffect, useRef } from 'react';
import profile from '../config/profile.json';

const sides = ['front', 'back', 'right', 'left', 'top', 'bottom'];

// Drag (mouse or touch) to spin; flicks keep spinning with inertia,
// then the cube eases back to a slow idle spin.
export default function Cube() {
  const sceneRef = useRef();
  const cubeRef = useRef();

  useEffect(() => {
    const scene = sceneRef.current, cube = cubeRef.current;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const idle = reduce ? 0 : 0.25;
    let rx = -20, ry = 0, vx = 0, vy = idle, drag = false, lx = 0, ly = 0, raf;

    const down = (e) => {
      drag = true; lx = e.clientX; ly = e.clientY; vx = vy = 0;
      scene.setPointerCapture(e.pointerId); scene.classList.add('grabbing');
      start();
    };
    const move = (e) => {
      if (!drag) return;
      const dx = e.clientX - lx, dy = e.clientY - ly;
      lx = e.clientX; ly = e.clientY;
      vy = dx * 0.5; vx = -dy * 0.5;
      ry += vy; rx += vx;
    };
    const up = () => { drag = false; scene.classList.remove('grabbing'); };
    const dbl = () => { rx = -20; ry = 0; vx = 0; vy = idle; start(); };

    scene.addEventListener('pointerdown', down);
    scene.addEventListener('pointermove', move);
    scene.addEventListener('pointerup', up);
    scene.addEventListener('pointercancel', up);
    scene.addEventListener('dblclick', dbl);

    // The loop runs only while the cube is on screen, and stops once it has
    // settled when there is no idle spin (reduced motion).
    let visible = true;
    const tick = () => {
      raf = 0;
      if (!drag) {
        rx += vx; ry += vy;
        vx *= 0.95;
        vy += (idle - vy) * 0.03;
      }
      cube.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
      const settled = !drag && idle === 0 && Math.abs(vx) < 0.01 && Math.abs(vy) < 0.01;
      if (visible && !settled) raf = requestAnimationFrame(tick);
    };
    function start() { if (!raf && visible) raf = requestAnimationFrame(tick); }
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; start(); });
    io.observe(scene);
    tick();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      scene.removeEventListener('pointerdown', down);
      scene.removeEventListener('pointermove', move);
      scene.removeEventListener('pointerup', up);
      scene.removeEventListener('pointercancel', up);
      scene.removeEventListener('dblclick', dbl);
    };
  }, []);

  return (
    <div className="cube-wrap" aria-hidden="true">
      <div ref={sceneRef} className="cube-scene" title={content.cube.tooltip}>
        <div ref={cubeRef} className="cube">
          {profile.cubeFaces.slice(0, 6).map((f, i) => (
            <div key={f} className={`face ${sides[i]}`}>{f}</div>
          ))}
        </div>
      </div>
      {content.cube.hint && <p className="cube-hint">{content.cube.hint}</p>}
    </div>
  );
}
