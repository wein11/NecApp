import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function initScroll(): void {
  gsap.registerPlugin(ScrollTrigger);
  const mm = gsap.matchMedia();

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const lenis = new Lenis({ anchors: true, lerp: 0.1 });
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // entrance motion for solution pages; content stays visible if this block never runs
    const enter = gsap.utils.toArray<HTMLElement>('[data-enter] > *');
    if (enter.length) {
      gsap.set(enter, { opacity: 0, y: 32 });
      ScrollTrigger.batch(enter, {
        once: true,
        start: 'top 85%',
        onEnter: (els) =>
          gsap.to(els, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.08 }),
      });
    }

    // (a) both line photos share the same parallax range
    const imgs = gsap.utils.toArray<HTMLElement>('[data-parallax] img');
    const lines = document.querySelector('.lines');
    if (lines && imgs.length) {
      gsap.fromTo(
        imgs,
        { yPercent: -6 },
        {
          yPercent: 6,
          ease: 'none',
          scrollTrigger: { trigger: lines, start: 'top bottom', end: 'bottom top', scrub: 0.5 },
        },
      );
    }

    // (b) process bar draws until the last ("Después") stage is reached
    const bar = document.querySelector<HTMLElement>('[data-process-line]');
    const slip = document.querySelector<HTMLElement>('.slip');
    const groups = slip?.querySelectorAll('.slip-group');
    const last = groups && groups.length ? groups[groups.length - 1] : null;
    if (bar && slip && last) {
      gsap.fromTo(
        bar,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          transformOrigin: 'top',
          scrollTrigger: {
            trigger: slip,
            start: 'top 75%',
            endTrigger: last,
            end: 'top 60%',
            scrub: 0.6,
          },
        },
      );
    }

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  });
}
