import { aboutSections, branches, brand, contact, navLinks, socials } from './data/site'
import { menuCategories } from './data/menu'
import './App.css'

function formatPrice(price) {
  return `${price} JD`
}

function AppHeader() {
  return (
    <header className="site-header">
      <a className="logo-link" href="#home" aria-label="Drinkat home">
        <img src={brand.logo} alt="Drinkat" />
      </a>
      <nav className="desktop-nav" aria-label="Main navigation">
        {navLinks.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>
      <a className="order-button" href={contact.talabat} target="_blank" rel="noreferrer">
        Order on Talabat
      </a>
    </header>
  )
}

function Hero() {
  return (
    <section id="home" className="hero-section">
      <video className="hero-video" autoPlay muted loop playsInline poster={brand.featuredImage}>
        <source src={brand.heroVideo} type="video/mp4" />
      </video>
      <div className="hero-overlay" />
      <div className="hero-content">
        <img className="hero-logo" src={brand.logo} alt="Drinkat" />
        <p className="eyebrow">Coffee, juices & smash burgers</p>
        <h1>
          Drink Now
          <span>Since 2019</span>
        </h1>
        <p className="hero-copy">
          A modern lifestyle brand for a bold, energetic generation across Amman and Zarqa.
        </p>
        <div className="hero-actions">
          <a className="primary-action" href="#menu">
            Explore menu
          </a>
          <a className="secondary-action" href="#visit">
            Visit us
          </a>
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="section about-section">
      <div className="section-heading">
        <p className="eyebrow">About Drinkat</p>
        <h2>You know the question. We know the answer.</h2>
      </div>
      <div className="about-grid">
        {aboutSections.map((section) => (
          <article className="about-card" key={section.title}>
            <h3>{section.title}</h3>
            <p className="about-subtitle">{section.subtitle}</p>
            <p>{section.body}</p>
            {section.contact && (
              <div className="inline-contact">
                <a href={contact.marketingPhoneHref}>{contact.marketingPhoneDisplay}</a>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}

function Menu() {
  return (
    <section id="menu" className="section menu-section">
      <div className="section-heading">
        <p className="eyebrow">Menu Drinkat</p>
        <h2>Fresh drinks, coffee, burgers, and fries.</h2>
      </div>
      <div className="menu-grid">
        {menuCategories.map((category) => (
          <article className="menu-category" key={category.id}>
            <div className="category-top">
              <img src={category.imageSrc} alt="" loading="lazy" />
              <div>
                <p className="category-ar">{category.titleAr}</p>
                <h3>{category.title}</h3>
              </div>
            </div>
            <div className="menu-items">
              {category.items.map((item) => (
                <div className="menu-item" key={`${category.id}-${item.name}`}>
                  <img src={item.imageSrc} alt="" loading="lazy" />
                  <div>
                    <h4>{item.name}</h4>
                    {item.description && <p>{item.description}</p>}
                    {item.prices.length > 0 && (
                      <div className="prices">
                        {item.prices.map((price) => (
                          <span key={`${item.name}-${price.label}-${price.price}`}>
                            {price.label && `${price.label} `}
                            {formatPrice(price.price)}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function Visit() {
  return (
    <section id="visit" className="section visit-section">
      <div className="section-heading">
        <p className="eyebrow">Visit us</p>
        <h2>Three branches across Amman and Zarqa.</h2>
      </div>
      <div className="branches-grid">
        {branches.map((branch) => (
          <article className="branch-card" key={branch.name}>
            <video muted loop playsInline controls preload="metadata" poster={brand.featuredImage}>
              <source src={branch.video} type="video/mp4" />
            </video>
            <div>
              <p>{branch.city}</p>
              <h3>{branch.name}</h3>
              <span>{branch.description}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function Socials() {
  return (
    <section id="socials" className="section socials-section">
      <div className="social-card">
        <img src={brand.cup} alt="" loading="lazy" />
        <div>
          <p className="eyebrow">Follow Drinkat</p>
          <h2>Stay close to the community.</h2>
          <div className="social-links">
            {socials.map((social) => (
              <a key={social.href} href={social.href} target="_blank" rel="noreferrer">
                <strong>{social.label}</strong>
                <span>{social.handle}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function ContactFooter() {
  return (
    <footer className="site-footer">
      <div>
        <img src={brand.logo} alt="Drinkat" />
        <p>{brand.tagline}</p>
      </div>
      <div className="footer-links">
        <a href={contact.phoneHref}>{contact.phoneDisplay}</a>
        <a href={`mailto:${contact.email}`}>{contact.email}</a>
        <a href={contact.careers} target="_blank" rel="noreferrer">
          Careers
        </a>
      </div>
      <p className="copyright">© {new Date().getFullYear()} Drinkat. Made with care in Jordan.</p>
    </footer>
  )
}

function App() {
  return (
    <div className="app-shell">
      <AppHeader />
      <main>
        <Hero />
        <About />
        <Menu />
        <Visit />
        <Socials />
      </main>
      <ContactFooter />
    </div>
  )
}

export default App
