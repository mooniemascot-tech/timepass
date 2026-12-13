import './gallery.css'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const app = document.querySelector<HTMLDivElement>('#app')!

app.innerHTML = `
  <div class="gallery-loader" aria-hidden="true"><div><span>ENTRANCE</span><b>01</b></div><i></i></div>
  <div class="grain" aria-hidden="true"></div>
  <div class="gallery-cursor" aria-hidden="true"></div>

  <header class="gallery-nav" aria-label="Gallery navigation">
    <a class="gallery-brand magnetic" href="#entrance" aria-label="Return to entrance"><span>A</span><i>/</i><span>M</span></a>
  </header>

  <nav class="room-numbers" aria-label="Gallery rooms">
    <a href="#entrance">01</a>
    <a href="#person">02</a>
    <a href="#journey">03</a>
    <a href="#mind">04</a>
    <a href="#unknown">05</a>
  </nav>

  <aside class="room-index" aria-label="Room index">
    <button type="button" aria-label="Close room index">Close ×</button>
    <a href="#entrance"><span>00</span> Entrance</a>
    <a href="#person"><span>01</span> The Person</a>
    <a href="#journey"><span>02</span> The Journey</a>
    <a href="#mind"><span>03</span> The Creative Mind</a>
    <a href="#architect"><span>04</span> The Architect</a>
    <a href="#unknown"><span>05</span> The Unknown</a>
  </aside>

  <main class="gallery" id="entrance">
    <section class="room entrance-room" aria-labelledby="entrance-title">
      <div class="room-walls" aria-hidden="true"><i></i><i></i><i></i></div>
      <div class="entrance-art">
        <figure class="art-frame art-frame--hero">
          <img src="gallery/room-01-main.jpg" alt="Room 1 red illustrated cat artwork" fetchpriority="high" decoding="async" />
        </figure>
        <div class="light-column" aria-hidden="true"></div>
      </div>
      <h1 id="entrance-title" class="room-dialogue entrance-dialogue"><span>Hey, hello there!</span></h1>
      <a class="enter-link magnetic" href="#person"><span>Enter</span><i>↓</i></a>
    </section>

    <section class="room person-room" id="person" aria-labelledby="person-title">
      <p class="room-number">ROOM 01 · THE PERSON</p>
      <div class="portrait-stage">
        <figure class="art-frame art-frame--portrait"><img src="gallery/room-02-main.jpg" alt="Room 2 orange illustrated cat artwork" loading="lazy" decoding="async" /></figure>
        <figure class="art-frame art-frame--small"><img src="gallery/room-01-alt.jpg" alt="Room 1 alternate illustrated portrait" loading="lazy" decoding="async" /></figure>
      </div>
      <h2 id="person-title" class="room-dialogue person-dialogue"><span>He hee hahahahaha...</span><span>You walked into this website of your own free will.</span><span>If you're my friend, well, I might have blackmailed you.</span><span>Whatever..</span></h2>
      <p class="room-caption person-dialogue">If you're my friend, well, I might have blackmailed you.<br>Whatever…</p>
      <span class="room-coordinate">21.1702° N · 72.8311° E</span>
    </section>

    <section class="room journey-room" id="journey" aria-labelledby="journey-title">
      <figure class="art-frame art-frame--journey"><img src="gallery/room-03-main.jpg" alt="Room 3 cat in a grassy landscape" loading="lazy" decoding="async" /></figure>
      <figure class="art-frame room-03-alt"><img src="gallery/room-03-alt.jpg" alt="Room 3 colorful painted portrait" loading="lazy" decoding="async" /></figure>
      <h2 id="journey-title" class="room-dialogue journey-dialogue"><span>But you can't leave until I command you to.</span><span>That's what I'd like to say, but surely</span><span>your computer has an escape button...</span></h2>
      <p class="room-caption journey-dialogue">That's what I'd like to say, but surely<br>your computer has an escape button…</p>
    </section>

    <section class="room mind-room" id="mind" aria-labelledby="mind-title">
      <p class="room-number">ROOM 03 · THE CREATIVE MIND</p>
      <div class="mind-grid">
        <figure class="art-frame art-frame--drawing"><img src="gallery/room-04-main.jpg" alt="Room 4 colorful illustrated portrait" loading="lazy" decoding="async" /></figure>
        <figure class="art-frame art-frame--ink"><img src="gallery/personal-portrait-sketch.jpg" alt="Ink portrait drawing" loading="lazy" decoding="async" /></figure>
        <figure class="art-frame art-frame--flower"><img src="gallery/personal-flowers.jpg" alt="Bright flower photograph" loading="lazy" decoding="async" /></figure>
      </div>
      <h2 id="mind-title" class="room-dialogue mind-dialogue"><span>Please, please don't leave me.</span></h2>
    </section>

    <section class="room architect-room" id="architect" aria-labelledby="architect-title">
      <p class="room-number">ROOM 04 · THE ARCHITECT</p>
      <div class="blueprint-grid" aria-hidden="true"></div>
      <figure class="art-frame art-frame--structure"><img src="gallery/02.jpg" alt="Architectural or structural visual study" /></figure>
      <figure class="art-frame art-frame--detail"><img src="gallery/03.jpg" alt="Artistic detail study" /></figure>
      <h2 id="architect-title" class="room-dialogue"><span>Please, please</span><em>don't leave me.</em></h2>
      <p class="room-caption architect-dialogue">Civil engineering · form · structure · light<br>Where imagination learns to stand.</p>
      <span class="dimension dimension-x">X 14.20</span>
      <span class="dimension dimension-y">Y 08.40</span>
    </section>

    <section class="room unknown-room" id="unknown" aria-labelledby="unknown-title">
      <p class="room-number">ROOM 05 · THE UNKNOWN</p>
      <figure class="art-frame art-frame--unknown"><img src="gallery/room-05-main.jpg" alt="Room 5 red illustrated portrait" loading="lazy" decoding="async" /></figure>
      <figure class="art-frame room-05-alt"><img src="gallery/room-05-alt.jpg" alt="Room 5 crying pixel cat artwork" loading="lazy" decoding="async" /></figure>
      <div class="unknown-orbit" aria-hidden="true"></div>
      <h2 id="unknown-title" class="room-dialogue unknown-dialogue"><span>Rula ke gaya ishq tera...</span></h2>
      <p class="room-signature">— Nilabh RJ</p>
    </section>
  </main>
`
app.querySelectorAll<HTMLImageElement>('img[src^="/gallery/"]').forEach((image) => {
  image.src = `.${image.getAttribute('src')}`
})

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

