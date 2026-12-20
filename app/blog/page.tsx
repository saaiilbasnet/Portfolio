import type { Metadata } from 'next'
import Link from 'next/link'
import { readdir, readFile } from 'node:fs/promises'
import path from 'node:path'

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Notes and articles on backend development, software engineering, and AI/ML.',
  alternates: { canonical: '/blog/' }
}

type Post = { title: string; date: string; description: string; slug: string; published: boolean }

function readField(source: string, field: string) {
  const match = source.match(new RegExp(`^${field}:\\s*(?:"([^"]*)"|'([^']*)'|([^\\n#]+))`, 'm'))
  return match?.[1] ?? match?.[2] ?? match?.[3]?.trim() ?? ''
}

async function getPosts(): Promise<Post[]> {
  const directory = path.join(process.cwd(), 'content', 'blog')
  try {
    const files = (await readdir(directory)).filter((file) => file.endsWith('.md'))
    const posts = await Promise.all(files.map(async (file) => {
      const source = await readFile(path.join(directory, file), 'utf8')
      return {
        title: readField(source, 'title'),
        date: readField(source, 'date'),
        description: readField(source, 'description'),
        slug: file.replace(/\.md$/, ''),
        published: readField(source, 'published') === 'true'
      }
    }))
    return posts.filter((post) => post.title && post.date && post.published).sort((a, b) => b.date.localeCompare(a.date))
  } catch {
    return []
  }
}

export default async function BlogPage() {
  const posts = await getPosts()
  return <>
    <header className="section-heading"><h1>Blog</h1></header>
    {posts.length ? posts.map((post) => <article className="post-list" key={post.slug}>
      <h2><Link href={`/blog/${post.slug}/`}>{post.title}</Link></h2>
      <p className="post-info"><time dateTime={post.date}>{new Date(`${post.date}T12:00:00`).toLocaleDateString('en', { year: 'numeric', month: 'long', day: 'numeric' })}</time></p>
      {post.description && <p className="describe">{post.description}</p>}
    </article>) : <p className="about-meta">New posts are on the way.</p>}
  </>
}
