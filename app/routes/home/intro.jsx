import { useState, useEffect } from 'react';
import { Scene } from './scene';
import config from '~/config.json';

const roles = config.disciplines;
export function Intro() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const timer = setInterval(() => {
      if (!reduced.matches && !document.hidden) setIndex(i => (i + 1) % roles.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);
  return (
    <section id="intro" className="hero">
      <Scene />
      <div className="identity">
        <h1>{config.name}</h1>
        <div className="role">
          {config.role}
          <span className="line" />
        </div>
        <div className="role second">
          <span className="plus">+</span>
          <span key={index}>{roles[index]}</span>
        </div>
        <a className="mobileCompany" href="https://www.genovotech.com/">
          Genovo Technologies ↗
        </a>
      </div>
      <a className="scroll" href="#project-1" aria-label="Scroll to projects">
        <span />
      </a>
    </section>
  );
}
