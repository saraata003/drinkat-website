import { useEffect, useRef, useState } from 'react'
import { aboutSections, branches, brand, contact, heroSlides, navLinks, socials } from './data/site'
import { menuArabic, menuCategories } from './data/menu'
import { uiCopy } from './data/translations'
import './App.css'

function formatPrice(price, copy) {
  return `${price} ${copy.menu.jd}`
}

function priceLabel(label, copy) {
  if (!label) return ''
  return copy.menu.sizes[label] || label
}

function localizedItemName(item, language) {
  if (language === 'ar') return menuArabic.names[item.name] || item.name
  return item.name.replace(/^(.+?)\s\((.+)\)$/, '$2')
}

function localizedItemDescription(item, language) {
  if (language === 'ar') return menuArabic.descriptions[item.name] || item.description
  return item.description
}

function PriceList({ item, copy }) {
  if (item.prices.length === 0) return null

  return (
    <div className="prices">
      {item.prices.map((price) => (
        <span key={`${item.name}-${price.label}-${price.price}`}>
          {priceLabel(price.label, copy) && `${priceLabel(price.label, copy)} `}
          {formatPrice(price.price, copy)}
        </span>
      ))}
    </div>
  )
}

function TalabatOrderButton({ label, className = '' }) {
  return (
    <a
      className={`talabat-order-button ${className}`.trim()}
      href={contact.talabat}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
    >
      <img src="/talabat-logo.png" alt="" />
    </a>
  )
}

function TranslationIcon() {
  return (
    <svg className="translation-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M4 5h9M9 3v2m2 0c-.7 3.1-2.6 5.7-5.7 7.9M6 8.5c1 1.8 2.4 3.2 4.3 4.2M13 19l4-9 4 9m-6.7-3h5.4M3 19h7"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  )
}

function MenuCategory({ category, copy, language, compact = false }) {
  const categoryTitle = language === 'ar' ? menuArabic.categories[category.id] : category.title
  const categoryMeta = language === 'ar' ? category.title : category.titleAr

  return (
    <article className={`menu-category${compact ? ' compact' : ''}`}>
      <div className="category-top">
        <img src={category.imageSrc} alt="" loading="lazy" />
        <div>
          <p className="category-ar">{categoryMeta}</p>
          <h3>{categoryTitle}</h3>
        </div>
      </div>
      <div className="menu-items">
        {category.items.map((item) => (
          <div className="menu-item" key={`${category.id}-${item.name}`}>
            <img src={item.imageSrc} alt="" loading="lazy" />
            <div>
              <h4>{localizedItemName(item, language)}</h4>
              {localizedItemDescription(item, language) && (
                <p>{localizedItemDescription(item, language)}</p>
              )}
              <div className="menu-item-footer">
                <PriceList item={item} copy={copy} />
                <TalabatOrderButton label={copy.menu.itemOrder} className="talabat-order-button--item" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </article>
  )
}

function ArrowIcon() {
  return (
    <svg className="arrow-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M5 12h14M13 6l6 6-6 6"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  )
}

function HamburgerIcon() {
  return (
    <svg className="menu-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.5" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg className="menu-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.5" />
    </svg>
  )
}

function PauseIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M8 6v12M16 6v12" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.5" />
    </svg>
  )
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M8 6.5v11l9-5.5-9-5.5z" fill="currentColor" />
    </svg>
  )
}

function ChevronLeftIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M14 6l-6 6 6 6" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
    </svg>
  )
}

function ChevronRightIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M10 6l6 6-6 6" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
    </svg>
  )
}

function VolumeIcon({ muted }) {
  if (muted) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M11 5L6.5 9H4v6h2.5L11 19V5zM16 9l4 4m0-4l-4 4"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M11 5L6.5 9H4v6h2.5L11 19V5zM15.5 9.5a4.5 4.5 0 010 5M17.8 7.2a7.5 7.5 0 010 9.6"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  )
}

