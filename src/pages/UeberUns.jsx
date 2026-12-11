import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  ArrowRight,
  Anchor,
  Sparkles,
  TrendingUp,
  Heart,
  Target,
  Shield,
  Zap,
  CheckCircle2,
  Quote,
  Calendar,
  Compass,
  Ship,
  Hammer,
  Workflow,
  MessagesSquare,
  ChefHat,
  Linkedin,
  ExternalLink
} from 'lucide-react';
import Logo from '../components/Logo';
import Divider from '../components/Divider';
import ThemeToggle from '../components/ThemeToggle';
import LanguageToggle from '../components/LanguageToggle';
import { useTranslation } from 'react-i18next';

/**
 * Fade In Animation Hook
 */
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
 * Über Uns Page - Komplett überarbeitet
 * SEO: Digitalisierung KMU Deutschland, Digitalisierungsagentur Mittelstand
 * Tonfall: Schwäbischer Handwerksmeister - nahbar, ehrlich, bodenständig
 */
export default function UeberUns() {
  const { t } = useTranslation();
  const heroFade = useFadeIn();
  const expertiseFade = useFadeIn();
  const storyFade = useFadeIn();
  const missionFade = useFadeIn();
  const teamFade = useFadeIn();
  const quoteFade = useFadeIn();
  const ctaFade = useFadeIn();
  
  // Modal states
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [jobModalOpen, setJobModalOpen] = useState(false);
  const [jobFormSubmitted, setJobFormSubmitted] = useState(false);
  
  // Contact form state (like LandingPage)
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // null, 'success', 'error'
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const formData = new FormData(e.target);
      await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(formData).toString()
      });
      setSubmitStatus('success');
      setForm({ name: '', email: '', phone: '', message: '' });
    } catch (error) {
      setSubmitStatus('error');
    }
    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen bg-ink text-fg">
      
      {/* HEADER */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-ink/90 backdrop-blur-xl border-b border-line">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link 
            to="/" 
            className="flex items-center rounded-md"
            aria-label="Adaptify Labs, Startseite"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <Logo className="h-7 sm:h-9 w-auto shrink-0" />
          </Link>
          <div className="flex items-center gap-2 sm:gap-3">
            <ThemeToggle />
            <Link to="/" className="hidden sm:flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
              <ArrowLeft className="w-4 h-4" />
              <span>{t('nav.backToHome')}</span>
            </Link>
            <Link to="/" className="sm:hidden flex items-center gap-1.5 text-gray-400 hover:text-white transition-colors text-sm">
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{t('nav.back')}</span>
            </Link>
            {/* Language Toggle - dezent rechts */}
            <LanguageToggle />
          </div>
        </div>
      </header>

      {/* HERO */}
      <section 
        ref={heroFade.ref}
        className={`pt-32 pb-12 md:pt-40 md:pb-16 px-6 relative transition-all duration-1000 ${
          heroFade.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        
        <div className="max-w-4xl xl:max-w-6xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 text-sm text-brand mb-6 border border-line rounded-full px-4 py-2 bg-surface">
            <Heart className="w-4 h-4" />
            <span>{t('about.badge')}</span>
          </div>
          
          <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight mb-6 xl:mb-8 hyphens-manual">
            {t('about.hero.title')}{' '}
            <br className="hidden md:inline" />
            <span className="text-gradient">
              {t('about.hero.titleHighlight')}
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            {t('about.hero.subtitle')}
          </p>
        </div>
      </section>

      <Divider />

      {/* ERFAHRUNG */}
      <section 
        ref={expertiseFade.ref}
        className={`py-10 md:py-16 px-6 transition-all duration-1000 delay-200 ${
          expertiseFade.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <span className="kicker mb-4 block">{t('about.expertise.badge')}</span>
            <h2 className="text-2xl md:text-4xl font-bold mb-6">{t('about.expertise.title')}</h2>
            <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              {t('about.expertise.subtitle')}
            </p>
          </div>

          <div className="grid lg:grid-cols-5 gap-6 lg:gap-8">
            <div className="lg:col-span-3 grid sm:grid-cols-2 gap-6">
              {[
                { icon: Compass, key: 'process' },
                { icon: Workflow, key: 'automation' },
                { icon: MessagesSquare, key: 'explain' },
                { icon: ChefHat, key: 'practice' }
              ].map((card) => (
                <div key={card.key} className="bg-surface border border-line rounded-3xl p-7 transition-colors duration-300 hover:border-brand/40 flex flex-col">
                  <card.icon className="w-7 h-7 text-brand mb-5" strokeWidth={1.75} />
                  <h3 className="text-lg font-semibold mb-3 leading-tight">{t(`about.expertise.cards.${card.key}.title`)}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed flex-1">{t(`about.expertise.cards.${card.key}.desc`)}</p>
                </div>
              ))}
              <p className="sm:col-span-2 text-gray-300 leading-relaxed border-l-2 border-brand-2 pl-5 py-1">
                {t('about.expertise.ai')}
              </p>
            </div>

            <div className="lg:col-span-2 bg-surface border border-line rounded-3xl p-7 md:p-8 flex flex-col">
              <h3 className="text-lg font-semibold mb-6">{t('about.expertise.timeline.title')}</h3>
              <ol className="relative border-l border-line ml-1 space-y-6 flex-1">
                {t('about.expertise.timeline.items', { returnObjects: true }).map((item, i) => (
                  <li key={i} className="pl-6 relative">
                    <span className={`absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full ${i === 0 ? 'bg-brand' : 'bg-line border border-gray-600'}`} />
                    <p className="text-xs uppercase tracking-wider text-gray-500 mb-1">{item.when}</p>
                    <p className="font-semibold leading-snug">{item.what}</p>
                    {item.where && <p className="text-sm text-gray-400">{item.where}</p>}
                  </li>
                ))}
              </ol>
              <a
                href="https://www.linkedin.com/in/julius-schulze-946789262/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 text-sm text-cyan-400 hover:text-cyan-300 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                {t('about.expertise.timeline.linkedin')}
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <Divider />

      {/* STORY - Easy Living */}
      <section 
        ref={storyFade.ref}
        className={`pt-8 pb-10 md:pt-12 md:pb-16 px-6 transition-all duration-1000 delay-200 ${
          storyFade.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="kicker mb-4 block">{t('about.story.badge')}</span>
            <h2 className="text-2xl md:text-4xl font-bold mb-4">
              {t('about.story.title')}
            </h2>
          </div>
          
          {/* Die große Story */}
          <div className="bg-surface border border-line rounded-3xl p-8 md:p-12 mb-12">
            <div className="grid lg:grid-cols-5 gap-10">
              <div className="lg:col-span-3 space-y-6 text-gray-300 leading-relaxed">
                <div className="flex items-center gap-3 mb-6">
                  <Ship className="w-8 h-8 text-cyan-400" />
                  <h3 className="text-2xl font-bold text-white">{t('about.story.easyLiving.title')}</h3>
                </div>
                
                <p className="text-lg">
                  <strong className="text-white">{t('about.story.easyLiving.built')}</strong> {t('about.story.easyLiving.builtDesc')}
                </p>
                
                <p>
                  {t('about.story.easyLiving.charterIntro')} <strong className="text-white">{t('about.story.easyLiving.charterLocations')}</strong>. {t('about.story.easyLiving.charterDesc')}
                </p>
                
                <p>
                  <strong className="text-white">{t('about.story.easyLiving.businessGood')}</strong> {t('about.story.easyLiving.businessDesc')}
                </p>
                
                <p className="text-lg text-white">
                  {t('about.story.easyLiving.butWebsite')}
                </p>
                
                <p>
                  {t('about.story.easyLiving.noSeo')}
                </p>
              </div>
              
              <div className="lg:col-span-2">
                <div className="bg-ink border border-line rounded-3xl p-6 sticky top-28">
                  <div className="flex items-center gap-3 mb-4">
                    <Hammer className="w-6 h-6 text-brand-2" />
                    <span className="text-sm font-medium text-brand-2">{t('about.story.card.yearsWork')}</span>
                  </div>
                  
                  <Anchor className="w-16 h-16 text-cyan-400 mb-4" />
                  <h4 className="text-xl font-bold mb-2">Easy Living</h4>
                  <p className="text-gray-500 text-sm mb-4">{t('about.story.card.specs')}</p>
                  
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center gap-2 text-gray-400">
                      <Compass className="w-4 h-4 text-cyan-400" />
                      <span>{t('about.story.card.locations')}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-400">
                      <Calendar className="w-4 h-4 text-cyan-400" />
                      <span>{t('about.story.card.since')}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-400">
                      <Heart className="w-4 h-4 text-cyan-400" />
                      <span>{t('about.story.card.oneMan')}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Problem + Lösung */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-surface border border-line rounded-3xl p-8">
              <h4 className="text-lg font-semibold mb-4 text-white flex items-center gap-2">
                <span className="text-2xl">🤔</span> {t('about.story.problem.title')}
              </h4>
              <p className="text-gray-400 leading-relaxed">
                {t('about.story.problem.text1')}
                <strong className="text-white"> {t('about.story.problem.text1Bold')}</strong>
              </p>
              <p className="text-gray-400 mt-4 leading-relaxed">
                {t('about.story.problem.text2')}
              </p>
            </div>
            
            <div className="bg-surface border border-brand/40 rounded-3xl p-8">
              <h4 className="text-lg font-semibold mb-4 text-white flex items-center gap-2">
                <span className="text-2xl">💡</span> {t('about.story.solution.title')}
              </h4>
              <p className="text-gray-300 leading-relaxed">
                <strong className="text-white">{t('about.story.solution.text1Bold')}</strong> {t('about.story.solution.text1')}
              </p>
              <p className="text-gray-300 mt-4 leading-relaxed">
                {t('about.story.solution.text2')}
              </p>
            </div>
          </div>
          
          {/* Erkenntnis */}
          <div className="bg-surface border border-line rounded-3xl p-8 md:p-10 text-center">
            <Sparkles className="w-10 h-10 text-brand-2 mx-auto mb-6" />
            <h3 className="text-xl md:text-2xl font-bold mb-4">{t('about.story.realization.title')}</h3>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed">
              {t('about.story.realization.text1')} <strong className="text-white">{t('about.story.realization.text1Bold')}</strong> {t('about.story.realization.text1End')}
            </p>
            <p className="text-xl text-white mt-6 font-semibold">
              {t('about.story.realization.question')}
            </p>
            <p className="text-gray-400 mt-4">
              {t('about.story.realization.answer')}
            </p>
          </div>
        </div>
      </section>

      <Divider />

      {/* MISSION */}
      <section 
        ref={missionFade.ref}
        className={`py-10 md:py-16 px-6 transition-all duration-1000 delay-200 ${
          missionFade.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="kicker mb-4 block">{t('about.mission.badge')}</span>
            <h2 className="text-2xl md:text-4xl font-bold mb-6">{t('about.mission.title')}</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              {t('about.mission.subtitle')}
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Target, titleKey: 'about.mission.values.custom.title', descKey: 'about.mission.values.custom.desc' },
              { icon: Shield, titleKey: 'about.mission.values.honest.title', descKey: 'about.mission.values.honest.desc' },
              { icon: Zap, titleKey: 'about.mission.values.fast.title', descKey: 'about.mission.values.fast.desc' },
              { icon: Heart, titleKey: 'about.mission.values.partner.title', descKey: 'about.mission.values.partner.desc' }
            ].map((value, i) => (
              <div key={i} className="service-card bg-surface border border-line rounded-3xl p-8 transition-colors duration-300 hover:border-brand/40 flex flex-col">
                <value.icon className="w-8 h-8 text-brand mb-6" />
                <h3 className="text-xl font-semibold mb-3 leading-tight">{t(value.titleKey)}</h3>
                <p className="text-gray-400 text-sm leading-relaxed flex-1">{t(value.descKey)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Divider />

      {/* TEAM */}
      <section 
        ref={teamFade.ref}
        className={`py-10 md:py-16 px-6 transition-all duration-1000 delay-200 ${
          teamFade.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="kicker mb-4 block">{t('about.team.badge')}</span>
            <h2 className="text-2xl md:text-4xl font-bold mb-4">{t('about.team.title')}</h2>
            <p className="text-gray-500 max-w-xl mx-auto">{t('about.team.subtitle')}</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-surface border border-line rounded-3xl p-8">
              <div className="w-20 h-20 rounded-full bg-brand text-brand-on flex items-center justify-center mb-6 text-2xl font-bold">JS</div>
              <h3 className="text-xl font-bold mb-1">Julius Schulze</h3>
              <p className="text-cyan-400 text-sm mb-4">{t('about.team.julius.role')}</p>
              <p className="text-gray-400 italic mb-6">
                {t('about.team.julius.quote')}
              </p>
              <div className="flex flex-wrap gap-2">
                {[t('about.team.julius.skills.react'), t('about.team.julius.skills.node'), t('about.team.julius.skills.automation'), t('about.team.julius.skills.atlassian')].map((skill, j) => (
                  <span key={j} className="text-xs px-3 py-1 rounded-full bg-white/5 border border-line text-gray-400">{skill}</span>
                ))}
              </div>
              <a
                href="https://www.linkedin.com/in/julius-schulze-946789262/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-sm text-cyan-400 hover:text-cyan-300 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                {t('about.team.julius.linkedin')}
              </a>
            </div>
            
            <div className="bg-surface border border-line rounded-3xl p-8">
              <div className="w-20 h-20 rounded-full border border-dashed border-brand-2 text-brand-2 flex items-center justify-center mb-6 text-2xl font-bold">+1</div>
              <h3 className="text-xl font-bold mb-1">{t('about.team.hiring.title')}</h3>
              <p className="text-cyan-400 text-sm mb-4">{t('about.team.hiring.badge')}</p>
              <p className="text-gray-400 italic mb-6">
                {t('about.team.hiring.text')}
              </p>
              <button 
                onClick={() => setJobModalOpen(true)}
                className="text-cyan-400 text-sm hover:text-cyan-300 transition-colors flex items-center gap-2"
              >
                → {t('about.team.hiring.button')}
              </button>
            </div>
          </div>
        </div>
      </section>

      <Divider />

      {/* ZITAT */}
      <section 
        ref={quoteFade.ref}
        className={`py-10 md:py-16 px-6 transition-all duration-1000 delay-200 ${
          quoteFade.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="max-w-4xl mx-auto text-center">
          <Quote className="w-12 h-12 text-brand-2 mx-auto mb-8 opacity-60" />
          <blockquote className="text-2xl md:text-3xl font-medium text-white leading-relaxed mb-8">
            {t('about.quote.text')}
          </blockquote>
          <p className="text-gray-500">{t('about.quote.author')}</p>
        </div>
      </section>

      <Divider />

      {/* CTA */}
      <section 
        ref={ctaFade.ref}
        className={`py-16 md:py-24 px-6 relative transition-all duration-1000 delay-200 ${
          ctaFade.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <TrendingUp className="w-12 h-12 text-cyan-400 mx-auto mb-6" />
          <h2 className="text-3xl md:text-5xl font-bold mb-6">{t('about.cta.title')}</h2>
          <p className="text-lg text-gray-400 mb-10 max-w-2xl mx-auto">
            {t('about.cta.subtitle')}
          </p>
          
          <button 
            onClick={() => setContactModalOpen(true)}
            className="group inline-flex items-center justify-center gap-3 btn-primary px-6 sm:px-8 py-4 text-base sm:text-lg"
          >
            {t('about.cta.button')}
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          
          <p className="mt-6 text-sm text-gray-600">
            {t('about.cta.note')}
          </p>
        </div>
      </section>

      {/* KONTAKT MODAL (wie LandingPage) */}
      {contactModalOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 animate-fadeIn" 
          onClick={() => setContactModalOpen(false)}
        >
          <div className="absolute inset-0 bg-ink/80 backdrop-blur-sm" />
          <div 
            className="relative bg-surface border border-line rounded-2xl sm:rounded-3xl w-full max-w-lg p-5 sm:p-8 max-h-[90vh] overflow-y-auto"
            onClick={e => e.stopPropagation()}
          >
            <button 
              onClick={() => setContactModalOpen(false)} 
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
            >
              <span className="text-xl">✕</span>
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
                name="contact-ueber-uns"
                method="POST"
                data-netlify="true"
                data-netlify-honeypot="bot-field"
                onSubmit={handleSubmit} 
                className="space-y-4 relative z-10"
              >
                <input type="hidden" name="form-name" value="contact-ueber-uns" />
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

      {/* BEWERBUNG MODAL */}
      {jobModalOpen && (
        <div className="fixed inset-0 bg-ink/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-surface border border-line rounded-3xl p-8 max-w-lg w-full max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold">Schreib mir</h3>
              <button onClick={() => { setJobModalOpen(false); setJobFormSubmitted(false); }} className="text-gray-500 hover:text-white">✕</button>
            </div>
            
            {jobFormSubmitted ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                </div>
                <h4 className="text-xl font-bold mb-2">Nachricht ist angekommen</h4>
                <p className="text-gray-400">Ich lese sie mir in Ruhe durch und melde mich bei dir.</p>
              </div>
            ) : (
              <form 
                name="bewerbung" 
                method="POST" 
                data-netlify="true"
                netlify-honeypot="bot-field"
                onSubmit={(e) => {
                  e.preventDefault();
                  const form = e.target;
                  fetch('/', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                    body: new URLSearchParams(new FormData(form)).toString()
                  }).then(() => setJobFormSubmitted(true)).catch(() => alert('Fehler beim Senden'));
                }}
                className="space-y-4"
              >
                <input type="hidden" name="form-name" value="bewerbung" />
                <p className="hidden"><label>Nicht ausfüllen: <input name="bot-field" /></label></p>
                
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Name *</label>
                  <input type="text" name="name" required className="w-full bg-white/5 border border-line rounded-xl px-4 py-3 focus:border-brand focus:outline-none" />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">E-Mail *</label>
                  <input type="email" name="email" required className="w-full bg-white/5 border border-line rounded-xl px-4 py-3 focus:border-brand focus:outline-none" />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Telefon</label>
                  <input type="tel" name="phone" className="w-full bg-white/5 border border-line rounded-xl px-4 py-3 focus:border-brand focus:outline-none" />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Erfahrung / Skills</label>
                  <input type="text" name="experience" placeholder="z. B. Websites, Design, Automatisierung" className="w-full bg-white/5 border border-line rounded-xl px-4 py-3 focus:border-brand focus:outline-none" />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Erzähl was über dich *</label>
                  <textarea name="about" rows={5} required placeholder="Was treibt dich an? Was kannst du gut?" className="w-full bg-white/5 border border-line rounded-xl px-4 py-3 focus:border-brand focus:outline-none resize-none" />
                </div>
                <div className="flex items-start gap-2 text-xs text-gray-500">
                  <input
                    type="checkbox"
                    name="contactConsent"
                    required
                    className="mt-1 w-4 h-4 rounded border-white/20 bg-white/5"
                  />
                  <span className="text-left">
                    {t('contact.form.consentText')}{' '}
                    <Link 
                      to="/datenschutz" 
                      className="text-cyan-400 hover:text-cyan-300 underline underline-offset-2 transition-colors"
                    >
                      {t('contact.form.consentPrivacy')}
                    </Link>
                  </span>
                </div>
                <button type="submit" className="w-full btn-primary py-4">
                  Nachricht senden
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="py-12 px-6 border-t border-line bg-ink">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <Logo className="h-8 w-auto" animate={false} />
          
          <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-500">
            <Link to="/" className="hover:text-white transition-colors">{t('about.footer.home')}</Link>
            <Link to="/impressum" className="hover:text-white transition-colors">{t('footer.legal.imprint')}</Link>
            <Link to="/datenschutz" className="hover:text-white transition-colors">{t('footer.legal.privacy')}</Link>
          </div>
          
          <p className="text-sm text-gray-600">{t('footer.madeWith')}</p>
        </div>
      </footer>
    </div>
  );
}
