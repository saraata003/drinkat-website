import { useEffect, useRef, useState } from 'react'
import DrinkatSiteBackground from './components/DrinkatSiteBackground'
import ContactFab from './components/ContactFab'
import ScrollReveal from './components/ScrollReveal'
import { branches, brand, contact, navLinks, socials } from './data/site'
import { heroMenuItems, menuArabic, menuCategories } from './data/menu'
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

function TalabatOrderButton({ label, className = '', variant = 'logo' }) {
  return (
    <a
      className={`talabat-order-button talabat-order-button--${variant} ${className}`.trim()}
      href={contact.talabat}
      target="_blank"
      rel="noreferrer"
      aria-label={variant === 'logo' ? label : undefined}
    >
      {variant === 'text' ? <span>{label}</span> : <img src="/talabat-logo.png" alt="" />}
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

function HamburgerIcon() {
  return (
    <svg className="menu-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg className="menu-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
    </svg>
  )
}

function AppHeader({
  copy,
  language,
  onLanguageToggle,
  onNavigate,
  mobileMenuOpen,
  onMobileMenuToggle,
}) {
  function handleNavClick(event, href) {
    onNavigate(event, href)
    onMobileMenuToggle(false)
  }

  return (
    <>
      <header className="site-header">
        <div className="nav-inner">
          <div className="nav-brand">
            <button
              className="menu-toggle"
              type="button"
              onClick={() => onMobileMenuToggle(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-sidebar"
              aria-label={mobileMenuOpen ? copy.header.closeMenu : copy.header.openMenu}
            >
              {mobileMenuOpen ? <CloseIcon /> : <HamburgerIcon />}
            </button>
            <a
              className="logo-link"
              href="/#home"
              aria-label={copy.header.homeLabel}
              onClick={(event) => handleNavClick(event, '/#home')}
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
              className="language-toggle"
              type="button"
              onClick={onLanguageToggle}
              aria-label={copy.switchLanguage}
              aria-pressed={language === 'ar'}
            >
              <TranslationIcon />
            </button>
            <TalabatOrderButton
              label={copy.header.orderNow}
              className="talabat-order-button--header"
              variant="text"
            />
          </div>
        </div>
      </header>

      <div
        id="mobile-sidebar"
        className={`mobile-sidebar${mobileMenuOpen ? ' open' : ''}`}
        aria-hidden={!mobileMenuOpen}
      >
        <button
          className="mobile-sidebar__backdrop"
          type="button"
          aria-label={copy.header.closeMenu}
          onClick={() => onMobileMenuToggle(false)}
        />
        <aside className="mobile-sidebar__panel">
          <nav className="mobile-sidebar__nav" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={(event) => handleNavClick(event, link.href)}>
                {copy.nav[link.href]}
              </a>
            ))}
          </nav>
        </aside>
      </div>
    </>
  )
}

const HERO_SWIPE_MS = 420
const HERO_SWIPE_INTERVAL_MS = 1500

function HeroMenuSwiper({ label }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [direction, setDirection] = useState('idle')

  useEffect(() => {
    if (direction !== 'idle') return undefined

    const timeout = window.setTimeout(() => {
      setDirection('out')
    }, HERO_SWIPE_INTERVAL_MS)

    return () => window.clearTimeout(timeout)
  }, [direction, activeIndex])

  useEffect(() => {
    if (direction !== 'out') return undefined

    const timeout = window.setTimeout(() => {
      setActiveIndex((current) => (current + 1) % heroMenuItems.length)
      setDirection('in')
    }, HERO_SWIPE_MS)

    return () => window.clearTimeout(timeout)
  }, [direction])

  useEffect(() => {
    if (direction !== 'in') return undefined

    const timeout = window.setTimeout(() => {
      setDirection('idle')
    }, HERO_SWIPE_MS)

    return () => window.clearTimeout(timeout)
  }, [direction])

  const slideClass =
    direction === 'out' ? 'is-slide-out' : direction === 'in' ? 'is-slide-in' : 'is-slide-idle'

  return (
    <div className="hero-menu-swiper" aria-label={label} aria-live="polite">
      <div className={`hero-menu-card ${slideClass}`}>
        <img src={heroMenuItems[activeIndex].imageSrc} alt="" loading="eager" />
      </div>
    </div>
  )
}

function Hero({ copy, onNavigate }) {
  return (
    <section id="home" className="hero-section">
      <div className="hero-content">
        <div className="hero-copy-panel">
          <p className="eyebrow">{copy.hero.eyebrow}</p>
          <h1>
            {copy.hero.title[0]}
            <span>{copy.hero.title[1]}</span>
            <span>{copy.hero.title[2]}</span>
          </h1>
          <p className="hero-copy">{copy.hero.copy}</p>
        </div>
        <div className="hero-media-card">
          <HeroMenuSwiper label={copy.hero.swiperLabel} />
        </div>
        <div className="hero-actions">
          <a className="primary-action" href="#visit">
            {copy.hero.findLocation}
          </a>
          <a
            className="secondary-action"
            href="/menu"
            onClick={(event) => onNavigate(event, '/menu')}
          >
            {copy.hero.viewMenu}
          </a>
        </div>
      </div>
    </section>
  )
}

function AboutMark() {
  return (
    <div className="about-brand" aria-hidden="true">
      <div className="about-brand__tag" lang="en">
        <span>Enjoy</span>
        <span>the</span>
        <span>fresh</span>
        <span>energy</span>
      </div>
      <div className="about-brand__word" lang="en">
        <span>D</span>
        <span>R</span>
        <span>I</span>
        <span>N</span>
        <span>K</span>
        <span>A</span>
        <span>
          T<sup>TM</sup>
        </span>
      </div>
    </div>
  )
}

function About({ copy }) {
  return (
    <section id="about" className="section about-section">
      <AboutMark />
      <ScrollReveal className="about-layout">
        <div className="about-story">
          <p className="about-reveal about-reveal--1 eyebrow">{copy.about.eyebrow}</p>
          <h2 className="about-reveal about-reveal--2 about-story__title">{copy.about.timelineTitle}</h2>
          <p className="about-reveal about-reveal--3 about-story__quote">{copy.about.timelineQuote}</p>

          <ol className="about-timeline">
            {copy.about.timeline.map((item, index) => (
              <li
                key={item.signal}
                className={`about-timeline__item about-reveal about-reveal--${index + 4}`}
              >
                <div className="about-timeline__rail">
                  <span className="about-timeline__signal">{item.signal}</span>
                  {index < copy.about.timeline.length - 1 ? (
                    <span
                      className={`about-timeline__arrow about-timeline__arrow--${index === 0 ? 'a' : 'b'}`}
                      aria-hidden="true"
                    >
                      {index === 0 ? (
                        <svg viewBox="0 0 72 128" focusable="false" preserveAspectRatio="xMidYMid meet">
                          <path
                            className="about-timeline__arrow-path"
                            d="M36 6
                              C22 22, 18 38, 28 48
                              C42 62, 60 56, 58 38
                              C56 22, 38 24, 34 38
                              C30 54, 34 72, 36 88
                              C37 98, 36 104, 36 108"
                          />
                          <path
                            className="about-timeline__arrow-head"
                            d="M22 96 L36 118 L50 96"
                          />
                        </svg>
                      ) : (
                        <svg viewBox="0 0 72 128" focusable="false" preserveAspectRatio="xMidYMid meet">
                          <path
                            className="about-timeline__arrow-path"
                            d="M36 6
                              C50 20, 56 34, 46 48
                              C34 64, 12 60, 14 40
                              C16 24, 32 20, 42 32
                              C52 44, 48 62, 40 76
                              C34 88, 30 96, 28 104
                              C30 108, 32 110, 34 112"
                          />
                          <path
                            className="about-timeline__arrow-head"
                            d="M18 98 L34 120 L44 94"
                          />
                        </svg>
                      )}
                    </span>
                  ) : null}
                </div>
                <div className="about-timeline__copy">
                  <h3>{item.label}</h3>
                  <p>{item.body}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="about-cards">
            {copy.about.cards.map((card, index) => (
              <article
                key={card.title}
                className={`about-card about-reveal about-reveal--${index + 7}`}
              >
                <p className="about-card__quote">{card.quote}</p>
                <span className="about-card__signal">{card.signal}</span>
                <h3>{card.title}</h3>
                <p>{card.body}</p>
              </article>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </section>
  )
}

function Faq({ copy }) {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" className="section faq-section">
      <div className="section-palms" aria-hidden="true">
        <img className="section-palm section-palm--left" src="/palm-tree.png" alt="" loading="lazy" />
        <img className="section-palm section-palm--right" src="/palm-tree.png" alt="" loading="lazy" />
      </div>
      <ScrollReveal className="faq-layout">
        <div className="section-heading left-heading faq-heading">
          <h2>{copy.faq.title}</h2>
        </div>
        <div className="faq-list">
          {copy.faq.items.map((item, index) => {
            const isOpen = openIndex === index
            const panelId = `faq-panel-${index}`
            const buttonId = `faq-trigger-${index}`

            return (
              <div key={item.question} className={`faq-item${isOpen ? ' is-open' : ''}`}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  >
                    <span>{item.question}</span>
                    <span className="faq-trigger__icon" aria-hidden="true" />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className="faq-panel"
                  aria-hidden={!isOpen}
                >
                  <div className="faq-panel__inner">
                    <p>{item.answer}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </ScrollReveal>
    </section>
  )
}

function LocationPinIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 21s6.5-5.1 6.5-10a6.5 6.5 0 1 0-13 0C5.5 15.9 12 21 12 21z"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
      <circle cx="12" cy="11" r="2.2" fill="currentColor" />
    </svg>
  )
}

function BranchMedia({ videoSrc, posterSrc, label }) {
  const videoRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return undefined

    let cancelled = false

    function handlePlaying() {
      if (!cancelled) setIsPlaying(true)
    }

    function handlePause() {
      if (!cancelled && video.paused) setIsPlaying(false)
    }

    video.muted = true
    video.defaultMuted = true
    video.setAttribute('muted', '')
    video.setAttribute('playsinline', '')
    video.setAttribute('webkit-playsinline', '')

    video.addEventListener('playing', handlePlaying)
    video.addEventListener('pause', handlePause)

    const tryPlay = () => {
      const playAttempt = video.play()
      if (playAttempt && typeof playAttempt.then === 'function') {
        playAttempt.catch(() => {
          if (!cancelled) setIsPlaying(false)
        })
      }
    }

    tryPlay()

    const onVisibility = () => {
      if (document.visibilityState === 'visible') tryPlay()
    }
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      cancelled = true
      video.removeEventListener('playing', handlePlaying)
      video.removeEventListener('pause', handlePause)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [videoSrc])

  return (
    <div className={`branch-card__media${isPlaying ? ' is-playing' : ''}`}>
      <img className="branch-card__photo" src={posterSrc} alt="" loading="lazy" decoding="async" />
      <video
        ref={videoRef}
        className="branch-card__video"
        muted
        loop
        playsInline
        autoPlay
        preload="metadata"
        poster={posterSrc}
        aria-label={label}
        disablePictureInPicture
        controlsList="nodownload nofullscreen noremoteplayback"
      >
        <source src={videoSrc} type="video/mp4" />
      </video>
    </div>
  )
}

function LocationsFeature({ copy, language }) {
  function branchName(branch) {
    return language === 'ar' ? branch.nameAr : branch.name
  }

  return (
    <section id="visit" className="section branches-directory-section">
      <ScrollReveal className="branches-directory">
        <div className="section-heading branches-directory__heading">
          <h2>{copy.locationsFeature.title}</h2>
        </div>
      </ScrollReveal>

      <div className="branches-grid">
        {branches.map((branch) => {
          const name = branchName(branch)

          return (
            <article className="branch-card" key={branch.name}>
              <a
                className="branch-card__media-link"
                href={branch.mapsUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`${copy.visit.viewLocation}: ${name}`}
              >
                <span className="branch-card__loc-icon" aria-hidden="true">
                  <LocationPinIcon />
                </span>
                <BranchMedia videoSrc={branch.video} posterSrc={branch.poster} label={name} />
              </a>
              <div className="branch-card__body">
                <h3>{name}</h3>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}

function MenuItemRow({ item, copy, language }) {
  return (
    <article className="menu-page-item">
      <div className="menu-page-item__media">
        <img src={item.imageSrc} alt="" loading="lazy" />
      </div>
      <div className="menu-page-item__body">
        <h3>{localizedItemName(item, language)}</h3>
        {localizedItemDescription(item, language) && (
          <p>{localizedItemDescription(item, language)}</p>
        )}
        <PriceList item={item} copy={copy} />
      </div>
    </article>
  )
}

function MenuBrowse({ copy, language, onNavigate }) {
  return (
    <section id="menu" className="section menu-section menu-page-section">
      <div className="menu-page-toolbar">
        <a className="text-link menu-page-back" href="/" onClick={(event) => onNavigate(event, '/')}>
          {copy.menu.backToHome}
        </a>
      </div>
      <div className="section-heading">
        <p className="eyebrow">{copy.menu.eyebrow}</p>
        <h2>{copy.menu.title}</h2>
        <p>{copy.menu.browseByCategory}</p>
      </div>
      <div className="menu-browse-grid">
        {menuCategories.map((category) => {
          const categoryTitle = language === 'ar' ? menuArabic.categories[category.id] : category.title

          return (
            <a
              key={category.id}
              className="menu-browse-card"
              href={`/menu/${category.id}`}
              onClick={(event) => onNavigate(event, `/menu/${category.id}`)}
            >
              <img src={category.imageSrc} alt="" loading="lazy" />
              <span>{categoryTitle}</span>
            </a>
          )
        })}
      </div>
      <div className="section-action">
        <TalabatOrderButton label={copy.menu.order} className="talabat-order-button--section" variant="text" />
      </div>
    </section>
  )
}

function MenuCategoryPage({ category, copy, language, onNavigate }) {
  const categoryTitle = language === 'ar' ? menuArabic.categories[category.id] : category.title
  const categoryMeta = language === 'ar' ? category.title : category.titleAr

  return (
    <section id="menu" className="section menu-section menu-page-section">
      <div className="menu-page-toolbar">
        <a className="text-link menu-page-back" href="/menu" onClick={(event) => onNavigate(event, '/menu')}>
          {copy.menu.backToMenu}
        </a>
      </div>
      <div className="menu-page-category-heading">
        <h2>
          {categoryTitle}
          <span className="menu-page-category-meta"> · {categoryMeta}</span>
        </h2>
      </div>
      <div className="menu-page-items">
        {category.items.map((item) => (
          <MenuItemRow key={`${category.id}-${item.name}`} item={item} copy={copy} language={language} />
        ))}
      </div>
      <div className="section-action">
        <TalabatOrderButton label={copy.menu.order} className="talabat-order-button--section" variant="text" />
      </div>
    </section>
  )
}

function Menu({ copy, language, path, onNavigate }) {
  const categoryId = path.startsWith('/menu/') ? path.slice('/menu/'.length) : ''
  const activeCategory = menuCategories.find((category) => category.id === categoryId)

  if (categoryId && activeCategory) {
    return (
      <MenuCategoryPage
        category={activeCategory}
        copy={copy}
        language={language}
        onNavigate={onNavigate}
      />
    )
  }

  return <MenuBrowse copy={copy} language={language} onNavigate={onNavigate} />
}

function SocialIcon({ platform }) {
  if (platform === 'instagram') {
    return (
      <svg className={`social-icon social-icon--${platform}`} viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="12" cy="12" r="4.1" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" />
      </svg>
    )
  }

  if (platform === 'facebook') {
    return (
      <svg className={`social-icon social-icon--${platform}`} viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M13.2 8.4V6.9c0-.7.55-.9 1-.9h1.4V3.8h-2C11.9 3.8 10.8 5.2 10.8 7.1v1.3H9v2.4h1.8V20h2.9v-9.9h2.5l.3-2.4H13.2V8.4z"
          fill="currentColor"
        />
      </svg>
    )
  }

  return (
    <svg className={`social-icon social-icon--${platform}`} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M15.6 4.2c1 .7 2.1 1.1 3.3 1.1v2.8c-1.1 0-2.2-.3-3.1-.9v7.1a5.4 5.4 0 1 1-5.4-5.4c.3 0 .6 0 .9.1v3.2a2.3 2.3 0 1 0 1.7 2.2V3h3.6v1.2z"
        fill="currentColor"
      />
    </svg>
  )
}

function Socials({ copy }) {
  return (
    <section id="socials" className="section community-section">
      <ScrollReveal className="community-panel">
        <div className="community-panel__copy">
          <p className="eyebrow">{copy.socials.eyebrow}</p>
          <h2>{copy.socials.title}</h2>
          <p>{copy.socials.copy}</p>
          <a className="primary-action community-panel__careers" href={contact.careers} target="_blank" rel="noreferrer">
            {copy.socials.careers}
          </a>
        </div>

        <div className="community-panel__socials">
          <p className="community-panel__follow">{copy.socials.followLabel}</p>
          <div className="social-links">
            {socials.map((social) => (
              <a
                key={social.href}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`${social.label}: ${social.handle}`}
              >
                <SocialIcon platform={social.platform} />
                <span>{social.handle}</span>
              </a>
            ))}
          </div>
        </div>
      </ScrollReveal>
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
        <p>
          {copy.footer.poweredBy}{' '}
          <a href={contact.bmtechs} target="_blank" rel="noreferrer">
            {copy.footer.bmtechsLabel}
          </a>
        </p>
      </div>
    </footer>
  )
}

function App() {
  const [language, setLanguage] = useState('en')
  const [path, setPath] = useState(() => window.location.pathname)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [contactOpen, setContactOpen] = useState(false)
  const copy = uiCopy[language]

  useEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr'
  }, [language])

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileMenuOpen])

  useEffect(() => {
    setMobileMenuOpen(false)
  }, [path])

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
      return
    }

    if (path.startsWith('/menu/')) {
      const categoryId = path.slice('/menu/'.length)
      const category = menuCategories.find((entry) => entry.id === categoryId)
      const categoryTitle =
        language === 'ar'
          ? menuArabic.categories[category?.id] || copy.menu.title
          : category?.title || copy.menu.title
      document.title = `${categoryTitle} | ${brand.name}`
      window.scrollTo({ top: 0, left: 0 })
      return
    }

    document.title = `${copy.menu.title} | ${brand.name}`
    window.scrollTo({ top: 0, left: 0 })
  }, [copy.menu.title, language, path])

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

  const isMenuPage = path === '/menu' || path.startsWith('/menu/')

  useEffect(() => {
    if (!path.startsWith('/menu/')) return

    const categoryId = path.slice('/menu/'.length)
    const categoryExists = menuCategories.some((category) => category.id === categoryId)
    if (!categoryExists) {
      window.history.replaceState({}, '', '/menu')
      setPath('/menu')
    }
  }, [path])

  return (
    <div className="app-shell" data-language={language}>
      <DrinkatSiteBackground />
      <AppHeader
        copy={copy}
        language={language}
        onLanguageToggle={toggleLanguage}
        onNavigate={navigate}
        mobileMenuOpen={mobileMenuOpen}
        onMobileMenuToggle={setMobileMenuOpen}
      />
      <main className="page-main">
        {isMenuPage ? (
          <Menu copy={copy} language={language} path={path} onNavigate={navigate} />
        ) : (
          <>
            <Hero copy={copy} onNavigate={navigate} />
            <About copy={copy} />
            <Faq copy={copy} />
            <LocationsFeature copy={copy} language={language} />
            <Socials copy={copy} />
          </>
        )}
      </main>
      <ContactFooter copy={copy} />
      <ContactFab copy={copy} open={contactOpen} onOpenChange={setContactOpen} />
    </div>
  )
}

export default App
