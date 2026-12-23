import { notes } from '~/project-notes.server';
import { getPosts } from './articles_._index/posts.server';
import { useLoaderData } from '@remix-run/react';
import { work, archive, programme } from '~/work';
import { Plate } from '~/plate';
import { baseMeta } from '~/utils/meta';

export function loader({ params }) {
  const project = [...work, ...archive].find(p => p.slug === params.slug);
  if (!project) throw new Response(null, { status: 404 });
  const article = getPosts().find(p => p.frontmatter.project === project.slug);
  return { ...project, article, sections: notes[project.slug] };
}
export const meta = ({ data }) =>
  data ? baseMeta({ title: data.title, description: data.summary }) : [];
export default function Project() {
  const {
    sections,
    article,
    slug,
    title,
    area,
    tools,
    summary,
    detail,
    note,
    url,
    label,
  } = useLoaderData();
  const i = work.findIndex(p => p.slug === slug);
  const projects = [...work, ...archive];
  const next = projects[(projects.findIndex(p => p.slug === slug) + 1) % projects.length];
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
      {detail && <p>{detail}</p>}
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
      {sections.map(([heading, ...paragraphs]) => (
        <section className="projectNote" key={heading}>
          <h2>{heading}</h2>
          {paragraphs.map(paragraph => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>
      ))}
      {note && <p>{note}</p>}
      {url && (
        <div className="actions">
          <a className="button" href={url}>
            {label || 'View on GitHub'} ↗
          </a>
          {slug === 'ten' && (
            <a className="under" href={programme}>
              Archived poster programme ↗
            </a>
          )}
        </div>
      )}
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
