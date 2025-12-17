import { site } from '@/content/site';
import { Container } from '@/components/Container';
import { Section } from '@/components/Section';
import { Button } from '@/components/Button';
import { ProjectCard } from '@/components/ProjectCard';
import { Reveal } from '@/components/Reveal';

export default function HomePage() {
  return (
    <main id="contenido">
      <header className="border-b border-[hsl(var(--border))]">
        <Container>
          <div className="flex items-center justify-between py-5">
            <div className="flex items-center gap-3">
              <div className="size-9 rounded-full border border-[hsl(var(--border))] bg-[hsl(var(--surface))] shadow-sm" />
              <div className="leading-tight">
                <div className="text-sm font-semibold tracking-tight">
                  {site.person.name}
                </div>
                <div className="text-sm text-[hsl(var(--muted))]">
                  {site.person.role}
                </div>
              </div>
            </div>

            <nav aria-label="Navegación" className="hidden md:block">
              <ul className="flex items-center gap-6 text-sm">
                <li>
                  <a className="text-[hsl(var(--muted))] hover:text-[hsl(var(--text))]" href="#sobre-mi">
                    Sobre mí
                  </a>
                </li>
                <li>
                  <a className="text-[hsl(var(--muted))] hover:text-[hsl(var(--text))]" href="#que-hago">
                    Qué hago
                  </a>
                </li>
                <li>
                  <a className="text-[hsl(var(--muted))] hover:text-[hsl(var(--text))]" href="#experiencia">
                    Experiencia
                  </a>
                </li>
                <li>
                  <a className="text-[hsl(var(--muted))] hover:text-[hsl(var(--text))]" href="#contacto">
                    Contacto
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </Container>
      </header>

      <Section>
        <Container>
          <div className="grid gap-10 md:grid-cols-[1.3fr_0.7fr] md:items-start">
            <Reveal>
              <div className="space-y-6">
                <p className="inline-flex items-center gap-2 rounded-full border border-[hsl(var(--border))] bg-[hsl(var(--surface))] px-3 py-1 text-xs font-medium text-[hsl(var(--muted))]">
                  {site.hero.kicker}
                </p>

                <h1 className="max-w-[22ch] text-balance text-4xl font-semibold tracking-tight md:text-6xl">
                  {site.hero.title}
                </h1>

                <p className="max-w-[62ch] text-pretty text-base leading-7 text-[hsl(var(--muted))] md:text-lg md:leading-8">
                  {site.hero.subtitle}
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <Button href="#experiencia" variant="primary">
                    Ver mi trabajo
                  </Button>
                  <Button href={site.person.contact.emailHref} variant="secondary">
                    Conversemos
                  </Button>
                </div>

                <dl className="mt-8 grid gap-4 border-t border-[hsl(var(--border))] pt-6 sm:grid-cols-3">
                  {site.hero.stats.map((stat) => (
                    <div key={stat.label} className="space-y-1">
                      <dt className="text-xs font-medium text-[hsl(var(--muted))]">
                        {stat.label}
                      </dt>
                      <dd className="text-sm font-semibold tracking-tight">
                        {stat.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>

            <Reveal delayMs={90}>
              <aside className="rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--surface))] p-6 shadow-sm">
                <h2 className="text-sm font-semibold tracking-tight">En pocas palabras</h2>
                <p className="mt-3 text-sm leading-6 text-[hsl(var(--muted))]">
                  {site.hero.aside}
                </p>
                <ul className="mt-5 space-y-2 text-sm">
                  {site.hero.highlights.map((h) => (
                    <li key={h} className="flex gap-2">
                      <span aria-hidden className="mt-1 size-1.5 shrink-0 rounded-full bg-[hsl(var(--accent-2))]" />
                      <span className="text-[hsl(var(--text))]">{h}</span>
                    </li>
                  ))}
                </ul>
              </aside>
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section id="sobre-mi" tone="muted">
        <Container>
          <div className="grid gap-8 md:grid-cols-2">
            <Reveal>
              <div className="space-y-4">
                <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
                  Sobre mí
                </h2>
                <p className="text-sm leading-7 text-[hsl(var(--muted))] md:text-base">
                  {site.about.summary}
                </p>
              </div>
            </Reveal>

            <Reveal delayMs={90}>
              <div className="rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--bg))] p-6">
                <h3 className="text-sm font-semibold tracking-tight">
                  Cómo trabajo
                </h3>
                <ul className="mt-4 space-y-3 text-sm leading-6">
                  {site.about.principles.map((p) => (
                    <li key={p.title}>
                      <span className="font-medium">{p.title}:</span>{' '}
                      <span className="text-[hsl(var(--muted))]">{p.description}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section id="que-hago">
        <Container>
          <Reveal>
            <div className="space-y-3">
              <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
                Qué hago
              </h2>
              <p className="max-w-[70ch] text-sm leading-7 text-[hsl(var(--muted))] md:text-base">
                {site.services.intro}
              </p>
            </div>
          </Reveal>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {site.services.items.map((s, idx) => (
              <Reveal key={s.title} delayMs={idx * 60}>
                <div className="rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--surface))] p-6">
                  <h3 className="text-base font-semibold tracking-tight">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[hsl(var(--muted))]">
                    {s.description}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {s.tags.map((t) => (
                      <li
                        key={t}
                        className="rounded-full border border-[hsl(var(--border))] bg-[hsl(var(--bg))] px-3 py-1 text-xs font-medium text-[hsl(var(--muted))]"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section id="experiencia" tone="muted">
        <Container>
          <Reveal>
            <div className="space-y-3">
              <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
                Experiencia / proyectos
              </h2>
              <p className="max-w-[75ch] text-sm leading-7 text-[hsl(var(--muted))] md:text-base">
                {site.projects.intro}
              </p>
            </div>
          </Reveal>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {site.projects.items.map((p, idx) => (
              <Reveal key={p.title} delayMs={idx * 60}>
                <ProjectCard project={p} />
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section id="contacto">
        <Container>
          <div className="grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-start">
            <Reveal>
              <div className="space-y-4">
                <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
                  {site.contact.title}
                </h2>
                <p className="text-sm leading-7 text-[hsl(var(--muted))] md:text-base">
                  {site.contact.description}
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <Button href={site.person.contact.emailHref} variant="primary">
                    Escribirme por email
                  </Button>
                  <Button href={site.person.contact.linkedinHref} variant="secondary">
                    LinkedIn
                  </Button>
                </div>
              </div>
            </Reveal>

            <Reveal delayMs={90}>
              <div className="rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--surface))] p-6">
                <h3 className="text-sm font-semibold tracking-tight">Disponibilidad</h3>
                <p className="mt-2 text-sm leading-6 text-[hsl(var(--muted))]">
                  {site.contact.availability}
                </p>
                <dl className="mt-5 space-y-3 text-sm">
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-[hsl(var(--muted))]">Email</dt>
                    <dd className="font-medium">
                      <a className="underline decoration-[hsl(var(--border))] underline-offset-4 hover:decoration-[hsl(var(--accent-2))]" href={site.person.contact.emailHref}>
                        {site.person.contact.email}
                      </a>
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-[hsl(var(--muted))]">Ubicación</dt>
                    <dd className="font-medium">{site.person.location}</dd>
                  </div>
                </dl>
              </div>
            </Reveal>
          </div>

          <footer className="mt-12 border-t border-[hsl(var(--border))] pt-6">
            <p className="text-xs text-[hsl(var(--muted))]">
              © {new Date().getFullYear()} {site.person.name}. Hecho con foco en claridad, accesibilidad y resultados.
            </p>
          </footer>
        </Container>
      </Section>
    </main>
  );
}
