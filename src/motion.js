import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function setupMotion() {
  const media = gsap.matchMedia()
  media.add('(prefers-reduced-motion: no-preference)', () => {
    // Use the actual title as the entrance. The navigation stays available throughout.
    if (!location.hash && scrollY < 50) {
      gsap.timeline({defaults:{ease:'power3.out', duration: .9}})
        .from('.halo', {scale:.5, opacity:0})
        .from('.image-plane',{clipPath:'inset(0 0 100% 0)', duration:1.12}, .04)
        .from('.given > span, .family > span', {
          xPercent: i => i ? -102 : 102, duration: 1.04
        }, .14)
        .from('.stack-stamp', {rotate:60, scale:.5, opacity:0}, .23)
        .from('.status, .role, .summary, .cta, .hero-rail', {y:12, opacity:0, stagger:.07, clearProps:'opacity,transform'},.22)
    }
    const heroScroll = {trigger:'.hero', start:'top top', end:'bottom top', scrub:true}
    gsap.to('.halo', {yPercent:12, ease:'none', scrollTrigger:heroScroll})
    gsap.to('.image-plane', {yPercent:4, ease:'none', scrollTrigger:heroScroll})
    gsap.to('.print img', {yPercent:-4, ease:'none', scrollTrigger:{
      trigger:'.print', start:'top bottom',end:'bottom top',scrub:true
    }})
    for (const node of document.querySelectorAll('[data-reveal]')) {
      // Keep offscreen content readable if JavaScript or scrolling is interrupted.
      ScrollTrigger.create({trigger:node,start:'top 96%',once:true,onEnter:()=>{
        gsap.from(node,{y:26,opacity:.1,duration:.72,ease:'power3.out',clearProps:'opacity,transform'})
      }})
    }
    for (const plane of document.querySelectorAll('.project .art-plane')) {
      gsap.from(plane, {scale:1.14, ease:'none', scrollTrigger:{
        trigger:plane.parentElement,start:'top bottom',end:'center center',scrub:true
      }})
    }
    const resize = new ResizeObserver(()=>ScrollTrigger.refresh())
    resize.observe(document.querySelector('.ecosystem'))
    document.fonts.ready.then(()=>ScrollTrigger.refresh())
    return () => resize.disconnect()
  })

  media.add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',()=>{
    const events = new AbortController()
    const listen = (element,name,handler) => element.addEventListener(name,handler,{signal:events.signal})
    const hero = document.querySelector('.hero')
    const portrait = document.querySelector('.image-plane')
    const turn = gsap.quickTo(portrait,'rotationY',{duration:.9,ease:'power3.out'})
    const drift = gsap.quickTo('.sun','xPercent',{duration:1.2,ease:'power3.out'})
    gsap.set(portrait,{transformPerspective:1150})
    listen(hero,'pointermove',event=>{
      const offset = event.clientX / innerWidth - .5
      turn(offset * 6)
      drift(-offset * 2.5)
    })
    listen(hero,'pointerleave',()=>{ turn(0); drift(0) })
    for (const button of document.querySelectorAll('.btn.primary, .cv-button')) {
      const x = gsap.quickTo(button,'x',{duration:.35})
      const y = gsap.quickTo(button,'y',{duration:.35})
      listen(button,'pointermove',event=>{
        const rect = button.getBoundingClientRect()
        x((event.clientX-rect.left-rect.width/2)*.11)
        y((event.clientY-rect.top-rect.height/2)*.2)
      })
      listen(button,'pointerleave',()=>{ x(0); y(0) })
    }
    for (const art of document.querySelectorAll('.project .art')) {
      listen(art,'pointermove',event=>{
        const rect = art.getBoundingClientRect()
        art.style.setProperty('--x', (event.clientX - rect.left) + 'px')
        art.style.setProperty('--y', (event.clientY - rect.top) + 'px')
      })
    }
    return () => events.abort()
  })
}
