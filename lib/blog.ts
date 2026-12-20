import { readdir, readFile } from 'node:fs/promises'
import path from 'node:path'
import matter from 'gray-matter'
import MarkdownIt from 'markdown-it'

const directory = path.join(process.cwd(), 'content', 'blog')
const markdown = new MarkdownIt({ html: false, linkify: true, breaks: false })

export type BlogPost = {
  title: string
  date: string
  description: string
  seoTitle: string
  seoDescription: string
  image: string
  imageAlt: string
  slug: string
  body: string
  published: boolean
}

function normalizeDate(value: unknown) {
  const date = value instanceof Date ? value : new Date(String(value ?? ''))
  return Number.isNaN(date.getTime()) ? '' : date.toISOString().slice(0, 10)
}

export async function getAllPosts(): Promise<BlogPost[]> {
  try {
    const files = (await readdir(directory)).filter((file) => file.endsWith('.md'))
    const posts = await Promise.all(files.map(async (file) => {
      const { data, content } = matter(await readFile(path.join(directory, file), 'utf8'))
      return {
        title: String(data.title ?? ''),
        date: normalizeDate(data.date),
        description: String(data.description ?? ''),
        seoTitle: String(data.seoTitle ?? ''),
        seoDescription: String(data.seoDescription ?? ''),
        image: String(data.image ?? ''),
        imageAlt: String(data.image_alt ?? ''),
        slug: file.slice(0, -3),
        body: markdown.render(content),
        published: data.published === true
      }
    }))
    return posts.filter((post) => post.title && post.date).sort((a, b) => b.date.localeCompare(a.date))
  } catch {
    return []
  }
}

export async function getPublishedPosts() {
  return (await getAllPosts()).filter((post) => post.published)
}

export async function getPublishedPost(slug: string) {
  return (await getPublishedPosts()).find((post) => post.slug === slug)
}
