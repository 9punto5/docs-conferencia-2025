import { cn } from '@/lib/cn';
import type { Project } from '@/content/site';

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--bg))] p-6 shadow-sm transition hover:shadow-soft">
      <header className="space-y-2">
        <h3 className="text-base font-semibold tracking-tight">
          {project.title}
        </h3>
        <p className="text-sm leading-6 text-[hsl(var(--muted))]">
          {project.description}
        </p>
      </header>

      <dl className="mt-5 grid gap-3 text-sm">
        <div className="flex items-start justify-between gap-4">
          <dt className="text-[hsl(var(--muted))]">Rol</dt>
          <dd className="text-right font-medium">{project.role}</dd>
        </div>
        <div className="flex items-start justify-between gap-4">
          <dt className="text-[hsl(var(--muted))]">Enfoque</dt>
          <dd className="text-right font-medium">{project.focus}</dd>
        </div>
      </dl>

      <ul className="mt-5 flex flex-wrap gap-2">
        {project.tags.map((t) => (
          <li
            key={t}
            className={cn(
              'rounded-full border border-[hsl(var(--border))] bg-[hsl(var(--surface))] px-3 py-1 text-xs font-medium text-[hsl(var(--muted))]',
              'group-hover:border-[hsl(var(--accent-2)/0.35)]'
            )}
          >
            {t}
          </li>
        ))}
      </ul>

      {project.outcomes?.length ? (
        <div className="mt-5 border-t border-[hsl(var(--border))] pt-4">
          <p className="text-xs font-semibold tracking-tight text-[hsl(var(--text))]">
            Impacto
          </p>
          <ul className="mt-2 space-y-2 text-sm leading-6 text-[hsl(var(--muted))]">
            {project.outcomes.map((o) => (
              <li key={o} className="flex gap-2">
                <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-[hsl(var(--accent-2))]" />
                <span>{o}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </article>
  );
}