function AppHeader({ copy, language, onLanguageToggle, onNavigate, mobileMenuOpen, onMobileMenuToggle }) {
  return (
    <>
      <header className="site-header">
        <div className="nav-inner">
          <div className="nav-brand">
            <button
              className="menu-toggle"
              type="button"
              onClick={onMobileMenuToggle}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileMenuOpen ? <CloseIcon /> : <HamburgerIcon />}
            </button>
            <a
              className="logo-link"
              href="/#home"
              aria-label={copy.header.homeLabel}
              onClick={(event) => onNavigate(event, '/#home')}
            >
              <img src={brand.logo} alt="Drinkat" />
            </a>
          </div>
          <nav className="desktop-nav" aria-label="Main navigation">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={(event) => onNavigate(event, link.href)}>
                {copy.nav[link.href]}
              </a>
            ))}
          </nav>
          <div className="nav-actions">
            <button
              className="icon-button language-toggle"
              type="button"
              onClick={onLanguageToggle}
              aria-label={copy.switchLanguage}
              aria-pressed={language === 'ar'}
            >
              <TranslationIcon />
            </button>
            <a
              className="icon-button"
              href="/menu"
              aria-label={copy.nav['/menu']}
              onClick={(event) => onNavigate(event, '/menu')}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M6 6h15l-1.5 9h-12L6 6zm0 0L5 3H2M9 20a1 1 0 100-2 1 1 0 000 2zm8 0a1 1 0 100-2 1 1 0 000 2z"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                />
              </svg>
            </a>
            <TalabatOrderButton label={copy.header.orderNow} className="talabat-order-button--header" />
          </div>
        </div>
      </header>

      <div className={`mobile-nav${mobileMenuOpen ? ' open' : ''}`} aria-hidden={!mobileMenuOpen}>
        <nav aria-label="Mobile navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(event) => {
                onNavigate(event, link.href)
                onMobileMenuToggle()
              }}
            >
              {copy.nav[link.href]}
            </a>
          ))}
        </nav>
      </div>
    </>
  )
}

function Hero({ copy, language, onNavigate }) {
  const [activeSlide, setActiveSlide] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)
  const [isMuted, setIsMuted] = useState(true)
  const [progress, setProgress] = useState(0)
  const videoRef = useRef(null)
  const slide = heroSlides[activeSlide]
  const slideDuration = 14000

  const eyebrow = language === 'ar' ? slide.eyebrowAr : slide.eyebrow
  const title = language === 'ar' ? slide.titleAr : slide.title
  const tagline = language === 'ar' ? slide.taglineAr : slide.tagline
  const body = language === 'ar' ? slide.bodyAr : slide.body

  useEffect(() => {
    if (!isPlaying) return undefined

    const startedAt = Date.now()
    const timer = window.setInterval(() => {
      const elapsed = Date.now() - startedAt
      const nextProgress = Math.min((elapsed / slideDuration) * 100, 100)
      setProgress(nextProgress)

      if (nextProgress >= 100) {
        setActiveSlide((current) => (current + 1) % heroSlides.length)
        setProgress(0)
      }
    }, 120)

    return () => window.clearInterval(timer)
  }, [activeSlide, isPlaying])

  useEffect(() => {
    setProgress(0)
  }, [activeSlide])

  function goToSlide(index) {
    const total = heroSlides.length
    const nextIndex = (index + total) % total
    setActiveSlide(nextIndex)
  }

  function togglePlayback() {
    setIsPlaying((current) => !current)
  }

  function toggleMute() {
    setIsMuted((current) => {
      const nextMuted = !current
      if (videoRef.current) {
        videoRef.current.muted = nextMuted
      }
      return nextMuted
    })
  }

  const elapsedSeconds = Math.floor((progress / 100) * (slideDuration / 1000))
  const totalSeconds = slideDuration / 1000
  const timeLabel = `${Math.floor(elapsedSeconds / 60)}:${String(elapsedSeconds % 60).padStart(2, '0')} / ${Math.floor(totalSeconds / 60)}:${String(totalSeconds % 60).padStart(2, '0')}`

  return (
    <section id="home" className="hero-section">
      <div className="hero-slide-counter" aria-live="polite">
        {activeSlide + 1} / {heroSlides.length}
      </div>

      <div className="hero-content">
        <div className="hero-copy-panel">
          <p className="hero-eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="hero-price">
            {copy.menu.jd} {slide.price}
          </p>
          <p className="hero-tagline">{tagline}</p>
          <p className="hero-copy">{body}</p>
          <a
            className="hero-cta"
            href="/menu"
            onClick={(event) => onNavigate(event, '/menu')}
          >
            {copy.hero.shopNow}
            <ArrowIcon />
          </a>
        </div>

        <div className="hero-media-shell" aria-label={copy.hero.videoLabel}>
          <div className="hero-media-pill">
            <div
              className="hero-media-bg"
              style={{ backgroundImage: `url(${slide.bgImageSrc})` }}
              aria-hidden="true"
            />
            <img className="hero-product-image" src={slide.imageSrc} alt="" />
            <video
              ref={videoRef}
              className="hero-ambient-video"
              autoPlay
              muted={isMuted}
              loop
              playsInline
              poster={brand.featuredImage}
            >
              <source src={brand.heroVideo} type="video/mp4" />
            </video>
          </div>
        </div>
      </div>

      <div className="hero-controls">
        <div className="hero-controls-left">
          <button
            className="icon-button control-button"
            type="button"
            onClick={togglePlayback}
            aria-label={isPlaying ? copy.hero.pause : copy.hero.play}
          >
            {isPlaying ? <PauseIcon /> : <PlayIcon />}
          </button>
          <span className="hero-time">{timeLabel}</span>
        </div>

        <div className="hero-progress" aria-hidden="true">
          <span className="hero-progress-fill" style={{ width: `${progress}%` }} />
        </div>

        <div className="hero-controls-right">
          <button
            className="icon-button control-button"
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? copy.hero.unmute : copy.hero.mute}
          >
            <VolumeIcon muted={isMuted} />
          </button>
          <button
            className="icon-button control-button nav-circle"
            type="button"
            onClick={() => goToSlide(activeSlide - 1)}
            aria-label={copy.hero.previous}
          >
            <ChevronLeftIcon />
          </button>
          <button
            className="icon-button control-button nav-circle nav-circle--active"
            type="button"
            onClick={() => goToSlide(activeSlide + 1)}
            aria-label={copy.hero.next}
          >
            <ChevronRightIcon />
          </button>
        </div>
      </div>
    </section>
  )
}

