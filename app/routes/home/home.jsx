import { Intro } from './intro';
import { Scene } from './scene';
import { work, archive, company } from '~/work';
import { baseMeta } from '~/utils/meta';
import tocin from '~/assets/tocin-language-new.jpg';
import rtos from '~/assets/tosin-rtos.jpg';
import epoch from '~/assets/epoch-vcs.jpg';

const screens = [
  '/models/asphallea.webp',
  '/models/synthos.webp',
  '/models/ten.svg',
  tocin,
  rtos,
  epoch,
];
export const meta = () =>
  baseMeta({
    title: 'Software engineer & founder of Genovo Technologies',
    description:
      'Oluwatosin Afolabi builds AI security tools, compilers and operating systems in Lagos, Nigeria. Explore his engineering projects and research.',
  });

export function Home() {
  return (
    <>
      <Intro />
      <section aria-label="Projects">
        {work.map(({ slug, title, area, summary }, i) => (
          <section className="entry" id={'project-' + (i + 1)} key={slug}>
            <div className="copy">
              <div className="kicker">
                0{i + 1} &nbsp; / &nbsp; {area}
              </div>
              <h2>{title}</h2>
              <p>{summary}</p>
              <a className="button" href={'/projects/' + slug}>
                View project <span>→</span>
              </a>
            </div>
            <Scene screen={screens[i]} reverse={i % 2 === 1} />
          </section>
        ))}
        <details>
          <summary>More projects ({archive.length})</summary>
          {archive.map(p => (
            <a key={p.slug} className="row" href={'/projects/' + p.slug}>
              {p.title}
              <span>↗</span>
            </a>
          ))}
        </details>
      </section>
      <section id="details" className="about">
        <img
          src="/oluwatosin.webp"
          alt="Oluwatosin Afolabi"
          loading="lazy"
          width="600"
          height="800"
        />
        <div>
          <div className="kicker">About me</div>
          <h2>Hi, I’m Folabi</h2>
          <p>
            My first engineering work in Lagos involved writing C++ to control live
            broadcast equipment. When the software sent a command, I could see exactly
            what the hardware did next.
          </p>
          <p>
            I carried that habit of tracing a decision through a system into backend
            engineering and security consulting. In 2025 I founded{' '}
            <a href={company}>Genovo Technologies</a>, where I lead engineering and work
            on agent permissions, training data quality and model serving.
          </p>
          <p>
            I also co-teach embedded systems at YFE. My research on{' '}
            <a href="/projects/ten">Temporal Eigenstate Networks</a> was listed as poster
            WS124 at the AAAI-26 AI in Drug Discovery workshop.
          </p>
          <div className="actions">
            <a className="button" href="/contact">
              Get in touch ↗
            </a>
            <a className="under" href="/uses">
              My toolkit →
            </a>
          </div>
        </div>
      </section>
      <a className="story behind" href="/articles/dragging-in-camera-space">
        <small>Behind this site</small>
        <h2>Making a 3D object follow your hand</h2>
        <span aria-hidden="true">↗</span>
      </a>
    </>
  );
}
