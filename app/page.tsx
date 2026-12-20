import type { Metadata } from 'next'
import Link from 'next/link'
import home from '../content/home.json'
import site from '../content/site.json'

export const metadata: Metadata = {
  title: { absolute: home.seoTitle },
  description: home.seoDescription,
  alternates: { canonical: '/' }
}

export default function Home() {
  return <>
    <header className="home-hero">
      <h1>{home.title}</h1>
      <p className="home-text">{home.role}</p>
      <p className="tagline">{home.tagline}</p>
      <p className="home-location">{home.location}</p>
      <p className="home-actions"><Link href="/about-me/">{home.about_link_label}</Link><a href={`mailto:${site.email}`}>{home.contact_link_label}</a></p>
    </header>
    <section className="portfolio-section" aria-labelledby="projects-heading">
      <h2 id="projects-heading">{home.projects_heading}</h2>
      <div className="project-list">{home.projects.map((project) => <article className="project-item" key={project.name}>
        <h3><a href={project.url} target="_blank" rel="noreferrer">{project.name}</a></h3>
        <p>{project.description}</p>
        <p className="project-stack">{project.stack}</p>
      </article>)}</div>
    </section>
  </>
}
