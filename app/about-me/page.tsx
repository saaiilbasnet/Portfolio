import type { Metadata } from 'next'
import MarkdownIt from 'markdown-it'
import about from '../../content/about.json'

const markdown = new MarkdownIt({ html: false, linkify: true, breaks: false })

export const metadata: Metadata = {
  title: { absolute: about.seoTitle },
  description: about.seoDescription,
  alternates: { canonical: '/about-me/' }
}

export default function AboutPage() {
  return <article className="prose about-page">
    <h1>{about.title}</h1>
    <div dangerouslySetInnerHTML={{ __html: markdown.render(about.intro) }} />

    <h2>{about.experience_heading}</h2>
    {about.experience.map((item) => <section key={`${item.role}-${item.organization}`}>
      <h3>{item.role} · {item.organization}</h3>
      <p className="about-meta">{item.dates}</p>
      {item.description && <p>{item.description}</p>}
    </section>)}

    <h2>{about.education_heading}</h2>
    {about.education.map((item) => <section key={item.qualification}>
      <h3>{item.qualification}</h3>
      <p>{item.institution}</p>
      {item.details && <p>{item.details}</p>}
    </section>)}

    <h2>{about.skills_heading}</h2>
    <ul>{about.skills.map((skill) => <li key={skill.category}><strong>{skill.category}:</strong> {skill.items}</li>)}</ul>

    <h2>{about.coursework_heading}</h2>
    <p>{about.coursework}</p>
  </article>
}
