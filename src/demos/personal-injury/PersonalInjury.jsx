import React, { useState, useEffect } from 'react';
import DemoTopBar from '../DemoTopBar';
import CountUpNumber from '../../components/CountUpNumber';
import ngBarristerPortrait from './assets/images/ng-barrister-portrait.jpg';
import ngConsultationImg from './assets/images/ng-consultation.jpg';
import ngCourthouseImg from './assets/images/ng-courthouse.jpg';
import ngLegalPartnersImg from './assets/images/ng-legal-partners.jpg';
import ngExpresswayImg from './assets/images/ng-expressway.jpg';
import ngWorkplaceImg from './assets/images/ng-workplace.jpg';
import ngMedicalImg from './assets/images/ng-medical.jpg';
import ngScalesImg from './assets/images/courthouse.jpg';
import './personal-injury.css';

export default function PersonalInjury() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentView, setCurrentView] = useState(() => {
    if (typeof window !== 'undefined') {
      const hash = (window.location.hash || '').replace('#', '').toLowerCase();
      if (["services","about","results","faq","consultation","contact"].includes(hash)) return hash;
      if (['services', 'about', 'reviews', 'testimonials', 'projects', 'gallery', 'faq', 'contact'].includes(hash)) return hash;
    }
    return 'home';
  });

  const navigateTo = (view, e) => {
    if (e && e.preventDefault) e.preventDefault();
    setCurrentView(view);
    if (typeof window !== 'undefined') {
      window.location.hash = view === 'home' ? '' : view;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  useEffect(() => {
    const handleHash = () => {
      const hash = (window.location.hash || '').replace('#', '').toLowerCase();
      if (["services","about","results","faq","consultation","contact"].includes(hash)) {
        setCurrentView(hash);
      } else if (['services', 'about', 'reviews', 'testimonials', 'projects', 'gallery', 'faq', 'contact'].includes(hash)) {
        setCurrentView(hash);
      } else {
        setCurrentView('home');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const [heroSlide, setHeroSlide] = useState(0);
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formError, setFormError] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    matter: '',
    date: '',
    contactMethod: 'Email',
    message: '',
    demoConfirm: false
  });

  // Hero carousel slides (Nigerian Chambers, Federal Courthouse & Senior Counsel)
  const heroSlides = [
    {
      image: ngConsultationImg,
      caption: 'Direct Senior Counsel guidance at every stage'
    },
    {
      image: ngCourthouseImg,
      caption: 'High Court, Court of Appeal & Supreme Court advocacy'
    },
    {
      image: ngLegalPartnersImg,
      caption: 'Dedicated injury & compensation representation across Nigeria'
    }
  ];

  // Nigerian Personal Injury & Tort Practice Areas (Balanced 8-Card Grid)
  const practiceAreas = [
    {
      title: 'Motor Vehicle Accidents',
      desc: 'Third-party and comprehensive motor collision claims across Lagos, Abuja, and interstate highways backed by FRSC and police reports.',
      img: ngExpresswayImg,
      num: '01'
    },
    {
      title: 'Haulage & Tanker Collisions',
      desc: 'Holding commercial fleet operators, trailer owners, and corporate transport insurers strictly accountable for highway negligence.',
      img: ngExpresswayImg,
      num: '02'
    },
    {
      title: 'Industrial & Workplace Injuries',
      desc: 'Factory, construction, and energy-sector injury claims before the National Industrial Court of Nigeria (NICN) and NSITF statutory compensation.',
      img: ngWorkplaceImg,
      num: '03'
    },
    {
      title: 'Medical Negligence Claims',
      desc: 'Litigating surgical errors, misdiagnosis, birth trauma, and hospital duty-of-care breaches alongside independent medical specialists.',
      img: ngMedicalImg,
      num: '04'
    },
    {
      title: 'Fatal Accidents & Wrongful Death',
      desc: 'Dignified claims under Nigerian Fatal Accidents Laws securing financial support and justice for bereaved dependants.',
      img: ngConsultationImg,
      num: '05'
    },
    {
      title: 'Unsafe Premises & Occupiers’ Liability',
      desc: 'Structural failures, commercial plaza slip-and-fall accidents, and hotel or event venue injuries caused by negligent maintenance.',
      img: ngCourthouseImg,
      num: '06'
    },
    {
      title: 'Product & Equipment Liability',
      desc: 'Seeking full damages for defective industrial equipment, unsafe consumer products, and substandard electrical installations.',
      img: ngScalesImg,
      num: '07'
    },
    {
      title: 'Catastrophic & Spinal Trauma',
      desc: 'Comprehensive Naira recovery accounting for lifelong rehabilitation, specialist surgery, and permanently lost earning capacity.',
      img: ngLegalPartnersImg,
      num: '08'
    }
  ];

  // Authentic Nigerian Client Testimonials
  const testimonials = [
    {
      quote: "From our very first chambers briefing in Victoria Island, Counsel explained every step clearly. We knew who to call and received fair settlement terms.",
      client: "Chinedu Okafor",
      tag: "Motor Collision Claim • Lagos"
    },
    {
      quote: "After my husband's industrial accident, their persistence at the National Industrial Court gave our family stability and real peace of mind.",
      client: "Amina Ibrahim",
      tag: "Workplace Injury • Abuja"
    },
    {
      quote: "Having direct WhatsApp and telephone access to our litigation counsel made a very distressing period structured and manageable.",
      client: "Tunde Bakare",
      tag: "Premises Liability • Ikeja"
    }
  ];

  // Auto-advance hero carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setHeroSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const scrollTo = (e, id) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const top = element.getBoundingClientRect().top + window.pageYOffset - 90;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    setFormError('');
    setFormSubmitted(false);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.phone.trim()) {
      setFormError('Please complete all required fields.');
      return;
    }
    const phoneDigits = formData.phone.replace(/\D/g, '');
    if (phoneDigits.length < 7 || phoneDigits.length > 15) {
      setFormError('Please enter a valid phone number (7 to 15 digits).');
      return;
    }
    setFormError('');
    setFormSubmitted(true);
  };

  return (
    <div className={`personal-injury-demo ${mobileMenuOpen ? 'menu-open' : ''}`} id="top">
      {/* ── TOP DEMO BAR WITH RETURN BUTTON ── */}
      <DemoTopBar demoName="Veltrix Hub Personal Injury Counsel" />

      {/* Utility Bar */}
      <div className="utility-bar">
        <div className="container utility-bar__inner">
          <p>Barristers &amp; Solicitors of the Supreme Court of Nigeria · Injury &amp; Litigation Chambers.</p>
          <div className="utility-bar__contact">
            <a href="https://wa.me/2348087098270" target="_blank" rel="noopener noreferrer">
              Phone & WhatsApp <span>+234 808 709 8270</span>
            </a>
            <span className="utility-bar__divider" aria-hidden="true"></span>
            <a href="#contact" onClick={(e) => scrollTo(e, 'contact')}>Email <span>info@veltrixhub.ng</span></a>
          </div>
        </div>
      </div>

      {/* Site Header */}
      <header className="site-header">
        <div className="container header__inner">
          <a className="brand" href="#home" onClick={(e) => navigateTo('home', e)} aria-label="Veltrix Hub home">
            <span className="brand__monogram" aria-hidden="true" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3v18M3 7l4 8M17 7l4 8M2 15h6M16 15h6M8 3h8" />
              </svg>
            </span>
            <span className="brand__name">
              VELTRIX HUB
              <span>BARRISTERS &amp; SOLICITORS</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="primary-nav" id="primary-navigation" aria-label="Main navigation">
            <a href="#about" onClick={(e) => navigateTo('about', e)}>Our Counsel</a>
            <a href="#services" onClick={(e) => navigateTo('services', e)}>Practice Areas</a>
            <a href="#results" onClick={(e) => navigateTo('results', e)}>Track Record</a>
            <a href="#faq" onClick={(e) => navigateTo('faq', e)}>FAQ</a>
            <a href="#contact" onClick={(e) => navigateTo('contact', e)}>Contact</a>
            <a className="button button--small button--gold nav-cta" href="#contact" onClick={(e) => navigateTo('consultation', e)}>
              Schedule Consultation <span aria-hidden="true">↗</span>
            </a>
          </nav>

          {/* Mobile Menu Hamburger Button */}
          <button
            className={`menu-toggle mobile-toggle ${mobileMenuOpen ? 'is-open' : ''}`}
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-drawer"
            aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>

        {/* Mobile Navigation Backdrop & Drawer */}
        <div 
          className={`mobile-drawer-backdrop ${mobileMenuOpen ? 'is-open' : ''}`}
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
        <aside 
          className={`mobile-drawer ${mobileMenuOpen ? 'is-open' : ''}`}
          id="mobile-drawer"
          aria-label="Mobile navigation"
        >
          <div className="mobile-drawer-header">
            <span className="mobile-drawer-title">Chambers Menu</span>
            <button type="button" className="mobile-drawer-close" onClick={() => setMobileMenuOpen(false)} aria-label="Close navigation menu">
              &times;
            </button>
          </div>
          <div className="mobile-drawer-body">
            <a href="#home" onClick={(e) => { setMobileMenuOpen(false); navigateTo('home', e); }}>Home</a>
            <a href="#about" onClick={(e) => { setMobileMenuOpen(false); navigateTo('about', e); }}>Our Counsel</a>
            <a href="#services" onClick={(e) => { setMobileMenuOpen(false); navigateTo('services', e); }}>Practice Areas</a>
            <a href="#results" onClick={(e) => { setMobileMenuOpen(false); navigateTo('results', e); }}>Track Record</a>
            <a href="#faq" onClick={(e) => { setMobileMenuOpen(false); navigateTo('faq', e); }}>FAQ</a>
            <a href="#contact" onClick={(e) => { setMobileMenuOpen(false); navigateTo('contact', e); }}>Contact</a>
            <div className="mobile-drawer-cta">
              <a className="button button--gold button--block" href="#contact" onClick={(e) => { setMobileMenuOpen(false); navigateTo('consultation', e); }}>
                Schedule Consultation <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="mobile-drawer-contact-info">
              <a href="tel:+2348087098270" className="drawer-contact-link">
                <span>Call Chambers Directly:</span>
                <strong>+234 808 709 8270</strong>
              </a>
              <a href="https://wa.me/2348087098270" target="_blank" rel="noopener noreferrer" className="drawer-whatsapp-link">
                <span>WhatsApp Injury Desk (WAT)</span>
              </a>
            </div>
          </div>
        </aside>
      </header>

      <main id="main">

      {/* Section Header Banner */}
      {currentView !== 'home' && (
        <section className="view-page-banner" style={{
          background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
          padding: '2.25rem 1.5rem',
          color: '#ffffff',
          textAlign: 'center',
          borderBottom: '1px solid rgba(255,255,255,0.08)'
        }}>
          <div style={{ maxWidth: '850px', margin: '0 auto' }}>
            <h1 style={{ fontSize: 'clamp(2rem, 4vw, 2.75rem)', fontWeight: 800, margin: '0', letterSpacing: '-0.02em', color: '#ffffff' }}>
              {currentView === 'services' && 'Practice Areas & Legal Representation'}
              {currentView === 'about' && 'About The Attorney & Firm'}
              {(currentView === 'why-us' || currentView === 'difference' || currentView === 'technology') && 'Why Injury Victims Trust Our Firm'}
              {(currentView === 'projects' || currentView === 'gallery' || currentView === 'results') && 'Notable Case Results & Settlements'}
              {(currentView === 'reviews' || currentView === 'testimonials') && 'Client Reviews & Case Testimonials'}
              {currentView === 'faq' && 'Frequently Asked Questions'}
              {(currentView === 'contact' || currentView === 'appointment' || currentView === 'consultation') && 'Request a Free Case Evaluation'}
            </h1>
            </div>
        </section>
      )}

      {/* HOMEPAGE VIEW: High-converting, clean customer essentials */}
      {currentView === 'home' && (
        <>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero__slides" aria-hidden="true">
            {heroSlides.map((slide, idx) => (
              <div
                key={idx}
                className={`hero__slide ${idx === heroSlide ? 'is-active' : ''}`}
                style={{ backgroundImage: `url('${slide.image}')` }}
              ></div>
            ))}
          </div>
          <div className="hero__overlay"></div>

          <div className="container hero__content">
            <div className="hero__copy">
              <h1 id="hero-title">
                When life takes<br />an unexpected turn,<br />
                <em>we stand with you.</em>
              </h1>
              <p className="hero__intro">
                Recovering from a serious injury takes enough strength. You deserve clear Nigerian legal advice, prompt courtroom action, and full statutory and insurance compensation.
              </p>
              <div className="hero__actions">
                <a className="button button--gold" href="https://wa.me/2348087098270" target="_blank" rel="noopener noreferrer">
                  Speak with Counsel Directly <span aria-hidden="true">↗</span>
                </a>
                <a className="text-link text-link--light" href="#services" onClick={(e) => scrollTo(e, 'services')}>
                  Explore Practice Areas <span aria-hidden="true">→</span>
                </a>
              </div>
              <div className="hero__proof" style={{ display: 'flex', alignItems: 'center', gap: '14px', background: 'rgba(15, 23, 42, 0.78)', padding: '14px 18px', borderRadius: '14px', border: '1px solid rgba(212, 163, 89, 0.35)', backdropFilter: 'blur(10px)', maxWidth: '460px' }}>
                <div style={{ position: 'relative', flexShrink: 0 }}>
                  <img
                    src={ngBarristerPortrait}
                    alt="Barr. Babatunde Adeyemi, Senior Litigation Counsel"
                    style={{ width: '50px', height: '50px', borderRadius: '50%', objectFit: 'cover', objectPosition: 'center 20%', border: '2px solid #d4a359' }}
                  />
                  <span style={{ position: 'absolute', bottom: '1px', right: '1px', width: '12px', height: '12px', borderRadius: '50%', background: '#22c55e', border: '2px solid #0f172a' }} title="Available on WhatsApp (WAT)"></span>
                </div>
                <p style={{ margin: 0, fontSize: '0.92rem', lineHeight: '1.4', color: '#f1f5f9' }}>
                  <strong style={{ color: '#ffffff', display: 'block' }}>Direct Senior Counsel Access</strong>
                  Brief Barr. Babatunde Adeyemi directly — Lagos, Abuja &amp; nationwide representation.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── WELCOME SECTION ── */}
        <section className="welcome section-pad" id="welcome">
          <div className="container welcome__grid">
            <div className="welcome__body">
              <h2>Every client matters. <em>Every story deserves respect.</em></h2>
              <p className="welcome__lead">
                An unexpected road or workplace injury turns life upside down for an entire household. You should never be left navigating corporate insurers or hospital bills alone.
              </p>
              <p>
                At Veltrix Hub, our chambers combine disciplined High Court and National Industrial Court advocacy with attentive human care. Lead Counsel Barr. Babatunde Adeyemi guides each brief personally—protecting your family's rights and pursuing full Naira compensation under Nigerian law.
              </p>

              <div className="welcome__highlights" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem', margin: '2rem 0' }}>
                <div style={{ background: '#ffffff', padding: '1.5rem', borderRadius: '12px', border: '1px solid #e7ded0', boxShadow: '0 4px 15px rgba(23,43,77,0.04)' }}>
                  <div style={{ color: '#a77f46', fontSize: '1.4rem', marginBottom: '0.65rem' }}>
                    <i className="fa-solid fa-handshake-angle"></i>
                  </div>
                  <strong style={{ color: '#0e1626', fontSize: '1.1rem', display: 'block', marginBottom: '0.35rem' }}>Direct Barrister Briefing</strong>
                  <span style={{ color: '#64748b', fontSize: '0.93rem', lineHeight: 1.55 }}>Work directly with Senior Counsel from initial case evaluation through demand letters, negotiation, and trial.</span>
                </div>
                <div style={{ background: '#ffffff', padding: '1.5rem', borderRadius: '12px', border: '1px solid #e7ded0', boxShadow: '0 4px 15px rgba(23,43,77,0.04)' }}>
                  <div style={{ color: '#a77f46', fontSize: '1.4rem', marginBottom: '0.65rem' }}>
                    <i className="fa-solid fa-shield-halved"></i>
                  </div>
                  <strong style={{ color: '#0e1626', fontSize: '1.1rem', display: 'block', marginBottom: '0.35rem' }}>Transparent NBA Fee Structure</strong>
                  <span style={{ color: '#64748b', fontSize: '0.93rem', lineHeight: 1.55 }}>Clear written terms from day one with milestone and recovery-aligned options compliant with Nigerian Bar guidelines.</span>
                </div>
                <div style={{ background: '#ffffff', padding: '1.5rem', borderRadius: '12px', border: '1px solid #e7ded0', boxShadow: '0 4px 15px rgba(23,43,77,0.04)' }}>
                  <div style={{ color: '#a77f46', fontSize: '1.4rem', marginBottom: '0.65rem' }}>
                    <i className="fa-solid fa-clock-rotate-left"></i>
                  </div>
                  <strong style={{ color: '#0e1626', fontSize: '1.1rem', display: 'block', marginBottom: '0.35rem' }}>Rapid Chambers Response (WAT)</strong>
                  <span style={{ color: '#64748b', fontSize: '0.93rem', lineHeight: 1.55 }}>Same-day WhatsApp and telephone legal guidance across Lagos, Abuja, Port Harcourt, and key judicial divisions.</span>
                </div>
              </div>

              <div className="welcome-cta-row" style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', alignItems: 'center' }}>
                <a className="button button--gold" href="https://wa.me/2348087098270" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '0.85rem 1.6rem', fontWeight: 700 }}>
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.669-.699c.969.586 1.761.882 2.79.882 3.181 0 5.768-2.587 5.768-5.766.001-3.181-2.585-5.768-5.767-5.768zm0 10.375c-.93 0-1.637-.282-2.399-.738l-.172-.102-1.78.467.475-1.737-.113-.179c-.511-.814-.818-1.597-.818-2.32 0-2.527 2.057-4.584 4.587-4.584 2.527 0 4.584 2.057 4.584 4.584 0 2.527-2.057 4.584-4.584 4.584z"/>
                  </svg>
                  Speak with Counsel on WhatsApp
                </a>
                <a className="button button--outline" href="tel:+2348087098270" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '0.85rem 1.6rem', fontWeight: 700 }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                  </svg>
                  Call +234 808 709 8270
                </a>
                <a className="text-link" href="#about" onClick={(e) => navigateTo('about', e)} style={{ fontWeight: 700 }}>
                  Meet Our Counsel <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ── TRUST STRIP ── */}
        <section className="services section-pad" id="services">
          <div className="container">
            <div className="section-heading section-heading--split reveal">
              <div>
                <h2>Focused guidance for<br /><em>life after an injury.</em></h2>
              </div>
              <p>Every situation is different. Explore common matters where our personal injury counsel can help you understand your legal options.</p>
            </div>

            <div className="services__grid">
              {practiceAreas.map((item, idx) => (
                <article key={idx} className="service-card reveal">
                  <a href="#consultation" onClick={(e) => scrollTo(e, 'consultation')} className="service-card__image">
                    <img src={item.img} alt={item.title} loading="lazy" width="720" height="480" />
                    <span className="service-card__number">{item.num}</span>
                  </a>
                  <div className="service-card__body">
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                    <a href="#consultation" onClick={(e) => scrollTo(e, 'consultation')}>
                      Learn more <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── THE VELTRIX HUB DIFFERENCE ── */}
        <section className="testimonials section-pad" aria-labelledby="testimonial-title">
          <div className="container testimonials__inner">
            <div className="testimonials__aside">
              <h2 id="testimonial-title">Words that<br /><em>matter.</em></h2>
              <p>Client experiences highlighting clear communication, compassionate representation, and peace of mind.</p>
              <div className="carousel-controls">
                <button
                  type="button"
                  className="carousel-arrow"
                  aria-label="Previous testimonial"
                  onClick={() => setTestimonialIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
                >
                  ←
                </button>
                <button
                  type="button"
                  className="carousel-arrow"
                  aria-label="Next testimonial"
                  onClick={() => setTestimonialIndex((prev) => (prev + 1) % testimonials.length)}
                >
                  →
                </button>
              </div>
            </div>

            <div className="testimonial-carousel" aria-roledescription="carousel" aria-label="Client testimonials">
              <article className="testimonial-slide is-active">
                <span className="quote-mark" aria-hidden="true">“</span>
                <blockquote>“{testimonials[testimonialIndex].quote}”</blockquote>
                <p className="testimonial-slide__name">
                  {testimonials[testimonialIndex].client} <span>{testimonials[testimonialIndex].tag}</span>
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section className="contact section-pad" id="contact">
          <div className="container">
            <div className="contact__top">
              <div>
                <h2>Reach out.<br /><em>Start with a conversation.</em></h2>
              </div>
              <a className="button button--outline" href="#consultation" onClick={(e) => scrollTo(e, 'consultation')}>
                Request a consultation <span aria-hidden="true">↗</span>
              </a>
            </div>

            <div className="contact__grid">
              <div className="contact-detail">
                <span>PHONE & WHATSAPP</span>
                <a href="https://wa.me/2348087098270" target="_blank" rel="noopener noreferrer">
                  +234 808 709 8270
                </a>
                <p>Message on WhatsApp to schedule an evaluation</p>
              </div>
              <div className="contact-detail">
                <span>EMAIL</span>
                <a href="mailto:info@veltrixhub.ng">info@veltrixhub.ng</a>
                <p>Direct attorney inbox access</p>
              </div>
              <div className="contact-detail">
                <span>CHAMBERS LOCATION</span>
                <p className="contact-detail__placeholder">Plot 12 Adeola Odeku Street, Victoria Island, Lagos</p>
                <p>Victoria Island, Lagos &amp; Maitama, FCT Abuja</p>
              </div>
              <div className="contact-detail">
                <span>OFFICE HOURS (WAT)</span>
                <p>Monday–Friday: 8:00 AM – 6:00 PM WAT<br />Emergency injury consultation on WhatsApp</p>
              </div>
            </div>

            <div className="map-placeholder" role="img" aria-label="Chambers location overview in Nigeria">
              <div className="map-placeholder__lines" aria-hidden="true"></div>
              <span className="map-placeholder__pin" aria-hidden="true">A</span>
              <div className="map-placeholder__label">
                <span>CHAMBERS ADDRESS</span>
                <strong>Victoria Island Legal Chambers</strong>
                <p>Plot 12 Adeola Odeku Street, Lagos, Nigeria</p>
              </div>
              <span className="map-placeholder__north" aria-hidden="true">N ↑</span>
            </div>
          </div>
        </section>
        </>
      )}

      {/* SERVICES VIEW */}
      {currentView === 'services' && (
        <>
        <section className="services section-pad" id="services">
          <div className="container">
            <div className="section-heading section-heading--split reveal">
              <div>
                <h2>Focused guidance for<br /><em>life after an injury.</em></h2>
              </div>
              <p>Every situation is different. Explore common matters where our personal injury counsel can help you understand your legal options.</p>
            </div>

            <div className="services__grid">
              {practiceAreas.map((item, idx) => (
                <article key={idx} className="service-card reveal">
                  <a href="#consultation" onClick={(e) => scrollTo(e, 'consultation')} className="service-card__image">
                    <img src={item.img} alt={item.title} loading="lazy" width="720" height="480" />
                    <span className="service-card__number">{item.num}</span>
                  </a>
                  <div className="service-card__body">
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                    <a href="#consultation" onClick={(e) => scrollTo(e, 'consultation')}>
                      Learn more <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Services Bottom CTA */}
          <section className="section-padding text-center" style={{ backgroundColor: '#f8fafc', padding: '3.5rem 1.5rem', borderTop: '1px solid rgba(0,0,0,0.06)' }}>
            <div className="container" style={{ maxWidth: '680px', margin: '0 auto', textAlign: 'center' }}>
              <h2 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '0.75rem', color: '#0e1626' }}>Injured in an Accident? We Are Ready to Help.</h2>
              <p style={{ margin: '0 0 1.75rem', color: '#64748b', fontSize: '1rem', lineHeight: 1.6 }}>Schedule a free, confidential case review directly with our counsel. Zero legal fees unless we achieve a recovery.</p>
              <button onClick={(e) => navigateTo('consultation', e)} className="button button-gold" style={{ padding: '0.85rem 2.25rem', fontSize: '0.95rem' }}>
                Request Free Case Evaluation &rarr;
              </button>
            </div>
          </section>
        </>
      )}

      {/* ABOUT / STORY VIEW */}
      {currentView === 'about' && (
        <>
        <section className="about section-pad" id="about">
          <div className="container about__grid">
            <div className="about__portrait-wrap">
              <div className="about__portrait">
                <img
                  src={ngBarristerPortrait}
                  alt="Barr. Babatunde Adeyemi, Senior Litigation Counsel"
                  loading="lazy"
                  width="760"
                  height="920"
                />
              </div>
            </div>

            <div className="about__copy">
              <h2>Meet Barr. Babatunde <em>Adeyemi.</em></h2>
              <p className="about__role">Founder &amp; Head of Litigation Chambers · Supreme Court of Nigeria</p>
              <p className="about__lead">Steady High Court preparation, decisive negotiation, and counsel who stands beside your family.</p>
              <p>
                Our chambers practice is built on rigorous evidentiary investigation, mastery of Nigerian tort and statutory compensation law, and genuine respect for families rebuilding after trauma.
              </p>
              <p>
                Every brief receives direct partner oversight from demand notice and police/FRSC extract verification through mediation, National Industrial Court hearings, and appellate advocacy.
              </p>
              <div className="credential-list">
                <div>
                  <span className="credential-list__icon" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
                  </span>
                  <p><strong>Education &amp; Nigerian Bar</strong><br />University of Lagos (LL.B) · Nigerian Law School (BL) · Supreme Court of Nigeria</p>
                </div>
                <div>
                  <span className="credential-list__icon" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
                  </span>
                  <p><strong>Client-First Chambers</strong><br />Nigerian Bar Association (NBA) member · Direct Senior Counsel access</p>
                </div>
              </div>
              <a className="button button--outline" href="#contact" onClick={(e) => navigateTo('contact', e)}>
                Schedule Chambers Briefing <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>

        {/* ── PRACTICE AREAS ── */}
        <section className="difference section-pad">
          <div
            className="difference__image"
            role="img"
            aria-label="Nigerian legal team reviewing litigation briefs overlooking Lagos"
            style={{ backgroundImage: `linear-gradient(0deg, rgba(10,20,30,.28), rgba(10,20,30,.12)), url('${ngLegalPartnersImg}')` }}
          ></div>
          <div className="difference__content">
            <h2>You won't have to wonder<br /><em>who's handling your brief.</em></h2>
            <p>When you instruct our chambers, Senior Counsel oversees your pleadings, medical reports, and insurer negotiations at every stage.</p>
            <ul className="difference__list">
              <li>
                <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                </span>
                <div><strong>Direct counsel communication</strong><p>Speak directly with your handling barrister in Lagos, Abuja, or via WhatsApp.</p></div>
              </li>
              <li>
                <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
                </span>
                <div><strong>Empathetic preparation</strong><p>Your health, family stability, and timely medical care guide every filing.</p></div>
              </li>
              <li>
                <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>
                </span>
                <div><strong>Clear legal roadmaps</strong><p>Plain-language updates on pre-action notices, FRSC reports, and court dates.</p></div>
              </li>
              <li>
                <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                </span>
                <div><strong>Firm High Court advocacy</strong><p>Decisive negotiation with insurers and corporate defendants before State, Federal &amp; Industrial Courts.</p></div>
              </li>
            </ul>
            <a className="text-link text-link--light" href="#contact" onClick={(e) => navigateTo('contact', e)}>
              Book a chambers review <span aria-hidden="true">→</span>
            </a>
          </div>
        </section>

        {/* About Bottom CTA */}
          <section className="section-padding text-center" style={{ backgroundColor: '#f8fafc', padding: '3.5rem 1.5rem', borderTop: '1px solid rgba(0,0,0,0.06)' }}>
            <div className="container" style={{ maxWidth: '680px', margin: '0 auto', textAlign: 'center' }}>
              <h2 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '0.75rem', color: '#0e1626' }}>Direct Attorney Guidance from Day One</h2>
              <p style={{ margin: '0 0 1.75rem', color: '#64748b', fontSize: '1rem', lineHeight: 1.6 }}>You will work directly with an experienced advocate who understands the personal disruption of an unexpected injury.</p>
              <button onClick={(e) => navigateTo('consultation', e)} className="button button-gold" style={{ padding: '0.85rem 2.25rem', fontSize: '0.95rem' }}>
                Talk With Counsel &rarr;
              </button>
            </div>
          </section>
        </>
      )}

      {/* WHY US VIEW */}
      {(currentView === 'why-us' || currentView === 'difference' || currentView === 'technology') && (
        <>
        <section className="difference section-pad">
          <div
            className="difference__image"
            role="img"
            aria-label="Nigerian legal team reviewing litigation briefs overlooking Lagos"
            style={{ backgroundImage: `linear-gradient(0deg, rgba(10,20,30,.28), rgba(10,20,30,.12)), url('${ngLegalPartnersImg}')` }}
          ></div>
          <div className="difference__content">
            <h2>You won't have to wonder<br /><em>who's handling your brief.</em></h2>
            <p>When you instruct our chambers, Senior Counsel oversees your pleadings, medical evidence, and insurer negotiations at every stage.</p>
            <ul className="difference__list">
              <li>
                <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                </span>
                <div><strong>Direct counsel communication</strong><p>Speak directly with Barr. Adeyemi and senior associates—never call center screeners.</p></div>
              </li>
              <li>
                <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
                </span>
                <div><strong>Compassionate advocacy</strong><p>Your recovery, rehabilitation costs, and family security drive our courtroom posture.</p></div>
              </li>
              <li>
                <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>
                </span>
                <div><strong>Structured roadmaps</strong><p>Plain-language milestones covering pre-action letters, mediation, and trial briefs.</p></div>
              </li>
              <li>
                <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                </span>
                <div><strong>Firm High Court litigation</strong><p>Decisive pressure on corporate insurers and liable fleets until fair judgment or settlement.</p></div>
              </li>
            </ul>
            <a className="text-link text-link--light" href="#contact" onClick={(e) => navigateTo('contact', e)}>
              Book a chambers consultation <span aria-hidden="true">→</span>
            </a>
          </div>
        </section>

        {/* Difference Bottom CTA */}
          <section className="section-padding text-center" style={{ backgroundColor: '#f8fafc', padding: '3.5rem 1.5rem', borderTop: '1px solid rgba(0,0,0,0.06)' }}>
            <div className="container" style={{ maxWidth: '680px', margin: '0 auto', textAlign: 'center' }}>
              <h2 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '0.75rem', color: '#0e1626' }}>Clear Terms. Principled Nigerian Advocacy.</h2>
              <p style={{ margin: '0 0 1.75rem', color: '#64748b', fontSize: '1rem', lineHeight: 1.6 }}>From pre-action investigation to medical specialist reviews, we outline clear terms upfront compliant with NBA Rules of Professional Conduct.</p>
              <button onClick={(e) => navigateTo('consultation', e)} className="button button-gold" style={{ padding: '0.85rem 2.25rem', fontSize: '0.95rem' }}>
                Start Your Case Evaluation &rarr;
              </button>
            </div>
          </section>
        </>
      )}

      {/* PROJECTS / PORTFOLIO VIEW */}
      {(currentView === 'projects' || currentView === 'gallery' || currentView === 'results') && (
        <>
        <section className="results section-pad">
          <div className="container results__inner">
            <div className="results__copy">
              <h2>Every person's story<br />is <em>more than a suit number.</em></h2>
              <p>Our focus is on thorough evidentiary preparation, principled negotiation, and securing real Naira financial relief for injured clients and families across Nigeria.</p>
              <p>We work diligently across State High Courts, the Federal High Court, and the National Industrial Court of Nigeria to safeguard your long-term stability.</p>
            </div>
            <div className="results__cards">
              <article className="result-card reveal">
                <span>NOTABLE RECOVERY BENCHMARK</span>
                <strong className="text-3xl sm:text-4xl font-extrabold text-[#dfc28f]">
                  ₦<CountUpNumber end={85} duration={2000} suffix="M+" />
                </strong>
                <p>Severe highway collision &amp; industrial settlements</p>
                <i>Demonstrated High Court recovery track record</i>
              </article>
              <article className="result-card reveal">
                <span>BAR &amp; BENCH EXPERIENCE</span>
                <strong className="text-3xl sm:text-4xl font-extrabold text-[#dfc28f]">
                  <CountUpNumber end={20} duration={1600} suffix="+ yrs" />
                </strong>
                <p>Nigerian civil, tort &amp; trial litigation</p>
                <i>Supreme Court &amp; Appellate Chambers</i>
              </article>
              <article className="result-card reveal">
                <span>CLIENT ACCESSIBILITY</span>
                <strong className="text-3xl sm:text-4xl font-extrabold text-[#dfc28f]">
                  <CountUpNumber end={100} duration={1800} suffix="%" />
                </strong>
                <p>Direct Senior Counsel oversight</p>
                <i>Clear milestone updates in Victoria Island &amp; Abuja</i>
              </article>
            </div>
          </div>
        </section>

        {/* Results Bottom CTA */}
          <section className="section-padding text-center" style={{ backgroundColor: '#f8fafc', padding: '3.5rem 1.5rem', borderTop: '1px solid rgba(0,0,0,0.06)' }}>
            <div className="container" style={{ maxWidth: '680px', margin: '0 auto', textAlign: 'center' }}>
              <h2 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '0.75rem', color: '#0e1626' }}>Proven Recoveries for Complex Injury Briefs</h2>
              <p style={{ margin: '0 0 1.75rem', color: '#64748b', fontSize: '1rem', lineHeight: 1.6 }}>From haulage fleet collisions to industrial workplace trauma, we stand firm against insurers to pursue equitable compensation.</p>
              <button onClick={(e) => navigateTo('consultation', e)} className="button button-gold" style={{ padding: '0.85rem 2.25rem', fontSize: '0.95rem' }}>
                Discuss Your Brief &rarr;
              </button>
            </div>
          </section>
        </>
      )}

      {/* REVIEWS / TESTIMONIALS VIEW */}
      {(currentView === 'reviews' || currentView === 'testimonials') && (
        <>
        <section className="testimonials section-pad" aria-labelledby="testimonial-title">
          <div className="container testimonials__inner">
            <div className="testimonials__aside">
              <h2 id="testimonial-title">Words that<br /><em>matter.</em></h2>
              <p>Client experiences highlighting clear communication, compassionate representation, and peace of mind.</p>
              <div className="carousel-controls">
                <button
                  type="button"
                  className="carousel-arrow"
                  aria-label="Previous testimonial"
                  onClick={() => setTestimonialIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
                >
                  ←
                </button>
                <button
                  type="button"
                  className="carousel-arrow"
                  aria-label="Next testimonial"
                  onClick={() => setTestimonialIndex((prev) => (prev + 1) % testimonials.length)}
                >
                  →
                </button>
              </div>
            </div>

            <div className="testimonial-carousel" aria-roledescription="carousel" aria-label="Client testimonials">
              <article className="testimonial-slide is-active">
                <span className="quote-mark" aria-hidden="true">“</span>
                <blockquote>“{testimonials[testimonialIndex].quote}”</blockquote>
                <p className="testimonial-slide__name">
                  {testimonials[testimonialIndex].client} <span>{testimonials[testimonialIndex].tag}</span>
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Reviews Bottom CTA */}
          <section className="section-padding text-center" style={{ backgroundColor: '#f8fafc', padding: '3.5rem 1.5rem', borderTop: '1px solid rgba(0,0,0,0.06)' }}>
            <div className="container" style={{ maxWidth: '680px', margin: '0 auto', textAlign: 'center' }}>
              <h2 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '0.75rem', color: '#0e1626' }}>Hear Directly from Former Clients</h2>
              <p style={{ margin: '0 0 1.75rem', color: '#64748b', fontSize: '1rem', lineHeight: 1.6 }}>Read authentic experiences from families who trusted our firm during their most challenging moments.</p>
              <button onClick={(e) => navigateTo('consultation', e)} className="button button-gold" style={{ padding: '0.85rem 2.25rem', fontSize: '0.95rem' }}>
                Schedule Consultation &rarr;
              </button>
            </div>
          </section>
        </>
      )}

      {/* FAQ VIEW */}
      {currentView === 'faq' && (
        <>
        <section className="faq section-pad" id="faq">
          <div className="container faq__grid">
            <div className="faq__intro">
              <h2>Questions worth<br /><em>asking.</em></h2>
              <p>General information can help you prepare. Your own situation may call for advice from a qualified attorney in your jurisdiction.</p>
              <a className="text-link" href="#consultation" onClick={(e) => scrollTo(e, 'consultation')}>
                Ask about a consultation <span aria-hidden="true">→</span>
              </a>
            </div>

            <div className="faq__list">
              {[
                { q: "What steps should I take immediately after a serious road or workplace accident in Nigeria?", a: "Prioritize emergency hospital treatment first. Next, document vehicle plate numbers, eyewitness contacts, FRSC or Nigeria Police Accident Extract particulars, and medical receipts before signing any discharge or insurer release." },
                { q: "How are legal fees structured for injury and compensation claims?", a: "Following initial chambers review, we provide clear written terms—including flexible milestone retainers or recovery-linked arrangements permitted under the Nigerian Bar Association Rules of Professional Conduct." },
                { q: "Which Nigerian courts handle injury and wrongful death claims?", a: "Depending on the parties and cause of action, matters are instituted in State High Courts (Lagos, FCT Abuja, or relevant states), the Federal High Court, or the National Industrial Court of Nigeria (NICN) for workplace injuries." },
                { q: "What documents help us assess your brief during consultation?", a: "Police or FRSC accident reports, hospital discharge summaries, diagnostic bills, employment pay slips, third-party insurance particulars, and scene photographs or videos." },
                { q: "Can claims succeed if an uninsured commercial driver caused the crash?", a: "Yes. Beyond Third-Party Motor Insurance enforcement, we trace commercial fleet owners, employer vicarious liability, logistics operators, and corporate assets to pursue recovery." },
                { q: "Can compensation cover hospital bills and lost Naira income?", a: "Yes. Nigerian civil courts award special damages (medical treatment, surgical bills, documented lost earnings) alongside general damages for pain, suffering, and reduced earning capacity." }
              ].map((faq, i) => (
                <details key={i} className="faq-item" open={i === 0}>
                  <summary><span>{faq.q}</span><i aria-hidden="true"></i></summary>
                  <div className="faq-item__answer"><p>{faq.a}</p></div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ── CONSULTATION SECTION (HOMEPAGE) ── */}
        <section className="contact section-pad" id="contact">
          <div className="container">
            <div className="contact__top">
              <div>
                <h2>Reach out.<br /><em>Start with a conversation.</em></h2>
              </div>
              <a className="button button--outline" href="#contact" onClick={(e) => navigateTo('contact', e)}>
                Request a consultation <span aria-hidden="true">↗</span>
              </a>
            </div>

            <div className="contact__grid">
              <div className="contact-detail">
                <span>PHONE & WHATSAPP</span>
                <a href="https://wa.me/2348087098270" target="_blank" rel="noopener noreferrer">
                  +234 808 709 8270
                </a>
                <p>Message on WhatsApp to schedule a chambers review</p>
              </div>
              <div className="contact-detail">
                <span>EMAIL</span>
                <a href="mailto:info@veltrixhub.ng">info@veltrixhub.ng</a>
                <p>Direct chambers brief inbox</p>
              </div>
              <div className="contact-detail">
                <span>CHAMBERS LOCATION</span>
                <p className="contact-detail__placeholder">Plot 12 Adeola Odeku Street, Victoria Island, Lagos</p>
                <p>Victoria Island, Lagos &amp; Maitama, FCT Abuja</p>
              </div>
              <div className="contact-detail">
                <span>OFFICE HOURS (WAT)</span>
                <p>Monday–Friday: 8:00 AM – 6:00 PM WAT<br />Emergency consultation available on WhatsApp</p>
              </div>
            </div>
          </div>
        </section>
        </>
      )}

      {/* FAQ VIEW */}
      {currentView === 'faq' && (
        <section className="section-padding text-center" style={{ backgroundColor: '#f8fafc', padding: '3.5rem 1.5rem', borderTop: '1px solid rgba(0,0,0,0.06)' }}>
          <div className="container" style={{ maxWidth: '680px', margin: '0 auto', textAlign: 'center' }}>
            <h2 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '0.75rem', color: '#0e1626' }}>Have Legal Questions About an Injury Claim?</h2>
            <p style={{ margin: '0 0 1.75rem', color: '#64748b', fontSize: '1rem', lineHeight: 1.6 }}>We answer questions with clear, plain language. Contact counsel directly with zero financial obligation.</p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <a href="tel:+2348087098270" className="button button-gold" style={{ padding: '0.85rem 2.25rem', fontSize: '0.95rem', textDecoration: 'none' }}>
                Direct Line: +234 808 709 8270
              </a>
              <button onClick={(e) => navigateTo('consultation', e)} className="button button--outline" style={{ padding: '0.85rem 2.25rem', fontSize: '0.95rem' }}>
                Request Consultation &rarr;
              </button>
            </div>
          </div>
        </section>
      )}

      {/* CONTACT / APPOINTMENT / CONSULTATION VIEW */}
      {(currentView === 'contact' || currentView === 'appointment' || currentView === 'consultation') && (
        <>
        <section className="contact section-pad" id="contact">
          <div className="container">
            <div className="contact__top">
              <div>
                <h2>Reach out.<br /><em>Start with a conversation.</em></h2>
              </div>
              <a className="button button--outline" href="#consultation" onClick={(e) => scrollTo(e, 'consultation')}>
                Request a consultation <span aria-hidden="true">↗</span>
              </a>
            </div>

            <div className="contact__grid">
              <div className="contact-detail">
                <span>PHONE & WHATSAPP</span>
                <a href="https://wa.me/2348087098270" target="_blank" rel="noopener noreferrer">
                  +234 808 709 8270
                </a>
                <p>Message on WhatsApp to schedule an evaluation</p>
              </div>
              <div className="contact-detail">
                <span>EMAIL</span>
                <a href="mailto:info@veltrixhub.ng">info@veltrixhub.ng</a>
                <p>Direct attorney inbox access</p>
              </div>
              <div className="contact-detail">
                <span>CHAMBERS LOCATION</span>
                <p className="contact-detail__placeholder">Plot 12 Adeola Odeku Street, Victoria Island, Lagos</p>
                <p>Victoria Island, Lagos &amp; Maitama, FCT Abuja</p>
              </div>
              <div className="contact-detail">
                <span>OFFICE HOURS (WAT)</span>
                <p>Monday–Friday: 8:00 AM – 6:00 PM WAT<br />Emergency injury consultation on WhatsApp</p>
              </div>
            </div>

            <div className="map-placeholder" role="img" aria-label="Chambers location overview in Nigeria">
              <div className="map-placeholder__lines" aria-hidden="true"></div>
              <span className="map-placeholder__pin" aria-hidden="true">A</span>
              <div className="map-placeholder__label">
                <span>CHAMBERS ADDRESS</span>
                <strong>Victoria Island Legal Chambers</strong>
                <p>Plot 12 Adeola Odeku Street, Lagos, Nigeria</p>
              </div>
              <span className="map-placeholder__north" aria-hidden="true">N ↑</span>
            </div>
          </div>
        </section>
        </>
      )}

      </main>

            <footer className="site-footer">
        <div className="container footer__main">
          <div className="footer__brand">
            <a className="brand brand--footer" href="#home" onClick={(e) => navigateTo('home', e)}>
              <span className="brand__monogram" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3v18M3 7l4 8M17 7l4 8M2 15h6M16 15h6M8 3h8" />
                </svg>
              </span>
              <span className="brand__name">
                VELTRIX HUB
                <span>BARRISTERS &amp; SOLICITORS</span>
              </span>
            </a>
            <p>Precision counsel.<br />Decisive injury advocacy across Nigeria.</p>
          </div>

          <div className="footer__column">
            <h2>Explore</h2>
            <a href="#about" onClick={(e) => navigateTo('about', e)}>Our Counsel</a>
            <a href="#services" onClick={(e) => navigateTo('services', e)}>Practice Areas</a>
            <a href="#results" onClick={(e) => navigateTo('results', e)}>Track Record</a>
            <a href="#faq" onClick={(e) => navigateTo('faq', e)}>FAQ</a>
          </div>

          <div className="footer__column">
            <h2>Contact</h2>
            <a href="https://wa.me/2348087098270" target="_blank" rel="noopener noreferrer">
              +234 808 709 8270
            </a>
            <a href="mailto:info@veltrixhub.ng">info@veltrixhub.ng</a>
            <p>Plot 12 Adeola Odeku Street, Victoria Island, Lagos</p>
            <a href="#contact" onClick={(e) => navigateTo('contact', e)}>Schedule consultation ↗</a>
          <div className="footer-social-links" style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '1.25rem' }}>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-link"
              aria-label="Facebook"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '34px',
                height: '34px',
                borderRadius: '50%',
                background: 'rgba(255, 255, 255, 0.08)',
                color: '#ffffff',
                textDecoration: 'none',
                transition: 'all 0.2s ease'
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-link"
              aria-label="Instagram"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '34px',
                height: '34px',
                borderRadius: '50%',
                background: 'rgba(255, 255, 255, 0.08)',
                color: '#ffffff',
                textDecoration: 'none',
                transition: 'all 0.2s ease'
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>
            <a
              href="https://x.com"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-link"
              aria-label="X (formerly Twitter)"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '34px',
                height: '34px',
                borderRadius: '50%',
                background: 'rgba(255, 255, 255, 0.08)',
                color: '#ffffff',
                textDecoration: 'none',
                transition: 'all 0.2s ease'
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            <a
              href="https://pinterest.com"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-link"
              aria-label="Pinterest"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '34px',
                height: '34px',
                borderRadius: '50%',
                background: 'rgba(255, 255, 255, 0.08)',
                color: '#ffffff',
                textDecoration: 'none',
                transition: 'all 0.2s ease'
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345-.09.375-.291 1.199-.332 1.357-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z" />
              </svg>
            </a>
          </div>
          </div>

          <div className="footer__column footer__disclaimer">
            <h2>Client Template Showcase</h2>
            <p>Designed and built for high-converting legal practices. Optimized for lightning page speed, search ranking visibility, and mobile client bookings.</p>
            <a href="/" style={{ color: '#dfc28f', fontWeight: 'bold' }}>← Back to Veltrix Hub Main Site</a>
          </div>
        </div>

        <div className="footer__bottom" id="legal-disclaimer">
          <div className="container footer__bottom-inner">
            <p>© {new Date().getFullYear()} Veltrix Hub · Professional Legal Practice Template</p>
            <a href="#home" onClick={(e) => navigateTo('home', e)} className="back-to-top">Back to top ↑</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