function About({ copy, language }) {
  const story = aboutSections[0]
  const storySubtitle = language === 'ar' ? story.subtitleAr : story.subtitle
  const storyBody = language === 'ar' ? story.bodyAr : story.body

  return (
    <section id="about" className="section about-section">
      <div className="split-section">
        <div className="split-kicker">
          <p className="eyebrow">{copy.about.eyebrow}</p>
          <h2>{copy.about.title}</h2>
        </div>
        <div className="split-body">
          <h3>{storySubtitle}</h3>
          <p>{storyBody}</p>
          <a className="text-link" href="#socials">
            {copy.about.link}
          </a>
        </div>
      </div>
    </section>
  )
}

function LocationsFeature({ copy }) {
  return (
    <section className="locations-feature">
      <div>
        <p className="eyebrow">{copy.locationsFeature.eyebrow}</p>
        <h2>{copy.locationsFeature.title}</h2>
        <a className="primary-action dark-action" href="#visit">
          {copy.locationsFeature.action}
        </a>
      </div>
    </section>
  )
}

function Menu({ copy, language }) {
  return (
    <section id="menu" className="section menu-section menu-page-section">
      <div className="section-heading">
        <p className="eyebrow">{copy.menu.eyebrow}</p>
        <h2>{copy.menu.title}</h2>
        <p>{copy.menu.copy}</p>
      </div>
      <div className="menu-grid">
        {menuCategories.map((category) => (
          <MenuCategory key={category.id} category={category} copy={copy} language={language} />
        ))}
      </div>
      <div className="section-action">
        <TalabatOrderButton label={copy.menu.order} className="talabat-order-button--section" />
      </div>
    </section>
  )
}