const loader = document.querySelector<HTMLElement>('.gallery-loader')!
if (reduceMotion) {
  loader.remove()
} else {
  gsap.timeline({ delay: 0.2 })
    .to('.gallery-loader i', { scaleX: 1, duration: 1.25, ease: 'power3.inOut' })
    .to('.gallery-loader', { clipPath: 'inset(0 0 100% 0)', duration: 1.05, ease: 'power4.inOut' }, '+=.12')
    .set('.gallery-loader', { display: 'none' })
}

const hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches

if (!reduceMotion) {
  gsap.set('.entrance-room h1 span, .entrance-room h1 em', { yPercent: 115 })
  gsap.to('.entrance-room h1 span, .entrance-room h1 em', { yPercent: 0, duration: 1.3, stagger: 0.12, delay: 1.65, ease: 'power4.out' })

  gsap.utils.toArray<HTMLElement>('.room').forEach((room) => {
    gsap.timeline({
      scrollTrigger: { trigger: room, start: 'top 100%', end: 'bottom 0%', scrub: 1.3 }
    })
      .fromTo(room,
        { scale: 1.14, clipPath: 'inset(9% 7% 9% 7% round 3vw)', filter: 'brightness(.72) blur(3px)', transformOrigin: '50% 50%' },
        { scale: 1, clipPath: 'inset(0% 0% 0% 0% round 0vw)', filter: 'brightness(1) blur(0px)', ease: 'power2.out', duration: 0.55 }
      )
      .to(room, { scale: 0.88, filter: 'brightness(.82)', ease: 'power2.in', duration: 0.45 })

    const roomLabels = room.querySelectorAll('.room-number, .room-caption')
    if (roomLabels.length > 0) {
      gsap.to(roomLabels, {
        y: -55,
        opacity: 0.35,
        ease: 'none',
        scrollTrigger: { trigger: room, start: 'top 75%', end: 'bottom top', scrub: 1 }
      })
    }

    gsap.to(room.querySelectorAll('.art-frame'), {
      yPercent: -7,
      rotation: -1.5,
      ease: 'none',
      scrollTrigger: { trigger: room, start: 'top bottom', end: 'bottom top', scrub: 1.2 }
    })

    gsap.to(room.querySelectorAll('h1, h2, .floating-word'), {
      yPercent: 8,
      ease: 'none',
      scrollTrigger: { trigger: room, start: 'top bottom', end: 'bottom top', scrub: 1.1 }
    })
  })

  gsap.utils.toArray<HTMLElement>('.art-frame').forEach((frame) => {
    gsap.fromTo(frame,
      { scale: 1.18, clipPath: 'inset(10% 10% 10% 10% round 40%)', filter: 'blur(7px) saturate(.6)' },
      { scale: 1, clipPath: 'inset(0% 0% 0% 0% round 0%)', filter: 'blur(0px) saturate(1)', ease: 'power2.out',
        scrollTrigger: { trigger: frame, start: 'top 95%', end: 'top 35%', scrub: 1.15 }
      }
    )
  })

  if (hasFinePointer) {
    const cursor = document.querySelector<HTMLElement>('.gallery-cursor')!
    const moveCursorX = gsap.quickTo(cursor, 'x', { duration: 0.35, ease: 'power3.out' })
    const moveCursorY = gsap.quickTo(cursor, 'y', { duration: 0.35, ease: 'power3.out' })
    window.addEventListener('pointermove', (event) => {
      moveCursorX(event.clientX)
      moveCursorY(event.clientY)
    })

    document.querySelectorAll<HTMLElement>('.magnetic').forEach((element) => {
      const moveX = gsap.quickTo(element, 'x', { duration: 0.35 })
      const moveY = gsap.quickTo(element, 'y', { duration: 0.35 })
      element.addEventListener('pointermove', (event) => {
        const rect = element.getBoundingClientRect()
        moveX((event.clientX - rect.left - rect.width / 2) * 0.12)
        moveY((event.clientY - rect.top - rect.height / 2) * 0.12)
      })
      element.addEventListener('pointerleave', () => gsap.to(element, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1,.3)' }))
    })

    document.querySelectorAll<HTMLElement>('.room').forEach((room) => {
      const frame = room.querySelector<HTMLElement>('.art-frame')
      const dialogue = room.querySelector<HTMLElement>('.room-dialogue')

      room.addEventListener('pointermove', (event) => {
        const rect = room.getBoundingClientRect()
        const x = (event.clientX - rect.left) / rect.width - 0.5
        const y = (event.clientY - rect.top) / rect.height - 0.5

        if (frame) gsap.to(frame, { x: x * 12, y: y * 8, rotationY: x * 1.2, rotationX: y * -1.2, duration: 1, ease: 'power3.out', overwrite: 'auto' })
        if (dialogue) gsap.to(dialogue, { x: x * -5, y: y * -3, duration: 1.2, ease: 'power3.out', overwrite: 'auto' })
      })

      room.addEventListener('pointerleave', () => {
        if (frame) gsap.to(frame, { x: 0, y: 0, rotationX: 0, rotationY: 0, duration: 1.1, ease: 'power3.out' })
        if (dialogue) gsap.to(dialogue, { x: 0, y: 0, duration: 1.1, ease: 'power3.out' })
      })
    })
  }

  gsap.to('.entrance-art', {
    yPercent: 5,
    scale: 1.04,
    ease: 'none',
    scrollTrigger: { trigger: '.entrance-room', start: 'top top', end: 'bottom top', scrub: 1.2 }
  })
}

const roomNumbers = document.querySelector<HTMLElement>('.room-numbers')!
window.addEventListener('scroll', () => {
  roomNumbers?.classList.toggle('is-scrolled', window.scrollY > 80)
}, { passive: true })
