import './style.css'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const app = document.querySelector<HTMLDivElement>('#app')!

app.innerHTML = `
  <div class="loader" aria-hidden="true">
    <div class="loader__mark">A<span>—</span>M</div>
    <div class="loader__line"><span></span></div>
  </div>

  <div class="noise" aria-hidden="true"></div>
  <div class="cursor" aria-hidden="true"></div>

  <header class="nav" aria-label="Main navigation">
    <a class="brand magnetic" href="#top" aria-label="Aural Matter, back to top">A/M</a>
    <nav>
      <a class="magnetic" href="#work">Work</a>
      <a class="magnetic" href="#about">About</a>
      <a class="nav-contact magnetic" href="mailto:studio@auralmatter.com">Let's talk <span>↗</span></a>
    </nav>
  </header>

  <main id="top">
    <section class="hero immersive-section" aria-labelledby="hero-title">
      <div class="hero__copy">
        <p class="eyebrow reveal">Independent creative studio · 2026</p>
        <h1 id="hero-title" class="hero__title" aria-label="Matter in Motion">
          <span class="title-line"><span>Matter</span></span>
          <span class="title-line title-line--offset"><em>in</em> <span>Motion</span></span>
        </h1>
        <p class="hero__intro reveal">We shape identities and digital experiences for those building a more imaginative world.</p>
      </div>

      <div class="hero-art" aria-label="Abstract organic artwork">
        <div class="art-orbit art-orbit--one"></div>
        <div class="art-orbit art-orbit--two"></div>
        <div class="art-sphere">
          <div class="art-sphere__grain"></div>
        </div>
        <div class="art-ribbon art-ribbon--one"></div>
        <div class="art-ribbon art-ribbon--two"></div>
        <div class="art-caption"><span>01</span><span>Chromatic<br>study</span></div>
      </div>

      <a class="explore reveal" href="#work"><span>Explore</span><i>↓</i></a>
    </section>

    <section class="manifesto immersive-section" id="about" aria-labelledby="manifesto-title">
      <p class="section-index">( 01 — Studio )</p>
      <div class="manifesto__copy">
        <h2 id="manifesto-title">We believe the<br><em>unexpected</em> can feel<br>inevitable.</h2>
      </div>
      <p class="manifesto__note">Aural Matter is a multidisciplinary studio working across strategy, identity, image and interaction.</p>
    </section>

    <section class="work immersive-section" id="work" aria-labelledby="work-title">
      <header class="work__header">
        <p class="section-index">( 02 — Selected work )</p>
        <h2 id="work-title">Recent<br><em>formations</em></h2>
      </header>

      <article class="project project--large">
        <a href="#" class="project__image magnetic" aria-label="View Tactile Forms project">
          <img src="https://images.unsplash.com/photo-1547895749-888a559fc2a7?auto=format&fit=crop&w=1800&q=85" alt="Abstract red sculptural form" />
          <div class="project__wash"></div>
          <div class="project__overlay">
            <h3>Tactile Forms</h3>
            <p>Identity · Art direction</p>
            <span>2025</span>
          </div>
        </a>
      </article>

      <div class="work-grid">
        <article class="project">
          <a href="#" class="project__image magnetic" aria-label="View Sonora project">
            <img src="https://images.unsplash.com/photo-1531913764164-f85c52e6e654?auto=format&fit=crop&w=1200&q=85" alt="Dreamlike coastal landscape" />
            <div class="project__overlay">
              <h3>Sonora</h3>
              <p>Digital experience</p>
              <span>2025</span>
            </div>
          </a>
        </article>
        <article class="project project--text">
          <p class="project__quote">“A quiet collision of<br>nature, culture and<br>digital matter.”</p>
          <a class="text-link magnetic" href="#">View archive <span>↗</span></a>
        </article>
      </div>
    </section>

    <section class="contact immersive-section" id="contact">
      <p class="section-index">( 03 — Begin )</p>
      <h2>Make something<br><em>resonate.</em></h2>
      <a class="contact-link magnetic" href="mailto:studio@auralmatter.com">Start a conversation <span>↗</span></a>
    </section>
  </main>

  <footer>
    <a class="brand" href="#top">A/M</a>
    <p>Independent creative studio<br>New York · London · Everywhere</p>
    <div><a href="#">Instagram</a><a href="#">LinkedIn</a></div>
  </footer>
`

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

