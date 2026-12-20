import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Mail } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Logo from '../components/Logo';
import ThemeToggle from '../components/ThemeToggle';
import LanguageToggle from '../components/LanguageToggle';
import ProjectCard from '../components/ProjectCard';
import { projects } from '../data/projects';

/**
 * Alle Projekte: Kundenprojekte und Labor.
 * Daten in src/data/projects.js, Texte unter projects.* in den Sprachdateien.
 */
export default function Projekte() {
  const { t } = useTranslation();

  useEffect(() => {
    const vorher = document.title;
    document.title = t('projects.page.metaTitle');
    return () => {
      document.title = vorher;
    };
  }, [t]);

  const sections = [
    { key: 'clients', items: projects.filter((p) => p.kind === 'client') },
    { key: 'lab', items: projects.filter((p) => p.kind === 'lab') },
  ].filter((s) => s.items.length > 0);

  return (
    <div className="min-h-screen bg-ink text-fg">
      <a href="#main-content" className="skip-link">
        {t('projects.page.skip')}
      </a>
      <header className="fixed top-0 left-0 right-0 z-50 bg-ink/80 backdrop-blur-xl border-b border-line">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center rounded-md" aria-label={t('projects.page.homeLabel')}>
            <Logo className="h-7 sm:h-9 w-auto shrink-0" />
          </Link>
          <div className="flex items-center gap-2 sm:gap-3">
            <ThemeToggle />
            <LanguageToggle />
            <Link
              to="/"
              className="hidden sm:inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors ml-2"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              {t('nav.backToHome')}
            </Link>
          </div>
        </div>
      </header>

      <main id="main-content" className="pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="kicker mb-4 block">{t('projects.page.kicker')}</span>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">{t('projects.page.title')}</h1>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">{t('projects.page.intro')}</p>
          </div>

          {sections.map((section) => (
            <section key={section.key} aria-labelledby={`projekte-${section.key}`} className="mb-20">
              <div className="mb-10">
                <h2 id={`projekte-${section.key}`} className="text-2xl md:text-3xl font-bold mb-3">
                  {t(`projects.page.${section.key}.title`)}
                </h2>
                <p className="text-gray-400 max-w-2xl">{t(`projects.page.${section.key}.intro`)}</p>
              </div>
              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
                {section.items.map((project) => (
                  <ProjectCard key={project.id} project={project} headingLevel={3} />
                ))}
              </div>
            </section>
          ))}

          <section className="rounded-3xl border border-line bg-surface p-8 md:p-12 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">{t('projects.page.cta.title')}</h2>
            <p className="text-gray-400 mb-8 max-w-xl mx-auto">{t('projects.page.cta.text')}</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="mailto:info@adaptify-labs.de" className="btn-primary px-6 py-3 text-sm">
                <Mail className="w-4 h-4" aria-hidden="true" />
                info@adaptify-labs.de
              </a>
              <Link to="/" className="btn-secondary px-6 py-3 text-sm">
                {t('nav.backToHome')}
              </Link>
            </div>
          </section>
        </div>
      </main>

      <footer className="border-t border-line py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-6 justify-center text-sm text-gray-500">
          <Link to="/impressum" className="hover:text-white transition-colors">{t('footer.legal.imprint')}</Link>
          <Link to="/datenschutz" className="hover:text-white transition-colors">{t('footer.legal.privacy')}</Link>
        </div>
      </footer>
    </div>
  );
}
