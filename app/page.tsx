import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: { absolute: 'Saaiil Basnet | Backend Developer' },
  description: 'Saaiil Basnet is a backend developer in Nepal working with Node.js, NestJS, PostgreSQL, REST APIs, and full-stack projects.',
  alternates: { canonical: '/' }
}

const projects = [
  {
    name: 'NestJS Enterprise Starter',
    description: 'A reusable API foundation with JWT authentication, role-based access, PostgreSQL, file uploads, pagination, migrations, and Swagger documentation.',
    stack: 'NestJS · TypeScript · PostgreSQL · TypeORM',
    href: 'https://github.com/saaiilbasnet/nestjs-enterprise-starter'
  },
  {
    name: 'Personal Finance Tracker',
    description: 'A BCSIT Project I application for tracking income, expenses, budgets, and financial summaries.',
    stack: 'React · Node.js · Supabase · Chart.js',
    href: 'https://github.com/saaiilbasnet/FinanceTracker'
  },
  {
    name: 'Linux Keyboard Fix',
    description: 'A Python evdev workaround for a keyboard hardware fault, with a systemd service that recovers after reconnects.',
    stack: 'Python · evdev · systemd',
    href: 'https://github.com/saaiilbasnet/zifriend-t62-ghostkey-fix'
  }
]

export default function Home() {
  return <>
    <header className="home-hero">
      <h1>Saaiil Basnet</h1>
      <p className="home-text">Backend Developer | Node.js · NestJS · PostgreSQL</p>
      <p className="tagline">I build backend systems, REST APIs, and database-driven applications. Currently investing time in AI/ML.</p>
      <p className="home-location">Jhapa, Nepal · Junior Backend Developer at Online Notes Nepal</p>
      <p className="home-actions"><Link href="/about-me/">About me</Link><a href="mailto:basnetssahil@gmail.com">Contact me</a></p>
    </header>
    <section className="portfolio-section" aria-labelledby="projects-heading">
      <h2 id="projects-heading">Selected Projects</h2>
      <div className="project-list">{projects.map((project) => <article className="project-item" key={project.name}>
        <h3><a href={project.href} target="_blank" rel="noreferrer">{project.name}</a></h3>
        <p>{project.description}</p>
        <p className="project-stack">{project.stack}</p>
      </article>)}</div>
    </section>
  </>
}
