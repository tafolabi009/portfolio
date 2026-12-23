import { useRef } from 'react';
import { navLinks, socialLinks } from './nav-data';

export function MobileMenu() {
  const dialog = useRef();
  return (
    <>
      <button
        type="button"
        className="hamburger"
        aria-label="Open navigation"
        aria-haspopup="dialog"
        onClick={() => dialog.current.showModal()}
      >
        <svg
          viewBox="0 0 30 22"
          width="27"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path d="M1 6h28M9 16h20" />
        </svg>
      </button>
      <dialog ref={dialog} aria-label="Navigation" className="mobileMenu">
        <button
          type="button"
          aria-label="Close navigation"
          onClick={() => dialog.current.close()}
        >
          ×
        </button>
        <nav onClick={() => dialog.current.close()}>
          {navLinks.map(({ pathname, label }) => (
            <a key={label} href={pathname}>
              {label}
            </a>
          ))}
        </nav>
        <div>
          {socialLinks.map(({ url, label }) => (
            <a key={url} href={url}>
              {label} ↗
            </a>
          ))}
        </div>
      </dialog>
    </>
  );
}
