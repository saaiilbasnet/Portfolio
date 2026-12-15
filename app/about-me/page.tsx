import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About',
  description: 'Backend developer and BCSIT student at Medhavi College, focused on Node.js, NestJS, PostgreSQL, APIs, and AI/ML.',
  alternates: { canonical: '/about-me/' }
}

export default function AboutPage() {
  return <article className="prose about-page">
    <h1>About</h1>
    <p>I’m Saaiil Basnet, a backend developer and BCSIT student interested in backend technology and AI/ML. I build REST APIs and database-driven applications with Node.js, NestJS, Express.js, TypeScript, and PostgreSQL. I’m currently investing time in learning AI/ML.</p>

    <h2>Experience</h2>
    <h3>Junior Backend Developer · Online Notes Nepal</h3>
    <p className="about-meta">May 2026–present · New Baneshwor, Kathmandu</p>
    <p>Working on backend and full-stack web development with Node.js, NestJS, Express.js, Sequelize, MySQL, and the MERN stack.</p>
    <h3>Backend Intern · Online Notes Nepal</h3>
    <p className="about-meta">December 2025–May 2026</p>

    <h2>Education</h2>
    <h3>Bachelor of Computer Systems and Information Technology (BCSIT)</h3>
    <p>Medhavi College · Pokhara University · 2024–2028</p>
    <p>Currently in the fifth semester, third year.</p>
    <h3>NEB +2, Computer Science</h3>
    <p>Goldengate International College · 2022–2024 · GPA: 3.81/4.00</p>

    <h2>Technical Skills</h2>
    <ul>
      <li><strong>Backend:</strong> Node.js, NestJS, Express.js, TypeScript, REST APIs</li>
      <li><strong>Databases:</strong> PostgreSQL, MySQL, Supabase, Sequelize, TypeORM, SQL, database design</li>
      <li><strong>API capabilities:</strong> JWT authentication, role-based access control (RBAC), file uploads, pagination, database migrations, Swagger/OpenAPI documentation, rate limiting, health checks, and structured logging</li>
      <li><strong>Frontend:</strong> React, JavaScript, HTML, CSS</li>
      <li><strong>Languages:</strong> Java, PHP, C, Python</li>
      <li><strong>Tools:</strong> Git, GitHub, Docker, Postman</li>
    </ul>

    <h2>Coursework</h2>
    <p>Programming coursework includes PHP form handling, validation, sessions, file operations, and authentication; Java object-oriented programming, generics, exceptions, file I/O, and Swing; C programming; and PostgreSQL.</p>
  </article>
}
