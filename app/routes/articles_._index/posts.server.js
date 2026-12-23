export function getPosts() {
  const posts = import.meta.glob('../articles.*.mdx', { eager: true });
  return Object.entries(posts)
    .map(([file, { frontmatter }]) => ({
      slug: file.slice('../articles.'.length, -'.mdx'.length),
      frontmatter,
    }))
    .sort((a, b) => b.frontmatter.date.localeCompare(a.frontmatter.date));
}
