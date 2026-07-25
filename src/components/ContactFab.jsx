import { useEffect, useState } from 'react'
import { contact } from '../data/site'

function MessageIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M21 12a8.5 8.5 0 01-1.1 4.2L21 21l-4.8-1.1A8.5 8.5 0 1112 3.5 8.5 8.5 0 0121 12z"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="2" />
    </svg>
  )
}

function BriefcaseIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M8 7V6a2 2 0 012-2h4a2 2 0 012 2v1M4 9h16v10a2 2 0 01-2 2H6a2 2 0 01-2-2V9z"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
      <path d="M4 13h16" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
    </svg>
  )
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M6.5 4.8c.4-1 1.5-1.4 2.4-.9l1.6.9c.8.5 1.1 1.5.7 2.4l-.8 1.8c1.4 2.7 3.6 4.9 6.3 6.3l1.8-.8c.9-.4 1.9-.1 2.4.7l.9 1.6c.5.9.1 2-.9 2.4-1.3.5-2.7.8-4.1.8-6.1 0-11-4.9-11-11 0-1.4.3-2.8.8-4.1z"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  )
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M4 7.5l8 5 8-5M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  )
}

function ContactFab({ copy, open, onOpenChange }) {
  const [footerInView, setFooterInView] = useState(false)
  const [scrolledAway, setScrolledAway] = useState(false)
  const showButton = !footerInView && !scrolledAway

  useEffect(() => {
    const footer = document.querySelector('.site-footer')
    if (!footer) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        setFooterInView(entry.isIntersecting)
      },
      { threshold: 0, rootMargin: '0px 0px -8% 0px' },
    )

    observer.observe(footer)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    let lastY = window.scrollY
    let ticking = false

    function onScroll() {
      if (ticking) return
      ticking = true
      window.requestAnimationFrame(() => {
        const currentY = window.scrollY
        const scrollingDown = currentY > lastY + 8
        const scrollingUp = currentY < lastY - 8
        const isMobile = window.matchMedia('(max-width: 980px)').matches

        if (isMobile) {
          if (scrollingDown && currentY > 120) setScrolledAway(true)
          if (scrollingUp || currentY <= 80) setScrolledAway(false)
        } else {
          setScrolledAway(false)
        }

        lastY = currentY
        ticking = false
      })
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (footerInView && open) onOpenChange(false)
  }, [footerInView, open, onOpenChange])

  useEffect(() => {
    if (!open) return undefined

    function handleKeyDown(event) {
      if (event.key === 'Escape') onOpenChange(false)
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [open, onOpenChange])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <button
        type="button"
        className={`contact-fab${showButton ? '' : ' is-hidden'}`}
        onClick={() => onOpenChange(true)}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls="contact-dialog"
        aria-label={copy.contactFab.openLabel}
        aria-hidden={!showButton}
        tabIndex={showButton ? 0 : -1}
      >
        <MessageIcon />
        <span>{copy.contactFab.button}</span>
      </button>

      <div
        id="contact-dialog"
        className={`contact-dialog${open ? ' open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-dialog-title"
        aria-hidden={!open}
      >
        <button
          type="button"
          className="contact-dialog__backdrop"
          aria-label={copy.contactFab.closeLabel}
          onClick={() => onOpenChange(false)}
        />
        <div className="contact-dialog__panel">
          <button
            type="button"
            className="contact-dialog__close"
            aria-label={copy.contactFab.closeLabel}
            onClick={() => onOpenChange(false)}
          >
            <CloseIcon />
          </button>

          <h2 id="contact-dialog-title" className="contact-dialog__title">
            {copy.contactFab.title}
          </h2>

          <div className="contact-dialog__links">
            <a
              className="contact-dialog__link"
              href={contact.careers}
              target="_blank"
              rel="noreferrer"
            >
              <span className="contact-dialog__icon" aria-hidden="true">
                <BriefcaseIcon />
              </span>
              <span>{copy.contactFab.careers}</span>
            </a>

            <p className="contact-dialog__subheading">{copy.contactFab.complaintsHeading}</p>

            <a className="contact-dialog__link" href={contact.phoneHref}>
              <span className="contact-dialog__icon" aria-hidden="true">
                <PhoneIcon />
              </span>
              <span>{contact.phoneDisplay}</span>
            </a>

            <a className="contact-dialog__link" href={`mailto:${contact.email}`}>
              <span className="contact-dialog__icon" aria-hidden="true">
                <MailIcon />
              </span>
              <span>{contact.email}</span>
            </a>
          </div>
        </div>
      </div>
    </>
  )
}

export default ContactFab
