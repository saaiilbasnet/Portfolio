import type { Metadata } from 'next'
import Link from 'next/link'
import blogPage from '../../content/blog-page.json'
import { getPublishedPosts } from '../../lib/blog'

export const metadata: Metadata = {
  title: { absolute: blogPage.seoTitle },
  description: blogPage.seoDescription,
  alternates: { canonical: '/blog/' }
}

export default async function BlogPage() {
  const posts = await getPublishedPosts()
  return <>
    <header className="section-heading"><h1>{blogPage.title}</h1></header>
    {posts.length ? posts.map((post) => <article className="post-list" key={post.slug}>
      <h2><Link href={`/blog/${post.slug}/`}>{post.title}</Link></h2>
      <p className="post-info"><time dateTime={post.date}>{new Date(`${post.date}T12:00:00`).toLocaleDateString('en', { year: 'numeric', month: 'long', day: 'numeric' })}</time></p>
      {post.description && <p className="describe">{post.description}</p>}
    </article>) : <p className="about-meta">{blogPage.empty_message}</p>}
  </>
}
