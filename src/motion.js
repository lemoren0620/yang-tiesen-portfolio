import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);
gsap.ticker.fps(60);

function playNavigationEntrance(page, delay) {
  const header = page.querySelector('.site-header');
  const brand = header.querySelector('.home-link');
  const contact = header.querySelector('.header-actions');
  const links = header.querySelectorAll('.site-nav a');
  const entrance = gsap.timeline({ delay, defaults: { ease: 'power3.out' } });

  entrance
    .from(header, {
      y: -23, opacity: 0, duration: .95, clearProps: 'transform,opacity',
    }, 0)
    .from([brand, contact], {
      x: (index) => index === 0 ? -38 : 38,
      opacity: 0, duration: 1.04, stagger: .07, clearProps: 'transform,opacity',
    }, .11)
    .from(links, {
      y: -12, opacity: 0, duration: .82,
      stagger: { each: .065, from: 'center' }, clearProps: 'transform,opacity',
    }, .19);
}

function playOpening(page) {
  const veil = page.querySelector('.opening-veil');
  const panels = veil.querySelectorAll('.opening-panel');
  const seam = veil.querySelector('.opening-seam');
  const title = page.querySelectorAll('[data-opening-line]');
  const details = page.querySelectorAll('.hero-kicker, .hero-role');
  const opening = gsap.timeline({ defaults: { ease: 'power4.out' } });

  opening
    .set(veil, { autoAlpha: 1 }, 0)
    .fromTo(seam, { scaleX: .03, opacity: 0 }, { scaleX: 1, opacity: 1, duration: .61 }, 0)
    .to(panels, {
      yPercent: (index) => index === 0 ? -102 : 102,
      duration: 1.45,
      ease: 'power3.inOut',
    }, .23)
    .to(seam, { opacity: 0, duration: .35 }, .49)
    .from(title, {
      yPercent: 117,
      x: (index) => index === 0 ? -45 : 35,
      scaleY: .57, scaleX: 1.08, skewY: -3.5,
      transformOrigin: 'left bottom', duration: 1.47, stagger: .19,
      clearProps: 'transform,transformOrigin',
    }, .83)
    .from(details, {
      y: 21, opacity: 0, duration: .87, stagger: .16,
      clearProps: 'transform,opacity',
    }, 1.46)
    .set(veil, { autoAlpha: 0 }, 1.71);

  ScrollTrigger.create({
    trigger: page.querySelector('.hero'),
    start: 'bottom 67%',
    onEnter: () => opening.progress(1),
    once: true,
  });
}

function revealHeadings(page) {
  const headings = [...page.querySelectorAll('[data-motion-heading]')]
    .filter((heading) => heading.getBoundingClientRect().bottom > 0);
  headings.forEach((heading) => {
    const line = heading.querySelector('[data-heading-line]');
    const details = heading.querySelectorAll('[data-heading-detail]');
    gsap.timeline({
      defaults: { ease: 'power4.out' },
      scrollTrigger: { trigger: heading, start: 'top 86%', once: true },
    })
      .from(line, {
        yPercent: 113, x: -72, scaleY: .69, skewY: -3,
        transformOrigin: 'left bottom', duration: 1.24, clearProps: 'transform,transformOrigin',
      })
      .from(details, {
        y: 20, opacity: 0, stagger: .12, duration: .82, clearProps: 'transform,opacity',
      }, .29);
  });
}

function revealCards(page, context) {
  const getMedia = (items) => items.map((item) => item.querySelector('[data-motion-media]')).filter(Boolean);
  const reveal = context.add(null, (batch) => {
    const images = getMedia(batch);
    const sequence = gsap.timeline({ defaults: { ease: 'power3.out' } });

    sequence.to(batch, {
      y: 0, opacity: 1, duration: 1.05, stagger: .14, clearProps: 'transform,opacity',
    }, .22);
    if (images.length) {
      sequence.to(images, {
        clipPath: 'inset(0% 0% 0% 0%)', duration: 1.07, stagger: .14, clearProps: 'clipPath',
      }, .29);
    }
  });

  const groups = [...page.querySelectorAll('[data-motion-group]')]
    .map((group) => [...group.querySelectorAll(':scope > [data-motion-item]')]
      .filter((item) => item.getBoundingClientRect().bottom > 0))
    .filter((items) => items.length);
  const items = groups.flat();
  if (!items.length) return;
  const images = getMedia(items);
  gsap.set(items, { y: 53, opacity: 0 });
  if (images.length) gsap.set(images, { clipPath: 'inset(0% 0% 100% 0%)' });

  groups.forEach((group) => {
    ScrollTrigger.batch(group, {
      start: 'top 91%',
      interval: .11,
      batchMax: 4,
      onEnter: reveal,
      once: true,
    });
  });
}

export function usePortfolioMotion(pageRef) {
  useGSAP(() => {
    const page = pageRef.current;
    const motion = gsap.matchMedia();
    let hasOpened = false;
    let active = true;

    motion.add('(prefers-reduced-motion: no-preference)', (context) => {
      if (!hasOpened) {
        const openingAtTop = window.scrollY < 8 && ['', '#top'].includes(window.location.hash);
        playNavigationEntrance(page, openingAtTop ? .48 : .05);
        if (openingAtTop) playOpening(page);
      }
      hasOpened = true;
      revealHeadings(page);
      revealCards(page, context);
    }, page);

    document.fonts.ready.then(() => {
      if (active && ScrollTrigger.getAll().length) ScrollTrigger.refresh();
    });

    return () => {
      active = false;
      motion.revert();
    };
  }, { scope: pageRef });
}