const loader = document.querySelector('.loader')!
if (reduceMotion) {
  loader.classList.add('loader--done')
} else {
  const loaderTl = gsap.timeline({ delay: 0.15 })
  loaderTl
    .to('.loader__line span', { scaleX: 1, duration: 1.1, ease: 'power3.inOut' })
    .to('.loader', { yPercent: -100, duration: 0.9, ease: 'power4.inOut' }, '+=.15')
    .set('.loader', { display: 'none' })
}

if (!reduceMotion) {
  gsap.set('.title-line > span, .title-line > em', { yPercent: 110 })
  gsap.to('.title-line > span, .title-line > em', {
    yPercent: 0,
    duration: 1.35,
    stagger: 0.12,
    delay: 1.25,
    ease: 'power4.out'
  })

  gsap.to('.hero-art', {
    yPercent: 12,
    scale: 0.94,
    ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1.2 }
  })
  gsap.to('.hero__copy', {
    y: -80,
    opacity: 0.2,
    ease: 'none',
    scrollTrigger: { trigger: '.hero', start: '35% top', end: 'bottom top', scrub: 1 }
  })

  gsap.utils.toArray<HTMLElement>('.project').forEach((project) => {
    gsap.from(project, {
      y: 90,
      opacity: 0,
      duration: 1.1,
      ease: 'power3.out',
      scrollTrigger: { trigger: project, start: 'top 88%' }
    })
  })

  gsap.to('.manifesto__copy', {
    yPercent: -10,
    ease: 'none',
    scrollTrigger: { trigger: '.manifesto', start: 'top bottom', end: 'bottom top', scrub: 1.2 }
  })

  const cursor = document.querySelector<HTMLElement>('.cursor')!
  window.addEventListener('pointermove', (event) => {
    gsap.to(cursor, { x: event.clientX, y: event.clientY, duration: 0.45, ease: 'power3.out' })
  })

  document.querySelectorAll<HTMLElement>('.magnetic').forEach((element) => {
    element.addEventListener('pointermove', (event) => {
      const rect = element.getBoundingClientRect()
      const x = event.clientX - rect.left - rect.width / 2
      const y = event.clientY - rect.top - rect.height / 2
      gsap.to(element, { x: x * 0.14, y: y * 0.14, duration: 0.4, ease: 'power2.out' })
    })
    element.addEventListener('pointerleave', () => {
      gsap.to(element, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1, 0.3)' })
    })
  })
}

const nav = document.querySelector('.nav')!
window.addEventListener('scroll', () => {
  nav.classList.toggle('nav--scrolled', window.scrollY > 80)
}, { passive: true })

gsap.utils.toArray<HTMLElement>('.immersive-section').forEach((section) => {
  gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: 'top 100%',
      end: 'bottom 20%',
      scrub: 1.25
    }
  })
    .fromTo(section,
      { scale: 1.16, yPercent: 8, autoAlpha: 0.72, transformOrigin: '50% 50%', clipPath: 'inset(7% 5% 7% 5% round 2vw)' },
      { scale: 1, yPercent: 0, autoAlpha: 1, clipPath: 'inset(0% 0% 0% 0% round 0vw)', ease: 'power2.out', duration: 0.55 }
    )
    .to(section, { scale: 0.9, yPercent: -5, autoAlpha: 0.82, ease: 'power2.in', duration: 0.45 })

  gsap.utils.toArray<HTMLElement>(section.querySelectorAll('.section-index')).forEach((index) => {
    gsap.to(index, {
      y: -70,
      opacity: 0.45,
      ease: 'none',
      scrollTrigger: { trigger: section, start: 'top 80%', end: 'bottom top', scrub: 1 }
    })
  })
})

gsap.utils.toArray<HTMLElement>('.project__image').forEach((image) => {
  const media = image.querySelector('img')
  if (media) {
    gsap.fromTo(media,
      { scale: 1.28, yPercent: 8, filter: 'blur(8px) saturate(.55)' },
      { scale: 1, yPercent: 0, filter: 'blur(0px) saturate(.72)', ease: 'power2.out',
        scrollTrigger: { trigger: image, start: 'top 95%', end: 'bottom 45%', scrub: 1.1 }
      }
    )
  }
  gsap.fromTo(image,
    { clipPath: 'inset(12% 12% 12% 12% round 50%)' },
    { clipPath: 'inset(0% 0% 0% 0% round 0%)', ease: 'power3.out',
      scrollTrigger: { trigger: image, start: 'top 92%', end: 'top 35%', scrub: 1.25 }
    }
  )
})
