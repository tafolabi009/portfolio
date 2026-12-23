import { useEffect, useRef, useState } from 'react';

export function Scene({ screen, reverse }) {
  const controls = useRef(null);
  const [playing, setPlaying] = useState(null);
  const canvas = useRef(null);
  useEffect(() => {
    const node = canvas.current;
    const controller = new AbortController();
    const watch = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        watch.disconnect();
        import('./scene.client')
          .then(({ mount }) =>
            mount(node, screen, reverse, controller.signal, setPlaying)
          )
          .then(api => {
            controls.current = api;
          })
          .catch(() => {
            node.dataset.ready = 'false';
          });
      },
      { rootMargin: '180px' }
    );
    watch.observe(node);
    return () => {
      watch.disconnect();
      controller.abort();
    };
  }, [screen, reverse]);
  return (
    <>
      <div
        aria-hidden={screen ? true : undefined}
        className={screen ? 'laptop' : 'sculpture'}
      >
        <canvas
          ref={canvas}
          tabIndex={!screen && playing !== null ? 0 : undefined}
          aria-label={
            screen
              ? undefined
              : 'Rotate sculpture with arrow keys or drag. Space toggles motion. Home resets.'
          }
        />
        <img
          src={screen || '/models/phase.webp'}
          loading={screen ? 'lazy' : 'eager'}
          alt=""
        />
      </div>
      {!screen && playing !== null && (
        <div className="motion">
          <span>Drag to rotate</span>
          <button
            aria-label={playing ? 'Pause rotation' : 'Resume rotation'}
            onClick={() => controls.current?.toggle()}
          >
            <svg
              viewBox="0 0 20 20"
              width="17"
              height="17"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d={playing ? 'M5 3h3.5v14H5zM12 3h3.5v14H12z' : 'M5 3l12 7-12 7z'} />
            </svg>
          </button>
          <button aria-label="Reset view" onClick={() => controls.current?.reset()}>
            <svg
              viewBox="0 0 24 24"
              width="19"
              height="19"
              stroke="currentColor"
              strokeWidth="2"
              fill="none"
              aria-hidden="true"
            >
              <path d="M4 4v6h6M4 10a8 8 0 1 1 1 7" />
            </svg>
          </button>
        </div>
      )}
    </>
  );
}
