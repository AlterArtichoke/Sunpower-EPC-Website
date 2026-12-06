import { useLayoutEffect } from 'react'
import { useLocation } from 'react-router-dom'

/*
 * Site-wide scroll reveal.
 * On every page, the elements matching TARGETS start slightly lowered and transparent,
 * then fade up as they scroll into view. Items that sit side by side (cards in a row,
 * steps, stats…) arrive one after another. Styles live in styles.css under "Motion".
 * To animate another kind of element, add its selector here.
 */
const TARGETS = [
  '.tag',
  '.title',
  '.lead',
  '.section-head p',
  '.accent-title',
  '.card',
  '.project',
  '.step',
  '.stat',
  '.testimonial',
  '.pillar',
  '.member',
  '.competency',
  '.info__item',
  '.subsidy',
  '.about-collage',
  '.about-row',
  '.quote',
  '.switch',
  '.side-box',
  '.side-contact',
  '.product__hero',
  '.product__pair img',
  '.checks li',
  '.process li',
  '.contact-list li',
  '.form-card',
  '.competencies__image',
  '[data-reveal]',
].join(',')

export default function useScrollReveal() {
  const { pathname } = useLocation()

  useLayoutEffect(() => {
    const main = document.querySelector('main')
    if (!main || !('IntersectionObserver' in window)) return

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('rv-in')
            obs.unobserve(e.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )

    main.querySelectorAll(TARGETS).forEach((el) => {
      if (el.closest('.hero, .banner')) return // these have their own entrance
      const siblings = [...el.parentElement.children].filter((c) => c.matches(TARGETS))
      el.style.setProperty('--rv-i', Math.min(siblings.indexOf(el), 6))
      el.classList.add('rv')
      obs.observe(el)
    })

    return () => obs.disconnect()
  }, [pathname])
}