function Visit({ copy, language }) {
  return (
    <section id="visit" className="section visit-section">
      <div className="section-heading left-heading">
        <p className="eyebrow">{copy.visit.eyebrow}</p>
        <h2>{copy.visit.title}</h2>
      </div>
      <div className="branches-grid">
        {branches.map((branch) => (
          <article className="branch-card" key={branch.name}>
            <video autoPlay muted loop playsInline preload="auto" poster={brand.featuredImage}>
              <source src={branch.video} type="video/mp4" />
            </video>
            <div>
              <p>{language === 'ar' ? branch.cityAr : branch.city}</p>
              <h3>{language === 'ar' ? branch.nameAr : branch.name}</h3>
              <span>{language === 'ar' ? branch.descriptionAr : branch.description}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function Socials({ copy, language }) {
  const impactSections = aboutSections.slice(1)

  return (
    <section id="socials" className="section socials-section">
      <div className="impact-layout">
        <div className="impact-intro">
          <p className="eyebrow">{copy.socials.eyebrow}</p>
          <h2>{copy.socials.title}</h2>
          <p>{copy.socials.copy}</p>
          <a className="text-link" href={contact.careers} target="_blank" rel="noreferrer">
            {copy.socials.careers}
          </a>
        </div>
        <div className="impact-cards">
          {impactSections.map((section) => (
            <article key={section.title}>
              <h3>{language === 'ar' ? section.titleAr : section.title}</h3>
              <p>{language === 'ar' ? section.bodyAr : section.body}</p>
              {section.contact && (
                <div className="inline-contact">
                  <a href={contact.marketingPhoneHref}>{contact.marketingPhoneDisplay}</a>
                  <a href={`mailto:${contact.email}`}>{contact.email}</a>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>

      <div className="newsletter-card">
        <div>
          <p className="eyebrow">{copy.socials.latestEyebrow}</p>
          <h2>{copy.socials.latestTitle}</h2>
        </div>
        <div className="social-links">
          {socials.map((social) => (
            <a key={social.href} href={social.href} target="_blank" rel="noreferrer">
              <strong>{social.label}</strong>
              <span>{social.handle}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

function ContactFooter({ copy }) {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <img src={brand.logo} alt="Drinkat" />
          <p>{copy.footer.brand}</p>
        </div>
        <nav aria-label="Footer pages">
          <h2>{copy.footer.pages}</h2>
          {navLinks.slice(0, 4).map((link) => (
            <a key={link.href} href={link.href}>
              {copy.nav[link.href]}
            </a>
          ))}
        </nav>
        <div>
          <h2>{copy.footer.contact}</h2>
          <a href={contact.phoneHref}>{contact.phoneDisplay}</a>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <a href={contact.careers} target="_blank" rel="noreferrer">
            {copy.footer.careers}
          </a>
        </div>
        <div>
          <h2>{copy.footer.social}</h2>
          {socials.map((social) => (
            <a key={social.href} href={social.href} target="_blank" rel="noreferrer">
              {social.label}
            </a>
          ))}
        </div>
      </div>
      <div className="footer-bottom">
        <p>
          Drinkat © {new Date().getFullYear()} {copy.footer.rights}
        </p>
        <p>{copy.footer.made}</p>
      </div>
    </footer>
  )
}

function App() {
  const [language, setLanguage] = useState('en')
  const [path, setPath] = useState(() => window.location.pathname)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const copy = uiCopy[language]

  useEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr'
  }, [language])

  useEffect(() => {
    function handlePopState() {
      setPath(window.location.pathname)
    }

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  useEffect(() => {
    if (path === '/') {
      document.title = brand.title
      const targetId = window.location.hash.slice(1)
      if (targetId) {
        window.setTimeout(() => {
          document.getElementById(targetId)?.scrollIntoView({ block: 'start' })
        }, 0)
      }
    } else {
      document.title = `${copy.menu.title} | ${brand.name}`
      window.scrollTo({ top: 0, left: 0 })
    }
  }, [copy.menu.title, path])

  function toggleLanguage() {
    setLanguage((currentLanguage) => (currentLanguage === 'en' ? 'ar' : 'en'))
  }

  function navigate(event, href) {
    if (!href.startsWith('/')) return
    event.preventDefault()

    const url = new URL(href, window.location.origin)
    window.history.pushState({}, '', `${url.pathname}${url.hash}`)
    setPath(url.pathname)

    if (url.hash) {
      window.setTimeout(() => {
        document.getElementById(url.hash.slice(1))?.scrollIntoView({ block: 'start' })
      }, 0)
    }
  }

  const isMenuPage = path === '/menu'

  return (
    <div className="app-shell" data-language={language}>
      <AppHeader
        copy={copy}
        language={language}
        onLanguageToggle={toggleLanguage}
        onNavigate={navigate}
        mobileMenuOpen={mobileMenuOpen}
        onMobileMenuToggle={() => setMobileMenuOpen((open) => !open)}
      />
      <main>
        {isMenuPage ? (
          <Menu copy={copy} language={language} />
        ) : (
          <>
            <Hero copy={copy} language={language} onNavigate={navigate} />
            <About copy={copy} language={language} />
            <LocationsFeature copy={copy} />
            <Visit copy={copy} language={language} />
            <Socials copy={copy} language={language} />
          </>
        )}
      </main>
      <ContactFooter copy={copy} />
    </div>
  )
}

export default App
