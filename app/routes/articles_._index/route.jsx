import { useLoaderData } from '@remix-run/react';
import { baseMeta } from '~/utils/meta';
import { getPosts } from './posts.server';
export const loader = () => getPosts();
export const meta = () =>
  baseMeta({
    title: 'Articles',
    description:
      'Notes on systems programming, machine learning and interactive graphics by Oluwatosin Afolabi.',
  });
export default function Articles() {
  const posts = useLoaderData();
  return (
    <section className="page writing">
      <h1>
        Articles <em>& research</em>
      </h1>
      {posts.map(({ slug, frontmatter: p }) => (
        <a className="story" key={slug} href={'/articles/' + slug}>
          <small>
            {p.topic} · <time dateTime={p.date}>{p.date.slice(0, 4)}</time>
          </small>
          <h2>{p.title}</h2>
          <p>{p.abstract}</p>
          <span aria-hidden="true">↗</span>
        </a>
      ))}
      <a className="story" href="/projects/ten">
        <small>Research · AAAI-26 AIDD</small>
        <h2>Temporal Eigenstate Networks</h2>
        <p>Linear-complexity sequence modelling via spectral decomposition.</p>
        <span aria-hidden="true">↗</span>
      </a>
    </section>
  );
}
