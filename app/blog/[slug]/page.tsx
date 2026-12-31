import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getAllPosts, getPublishedPost } from '../../../lib/blog'

export const dynamicParams = false

export async function generateStaticParams() {
  return (await getAllPosts()).map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const post = await getPublishedPost(slug)
  return post ? {
    title: post.seoTitle ? { absolute: post.seoTitle } : post.title,
    description: post.seoDescription || post.description,
    alternates: { canonical: `/blog/${post.slug}/` },
    openGraph: {
      type: 'article',
      title: post.seoTitle || post.title,
      description: post.seoDescription || post.description,
      publishedTime: post.date,
      url: `/blog/${post.slug}/`
    }
  } : {}
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = await getPublishedPost(slug)
  if (!post) notFound()

  return <article className="prose article">
    <p><Link href="/blog/">← Back to blog</Link></p>
    <h1>{post.title}</h1>
    <time className="post-info" dateTime={post.date}>{new Date(`${post.date}T12:00:00`).toLocaleDateString('en', { year: 'numeric', month: 'long', day: 'numeric' })}</time>
    {post.image && <p><img src={post.image} alt={post.imageAlt} /></p>}
    <div dangerouslySetInnerHTML={{ __html: post.body }} />
  </article>
}
