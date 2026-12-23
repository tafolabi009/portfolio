import { Outlet, useLoaderData } from '@remix-run/react';
import { getPosts } from '../articles_._index/posts.server';
import { baseMeta } from '~/utils/meta';
export function loader({ request }) {
  const slug = new URL(request.url).pathname.split('/').filter(Boolean).pop();
  const posts = getPosts();
  const index = posts.findIndex(p => p.slug === slug);
  if (index === -1) throw new Response(null, { status: 404 });
  return { ...posts[index].frontmatter, next: posts[(index + 1) % posts.length] };
}
export const meta = ({ data }) =>
  data ? baseMeta({ title: data.title, description: data.abstract }) : [];
export default function Article() {
  const { title, date, topic, next } = useLoaderData();
  return (
    <article className="page essay">
      <a href="/articles" className="kicker">
        ← Articles
      </a>
      <h1>{title}</h1>
      <small>
        {topic} ·{' '}
        <time dateTime={date}>
          {new Intl.DateTimeFormat('en-GB', {
            dateStyle: 'long',
            timeZone: 'UTC',
          }).format(new Date(date))}
        </time>
      </small>
      <Outlet />
      <a className="story" href={'/articles/' + next.slug}>
        <small>Read next</small>
        <h2>{next.frontmatter.title}</h2>
        <span aria-hidden="true">→</span>
      </a>
    </article>
  );
}
