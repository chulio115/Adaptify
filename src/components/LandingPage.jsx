import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight,
  Globe, 
  FileSpreadsheet, 
  Workflow, 
  Sparkles,
  Bot,
  Palette,
  Headphones,
  Clock,
  Zap,
  CheckCircle2,
  X,
  Linkedin,
  Mail,
  Twitter,
  Code2,
  Layers,
  Cpu,
  Globe2
} from 'lucide-react';
import Logo from './Logo';
import Divider from './Divider';
import ThemeToggle from './ThemeToggle';
import LanguageToggle from './LanguageToggle';
import { useTranslation } from 'react-i18next';

// Fade In Animation Hook
function useFadeIn() {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return { isVisible, ref };
}

/**
 * Tech Stack Tools with self-hosted logos (public/logos, from simple-icons, CC0)
 * Self-hosted on purpose: no requests to third-party CDNs (DSGVO)
 */
const techStackTools = [
  { name: 'Figma', logo: '/logos/figma.svg' },
  { name: 'React', logo: '/logos/react.svg' },
  { name: 'Tailwind CSS', logo: '/logos/tailwind.svg' },
  { name: 'GitHub', logo: '/logos/github.svg' },
  { name: 'GitHub Copilot', logo: '/logos/copilot.svg' },
  { name: 'Supabase', logo: '/logos/supabase.svg' },
  { name: 'MongoDB', logo: '/logos/mongodb.svg' },
  { name: 'Netlify', logo: '/logos/netlify.svg' },
  { name: 'Vercel', logo: '/logos/vercel.svg' },
  { name: 'Stripe', logo: '/logos/stripe.svg' },
  { name: 'Zapier', logo: '/logos/zapier.svg' },
  { name: 'Notion', logo: '/logos/notion.svg' },
  { name: 'Jira', logo: '/logos/jira.svg' },
  { name: 'Confluence', logo: '/logos/confluence.svg' },
  { name: 'Trello', logo: '/logos/trello.svg' },
  { name: 'Webflow', logo: '/logos/webflow.svg' },
  { name: 'Zoho', logo: '/logos/zoho.svg' },
];

