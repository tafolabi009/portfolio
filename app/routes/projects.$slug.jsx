import { getPosts } from './articles_._index/posts.server';
import { useLoaderData } from '@remix-run/react';
import { work, archive, programme } from '~/work';
import { Plate } from '~/plate';
import { baseMeta } from '~/utils/meta';

export function loader({ params }) {
  const project = [...work, ...archive].find(p => p.slug === params.slug);
  if (!project) throw new Response(null, { status: 404 });
  const article = getPosts().find(p => p.frontmatter.project === project.slug);
  return { ...project, article };
}
export const meta = ({ data }) =>
  data ? baseMeta({ title: data.title, description: data.summary }) : [];
export default function Project() {
  const { article, slug, title, area, tools, summary, detail, note, url, label } =
    useLoaderData();
  const i = work.findIndex(p => p.slug === slug);
  const next = work[(i + 1) % work.length];
  const gallery =
    slug === 'asphallea'
      ? [
          ['asphallea', 'Security overview'],
          ['policy', 'Network policy editor'],
        ]
      : slug === 'synthos'
        ? [['synthos', 'Data validation engine']]
        : [];
  return (
    <article className="page">
      <a className="kicker" href="/#project-1">
        ← Work &nbsp; / &nbsp; {area}
      </a>
      <h1>{title}</h1>
      <small>{tools}</small>
      {i >= 0 && !gallery.length && <Plate index={i} />}
      <p className="lead">{summary}</p>
      {gallery.map(([image, caption]) => (
        <figure className="product" key={image}>
          <a href={'/work/' + image + '.webp'}>
            <img
              src={'/work/' + image + '.webp'}
              alt={title + ' ' + caption}
              loading="lazy"
            />
            <figcaption>{caption} · View full size ↗</figcaption>
          </a>
        </figure>
      ))}
      {detail && <p>{detail}</p>}
      {note && <p>{note}</p>}
      <div className="actions">
        {url && (
          <a className="button" href={url}>
            {label || 'View on GitHub'} ↗
          </a>
        )}
        {slug === 'ten' && (
          <a className="under" href={programme}>
            Archived poster programme ↗
          </a>
        )}
      </div>
      {article && (
        <a className="story" href={'/articles/' + article.slug}>
          <small>Related article</small>
          <h2>{article.frontmatter.title}</h2>
          <span aria-hidden="true">↗</span>
        </a>
      )}
      <a className="row" href={'/projects/' + next.slug}>
        Next project · {next.title}
        <span>→</span>
      </a>
    </article>
  );
}
