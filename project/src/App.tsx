import { useState, useEffect, useRef } from 'react';
import type { LucideIcon } from 'lucide-react';
import {
  HardHat,
  Building2,
  Hammer,
  Wrench,
  ShieldCheck,
  Phone,
  Mail,
  MapPin,
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  CheckCircle,
  Star,
  Clock,
  Award,
  Zap,
  Home,
  Landmark,
  Quote,
} from 'lucide-react';
import { siteConfig, projectCategories, type Project } from './siteConfig';
import { submitContactForm } from './lib/submitContactForm';

const SERVICE_ICONS: LucideIcon[] = [
  Home,
  Zap,
  Wrench,
  Landmark,
  Building2,
  HardHat,
  Hammer,
  Wrench,
  ShieldCheck,
  Clock,
];

const STAT_ICONS: LucideIcon[] = [Clock, Award, Building2, Star];

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

function useScrolled(threshold = 20) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > threshold);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, [threshold]);
  return scrolled;
}

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

function WhatsAppIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.881 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function Logo({ className = 'h-12 w-auto' }: { className?: string }) {
  return (
    <img
      src="/logo.png"
      alt={siteConfig.companyName}
      className={`${className} object-contain`}
    />
  );
}

function ProjectDetailModal({ project, onClose }: { project: Project; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6" role="dialog" aria-modal="true">
      <button type="button" className="absolute inset-0 bg-gray-950/70 backdrop-blur-sm" onClick={onClose} aria-label="Close" />
      <div className="relative bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/90 hover:bg-white shadow-md text-gray-600 hover:text-gray-900 transition-colors"
          aria-label="Close"
        >
          <X size={20} />
        </button>

        <div className="aspect-[16/9] overflow-hidden bg-gray-100 rounded-t-2xl">
          <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="text-xs font-semibold text-tdg-blue uppercase tracking-wider">{project.category}</span>
            {project.year && (
              <span className="text-xs text-gray-400">· {project.year}</span>
            )}
            {project.isPlaceholder && (
              <span className="text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200 px-2 py-0.5 rounded-full">
                Sample — edit in siteConfig
              </span>
            )}
          </div>

          <h3 className="text-2xl font-extrabold text-gray-900 mb-3">{project.title}</h3>
          <p className="text-gray-600 leading-relaxed">{project.detailedDescription}</p>

          {project.testimonial && (
            <div className="mt-8 p-6 bg-tdg-navy/5 border border-tdg-blue/15 rounded-xl">
              <Quote size={22} className="text-tdg-blue mb-3" />
              <p className="text-gray-700 italic leading-relaxed">"{project.testimonial.quote}"</p>
              <div className="mt-4 pt-4 border-t border-tdg-blue/10">
                <div className="font-semibold text-gray-900 text-sm">{project.testimonial.clientName}</div>
                {project.testimonial.clientRole && (
                  <div className="text-gray-500 text-xs mt-0.5">{project.testimonial.clientRole}</div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ProjectsSection() {
  const { projects } = siteConfig;
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filtered =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <>
      <FadeIn className="flex flex-wrap justify-center gap-2 mb-10">
        {['All', ...projectCategories].map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              activeCategory === cat
                ? 'bg-tdg-navy text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </FadeIn>

      {filtered.length === 0 ? (
        <FadeIn className="text-center py-12 text-gray-500">
          No projects in this category yet. Add one in <code className="text-tdg-blue">siteConfig.ts</code>.
        </FadeIn>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project, i) => (
            <FadeIn key={project.id} delay={i * 80}>
              <article className="group flex flex-col h-full bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 overflow-hidden">
                <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {project.isPlaceholder && (
                    <span className="absolute top-3 left-3 text-[10px] font-semibold uppercase tracking-wider bg-white/90 text-gray-600 px-2 py-1 rounded">
                      Sample photo
                    </span>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-950/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                <div className="flex flex-col flex-1 p-5">
                  <span className="text-xs font-semibold text-tdg-blue uppercase tracking-wider">
                    {project.category}{project.year ? ` · ${project.year}` : ''}
                  </span>
                  <h3 className="text-gray-900 font-bold text-lg mt-1">{project.title}</h3>
                  <p className="text-gray-500 text-sm mt-2 leading-relaxed flex-1">{project.summary}</p>

                  {project.testimonial && (
                    <p className="text-gray-400 text-xs mt-3 line-clamp-2 italic">
                      "{project.testimonial.quote}"
                    </p>
                  )}

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="mt-4 inline-flex items-center gap-1.5 text-tdg-blue hover:text-tdg-blue-dark text-sm font-semibold transition-colors"
                  >
                    View details <ArrowRight size={14} />
                  </button>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      )}

      {selectedProject && (
        <ProjectDetailModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </>
  );
}

function FadeIn({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  const { ref, inView } = useInView();
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const scrolled = useScrolled();

  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="font-sans text-gray-900 antialiased">
      {/* ── Navbar ── */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => scrollTo(e, '#home')}
            className="flex items-center gap-3 group"
          >
            <Logo className="h-12 sm:h-14 w-auto" />
            <span className={`hidden sm:block text-xl font-bold tracking-tight transition-colors ${scrolled ? 'text-tdg-navy' : 'text-white'}`}>
              TD General <span className="text-tdg-blue">Construction</span>
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => scrollTo(e, link.href)}
                className={`text-sm font-medium transition-colors hover:text-tdg-blue ${
                  scrolled ? 'text-gray-700' : 'text-white/90'
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => scrollTo(e, '#contact')}
              className="ml-2 bg-tdg-blue hover:bg-tdg-blue-dark text-white text-sm font-semibold px-5 py-2.5 rounded transition-colors"
            >
              Get a Quote
            </a>
          </nav>

          {/* Mobile toggle */}
          <button
            className={`md:hidden p-2 rounded transition-colors ${scrolled ? 'text-gray-700' : 'text-white'}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ${
            menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
          } bg-white border-t border-gray-100`}
        >
          <div className="px-4 py-4 flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => scrollTo(e, link.href)}
                className="text-gray-700 font-medium py-2.5 px-3 rounded hover:bg-gray-50 transition-colors text-sm"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => scrollTo(e, '#contact')}
              className="mt-2 bg-tdg-blue hover:bg-tdg-blue-dark text-white font-semibold py-3 px-4 rounded text-center text-sm transition-colors"
            >
              Get a Quote
            </a>
          </div>
        </div>
      </header>

      {/* ── Hero ── */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        <div className="absolute inset-0 bg-gray-950">
          <img
            src="/logo-hero.png"
            alt={`${siteConfig.companyName} logo`}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-950/95 via-gray-950/70 to-gray-950/20" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20 w-full">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-tdg-blue/20 border border-tdg-blue/40 text-tdg-blue-light text-xs font-semibold tracking-widest uppercase px-4 py-2 rounded-full mb-6">
              <HardHat size={14} />
              {siteConfig.hero.badge}
            </div>
            <p className="text-tdg-blue-light font-bold text-lg sm:text-xl tracking-wide mb-3">
              TD General <span className="text-white">Construction</span>
            </p>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-[1.1] mb-6">
              {siteConfig.hero.headline}{' '}
              <span className="text-tdg-blue-light">{siteConfig.hero.headlineAccent}</span>
            </h1>
            <p className="text-lg text-gray-300 leading-relaxed mb-10 max-w-xl">
              {siteConfig.hero.description}
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#projects"
                onClick={(e) => scrollTo(e, '#projects')}
                className="inline-flex items-center gap-2 bg-tdg-blue hover:bg-tdg-blue-dark text-white font-semibold px-7 py-3.5 rounded transition-colors text-sm"
              >
                View Our Work <ArrowRight size={16} />
              </a>
              <a
                href="#contact"
                onClick={(e) => scrollTo(e, '#contact')}
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold px-7 py-3.5 rounded transition-colors text-sm"
              >
                Contact Us
              </a>
            </div>
          </div>
        </div>

        <a
          href="#services"
          onClick={(e) => scrollTo(e, '#services')}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 hover:text-white transition-colors animate-bounce"
          aria-label="Scroll down"
        >
          <ChevronDown size={28} />
        </a>
      </section>

      {/* ── Stats Band ── */}
      <section className="bg-tdg-navy py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-8">
          {siteConfig.stats.map(({ value, label }, i) => {
            const Icon = STAT_ICONS[i] ?? Star;
            return (
            <FadeIn key={label} delay={i * 80} className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-tdg-blue/15 rounded-full mb-3">
                <Icon size={22} className="text-tdg-blue-light" />
              </div>
              <div className="text-4xl font-extrabold text-white">{value}</div>
              <div className="text-sm text-gray-400 mt-1">{label}</div>
            </FadeIn>
            );
          })}
        </div>
      </section>

      {/* ── Services ── */}
      <section id="services" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-16">
            <span className="text-tdg-blue font-semibold text-sm uppercase tracking-widest">What We Do</span>
            <h2 className="text-4xl font-extrabold text-gray-900 mt-2">Our Services</h2>
            <p className="text-gray-500 mt-4 max-w-xl mx-auto leading-relaxed">
              {siteConfig.servicesIntro}
            </p>
          </FadeIn>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {siteConfig.services.map(({ title, description }, i) => {
              const Icon = SERVICE_ICONS[i] ?? Wrench;
              return (
              <FadeIn key={title} delay={i * 80}>
                <div className="group bg-white rounded-xl p-7 shadow-sm border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 h-full">
                  <div className="w-12 h-12 bg-tdg-blue/10 group-hover:bg-tdg-blue rounded-lg flex items-center justify-center mb-5 transition-colors duration-300">
                    <Icon size={22} className="text-tdg-blue group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">{title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{description}</p>
                </div>
              </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Projects ── */}
      <section id="projects" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-16">
            <span className="text-tdg-blue font-semibold text-sm uppercase tracking-widest">Portfolio</span>
            <h2 className="text-4xl font-extrabold text-gray-900 mt-2">Featured Projects</h2>
            <p className="text-gray-500 mt-4 max-w-xl mx-auto leading-relaxed">
              {siteConfig.projectsIntro}
            </p>
          </FadeIn>

          <ProjectsSection />
        </div>
      </section>

      {/* ── About ── */}
      <section id="about" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
          <FadeIn>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/3184416/pexels-photo-3184416.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt={`${siteConfig.companyName} team`}
                className="rounded-xl shadow-lg w-full object-cover aspect-[4/3]"
              />
              <div className="absolute -bottom-6 -right-6 hidden md:block bg-tdg-blue text-white rounded-xl p-6 shadow-xl">
                <div className="text-4xl font-extrabold">{siteConfig.experienceYears}</div>
                <div className="text-sm font-medium opacity-90 mt-0.5">Years Experience</div>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={100}>
            <span className="text-tdg-blue font-semibold text-sm uppercase tracking-widest">About Us</span>
            <h2 className="text-4xl font-extrabold text-gray-900 mt-2 mb-5">
              {siteConfig.about.headline}
            </h2>
            {siteConfig.about.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 40)} className="text-gray-600 leading-relaxed mb-4">
                {paragraph}
              </p>
            ))}

            <ul className="space-y-3 mb-10 mt-8">
              {siteConfig.about.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-700 text-sm">
                  <CheckCircle size={18} className="text-tdg-blue mt-0.5 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>

            <a
              href="#contact"
              onClick={(e) => scrollTo(e, '#contact')}
              className="inline-flex items-center gap-2 bg-tdg-navy hover:bg-tdg-navy-dark text-white font-semibold px-7 py-3.5 rounded transition-colors text-sm"
            >
              Work With Us <ArrowRight size={16} />
            </a>
          </FadeIn>
        </div>
      </section>

      {/* ── Why TDG ── */}
      <section className="py-24 bg-tdg-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-16">
            <span className="text-tdg-blue-light font-semibold text-sm uppercase tracking-widest">Why Choose Us</span>
            <h2 className="text-4xl font-extrabold text-white mt-2">Built on Trust & Experience</h2>
          </FadeIn>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {siteConfig.whyUs.map((item, i) => (
              <FadeIn key={item} delay={i * 100}>
                <div className="bg-gray-800/60 rounded-xl p-6 border border-gray-700 h-full">
                  <CheckCircle size={22} className="text-tdg-blue-light mb-4" />
                  <p className="text-gray-300 text-sm leading-relaxed">{item}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="bg-tdg-blue py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white leading-snug">
              Ready to start your project? Fill out our form below, or chat with us instantly.
            </h2>
          </div>
          <a
            href={siteConfig.contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-2.5 bg-[#25D366] hover:bg-[#20BD5A] text-white font-bold px-8 py-3.5 rounded-lg transition-colors text-sm shadow-md"
          >
            <WhatsAppIcon />
            Chat on WhatsApp
          </a>
        </div>
      </section>

      {/* ── Contact ── */}
      <section id="contact" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-16">
          <FadeIn>
            <span className="text-tdg-blue font-semibold text-sm uppercase tracking-widest">Get In Touch</span>
            <h2 className="text-4xl font-extrabold text-gray-900 mt-2 mb-5">Let's Build Something Great</h2>
            <p className="text-gray-600 leading-relaxed mb-10">
              Whether you have a full set of plans ready or just an idea, our team is here to help. Reach out and a project specialist will be in touch within one business day.
            </p>

            <div className="space-y-6">
              {[
                { icon: Phone, label: 'Phone', value: siteConfig.contact.phone, href: `tel:${siteConfig.contact.phoneTel}` },
                { icon: Mail, label: 'Email', value: siteConfig.contact.email, href: `mailto:${siteConfig.contact.email}` },
                { icon: MapPin, label: 'Office', value: `${siteConfig.contact.address.line1}\n${siteConfig.contact.address.line2}` },
              ].map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-tdg-blue/10 rounded-lg flex items-center justify-center shrink-0">
                    <Icon size={18} className="text-tdg-blue" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-0.5">{label}</div>
                    {href ? (
                      <a href={href} className="text-gray-800 text-sm font-medium hover:text-tdg-blue transition-colors">
                        {value}
                      </a>
                    ) : (
                      <div className="text-gray-800 text-sm font-medium whitespace-pre-line">{value}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={120}>
            <ContactForm />
          </FadeIn>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="bg-tdg-navy-dark text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
            {/* Brand */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <Logo className="h-16 w-auto" />
              </div>
              <p className="text-sm leading-relaxed max-w-xs">
                {siteConfig.experienceYears} years of construction experience across Guyana. Honest work, lasting results.
              </p>
            </div>

            {/* Links */}
            <div>
              <h4 className="text-white font-semibold text-sm mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="hover:text-tdg-blue-light transition-colors">{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-white font-semibold text-sm mb-4">Contact</h4>
              <ul className="space-y-2 text-sm">
                <li>{siteConfig.contact.phone}</li>
                <li>{siteConfig.contact.email}</li>
                <li>{siteConfig.contact.address.line1}</li>
                <li>{siteConfig.contact.address.line2}</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
            <p>&copy; {new Date().getFullYear()} {siteConfig.companyName}. All rights reserved.</p>
            <p>Serving Georgetown &amp; Guyana · {siteConfig.experienceYears} Years Experience</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (error) setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setError('');

    try {
      await submitContactForm(form);
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again or email us directly.');
    }
  };

  const resetForm = () => {
    setForm({ name: '', email: '', phone: '', service: '', message: '' });
    setStatus('idle');
    setError('');
  };

  if (status === 'success') {
    return (
      <div
        className="h-full flex flex-col items-center justify-center text-center py-16 px-8 bg-green-50 rounded-xl border-2 border-green-200 shadow-sm"
        role="status"
        aria-live="polite"
      >
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6 ring-4 ring-green-200/60">
          <CheckCircle size={40} className="text-green-600" />
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Message Sent Successfully!</h3>
        <p className="text-gray-600 text-sm leading-relaxed max-w-sm mb-2">
          Thank you — your message has been received. Our team will review it and get back to you within one business day.
        </p>
        <p className="text-green-700 text-xs font-medium mb-8">
          ✓ Sent to {siteConfig.contact.notificationEmail}
        </p>
        <button
          type="button"
          onClick={resetForm}
          className="text-tdg-blue hover:text-tdg-blue-dark text-sm font-semibold transition-colors"
        >
          Send another message
        </button>
      </div>
    );
  }

  const inputCls = 'w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-tdg-blue focus:border-transparent transition-all';

  return (
    <form onSubmit={handleSubmit} className="bg-gray-50 rounded-xl p-8 border border-gray-100 space-y-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Full Name *</label>
          <input required name="name" value={form.name} onChange={handleChange} placeholder="Jane Smith" className={inputCls} />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Email *</label>
          <input required type="email" name="email" value={form.email} onChange={handleChange} placeholder="jane@example.com" className={inputCls} />
        </div>
      </div>
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Phone</label>
          <input name="phone" value={form.phone} onChange={handleChange} placeholder="+592 617-0384" className={inputCls} />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Service</label>
          <select name="service" value={form.service} onChange={handleChange} className={inputCls}>
            <option value="">Select a service</option>
            {siteConfig.services.map((s) => (
              <option key={s.title} value={s.title}>{s.title}</option>
            ))}
            <option value="Other">Other</option>
          </select>
        </div>
      </div>
      <div>
        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Project Details *</label>
        <textarea required name="message" value={form.message} onChange={handleChange} rows={5} placeholder="Tell us about your project — scope, timeline, location..." className={`${inputCls} resize-none`} />
      </div>
      {error && (
        <p className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg px-4 py-3" role="alert">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={status === 'submitting'}
        className={`w-full disabled:opacity-90 text-white font-semibold py-3.5 rounded-lg transition-all duration-300 text-sm flex items-center justify-center gap-2 ${
          status === 'submitting'
            ? 'bg-tdg-blue-dark cursor-wait'
            : 'bg-tdg-blue hover:bg-tdg-blue-dark'
        }`}
      >
        {status === 'submitting' ? (
          <>
            <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Sending your message...
          </>
        ) : (
          <>Send Message <ArrowRight size={16} /></>
        )}
      </button>
    </form>
  );
}