export default function LandingPage() {
  const { t } = useTranslation();
  const [scrolled, setScrolled] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });

  const emailUser = 'info';
  const emailDomain = 'adaptify-labs.de';
  const email = `${emailUser}@${emailDomain}`;

  // Netlify Forms state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error' | null

  // Fade in hooks for sections
  const heroFade = useFadeIn();
  const painFade = useFadeIn();
  const servicesFade = useFadeIn();
  const techFade = useFadeIn();
  const projectsFade = useFadeIn();
  const statsFade = useFadeIn();
  const processFade = useFadeIn();
  const ctaFade = useFadeIn();

  // Counter hook for animated stat (manual work reduction)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = modalOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [modalOpen]);

  /**
   * Handle form submission to Netlify Forms
   * Uses fetch API to submit form data
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    const formData = new FormData(e.target);

    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(formData).toString()
      });

      if (response.ok) {
        setSubmitStatus('success');
        setForm({ name: '', email: '', phone: '', message: '' });
        
        // Close modal after 2.5 seconds
        setTimeout(() => {
          setModalOpen(false);
          setSubmitStatus(null);
        }, 2500);
      } else {
        throw new Error('Form submission failed');
      }
    } catch (error) {
      console.error('Form error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-ink text-fg overflow-x-hidden">
      {/* Skip to main content - Accessibility */}
      <a href="#main-content" className="skip-link">
        Zum Hauptinhalt springen
      </a>
      
      {/* ═══════════════════════════════════════════════════════════════
          HEADER - Sticky with blur
      ═══════════════════════════════════════════════════════════════ */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled 
          ? 'bg-ink/95 backdrop-blur-xl' 
          : 'bg-ink/80 backdrop-blur-md'
      }`}>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-line" />
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          {/* Logo */}
          <button
            type="button"
            className="flex items-center rounded-md"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Adaptify Labs, nach oben"
          >
            <Logo className="h-7 sm:h-9 w-auto shrink-0" />
          </button>
          
          {/* Navigation Links */}
          <div className="flex items-center gap-2 sm:gap-3 md:gap-8">
            <nav className="hidden md:flex items-center gap-6">
              <a href="#problem" className="text-sm text-gray-300 hover:text-white transition-colors">
                {t('nav.problem')}
              </a>
              <a href="#leistungen" className="text-sm text-gray-300 hover:text-white transition-colors">
                {t('nav.services')}
              </a>
              <a href="#technologie" className="text-sm text-gray-300 hover:text-white transition-colors">
                {t('nav.technology')}
              </a>
              <Link to="/ueber-uns" className="text-sm text-gray-300 hover:text-white transition-colors">
                {t('nav.about')}
              </Link>
            </nav>
            
            {/* Theme Toggle */}
            <ThemeToggle />
            
            {/* Desktop CTA */}
            <button 
              onClick={() => setModalOpen(true)}
              className="hidden md:block btn-primary px-6 py-2.5 text-sm"
            >
              {t('nav.bookCall')}
            </button>
            
            {/* Language Toggle - subtle, after CTA (desktop) */}
            <div className="hidden md:block">
              <LanguageToggle />
            </div>
            
            {/* Mobile: Theme + Language + Menu */}
            <div className="flex md:hidden items-center gap-1">
              <LanguageToggle />
            </div>
            
            {/* Mobile Menu Button */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden w-10 h-10 flex items-center justify-center rounded-full bg-surface border border-line"
              aria-label="Menü öffnen"
            >
              <div className="space-y-1.5">
                <div className={`w-4 h-px bg-fg transition-all duration-300 ${mobileMenuOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
                <div className={`w-4 h-px bg-fg transition-all duration-300 ${mobileMenuOpen ? 'opacity-0' : ''}`} />
                <div className={`w-4 h-px bg-fg transition-all duration-300 ${mobileMenuOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
              </div>
            </button>
          </div>
        </div>
        
        {/* Mobile Menu Panel */}
        <div className={`md:hidden absolute top-full left-0 right-0 bg-surface border-b border-line transition-all duration-300 ${
          mobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}>
          <nav className="flex flex-col p-6 gap-2">
            <a 
              href="#problem" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-lg text-white hover:text-cyan-400 transition-colors py-3 px-4 rounded-xl hover:bg-white/5"
            >
              {t('nav.problem')}
            </a>
            <a 
              href="#leistungen" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-lg text-white hover:text-cyan-400 transition-colors py-3 px-4 rounded-xl hover:bg-white/5"
            >
              {t('nav.services')}
            </a>
            <a 
              href="#technologie" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-lg text-white hover:text-cyan-400 transition-colors py-3 px-4 rounded-xl hover:bg-white/5"
            >
              {t('nav.technology')}
            </a>
            <Link 
              to="/ueber-uns" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-lg text-white hover:text-cyan-400 transition-colors py-3 px-4 rounded-xl hover:bg-white/5"
            >
              {t('nav.about')}
            </Link>
            <div className="mt-4 pt-4 border-t border-line">
              <button 
                onClick={() => { setModalOpen(true); setMobileMenuOpen(false); }}
                className="w-full btn-primary px-6 py-4 rounded-full text-base font-semibold"
              >
                {t('nav.bookCall')}
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Main Content Area */}
      <main id="main-content">

      {/* ═══════════════════════════════════════════════════════════════
          HERO - Full screen with gradient
      ═══════════════════════════════════════════════════════════════ */}
      <section 
        ref={heroFade.ref}
        className={`min-h-screen flex items-center justify-center px-6 pt-28 pb-16 md:pt-32 md:pb-28 relative transition-all duration-1000 ${
          heroFade.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        
        <div className="max-w-5xl text-center relative z-10">
          <div className="mb-8 inline-flex items-center gap-3 text-sm text-gray-300 border border-line rounded-full px-5 py-2.5 bg-white/5 backdrop-blur-sm">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span>{t('hero.badge')}</span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] mb-6 md:mb-8 tracking-tight">
            {t('hero.title')}{' '}
            <span className="relative inline-block">
              <span className="text-gradient">
                {t('hero.titleHighlight')}
              </span>
            </span>
          </h1>
          
          <p className="text-lg md:text-xl lg:text-2xl text-gray-400 mb-8 md:mb-12 max-w-3xl mx-auto leading-relaxed px-2">
            {t('hero.subtitle')}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => setModalOpen(true)}
              className="group inline-flex items-center justify-center gap-3 btn-primary px-6 sm:px-8 py-4 text-base sm:text-lg"
            >
              {t('hero.cta')}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <a
              href="#projekte"
              className="inline-flex items-center justify-center btn-secondary px-6 sm:px-8 py-4 text-base sm:text-lg"
            >
              {t('hero.secondary')}
            </a>
          </div>

          <p className="mt-5 text-sm text-gray-400 px-2">{t('hero.micro')}</p>

          <ul className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-gray-300">
            {t('hero.trust', { returnObjects: true }).map((item) => (
              <li key={item} className="inline-flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand" strokeWidth={1.5} />
                {item}
              </li>
            ))}
          </ul>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-8 inset-x-0 mx-auto w-fit hidden md:flex flex-col items-center gap-2 text-gray-500 animate-bounce">
          <span className="text-xs">{t('hero.learnMore')}</span>
          <div className="w-6 h-10 border-2 border-gray-600 rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-gray-500 rounded-full" />
          </div>
        </div>
      </section>

      <Divider />

      {/* ═══════════════════════════════════════════════════════════════
          PAIN POINTS - First after Hero (Problem → Solution flow)
      ═══════════════════════════════════════════════════════════════ */}
      <section 
        id="problem"
        ref={painFade.ref}
        className={`py-10 md:py-16 px-6 transition-all duration-1000 delay-200 ${
          painFade.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="kicker mb-4 block">{t('problem.badge')}</span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {t('problem.title')}
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              {t('problem.subtitle')}
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { 
                icon: Globe, 
                titleKey: 'problem.cards.website.title', 
                descKey: 'problem.cards.website.desc'
              },
              { 
                icon: FileSpreadsheet, 
                titleKey: 'problem.cards.manual.title', 
                descKey: 'problem.cards.manual.desc'
              },
              { 
                icon: Workflow, 
                titleKey: 'problem.cards.automation.title', 
                descKey: 'problem.cards.automation.desc'
              }
            ].map((item, i) => (
              <div 
                key={i} 
                className="bg-surface border border-line rounded-3xl p-8 transition-colors duration-300 hover:border-brand/40"
              >
                <item.icon className="w-8 h-8 text-brand mb-6" strokeWidth={1.5} />
                <h3 className="text-xl font-semibold mb-3">{t(item.titleKey)}</h3>
                <p className="text-gray-400 leading-relaxed">{t(item.descKey)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Divider />

      {/* ═══════════════════════════════════════════════════════════════
          TECH STACK SECTION - Solution with tools (after Problem)
      ═══════════════════════════════════════════════════════════════ */}
      <section className="py-10 md:py-16 overflow-hidden">
        <div className="text-center mb-10">
          {/* Badge */}
          <span className="kicker mb-4 block">
            {t('tools.badge')}
          </span>
          
          {/* Main Heading */}
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            {t('tools.title')}
          </h2>
          
          {/* Subheading */}
          <p className="text-gray-400 text-lg max-w-2xl mx-auto px-6">
            {t('tools.subtitle')}
          </p>
        </div>
        
        {/* Dual Row Scrolling Logos - contained width */}
        <div className="max-w-6xl mx-auto px-6 relative">
          {/* Gradient Fades - theme aware */}
          <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none carousel-fade-left" />
          <div className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none carousel-fade-right" />
          
          {/* Row 1 - scrolls left */}
          <div className="overflow-hidden mb-4">
            <div className="animate-scroll hover:[animation-play-state:paused]">
              {[...techStackTools, ...techStackTools].map((tool, i) => (
                <div 
                  key={`row1-${i}`} 
                  className="inline-flex items-center gap-3 mx-8 group"
                  title={tool.name}
                >
                  <img 
                    src={tool.logo} 
                    alt={tool.name}
                    loading="lazy"
                    width="32"
                    height="32"
                    className="w-8 h-8 object-contain opacity-80 group-hover:opacity-100 transition-opacity duration-300"
                  />
                  <span className="text-base text-gray-400 group-hover:text-white transition-colors whitespace-nowrap font-medium">
                    {tool.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
          
          {/* Row 2 - scrolls right (reverse) */}
          <div className="overflow-hidden">
            <div className="animate-scroll-reverse hover:[animation-play-state:paused]">
              {[...techStackTools.slice().reverse(), ...techStackTools.slice().reverse()].map((tool, i) => (
                <div 
                  key={`row2-${i}`} 
                  className="inline-flex items-center gap-3 mx-8 group"
                  title={tool.name}
                >
                  <img 
                    src={tool.logo} 
                    alt={tool.name}
                    loading="lazy"
                    width="32"
                    height="32"
                    className="w-8 h-8 object-contain opacity-80 group-hover:opacity-100 transition-opacity duration-300"
                  />
                  <span className="text-base text-gray-400 group-hover:text-white transition-colors whitespace-nowrap font-medium">
                    {tool.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Divider />

      {/* ═══════════════════════════════════════════════════════════════
          SERVICES - What we do (NEW!)
      ═══════════════════════════════════════════════════════════════ */}
      <section 
        id="leistungen"
        ref={servicesFade.ref}
        className={`py-10 md:py-16 px-6 transition-all duration-1000 delay-200 ${
          servicesFade.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <span className="kicker mb-4 block">{t('services.badge')}</span>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              {t('services.title')}
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              {t('services.subtitle')}
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Globe2, key: 'web' },
              { icon: Bot, key: 'automation' },
              { icon: Layers, key: 'process' },
              { icon: Headphones, key: 'support' },
              { icon: Palette, key: 'design' },
              { icon: Code2, key: 'apps' }
            ].map((item, i) => (
              <div 
                key={i} 
                className="service-card bg-surface border border-line rounded-3xl p-8 transition-colors duration-300 hover:border-brand/40 flex flex-col"
              >
                <item.icon className="w-8 h-8 text-brand mb-6" strokeWidth={1.5} />
                <h3 className="text-xl font-semibold mb-3 leading-tight">{t(`services.items.${item.key}.title`)}</h3>
                <p className="text-gray-400 text-sm leading-relaxed flex-1">{t(`services.items.${item.key}.desc`)}</p>
                <ul className="mt-6 space-y-2">
                  {t(`services.items.${item.key}.points`, { returnObjects: true }).map((point) => (
                    <li key={point} className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 mt-0.5 text-brand shrink-0" strokeWidth={1.5} />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Divider />

      {/* ═══════════════════════════════════════════════════════════════
          STATS - Animated counters
      ═══════════════════════════════════════════════════════════════ */}
      <section 
        ref={statsFade.ref}
        className={`py-10 md:py-16 px-6 transition-all duration-1000 delay-200 ${
          statsFade.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { ref: null, value: 1, labelKey: 'stats.faster', icon: Zap },
              { ref: null, value: 5, labelKey: 'stats.projects', icon: Sparkles },
              { ref: null, value: '2–4', labelKey: 'stats.setup', icon: Clock },
              { ref: null, value: '0 €', labelKey: 'stats.custom', icon: CheckCircle2 }
            ].map((stat, i) => (
              <div 
                key={i} 
                ref={stat.ref}
                className="text-center group"
              >
                <stat.icon className="w-8 h-8 mx-auto mb-4 text-brand" strokeWidth={1.5} />
                <div className="text-4xl md:text-5xl font-bold mb-2 text-fg">
                  {stat.prefix}{stat.value}{stat.suffix}
                </div>
                <div className="text-gray-500 text-sm uppercase tracking-wider">{t(stat.labelKey)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Divider />

      {/* ═══════════════════════════════════════════════════════════════
          TECH STACK - The showstopper (NEW!)
      ═══════════════════════════════════════════════════════════════ */}
      <section 
        id="technologie"
        ref={techFade.ref}
        className={`py-10 md:py-16 px-6 transition-all duration-1000 delay-200 ${
          techFade.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="kicker mb-4 block">{t('tech.badge')}</span>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              {t('tech.title')}
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              {t('tech.subtitle')}
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { 
                icon: Layers, 
                nameKey: 'tech.items.atlassian.name', 
                taglineKey: 'tech.items.atlassian.tagline',
                descKey: 'tech.items.atlassian.desc'
              },
              { 
                icon: Sparkles, 
                nameKey: 'tech.items.ai.name', 
                taglineKey: 'tech.items.ai.tagline',
                descKey: 'tech.items.ai.desc'
              },
              { 
                icon: Cpu, 
                nameKey: 'tech.items.automation.name', 
                taglineKey: 'tech.items.automation.tagline',
                descKey: 'tech.items.automation.desc'
              },
              { 
                icon: Globe2, 
                nameKey: 'tech.items.web.name', 
                taglineKey: 'tech.items.web.tagline',
                descKey: 'tech.items.web.desc'
              }
            ].map((tech, i) => (
              <div 
                key={i}
                className="bg-surface border border-line rounded-3xl p-8 transition-colors duration-300 hover:border-brand/40"
              >
                <div>
                  <tech.icon className="w-8 h-8 text-brand mb-6" strokeWidth={1.5} />
                  
                  <h3 className="text-2xl font-bold mb-3">{t(tech.nameKey)}</h3>
                  
                  <p className="text-sm font-medium mb-4 text-brand">
                    {t(tech.taglineKey)}
                  </p>
                  
                  <p className="text-gray-400 leading-relaxed">{t(tech.descKey)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Divider />

      <section
        id="projekte"
        ref={projectsFade.ref}
        className={`py-10 md:py-16 px-6 transition-all duration-1000 delay-200 ${
          projectsFade.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="kicker mb-4 block">{t('about.cases.badge')}</span>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">{t('about.cases.title')}</h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">{t('about.cases.subtitle')}</p>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {[
              {
                badgeKey: 'about.cases.showcase',
                customerBadgeKey: 'about.cases.customerProject',
                url: 'http://64.226.99.73',
                logoSrc: '/project-logos/easy-living-favicon.ico',
                titleKey: 'about.cases.easyLiving.title',
                industryKey: 'about.cases.easyLiving.industry',
                resultKey: 'about.cases.easyLiving.result',
                descKey: 'about.cases.easyLiving.desc',
                metricsKeys: [
                  'about.cases.easyLiving.metrics.tours',
                  'about.cases.easyLiving.metrics.gallery',
                  'about.cases.easyLiving.metrics.seo'
                ],
                logoWrapperClass: 'w-20 h-20 rounded-full bg-ink border-line',
                logoInnerClass: 'w-16 h-16 rounded-full overflow-hidden ring-1 ring-line bg-white/5 flex items-center justify-center',
                logoImageClass: 'w-[3.75rem] h-[3.75rem] object-contain'
              },
              {
                badgeKey: 'about.cases.showcase',
                url: 'https://biss-app.netlify.app',
                logoSrc: '/project-logos/biss-logo.png',
                titleKey: 'about.cases.biss.title',
                industryKey: 'about.cases.biss.industry',
                resultKey: 'about.cases.biss.result',
                descKey: 'about.cases.biss.desc',
                metricsKeys: [
                  'about.cases.biss.metrics.fangindex',
                  'about.cases.biss.metrics.offline',
                  'about.cases.biss.metrics.waters'
                ],
                logoWrapperClass: 'w-20 h-20 rounded-full bg-ink border-line',
                logoInnerClass: 'w-16 h-16 rounded-full overflow-hidden ring-1 ring-white/10 bg-[#2db7e6]',
                logoImageClass: 'w-full h-full object-cover scale-[1.18]'
              },
              {
                badgeKey: 'about.cases.showcase',
                url: 'https://spotmap115.netlify.app',
                logoSrc: '/project-logos/spotmap_app_icon.svg',
                titleKey: 'about.cases.spotmap.title',
                industryKey: 'about.cases.spotmap.industry',
                resultKey: 'about.cases.spotmap.result',
                descKey: 'about.cases.spotmap.desc',
                metricsKeys: [
                  'about.cases.spotmap.metrics.categories',
                  'about.cases.spotmap.metrics.darkmode',
                  'about.cases.spotmap.metrics.auth'
                ],
                logoWrapperClass: 'w-20 h-20 rounded-full bg-ink border-line',
                logoInnerClass: 'w-16 h-16 rounded-full overflow-hidden ring-1 ring-line bg-white/5 flex items-center justify-center',
                logoImageClass: 'w-10 h-10 object-contain'
              },
              {
                badgeKey: 'about.cases.showcase',
                url: 'https://chuliobanking.netlify.app',
                logoSrc: '/project-logos/haushalt_app_icon_v3.svg',
                titleKey: 'about.cases.haushalt.title',
                industryKey: 'about.cases.haushalt.industry',
                resultKey: 'about.cases.haushalt.result',
                descKey: 'about.cases.haushalt.desc',
                metricsKeys: [
                  'about.cases.haushalt.metrics.charts',
                  'about.cases.haushalt.metrics.fuel',
                  'about.cases.haushalt.metrics.photo'
                ],
                logoWrapperClass: 'w-20 h-20 rounded-full bg-ink border-line',
                logoInnerClass: 'w-16 h-16 rounded-full overflow-hidden ring-1 ring-line bg-white/5 flex items-center justify-center',
                logoImageClass: 'w-10 h-10 object-contain'
              },
              {
                badgeKey: 'about.cases.showcase',
                url: 'https://financemarket.netlify.app/app',
                logoSrc: '/project-logos/congress_tracker_app_icon.svg',
                titleKey: 'about.cases.congress.title',
                industryKey: 'about.cases.congress.industry',
                resultKey: 'about.cases.congress.result',
                descKey: 'about.cases.congress.desc',
                metricsKeys: [
                  'about.cases.congress.metrics.nextjs',
                  'about.cases.congress.metrics.prisma',
                  'about.cases.congress.metrics.charts'
                ],
                logoWrapperClass: 'w-20 h-20 rounded-full bg-ink border-line',
                logoInnerClass: 'w-16 h-16 rounded-full overflow-hidden ring-1 ring-line bg-white/5 flex items-center justify-center',
                logoImageClass: 'w-10 h-10 object-contain'
              }
            ].map((project, i) => (
              <div
                key={i}
                className="relative rounded-3xl p-8 border border-line bg-surface"
              >
                <div className="absolute -top-3 left-6 flex gap-2">
                  <div className="px-3 py-1 bg-brand text-brand-on text-xs font-semibold rounded-full">
                    {t(project.badgeKey)}
                  </div>
                  {project.customerBadgeKey && (
                    <div className="px-3 py-1 bg-surface border border-brand-2/50 text-brand-2 text-xs font-semibold rounded-full">
                      {t(project.customerBadgeKey)}
                    </div>
                  )}
                </div>
                <div className="flex items-start justify-between gap-6 mb-6">
                  <div className="min-w-0">
                    <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">{t(project.industryKey)}</p>
                    <h3 className="text-2xl font-bold mb-2 text-balance">{t(project.titleKey)}</h3>
                    <p className="text-cyan-400 font-semibold">{t(project.resultKey)}</p>
                  </div>
                  <a 
                    href={project.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className={`shrink-0 ${project.logoWrapperClass} border flex items-center justify-center transition-colors duration-200 hover:border-brand`}
                  >
                    <div className={project.logoInnerClass}>
                      <img src={project.logoSrc} alt={t(project.titleKey)} className={project.logoImageClass} />
                    </div>
                  </a>
                </div>
                <p className="text-gray-400 text-sm mb-6 leading-relaxed">{t(project.descKey)}</p>
                <div className="space-y-2">
                  {project.metricsKeys.map((metric, index) => (
                    <div key={index} className="flex items-center gap-2 text-sm text-gray-300">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                      {t(metric)}
                    </div>
                  ))}
                </div>
              </div>
            ))}

            <div className="relative rounded-3xl p-8 border border-dashed border-line flex flex-col items-center justify-center text-center xl:col-span-1 md:col-span-2 xl:col-span-1">
              <Sparkles className="w-10 h-10 text-brand-2 mb-4" strokeWidth={1.5} />
              <h3 className="text-xl font-bold mb-3">{t('about.cases.yourProject.title')}</h3>
              <p className="text-gray-400 text-sm mb-6 max-w-xs">{t('about.cases.yourProject.desc')}</p>
              <button
                onClick={() => setModalOpen(true)}
                className="inline-flex items-center gap-2 btn-primary px-6 py-3 text-sm"
              >
                {t('cta.button')}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <Divider />

      {/* ═══════════════════════════════════════════════════════════════
          PROCESS - How we work together
      ═══════════════════════════════════════════════════════════════ */}
      <section
        id="ablauf"
        ref={processFade.ref}
        className={`py-10 md:py-16 px-6 transition-all duration-1000 delay-200 ${
          processFade.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="kicker mb-4 block">{t('process.badge')}</span>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">{t('process.title')}</h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">{t('process.subtitle')}</p>
          </div>

          <ol className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {t('process.steps', { returnObjects: true }).map((step, i) => (
              <li
                key={step.title}
                className="bg-surface border border-line rounded-3xl p-6"
              >
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-brand/40 text-brand text-sm font-semibold mb-4">
                  {i + 1}
                </span>
                <h3 className="text-lg font-semibold mb-2 leading-tight">{step.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Divider />

      {/* ═══════════════════════════════════════════════════════════════
          FINAL CTA - Bold with gradient
      ═══════════════════════════════════════════════════════════════ */}
      <section 
        ref={ctaFade.ref}
        className={`py-16 md:py-24 px-6 relative transition-all duration-1000 delay-200 ${
          ctaFade.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <span className="kicker inline-flex items-center gap-2 mb-6">
            <Sparkles className="w-4 h-4" strokeWidth={1.5} />
            {t('cta.badge')}
          </span>
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            {t('cta.title')}{' '}
            <span className="text-gradient">
              {t('cta.titleHighlight')}
            </span>
          </h2>
          <p className="text-gray-400 text-xl mb-10 max-w-2xl mx-auto">
            {t('cta.subtitle')}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => setModalOpen(true)}
              className="group inline-flex items-center justify-center gap-3 btn-primary px-6 sm:px-10 py-4 sm:py-5 text-base sm:text-lg"
            >
              {t('cta.button')}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
          
          <p className="mt-8 text-sm text-gray-600">
            {t('cta.note')}
          </p>
        </div>
      </section>

      </main>

      {/* ═══════════════════════════════════════════════════════════════
          FOOTER
      ═══════════════════════════════════════════════════════════════ */}
      <footer className="py-12 sm:py-16 px-6 border-t border-line bg-ink">
        <div className="max-w-6xl mx-auto">
          {/* Main Footer Grid - 3 columns */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-12 mb-10">
            {/* Brand - spans 2 cols on mobile, 1 on desktop */}
            <div className="col-span-2 md:col-span-1">
              <div className="mb-4">
                <Logo className="h-8 w-auto" animate={false} />
              </div>
              <p className="text-gray-500 text-sm mb-5 max-w-xs">
                {t('footer.tagline')}
              </p>
              <div className="flex gap-3">
                <a 
                  href="https://linkedin.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-9 h-9 rounded-full bg-white/5 border border-line flex items-center justify-center hover:bg-violet-500/20 hover:border-violet-500/50 transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a 
                  href="https://twitter.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  aria-label="Twitter"
                  className="w-9 h-9 rounded-full bg-white/5 border border-line flex items-center justify-center hover:bg-violet-500/20 hover:border-violet-500/50 transition-colors"
                >
                  <Twitter className="w-4 h-4" />
                </a>
                <a 
                  href={`mailto:${email}`} 
                  aria-label="E-Mail"
                  className="w-9 h-9 rounded-full bg-white/5 border border-line flex items-center justify-center hover:bg-violet-500/20 hover:border-violet-500/50 transition-colors"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>
            
            {/* Leistungen */}
            <div>
              <h4 className="text-xs font-semibold tracking-[0.2em] text-gray-400 uppercase mb-4">{t('footer.services')}</h4>
              <ul className="space-y-2.5 text-sm text-gray-500">
                <li><a href="#leistungen" className="hover:text-white transition-colors">{t('footer.servicesItems.web')}</a></li>
                <li><a href="#leistungen" className="hover:text-white transition-colors">{t('footer.servicesItems.apps')}</a></li>
                <li><a href="#leistungen" className="hover:text-white transition-colors">{t('footer.servicesItems.automation')}</a></li>
                <li><a href="#leistungen" className="hover:text-white transition-colors">{t('footer.servicesItems.design')}</a></li>
              </ul>
            </div>
            
            {/* Unternehmen */}
            <div>
              <h4 className="text-xs font-semibold tracking-[0.2em] text-gray-400 uppercase mb-4">{t('footer.company')}</h4>
              <ul className="space-y-2.5 text-sm text-gray-500">
                <li><Link to="/ueber-uns" className="hover:text-white transition-colors">{t('nav.about')}</Link></li>
                <li><Link to="/impressum" className="hover:text-white transition-colors">{t('footer.legal.imprint')}</Link></li>
                <li><Link to="/datenschutz" className="hover:text-white transition-colors">{t('footer.legal.privacy')}</Link></li>
              </ul>
            </div>
          </div>
          
          {/* Copyright Bar - same 3-col grid so Made with starts at same position as UNTERNEHMEN */}
          <div className="pt-6 border-t border-line">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-12">
              <p className="text-xs text-gray-600 col-span-1 md:col-span-2">
                {t('footer.copyright', { year: new Date().getFullYear() })}
              </p>
              <p className="text-xs text-gray-500">
                {t('footer.madeWith')}
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* ═══════════════════════════════════════════════════════════════
          CONTACT MODAL
      ═══════════════════════════════════════════════════════════════ */}
      {modalOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 animate-fadeIn" 
          onClick={() => setModalOpen(false)}
        >
          <div className="absolute inset-0 bg-ink/80 backdrop-blur-sm" />
          <div 
            className="relative bg-surface border border-line rounded-2xl sm:rounded-3xl w-full max-w-lg p-5 sm:p-8 animate-scaleIn max-h-[90vh] overflow-y-auto"
            onClick={e => e.stopPropagation()}
          >
            <button 
              onClick={() => setModalOpen(false)} 
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            
            <div className="text-center mb-8 relative z-10">
              <Sparkles className="w-8 h-8 text-brand mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-2">{t('contact.title')}</h3>
              <p className="text-gray-400">{t('contact.subtitle')}</p>
            </div>
            
            {/* Success Message */}
            {submitStatus === 'success' && (
              <div className="relative z-10 p-4 rounded-xl bg-brand/10 border border-brand/30 text-brand text-center mb-4">
                <CheckCircle2 className="w-6 h-6 mx-auto mb-2" />
                <p className="font-medium">{t('contact.success.title')}</p>
                <p className="text-sm text-fg-2">{t('contact.success.message')}</p>
              </div>
            )}
            
            {/* Error Message */}
            {submitStatus === 'error' && (
              <div className="relative z-10 p-4 rounded-xl bg-danger/10 border border-danger/30 text-danger text-center mb-4">
                <p className="font-medium">{t('contact.error.title')}</p>
                <p className="text-sm">{t('contact.error.message')}</p>
              </div>
            )}
            
            {/* Form - hidden when success */}
            {submitStatus !== 'success' && (
              <form 
                name="contact"
                method="POST"
                data-netlify="true"
                data-netlify-honeypot="bot-field"
                onSubmit={handleSubmit} 
                className="space-y-4 relative z-10"
              >
                {/* Hidden fields for Netlify */}
                <input type="hidden" name="form-name" value="contact" />
                <input type="hidden" name="bot-field" />
                
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">{t('contact.form.name')} *</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={form.name}
                    onChange={e => setForm({...form, name: e.target.value})}
                    className="w-full bg-white/5 border border-line rounded-xl px-4 py-3.5 focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-all"
                    placeholder={t('contact.form.namePlaceholder')}
                    disabled={isSubmitting}
                  />
                </div>
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">{t('contact.form.email')} *</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={e => setForm({...form, email: e.target.value})}
                    className="w-full bg-white/5 border border-line rounded-xl px-4 py-3.5 focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-all"
                    placeholder={t('contact.form.emailPlaceholder')}
                    disabled={isSubmitting}
                  />
                </div>
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">{t('contact.form.phone')}</label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={e => setForm({...form, phone: e.target.value})}
                    className="w-full bg-white/5 border border-line rounded-xl px-4 py-3.5 focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-all"
                    placeholder={t('contact.form.phonePlaceholder')}
                    disabled={isSubmitting}
                  />
                </div>
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">{t('contact.form.message')} *</label>
                  <textarea
                    name="message"
                    required
                    rows={3}
                    value={form.message}
                    onChange={e => setForm({...form, message: e.target.value})}
                    className="w-full bg-white/5 border border-line rounded-xl px-4 py-3.5 focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-all resize-none"
                    placeholder={t('contact.form.messagePlaceholder')}
                    disabled={isSubmitting}
                  />
                </div>
                <div className="flex items-start gap-2 text-xs text-gray-500">
                  <input
                    type="checkbox"
                    name="contactConsent"
                    required
                    className="mt-1 w-4 h-4 rounded border-white/20 bg-white/5"
                    disabled={isSubmitting}
                  />
                  <label className="text-left">
                    {t('contact.form.consentText')}{' '}
                    <Link 
                      to="/datenschutz" 
                      className="text-cyan-400 hover:text-cyan-300 underline underline-offset-2 transition-colors"
                    >
                      {t('contact.form.consentPrivacy')}
                    </Link>
                  </label>
                </div>
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full btn-primary py-4 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      {t('contact.form.sending')}
                    </span>
                  ) : (
                    t('contact.form.submit')
                  )}
                </button>
                <p className="text-center text-xs text-gray-600">
                  {t('contact.form.note')}
                </p>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
