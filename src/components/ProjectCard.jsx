import { ArrowRight, CheckCircle2, Clock, Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const ICONS = { sparkles: Sparkles };

/**
 * Eine Projektkarte für Startseite und /projekte.
 * Daten aus src/data/projects.js, Texte aus projects.items.<id>.
 */
export default function ProjectCard({ project, headingLevel = 3 }) {
  const { t } = useTranslation();
  const H = `h${headingLevel}`;
  const k = (key) => `projects.items.${project.id}.${key}`;
  const vars = { name: project.name };
  const titleId = `project-${project.id}-title`;
  const badgeKey = project.kind === 'client' ? 'projects.badgeClient' : 'projects.badgeLab';

  if (project.status === 'upcoming') {
    return (
      <article
        aria-labelledby={titleId}
        className="relative rounded-3xl p-8 border border-dashed border-line flex flex-col justify-center"
      >
        <div className="absolute -top-3 left-6 px-3 py-1 bg-surface border border-line text-gray-400 text-xs font-semibold rounded-full">
          {t('projects.badgeUpcoming')}
        </div>
        <Clock className="w-8 h-8 text-brand-2 mb-5" strokeWidth={1.5} aria-hidden="true" />
        <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">{t(k('industry'))}</p>
        <H id={titleId} className="text-xl font-bold mb-3">{t(k('title'), vars)}</H>
        <p className="text-gray-400 text-sm leading-relaxed">{t(k('desc'), vars)}</p>
      </article>
    );
  }

  const title = project.name || t(k('title'));
  const ring = 'shrink-0 w-20 h-20 rounded-full bg-ink border border-line flex items-center justify-center';
  const Icon = project.icon ? ICONS[project.icon] : null;
  const logo = project.logo ? (
    project.logo.round ? (
      <div className={`w-16 h-16 rounded-full overflow-hidden ring-1 ring-white/10 ${project.logo.bg || ''}`}>
        <img src={project.logo.src} alt="" width="64" height="64" loading="lazy" decoding="async" className="w-full h-full object-cover" />
      </div>
    ) : (
      <img src={project.logo.src} alt="" width="56" height="56" loading="lazy" decoding="async" className="w-14 h-14" />
    )
  ) : Icon ? (
    <Icon className="w-8 h-8 text-brand-2" strokeWidth={1.5} aria-hidden="true" />
  ) : null;

  const linked = project.linkLive && project.url;
  const points = t(k('points'), { returnObjects: true, ...vars });
  const status = t(k('status'), { defaultValue: '', ...vars });

  return (
    <article aria-labelledby={titleId} className="relative rounded-3xl p-8 border border-line bg-surface flex flex-col">
      <div className="absolute -top-3 left-6 px-3 py-1 bg-surface border border-brand-2/50 text-brand-2 text-xs font-semibold rounded-full">
        {t(badgeKey)}
      </div>
      <div className="flex items-start justify-between gap-6 mb-6">
        <div className="min-w-0">
          <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">{t(k('industry'))}</p>
          <H id={titleId} className="text-2xl font-bold mb-2 text-balance">{title}</H>
          <p className="text-cyan-400 font-semibold">{t(k('result'), vars)}</p>
        </div>
        {logo && (linked ? (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t('projects.siteLabel', { name: title })}
            className={`${ring} transition-colors duration-200 hover:border-brand`}
          >
            {logo}
          </a>
        ) : (
          <div className={ring}>{logo}</div>
        ))}
      </div>
      <p className="text-gray-400 text-sm mb-6 leading-relaxed">{t(k('desc'), vars)}</p>
      {Array.isArray(points) && (
        <ul className="space-y-2 mb-8">
          {points.map((point) => (
            <li key={point} className="flex items-start gap-2 text-sm text-gray-300">
              <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-cyan-400" aria-hidden="true" />
              {point}
            </li>
          ))}
        </ul>
      )}
      <div className="mt-auto">
        {linked && project.cta ? (
          <a href={project.cta.href} target="_blank" rel="noopener noreferrer" className="btn-secondary px-5 py-2.5 text-sm">
            {t(project.cta.labelKey)}
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
            <span className="sr-only">{t('projects.newTab')}</span>
          </a>
        ) : status ? (
          <p className="inline-flex items-center gap-2 text-sm text-gray-500">
            <Clock className="w-4 h-4" aria-hidden="true" />
            {status}
          </p>
        ) : null}
      </div>
    </article>
  );
}
