import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: HomePage,
})

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Dawson J Ryder',
  url: 'https://dawsonjryder.com',
}

function HomePage() {
  return (
    <main className="landing-shell">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />

      <div className="accent accent-sun" aria-hidden="true" />
      <div className="accent accent-block" aria-hidden="true" />
      <div className="accent accent-grid" aria-hidden="true" />

      <section className="name-card" aria-labelledby="page-title">
        <p className="eyebrow">dawsonjryder.com</p>
        <h1 id="page-title">
          <span>Dawson</span>
          <span>J Ryder</span>
        </h1>
        <div className="signature-line" aria-hidden="true" />
      </section>
    </main>
  )
}
